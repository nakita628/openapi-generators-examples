import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const ActivityTypeSchema = type({ 'name?': 'string' }).describe(
  'Represents the identifier used by a activity author to define the activity. Typically, the\n name of a function. This is sometimes referred to as the activity\'s "name"',
)

export type ActivityType = typeof ActivityTypeSchema.infer

export const RetryPolicySchema = type({
  'initialInterval?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Interval of the first retry. If retryBackoffCoefficient is 1.0 then it is used for all retries.',
    ),
  'backoffCoefficient?': type('number').describe(
    'Coefficient used to calculate the next retry interval.\n The next retry interval is previous interval multiplied by the coefficient.\n Must be 1 or larger.',
  ),
  'maximumInterval?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Maximum interval between retries. Exponential backoff leads to interval increase.\n This value is the cap of the increase. Default is 100x of the initial interval.',
    ),
  'maximumAttempts?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of attempts. When exceeded the retries stop even if not expired yet.\n 1 disables retries. 0 means unlimited (up to the timeouts)',
  ),
  'nonRetryableErrorTypes?': type('string[]').describe(
    'Non-Retryable errors types. Will stop retrying if the error type matches this list. Note that\n this is not a substring match, the error *type* (not message) must match exactly.',
  ),
}).describe('How retries ought to be handled, usable by both workflows and activities')

export type RetryPolicy = typeof RetryPolicySchema.infer

export const PayloadSchema = type('unknown').describe(
  'Represents some binary (byte array) data (ex: activity input parameters or workflow result) with\n metadata which describes this binary data (format, encoding, encryption, etc). Serialization\n of the data may be user-defined.',
)

export type Payload = typeof PayloadSchema.infer

export const PayloadsSchema = type({ 'payloads?': type(PayloadSchema).array() }).describe(
  'See `Payload`',
)

export type Payloads = typeof PayloadsSchema.infer

export const ApplicationFailureInfoSchema = type({
  'type?': 'string',
  'nonRetryable?': 'boolean',
  'details?': PayloadsSchema,
  'nextRetryDelay?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'next_retry_delay can be used by the client to override the activity\n retry interval calculated by the retry policy. Retry attempts will\n still be subject to the maximum retries limit and total time limit\n defined by the policy.',
    ),
  'category?': "'APPLICATION_ERROR_CATEGORY_UNSPECIFIED' | 'APPLICATION_ERROR_CATEGORY_BENIGN'",
})

export type ApplicationFailureInfo = typeof ApplicationFailureInfoSchema.infer

export const TimeoutFailureInfoSchema = type({
  'timeoutType?':
    "'TIMEOUT_TYPE_UNSPECIFIED' | 'TIMEOUT_TYPE_START_TO_CLOSE' | 'TIMEOUT_TYPE_SCHEDULE_TO_START' | 'TIMEOUT_TYPE_SCHEDULE_TO_CLOSE' | 'TIMEOUT_TYPE_HEARTBEAT'",
  'lastHeartbeatDetails?': PayloadsSchema,
})

export type TimeoutFailureInfo = typeof TimeoutFailureInfoSchema.infer

export const CanceledFailureInfoSchema = type({
  'details?': PayloadsSchema,
  'identity?': type('string').describe(
    'The identity of the worker or client that requested the cancellation.',
  ),
})

export type CanceledFailureInfo = typeof CanceledFailureInfoSchema.infer

export const TerminatedFailureInfoSchema = type({
  'identity?': type('string').describe(
    'The identity of the worker or client that requested the termination.',
  ),
})

export type TerminatedFailureInfo = typeof TerminatedFailureInfoSchema.infer

export const ServerFailureInfoSchema = type({ 'nonRetryable?': 'boolean' })

export type ServerFailureInfo = typeof ServerFailureInfoSchema.infer

export const ResetWorkflowFailureInfoSchema = type({ 'lastHeartbeatDetails?': PayloadsSchema })

export type ResetWorkflowFailureInfo = typeof ResetWorkflowFailureInfoSchema.infer

export const ActivityFailureInfoSchema = type({
  'scheduledEventId?': 'string',
  'startedEventId?': 'string',
  'identity?': 'string',
  'activityType?': ActivityTypeSchema,
  'activityId?': 'string',
  'retryState?':
    "'RETRY_STATE_UNSPECIFIED' | 'RETRY_STATE_IN_PROGRESS' | 'RETRY_STATE_NON_RETRYABLE_FAILURE' | 'RETRY_STATE_TIMEOUT' | 'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED' | 'RETRY_STATE_RETRY_POLICY_NOT_SET' | 'RETRY_STATE_INTERNAL_SERVER_ERROR' | 'RETRY_STATE_CANCEL_REQUESTED'",
})

export type ActivityFailureInfo = typeof ActivityFailureInfoSchema.infer

export const WorkflowExecutionSchema = type({
  'workflowId?': 'string',
  'runId?': 'string',
}).describe(
  'Identifies a specific workflow within a namespace. Practically speaking, because run_id is a\n uuid, a workflow execution is globally unique. Note that many commands allow specifying an empty\n run id as a way of saying "target the latest run of the workflow".',
)

export type WorkflowExecution = typeof WorkflowExecutionSchema.infer

export const WorkflowTypeSchema = type({ 'name?': 'string' }).describe(
  'Represents the identifier used by a workflow author to define the workflow. Typically, the\n name of a function. This is sometimes referred to as the workflow\'s "name"',
)

export type WorkflowType = typeof WorkflowTypeSchema.infer

export const ChildWorkflowExecutionFailureInfoSchema = type({
  'namespace?': 'string',
  'workflowExecution?': WorkflowExecutionSchema,
  'workflowType?': WorkflowTypeSchema,
  'initiatedEventId?': 'string',
  'startedEventId?': 'string',
  'retryState?':
    "'RETRY_STATE_UNSPECIFIED' | 'RETRY_STATE_IN_PROGRESS' | 'RETRY_STATE_NON_RETRYABLE_FAILURE' | 'RETRY_STATE_TIMEOUT' | 'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED' | 'RETRY_STATE_RETRY_POLICY_NOT_SET' | 'RETRY_STATE_INTERNAL_SERVER_ERROR' | 'RETRY_STATE_CANCEL_REQUESTED'",
})

export type ChildWorkflowExecutionFailureInfo = typeof ChildWorkflowExecutionFailureInfoSchema.infer

export const NexusOperationFailureInfoSchema = type({
  'scheduledEventId?': type('string').describe('The NexusOperationScheduled event ID.'),
  'endpoint?': type('string').describe('Endpoint name.'),
  'service?': type('string').describe('Service name.'),
  'operation?': type('string').describe('Operation name.'),
  'operationId?': type('string').describe(
    'Operation ID - may be empty if the operation completed synchronously.\n\n Deprecated. Renamed to operation_token.',
  ),
  'operationToken?': type('string').describe(
    'Operation token - may be empty if the operation completed synchronously.',
  ),
}).describe(
  'Representation of the Temporal SDK NexusOperationError object that is returned to workflow callers.',
)

export type NexusOperationFailureInfo = typeof NexusOperationFailureInfoSchema.infer

export const NexusHandlerFailureInfoSchema = type({
  'type?': type('string').describe(
    'The Nexus error type as defined in the spec:\n https://github.com/nexus-rpc/api/blob/main/SPEC.md#predefined-handler-errors.',
  ),
  'retryBehavior?': type(
    "'NEXUS_HANDLER_ERROR_RETRY_BEHAVIOR_UNSPECIFIED' | 'NEXUS_HANDLER_ERROR_RETRY_BEHAVIOR_RETRYABLE' | 'NEXUS_HANDLER_ERROR_RETRY_BEHAVIOR_NON_RETRYABLE'",
  ).describe(
    'Retry behavior, defaults to the retry behavior of the error type as defined in the spec.',
  ),
})

export type NexusHandlerFailureInfo = typeof NexusHandlerFailureInfoSchema.infer

export const FailureSchema = scope({
  PayloadSchema: PayloadSchema,
  ApplicationFailureInfoSchema: ApplicationFailureInfoSchema,
  TimeoutFailureInfoSchema: TimeoutFailureInfoSchema,
  CanceledFailureInfoSchema: CanceledFailureInfoSchema,
  TerminatedFailureInfoSchema: TerminatedFailureInfoSchema,
  ServerFailureInfoSchema: ServerFailureInfoSchema,
  ResetWorkflowFailureInfoSchema: ResetWorkflowFailureInfoSchema,
  ActivityFailureInfoSchema: ActivityFailureInfoSchema,
  ChildWorkflowExecutionFailureInfoSchema: ChildWorkflowExecutionFailureInfoSchema,
  NexusOperationFailureInfoSchema: NexusOperationFailureInfoSchema,
  NexusHandlerFailureInfoSchema: NexusHandlerFailureInfoSchema,
  FailureSchema: {
    'message?': 'string',
    'source?': [
      'string',
      '@',
      'The source this Failure originated in, e.g. TypeScriptSDK / JavaSDK\n In some SDKs this is used to rehydrate the stack trace into an exception object.',
    ],
    'stackTrace?': 'string',
    'encodedAttributes?': [
      'PayloadSchema',
      '@',
      'Alternative way to supply `message` and `stack_trace` and possibly other attributes, used for encryption of\n errors originating in user code which might contain sensitive information.\n The `encoded_attributes` Payload could represent any serializable object, e.g. JSON object or a `Failure` proto\n message.\n\n SDK authors:\n - The SDK should provide a default `encodeFailureAttributes` and `decodeFailureAttributes` implementation that:\n   - Uses a JSON object to represent `{ message, stack_trace }`.\n   - Overwrites the original message with "Encoded failure" to indicate that more information could be extracted.\n   - Overwrites the original stack_trace with an empty string.\n   - The resulting JSON object is converted to Payload using the default PayloadConverter and should be processed\n     by the user-provided PayloadCodec\n\n - If there\'s demand, we could allow overriding the default SDK implementation to encode other opaque Failure attributes.',
    ],
    'cause?': 'FailureSchema',
    'applicationFailureInfo?': 'ApplicationFailureInfoSchema',
    'timeoutFailureInfo?': 'TimeoutFailureInfoSchema',
    'canceledFailureInfo?': 'CanceledFailureInfoSchema',
    'terminatedFailureInfo?': 'TerminatedFailureInfoSchema',
    'serverFailureInfo?': 'ServerFailureInfoSchema',
    'resetWorkflowFailureInfo?': 'ResetWorkflowFailureInfoSchema',
    'activityFailureInfo?': 'ActivityFailureInfoSchema',
    'childWorkflowExecutionFailureInfo?': 'ChildWorkflowExecutionFailureInfoSchema',
    'nexusOperationExecutionFailureInfo?': 'NexusOperationFailureInfoSchema',
    'nexusHandlerFailureInfo?': 'NexusHandlerFailureInfoSchema',
  },
}).export().FailureSchema

export type Failure = typeof FailureSchema.infer

export const WorkerDeploymentVersionSchema = type({
  'buildId?': type('string').describe(
    'A unique identifier for this Version within the Deployment it is a part of.\n Not necessarily unique within the namespace.\n The combination of `deployment_name` and `build_id` uniquely identifies this\n Version within the namespace, because Deployment names are unique within a namespace.',
  ),
  'deploymentName?': type('string').describe(
    'Identifies the Worker Deployment this Version is part of.',
  ),
}).describe(
  'A Worker Deployment Version (Version, for short) represents a\n version of workers within a Worker Deployment. (see documentation of WorkerDeploymentVersionInfo)\n Version records are created in Temporal server automatically when their\n first poller arrives to the server.\n Experimental. Worker Deployment Versions are experimental and might significantly change in the future.',
)

export type WorkerDeploymentVersion = typeof WorkerDeploymentVersionSchema.infer

export const PrioritySchema = type({
  'priorityKey?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Priority key is a positive integer from 1 to n, where smaller integers\n correspond to higher priorities (tasks run sooner). In general, tasks in\n a queue should be processed in close to priority order, although small\n deviations are possible.\n\n The maximum priority value (minimum priority) is determined by server\n configuration, and defaults to 5.\n\n If priority is not present (or zero), then the effective priority will be\n the default priority, which is calculated by (min+max)/2. With the\n default max of 5, and min of 1, that comes out to 3.',
  ),
  'fairnessKey?': type('string').describe(
    'Fairness key is a short string that\'s used as a key for a fairness\n balancing mechanism. It may correspond to a tenant id, or to a fixed\n string like "high" or "low". The default is the empty string.\n\n The fairness mechanism attempts to dispatch tasks for a given key in\n proportion to its weight. For example, using a thousand distinct tenant\n ids, each with a weight of 1.0 (the default) will result in each tenant\n getting a roughly equal share of task dispatch throughput.\n\n (Note: this does not imply equal share of worker capacity! Fairness\n decisions are made based on queue statistics, not\n current worker load.)\n\n As another example, using keys "high" and "low" with weight 9.0 and 1.0\n respectively will prefer dispatching "high" tasks over "low" tasks at a\n 9:1 ratio, while allowing either key to use all worker capacity if the\n other is not present.\n\n All fairness mechanisms, including rate limits, are best-effort and\n probabilistic. The results may not match what a "perfect" algorithm with\n infinite resources would produce. The more unique keys are used, the less\n accurate the results will be.\n\n Fairness keys are limited to 64 bytes.',
  ),
  'fairnessWeight?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Fairness weight for a task can come from multiple sources for\n flexibility. From highest to lowest precedence:\n 1. Weights for a small set of keys can be overridden in task queue\n    configuration with an API.\n 2. It can be attached to the workflow/activity in this field.\n 3. The default weight of 1.0 will be used.\n\n Weight values are clamped to the range [0.001, 1000].',
    ),
}).describe(
  'Priority contains metadata that controls relative ordering of task processing\n when tasks are backed up in a queue. Initially, Priority will be used in\n matching (workflow and activity) task queues. Later it may be used in history\n task queues and in rate limiting decisions.\n\n Priority is attached to workflows and activities. By default, activities\n inherit Priority from the workflow that created them, but may override fields\n when an activity is started or modified.\n\n Despite being named "Priority", this message also contains fields that\n control "fairness" mechanisms.\n\n For all fields, the field not present or equal to zero/empty string means to\n inherit the value from the calling workflow, or if there is no calling\n workflow, then use the default value.\n\n For all fields other than fairness_key, the zero value isn\'t meaningful so\n there\'s no confusion between inherit/default and a meaningful value. For\n fairness_key, the empty string will be interpreted as "inherit". This means\n that if a workflow has a non-empty fairness key, you can\'t override the\n fairness key of its activity to the empty string.\n\n The overall semantics of Priority are:\n 1. First, consider "priority": higher priority (lower number) goes first.\n 2. Then, consider fairness: try to dispatch tasks for different fairness keys\n    in proportion to their weight.\n\n Applications may use any subset of mechanisms that are useful to them and\n leave the other fields to use default values.\n\n Not all queues in the system may support the "full" semantics of all priority\n fields. (Currently only support in matching task queues is planned.)',
)

export type Priority = typeof PrioritySchema.infer

export const SearchAttributesSchema = type({
  'indexedFields?': type({ '[string]': PayloadSchema }),
}).describe(
  'A user-defined set of *indexed* fields that are used/exposed when listing/searching workflows.\n The payload is not serialized in a user-defined way.',
)

export type SearchAttributes = typeof SearchAttributesSchema.infer

export const HeaderSchema = type({ 'fields?': type({ '[string]': PayloadSchema }) }).describe(
  'Contains metadata that can be attached to a variety of requests, like starting a workflow, and\n can be propagated between, for example, workflows and activities.',
)

export type Header = typeof HeaderSchema.infer

export const UserMetadataSchema = type({
  'summary?': PayloadSchema.describe(
    'Short-form text that provides a summary. This payload should be a "json/plain"-encoded payload\n that is a single JSON string for use in user interfaces. User interface formatting may not\n apply to this text when used in "title" situations. The payload data section is limited to 400\n bytes by default.',
  ),
  'details?': PayloadSchema.describe(
    'Long-form text that provides details. This payload should be a "json/plain"-encoded payload\n that is a single JSON string for use in user interfaces. User interface formatting may apply to\n this text in common use. The payload data section is limited to 20000 bytes by default.',
  ),
}).describe('Information a user can set, often for use by user interfaces.')

export type UserMetadata = typeof UserMetadataSchema.infer

export const WorkflowEventEventReferenceSchema = type({
  'eventId?': 'string',
  'eventType?': type.enumerated(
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
  ),
}).describe('EventReference is a direct reference to a history event through the event ID.')

export type WorkflowEventEventReference = typeof WorkflowEventEventReferenceSchema.infer

export const WorkflowEventRequestIdReferenceSchema = type({
  'requestId?': 'string',
  'eventType?': type.enumerated(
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
  ),
}).describe('RequestIdReference is a indirect reference to a history event through the request ID.')

export type WorkflowEventRequestIdReference = typeof WorkflowEventRequestIdReferenceSchema.infer

export const LinkWorkflowEventSchema = type({
  'namespace?': 'string',
  'workflowId?': 'string',
  'runId?': 'string',
  'eventRef?': WorkflowEventEventReferenceSchema,
  'requestIdRef?': WorkflowEventRequestIdReferenceSchema,
})

export type LinkWorkflowEvent = typeof LinkWorkflowEventSchema.infer

export const LinkBatchJobSchema = type({ 'jobId?': 'string' }).describe(
  'A link to a built-in batch job.\n Batch jobs can be used to perform operations on a set of workflows (e.g. terminate, signal, cancel, etc).\n This link can be put on workflow history events generated by actions taken by a batch job.',
)

export type LinkBatchJob = typeof LinkBatchJobSchema.infer

export const LinkActivitySchema = type({
  'namespace?': 'string',
  'activityId?': 'string',
  'runId?': 'string',
}).describe('A link to an activity.')

export type LinkActivity = typeof LinkActivitySchema.infer

export const LinkNexusOperationSchema = type({
  'namespace?': 'string',
  'operationId?': 'string',
  'runId?': 'string',
}).describe('A link to a standalone Nexus operation.')

export type LinkNexusOperation = typeof LinkNexusOperationSchema.infer

export const LinkSchema = type({
  'workflowEvent?': LinkWorkflowEventSchema,
  'batchJob?': LinkBatchJobSchema,
  'activity?': LinkActivitySchema,
  'nexusOperation?': LinkNexusOperationSchema,
}).describe(
  'Link can be associated with history events. It might contain information about an external entity\n related to the history event. For example, workflow A makes a Nexus call that starts workflow B:\n in this case, a history event in workflow A could contain a Link to the workflow started event in\n workflow B, and vice-versa.',
)

export type Link = typeof LinkSchema.infer

export const ActivityExecutionInfoSchema = type({
  'activityId?': type('string').describe(
    'Unique identifier of this activity within its namespace along with run ID (below).',
  ),
  'runId?': 'string',
  'activityType?': ActivityTypeSchema.describe(
    'The type of the activity, a string that maps to a registered activity on a worker.',
  ),
  'status?': type(
    "'ACTIVITY_EXECUTION_STATUS_UNSPECIFIED' | 'ACTIVITY_EXECUTION_STATUS_RUNNING' | 'ACTIVITY_EXECUTION_STATUS_COMPLETED' | 'ACTIVITY_EXECUTION_STATUS_FAILED' | 'ACTIVITY_EXECUTION_STATUS_CANCELED' | 'ACTIVITY_EXECUTION_STATUS_TERMINATED' | 'ACTIVITY_EXECUTION_STATUS_TIMED_OUT'",
  ).describe(
    'A general status for this activity, indicates whether it is currently running or in one of the terminal statuses.',
  ),
  'runState?': type(
    "'PENDING_ACTIVITY_STATE_UNSPECIFIED' | 'PENDING_ACTIVITY_STATE_SCHEDULED' | 'PENDING_ACTIVITY_STATE_STARTED' | 'PENDING_ACTIVITY_STATE_CANCEL_REQUESTED' | 'PENDING_ACTIVITY_STATE_PAUSED' | 'PENDING_ACTIVITY_STATE_PAUSE_REQUESTED'",
  ).describe('More detailed breakdown of ACTIVITY_EXECUTION_STATUS_RUNNING.'),
  'taskQueue?': 'string',
  'scheduleToCloseTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    ),
  'scheduleToStartTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout`.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    ),
  'startToCloseTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Maximum time a single activity attempt is allowed to execute after being picked up by a worker. This\n timeout is always retryable.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    ),
  'heartbeatTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe('Maximum permitted time between successful worker heartbeats.'),
  'retryPolicy?': RetryPolicySchema.describe(
    'The retry policy for the activity. Will never exceed `schedule_to_close_timeout`.',
  ),
  'heartbeatDetails?': PayloadsSchema.describe(
    'Details provided in the last recorded activity heartbeat.',
  ),
  'lastHeartbeatTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the last heartbeat was recorded.'),
  'lastStartedTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the last attempt was started.'),
  'attempt?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The attempt this activity is currently on. Incremented each time a new attempt is scheduled.',
  ),
  'executionDuration?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'How long this activity has been running for, including all attempts and backoff between attempts.',
    ),
  'scheduleTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the activity was originally scheduled via a StartActivityExecution request.'),
  'expirationTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Scheduled time + schedule to close timeout.'),
  'closeTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the activity transitioned to a closed state.'),
  'lastFailure?': FailureSchema.describe('Failure details from the last failed attempt.'),
  'lastWorkerIdentity?': 'string',
  'currentRetryInterval?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Time from the last attempt failure to the next activity retry.\n If the activity is currently running, this represents the next retry interval in case the attempt fails.\n If activity is currently backing off between attempt, this represents the current retry interval.\n If there is no next retry allowed, this field will be null.\n This interval is typically calculated from the specified retry policy, but may be modified if an activity fails\n with a retryable application failure specifying a retry delay.',
    ),
  'lastAttemptCompleteTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time when the last activity attempt completed. If activity has not been completed yet, it will be null.',
  ),
  'nextAttemptScheduleTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time when the next activity attempt will be scheduled.\n If activity is currently scheduled or started, this field will be null.',
  ),
  'lastDeploymentVersion?': WorkerDeploymentVersionSchema.describe(
    'The Worker Deployment Version this activity was dispatched to most recently.\n If nil, the activity has not yet been dispatched or was last dispatched to an unversioned worker.',
  ),
  'priority?': PrioritySchema.describe('Priority metadata.'),
  'stateTransitionCount?': type('string').describe(
    "Incremented each time the activity's state is mutated in persistence.",
  ),
  'stateSizeBytes?': type('string').describe(
    'Updated once on scheduled and once on terminal status.',
  ),
  'searchAttributes?': SearchAttributesSchema,
  'header?': HeaderSchema,
  'userMetadata?': UserMetadataSchema.describe(
    'Metadata for use by user interfaces to display the fixed as-of-start summary and details of the activity.',
  ),
  'canceledReason?': type('string').describe('Set if activity cancelation was requested.'),
  'links?': type(LinkSchema)
    .array()
    .describe('Links to related entities, such as the entity that started this activity.'),
  'totalHeartbeatCount?': type('string').describe(
    'Total number of heartbeats recorded across all attempts of this activity, including retries.',
  ),
}).describe('Information about a standalone activity.')

export type ActivityExecutionInfo = typeof ActivityExecutionInfoSchema.infer

export const ActivityExecutionListInfoSchema = type({
  'activityId?': type('string').describe(
    'A unique identifier of this activity within its namespace along with run ID (below).',
  ),
  'runId?': type('string').describe('The run ID of the standalone activity.'),
  'activityType?': ActivityTypeSchema.describe(
    'The type of the activity, a string that maps to a registered activity on a worker.',
  ),
  'scheduleTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the activity was originally scheduled via a StartActivityExecution request.'),
  'closeTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'If the activity is in a terminal status, this field represents the time the activity transitioned to that status.',
  ),
  'status?': type(
    "'ACTIVITY_EXECUTION_STATUS_UNSPECIFIED' | 'ACTIVITY_EXECUTION_STATUS_RUNNING' | 'ACTIVITY_EXECUTION_STATUS_COMPLETED' | 'ACTIVITY_EXECUTION_STATUS_FAILED' | 'ACTIVITY_EXECUTION_STATUS_CANCELED' | 'ACTIVITY_EXECUTION_STATUS_TERMINATED' | 'ACTIVITY_EXECUTION_STATUS_TIMED_OUT'",
  ).describe(
    'Only scheduled and terminal statuses appear here. More detailed information in PendingActivityInfo but not\n available in the list response.',
  ),
  'searchAttributes?': SearchAttributesSchema.describe('Search attributes from the start request.'),
  'taskQueue?': type('string').describe(
    'The task queue this activity was scheduled on when it was originally started, updated on activity options update.',
  ),
  'stateTransitionCount?': type('string').describe('Updated on terminal status.'),
  'stateSizeBytes?': type('string').describe(
    'Updated once on scheduled and once on terminal status.',
  ),
  'executionDuration?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'The difference between close time and scheduled time.\n This field is only populated if the activity is closed.',
    ),
}).describe(
  'Limited activity information returned in the list response.\n When adding fields here, ensure that it is also present in ActivityExecutionInfo (note that it\n may already be present in ActivityExecutionInfo but not at the top-level).',
)

export type ActivityExecutionListInfo = typeof ActivityExecutionListInfoSchema.infer

export const ActivityExecutionOutcomeSchema = type({
  'result?': PayloadsSchema.describe('The result if the activity completed successfully.'),
  'failure?': FailureSchema.describe('The failure if the activity completed unsuccessfully.'),
}).describe(
  'The outcome of a completed activity execution: either a successful result or a failure.',
)

export type ActivityExecutionOutcome = typeof ActivityExecutionOutcomeSchema.infer

export const TaskQueueSchema = type({
  'name?': 'string',
  'kind?': type(
    "'TASK_QUEUE_KIND_UNSPECIFIED' | 'TASK_QUEUE_KIND_NORMAL' | 'TASK_QUEUE_KIND_STICKY' | 'TASK_QUEUE_KIND_WORKER_COMMANDS'",
  ).describe('Default: TASK_QUEUE_KIND_NORMAL.'),
  'normalName?': type('string').describe(
    'Iff kind == TASK_QUEUE_KIND_STICKY, then this field contains the name of\n the normal task queue that the sticky worker is running on.',
  ),
}).describe('See https://docs.temporal.io/docs/concepts/task-queues/')

export type TaskQueue = typeof TaskQueueSchema.infer

export const ActivityOptionsSchema = type({
  'taskQueue?': TaskQueueSchema,
  'scheduleToCloseTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted. Either this or `start_to_close_timeout` must be specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    ),
  'scheduleToStartTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout` or workflow execution timeout if not\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    ),
  'startToCloseTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Maximum time an activity is allowed to execute after being picked up by a worker. This\n timeout is always retryable. Either this or `schedule_to_close_timeout` must be\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    ),
  'heartbeatTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe('Maximum permitted time between successful worker heartbeats.'),
  'retryPolicy?': RetryPolicySchema.describe(
    'The retry policy for the activity. Will never exceed `schedule_to_close_timeout`.',
  ),
  'priority?': PrioritySchema.describe(
    'Priority metadata. If this message is not present, or any fields are not\n present, they inherit the values from the workflow.',
  ),
})

export type ActivityOptions = typeof ActivityOptionsSchema.infer

export const ActivityPropertiesModifiedExternallyEventAttributesSchema = type({
  'scheduledEventId?': type('string').describe(
    'The id of the `ACTIVITY_TASK_SCHEDULED` event this modification corresponds to.',
  ),
  'newRetryPolicy?': RetryPolicySchema.describe(
    'If set, update the retry policy of the activity, replacing it with the specified one.\n The number of attempts at the activity is preserved.',
  ),
})

export type ActivityPropertiesModifiedExternallyEventAttributes =
  typeof ActivityPropertiesModifiedExternallyEventAttributesSchema.infer

export const ActivityTaskCancelRequestedEventAttributesSchema = type({
  'scheduledEventId?': type('string').describe(
    'The id of the `ACTIVITY_TASK_SCHEDULED` event this cancel request corresponds to',
  ),
  'workflowTaskCompletedEventId?': type('string').describe(
    'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
  ),
})

export type ActivityTaskCancelRequestedEventAttributes =
  typeof ActivityTaskCancelRequestedEventAttributesSchema.infer

export const WorkerVersionStampSchema = type({
  'buildId?': type('string').describe(
    'An opaque whole-worker identifier. Replaces the deprecated `binary_checksum` field when this\n message is included in requests which previously used that.',
  ),
  'useVersioning?': type('boolean').describe(
    'If set, the worker is opting in to worker versioning. Otherwise, this is used only as a\n marker for workflow reset points and the BuildIDs search attribute.',
  ),
}).describe(
  'Deprecated. This message is replaced with `Deployment` and `VersioningBehavior`.\n Identifies the version(s) of a worker that processed a task',
)

export type WorkerVersionStamp = typeof WorkerVersionStampSchema.infer

export const ActivityTaskCanceledEventAttributesSchema = type({
  'details?': PayloadsSchema.describe(
    'Additional information that the activity reported upon confirming cancellation',
  ),
  'latestCancelRequestedEventId?': type('string').describe(
    'id of the most recent `ACTIVITY_TASK_CANCEL_REQUESTED` event which refers to the same\n activity',
  ),
  'scheduledEventId?': type('string').describe(
    'The id of the `ACTIVITY_TASK_SCHEDULED` event this cancel confirmation corresponds to',
  ),
  'startedEventId?': type('string').describe(
    'The id of the `ACTIVITY_TASK_STARTED` event this cancel confirmation corresponds to',
  ),
  'identity?': type('string').describe('id of the worker who canceled this activity'),
  'workerVersion?': WorkerVersionStampSchema.describe(
    'Version info of the worker who processed this workflow task.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
  ),
})

export type ActivityTaskCanceledEventAttributes =
  typeof ActivityTaskCanceledEventAttributesSchema.infer

export const ActivityTaskCompletedEventAttributesSchema = type({
  'result?': PayloadsSchema.describe(
    'Serialized results of the activity. IE: The return value of the activity function',
  ),
  'scheduledEventId?': type('string').describe(
    'The id of the `ACTIVITY_TASK_SCHEDULED` event this completion corresponds to',
  ),
  'startedEventId?': type('string').describe(
    'The id of the `ACTIVITY_TASK_STARTED` event this completion corresponds to',
  ),
  'identity?': type('string').describe('id of the worker that completed this task'),
  'workerVersion?': WorkerVersionStampSchema.describe(
    'Version info of the worker who processed this workflow task.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
  ),
})

export type ActivityTaskCompletedEventAttributes =
  typeof ActivityTaskCompletedEventAttributesSchema.infer

export const ActivityTaskFailedEventAttributesSchema = type({
  'failure?': FailureSchema.describe('Failure details'),
  'scheduledEventId?': type('string').describe(
    'The id of the `ACTIVITY_TASK_SCHEDULED` event this failure corresponds to',
  ),
  'startedEventId?': type('string').describe(
    'The id of the `ACTIVITY_TASK_STARTED` event this failure corresponds to',
  ),
  'identity?': type('string').describe('id of the worker that failed this task'),
  'retryState?':
    "'RETRY_STATE_UNSPECIFIED' | 'RETRY_STATE_IN_PROGRESS' | 'RETRY_STATE_NON_RETRYABLE_FAILURE' | 'RETRY_STATE_TIMEOUT' | 'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED' | 'RETRY_STATE_RETRY_POLICY_NOT_SET' | 'RETRY_STATE_INTERNAL_SERVER_ERROR' | 'RETRY_STATE_CANCEL_REQUESTED'",
  'workerVersion?': WorkerVersionStampSchema.describe(
    'Version info of the worker who processed this workflow task.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
  ),
})

export type ActivityTaskFailedEventAttributes = typeof ActivityTaskFailedEventAttributesSchema.infer

export const ActivityTaskScheduledEventAttributesSchema = type({
  'activityId?': type('string').describe('The worker/user assigned identifier for the activity'),
  'activityType?': ActivityTypeSchema,
  'taskQueue?': TaskQueueSchema,
  'header?': HeaderSchema,
  'input?': PayloadsSchema,
  'scheduleToCloseTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted. Either this or `start_to_close_timeout` must be specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    ),
  'scheduleToStartTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout` or workflow execution timeout if not\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    ),
  'startToCloseTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Maximum time an activity is allowed to execute after being picked up by a worker. This\n timeout is always retryable. Either this or `schedule_to_close_timeout` must be\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    ),
  'heartbeatTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe('Maximum permitted time between successful worker heartbeats.'),
  'workflowTaskCompletedEventId?': type('string').describe(
    'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
  ),
  'retryPolicy?': RetryPolicySchema.describe(
    "Activities are assigned a default retry policy controlled by the service's dynamic\n configuration. Retries will happen up to `schedule_to_close_timeout`. To disable retries set\n retry_policy.maximum_attempts to 1.",
  ),
  'useWorkflowBuildId?': type('boolean').describe(
    "If this is set, the activity would be assigned to the Build ID of the workflow. Otherwise,\n Assignment rules of the activity's Task Queue will be used to determine the Build ID.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]",
  ),
  'priority?': PrioritySchema.describe(
    'Priority metadata. If this message is not present, or any fields are not\n present, they inherit the values from the workflow.',
  ),
})

export type ActivityTaskScheduledEventAttributes =
  typeof ActivityTaskScheduledEventAttributesSchema.infer

export const ActivityTaskStartedEventAttributesSchema = type({
  'scheduledEventId?': type('string').describe(
    'The id of the `ACTIVITY_TASK_SCHEDULED` event this task corresponds to',
  ),
  'identity?': type('string').describe('id of the worker that picked up this task'),
  'requestId?': type('string').describe(
    "This field is populated from the RecordActivityTaskStartedRequest. Matching service would\n set the request_id on the RecordActivityTaskStartedRequest to a new UUID. This is useful\n in case a RecordActivityTaskStarted call succeed but matching doesn't get that response,\n so matching could retry and history service would return success if the request_id matches.\n In that case, matching will continue to deliver the task to worker. Without this field, history\n service would return AlreadyStarted error, and matching would drop the task.",
  ),
  'attempt?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Starting at 1, the number of times this task has been attempted',
  ),
  'lastFailure?': FailureSchema.describe(
    'Will be set to the most recent failure details, if this task has previously failed and then\n been retried.',
  ),
  'workerVersion?': WorkerVersionStampSchema.describe(
    'Version info of the worker to whom this task was dispatched.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
  ),
  'buildIdRedirectCounter?': type('string').describe(
    'Used by server internally to properly reapply build ID redirects to an execution\n when rebuilding it from events.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
  ),
})

export type ActivityTaskStartedEventAttributes =
  typeof ActivityTaskStartedEventAttributesSchema.infer

export const ActivityTaskTimedOutEventAttributesSchema = type({
  'failure?': FailureSchema.describe(
    'If this activity had failed, was retried, and then timed out, that failure is stored as the\n `cause` in here.',
  ),
  'scheduledEventId?': type('string').describe(
    'The id of the `ACTIVITY_TASK_SCHEDULED` event this timeout corresponds to',
  ),
  'startedEventId?': type('string').describe(
    'The id of the `ACTIVITY_TASK_STARTED` event this timeout corresponds to',
  ),
  'retryState?':
    "'RETRY_STATE_UNSPECIFIED' | 'RETRY_STATE_IN_PROGRESS' | 'RETRY_STATE_NON_RETRYABLE_FAILURE' | 'RETRY_STATE_TIMEOUT' | 'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED' | 'RETRY_STATE_RETRY_POLICY_NOT_SET' | 'RETRY_STATE_INTERNAL_SERVER_ERROR' | 'RETRY_STATE_CANCEL_REQUESTED'",
})

export type ActivityTaskTimedOutEventAttributes =
  typeof ActivityTaskTimedOutEventAttributesSchema.infer

export const AlertSchema = type({
  'message?': 'string',
  'severity?': "'SEVERITY_UNSPECIFIED' | 'SEVERITY_HIGH' | 'SEVERITY_MEDIUM' | 'SEVERITY_LOW'",
}).describe('Alert contains notification and severity.')

export type Alert = typeof AlertSchema.infer

export const BackfillRequestSchema = type({
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Time range to evaluate schedule in. Currently, this time range is\n exclusive on start_time and inclusive on end_time. (This is admittedly\n counterintuitive and it may change in the future, so to be safe, use a\n start time strictly before a scheduled time.) Also note that an action\n nominally scheduled in the interval but with jitter that pushes it after\n end_time will not be included.',
  ),
  'endTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'overlapPolicy?': type(
    "'SCHEDULE_OVERLAP_POLICY_UNSPECIFIED' | 'SCHEDULE_OVERLAP_POLICY_SKIP' | 'SCHEDULE_OVERLAP_POLICY_BUFFER_ONE' | 'SCHEDULE_OVERLAP_POLICY_BUFFER_ALL' | 'SCHEDULE_OVERLAP_POLICY_CANCEL_OTHER' | 'SCHEDULE_OVERLAP_POLICY_TERMINATE_OTHER' | 'SCHEDULE_OVERLAP_POLICY_ALLOW_ALL'",
  ).describe('If set, override overlap policy for this request.'),
})

export type BackfillRequest = typeof BackfillRequestSchema.infer

export const BadBinaryInfoSchema = type({
  'reason?': 'string',
  'operator?': 'string',
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type BadBinaryInfo = typeof BadBinaryInfoSchema.infer

export const BadBinariesSchema = type({ 'binaries?': type({ '[string]': BadBinaryInfoSchema }) })

export type BadBinaries = typeof BadBinariesSchema.infer

export const BatchOperationCancellationSchema = type({
  'identity?': type('string').describe('The identity of the worker/client'),
}).describe(
  'BatchOperationCancellation sends cancel requests to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.RequestCancelWorkflowExecutionRequest.\n Ignore first_execution_run_id because this is used for single workflow operation.',
)

export type BatchOperationCancellation = typeof BatchOperationCancellationSchema.infer

export const BatchOperationDeletionSchema = type({
  'identity?': type('string').describe('The identity of the worker/client'),
}).describe(
  'BatchOperationDeletion sends deletion requests to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.DeleteWorkflowExecutionRequest.',
)

export type BatchOperationDeletion = typeof BatchOperationDeletionSchema.infer

export const BatchOperationInfoSchema = type({
  'jobId?': type('string').describe('Batch job ID'),
  'state?': type(
    "'BATCH_OPERATION_STATE_UNSPECIFIED' | 'BATCH_OPERATION_STATE_RUNNING' | 'BATCH_OPERATION_STATE_COMPLETED' | 'BATCH_OPERATION_STATE_FAILED'",
  ).describe('Batch operation state'),
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Batch operation start time'),
  'closeTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Batch operation close time'),
})

export type BatchOperationInfo = typeof BatchOperationInfoSchema.infer

export const ResetOptionsSchema = type({
  'workflowTaskId?': type('string').describe(
    "The id of a specific `WORKFLOW_TASK_COMPLETED`,`WORKFLOW_TASK_TIMED_OUT`, `WORKFLOW_TASK_FAILED`, or\n `WORKFLOW_TASK_STARTED` event to reset to.\n Note that this option doesn't make sense when used as part of a batch request.",
  ),
  'buildId?': type('string').describe(
    "Resets to the first workflow task processed by this build id.\n If the workflow was not processed by the build id, or the workflow task can't be\n determined, no reset will be performed.\n Note that by default, this reset is allowed to be to a prior run in a chain of\n continue-as-new.",
  ),
  'resetReapplyType?': type(
    "'RESET_REAPPLY_TYPE_UNSPECIFIED' | 'RESET_REAPPLY_TYPE_SIGNAL' | 'RESET_REAPPLY_TYPE_NONE' | 'RESET_REAPPLY_TYPE_ALL_ELIGIBLE'",
  ).describe('Deprecated. Use `options`.\n Default: RESET_REAPPLY_TYPE_SIGNAL'),
  'currentRunOnly?': type('boolean').describe(
    'If true, limit the reset to only within the current run. (Applies to build_id targets and\n possibly others in the future.)',
  ),
  'resetReapplyExcludeTypes?': type(
    "'RESET_REAPPLY_EXCLUDE_TYPE_UNSPECIFIED' | 'RESET_REAPPLY_EXCLUDE_TYPE_SIGNAL' | 'RESET_REAPPLY_EXCLUDE_TYPE_UPDATE' | 'RESET_REAPPLY_EXCLUDE_TYPE_NEXUS' | 'RESET_REAPPLY_EXCLUDE_TYPE_CANCEL_REQUEST'",
  )
    .array()
    .describe('Event types not to be reapplied'),
}).describe(
  'Describes where and how to reset a workflow, used for batch reset currently\n and may be used for single-workflow reset later.',
)

export type ResetOptions = typeof ResetOptionsSchema.infer

export const PostResetOperationSignalWorkflowSchema = type({
  'signalName?': type('string').describe(
    'The workflow author-defined name of the signal to send to the workflow.',
  ),
  'input?': PayloadsSchema.describe('Serialized value(s) to provide with the signal.'),
  'header?': HeaderSchema.describe(
    'Headers that are passed with the signal to the processing workflow.',
  ),
  'links?': type(LinkSchema)
    .array()
    .describe('Links to be associated with the WorkflowExecutionSignaled event.'),
}).describe(
  'SignalWorkflow represents sending a signal after a workflow reset.\n Keep the parameter in sync with temporal.api.workflowservice.v1.SignalWorkflowExecutionRequest.',
)

export type PostResetOperationSignalWorkflow = typeof PostResetOperationSignalWorkflowSchema.infer

export const VersioningOverridePinnedOverrideSchema = type({
  'behavior?': type(
    "'PINNED_OVERRIDE_BEHAVIOR_UNSPECIFIED' | 'PINNED_OVERRIDE_BEHAVIOR_PINNED'",
  ).describe(
    'Defaults to PINNED_OVERRIDE_BEHAVIOR_UNSPECIFIED.\n See `PinnedOverrideBehavior` for details.',
  ),
  'version?': WorkerDeploymentVersionSchema.describe(
    'Specifies the Worker Deployment Version to pin this workflow to.\n Required if the target workflow is not already pinned to a version.\n\n If omitted and the target workflow is already pinned, the effective\n pinned version will be the existing pinned version.\n\n If omitted and the target workflow is not pinned, the override request\n will be rejected with a PreconditionFailed error.',
  ),
})

export type VersioningOverridePinnedOverride = typeof VersioningOverridePinnedOverrideSchema.infer

export const DeploymentSchema = type({
  'seriesName?': type('string').describe(
    'Different versions of the same worker service/application are related together by having a\n shared series name.\n Out of all deployments of a series, one can be designated as the current deployment, which\n receives new workflow executions and new tasks of workflows with\n `VERSIONING_BEHAVIOR_AUTO_UPGRADE` versioning behavior.',
  ),
  'buildId?': type('string').describe(
    'Build ID changes with each version of the worker when the worker program code and/or config\n changes.',
  ),
}).describe(
  '`Deployment` identifies a deployment of Temporal workers. The combination of deployment series\n name + build ID serves as the identifier. User can use `WorkerDeploymentOptions` in their worker\n programs to specify these values.\n Deprecated.',
)

export type Deployment = typeof DeploymentSchema.infer

export const VersioningOverrideSchema = type({
  'pinned?': VersioningOverridePinnedOverrideSchema.describe(
    'Override the workflow to have Pinned behavior.',
  ),
  'autoUpgrade?': type('boolean').describe('Override the workflow to have AutoUpgrade behavior.'),
  'behavior?': type(
    "'VERSIONING_BEHAVIOR_UNSPECIFIED' | 'VERSIONING_BEHAVIOR_PINNED' | 'VERSIONING_BEHAVIOR_AUTO_UPGRADE'",
  ).describe('Required.\n Deprecated. Use `override`.'),
  'deployment?': DeploymentSchema.describe(
    'Required if behavior is `PINNED`. Must be null if behavior is `AUTO_UPGRADE`.\n Identifies the worker deployment to pin the workflow to.\n Deprecated. Use `override.pinned.version`.',
  ),
  'pinnedVersion?': type('string').describe(
    'Required if behavior is `PINNED`. Must be absent if behavior is not `PINNED`.\n Identifies the worker deployment version to pin the workflow to, in the format\n "<deployment_name>.<build_id>".\n Deprecated. Use `override.pinned.version`.',
  ),
}).describe(
  'Used to override the versioning behavior (and pinned deployment version, if applicable) of a\n specific workflow execution. If set, this override takes precedence over worker-sent values.\n See `WorkflowExecutionInfo.VersioningInfo` for more information.\n\n To remove the override, call `UpdateWorkflowExecutionOptions` with a null\n `VersioningOverride`, and use the `update_mask` to indicate that it should be mutated.\n\n Pinned behavior overrides are automatically inherited by child workflows, workflow retries, continue-as-new\n workflows, and cron workflows.',
)

export type VersioningOverride = typeof VersioningOverrideSchema.infer

export const TimeSkippingConfigSchema = type({
  'enabled?': type('boolean').describe(
    'Enables or disables time skipping for this workflow execution.',
  ),
  'maxSkippedDuration?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe('Maximum total virtual time that can be skipped.'),
  'maxElapsedDuration?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Maximum elapsed time since time skipping was enabled.\n This includes both skipped time and real time elapsing.',
    ),
}).describe(
  'Configuration for time skipping during a workflow execution.\n When enabled, virtual time advances automatically whenever there is no in-flight work.\n In-flight work includes activities, child workflows, Nexus operations, signal/cancel external workflow operations,\n and possibly other features added in the future.\n User timers are not classified as in-flight work and will be skipped over.\n When time advances, it skips to the earlier of the next user timer or the configured bound, if either exists.\n \n Propagation behavior of time skipping:\n The enabled flag, bound fields, and accumulated skipped duration are propagated to related executions as follows:\n (1) Child workflows and continue-as-new: both the configuration and the accumulated skipped duration are\n     inherited from the current execution. The configured bound is shared between the inherited skipped\n     duration and any additional duration skipped by the new run.\n (2) Retry and cron: the configuration and accumulated skipped duration are inherited as recorded when the\n     current workflow started; the accumulated skipped duration of the current run is not propagated.\n (3) Reset: the new run retains the time-skipping configuration of the current execution. Because reset replays\n     all events up to the reset point and re-applies any UpdateWorkflowExecutionOptions changes made after that\n     point, the resulting run ends up with the same final time-skipping configuration as the previous run.',
)

export type TimeSkippingConfig = typeof TimeSkippingConfigSchema.infer

export const WorkflowExecutionOptionsSchema = type({
  'versioningOverride?': VersioningOverrideSchema.describe(
    'If set, takes precedence over the Versioning Behavior sent by the SDK on Workflow Task completion.',
  ),
  'priority?': PrioritySchema.describe(
    "If set, overrides the workflow's priority sent by the SDK.",
  ),
  'timeSkippingConfig?': TimeSkippingConfigSchema.describe(
    'Time-skipping configuration for this workflow execution.\n If not set, the time-skipping configuration is not updated by this request;\n the existing configuration is preserved.',
  ),
})

export type WorkflowExecutionOptions = typeof WorkflowExecutionOptionsSchema.infer

export const PostResetOperationUpdateWorkflowOptionsSchema = type({
  'workflowExecutionOptions?': WorkflowExecutionOptionsSchema.describe(
    'Update Workflow options that were originally specified via StartWorkflowExecution. Partial updates are accepted and controlled by update_mask.',
  ),
  'updateMask?': type('string').describe(
    'Controls which fields from `workflow_execution_options` will be applied.\n To unset a field, set it to null and use the update mask to indicate that it should be mutated.',
  ),
}).describe(
  'UpdateWorkflowOptions represents updating workflow execution options after a workflow reset.\n Keep the parameters in sync with temporal.api.workflowservice.v1.UpdateWorkflowExecutionOptionsRequest.',
)

export type PostResetOperationUpdateWorkflowOptions =
  typeof PostResetOperationUpdateWorkflowOptionsSchema.infer

export const PostResetOperationSchema = type({
  'signalWorkflow?': PostResetOperationSignalWorkflowSchema,
  'updateWorkflowOptions?': PostResetOperationUpdateWorkflowOptionsSchema,
}).describe(
  'PostResetOperation represents an operation to be performed on the new workflow execution after a workflow reset.',
)

export type PostResetOperation = typeof PostResetOperationSchema.infer

export const BatchOperationResetSchema = type({
  'identity?': type('string').describe('The identity of the worker/client.'),
  'options?': ResetOptionsSchema.describe(
    'Describes what to reset to and how. If set, `reset_type` and `reset_reapply_type` are ignored.',
  ),
  'resetType?': type(
    "'RESET_TYPE_UNSPECIFIED' | 'RESET_TYPE_FIRST_WORKFLOW_TASK' | 'RESET_TYPE_LAST_WORKFLOW_TASK'",
  ).describe('Deprecated. Use `options`.'),
  'resetReapplyType?': type(
    "'RESET_REAPPLY_TYPE_UNSPECIFIED' | 'RESET_REAPPLY_TYPE_SIGNAL' | 'RESET_REAPPLY_TYPE_NONE' | 'RESET_REAPPLY_TYPE_ALL_ELIGIBLE'",
  ).describe('Deprecated. Use `options`.'),
  'postResetOperations?': type(PostResetOperationSchema)
    .array()
    .describe(
      'Operations to perform after the workflow has been reset. These operations will be applied\n to the *new* run of the workflow execution in the order they are provided.\n All operations are applied to the workflow before the first new workflow task is generated',
    ),
}).describe(
  'BatchOperationReset sends reset requests to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.ResetWorkflowExecutionRequest.',
)

export type BatchOperationReset = typeof BatchOperationResetSchema.infer

export const BatchOperationResetActivitiesSchema = type({
  'identity?': type('string').describe('The identity of the worker/client.'),
  'type?': 'string',
  'matchAll?': 'boolean',
  'resetAttempts?': type('boolean').describe(
    'Setting this flag will also reset the number of attempts.',
  ),
  'resetHeartbeat?': type('boolean').describe(
    'Setting this flag will also reset the heartbeat details.',
  ),
  'keepPaused?': type('boolean').describe(
    'If activity is paused, it will remain paused after reset',
  ),
  'jitter?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'If set, the activity will start at a random time within the specified jitter\n duration, introducing variability to the start time.',
    ),
  'restoreOriginalOptions?': type('boolean').describe(
    'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first ActivityTaskScheduled event.',
  ),
}).describe(
  'BatchOperationResetActivities sends activity reset requests in a batch.\n NOTE: keep in sync with temporal.api.workflowservice.v1.ResetActivityRequest',
)

export type BatchOperationResetActivities = typeof BatchOperationResetActivitiesSchema.infer

export const BatchOperationSignalSchema = type({
  'signal?': type('string').describe(
    'The workflow author-defined name of the signal to send to the workflow',
  ),
  'input?': PayloadsSchema.describe('Serialized value(s) to provide with the signal'),
  'header?': HeaderSchema.describe(
    'Headers that are passed with the signal to the processing workflow.\n These can include things like auth or tracing tokens.',
  ),
  'identity?': type('string').describe('The identity of the worker/client'),
}).describe(
  'BatchOperationSignal sends signals to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.SignalWorkflowExecutionRequest.',
)

export type BatchOperationSignal = typeof BatchOperationSignalSchema.infer

export const BatchOperationTerminationSchema = type({
  'details?': PayloadsSchema.describe('Serialized value(s) to provide to the termination event'),
  'identity?': type('string').describe('The identity of the worker/client'),
}).describe(
  'BatchOperationTermination sends terminate requests to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.TerminateWorkflowExecutionRequest.\n Ignore first_execution_run_id because this is used for single workflow operation.',
)

export type BatchOperationTermination = typeof BatchOperationTerminationSchema.infer

export const BatchOperationUnpauseActivitiesSchema = type({
  'identity?': type('string').describe('The identity of the worker/client.'),
  'type?': 'string',
  'matchAll?': 'boolean',
  'resetAttempts?': type('boolean').describe(
    'Setting this flag will also reset the number of attempts.',
  ),
  'resetHeartbeat?': type('boolean').describe(
    'Setting this flag will also reset the heartbeat details.',
  ),
  'jitter?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'If set, the activity will start at a random time within the specified jitter\n duration, introducing variability to the start time.',
    ),
}).describe('BatchOperationUnpauseActivities sends unpause requests to batch workflows.')

export type BatchOperationUnpauseActivities = typeof BatchOperationUnpauseActivitiesSchema.infer

export const BatchOperationUpdateActivityOptionsSchema = type({
  'identity?': type('string').describe('The identity of the worker/client.'),
  'type?': 'string',
  'matchAll?': 'boolean',
  'activityOptions?': ActivityOptionsSchema.describe(
    'Update Activity options. Partial updates are accepted and controlled by update_mask.',
  ),
  'updateMask?': type('string').describe(
    'Controls which fields from `activity_options` will be applied',
  ),
  'restoreOriginal?': type('boolean').describe(
    'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first ActivityTaskScheduled event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
  ),
}).describe(
  'BatchOperationUpdateActivityOptions sends an update-activity-options requests in a batch.\n NOTE: keep in sync with temporal.api.workflowservice.v1.UpdateActivityRequest',
)

export type BatchOperationUpdateActivityOptions =
  typeof BatchOperationUpdateActivityOptionsSchema.infer

export const BatchOperationUpdateWorkflowExecutionOptionsSchema = type({
  'identity?': type('string').describe('The identity of the worker/client.'),
  'workflowExecutionOptions?': WorkflowExecutionOptionsSchema.describe(
    'Update Workflow options that were originally specified via StartWorkflowExecution. Partial updates are accepted and controlled by update_mask.',
  ),
  'updateMask?': type('string').describe(
    'Controls which fields from `workflow_execution_options` will be applied.\n To unset a field, set it to null and use the update mask to indicate that it should be mutated.',
  ),
}).describe(
  'BatchOperationUpdateWorkflowExecutionOptions sends UpdateWorkflowExecutionOptions requests to batch workflows.\n Keep the parameters in sync with temporal.api.workflowservice.v1.UpdateWorkflowExecutionOptionsRequest.',
)

export type BatchOperationUpdateWorkflowExecutionOptions =
  typeof BatchOperationUpdateWorkflowExecutionOptionsSchema.infer

export const RampByPercentageSchema = type({
  'rampPercentage?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Acceptable range is [0,100).'),
})

export type RampByPercentage = typeof RampByPercentageSchema.infer

export const BuildIdAssignmentRuleSchema = type({
  'targetBuildId?': 'string',
  'percentageRamp?': RampByPercentageSchema.describe(
    'This ramp is useful for gradual Blue/Green deployments (and similar)\n where you want to send a certain portion of the traffic to the target\n Build ID.',
  ),
}).describe(
  'Assignment rules are applied to *new* Workflow and Activity executions at\n schedule time to assign them to a Build ID.\n\n Assignment rules will not be used in the following cases:\n    - Child Workflows or Continue-As-New Executions who inherit their\n      parent/previous Workflow\'s assigned Build ID (by setting the\n      `inherit_build_id` flag - default behavior in SDKs when the same Task Queue\n      is used.)\n    - An Activity that inherits the assigned Build ID of its Workflow (by\n      setting the `use_workflow_build_id` flag - default behavior in SDKs\n      when the same Task Queue is used.)\n\n In absence of (applicable) redirect rules (`CompatibleBuildIdRedirectRule`s)\n the task will be dispatched to Workers of the Build ID determined by the\n assignment rules (or inherited). Otherwise, the final Build ID will be\n determined by the redirect rules.\n\n Once a Workflow completes its first Workflow Task in a particular Build ID it\n stays in that Build ID regardless of changes to assignment rules. Redirect\n rules can be used to move the workflow to another compatible Build ID.\n\n When using Worker Versioning on a Task Queue, in the steady state,\n there should typically be a single assignment rule to send all new executions\n to the latest Build ID. Existence of at least one such "unconditional"\n rule at all times is enforces by the system, unless the `force` flag is used\n by the user when replacing/deleting these rules (for exceptional cases).\n\n During a deployment, one or more additional rules can be added to assign a\n subset of the tasks to a new Build ID based on a "ramp percentage".\n\n When there are multiple assignment rules for a Task Queue, the rules are\n evaluated in order, starting from index 0. The first applicable rule will be\n applied and the rest will be ignored.\n\n In the event that no assignment rule is applicable on a task (or the Task\n Queue is simply not versioned), the tasks will be dispatched to an\n unversioned Worker.',
)

export type BuildIdAssignmentRule = typeof BuildIdAssignmentRuleSchema.infer

export const TaskQueueReachabilitySchema = type({
  'taskQueue?': 'string',
  'reachability?': type(
    "'TASK_REACHABILITY_UNSPECIFIED' | 'TASK_REACHABILITY_NEW_WORKFLOWS' | 'TASK_REACHABILITY_EXISTING_WORKFLOWS' | 'TASK_REACHABILITY_OPEN_WORKFLOWS' | 'TASK_REACHABILITY_CLOSED_WORKFLOWS'",
  )
    .array()
    .describe(
      'Task reachability for a worker in a single task queue.\n See the TaskReachability docstring for information about each enum variant.\n If reachability is empty, this worker is considered unreachable in this task queue.',
    ),
}).describe('Reachability of tasks for a worker on a single task queue.')

export type TaskQueueReachability = typeof TaskQueueReachabilitySchema.infer

export const BuildIdReachabilitySchema = type({
  'buildId?': type('string').describe('A build id or empty if unversioned.'),
  'taskQueueReachability?': type(TaskQueueReachabilitySchema)
    .array()
    .describe('Reachability per task queue.'),
}).describe('Reachability of tasks for a worker by build id, in one or more task queues.')

export type BuildIdReachability = typeof BuildIdReachabilitySchema.infer

export const CalendarSpecSchema = type({
  'second?': type('string').describe('Expression to match seconds. Default: 0'),
  'minute?': type('string').describe('Expression to match minutes. Default: 0'),
  'hour?': type('string').describe('Expression to match hours. Default: 0'),
  'dayOfMonth?': type('string').describe(
    'Expression to match days of the month. Default: *\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: standard name of field --)',
  ),
  'month?': type('string').describe('Expression to match months. Default: *'),
  'year?': type('string').describe('Expression to match years. Default: *'),
  'dayOfWeek?': type('string').describe('Expression to match days of the week. Default: *'),
  'comment?': type('string').describe('Free-form comment describing the intention of this spec.'),
}).describe(
  'CalendarSpec describes an event specification relative to the calendar,\n similar to a traditional cron specification, but with labeled fields. Each\n field can be one of:\n   *: matches always\n   x: matches when the field equals x\n   x/y : matches when the field equals x+n*y where n is an integer\n   x-z: matches when the field is between x and z inclusive\n   w,x,y,...: matches when the field is one of the listed values\n Each x, y, z, ... is either a decimal integer, or a month or day of week name\n or abbreviation (in the appropriate fields).\n A timestamp matches if all fields match.\n Note that fields have different default values, for convenience.\n Note that the special case that some cron implementations have for treating\n day_of_month and day_of_week as "or" instead of "and" when both are set is\n not implemented.\n day_of_week can accept 0 or 7 as Sunday\n CalendarSpec gets compiled into StructuredCalendarSpec, which is what will be\n returned if you describe the schedule.',
)

export type CalendarSpec = typeof CalendarSpecSchema.infer

export const CallbackNexusSchema = type({
  'url?': type('string').describe('Callback URL.'),
  'header?': type({ '[string]': 'string' }).describe('Header to attach to callback request.'),
})

export type CallbackNexus = typeof CallbackNexusSchema.infer

export const CallbackInternalSchema = type({
  'data?': type('string').describe('Opaque internal data.'),
}).describe(
  'Callbacks to be delivered internally within the system.\n This variant is not settable in the API and will be rejected by the service with an INVALID_ARGUMENT error.\n The only reason that this is exposed is because callbacks are replicated across clusters via the\n WorkflowExecutionStarted event, which is defined in the public API.',
)

export type CallbackInternal = typeof CallbackInternalSchema.infer

export const CallbackSchema = type({
  'nexus?': CallbackNexusSchema,
  'internal?': CallbackInternalSchema,
  'links?': type(LinkSchema)
    .array()
    .describe(
      'Links associated with the callback. It can be used to link to underlying resources of the\n callback.',
    ),
}).describe('Callback to attach to various events in the system, e.g. workflow run completion.')

export type Callback = typeof CallbackSchema.infer

export const CallbackInfoSchema = type({
  'callback?': CallbackSchema.describe(
    'Information on how this callback should be invoked (e.g. its URL and type).',
  ),
  'registrationTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the callback was registered.'),
  'state?': type(
    "'CALLBACK_STATE_UNSPECIFIED' | 'CALLBACK_STATE_STANDBY' | 'CALLBACK_STATE_SCHEDULED' | 'CALLBACK_STATE_BACKING_OFF' | 'CALLBACK_STATE_FAILED' | 'CALLBACK_STATE_SUCCEEDED' | 'CALLBACK_STATE_BLOCKED'",
  ).describe('The current state of the callback.'),
  'attempt?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of attempts made to deliver the callback.\n This number represents a minimum bound since the attempt is incremented after the callback request completes.',
  ),
  'lastAttemptCompleteTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the last attempt completed.'),
  'lastAttemptFailure?': FailureSchema.describe("The last attempt's failure, if any."),
  'nextAttemptScheduleTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the next attempt is scheduled.'),
  'blockedReason?': type('string').describe(
    'If the state is BLOCKED, blocked reason provides additional information.',
  ),
}).describe(
  'Common callback information. Specific CallbackInfo messages should embed this and may include additional fields.',
)

export type CallbackInfo = typeof CallbackInfoSchema.infer

export const ChildWorkflowExecutionCanceledEventAttributesSchema = type({
  'details?': PayloadsSchema,
  'namespace?': type('string').describe(
    'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
  ),
  'namespaceId?': 'string',
  'workflowExecution?': WorkflowExecutionSchema,
  'workflowType?': WorkflowTypeSchema,
  'initiatedEventId?': type('string').describe(
    'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
  ),
  'startedEventId?': type('string').describe(
    'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
  ),
})

export type ChildWorkflowExecutionCanceledEventAttributes =
  typeof ChildWorkflowExecutionCanceledEventAttributesSchema.infer

export const ChildWorkflowExecutionCompletedEventAttributesSchema = type({
  'result?': PayloadsSchema,
  'namespace?': type('string').describe(
    'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
  ),
  'namespaceId?': 'string',
  'workflowExecution?': WorkflowExecutionSchema,
  'workflowType?': WorkflowTypeSchema,
  'initiatedEventId?': type('string').describe(
    'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
  ),
  'startedEventId?': type('string').describe(
    'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
  ),
})

export type ChildWorkflowExecutionCompletedEventAttributes =
  typeof ChildWorkflowExecutionCompletedEventAttributesSchema.infer

export const ChildWorkflowExecutionFailedEventAttributesSchema = type({
  'failure?': FailureSchema,
  'namespace?': type('string').describe(
    'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
  ),
  'namespaceId?': 'string',
  'workflowExecution?': WorkflowExecutionSchema,
  'workflowType?': WorkflowTypeSchema,
  'initiatedEventId?': type('string').describe(
    'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
  ),
  'startedEventId?': type('string').describe(
    'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
  ),
  'retryState?':
    "'RETRY_STATE_UNSPECIFIED' | 'RETRY_STATE_IN_PROGRESS' | 'RETRY_STATE_NON_RETRYABLE_FAILURE' | 'RETRY_STATE_TIMEOUT' | 'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED' | 'RETRY_STATE_RETRY_POLICY_NOT_SET' | 'RETRY_STATE_INTERNAL_SERVER_ERROR' | 'RETRY_STATE_CANCEL_REQUESTED'",
})

export type ChildWorkflowExecutionFailedEventAttributes =
  typeof ChildWorkflowExecutionFailedEventAttributesSchema.infer

export const ChildWorkflowExecutionStartedEventAttributesSchema = type({
  'namespace?': type('string').describe(
    'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
  ),
  'namespaceId?': 'string',
  'initiatedEventId?': type('string').describe(
    'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
  ),
  'workflowExecution?': WorkflowExecutionSchema,
  'workflowType?': WorkflowTypeSchema,
  'header?': HeaderSchema,
})

export type ChildWorkflowExecutionStartedEventAttributes =
  typeof ChildWorkflowExecutionStartedEventAttributesSchema.infer

export const ChildWorkflowExecutionTerminatedEventAttributesSchema = type({
  'namespace?': type('string').describe(
    'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
  ),
  'namespaceId?': 'string',
  'workflowExecution?': WorkflowExecutionSchema,
  'workflowType?': WorkflowTypeSchema,
  'initiatedEventId?': type('string').describe(
    'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
  ),
  'startedEventId?': type('string').describe(
    'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
  ),
})

export type ChildWorkflowExecutionTerminatedEventAttributes =
  typeof ChildWorkflowExecutionTerminatedEventAttributesSchema.infer

export const ChildWorkflowExecutionTimedOutEventAttributesSchema = type({
  'namespace?': type('string').describe(
    'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
  ),
  'namespaceId?': 'string',
  'workflowExecution?': WorkflowExecutionSchema,
  'workflowType?': WorkflowTypeSchema,
  'initiatedEventId?': type('string').describe(
    'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
  ),
  'startedEventId?': type('string').describe(
    'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
  ),
  'retryState?':
    "'RETRY_STATE_UNSPECIFIED' | 'RETRY_STATE_IN_PROGRESS' | 'RETRY_STATE_NON_RETRYABLE_FAILURE' | 'RETRY_STATE_TIMEOUT' | 'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED' | 'RETRY_STATE_RETRY_POLICY_NOT_SET' | 'RETRY_STATE_INTERNAL_SERVER_ERROR' | 'RETRY_STATE_CANCEL_REQUESTED'",
})

export type ChildWorkflowExecutionTimedOutEventAttributes =
  typeof ChildWorkflowExecutionTimedOutEventAttributesSchema.infer

export const ClusterReplicationConfigSchema = type({ 'clusterName?': 'string' })

export type ClusterReplicationConfig = typeof ClusterReplicationConfigSchema.infer

export const CompatibleBuildIdRedirectRuleSchema = type({
  'sourceBuildId?': 'string',
  'targetBuildId?': type('string').describe(
    'Target Build ID must be compatible with the Source Build ID; that is it\n must be able to process event histories made by the Source Build ID by\n using [Patching](https://docs.temporal.io/workflows#patching) or other\n means.',
  ),
}).describe(
  "These rules apply to tasks assigned to a particular Build ID\n (`source_build_id`) to redirect them to another *compatible* Build ID\n (`target_build_id`).\n\n It is user's responsibility to ensure that the target Build ID is compatible\n with the source Build ID (e.g. by using the Patching API).\n\n Most deployments are not expected to need these rules, however following\n situations can greatly benefit from redirects:\n  - Need to move long-running Workflow Executions from an old Build ID to a\n    newer one.\n  - Need to hotfix some broken or stuck Workflow Executions.\n\n In steady state, redirect rules are beneficial when dealing with old\n Executions ran on now-decommissioned Build IDs:\n  - To redirecting the Workflow Queries to the current (compatible) Build ID.\n  - To be able to Reset an old Execution so it can run on the current\n    (compatible) Build ID.\n\n Redirect rules can be chained.",
)

export type CompatibleBuildIdRedirectRule = typeof CompatibleBuildIdRedirectRuleSchema.infer

export const CompatibleVersionSetSchema = type({
  'buildIds?': type('string[]').describe(
    'All the compatible versions, unordered, except for the last element, which is considered the set "default".',
  ),
}).describe(
  'Used by the worker versioning APIs, represents an unordered set of one or more versions which are\n considered to be compatible with each other. Currently the versions are always worker build IDs.',
)

export type CompatibleVersionSet = typeof CompatibleVersionSetSchema.infer

export const ComputeProviderSchema = type({
  'type?': type('string').describe(
    'Type of the compute provider. This string is implementation-specific and\n can be used by implementations to understand how to interpret the\n contents of the provider_details field.',
  ),
  'details?': PayloadSchema.describe(
    "Contains provider-specific instructions and configuration.\n For server-implemented providers, use the SDK's default content\n converter to ensure the server can understand it.\n For remote-implemented providers, you might use your own content\n converters according to what the remote endpoints understand.",
  ),
  'nexusEndpoint?': type('string').describe(
    'Optional. If the compute provider is a Nexus service, this should point\n there.',
  ),
}).describe(
  "ComputeProvider stores information used by a worker control plane controller\n to respond to worker lifecycle events. For example, when a Task is received\n on a TaskQueue that has no active pollers, a serverless worker lifecycle\n controller might need to invoke an AWS Lambda Function that itself ends up\n calling the SDK's worker.New() function.",
)

export type ComputeProvider = typeof ComputeProviderSchema.infer

export const ComputeScalerSchema = type({
  'type?': type('string').describe(
    'Type of the compute scaler. this string is implementation-specific and\n can be used by implementations to understand how to interpret the\n contents of the scaler_details field.',
  ),
  'details?': PayloadSchema.describe(
    "Contains scaler-specific instructions and configuration.\n For server-implemented scalers, use the SDK's default data\n converter to ensure the server can understand it.\n For remote-implemented scalers, you might use your own data\n converters according to what the remote endpoints understand.",
  ),
}).describe(
  'ComputeScaler instructs the Temporal Service when to scale up or down the number of\n Workers that comprise a WorkerDeployment.',
)

export type ComputeScaler = typeof ComputeScalerSchema.infer

export const ComputeConfigScalingGroupSchema = type({
  'taskQueueTypes?': type(
    "'TASK_QUEUE_TYPE_UNSPECIFIED' | 'TASK_QUEUE_TYPE_WORKFLOW' | 'TASK_QUEUE_TYPE_ACTIVITY' | 'TASK_QUEUE_TYPE_NEXUS'",
  )
    .array()
    .describe(
      'Optional. The set of task queue types this scaling group serves.\n If not provided, this scaling group serves all not otherwise defined\n task types.',
    ),
  'provider?': ComputeProviderSchema.describe(
    'Stores instructions for a worker control plane controller how to respond\n to worker lifeycle events.',
  ),
  'scaler?': ComputeScalerSchema.describe(
    'Informs a worker lifecycle controller *when* and *how often* to perform\n certain worker lifecycle actions like starting a serverless worker.',
  ),
})

export type ComputeConfigScalingGroup = typeof ComputeConfigScalingGroupSchema.infer

export const ComputeConfigSchema = type({
  'scalingGroups?': type({ '[string]': ComputeConfigScalingGroupSchema }).describe(
    'Each scaling group describes a compute config for a specific subset of the worker\n deployment version: covering a specific set of task types and/or regions.\n Having different configurations for different task types, allows independent\n tuning of activity and workflow task processing (for example).\n\n The key of the map is the ID of the scaling group used to reference it in subsequent\n update calls.',
  ),
}).describe(
  'ComputeConfig stores configuration that helps a worker control plane\n controller understand *when* and *how* to respond to worker lifecycle\n events.',
)

export type ComputeConfig = typeof ComputeConfigSchema.infer

export const ComputeConfigScalingGroupSummarySchema = type({
  'taskQueueTypes?': type(
    "'TASK_QUEUE_TYPE_UNSPECIFIED' | 'TASK_QUEUE_TYPE_WORKFLOW' | 'TASK_QUEUE_TYPE_ACTIVITY' | 'TASK_QUEUE_TYPE_NEXUS'",
  ).array(),
  'providerType?': 'string',
})

export type ComputeConfigScalingGroupSummary = typeof ComputeConfigScalingGroupSummarySchema.infer

export const ComputeConfigScalingGroupUpdateSchema = type({
  'scalingGroup?': ComputeConfigScalingGroupSchema,
  'updateMask?': type('string').describe(
    'Controls which fields from `scaling_group` will be applied. Semantics:\n - Mask is ignored for new scaling groups (only applicable when scaling group already exists).\n - Empty mask for an existing scaling group is no-op: no change.\n - Non-empty mask for an existing scaling group will update/unset only to the fields\n   mentioned in the mask.\n - Accepted paths: "task_queue_types", "provider", "provider.type", "provider.details",\n   "provider.nexus_endpoint", "scaler", "scaler.type", "scaler.details"',
  ),
})

export type ComputeConfigScalingGroupUpdate = typeof ComputeConfigScalingGroupUpdateSchema.infer

export const ComputeConfigSummarySchema = type({
  'scalingGroups?': type({ '[string]': ComputeConfigScalingGroupSummarySchema }),
}).describe('A subset of information in ComputeConfig optimized for list views.')

export type ComputeConfigSummary = typeof ComputeConfigSummarySchema.infer

export const ConfigMetadataSchema = type({
  'reason?': type('string').describe('Reason for why the config was set.'),
  'updateIdentity?': type('string').describe(
    "Identity of the last updater.\n Set by the request's identity field.",
  ),
  'updateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time of the last update.'),
})

export type ConfigMetadata = typeof ConfigMetadataSchema.infer

export const CountActivityExecutionsResponseAggregationGroupSchema = type({
  'groupValues?': type(PayloadSchema).array(),
  'count?': 'string',
})

export type CountActivityExecutionsResponseAggregationGroup =
  typeof CountActivityExecutionsResponseAggregationGroupSchema.infer

export const CountActivityExecutionsResponseSchema = type({
  'count?': type('string').describe(
    'If `query` is not grouping by any field, the count is an approximate number\n of activities that match the query.\n If `query` is grouping by a field, the count is simply the sum of the counts\n of the groups returned in the response. This number can be smaller than the\n total number of activities matching the query.',
  ),
  'groups?': type(CountActivityExecutionsResponseAggregationGroupSchema)
    .array()
    .describe(
      'Contains the groups if the request is grouping by a field.\n The list might not be complete, and the counts of each group is approximate.',
    ),
})

export type CountActivityExecutionsResponse = typeof CountActivityExecutionsResponseSchema.infer

export const CountNexusOperationExecutionsResponseAggregationGroupSchema = type({
  'groupValues?': type(PayloadSchema).array(),
  'count?': 'string',
})

export type CountNexusOperationExecutionsResponseAggregationGroup =
  typeof CountNexusOperationExecutionsResponseAggregationGroupSchema.infer

export const CountNexusOperationExecutionsResponseSchema = type({
  'count?': type('string').describe(
    'If `query` is not grouping by any field, the count is an approximate number\n of operations that match the query.\n If `query` is grouping by a field, the count is simply the sum of the counts\n of the groups returned in the response. This number can be smaller than the\n total number of operations matching the query.',
  ),
  'groups?': type(CountNexusOperationExecutionsResponseAggregationGroupSchema)
    .array()
    .describe(
      'Contains the groups if the request is grouping by a field.\n The list might not be complete, and the counts of each group is approximate.',
    ),
})

export type CountNexusOperationExecutionsResponse =
  typeof CountNexusOperationExecutionsResponseSchema.infer

export const CountSchedulesResponseAggregationGroupSchema = type({
  'groupValues?': type(PayloadSchema).array(),
  'count?': 'string',
})

export type CountSchedulesResponseAggregationGroup =
  typeof CountSchedulesResponseAggregationGroupSchema.infer

export const CountSchedulesResponseSchema = type({
  'count?': type('string').describe(
    'If `query` is not grouping by any field, the count is an approximate number\n of schedules that match the query.\n If `query` is grouping by a field, the count is simply the sum of the counts\n of the groups returned in the response. This number can be smaller than the\n total number of schedules matching the query.',
  ),
  'groups?': type(CountSchedulesResponseAggregationGroupSchema)
    .array()
    .describe(
      'Contains the groups if the request is grouping by a field.\n The list might not be complete, and the counts of each group is approximate.',
    ),
})

export type CountSchedulesResponse = typeof CountSchedulesResponseSchema.infer

export const CountWorkflowExecutionsResponseAggregationGroupSchema = type({
  'groupValues?': type(PayloadSchema).array(),
  'count?': 'string',
})

export type CountWorkflowExecutionsResponseAggregationGroup =
  typeof CountWorkflowExecutionsResponseAggregationGroupSchema.infer

export const CountWorkflowExecutionsResponseSchema = type({
  'count?': type('string').describe(
    'If `query` is not grouping by any field, the count is an approximate number\n of workflows that matches the query.\n If `query` is grouping by a field, the count is simply the sum of the counts\n of the groups returned in the response. This number can be smaller than the\n total number of workflows matching the query.',
  ),
  'groups?': type(CountWorkflowExecutionsResponseAggregationGroupSchema)
    .array()
    .describe(
      '`groups` contains the groups if the request is grouping by a field.\n The list might not be complete, and the counts of each group is approximate.',
    ),
})

export type CountWorkflowExecutionsResponse = typeof CountWorkflowExecutionsResponseSchema.infer

export const EndpointTargetWorkerSchema = type({
  'namespace?': type('string').describe('Namespace to route requests to.'),
  'taskQueue?': type('string').describe('Nexus task queue to route requests to.'),
}).describe('Target a worker polling on a Nexus task queue in a specific namespace.')

export type EndpointTargetWorker = typeof EndpointTargetWorkerSchema.infer

export const EndpointTargetExternalSchema = type({
  'url?': type('string').describe('URL to call.'),
}).describe(
  'Target an external server by URL.\n At a later point, this will support providing credentials, in the meantime, an http.RoundTripper can be injected\n into the server to modify the request.',
)

export type EndpointTargetExternal = typeof EndpointTargetExternalSchema.infer

export const EndpointTargetSchema = type({
  'worker?': EndpointTargetWorkerSchema,
  'external?': EndpointTargetExternalSchema,
}).describe('Target to route requests to.')

export type EndpointTarget = typeof EndpointTargetSchema.infer

export const EndpointSpecSchema = type({
  'name?': type('string').describe(
    'Endpoint name, unique for this cluster. Must match `[a-zA-Z_][a-zA-Z0-9_]*`.\n Renaming an endpoint breaks all workflow callers that reference this endpoint, causing operations to fail.',
  ),
  'description?': PayloadSchema.describe(
    'Markdown description serialized as a single JSON string.\n If the Payload is encrypted, the UI and CLI may decrypt with the configured codec server endpoint.\n By default, the server enforces a limit of 20,000 bytes for this entire payload.',
  ),
  'target?': EndpointTargetSchema.describe('Target to route requests to.'),
}).describe('Contains mutable fields for an Endpoint.')

export type EndpointSpec = typeof EndpointSpecSchema.infer

export const CreateNexusEndpointRequestSchema = type({
  'spec?': EndpointSpecSchema.describe('Endpoint definition to create.'),
})

export type CreateNexusEndpointRequest = typeof CreateNexusEndpointRequestSchema.infer

export const EndpointSchema = type({
  'version?': type('string').describe(
    'Data version for this endpoint, incremented for every update issued via the UpdateNexusEndpoint API.',
  ),
  'id?': type('string').describe('Unique server-generated endpoint ID.'),
  'spec?': EndpointSpecSchema.describe('Spec for the endpoint.'),
  'createdTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the endpoint was created.\n (-- api-linter: core::0142::time-field-names=disabled\n     aip.dev/not-precedent: Not following linter rules. --)',
  ),
  'lastModifiedTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the endpoint was last modified.\n Will not be set if the endpoint has never been modified.\n (-- api-linter: core::0142::time-field-names=disabled\n     aip.dev/not-precedent: Not following linter rules. --)',
  ),
  'urlPrefix?': type('string').describe(
    "Server exposed URL prefix for invocation of operations on this endpoint.\n This doesn't include the protocol, hostname or port as the server does not know how it should be accessed\n publicly. The URL is stable in the face of endpoint renames.",
  ),
}).describe(
  'A cluster-global binding from an endpoint ID to a target for dispatching incoming Nexus requests.',
)

export type Endpoint = typeof EndpointSchema.infer

export const CreateNexusEndpointResponseSchema = type({
  'endpoint?': EndpointSchema.describe(
    'Data post acceptance. Can be used to issue additional updates to this record.',
  ),
})

export type CreateNexusEndpointResponse = typeof CreateNexusEndpointResponseSchema.infer

export const RangeSchema = type({
  'start?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Start of range (inclusive).',
  ),
  'end?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'End of range (inclusive).',
  ),
  'step?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Step (optional, default 1).',
  ),
}).describe(
  'Range represents a set of integer values, used to match fields of a calendar\n time in StructuredCalendarSpec. If end < start, then end is interpreted as\n equal to start. This means you can use a Range with start set to a value, and\n end and step unset (defaulting to 0) to represent a single value.',
)

export type Range = typeof RangeSchema.infer

export const StructuredCalendarSpecSchema = type({
  'second?': type(RangeSchema).array().describe('Match seconds (0-59)'),
  'minute?': type(RangeSchema).array().describe('Match minutes (0-59)'),
  'hour?': type(RangeSchema).array().describe('Match hours (0-23)'),
  'dayOfMonth?': type(RangeSchema)
    .array()
    .describe(
      'Match days of the month (1-31)\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: standard name of field --)',
    ),
  'month?': type(RangeSchema).array().describe('Match months (1-12)'),
  'year?': type(RangeSchema).array().describe('Match years.'),
  'dayOfWeek?': type(RangeSchema).array().describe('Match days of the week (0-6; 0 is Sunday).'),
  'comment?': type('string').describe('Free-form comment describing the intention of this spec.'),
}).describe(
  'StructuredCalendarSpec describes an event specification relative to the\n calendar, in a form that\'s easy to work with programmatically. Each field can\n be one or more ranges.\n A timestamp matches if at least one range of each field matches the\n corresponding fields of the timestamp, except for year: if year is missing,\n that means all years match. For all fields besides year, at least one Range\n must be present to match anything.\n Relative expressions such as "last day of the month" or "third Monday" are not currently\n representable; callers must enumerate the concrete days they require.',
)

export type StructuredCalendarSpec = typeof StructuredCalendarSpecSchema.infer

export const IntervalSpecSchema = type({
  'interval?': type('string').and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
  'phase?': type('string').and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
}).describe(
  'IntervalSpec matches times that can be expressed as:\n epoch + n * interval + phase\n where n is an integer.\n phase defaults to zero if missing. interval is required.\n Both interval and phase must be non-negative and are truncated to the nearest\n second before any calculations.\n For example, an interval of 1 hour with phase of zero would match every hour,\n on the hour. The same interval but a phase of 19 minutes would match every\n xx:19:00. An interval of 28 days with phase zero would match\n 2022-02-17T00:00:00Z (among other times). The same interval with a phase of 3\n days, 5 hours, and 23 minutes would match 2022-02-20T05:23:00Z instead.',
)

export type IntervalSpec = typeof IntervalSpecSchema.infer

export const ScheduleSpecSchema = type({
  'structuredCalendar?': type(StructuredCalendarSpecSchema)
    .array()
    .describe('Calendar-based specifications of times.'),
  'cronString?': type('string[]').describe(
    'cron_string holds a traditional cron specification as a string. It\n accepts 5, 6, or 7 fields, separated by spaces, and interprets them the\n same way as CalendarSpec.\n 5 fields:         minute, hour, day_of_month, month, day_of_week\n 6 fields:         minute, hour, day_of_month, month, day_of_week, year\n 7 fields: second, minute, hour, day_of_month, month, day_of_week, year\n If year is not given, it defaults to *. If second is not given, it\n defaults to 0.\n Shorthands @yearly, @monthly, @weekly, @daily, and @hourly are also\n accepted instead of the 5-7 time fields.\n Optionally, the string can be preceded by CRON_TZ=<timezone name> or\n TZ=<timezone name>, which will get copied to timezone_name. (There must\n not also be a timezone_name present.)\n Optionally "#" followed by a comment can appear at the end of the string.\n Note that the special case that some cron implementations have for\n treating day_of_month and day_of_week as "or" instead of "and" when both\n are set is not implemented.\n @every <interval>[/<phase>] is accepted and gets compiled into an\n IntervalSpec instead. <interval> and <phase> should be a decimal integer\n with a unit suffix s, m, h, or d.',
  ),
  'calendar?': type(CalendarSpecSchema).array().describe('Calendar-based specifications of times.'),
  'interval?': type(IntervalSpecSchema).array().describe('Interval-based specifications of times.'),
  'excludeCalendar?': type(CalendarSpecSchema)
    .array()
    .describe(
      'Any timestamps matching any of exclude_* will be skipped.\n Deprecated. Use exclude_structured_calendar.',
    ),
  'excludeStructuredCalendar?': type(StructuredCalendarSpecSchema).array(),
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'If start_time is set, any timestamps before start_time will be skipped.\n (Together, start_time and end_time make an inclusive interval.)',
  ),
  'endTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('If end_time is set, any timestamps after end_time will be skipped.'),
  'jitter?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'All timestamps will be incremented by a random value from 0 to this\n amount of jitter. Default: 0',
    ),
  'timezoneName?': type('string').describe(
    'Time zone to interpret all calendar-based specs in.\n\n If unset, defaults to UTC. We recommend using UTC for your application if\n at all possible, to avoid various surprising properties of time zones.\n\n Time zones may be provided by name, corresponding to names in the IANA\n time zone database (see https://www.iana.org/time-zones). The definition\n will be loaded by the Temporal server from the environment it runs in.\n\n If your application requires more control over the time zone definition\n used, it may pass in a complete definition in the form of a TZif file\n from the time zone database. If present, this will be used instead of\n loading anything from the environment. You are then responsible for\n updating timezone_data when the definition changes.\n\n Calendar spec matching is based on literal matching of the clock time\n with no special handling of DST: if you write a calendar spec that fires\n at 2:30am and specify a time zone that follows DST, that action will not\n be triggered on the day that has no 2:30am. Similarly, an action that\n fires at 1:30am will be triggered twice on the day that has two 1:30s.\n\n Also note that no actions are taken on leap-seconds (e.g. 23:59:60 UTC).',
  ),
  'timezoneData?': 'string',
}).describe(
  "ScheduleSpec is a complete description of a set of absolute timestamps\n (possibly infinite) that an action should occur at. The meaning of a\n ScheduleSpec depends only on its contents and never changes, except that the\n definition of a time zone can change over time (most commonly, when daylight\n saving time policy changes for an area). To create a totally self-contained\n ScheduleSpec, use UTC or include timezone_data.\n\n For input, you can provide zero or more of: structured_calendar, calendar,\n cron_string, interval, and exclude_structured_calendar, and all of them will\n be used (the schedule will take action at the union of all of their times,\n minus the ones that match exclude_structured_calendar).\n\n On input, calendar and cron_string fields will be compiled into\n structured_calendar (and maybe interval and timezone_name), so if you\n Describe a schedule, you'll see only structured_calendar, interval, etc.\n\n If a spec has no matching times after the current time, then the schedule\n will be subject to automatic deletion (after several days).",
)

export type ScheduleSpec = typeof ScheduleSpecSchema.infer

export const MemoSchema = type({ 'fields?': type({ '[string]': PayloadSchema }) }).describe(
  'A user-defined set of *unindexed* fields that are exposed when listing/searching workflows',
)

export type Memo = typeof MemoSchema.infer

export const NewWorkflowExecutionInfoSchema = type({
  'workflowId?': 'string',
  'workflowType?': WorkflowTypeSchema,
  'taskQueue?': TaskQueueSchema,
  'input?': PayloadsSchema.describe('Serialized arguments to the workflow.'),
  'workflowExecutionTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe('Total workflow execution timeout including retries and continue as new.'),
  'workflowRunTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe('Timeout of a single workflow run.'),
  'workflowTaskTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe('Timeout of a single workflow task.'),
  'workflowIdReusePolicy?': type(
    "'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED' | 'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE' | 'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY' | 'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE' | 'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING'",
  ).describe('Default: WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.'),
  'retryPolicy?': RetryPolicySchema.describe(
    'The retry policy for the workflow. Will never exceed `workflow_execution_timeout`.',
  ),
  'cronSchedule?': type('string').describe(
    'See https://docs.temporal.io/docs/content/what-is-a-temporal-cron-job/',
  ),
  'memo?': MemoSchema,
  'searchAttributes?': SearchAttributesSchema,
  'header?': HeaderSchema,
  'userMetadata?': UserMetadataSchema.describe(
    'Metadata on the workflow if it is started. This is carried over to the WorkflowExecutionConfig\n for use by user interfaces to display the fixed as-of-start summary and details of the\n workflow.',
  ),
  'versioningOverride?': VersioningOverrideSchema.describe(
    'If set, takes precedence over the Versioning Behavior sent by the SDK on Workflow Task completion.\n To unset the override after the workflow is running, use UpdateWorkflowExecutionOptions.',
  ),
  'priority?': PrioritySchema.describe('Priority metadata'),
}).describe(
  'NewWorkflowExecutionInfo is a shared message that encapsulates all the\n required arguments to starting a workflow in different contexts.',
)

export type NewWorkflowExecutionInfo = typeof NewWorkflowExecutionInfoSchema.infer

export const ScheduleActionSchema = type({
  'startWorkflow?': NewWorkflowExecutionInfoSchema.describe(
    'All fields of NewWorkflowExecutionInfo are valid except for:\n - workflow_id_reuse_policy\n - cron_schedule\n The workflow id of the started workflow may not match this exactly,\n it may have a timestamp appended for uniqueness.',
  ),
})

export type ScheduleAction = typeof ScheduleActionSchema.infer

export const SchedulePoliciesSchema = type({
  'overlapPolicy?': type(
    "'SCHEDULE_OVERLAP_POLICY_UNSPECIFIED' | 'SCHEDULE_OVERLAP_POLICY_SKIP' | 'SCHEDULE_OVERLAP_POLICY_BUFFER_ONE' | 'SCHEDULE_OVERLAP_POLICY_BUFFER_ALL' | 'SCHEDULE_OVERLAP_POLICY_CANCEL_OTHER' | 'SCHEDULE_OVERLAP_POLICY_TERMINATE_OTHER' | 'SCHEDULE_OVERLAP_POLICY_ALLOW_ALL'",
  ).describe(
    'Policy for overlaps.\n Note that this can be changed after a schedule has taken some actions,\n and some changes might produce unintuitive results. In general, the later\n policy overrides the earlier policy.',
  ),
  'catchupWindow?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      "Policy for catchups:\n If the Temporal server misses an action due to one or more components\n being down, and comes back up, the action will be run if the scheduled\n time is within this window from the current time.\n This value defaults to one year, and can't be less than 10 seconds.",
    ),
  'pauseOnFailure?': type('boolean').describe(
    'If true, and a workflow run fails or times out, turn on "paused".\n This applies after retry policies: the full chain of retries must fail to\n trigger a pause here.',
  ),
  'keepOriginalWorkflowId?': type('boolean').describe(
    'If true, and the action would start a workflow, a timestamp will not be\n appended to the scheduled workflow id.',
  ),
})

export type SchedulePolicies = typeof SchedulePoliciesSchema.infer

export const ScheduleStateSchema = type({
  'notes?': type('string').describe(
    'Informative human-readable message with contextual notes, e.g. the reason\n a schedule is paused. The system may overwrite this message on certain\n conditions, e.g. when pause-on-failure happens.',
  ),
  'paused?': type('boolean').describe(
    'If true, do not take any actions based on the schedule spec.',
  ),
  'limitedActions?': type('boolean').describe(
    'If limited_actions is true, decrement remaining_actions after each\n action, and do not take any more scheduled actions if remaining_actions\n is zero. Actions may still be taken by explicit request (i.e. trigger\n immediately or backfill). Skipped actions (due to overlap policy) do not\n count against remaining actions.\n If a schedule has no more remaining actions, then the schedule will be\n subject to automatic deletion (after several days).',
  ),
  'remainingActions?': 'string',
})

export type ScheduleState = typeof ScheduleStateSchema.infer

export const ScheduleSchema = type({
  'spec?': ScheduleSpecSchema,
  'action?': ScheduleActionSchema,
  'policies?': SchedulePoliciesSchema,
  'state?': ScheduleStateSchema,
})

export type Schedule = typeof ScheduleSchema.infer

export const TriggerImmediatelyRequestSchema = type({
  'overlapPolicy?': type(
    "'SCHEDULE_OVERLAP_POLICY_UNSPECIFIED' | 'SCHEDULE_OVERLAP_POLICY_SKIP' | 'SCHEDULE_OVERLAP_POLICY_BUFFER_ONE' | 'SCHEDULE_OVERLAP_POLICY_BUFFER_ALL' | 'SCHEDULE_OVERLAP_POLICY_CANCEL_OTHER' | 'SCHEDULE_OVERLAP_POLICY_TERMINATE_OTHER' | 'SCHEDULE_OVERLAP_POLICY_ALLOW_ALL'",
  ).describe('If set, override overlap policy for this one request.'),
  'scheduledTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Timestamp used for the identity of the target workflow.\n If not set the default value is the current time.',
  ),
})

export type TriggerImmediatelyRequest = typeof TriggerImmediatelyRequestSchema.infer

export const SchedulePatchSchema = type({
  'triggerImmediately?': TriggerImmediatelyRequestSchema.describe(
    'If set, trigger one action immediately.',
  ),
  'backfillRequest?': type(BackfillRequestSchema)
    .array()
    .describe(
      'If set, runs though the specified time period(s) and takes actions as if that time\n passed by right now, all at once. The overlap policy can be overridden for the\n scope of the backfill.',
    ),
  'pause?': type('string').describe(
    'If set, change the state to paused or unpaused (respectively) and set the\n notes field to the value of the string.',
  ),
  'unpause?': 'string',
})

export type SchedulePatch = typeof SchedulePatchSchema.infer

export const CreateScheduleRequestSchema = type({
  'namespace?': type('string').describe('The namespace the schedule should be created in.'),
  'scheduleId?': type('string').describe('The id of the new schedule.'),
  'schedule?': ScheduleSchema.describe('The schedule spec, policies, action, and initial state.'),
  'initialPatch?': SchedulePatchSchema.describe(
    'Optional initial patch (e.g. to run the action once immediately).',
  ),
  'identity?': type('string').describe('The identity of the client who initiated this request.'),
  'requestId?': type('string').describe(
    'A unique identifier for this create request for idempotence. Typically UUIDv4.',
  ),
  'memo?': MemoSchema.describe('Memo and search attributes to attach to the schedule itself.'),
  'searchAttributes?': SearchAttributesSchema,
}).describe(
  '(-- api-linter: core::0203::optional=disabled\n     aip.dev/not-precedent: field_behavior annotation not available in our gogo fork --)',
)

export type CreateScheduleRequest = typeof CreateScheduleRequestSchema.infer

export const CreateScheduleResponseSchema = type({ 'conflictToken?': 'string' })

export type CreateScheduleResponse = typeof CreateScheduleResponseSchema.infer

export const CreateWorkerDeploymentRequestSchema = type({
  'namespace?': 'string',
  'deploymentName?': type('string').describe(
    'The name of the Worker Deployment to create. If a Worker Deployment with\n this name already exists, an error will be returned.',
  ),
  'identity?': type('string').describe(
    'Optional. The identity of the client who initiated this request.',
  ),
  'requestId?': type('string').describe(
    'A unique identifier for this create request for idempotence. Typically UUIDv4.',
  ),
}).describe('Creates a new WorkerDeployment.')

export type CreateWorkerDeploymentRequest = typeof CreateWorkerDeploymentRequestSchema.infer

export const CreateWorkerDeploymentResponseSchema = type({
  'conflictToken?': type('string').describe(
    'This value is returned so that it can be optionally passed to APIs that\n write to the WorkerDeployment state to ensure that the state did not\n change between this API call and a future write.',
  ),
})

export type CreateWorkerDeploymentResponse = typeof CreateWorkerDeploymentResponseSchema.infer

export const CreateWorkerDeploymentVersionRequestSchema = type({
  'namespace?': 'string',
  'deploymentVersion?': WorkerDeploymentVersionSchema.describe('Required.'),
  'computeConfig?': ComputeConfigSchema.describe(
    'Optional. Contains the new worker compute configuration for the Worker\n Deployment. Used for worker scale management.',
  ),
  'identity?': type('string').describe(
    'Optional. The identity of the client who initiated this request.',
  ),
  'requestId?': type('string').describe(
    'A unique identifier for this create request for idempotence. Typically UUIDv4.\n If a second request with the same ID is recieved, it is considered a successful no-op.\n Retrying with a different request ID for the same deployment name + build ID is an error.',
  ),
}).describe('Creates a new WorkerDeploymentVersion.')

export type CreateWorkerDeploymentVersionRequest =
  typeof CreateWorkerDeploymentVersionRequestSchema.infer

export const CreateWorkerDeploymentVersionResponseSchema = type({})

export type CreateWorkerDeploymentVersionResponse =
  typeof CreateWorkerDeploymentVersionResponseSchema.infer

export const WorkflowRuleSpecActivityStartingTriggerSchema = type({
  'predicate?': type('string').describe(
    'Activity predicate is a SQL-like string filter parameter.\n It is used to match against workflow data.\n The following activity attributes are supported as part of the predicate:\n - ActivityType: An Activity Type is the mapping of a name to an Activity Definition..\n - ActivityId: The ID of the activity.\n - ActivityAttempt: The number attempts of the activity.\n - BackoffInterval: The current amount of time between scheduled attempts of the activity.\n - ActivityStatus: The status of the activity. Can be one of "Scheduled", "Started", "Paused".\n - TaskQueue: The name of the task queue the workflow specified that the activity should run on.\n Activity predicate support the following operators:\n  * =, !=, >, >=, <, <=\n  * AND, OR, ()\n  * BETWEEN ... AND\n    STARTS_WITH',
  ),
}).describe('Activity trigger will be triggered when an activity is about to start.')

export type WorkflowRuleSpecActivityStartingTrigger =
  typeof WorkflowRuleSpecActivityStartingTriggerSchema.infer

export const WorkflowRuleActionActionActivityPauseSchema = type({})

export type WorkflowRuleActionActionActivityPause =
  typeof WorkflowRuleActionActionActivityPauseSchema.infer

export const WorkflowRuleActionSchema = type({
  'activityPause?': WorkflowRuleActionActionActivityPauseSchema,
})

export type WorkflowRuleAction = typeof WorkflowRuleActionSchema.infer

export const WorkflowRuleSpecSchema = type({
  'id?': type('string').describe(
    'The id of the new workflow rule. Must be unique within the namespace.\n Can be set by the user, and can have business meaning.',
  ),
  'activityStart?': WorkflowRuleSpecActivityStartingTriggerSchema,
  'visibilityQuery?': type('string').describe(
    'Restricted Visibility query.\n This query is used to filter workflows in this namespace to which this rule should apply.\n It is applied to any running workflow each time a triggering event occurs, before the trigger predicate is evaluated.\n The following workflow attributes are supported:\n - WorkflowType\n - WorkflowId\n - StartTime\n - ExecutionStatus',
  ),
  'actions?': type(WorkflowRuleActionSchema)
    .array()
    .describe(
      'WorkflowRuleAction to be taken when the rule is triggered and predicate is matched.',
    ),
  'expirationTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Expiration time of the rule. After this time, the rule will be deleted.\n Can be empty if the rule should never expire.',
  ),
})

export type WorkflowRuleSpec = typeof WorkflowRuleSpecSchema.infer

export const CreateWorkflowRuleRequestSchema = type({
  'namespace?': 'string',
  'spec?': WorkflowRuleSpecSchema.describe('The rule specification .'),
  'forceScan?': type('boolean').describe(
    'If true, the rule will be applied to the currently running workflows via batch job.\n If not set , the rule will only be applied when triggering condition is satisfied.\n visibility_query in the rule will be used to select the workflows to apply the rule to.',
  ),
  'requestId?': type('string').describe('Used to de-dupe requests. Typically should be UUID.'),
  'identity?': type('string').describe(
    'Identity of the actor who created the rule. Will be stored with the rule.',
  ),
  'description?': type('string').describe('Rule description.Will be stored with the rule.'),
})

export type CreateWorkflowRuleRequest = typeof CreateWorkflowRuleRequestSchema.infer

export const WorkflowRuleSchema = type({
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Rule creation time.'),
  'spec?': WorkflowRuleSpecSchema.describe('Rule specification'),
  'createdByIdentity?': type('string').describe(
    'Identity of the actor that created the rule\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: It is better reflect the intent this way, we will also have updated_by. --)\n (-- api-linter: core::0142::time-field-names=disabled\n     aip.dev/not-precedent: Same as above. All other options sounds clumsy --)',
  ),
  'description?': type('string').describe('Rule description.'),
}).describe('WorkflowRule describes a rule that can be applied to any workflow in this namespace.')

export type WorkflowRule = typeof WorkflowRuleSchema.infer

export const CreateWorkflowRuleResponseSchema = type({
  'rule?': WorkflowRuleSchema.describe('Created rule.'),
  'jobId?': type('string').describe(
    'Batch Job ID if force-scan flag was provided. Otherwise empty.',
  ),
})

export type CreateWorkflowRuleResponse = typeof CreateWorkflowRuleResponseSchema.infer

export const DataBlobSchema = type({
  'encodingType?': "'ENCODING_TYPE_UNSPECIFIED' | 'ENCODING_TYPE_PROTO3' | 'ENCODING_TYPE_JSON'",
  'data?': 'string',
})

export type DataBlob = typeof DataBlobSchema.infer

export const DeclinedTargetVersionUpgradeSchema = type({
  'deploymentVersion?': WorkerDeploymentVersionSchema,
  'revisionNumber?': type('string').describe(
    "Revision number of the task queue routing config at the time the target\n was declined. If an incoming target's revision is <= this value, it is\n not newer and is not used for deciding whether or not to suppress the\n upgrade signal.",
  ),
}).describe(
  'Wrapper for a target deployment version that the SDK declined to upgrade to.\n See declined_target_version_upgrade on WorkflowExecutionStartedEventAttributes.',
)

export type DeclinedTargetVersionUpgrade = typeof DeclinedTargetVersionUpgradeSchema.infer

export const DeleteNexusEndpointResponseSchema = type({})

export type DeleteNexusEndpointResponse = typeof DeleteNexusEndpointResponseSchema.infer

export const DeleteScheduleResponseSchema = type({})

export type DeleteScheduleResponse = typeof DeleteScheduleResponseSchema.infer

export const DeleteWorkerDeploymentResponseSchema = type({})

export type DeleteWorkerDeploymentResponse = typeof DeleteWorkerDeploymentResponseSchema.infer

export const DeleteWorkerDeploymentVersionResponseSchema = type({})

export type DeleteWorkerDeploymentVersionResponse =
  typeof DeleteWorkerDeploymentVersionResponseSchema.infer

export const DeleteWorkflowRuleResponseSchema = type({})

export type DeleteWorkflowRuleResponse = typeof DeleteWorkflowRuleResponseSchema.infer

export const DeploymentInfoTaskQueueInfoSchema = type({
  'name?': 'string',
  'type?':
    "'TASK_QUEUE_TYPE_UNSPECIFIED' | 'TASK_QUEUE_TYPE_WORKFLOW' | 'TASK_QUEUE_TYPE_ACTIVITY' | 'TASK_QUEUE_TYPE_NEXUS'",
  'firstPollerTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When server saw the first poller for this task queue in this deployment.'),
})

export type DeploymentInfoTaskQueueInfo = typeof DeploymentInfoTaskQueueInfoSchema.infer

export const DeploymentInfoSchema = type({
  'deployment?': DeploymentSchema,
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'taskQueueInfos?': type(DeploymentInfoTaskQueueInfoSchema).array(),
  'metadata?': type({ '[string]': PayloadSchema }).describe(
    'A user-defined set of key-values. Can be updated as part of write operations to the\n deployment, such as `SetCurrentDeployment`.',
  ),
  'isCurrent?': type('boolean').describe(
    'If this deployment is the current deployment of its deployment series.',
  ),
}).describe(
  '`DeploymentInfo` holds information about a deployment. Deployment information is tracked\n automatically by server as soon as the first poll from that deployment reaches the server. There\n can be multiple task queue workers in a single deployment which are listed in this message.\n Deprecated.',
)

export type DeploymentInfo = typeof DeploymentInfoSchema.infer

export const DeploymentListInfoSchema = type({
  'deployment?': DeploymentSchema,
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'isCurrent?': type('boolean').describe(
    'If this deployment is the current deployment of its deployment series.',
  ),
}).describe(
  "DeploymentListInfo is an abbreviated set of fields from DeploymentInfo that's returned in\n ListDeployments.\n Deprecated.",
)

export type DeploymentListInfo = typeof DeploymentListInfoSchema.infer

export const DeploymentTransitionSchema = type({
  'deployment?': DeploymentSchema.describe(
    'The target deployment of the transition. Null means a so-far-versioned workflow is\n transitioning to unversioned workers.',
  ),
}).describe(
  'Holds information about ongoing transition of a workflow execution from one deployment to another.\n Deprecated. Use DeploymentVersionTransition.',
)

export type DeploymentTransition = typeof DeploymentTransitionSchema.infer

export const DeploymentVersionTransitionSchema = type({
  'version?': type('string').describe('Deprecated. Use `deployment_version`.'),
  'deploymentVersion?': WorkerDeploymentVersionSchema.describe(
    'The target Version of the transition.\n If nil, a so-far-versioned workflow is transitioning to unversioned workers.',
  ),
}).describe(
  'Holds information about ongoing transition of a workflow execution from one worker\n deployment version to another.\n Experimental. Might change in the future.',
)

export type DeploymentVersionTransition = typeof DeploymentVersionTransitionSchema.infer

export const DescribeActivityExecutionResponseSchema = type({
  'runId?': type('string').describe(
    'The run ID of the activity, useful when run_id was not specified in the request.',
  ),
  'info?': ActivityExecutionInfoSchema.describe('Information about the activity execution.'),
  'input?': PayloadsSchema.describe(
    'Serialized activity input, passed as arguments to the activity function.\n Only set if include_input was true in the request.',
  ),
  'outcome?': ActivityExecutionOutcomeSchema.describe(
    'Only set if the activity is completed and include_outcome was true in the request.',
  ),
  'longPollToken?': type('string').describe(
    'Token for follow-on long-poll requests. Absent only if the activity is complete.',
  ),
  'callbacks?': type(CallbackInfoSchema)
    .array()
    .describe('Callbacks attached to this activity execution and their current state.'),
})

export type DescribeActivityExecutionResponse = typeof DescribeActivityExecutionResponseSchema.infer

export const DescribeBatchOperationResponseSchema = type({
  'operationType?': type(
    "'BATCH_OPERATION_TYPE_UNSPECIFIED' | 'BATCH_OPERATION_TYPE_TERMINATE' | 'BATCH_OPERATION_TYPE_CANCEL' | 'BATCH_OPERATION_TYPE_SIGNAL' | 'BATCH_OPERATION_TYPE_DELETE' | 'BATCH_OPERATION_TYPE_RESET' | 'BATCH_OPERATION_TYPE_UPDATE_EXECUTION_OPTIONS' | 'BATCH_OPERATION_TYPE_UNPAUSE_ACTIVITY' | 'BATCH_OPERATION_TYPE_UPDATE_ACTIVITY_OPTIONS' | 'BATCH_OPERATION_TYPE_RESET_ACTIVITY'",
  ).describe('Batch operation type'),
  'jobId?': type('string').describe('Batch job ID'),
  'state?': type(
    "'BATCH_OPERATION_STATE_UNSPECIFIED' | 'BATCH_OPERATION_STATE_RUNNING' | 'BATCH_OPERATION_STATE_COMPLETED' | 'BATCH_OPERATION_STATE_FAILED'",
  ).describe('Batch operation state'),
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Batch operation start time'),
  'closeTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Batch operation close time'),
  'totalOperationCount?': type('string').describe('Total operation count'),
  'completeOperationCount?': type('string').describe('Complete operation count'),
  'failureOperationCount?': type('string').describe('Failure operation count'),
  'identity?': type('string').describe('Identity indicates the operator identity'),
  'reason?': type('string').describe('Reason indicates the reason to stop a operation'),
})

export type DescribeBatchOperationResponse = typeof DescribeBatchOperationResponseSchema.infer

export const DescribeDeploymentResponseSchema = type({
  'deploymentInfo?': DeploymentInfoSchema,
}).describe('[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later')

export type DescribeDeploymentResponse = typeof DescribeDeploymentResponseSchema.infer

export const NamespaceInfoCapabilitiesSchema = type({
  'eagerWorkflowStart?': type('boolean').describe(
    'True if the namespace supports eager workflow start.',
  ),
  'syncUpdate?': type('boolean').describe('True if the namespace supports sync update'),
  'asyncUpdate?': type('boolean').describe('True if the namespace supports async update'),
  'workerHeartbeats?': type('boolean').describe('True if the namespace supports worker heartbeats'),
  'reportedProblemsSearchAttribute?': type('boolean').describe(
    'True if the namespace supports reported problems search attribute',
  ),
  'workflowPause?': type('boolean').describe('True if the namespace supports pausing workflows'),
  'standaloneActivities?': type('boolean').describe(
    'True if the namespace supports standalone activities',
  ),
  'workerPollCompleteOnShutdown?': type('boolean').describe(
    'True if the namespace supports server-side completion of outstanding worker polls on shutdown.\n When enabled, the server will complete polls for workers that send WorkerInstanceKey in their\n poll requests and call ShutdownWorker with the same WorkerInstanceKey. The poll will return\n an empty response. When this flag is true, workers should allow polls to return gracefully\n rather than terminating any open polls on shutdown.',
  ),
  'pollerAutoscaling?': type('boolean').describe(
    'True if the namespace supports poller autoscaling',
  ),
  'workerCommands?': type('boolean').describe(
    'True if the namespace supports worker commands (server-to-worker communication via control queues).',
  ),
}).describe(
  'Namespace capability details. Should contain what features are enabled in a namespace.',
)

export type NamespaceInfoCapabilities = typeof NamespaceInfoCapabilitiesSchema.infer

export const NamespaceInfoLimitsSchema = type({
  'blobSizeLimitError?': type('string').describe(
    'Maximum size in bytes for payload fields in workflow history events\n (e.g., workflow/activity inputs and results, failure details, signal payloads).\n When exceeded, the server will reject the operation with an error.',
  ),
  'memoSizeLimitError?': type('string').describe(
    'Maximum total memo size in bytes per workflow execution.',
  ),
})

export type NamespaceInfoLimits = typeof NamespaceInfoLimitsSchema.infer

export const NamespaceInfoSchema = type({
  'name?': 'string',
  'state?':
    "'NAMESPACE_STATE_UNSPECIFIED' | 'NAMESPACE_STATE_REGISTERED' | 'NAMESPACE_STATE_DEPRECATED' | 'NAMESPACE_STATE_DELETED'",
  'description?': 'string',
  'ownerEmail?': 'string',
  'data?': type({ '[string]': 'string' }).describe('A key-value map for any customized purpose.'),
  'id?': 'string',
  'capabilities?': NamespaceInfoCapabilitiesSchema.describe(
    'All capabilities the namespace supports.',
  ),
  'limits?': NamespaceInfoLimitsSchema.describe('Namespace configured limits'),
  'supportsSchedules?': type('boolean').describe(
    'Whether scheduled workflows are supported on this namespace. This is only needed\n temporarily while the feature is experimental, so we can give it a high tag.',
  ),
})

export type NamespaceInfo = typeof NamespaceInfoSchema.infer

export const NamespaceConfigSchema = type({
  'workflowExecutionRetentionTtl?': type('string').and(
    /^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/,
  ),
  'badBinaries?': BadBinariesSchema,
  'historyArchivalState?': type(
    "'ARCHIVAL_STATE_UNSPECIFIED' | 'ARCHIVAL_STATE_DISABLED' | 'ARCHIVAL_STATE_ENABLED'",
  ).describe(
    'If unspecified (ARCHIVAL_STATE_UNSPECIFIED) then default server configuration is used.',
  ),
  'historyArchivalUri?': 'string',
  'visibilityArchivalState?': type(
    "'ARCHIVAL_STATE_UNSPECIFIED' | 'ARCHIVAL_STATE_DISABLED' | 'ARCHIVAL_STATE_ENABLED'",
  ).describe(
    'If unspecified (ARCHIVAL_STATE_UNSPECIFIED) then default server configuration is used.',
  ),
  'visibilityArchivalUri?': 'string',
  'customSearchAttributeAliases?': type({ '[string]': 'string' }).describe(
    'Map from field name to alias.',
  ),
})

export type NamespaceConfig = typeof NamespaceConfigSchema.infer

export const NamespaceReplicationConfigSchema = type({
  'activeClusterName?': 'string',
  'clusters?': type(ClusterReplicationConfigSchema).array(),
  'state?':
    "'REPLICATION_STATE_UNSPECIFIED' | 'REPLICATION_STATE_NORMAL' | 'REPLICATION_STATE_HANDOVER'",
})

export type NamespaceReplicationConfig = typeof NamespaceReplicationConfigSchema.infer

export const FailoverStatusSchema = type({
  'failoverTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the Cluster switched to the following failover_version'),
  'failoverVersion?': 'string',
}).describe('Represents a historical replication status of a Namespace')

export type FailoverStatus = typeof FailoverStatusSchema.infer

export const DescribeNamespaceResponseSchema = type({
  'namespaceInfo?': NamespaceInfoSchema,
  'config?': NamespaceConfigSchema,
  'replicationConfig?': NamespaceReplicationConfigSchema,
  'failoverVersion?': 'string',
  'isGlobalNamespace?': 'boolean',
  'failoverHistory?': type(FailoverStatusSchema)
    .array()
    .describe(
      'Contains the historical state of failover_versions for the cluster, truncated to contain only the last N\n states to ensure that the list does not grow unbounded.',
    ),
})

export type DescribeNamespaceResponse = typeof DescribeNamespaceResponseSchema.infer

export const NexusOperationExecutionCancellationInfoSchema = type({
  'requestedTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when cancellation was requested.'),
  'state?':
    "'NEXUS_OPERATION_CANCELLATION_STATE_UNSPECIFIED' | 'NEXUS_OPERATION_CANCELLATION_STATE_SCHEDULED' | 'NEXUS_OPERATION_CANCELLATION_STATE_BACKING_OFF' | 'NEXUS_OPERATION_CANCELLATION_STATE_SUCCEEDED' | 'NEXUS_OPERATION_CANCELLATION_STATE_FAILED' | 'NEXUS_OPERATION_CANCELLATION_STATE_TIMED_OUT' | 'NEXUS_OPERATION_CANCELLATION_STATE_BLOCKED'",
  'attempt?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of attempts made to deliver the cancel operation request.\n This number represents a minimum bound since the attempt is incremented after the request completes.',
  ),
  'lastAttemptCompleteTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the last attempt completed.'),
  'lastAttemptFailure?': FailureSchema.describe("The last attempt's failure, if any."),
  'nextAttemptScheduleTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the next attempt is scheduled.'),
  'blockedReason?': type('string').describe(
    'If the state is BLOCKED, blocked reason provides additional information.',
  ),
  'reason?': type('string').describe(
    'A reason that may be specified in the CancelNexusOperationRequest.',
  ),
}).describe(
  'NexusOperationExecutionCancellationInfo contains the state of a Nexus operation cancellation.',
)

export type NexusOperationExecutionCancellationInfo =
  typeof NexusOperationExecutionCancellationInfoSchema.infer

export const NexusOperationExecutionInfoSchema = type({
  'operationId?': type('string').describe(
    'Unique identifier of this Nexus operation within its namespace along with run ID (below).',
  ),
  'runId?': 'string',
  'endpoint?': type('string').describe(
    "Endpoint name, resolved to a URL via the cluster's endpoint registry.",
  ),
  'service?': type('string').describe('Service name.'),
  'operation?': type('string').describe('Operation name.'),
  'status?': type(
    "'NEXUS_OPERATION_EXECUTION_STATUS_UNSPECIFIED' | 'NEXUS_OPERATION_EXECUTION_STATUS_RUNNING' | 'NEXUS_OPERATION_EXECUTION_STATUS_COMPLETED' | 'NEXUS_OPERATION_EXECUTION_STATUS_FAILED' | 'NEXUS_OPERATION_EXECUTION_STATUS_CANCELED' | 'NEXUS_OPERATION_EXECUTION_STATUS_TERMINATED' | 'NEXUS_OPERATION_EXECUTION_STATUS_TIMED_OUT'",
  ).describe(
    'A general status for this operation, indicates whether it is currently running or in one of the terminal statuses.\n Updated once when the operation is originally scheduled, and again when it reaches a terminal status.',
  ),
  'state?': type(
    "'PENDING_NEXUS_OPERATION_STATE_UNSPECIFIED' | 'PENDING_NEXUS_OPERATION_STATE_SCHEDULED' | 'PENDING_NEXUS_OPERATION_STATE_BACKING_OFF' | 'PENDING_NEXUS_OPERATION_STATE_STARTED' | 'PENDING_NEXUS_OPERATION_STATE_BLOCKED'",
  ).describe('More detailed breakdown of NEXUS_OPERATION_EXECUTION_STATUS_RUNNING.'),
  'scheduleToCloseTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Schedule-to-close timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    ),
  'scheduleToStartTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Schedule-to-start timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    ),
  'startToCloseTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Start-to-close timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    ),
  'attempt?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of attempts made to deliver the start operation request.\n This number is approximate, it is incremented when a task is added to the history queue.\n In practice, there could be more attempts if a task is executed but fails to commit, or less attempts if a task\n was never executed.',
  ),
  'scheduleTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the operation was originally scheduled via a StartNexusOperation request.'),
  'expirationTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Scheduled time + schedule to close timeout.'),
  'closeTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the operation transitioned to a closed state.'),
  'lastAttemptCompleteTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the last attempt completed.'),
  'lastAttemptFailure?': FailureSchema.describe("The last attempt's failure, if any."),
  'nextAttemptScheduleTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the next attempt is scheduled.'),
  'executionDuration?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Elapsed time from schedule_time to now for running operations or to close_time for closed\n operations, including all attempts and backoff between attempts.',
    ),
  'cancellationInfo?': NexusOperationExecutionCancellationInfoSchema,
  'blockedReason?': type('string').describe(
    'If the state is BLOCKED, blocked reason provides additional information.',
  ),
  'requestId?': type('string').describe(
    'Server-generated request ID used as an idempotency token when submitting start requests to\n the handler. Distinct from the request_id in StartNexusOperationRequest, which is the\n caller-side idempotency key for the StartNexusOperation RPC itself.',
  ),
  'operationToken?': type('string').describe(
    'Operation token. Only set for asynchronous operations after a successful StartOperation call.',
  ),
  'stateTransitionCount?': type('string').describe(
    "Incremented each time the operation's state is mutated in persistence.",
  ),
  'searchAttributes?': SearchAttributesSchema,
  'nexusHeader?': type({ '[string]': 'string' }).describe(
    'Header for context propagation and tracing purposes.',
  ),
  'userMetadata?': UserMetadataSchema.describe(
    'Metadata for use by user interfaces to display the fixed as-of-start summary and details of the operation.',
  ),
  'links?': type(LinkSchema)
    .array()
    .describe('Links attached by the handler of this operation on start or completion.'),
  'identity?': type('string').describe('The identity of the client who started this operation.'),
}).describe('Full current state of a standalone Nexus operation, as of the time of the request.')

export type NexusOperationExecutionInfo = typeof NexusOperationExecutionInfoSchema.infer

export const DescribeNexusOperationExecutionResponseSchema = type({
  'runId?': type('string').describe(
    'The run ID of the operation, useful when run_id was not specified in the request.',
  ),
  'info?': NexusOperationExecutionInfoSchema.describe('Information about the operation.'),
  'input?': PayloadSchema.describe(
    'Serialized operation input, passed as the request payload.\n Only set if include_input was true in the request.',
  ),
  'result?': PayloadSchema.describe('The result if the operation completed successfully.'),
  'failure?': FailureSchema.describe('The failure if the operation completed unsuccessfully.'),
  'longPollToken?': type('string').describe(
    'Token for follow-on long-poll requests. Absent only if the operation is complete.',
  ),
})

export type DescribeNexusOperationExecutionResponse =
  typeof DescribeNexusOperationExecutionResponseSchema.infer

export const ScheduleActionResultSchema = type({
  'scheduleTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time that the action was taken (according to the schedule, including jitter).'),
  'actualTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time that the action was taken (real time).'),
  'startWorkflowResult?': WorkflowExecutionSchema.describe('If action was start_workflow:'),
  'startWorkflowStatus?': type(
    "'WORKFLOW_EXECUTION_STATUS_UNSPECIFIED' | 'WORKFLOW_EXECUTION_STATUS_RUNNING' | 'WORKFLOW_EXECUTION_STATUS_COMPLETED' | 'WORKFLOW_EXECUTION_STATUS_FAILED' | 'WORKFLOW_EXECUTION_STATUS_CANCELED' | 'WORKFLOW_EXECUTION_STATUS_TERMINATED' | 'WORKFLOW_EXECUTION_STATUS_CONTINUED_AS_NEW' | 'WORKFLOW_EXECUTION_STATUS_TIMED_OUT' | 'WORKFLOW_EXECUTION_STATUS_PAUSED'",
  ).describe(
    "If the action was start_workflow, this field will reflect an\n eventually-consistent view of the started workflow's status.",
  ),
})

export type ScheduleActionResult = typeof ScheduleActionResultSchema.infer

export const ScheduleInfoSchema = type({
  'actionCount?': type('string').describe('Number of actions taken so far.'),
  'missedCatchupWindow?': type('string').describe(
    'Number of times a scheduled action was skipped due to missing the catchup window.',
  ),
  'overlapSkipped?': type('string').describe('Number of skipped actions due to overlap.'),
  'bufferDropped?': type('string').describe('Number of dropped actions due to buffer limit.'),
  'bufferSize?': type('string').describe(
    'Number of actions in the buffer. The buffer holds the actions that cannot\n be immediately triggered (due to the overlap policy). These actions can be a result of\n the normal schedule or a backfill.',
  ),
  'runningWorkflows?': type(WorkflowExecutionSchema)
    .array()
    .describe(
      'Currently-running workflows started by this schedule. (There might be\n more than one if the overlap policy allows overlaps.)\n Note that the run_ids in here are the original execution run ids as\n started by the schedule. If the workflows retried, did continue-as-new,\n or were reset, they might still be running but with a different run_id.',
    ),
  'recentActions?': type(ScheduleActionResultSchema)
    .array()
    .describe('Most recent ten actual action times (including manual triggers).'),
  'futureActionTimes?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .array()
    .describe('Next ten scheduled action times.'),
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamps of schedule creation and last update.'),
  'updateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'invalidScheduleError?': type('string').describe('Deprecated.'),
})

export type ScheduleInfo = typeof ScheduleInfoSchema.infer

export const DescribeScheduleResponseSchema = type({
  'schedule?': ScheduleSchema.describe(
    'The complete current schedule details. This may not match the schedule as\n created because:\n - some types of schedule specs may get compiled into others (e.g.\n   CronString into StructuredCalendarSpec)\n - some unspecified fields may be replaced by defaults\n - some fields in the state are modified automatically\n - the schedule may have been modified by UpdateSchedule or PatchSchedule',
  ),
  'info?': ScheduleInfoSchema.describe('Extra schedule state info.'),
  'memo?': MemoSchema.describe(
    'The memo and search attributes that the schedule was created with.',
  ),
  'searchAttributes?': SearchAttributesSchema,
  'conflictToken?': type('string').describe(
    'This value can be passed back to UpdateSchedule to ensure that the\n schedule was not modified between a Describe and an Update, which could\n lead to lost updates and other confusion.',
  ),
})

export type DescribeScheduleResponse = typeof DescribeScheduleResponseSchema.infer

export const WorkerVersionCapabilitiesSchema = type({
  'buildId?': type('string').describe('An opaque whole-worker identifier'),
  'useVersioning?': type('boolean').describe(
    'If set, the worker is opting in to worker versioning, and wishes to only receive appropriate\n tasks.',
  ),
  'deploymentSeriesName?': type('string').describe(
    'Must be sent if user has set a deployment series name (versioning-3).',
  ),
}).describe(
  'Identifies the version that a worker is compatible with when polling or identifying itself,\n and whether or not this worker is opting into the build-id based versioning feature. This is\n used by matching to determine which workers ought to receive what tasks.\n Deprecated. Use WorkerDeploymentOptions instead.',
)

export type WorkerVersionCapabilities = typeof WorkerVersionCapabilitiesSchema.infer

export const WorkerDeploymentOptionsSchema = type({
  'deploymentName?': type('string').describe('Required when `worker_versioning_mode==VERSIONED`.'),
  'buildId?': type('string').describe(
    'The Build ID of the worker. Required when `worker_versioning_mode==VERSIONED`, in which case,\n the worker will be part of a Deployment Version.',
  ),
  'workerVersioningMode?': type(
    "'WORKER_VERSIONING_MODE_UNSPECIFIED' | 'WORKER_VERSIONING_MODE_UNVERSIONED' | 'WORKER_VERSIONING_MODE_VERSIONED'",
  ).describe(
    'Required. Versioning Mode for this worker. Must be the same for all workers with the\n same `deployment_name` and `build_id` combination, across all Task Queues.\n When `worker_versioning_mode==VERSIONED`, the worker will be part of a Deployment Version.',
  ),
}).describe('Worker Deployment options set in SDK that need to be sent to server in every poll.')

export type WorkerDeploymentOptions = typeof WorkerDeploymentOptionsSchema.infer

export const PollerInfoSchema = type({
  'lastAccessTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'identity?': 'string',
  'ratePerSecond?': 'number',
  'workerVersionCapabilities?': WorkerVersionCapabilitiesSchema.describe(
    'If a worker has opted into the worker versioning feature while polling, its capabilities will\n appear here.\n Deprecated. Replaced by deployment_options.',
  ),
  'deploymentOptions?': WorkerDeploymentOptionsSchema.describe(
    'Worker deployment options that SDK sent to server.',
  ),
})

export type PollerInfo = typeof PollerInfoSchema.infer

export const TaskQueueStatsSchema = type({
  'approximateBacklogCount?': type('string').describe(
    'The approximate number of tasks backlogged in this task queue. May count expired tasks but eventually\n converges to the right value. Can be relied upon for scaling decisions.\n\n Special note for workflow task queue type: this metric does not count sticky queue tasks. However, because\n those tasks only remain valid for a few seconds, the inaccuracy becomes less significant as the backlog size\n grows.',
  ),
  'approximateBacklogAge?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Approximate age of the oldest task in the backlog based on the creation time of the task at the head of\n the queue. Can be relied upon for scaling decisions.\n\n Special note for workflow task queue type: this metric does not count sticky queue tasks. However, because\n those tasks only remain valid for a few seconds, they should not affect the result when backlog is older than\n few seconds.',
    ),
  'tasksAddRate?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The approximate tasks per second added to the task queue, averaging the last 30 seconds. These includes tasks\n whether or not they were added to/dispatched from the backlog or they were dispatched immediately without going\n to the backlog (sync-matched).\n\n The difference between `tasks_add_rate` and `tasks_dispatch_rate` is a reliable metric for the rate at which\n backlog grows/shrinks.\n\n Note: the actual tasks delivered to the workers may significantly be higher than the numbers reported by\n tasks_add_rate, because:\n - Tasks can be sent to workers without going to the task queue. This is called Eager dispatch. Eager dispatch is\n   enable for activities by default in the latest SDKs.\n - Tasks going to Sticky queue are not accounted for. Note that, typically, only the first workflow task of each\n   workflow goes to a normal queue, and the rest workflow tasks go to the Sticky queue associated with a specific\n   worker instance.',
    ),
  'tasksDispatchRate?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The approximate tasks per second dispatched from the task queue, averaging the last 30 seconds. These includes\n tasks whether or not they were added to/dispatched from the backlog or they were dispatched immediately without\n going to the backlog (sync-matched).\n\n The difference between `tasks_add_rate` and `tasks_dispatch_rate` is a reliable metric for the rate at which\n backlog grows/shrinks.\n\n Note: the actual tasks delivered to the workers may significantly be higher than the numbers reported by\n tasks_dispatch_rate, because:\n - Tasks can be sent to workers without going to the task queue. This is called Eager dispatch. Eager dispatch is\n   enable for activities by default in the latest SDKs.\n - Tasks going to Sticky queue are not accounted for. Note that, typically, only the first workflow task of each\n   workflow goes to a normal queue, and the rest workflow tasks go to the Sticky queue associated with a specific\n   worker instance.',
    ),
}).describe(
  'TaskQueueStats contains statistics about task queue backlog and activity.\n\n For workflow task queue type, this result is partial because tasks sent to sticky queues are not included. Read\n comments above each metric to understand the impact of sticky queue exclusion on that metric accuracy.',
)

export type TaskQueueStats = typeof TaskQueueStatsSchema.infer

export const TaskQueueVersioningInfoSchema = type({
  'currentDeploymentVersion?': WorkerDeploymentVersionSchema.describe(
    'Specifies which Deployment Version should receive new workflow executions and tasks of\n existing unversioned or AutoUpgrade workflows.\n Nil value represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)\n Note: Current Version is overridden by the Ramping Version for a portion of traffic when ramp percentage\n is non-zero (see `ramping_deployment_version` and `ramping_version_percentage`).',
  ),
  'currentVersion?': type('string').describe('Deprecated. Use `current_deployment_version`.'),
  'rampingDeploymentVersion?': WorkerDeploymentVersionSchema.describe(
    'When ramp percentage is non-zero, that portion of traffic is shifted from the Current Version to the Ramping Version.\n Must always be different from `current_deployment_version` unless both are nil.\n Nil value represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)\n Note that it is possible to ramp from one Version to another Version, or from unversioned\n workers to a particular Version, or from a particular Version to unversioned workers.',
  ),
  'rampingVersion?': type('string').describe('Deprecated. Use `ramping_deployment_version`.'),
  'rampingVersionPercentage?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Percentage of tasks that are routed to the Ramping Version instead of the Current Version.\n Valid range: [0, 100]. A 100% value means the Ramping Version is receiving full traffic but\n not yet "promoted" to be the Current Version, likely due to pending validations.\n A 0% value means the Ramping Version is receiving no traffic.',
    ),
  'updateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last time versioning information of this Task Queue changed.'),
})

export type TaskQueueVersioningInfo = typeof TaskQueueVersioningInfoSchema.infer

export const RateLimitSchema = type({
  'requestsPerSecond?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Zero is a valid rate limit.'),
})

export type RateLimit = typeof RateLimitSchema.infer

export const RateLimitConfigSchema = type({
  'rateLimit?': RateLimitSchema,
  'metadata?': ConfigMetadataSchema,
})

export type RateLimitConfig = typeof RateLimitConfigSchema.infer

export const TaskQueueConfigSchema = type({
  'queueRateLimit?': RateLimitConfigSchema.describe(
    'Unless modified, this is the system-defined rate limit.',
  ),
  'fairnessKeysRateLimitDefault?': RateLimitConfigSchema.describe(
    'If set, each individual fairness key will be limited to this rate, scaled by the weight of the fairness key.',
  ),
  'fairnessWeightOverrides?': type({
    '[string]': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  }).describe('If set, overrides the fairness weights for the corresponding fairness keys.'),
})

export type TaskQueueConfig = typeof TaskQueueConfigSchema.infer

export const DescribeTaskQueueResponseEffectiveRateLimitSchema = type({
  'requestsPerSecond?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The effective rate limit for the task queue.'),
  'rateLimitSource?': type(
    "'RATE_LIMIT_SOURCE_UNSPECIFIED' | 'RATE_LIMIT_SOURCE_API' | 'RATE_LIMIT_SOURCE_WORKER' | 'RATE_LIMIT_SOURCE_SYSTEM'",
  ).describe(
    'Source of the RateLimit Configuration,which can be one of the following values:\n - SOURCE_API: The rate limit that is set via the TaskQueueConfig api.\n - SOURCE_WORKER: The rate limit is the value set using the workerOptions in TaskQueueActivitiesPerSecond.\n - SOURCE_SYSTEM: The rate limit is the default value set by the system',
  ),
})

export type DescribeTaskQueueResponseEffectiveRateLimit =
  typeof DescribeTaskQueueResponseEffectiveRateLimitSchema.infer

export const TaskIdBlockSchema = type({ 'startId?': 'string', 'endId?': 'string' })

export type TaskIdBlock = typeof TaskIdBlockSchema.infer

export const TaskQueueStatusSchema = type({
  'backlogCountHint?': 'string',
  'readLevel?': 'string',
  'ackLevel?': 'string',
  'ratePerSecond?': 'number',
  'taskIdBlock?': TaskIdBlockSchema,
}).describe(
  'Deprecated. Use `InternalTaskQueueStatus`. This is kept until `DescribeTaskQueue` supports legacy behavior.',
)

export type TaskQueueStatus = typeof TaskQueueStatusSchema.infer

export const TaskQueueTypeInfoSchema = type({
  'pollers?': type(PollerInfoSchema)
    .array()
    .describe(
      'Unversioned workers (with `useVersioning=false`) are reported in unversioned result even if they set a Build ID.',
    ),
  'stats?': TaskQueueStatsSchema,
})

export type TaskQueueTypeInfo = typeof TaskQueueTypeInfoSchema.infer

export const TaskQueueVersionInfoSchema = type({
  'typesInfo?': type({ '[string]': TaskQueueTypeInfoSchema }).describe(
    'Task Queue info per Task Type. Key is the numerical value of the temporal.api.enums.v1.TaskQueueType enum.',
  ),
  'taskReachability?': type(
    "'BUILD_ID_TASK_REACHABILITY_UNSPECIFIED' | 'BUILD_ID_TASK_REACHABILITY_REACHABLE' | 'BUILD_ID_TASK_REACHABILITY_CLOSED_WORKFLOWS_ONLY' | 'BUILD_ID_TASK_REACHABILITY_UNREACHABLE'",
  ).describe(
    "Task Reachability is eventually consistent; there may be a delay until it converges to the most\n accurate value but it is designed in a way to take the more conservative side until it converges.\n For example REACHABLE is more conservative than CLOSED_WORKFLOWS_ONLY.\n\n Note: future activities who inherit their workflow's Build ID but not its Task Queue will not be\n accounted for reachability as server cannot know if they'll happen as they do not use\n assignment rules of their Task Queue. Same goes for Child Workflows or Continue-As-New Workflows\n who inherit the parent/previous workflow's Build ID but not its Task Queue. In those cases, make\n sure to query reachability for the parent/previous workflow's Task Queue as well.",
  ),
})

export type TaskQueueVersionInfo = typeof TaskQueueVersionInfoSchema.infer

export const DescribeTaskQueueResponseSchema = type({
  'pollers?': type(PollerInfoSchema).array(),
  'stats?': TaskQueueStatsSchema.describe(
    'Statistics for the task queue.\n Only set if `report_stats` is set on the request.',
  ),
  'statsByPriorityKey?': type({ '[string]': TaskQueueStatsSchema }).describe(
    'Task queue stats breakdown by priority key. Only contains actively used priority keys.\n Only set if `report_stats` is set on the request.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "by" is used to clarify the keys and values. --)',
  ),
  'versioningInfo?': TaskQueueVersioningInfoSchema.describe(
    "Specifies which Worker Deployment Version(s) Server routes this Task Queue's tasks to.\n When not present, it means the tasks are routed to Unversioned workers (workers with\n UNVERSIONED or unspecified WorkerVersioningMode.)\n Task Queue Versioning info is updated indirectly by calling SetWorkerDeploymentCurrentVersion\n and SetWorkerDeploymentRampingVersion on Worker Deployments.\n Note: This information is not relevant to Pinned workflow executions and their activities as\n they are always routed to their Pinned Deployment Version. However, new workflow executions\n are typically not Pinned until they complete their first task (unless they are started with\n a Pinned VersioningOverride or are Child Workflows of a Pinned parent).",
  ),
  'config?': TaskQueueConfigSchema.describe(
    'Only populated if report_task_queue_config is set to true.',
  ),
  'effectiveRateLimit?': DescribeTaskQueueResponseEffectiveRateLimitSchema,
  'taskQueueStatus?': TaskQueueStatusSchema.describe(
    'Deprecated.\n Status of the task queue. Only populated when `include_task_queue_status` is set to true in the request.',
  ),
  'versionsInfo?': type({ '[string]': TaskQueueVersionInfoSchema }).describe(
    'Deprecated.\n Only returned in ENHANCED mode.\n This map contains Task Queue information for each Build ID. Empty string as key value means unversioned.',
  ),
})

export type DescribeTaskQueueResponse = typeof DescribeTaskQueueResponseSchema.infer

export const VersionDrainageInfoSchema = type({
  'status?': type(
    "'VERSION_DRAINAGE_STATUS_UNSPECIFIED' | 'VERSION_DRAINAGE_STATUS_DRAINING' | 'VERSION_DRAINAGE_STATUS_DRAINED'",
  ).describe(
    'Set to DRAINING when the version first stops accepting new executions (is no longer current or ramping).\n Set to DRAINED when no more open pinned workflows exist on this version.',
  ),
  'lastChangedTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last time the drainage status changed.'),
  'lastCheckedTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last time the system checked for drainage of this version.'),
}).describe(
  'Information about workflow drainage to help the user determine when it is safe\n to decommission a Version. Not present while version is current or ramping.',
)

export type VersionDrainageInfo = typeof VersionDrainageInfoSchema.infer

export const WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema = type({
  'version?': type('string').describe('Deprecated. Use `deployment_version`.'),
  'status?': type(
    "'WORKER_DEPLOYMENT_VERSION_STATUS_UNSPECIFIED' | 'WORKER_DEPLOYMENT_VERSION_STATUS_INACTIVE' | 'WORKER_DEPLOYMENT_VERSION_STATUS_CURRENT' | 'WORKER_DEPLOYMENT_VERSION_STATUS_RAMPING' | 'WORKER_DEPLOYMENT_VERSION_STATUS_DRAINING' | 'WORKER_DEPLOYMENT_VERSION_STATUS_DRAINED' | 'WORKER_DEPLOYMENT_VERSION_STATUS_CREATED'",
  ).describe('The status of the Worker Deployment Version.'),
  'deploymentVersion?': WorkerDeploymentVersionSchema.describe('Required.'),
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'drainageStatus?': type(
    "'VERSION_DRAINAGE_STATUS_UNSPECIFIED' | 'VERSION_DRAINAGE_STATUS_DRAINING' | 'VERSION_DRAINAGE_STATUS_DRAINED'",
  ).describe('Deprecated. Use `drainage_info` instead.'),
  'drainageInfo?': VersionDrainageInfoSchema.describe(
    'Information about workflow drainage to help the user determine when it is safe\n to decommission a Version. Not present while version is current or ramping',
  ),
  'currentSinceTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "Unset if not current.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: 'Since' captures the field semantics despite being a preposition. --)",
  ),
  'rampingSinceTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "Unset if not ramping. Updated when the version first starts ramping, not on each ramp change.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: 'Since' captures the field semantics despite being a preposition. --)",
  ),
  'routingUpdateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Last time `current_since_time`, `ramping_since_time, or `ramp_percentage` of this version changed.',
  ),
  'firstActivationTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when this version first became current or ramping.'),
  'lastCurrentTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Timestamp when this version last became current.\n Can be used to determine whether a version has ever been Current.',
  ),
  'lastDeactivationTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Timestamp when this version last stopped being current or ramping.\n Cleared if the version becomes current or ramping again.',
  ),
  'computeConfig?': ComputeConfigSummarySchema,
})

export type WorkerDeploymentInfoWorkerDeploymentVersionSummary =
  typeof WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema.infer

export const RoutingConfigSchema = type({
  'currentDeploymentVersion?': WorkerDeploymentVersionSchema.describe(
    'Specifies which Deployment Version should receive new workflow executions and tasks of\n existing unversioned or AutoUpgrade workflows.\n Nil value means no Version in this Deployment (except Ramping Version, if present) receives traffic other than tasks of previously Pinned workflows. In absence of a Current Version, remaining traffic after any ramp (if set)  goes to unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.).\n Note: Current Version is overridden by the Ramping Version for a portion of traffic when ramp percentage\n is non-zero (see `ramping_deployment_version` and `ramping_version_percentage`).',
  ),
  'currentVersion?': type('string').describe('Deprecated. Use `current_deployment_version`.'),
  'rampingDeploymentVersion?': WorkerDeploymentVersionSchema.describe(
    'When ramp percentage is non-zero, that portion of traffic is shifted from the Current Version to the Ramping Version.\n Must always be different from `current_deployment_version` unless both are nil.\n Nil value represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)\n Note that it is possible to ramp from one Version to another Version, or from unversioned\n workers to a particular Version, or from a particular Version to unversioned workers.',
  ),
  'rampingVersion?': type('string').describe('Deprecated. Use `ramping_deployment_version`.'),
  'rampingVersionPercentage?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Percentage of tasks that are routed to the Ramping Version instead of the Current Version.\n Valid range: [0, 100]. A 100% value means the Ramping Version is receiving full traffic but\n not yet "promoted" to be the Current Version, likely due to pending validations.\n A 0% value means the Ramping Version is receiving no traffic.',
    ),
  'currentVersionChangedTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last time current version was changed.'),
  'rampingVersionChangedTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Last time ramping version was changed. Not updated if only the ramp percentage changes.',
  ),
  'rampingVersionPercentageChangedTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Last time ramping version percentage was changed.\n If ramping version is changed, this is also updated, even if the percentage stays the same.',
  ),
  'revisionNumber?': type('string').describe(
    'Monotonically increasing value which is incremented on every mutation\n to any field of this message to achieve eventual consistency between task queues and their partitions.',
  ),
})

export type RoutingConfig = typeof RoutingConfigSchema.infer

export const WorkerDeploymentInfoSchema = type({
  'name?': type('string').describe(
    'Identifies a Worker Deployment. Must be unique within the namespace.',
  ),
  'versionSummaries?': type(WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema)
    .array()
    .describe(
      'Deployment Versions that are currently tracked in this Deployment. A DeploymentVersion will be\n cleaned up automatically if all the following conditions meet:\n - It does not receive new executions (is not current or ramping)\n - It has no active pollers (see WorkerDeploymentVersionInfo.pollers_status)\n - It is drained (see WorkerDeploymentVersionInfo.drainage_status)',
    ),
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'routingConfig?': RoutingConfigSchema,
  'lastModifierIdentity?': type('string').describe(
    'Identity of the last client who modified the configuration of this Deployment. Set to the\n `identity` value sent by APIs such as `SetWorkerDeploymentCurrentVersion` and\n `SetWorkerDeploymentRampingVersion`.',
  ),
  'managerIdentity?': type('string').describe(
    'Identity of the client that has the exclusive right to make changes to this Worker Deployment.\n Empty by default.\n If this is set, clients whose identity does not match `manager_identity` will not be able to make changes\n to this Worker Deployment. They can either set their own identity as the manager or unset the field to proceed.',
  ),
  'routingConfigUpdateState?': type(
    "'ROUTING_CONFIG_UPDATE_STATE_UNSPECIFIED' | 'ROUTING_CONFIG_UPDATE_STATE_IN_PROGRESS' | 'ROUTING_CONFIG_UPDATE_STATE_COMPLETED'",
  ).describe(
    'Indicates whether the routing_config has been fully propagated to all\n relevant task queues and their partitions.',
  ),
}).describe(
  'A Worker Deployment (Deployment, for short) represents all workers serving\n a shared set of Task Queues. Typically, a Deployment represents one service or\n application.\n A Deployment contains multiple Deployment Versions, each representing a different\n version of workers. (see documentation of WorkerDeploymentVersionInfo)\n Deployment records are created in Temporal server automatically when their\n first poller arrives to the server.',
)

export type WorkerDeploymentInfo = typeof WorkerDeploymentInfoSchema.infer

export const DescribeWorkerDeploymentResponseSchema = type({
  'conflictToken?': type('string').describe(
    'This value is returned so that it can be optionally passed to APIs\n that write to the Worker Deployment state to ensure that the state\n did not change between this read and a future write.',
  ),
  'workerDeploymentInfo?': WorkerDeploymentInfoSchema,
})

export type DescribeWorkerDeploymentResponse = typeof DescribeWorkerDeploymentResponseSchema.infer

export const WorkerDeploymentVersionInfoVersionTaskQueueInfoSchema = type({
  'name?': 'string',
  'type?':
    "'TASK_QUEUE_TYPE_UNSPECIFIED' | 'TASK_QUEUE_TYPE_WORKFLOW' | 'TASK_QUEUE_TYPE_ACTIVITY' | 'TASK_QUEUE_TYPE_NEXUS'",
})

export type WorkerDeploymentVersionInfoVersionTaskQueueInfo =
  typeof WorkerDeploymentVersionInfoVersionTaskQueueInfoSchema.infer

export const VersionMetadataSchema = type({
  'entries?': type({ '[string]': PayloadSchema }).describe('Arbitrary key-values.'),
})

export type VersionMetadata = typeof VersionMetadataSchema.infer

export const WorkerDeploymentVersionInfoSchema = type({
  'version?': type('string').describe('Deprecated. Use `deployment_version`.'),
  'status?': type(
    "'WORKER_DEPLOYMENT_VERSION_STATUS_UNSPECIFIED' | 'WORKER_DEPLOYMENT_VERSION_STATUS_INACTIVE' | 'WORKER_DEPLOYMENT_VERSION_STATUS_CURRENT' | 'WORKER_DEPLOYMENT_VERSION_STATUS_RAMPING' | 'WORKER_DEPLOYMENT_VERSION_STATUS_DRAINING' | 'WORKER_DEPLOYMENT_VERSION_STATUS_DRAINED' | 'WORKER_DEPLOYMENT_VERSION_STATUS_CREATED'",
  ).describe('The status of the Worker Deployment Version.'),
  'deploymentVersion?': WorkerDeploymentVersionSchema.describe('Required.'),
  'deploymentName?': type('string').describe(
    'Deprecated. User deployment_version.deployment_name.',
  ),
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'routingChangedTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Last time `current_since_time`, `ramping_since_time, or `ramp_percentage` of this version changed.',
  ),
  'currentSinceTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "(-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: 'Since' captures the field semantics despite being a preposition. --)\n Unset if not current.",
  ),
  'rampingSinceTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "(-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: 'Since' captures the field semantics despite being a preposition. --)\n Unset if not ramping. Updated when the version first starts ramping, not on each ramp change.",
  ),
  'firstActivationTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when this version first became current or ramping.'),
  'lastCurrentTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Timestamp when this version last became current.\n Can be used to determine whether a version has ever been Current.',
  ),
  'lastDeactivationTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Timestamp when this version last stopped being current or ramping.\n Cleared if the version becomes current or ramping again.',
  ),
  'rampPercentage?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Range: [0, 100]. Must be zero if the version is not ramping (i.e. `ramping_since_time` is nil).\n Can be in the range [0, 100] if the version is ramping.',
    ),
  'taskQueueInfos?': type(WorkerDeploymentVersionInfoVersionTaskQueueInfoSchema)
    .array()
    .describe(
      'All the Task Queues that have ever polled from this Deployment version.\n Deprecated. Use `version_task_queues` in DescribeWorkerDeploymentVersionResponse instead.',
    ),
  'drainageInfo?': VersionDrainageInfoSchema.describe(
    'Helps user determine when it is safe to decommission the workers of this\n Version. Not present when version is current or ramping.\n Current limitations:\n - Not supported for Unversioned mode.\n - Periodically refreshed, may have delays up to few minutes (consult the\n   last_checked_time value).\n - Refreshed only when version is not current or ramping AND the status is not\n   "drained" yet.\n - Once the status is changed to "drained", it is not changed until the Version\n   becomes Current or Ramping again, at which time the drainage info is cleared.\n   This means if the Version is "drained" but new workflows are sent to it via\n   Pinned Versioning Override, the status does not account for those Pinned-override\n   executions and remains "drained".',
  ),
  'metadata?': VersionMetadataSchema.describe(
    'Arbitrary user-provided metadata attached to this version.',
  ),
  'computeConfig?': ComputeConfigSchema.describe(
    'Optional. Contains the new worker compute configuration for the Worker\n Deployment. Used for worker scale management.',
  ),
  'lastModifierIdentity?': type('string').describe(
    'Identity of the last client who modified the configuration of this Version.\n As of now, this field only covers changes through the following APIs:\n - `CreateWorkerDeploymentVersion`\n - `UpdateWorkerDeploymentVersionComputeConfig`\n - `UpdateWorkerDeploymentVersionMetadata`',
  ),
}).describe(
  'A Worker Deployment Version (Version, for short) represents all workers of the same\n code and config within a Deployment. Workers of the same Version are expected to\n behave exactly the same so when executions move between them there are no\n non-determinism issues.\n Worker Deployment Versions are created in Temporal server automatically when\n their first poller arrives to the server.',
)

export type WorkerDeploymentVersionInfo = typeof WorkerDeploymentVersionInfoSchema.infer

export const DescribeWorkerDeploymentVersionResponseVersionTaskQueueSchema = type({
  'name?': 'string',
  'type?':
    "'TASK_QUEUE_TYPE_UNSPECIFIED' | 'TASK_QUEUE_TYPE_WORKFLOW' | 'TASK_QUEUE_TYPE_ACTIVITY' | 'TASK_QUEUE_TYPE_NEXUS'",
  'stats?': TaskQueueStatsSchema.describe(
    'Only set if `report_task_queue_stats` is set on the request.',
  ),
  'statsByPriorityKey?': type({ '[string]': TaskQueueStatsSchema }).describe(
    'Task queue stats breakdown by priority key. Only contains actively used priority keys.\n Only set if `report_task_queue_stats` is set to true in the request.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "by" is used to clarify the key. --)',
  ),
})

export type DescribeWorkerDeploymentVersionResponseVersionTaskQueue =
  typeof DescribeWorkerDeploymentVersionResponseVersionTaskQueueSchema.infer

export const DescribeWorkerDeploymentVersionResponseSchema = type({
  'workerDeploymentVersionInfo?': WorkerDeploymentVersionInfoSchema,
  'versionTaskQueues?': type(DescribeWorkerDeploymentVersionResponseVersionTaskQueueSchema)
    .array()
    .describe('All the Task Queues that have ever polled from this Deployment version.'),
})

export type DescribeWorkerDeploymentVersionResponse =
  typeof DescribeWorkerDeploymentVersionResponseSchema.infer

export const WorkerHostInfoSchema = type({
  'hostName?': type('string').describe('Worker host identifier.'),
  'workerGroupingKey?': type('string').describe(
    'Worker grouping identifier. A key to group workers that share the same client+namespace+process.\n This will be used to build the worker command nexus task queue name:\n "temporal-sys/worker-commands/{worker_grouping_key}"',
  ),
  'processId?': type('string').describe(
    'Worker process identifier. This id only needs to be unique\n within one host (so using e.g. a unix pid would be appropriate).',
  ),
  'currentHostCpuUsage?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'System used CPU as a float in the range [0.0, 1.0] where 1.0 is defined as all\n cores on the host pegged.',
    ),
  'currentHostMemUsage?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'System used memory as a float in the range [0.0, 1.0] where 1.0 is defined as\n all available memory on the host is used.',
    ),
}).describe('Holds everything needed to identify the worker host/process context')

export type WorkerHostInfo = typeof WorkerHostInfoSchema.infer

export const WorkerSlotsInfoSchema = type({
  'currentAvailableSlots?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Number of slots available for the worker to specific tasks.\n May be -1 if the upper bound is not known.',
  ),
  'currentUsedSlots?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of slots used by the worker for specific tasks.'),
  'slotSupplierKind?': type('string').describe(
    'Kind of the slot supplier, which is used to determine how the slots are allocated.\n Possible values: "Fixed | ResourceBased | Custom String"',
  ),
  'totalProcessedTasks?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Total number of tasks processed (completed both successfully and unsuccesfully, or any other way)\n by the worker since the worker started. This is a cumulative counter.',
  ),
  'totalFailedTasks?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Total number of failed tasks processed by the worker so far.'),
  'lastIntervalProcessedTasks?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Number of tasks processed in since the last heartbeat from the worker.\n This is a cumulative counter, and it is reset to 0 each time the worker sends a heartbeat.\n Contains both successful and failed tasks.',
  ),
  'lastIntervalFailureTasks?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of failed tasks processed since the last heartbeat from the worker.'),
})

export type WorkerSlotsInfo = typeof WorkerSlotsInfoSchema.infer

export const WorkerPollerInfoSchema = type({
  'currentPollers?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of polling RPCs that are currently in flight.',
  ),
  'lastSuccessfulPollTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'isAutoscaling?': type('boolean').describe(
    'Set true if the number of concurrent pollers is auto-scaled',
  ),
})

export type WorkerPollerInfo = typeof WorkerPollerInfoSchema.infer

export const PluginInfoSchema = type({
  'name?': type('string').describe('The name of the plugin, required.'),
  'version?': type('string').describe('The version of the plugin, may be empty.'),
})

export type PluginInfo = typeof PluginInfoSchema.infer

export const StorageDriverInfoSchema = type({
  'type?': type('string').describe('The type of the driver, required.'),
})

export type StorageDriverInfo = typeof StorageDriverInfoSchema.infer

export const WorkerHeartbeatSchema = type({
  'workerInstanceKey?': type('string').describe(
    'Worker identifier, should be unique for the namespace.\n It is distinct from worker identity, which is not necessarily namespace-unique.',
  ),
  'workerIdentity?': type('string').describe(
    'Worker identity, set by the client, may not be unique.\n Usually host_name+(user group name)+process_id, but can be overwritten by the user.',
  ),
  'hostInfo?': WorkerHostInfoSchema.describe('Worker host information.'),
  'taskQueue?': type('string').describe('Task queue this worker is polling for tasks.'),
  'deploymentVersion?': WorkerDeploymentVersionSchema,
  'sdkName?': 'string',
  'sdkVersion?': 'string',
  'status?': type(
    "'WORKER_STATUS_UNSPECIFIED' | 'WORKER_STATUS_RUNNING' | 'WORKER_STATUS_SHUTTING_DOWN' | 'WORKER_STATUS_SHUTDOWN'",
  ).describe('Worker status. Defined by SDK.'),
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Worker start time.\n It can be used to determine worker uptime. (current time - start time)',
  ),
  'heartbeatTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Timestamp of this heartbeat, coming from the worker. Worker should set it to "now".\n Note that this timestamp comes directly from the worker and is subject to workers\' clock skew.',
  ),
  'elapsedSinceLastHeartbeat?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe('Elapsed time since the last heartbeat from the worker.'),
  'workflowTaskSlotsInfo?': WorkerSlotsInfoSchema,
  'activityTaskSlotsInfo?': WorkerSlotsInfoSchema,
  'nexusTaskSlotsInfo?': WorkerSlotsInfoSchema,
  'localActivitySlotsInfo?': WorkerSlotsInfoSchema,
  'workflowPollerInfo?': WorkerPollerInfoSchema,
  'workflowStickyPollerInfo?': WorkerPollerInfoSchema,
  'activityPollerInfo?': WorkerPollerInfoSchema,
  'nexusPollerInfo?': WorkerPollerInfoSchema,
  'totalStickyCacheHit?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('A Workflow Task found a cached Workflow Execution to run against.'),
  'totalStickyCacheMiss?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('A Workflow Task did not find a cached Workflow execution to run against.'),
  'currentStickyCacheSize?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Current cache size, expressed in number of Workflow Executions.'),
  'plugins?': type(PluginInfoSchema).array().describe('Plugins currently in use by this SDK.'),
  'drivers?': type(StorageDriverInfoSchema).array().describe('Storage drivers in use by this SDK.'),
}).describe(
  'Worker info message, contains information about the worker and its current state.\n All information is provided by the worker itself.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: Removing those words make names less clear. --)',
)

export type WorkerHeartbeat = typeof WorkerHeartbeatSchema.infer

export const WorkerInfoSchema = type({ 'workerHeartbeat?': WorkerHeartbeatSchema }).describe(
  'Detailed worker information.',
)

export type WorkerInfo = typeof WorkerInfoSchema.infer

export const DescribeWorkerResponseSchema = type({ 'workerInfo?': WorkerInfoSchema })

export type DescribeWorkerResponse = typeof DescribeWorkerResponseSchema.infer

export const WorkflowExecutionConfigSchema = type({
  'taskQueue?': TaskQueueSchema,
  'workflowExecutionTimeout?': type('string').and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
  'workflowRunTimeout?': type('string').and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
  'defaultWorkflowTaskTimeout?': type('string').and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
  'userMetadata?': UserMetadataSchema.describe('User metadata provided on start workflow.'),
})

export type WorkflowExecutionConfig = typeof WorkflowExecutionConfigSchema.infer

export const ResetPointInfoSchema = type({
  'buildId?': type('string').describe('Worker build id.'),
  'binaryChecksum?': type('string').describe('Deprecated. A worker binary version identifier.'),
  'runId?': type('string').describe(
    'The first run ID in the execution chain that was touched by this worker build.',
  ),
  'firstWorkflowTaskCompletedId?': type('string').describe(
    'Event ID of the first WorkflowTaskCompleted event processed by this worker build.',
  ),
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expireTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    '(-- api-linter: core::0214::resource-expiry=disabled\n     aip.dev/not-precedent: TTL is not defined for ResetPointInfo. --)\n The time that the run is deleted due to retention.',
  ),
  'resettable?': type('boolean').describe(
    'false if the reset point has pending childWFs/reqCancels/signalExternals.',
  ),
}).describe(
  'ResetPointInfo records the workflow event id that is the first one processed by a given\n build id or binary checksum. A new reset point will be created if either build id or binary\n checksum changes (although in general only one or the other will be used at a time).',
)

export type ResetPointInfo = typeof ResetPointInfoSchema.infer

export const ResetPointsSchema = type({ 'points?': type(ResetPointInfoSchema).array() })

export type ResetPoints = typeof ResetPointsSchema.infer

export const WorkflowExecutionVersioningInfoSchema = type({
  'behavior?': type(
    "'VERSIONING_BEHAVIOR_UNSPECIFIED' | 'VERSIONING_BEHAVIOR_PINNED' | 'VERSIONING_BEHAVIOR_AUTO_UPGRADE'",
  ).describe(
    "Versioning behavior determines how the server should treat this execution when workers are\n upgraded. When present it means this workflow execution is versioned; UNSPECIFIED means\n unversioned. See the comments in `VersioningBehavior` enum for more info about different\n behaviors.\n\n Child workflows or CaN executions **inherit** their parent/previous run's effective Versioning \n Behavior and Version (except when the new execution runs on a task queue not belonging to the \n same deployment version as the parent/previous run's task queue). The first workflow task will\n be dispatched according to the inherited behavior (or to the current version of the task-queue's \n deployment in the case of AutoUpgrade.) After completion of their first workflow task the \n Deployment Version and Behavior of the execution will update according to configuration on the worker.\n \n Note that `behavior` is overridden by `versioning_override` if the latter is present.",
  ),
  'deployment?': DeploymentSchema.describe(
    'The worker deployment that completed the last workflow task of this workflow execution. Must\n be present if `behavior` is set. Absent value means no workflow task is completed, or the\n last workflow task was completed by an unversioned worker. Unversioned workers may still send\n a deployment value which will be stored here, so the right way to check if an execution is\n versioned if an execution is versioned or not is via the `behavior` field.\n Note that `deployment` is overridden by `versioning_override` if the latter is present.\n Deprecated. Use `deployment_version`.',
  ),
  'version?': type('string').describe('Deprecated. Use `deployment_version`.'),
  'deploymentVersion?': WorkerDeploymentVersionSchema.describe(
    "The Worker Deployment Version that completed the last workflow task of this workflow execution.\n An absent value means no workflow task is completed, or the workflow is unversioned.\n If present, and `behavior` is UNSPECIFIED, the last task of this workflow execution was completed\n by a worker that is not using versioning but _is_ passing Deployment Name and Build ID.\n\n Child workflows or CaN executions **inherit** their parent/previous run's effective Versioning \n Behavior and Version (except when the new execution runs on a task queue not belonging to the \n same deployment version as the parent/previous run's task queue). The first workflow task will\n be dispatched according to the inherited behavior (or to the current version of the task-queue's \n deployment in the case of AutoUpgrade.) After completion of their first workflow task the \n Deployment Version and Behavior of the execution will update according to configuration on the worker.\n\n Note that if `versioning_override.behavior` is PINNED then `versioning_override.pinned_version`\n will override this value.",
  ),
  'versioningOverride?': VersioningOverrideSchema.describe(
    'Present if user has set an execution-specific versioning override. This override takes\n precedence over SDK-sent `behavior` (and `version` when override is PINNED). An\n override can be set when starting a new execution, as well as afterwards by calling the\n `UpdateWorkflowExecutionOptions` API.\n Pinned overrides are automatically inherited by child workflows, continue-as-new workflows,\n workflow retries, and cron workflows.',
  ),
  'deploymentTransition?': DeploymentTransitionSchema.describe(
    "When present, indicates the workflow is transitioning to a different deployment. Can\n indicate one of the following transitions: unversioned -> versioned, versioned -> versioned\n on a different deployment, or versioned -> unversioned.\n Not applicable to workflows with PINNED behavior.\n When a workflow with AUTO_UPGRADE behavior creates a new workflow task, it will automatically\n start a transition to the task queue's current deployment if the task queue's current\n deployment is different from the workflow's deployment.\n If the AUTO_UPGRADE workflow is stuck due to backlogged activity or workflow tasks, those\n tasks will be redirected to the task queue's current deployment. As soon as a poller from\n that deployment is available to receive the task, the workflow will automatically start a\n transition to that deployment and continue execution there.\n A deployment transition can only exist while there is a pending or started workflow task.\n Once the pending workflow task completes on the transition's target deployment, the\n transition completes and the workflow's `deployment` and `behavior` fields are updated per\n the worker's task completion response.\n Pending activities will not start new attempts during a transition. Once the transition is\n completed, pending activities will start their next attempt on the new deployment.\n Deprecated. Use version_transition.",
  ),
  'versionTransition?': DeploymentVersionTransitionSchema.describe(
    "When present, indicates the workflow is transitioning to a different deployment version\n (which may belong to the same deployment name or another). Can indicate one of the following\n transitions: unversioned -> versioned, versioned -> versioned\n on a different deployment version, or versioned -> unversioned.\n Not applicable to workflows with PINNED behavior.\n When a workflow with AUTO_UPGRADE behavior creates a new workflow task, it will automatically\n start a transition to the task queue's current version if the task queue's current version is\n different from the workflow's current deployment version.\n If the AUTO_UPGRADE workflow is stuck due to backlogged activity or workflow tasks, those\n tasks will be redirected to the task queue's current version. As soon as a poller from\n that deployment version is available to receive the task, the workflow will automatically\n start a transition to that version and continue execution there.\n A version transition can only exist while there is a pending or started workflow task.\n Once the pending workflow task completes on the transition's target version, the\n transition completes and the workflow's `behavior`, and `deployment_version` fields are updated per the\n worker's task completion response.\n Pending activities will not start new attempts during a transition. Once the transition is\n completed, pending activities will start their next attempt on the new version.",
  ),
  'revisionNumber?': type('string').describe(
    'Monotonic counter reflecting the latest routing decision for this workflow execution.\n Used for staleness detection between history and matching when dispatching tasks to workers.\n Incremented when a workflow execution routes to a new deployment version, which happens\n when a worker of the new deployment version completes a workflow task.\n Note: Pinned tasks and sticky tasks send a value of 0 for this field since these tasks do not\n face the problem of inconsistent dispatching that arises from eventual consistency between\n task queues and their partitions.',
  ),
  'continueAsNewInitialVersioningBehavior?': type(
    "'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_UNSPECIFIED' | 'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_AUTO_UPGRADE' | 'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_USE_RAMPING_VERSION'",
  ).describe(
    'Experimental.\n If this workflow is the result of a continue-as-new, this field is set to the initial_versioning_behavior\n specified in that command.\n Only used for the initial task of this run and the initial task of any retries of this run.\n Not passed to children or to future continue-as-new.\n\n Note: In the first release of Upgrade-on-CaN, when the only ContinueAsNewVersioningBehavior was AutoUpgrade,\n a non-empty InheritedAutoUpgradeInfo meant that the workflow should start as AutoUpgrade. So for compatibility\n with ContinueAsNew history commands generated during that time, know that an UNSPECIFIED value here is equivalent\n to ContinueAsNewVersioningBehaviorAutoUpgrade if the behavior of the workflow is AutoUpgrade.',
  ),
}).describe(
  'Holds all the information about worker versioning for a particular workflow execution.\n Experimental. Versioning info is experimental and might change in the future.',
)

export type WorkflowExecutionVersioningInfo = typeof WorkflowExecutionVersioningInfoSchema.infer

export const WorkflowExecutionInfoSchema = type({
  'execution?': WorkflowExecutionSchema,
  'type?': WorkflowTypeSchema,
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'closeTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'status?':
    "'WORKFLOW_EXECUTION_STATUS_UNSPECIFIED' | 'WORKFLOW_EXECUTION_STATUS_RUNNING' | 'WORKFLOW_EXECUTION_STATUS_COMPLETED' | 'WORKFLOW_EXECUTION_STATUS_FAILED' | 'WORKFLOW_EXECUTION_STATUS_CANCELED' | 'WORKFLOW_EXECUTION_STATUS_TERMINATED' | 'WORKFLOW_EXECUTION_STATUS_CONTINUED_AS_NEW' | 'WORKFLOW_EXECUTION_STATUS_TIMED_OUT' | 'WORKFLOW_EXECUTION_STATUS_PAUSED'",
  'historyLength?': 'string',
  'parentNamespaceId?': 'string',
  'parentExecution?': WorkflowExecutionSchema,
  'executionTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'memo?': MemoSchema,
  'searchAttributes?': SearchAttributesSchema,
  'autoResetPoints?': ResetPointsSchema,
  'taskQueue?': 'string',
  'stateTransitionCount?': 'string',
  'historySizeBytes?': 'string',
  'mostRecentWorkerVersionStamp?': WorkerVersionStampSchema.describe(
    'If set, the most recent worker version stamp that appeared in a workflow task completion\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
  ),
  'executionDuration?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Workflow execution duration is defined as difference between close time and execution time.\n This field is only populated if the workflow is closed.',
    ),
  'rootExecution?': WorkflowExecutionSchema.describe(
    'Contains information about the root workflow execution.\n The root workflow execution is defined as follows:\n 1. A workflow without parent workflow is its own root workflow.\n 2. A workflow that has a parent workflow has the same root workflow as its parent workflow.\n Note: workflows continued as new or reseted may or may not have parents, check examples below.\n\n Examples:\n   Scenario 1: Workflow W1 starts child workflow W2, and W2 starts child workflow W3.\n     - The root workflow of all three workflows is W1.\n   Scenario 2: Workflow W1 starts child workflow W2, and W2 continued as new W3.\n     - The root workflow of all three workflows is W1.\n   Scenario 3: Workflow W1 continued as new W2.\n     - The root workflow of W1 is W1 and the root workflow of W2 is W2.\n   Scenario 4: Workflow W1 starts child workflow W2, and W2 is reseted, creating W3\n     - The root workflow of all three workflows is W1.\n   Scenario 5: Workflow W1 is reseted, creating W2.\n     - The root workflow of W1 is W1 and the root workflow of W2 is W2.',
  ),
  'assignedBuildId?': type('string').describe(
    'The currently assigned build ID for this execution. Presence of this value means worker versioning is used\n for this execution. Assigned build ID is selected based on Worker Versioning Assignment Rules\n when the first workflow task of the execution is scheduled. If the first workflow task fails and is scheduled\n again, the assigned build ID may change according to the latest versioning rules.\n Assigned build ID can also change in the middle of a execution if Compatible Redirect Rules are applied to\n this execution.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
  ),
  'inheritedBuildId?': type('string').describe(
    'Build ID inherited from a previous/parent execution. If present, assigned_build_id will be set to this, instead\n of using the assignment rules.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
  ),
  'firstRunId?': type('string').describe(
    'The first run ID in the execution chain.\n Executions created via the following operations are considered to be in the same chain\n - ContinueAsNew\n - Workflow Retry\n - Workflow Reset\n - Cron Schedule',
  ),
  'versioningInfo?': WorkflowExecutionVersioningInfoSchema.describe(
    'Absent value means the workflow execution is not versioned. When present, the execution might\n be versioned or unversioned, depending on `versioning_info.behavior` and `versioning_info.versioning_override`.\n Experimental. Versioning info is experimental and might change in the future.',
  ),
  'workerDeploymentName?': type('string').describe(
    'The name of Worker Deployment that completed the most recent workflow task.',
  ),
  'priority?': PrioritySchema.describe('Priority metadata'),
  'externalPayloadSizeBytes?': type('string').describe(
    'Total size in bytes of all external payloads referenced in workflow history.',
  ),
  'externalPayloadCount?': type('string').describe(
    'Count of external payloads referenced in workflow history.',
  ),
}).describe(
  'Hold basic information about a workflow execution.\n This structure is a part of visibility, and thus contain a limited subset of information.',
)

export type WorkflowExecutionInfo = typeof WorkflowExecutionInfoSchema.infer

export const PauseInfoManualSchema = type({
  'identity?': type('string').describe('The identity of the actor that paused the activity.'),
  'reason?': type('string').describe('Reason for pausing the activity.'),
})

export type PauseInfoManual = typeof PauseInfoManualSchema.infer

export const PauseInfoRuleSchema = type({
  'ruleId?': type('string').describe('The rule that paused the activity.'),
  'identity?': type('string').describe('The identity of the actor that created the rule.'),
  'reason?': type('string').describe(
    'Reason why rule was created. Populated from rule description.',
  ),
})

export type PauseInfoRule = typeof PauseInfoRuleSchema.infer

export const PendingActivityInfoPauseInfoSchema = type({
  'pauseTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the activity was paused.'),
  'manual?': PauseInfoManualSchema.describe('activity was paused by the manual intervention'),
  'rule?': PauseInfoRuleSchema.describe('activity was paused by the rule'),
})

export type PendingActivityInfoPauseInfo = typeof PendingActivityInfoPauseInfoSchema.infer

export const PendingActivityInfoSchema = type({
  'activityId?': 'string',
  'activityType?': ActivityTypeSchema,
  'state?':
    "'PENDING_ACTIVITY_STATE_UNSPECIFIED' | 'PENDING_ACTIVITY_STATE_SCHEDULED' | 'PENDING_ACTIVITY_STATE_STARTED' | 'PENDING_ACTIVITY_STATE_CANCEL_REQUESTED' | 'PENDING_ACTIVITY_STATE_PAUSED' | 'PENDING_ACTIVITY_STATE_PAUSE_REQUESTED'",
  'heartbeatDetails?': PayloadsSchema,
  'lastHeartbeatTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastStartedTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'attempt?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maximumAttempts?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'scheduledTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expirationTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastFailure?': FailureSchema,
  'lastWorkerIdentity?': 'string',
  'lastIndependentlyAssignedBuildId?': type('string').describe(
    'Deprecated. This means the activity is independently versioned and not bound to the build ID of its workflow.\n The activity will use the build id in this field instead.\n If the task fails and is scheduled again, the assigned build ID may change according to the latest versioning\n rules.',
  ),
  'lastWorkerVersionStamp?': WorkerVersionStampSchema.describe(
    'Deprecated. The version stamp of the worker to whom this activity was most recently dispatched\n This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
  ),
  'currentRetryInterval?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'The time activity will wait until the next retry.\n If activity is currently running it will be next retry interval if activity failed.\n If activity is currently waiting it will be current retry interval.\n If there will be no retry it will be null.',
    ),
  'lastAttemptCompleteTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time when the last activity attempt was completed. If activity has not been completed yet then it will be null.',
  ),
  'nextAttemptScheduleTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Next time when activity will be scheduled.\n If activity is currently scheduled or started it will be null.',
  ),
  'paused?': type('boolean').describe('Indicates if activity is paused.'),
  'lastDeployment?': DeploymentSchema.describe(
    'The deployment this activity was dispatched to most recently. Present only if the activity\n was dispatched to a versioned worker.\n Deprecated. Use `last_deployment_version`.',
  ),
  'lastWorkerDeploymentVersion?': type('string').describe(
    'The Worker Deployment Version this activity was dispatched to most recently.\n Deprecated. Use `last_deployment_version`.',
  ),
  'lastDeploymentVersion?': WorkerDeploymentVersionSchema.describe(
    'The Worker Deployment Version this activity was dispatched to most recently.\n If nil, the activity has not yet been dispatched or was last dispatched to an unversioned worker.',
  ),
  'priority?': PrioritySchema.describe(
    'Priority metadata. If this message is not present, or any fields are not\n present, they inherit the values from the workflow.',
  ),
  'pauseInfo?': PendingActivityInfoPauseInfoSchema,
  'activityOptions?': ActivityOptionsSchema.describe(
    'Current activity options. May be different from the one used to start the activity.',
  ),
})

export type PendingActivityInfo = typeof PendingActivityInfoSchema.infer

export const PendingChildExecutionInfoSchema = type({
  'workflowId?': 'string',
  'runId?': 'string',
  'workflowTypeName?': 'string',
  'initiatedId?': 'string',
  'parentClosePolicy?': type(
    "'PARENT_CLOSE_POLICY_UNSPECIFIED' | 'PARENT_CLOSE_POLICY_TERMINATE' | 'PARENT_CLOSE_POLICY_ABANDON' | 'PARENT_CLOSE_POLICY_REQUEST_CANCEL'",
  ).describe('Default: PARENT_CLOSE_POLICY_TERMINATE.'),
})

export type PendingChildExecutionInfo = typeof PendingChildExecutionInfoSchema.infer

export const PendingWorkflowTaskInfoSchema = type({
  'state?':
    "'PENDING_WORKFLOW_TASK_STATE_UNSPECIFIED' | 'PENDING_WORKFLOW_TASK_STATE_SCHEDULED' | 'PENDING_WORKFLOW_TASK_STATE_STARTED'",
  'scheduledTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'originalScheduledTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "original_scheduled_time is the scheduled time of the first workflow task during workflow task heartbeat.\n Heartbeat workflow task is done by RespondWorkflowTaskComplete with ForceCreateNewWorkflowTask == true and no command\n In this case, OriginalScheduledTime won't change. Then when current time - original_scheduled_time exceeds\n some threshold, the workflow task will be forced timeout.",
  ),
  'startedTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'attempt?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type PendingWorkflowTaskInfo = typeof PendingWorkflowTaskInfoSchema.infer

export const NexusOperationCancellationInfoSchema = type({
  'requestedTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when cancellation was requested.'),
  'state?':
    "'NEXUS_OPERATION_CANCELLATION_STATE_UNSPECIFIED' | 'NEXUS_OPERATION_CANCELLATION_STATE_SCHEDULED' | 'NEXUS_OPERATION_CANCELLATION_STATE_BACKING_OFF' | 'NEXUS_OPERATION_CANCELLATION_STATE_SUCCEEDED' | 'NEXUS_OPERATION_CANCELLATION_STATE_FAILED' | 'NEXUS_OPERATION_CANCELLATION_STATE_TIMED_OUT' | 'NEXUS_OPERATION_CANCELLATION_STATE_BLOCKED'",
  'attempt?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of attempts made to deliver the cancel operation request.\n This number represents a minimum bound since the attempt is incremented after the request completes.',
  ),
  'lastAttemptCompleteTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the last attempt completed.'),
  'lastAttemptFailure?': FailureSchema.describe("The last attempt's failure, if any."),
  'nextAttemptScheduleTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the next attempt is scheduled.'),
  'blockedReason?': type('string').describe(
    'If the state is BLOCKED, blocked reason provides additional information.',
  ),
}).describe('NexusOperationCancellationInfo contains the state of a nexus operation cancellation.')

export type NexusOperationCancellationInfo = typeof NexusOperationCancellationInfoSchema.infer

export const PendingNexusOperationInfoSchema = type({
  'endpoint?': type('string').describe(
    "Endpoint name.\n Resolved to a URL via the cluster's endpoint registry.",
  ),
  'service?': type('string').describe('Service name.'),
  'operation?': type('string').describe('Operation name.'),
  'operationId?': type('string').describe(
    'Operation ID. Only set for asynchronous operations after a successful StartOperation call.\n\n Deprecated. Renamed to operation_token.',
  ),
  'scheduleToCloseTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Schedule-to-close timeout for this operation.\n This is the only timeout settable by a workflow.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    ),
  'scheduledTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the operation was scheduled.'),
  'state?':
    "'PENDING_NEXUS_OPERATION_STATE_UNSPECIFIED' | 'PENDING_NEXUS_OPERATION_STATE_SCHEDULED' | 'PENDING_NEXUS_OPERATION_STATE_BACKING_OFF' | 'PENDING_NEXUS_OPERATION_STATE_STARTED' | 'PENDING_NEXUS_OPERATION_STATE_BLOCKED'",
  'attempt?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of attempts made to deliver the start operation request.\n This number is approximate, it is incremented when a task is added to the history queue.\n In practice, there could be more attempts if a task is executed but fails to commit, or less attempts if a task\n was never executed.',
  ),
  'lastAttemptCompleteTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the last attempt completed.'),
  'lastAttemptFailure?': FailureSchema.describe("The last attempt's failure, if any."),
  'nextAttemptScheduleTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the next attempt is scheduled.'),
  'cancellationInfo?': NexusOperationCancellationInfoSchema,
  'scheduledEventId?': type('string').describe(
    'The event ID of the NexusOperationScheduled event. Can be used to correlate an operation in the\n DescribeWorkflowExecution response with workflow history.',
  ),
  'blockedReason?': type('string').describe(
    'If the state is BLOCKED, blocked reason provides additional information.',
  ),
  'operationToken?': type('string').describe(
    'Operation token. Only set for asynchronous operations after a successful StartOperation call.',
  ),
  'scheduleToStartTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Schedule-to-start timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    ),
  'startToCloseTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Start-to-close timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    ),
}).describe('PendingNexusOperationInfo contains the state of a pending Nexus operation.')

export type PendingNexusOperationInfo = typeof PendingNexusOperationInfoSchema.infer

export const RequestIdInfoSchema = type({
  'eventType?': type
    .enumerated(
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
    )
    .describe('The event type of the history event generated by the request.'),
  'eventId?': type('string').describe(
    "The event id of the history event generated by the request. It's possible the event ID is not\n known (unflushed buffered event). In this case, the value will be zero or a negative value,\n representing an invalid ID.",
  ),
  'buffered?': type('boolean').describe(
    'Indicate if the request is still buffered. If so, the event ID is not known and its value\n will be an invalid event ID.',
  ),
}).describe('RequestIdInfo contains details of a request ID.')

export type RequestIdInfo = typeof RequestIdInfoSchema.infer

export const WorkflowExecutionPauseInfoSchema = type({
  'identity?': type('string').describe(
    'The identity of the client who paused the workflow execution.',
  ),
  'pausedTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the workflow execution was paused.'),
  'reason?': type('string').describe('The reason for pausing the workflow execution.'),
}).describe('WorkflowExecutionPauseInfo contains the information about a workflow execution pause.')

export type WorkflowExecutionPauseInfo = typeof WorkflowExecutionPauseInfoSchema.infer

export const WorkflowExecutionExtendedInfoSchema = type({
  'executionExpirationTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Workflow execution expiration time is defined as workflow start time plus expiration timeout.\n Workflow start time may change after workflow reset.',
  ),
  'runExpirationTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Workflow run expiration time is defined as current workflow run start time plus workflow run timeout.',
  ),
  'cancelRequested?': type('boolean').describe(
    'indicates if the workflow received a cancel request',
  ),
  'lastResetTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last workflow reset time. Nil if the workflow was never reset.'),
  'originalStartTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Original workflow start time.'),
  'resetRunId?': type('string').describe(
    'Reset Run ID points to the new run when this execution is reset. If the execution is reset multiple times, it points to the latest run.',
  ),
  'requestIdInfos?': type({ '[string]': RequestIdInfoSchema }).describe(
    'Request ID information (eg: history event information associated with the request ID).\n Note: It only contains request IDs from StartWorkflowExecution requests, including indirect\n calls (eg: if SignalWithStartWorkflowExecution starts a new workflow, then the request ID is\n used in the StartWorkflowExecution request).',
  ),
  'pauseInfo?': WorkflowExecutionPauseInfoSchema.describe(
    'Information about the workflow execution pause operation.',
  ),
}).describe(
  'Holds all the extra information about workflow execution that is not part of Visibility.',
)

export type WorkflowExecutionExtendedInfo = typeof WorkflowExecutionExtendedInfoSchema.infer

export const DescribeWorkflowExecutionResponseSchema = type({
  'executionConfig?': WorkflowExecutionConfigSchema,
  'workflowExecutionInfo?': WorkflowExecutionInfoSchema,
  'pendingActivities?': type(PendingActivityInfoSchema).array(),
  'pendingChildren?': type(PendingChildExecutionInfoSchema).array(),
  'pendingWorkflowTask?': PendingWorkflowTaskInfoSchema,
  'callbacks?': type(CallbackInfoSchema).array(),
  'pendingNexusOperations?': type(PendingNexusOperationInfoSchema).array(),
  'workflowExtendedInfo?': WorkflowExecutionExtendedInfoSchema,
})

export type DescribeWorkflowExecutionResponse = typeof DescribeWorkflowExecutionResponseSchema.infer

export const DescribeWorkflowRuleResponseSchema = type({
  'rule?': WorkflowRuleSchema.describe('The rule that was read.'),
})

export type DescribeWorkflowRuleResponse = typeof DescribeWorkflowRuleResponseSchema.infer

export const ExternalWorkflowExecutionCancelRequestedEventAttributesSchema = type({
  'initiatedEventId?': type('string').describe(
    'id of the `REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED` event this event corresponds\n to',
  ),
  'namespace?': type('string').describe(
    'Namespace of the to-be-cancelled workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
  ),
  'namespaceId?': 'string',
  'workflowExecution?': WorkflowExecutionSchema,
})

export type ExternalWorkflowExecutionCancelRequestedEventAttributes =
  typeof ExternalWorkflowExecutionCancelRequestedEventAttributesSchema.infer

export const ExternalWorkflowExecutionSignaledEventAttributesSchema = type({
  'initiatedEventId?': type('string').describe(
    'id of the `SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED` event this event corresponds to',
  ),
  'namespace?': type('string').describe(
    'Namespace of the workflow which was signaled.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
  ),
  'namespaceId?': 'string',
  'workflowExecution?': WorkflowExecutionSchema,
  'control?': type('string').describe('Deprecated.'),
})

export type ExternalWorkflowExecutionSignaledEventAttributes =
  typeof ExternalWorkflowExecutionSignaledEventAttributesSchema.infer

export const WorkerSelectorSchema = type({
  'workerInstanceKey?': type('string').describe(
    'Worker instance key to which the command should be sent.',
  ),
}).describe(
  'This is used to send commands to a specific worker or a group of workers.\n Right now, it is used to send commands to a specific worker instance.\n Will be extended to be able to send command to multiple workers.',
)

export type WorkerSelector = typeof WorkerSelectorSchema.infer

export const FetchWorkerConfigRequestSchema = type({
  'namespace?': type('string').describe('Namespace this worker belongs to.'),
  'identity?': type('string').describe('The identity of the client who initiated this request.'),
  'reason?': type('string').describe(
    'Reason for sending worker command, can be used for audit purpose.',
  ),
  'selector?': WorkerSelectorSchema.describe(
    'Defines which workers should receive this command.\n only single worker is supported at this time.',
  ),
  'resourceId?': type('string').describe(
    'Resource ID for routing. Contains the worker grouping key.',
  ),
})

export type FetchWorkerConfigRequest = typeof FetchWorkerConfigRequestSchema.infer

export const WorkerConfigSimplePollerBehaviorSchema = type({
  'maxPollers?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type WorkerConfigSimplePollerBehavior = typeof WorkerConfigSimplePollerBehaviorSchema.infer

export const WorkerConfigAutoscalingPollerBehaviorSchema = type({
  'minPollers?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'At least this many poll calls will always be attempted (assuming slots are available).\n Cannot be zero.',
  ),
  'maxPollers?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'At most this many poll calls will ever be open at once. Must be >= `minimum`.',
  ),
  'initialPollers?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'This many polls will be attempted initially before scaling kicks in. Must be between\n  `minimum` and `maximum`.',
  ),
})

export type WorkerConfigAutoscalingPollerBehavior =
  typeof WorkerConfigAutoscalingPollerBehaviorSchema.infer

export const WorkerConfigSchema = type({
  'workflowCacheSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'simplePollerBehavior?': WorkerConfigSimplePollerBehaviorSchema,
  'autoscalingPollerBehavior?': WorkerConfigAutoscalingPollerBehaviorSchema,
})

export type WorkerConfig = typeof WorkerConfigSchema.infer

export const FetchWorkerConfigResponseSchema = type({
  'workerConfig?': WorkerConfigSchema.describe('The worker configuration.'),
})

export type FetchWorkerConfigResponse = typeof FetchWorkerConfigResponseSchema.infer

export const ReleaseInfoSchema = type({
  'version?': 'string',
  'releaseTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'notes?': 'string',
}).describe('ReleaseInfo contains information about specific version of temporal.')

export type ReleaseInfo = typeof ReleaseInfoSchema.infer

export const VersionInfoSchema = type({
  'current?': ReleaseInfoSchema,
  'recommended?': ReleaseInfoSchema,
  'instructions?': 'string',
  'alerts?': type(AlertSchema).array(),
  'lastUpdateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe(
  'VersionInfo contains details about current and recommended release versions as well as alerts and upgrade instructions.',
)

export type VersionInfo = typeof VersionInfoSchema.infer

export const GetClusterInfoResponseSchema = type({
  'supportedClients?': type({ '[string]': 'string' }).describe(
    'Key is client name i.e "temporal-go", "temporal-java", or "temporal-cli".\n Value is ranges of supported versions of this client i.e ">1.1.1 <=1.4.0 || ^5.0.0".',
  ),
  'serverVersion?': 'string',
  'clusterId?': 'string',
  'versionInfo?': VersionInfoSchema,
  'clusterName?': 'string',
  'historyShardCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'persistenceStore?': 'string',
  'visibilityStore?': 'string',
  'initialFailoverVersion?': 'string',
  'failoverVersionIncrement?': 'string',
}).describe('GetClusterInfoResponse contains information about Temporal cluster.')

export type GetClusterInfoResponse = typeof GetClusterInfoResponseSchema.infer

export const GetCurrentDeploymentResponseSchema = type({
  'currentDeploymentInfo?': DeploymentInfoSchema,
}).describe('[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later')

export type GetCurrentDeploymentResponse = typeof GetCurrentDeploymentResponseSchema.infer

export const GetDeploymentReachabilityResponseSchema = type({
  'deploymentInfo?': DeploymentInfoSchema,
  'reachability?':
    "'DEPLOYMENT_REACHABILITY_UNSPECIFIED' | 'DEPLOYMENT_REACHABILITY_REACHABLE' | 'DEPLOYMENT_REACHABILITY_CLOSED_WORKFLOWS_ONLY' | 'DEPLOYMENT_REACHABILITY_UNREACHABLE'",
  'lastUpdateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Reachability level might come from server cache. This timestamp specifies when the value\n was actually calculated.',
  ),
}).describe('[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later')

export type GetDeploymentReachabilityResponse = typeof GetDeploymentReachabilityResponseSchema.infer

export const GetNexusEndpointResponseSchema = type({ 'endpoint?': EndpointSchema })

export type GetNexusEndpointResponse = typeof GetNexusEndpointResponseSchema.infer

export const GetSystemInfoResponseCapabilitiesSchema = type({
  'signalAndQueryHeader?': type('boolean').describe(
    'True if signal and query headers are supported.',
  ),
  'internalErrorDifferentiation?': type('boolean').describe(
    'True if internal errors are differentiated from other types of errors for purposes of\n retrying non-internal errors.\n\n When unset/false, clients retry all failures. When true, clients should only retry\n non-internal errors.',
  ),
  'activityFailureIncludeHeartbeat?': type('boolean').describe(
    'True if RespondActivityTaskFailed API supports including heartbeat details',
  ),
  'supportsSchedules?': type('boolean').describe('Supports scheduled workflow features.'),
  'encodedFailureAttributes?': type('boolean').describe(
    'True if server uses protos that include temporal.api.failure.v1.Failure.encoded_attributes',
  ),
  'buildIdBasedVersioning?': type('boolean').describe(
    "True if server supports dispatching Workflow and Activity tasks based on a worker's build_id\n (see:\n https://github.com/temporalio/proposals/blob/a123af3b559f43db16ea6dd31870bfb754c4dc5e/versioning/worker-versions.md)",
  ),
  'upsertMemo?': type('boolean').describe('True if server supports upserting workflow memo'),
  'eagerWorkflowStart?': type('boolean').describe(
    'True if server supports eager workflow task dispatching for the StartWorkflowExecution API',
  ),
  'sdkMetadata?': type('boolean').describe(
    'True if the server knows about the sdk metadata field on WFT completions and will record\n it in history',
  ),
  'countGroupByExecutionStatus?': type('boolean').describe(
    'True if the server supports count group by execution status',
  ),
  'nexus?': type('boolean').describe(
    'True if the server supports Nexus operations.\n This flag is dependent both on server version and for Nexus to be enabled via server configuration.',
  ),
  'serverScaledDeployments?': type('boolean').describe(
    'True if the server supports server-scaled deployments.\n This flag is dependent both on server version and for server-scaled deployments\n to be enabled via server configuration.',
  ),
}).describe('System capability details.')

export type GetSystemInfoResponseCapabilities = typeof GetSystemInfoResponseCapabilitiesSchema.infer

export const GetSystemInfoResponseSchema = type({
  'serverVersion?': type('string').describe('Version of the server.'),
  'capabilities?': GetSystemInfoResponseCapabilitiesSchema.describe(
    'All capabilities the system supports.',
  ),
})

export type GetSystemInfoResponse = typeof GetSystemInfoResponseSchema.infer

export const GetWorkerBuildIdCompatibilityResponseSchema = type({
  'majorVersionSets?': type(CompatibleVersionSetSchema)
    .array()
    .describe(
      'Major version sets, in order from oldest to newest. The last element of the list will always\n be the current default major version. IE: New workflows will target the most recent version\n in that version set.\n\n There may be fewer sets returned than exist, if the request chose to limit this response.',
    ),
}).describe('[cleanup-wv-pre-release]')

export type GetWorkerBuildIdCompatibilityResponse =
  typeof GetWorkerBuildIdCompatibilityResponseSchema.infer

export const GetWorkerTaskReachabilityResponseSchema = type({
  'buildIdReachability?': type(BuildIdReachabilitySchema)
    .array()
    .describe(
      "Task reachability, broken down by build id and then task queue.\n When requesting a large number of task queues or all task queues associated with the given build ids in a\n namespace, all task queues will be listed in the response but some of them may not contain reachability\n information due to a server enforced limit. When reaching the limit, task queues that reachability information\n could not be retrieved for will be marked with a single TASK_REACHABILITY_UNSPECIFIED entry. The caller may issue\n another call to get the reachability for those task queues.\n\n Open source users can adjust this limit by setting the server's dynamic config value for\n `limit.reachabilityTaskQueueScan` with the caveat that this call can strain the visibility store.",
    ),
}).describe('[cleanup-wv-pre-release]\n Deprecated. Use `DescribeTaskQueue`.')

export type GetWorkerTaskReachabilityResponse = typeof GetWorkerTaskReachabilityResponseSchema.infer

export const TimestampedBuildIdAssignmentRuleSchema = type({
  'rule?': BuildIdAssignmentRuleSchema,
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type TimestampedBuildIdAssignmentRule = typeof TimestampedBuildIdAssignmentRuleSchema.infer

export const TimestampedCompatibleBuildIdRedirectRuleSchema = type({
  'rule?': CompatibleBuildIdRedirectRuleSchema,
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type TimestampedCompatibleBuildIdRedirectRule =
  typeof TimestampedCompatibleBuildIdRedirectRuleSchema.infer

export const GetWorkerVersioningRulesResponseSchema = type({
  'assignmentRules?': type(TimestampedBuildIdAssignmentRuleSchema).array(),
  'compatibleRedirectRules?': type(TimestampedCompatibleBuildIdRedirectRuleSchema).array(),
  'conflictToken?': type('string').describe(
    'This value can be passed back to UpdateWorkerVersioningRulesRequest to\n ensure that the rules were not modified between this List and the Update,\n which could lead to lost updates and other confusion.',
  ),
}).describe('[cleanup-wv-pre-release]')

export type GetWorkerVersioningRulesResponse = typeof GetWorkerVersioningRulesResponseSchema.infer

export const PrincipalSchema = type({
  'type?': type('string').describe(
    'Low-cardinality category of the principal (e.g., "jwt", "users").',
  ),
  'name?': type('string').describe(
    'Identifier within that category (e.g., sub JWT claim, email address).',
  ),
}).describe(
  'Principal is an authenticated caller identity computed by the server from trusted\n authentication context.',
)

export type Principal = typeof PrincipalSchema.infer

export const InheritedAutoUpgradeInfoSchema = type({
  'sourceDeploymentVersion?': WorkerDeploymentVersionSchema.describe(
    'The source deployment version of the parent/previous workflow.',
  ),
  'sourceDeploymentRevisionNumber?': type('string').describe(
    'The revision number of the source deployment version of the parent/previous workflow.',
  ),
  'continueAsNewInitialVersioningBehavior?': type(
    "'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_UNSPECIFIED' | 'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_AUTO_UPGRADE' | 'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_USE_RAMPING_VERSION'",
  ).describe(
    'Experimental.\n If this workflow is the result of a continue-as-new, this field is set to the initial_versioning_behavior\n specified in that command.\n Only used for the initial task of this run and the initial task of any retries of this run.\n Not passed to children or to future continue-as-new.\n\n Note: In the first release of Upgrade-on-CaN, when the only ContinueAsNewVersioningBehavior was AutoUpgrade,\n a non-empty InheritedAutoUpgradeInfo meant that the workflow should start as AutoUpgrade. So for compatibility\n with history events generated during that time, know that an UNSPECIFIED value here is equivalent to AutoUpgrade\n value if the InheritedAutoUpgradeInfo is non-empty.',
  ),
}).describe(
  'Used as part of WorkflowExecutionStartedEventAttributes to pass down the AutoUpgrade behavior and source deployment version\n to a workflow execution whose parent/previous workflow has an AutoUpgrade behavior.\n Also used for Upgrade-on-CaN behaviors AutoUpgrade and UseRampingVersion.',
)

export type InheritedAutoUpgradeInfo = typeof InheritedAutoUpgradeInfoSchema.infer

export const WorkflowExecutionStartedEventAttributesSchema = type({
  'workflowType?': WorkflowTypeSchema,
  'parentWorkflowNamespace?': type('string').describe(
    'If this workflow is a child, the namespace our parent lives in.\n SDKs and UI tools should use `parent_workflow_namespace` field but server must use `parent_workflow_namespace_id` only.',
  ),
  'parentWorkflowNamespaceId?': 'string',
  'parentWorkflowExecution?': WorkflowExecutionSchema.describe(
    'Contains information about parent workflow execution that initiated the child workflow these attributes belong to.\n If the workflow these attributes belong to is not a child workflow of any other execution, this field will not be populated.',
  ),
  'parentInitiatedEventId?': type('string').describe(
    'EventID of the child execution initiated event in parent workflow',
  ),
  'taskQueue?': TaskQueueSchema,
  'input?': PayloadsSchema.describe(
    'SDK will deserialize this and provide it as arguments to the workflow function',
  ),
  'workflowExecutionTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe('Total workflow execution timeout including retries and continue as new.'),
  'workflowRunTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe('Timeout of a single workflow run.'),
  'workflowTaskTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe('Timeout of a single workflow task.'),
  'continuedExecutionRunId?': type('string').describe(
    'Run id of the previous workflow which continued-as-new or retried or cron executed into this\n workflow.',
  ),
  'initiator?':
    "'CONTINUE_AS_NEW_INITIATOR_UNSPECIFIED' | 'CONTINUE_AS_NEW_INITIATOR_WORKFLOW' | 'CONTINUE_AS_NEW_INITIATOR_RETRY' | 'CONTINUE_AS_NEW_INITIATOR_CRON_SCHEDULE'",
  'continuedFailure?': FailureSchema,
  'lastCompletionResult?': PayloadsSchema,
  'originalExecutionRunId?': type('string').describe(
    'This is the run id when the WorkflowExecutionStarted event was written.\n A workflow reset changes the execution run_id, but preserves this field.',
  ),
  'identity?': type('string').describe('Identity of the client who requested this execution'),
  'firstExecutionRunId?': type('string').describe(
    'This is the very first runId along the chain of ContinueAsNew, Retry, Cron and Reset.\n Used to identify a chain.',
  ),
  'retryPolicy?': RetryPolicySchema,
  'attempt?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Starting at 1, the number of times we have tried to execute this workflow',
  ),
  'workflowExecutionExpirationTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The absolute time at which the workflow will be timed out.\n This is passed without change to the next run/retry of a workflow.',
  ),
  'cronSchedule?': type('string').describe(
    'If this workflow runs on a cron schedule, it will appear here',
  ),
  'firstWorkflowTaskBackoff?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'For a cron workflow, this contains the amount of time between when this iteration of\n the cron workflow was scheduled and when it should run next per its cron_schedule.',
    ),
  'memo?': MemoSchema,
  'searchAttributes?': SearchAttributesSchema,
  'prevAutoResetPoints?': ResetPointsSchema,
  'header?': HeaderSchema,
  'parentInitiatedEventVersion?': type('string').describe(
    'Version of the child execution initiated event in parent workflow\n It should be used together with parent_initiated_event_id to identify\n a child initiated event for global namespace',
  ),
  'workflowId?': type('string').describe('This field is new in 1.21.'),
  'sourceVersionStamp?': WorkerVersionStampSchema.describe(
    'If this workflow intends to use anything other than the current overall default version for\n the queue, then we include it here.\n Deprecated. [cleanup-experimental-wv]',
  ),
  'completionCallbacks?': type(CallbackSchema)
    .array()
    .describe('Completion callbacks attached when this workflow was started.'),
  'rootWorkflowExecution?': WorkflowExecutionSchema.describe(
    'Contains information about the root workflow execution.\n The root workflow execution is defined as follows:\n   1. A workflow without parent workflow is its own root workflow.\n   2. A workflow that has a parent workflow has the same root workflow as its parent workflow.\n When the workflow is its own root workflow, then root_workflow_execution is nil.\n Note: workflows continued as new or reseted may or may not have parents, check examples below.\n\n Examples:\n   Scenario 1: Workflow W1 starts child workflow W2, and W2 starts child workflow W3.\n     - The root workflow of all three workflows is W1.\n     - W1 has root_workflow_execution set to nil.\n     - W2 and W3 have root_workflow_execution set to W1.\n   Scenario 2: Workflow W1 starts child workflow W2, and W2 continued as new W3.\n     - The root workflow of all three workflows is W1.\n     - W1 has root_workflow_execution set to nil.\n     - W2 and W3 have root_workflow_execution set to W1.\n   Scenario 3: Workflow W1 continued as new W2.\n     - The root workflow of W1 is W1 and the root workflow of W2 is W2.\n     - W1 and W2 have root_workflow_execution set to nil.\n   Scenario 4: Workflow W1 starts child workflow W2, and W2 is reseted, creating W3\n     - The root workflow of all three workflows is W1.\n     - W1 has root_workflow_execution set to nil.\n     - W2 and W3 have root_workflow_execution set to W1.\n   Scenario 5: Workflow W1 is reseted, creating W2.\n     - The root workflow of W1 is W1 and the root workflow of W2 is W2.\n     - W1 and W2 have root_workflow_execution set to nil.',
  ),
  'inheritedBuildId?': type('string').describe(
    'When present, this execution is assigned to the build ID of its parent or previous execution.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
  ),
  'versioningOverride?': VersioningOverrideSchema.describe(
    "Versioning override applied to this workflow when it was started.\n Children, crons, retries, and continue-as-new will inherit source run's override if pinned\n and if the new workflow's Task Queue belongs to the override version.",
  ),
  'parentPinnedWorkerDeploymentVersion?': type('string').describe(
    'When present, it means this is a child workflow of a parent that is Pinned to this Worker\n Deployment Version. In this case, child workflow will start as Pinned to this Version instead\n of starting on the Current Version of its Task Queue.\n This is set only if the child workflow is starting on a Task Queue belonging to the same\n Worker Deployment Version.\n Deprecated. Use `parent_versioning_info`.',
  ),
  'priority?': PrioritySchema.describe('Priority metadata'),
  'inheritedPinnedVersion?': WorkerDeploymentVersionSchema.describe(
    "If present, the new workflow should start on this version with pinned base behavior.\n Child of pinned parent will inherit the parent's version if the Child's Task Queue belongs to that version.\n\n A new run initiated by workflow ContinueAsNew of pinned run, will inherit the previous run's version if the\n new run's Task Queue belongs to that version.\n\n A new run initiated by workflow Cron will never inherit.\n\n A new run initiated by workflow Retry will only inherit if the retried run is effectively pinned at the time\n of retry, and the retried run inherited a pinned version when it started (ie. it is a child of a pinned\n parent, or a CaN of a pinned run, and is running on a Task Queue in the inherited version).\n\n Pinned override is inherited if Task Queue of new run is compatible with the override version.\n Override is inherited separately and takes precedence over inherited base version.\n\n Note: This field is mutually exclusive with inherited_auto_upgrade_info.\n Additionaly, versioning_override, if present, overrides this field during routing decisions.",
  ),
  'inheritedAutoUpgradeInfo?': InheritedAutoUpgradeInfoSchema.describe(
    "If present, the new workflow begins with AutoUpgrade behavior. Before dispatching the\n first workflow task, this field is set to the deployment version on which the parent/\n previous run was operating. This inheritance only happens when the task queues belong to\n the same deployment version. The first workflow task will then be dispatched to either\n this inherited deployment version, or the current deployment version of the task queue's\n Deployment. After the first workflow task, the effective behavior depends on worker-sent\n values in subsequent workflow tasks.\n\n Inheritance rules:\n   - ContinueAsNew and child workflows: inherit AutoUpgrade behavior and deployment version\n   - Cron: never inherits\n   - Retry: inherits only if the retried run is effectively AutoUpgrade at the time of\n     retry, and inherited AutoUpgrade behavior when it started (i.e. it is a child of an\n     AutoUpgrade parent or ContinueAsNew of an AutoUpgrade run, running on the same\n     deployment as the parent/previous run)\n\n Additional notes:\n - This field is mutually exclusive with `inherited_pinned_version`.\n - `versioning_override`, if present, overrides this field during routing decisions.\n - SDK implementations do not interact with this field and is only used internally by\n   the server to ensure task routing correctness.",
  ),
  'eagerExecutionAccepted?': type('boolean').describe(
    'A boolean indicating whether the SDK has asked to eagerly execute the first workflow task for this workflow and\n eager execution was accepted by the server.\n Only populated by server with version >= 1.29.0.',
  ),
  'declinedTargetVersionUpgrade?': DeclinedTargetVersionUpgradeSchema.describe(
    'During a previous run of this workflow, the server may have notified the SDK\n that the Target Worker Deployment Version changed, but the SDK declined to\n upgrade (e.g., by continuing-as-new with PINNED behavior). This field records\n the target version that was declined.\n\n This is a wrapper message to distinguish "never declined" (nil wrapper) from\n "declined an unversioned target" (non-nil wrapper with nil deployment_version).\n\n Used internally by the server during continue-as-new and retry.\n Should not be read or interpreted by SDKs.',
  ),
  'timeSkippingConfig?': TimeSkippingConfigSchema.describe(
    'Initial time-skipping configuration for this workflow execution, recorded at start time.\n This may have been set explicitly via the start workflow request, or propagated from a\n parent/previous execution.\n\n The configuration may be updated after start via UpdateWorkflowExecutionOptions, which\n will be reflected in the WorkflowExecutionOptionsUpdatedEvent.',
  ),
  'initialSkippedDuration?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'The time skipped by the previous execution that started this workflow.\n It can happen in cases of child workflows and continue-as-new workflows.',
    ),
}).describe('Always the first event in workflow history')

export type WorkflowExecutionStartedEventAttributes =
  typeof WorkflowExecutionStartedEventAttributesSchema.infer

export const WorkflowExecutionCompletedEventAttributesSchema = type({
  'result?': PayloadsSchema.describe(
    'Serialized result of workflow completion (ie: The return value of the workflow function)',
  ),
  'workflowTaskCompletedEventId?': type('string').describe(
    'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
  ),
  'newExecutionRunId?': type('string').describe(
    'If another run is started by cron, this contains the new run id.',
  ),
})

export type WorkflowExecutionCompletedEventAttributes =
  typeof WorkflowExecutionCompletedEventAttributesSchema.infer

export const WorkflowExecutionFailedEventAttributesSchema = type({
  'failure?': FailureSchema.describe(
    'Serialized result of workflow failure (ex: An exception thrown, or error returned)',
  ),
  'retryState?':
    "'RETRY_STATE_UNSPECIFIED' | 'RETRY_STATE_IN_PROGRESS' | 'RETRY_STATE_NON_RETRYABLE_FAILURE' | 'RETRY_STATE_TIMEOUT' | 'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED' | 'RETRY_STATE_RETRY_POLICY_NOT_SET' | 'RETRY_STATE_INTERNAL_SERVER_ERROR' | 'RETRY_STATE_CANCEL_REQUESTED'",
  'workflowTaskCompletedEventId?': type('string').describe(
    'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
  ),
  'newExecutionRunId?': type('string').describe(
    'If another run is started by cron or retry, this contains the new run id.',
  ),
})

export type WorkflowExecutionFailedEventAttributes =
  typeof WorkflowExecutionFailedEventAttributesSchema.infer

export const WorkflowExecutionTimedOutEventAttributesSchema = type({
  'retryState?':
    "'RETRY_STATE_UNSPECIFIED' | 'RETRY_STATE_IN_PROGRESS' | 'RETRY_STATE_NON_RETRYABLE_FAILURE' | 'RETRY_STATE_TIMEOUT' | 'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED' | 'RETRY_STATE_RETRY_POLICY_NOT_SET' | 'RETRY_STATE_INTERNAL_SERVER_ERROR' | 'RETRY_STATE_CANCEL_REQUESTED'",
  'newExecutionRunId?': type('string').describe(
    'If another run is started by cron or retry, this contains the new run id.',
  ),
})

export type WorkflowExecutionTimedOutEventAttributes =
  typeof WorkflowExecutionTimedOutEventAttributesSchema.infer

export const WorkflowTaskScheduledEventAttributesSchema = type({
  'taskQueue?': TaskQueueSchema.describe(
    'The task queue this workflow task was enqueued in, which could be a normal or sticky queue',
  ),
  'startToCloseTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'How long the worker has to process this task once receiving it before it times out\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    ),
  'attempt?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Starting at 1, how many attempts there have been to complete this task',
  ),
})

export type WorkflowTaskScheduledEventAttributes =
  typeof WorkflowTaskScheduledEventAttributesSchema.infer

export const WorkflowTaskStartedEventAttributesSchema = type({
  'scheduledEventId?': type('string').describe(
    'The id of the `WORKFLOW_TASK_SCHEDULED` event this task corresponds to',
  ),
  'identity?': type('string').describe('Identity of the worker who picked up this task'),
  'requestId?': type('string').describe(
    "This field is populated from the RecordWorkflowTaskStartedRequest. Matching service would\n set the request_id on the RecordWorkflowTaskStartedRequest to a new UUID. This is useful\n in case a RecordWorkflowTaskStarted call succeed but matching doesn't get that response,\n so matching could retry and history service would return success if the request_id matches.\n In that case, matching will continue to deliver the task to worker. Without this field, history\n service would return AlreadyStarted error, and matching would drop the task.",
  ),
  'suggestContinueAsNew?': type('boolean').describe(
    'True if this workflow should continue-as-new soon. See `suggest_continue_as_new_reasons` for why.',
  ),
  'suggestContinueAsNewReasons?': type(
    "'SUGGEST_CONTINUE_AS_NEW_REASON_UNSPECIFIED' | 'SUGGEST_CONTINUE_AS_NEW_REASON_HISTORY_SIZE_TOO_LARGE' | 'SUGGEST_CONTINUE_AS_NEW_REASON_TOO_MANY_HISTORY_EVENTS' | 'SUGGEST_CONTINUE_AS_NEW_REASON_TOO_MANY_UPDATES'",
  )
    .array()
    .describe(
      'The reason(s) that suggest_continue_as_new is true, if it is.\n Unset if suggest_continue_as_new is false.',
    ),
  'targetWorkerDeploymentVersionChanged?': type('boolean').describe(
    "True if Workflow's Target Worker Deployment Version is different from its Pinned Version and\n the workflow is Pinned.\n Experimental.",
  ),
  'historySizeBytes?': type('string').describe(
    "Total history size in bytes, which the workflow might use to decide when to\n continue-as-new regardless of the suggestion. Note that history event count is\n just the event id of this event, so we don't include it explicitly here.",
  ),
  'workerVersion?': WorkerVersionStampSchema.describe(
    'Version info of the worker to whom this task was dispatched.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
  ),
  'buildIdRedirectCounter?': type('string').describe(
    'Used by server internally to properly reapply build ID redirects to an execution\n when rebuilding it from events.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
  ),
})

export type WorkflowTaskStartedEventAttributes =
  typeof WorkflowTaskStartedEventAttributesSchema.infer

export const WorkflowTaskCompletedMetadataSchema = type({
  'coreUsedFlags?': type('number.integer >= 0 & number.integer <= 4294967295')
    .array()
    .describe(
      "Internal flags used by the core SDK. SDKs using flags must comply with the following behavior:\n\n During replay:\n * If a flag is not recognized (value is too high or not defined), it must fail the workflow\n   task.\n * If a flag is recognized, it is stored in a set of used flags for the run. Code checks for\n   that flag during and after this WFT are allowed to assume that the flag is present.\n * If a code check for a flag does not find the flag in the set of used flags, it must take\n   the branch corresponding to the absence of that flag.\n\n During non-replay execution of new WFTs:\n * The SDK is free to use all flags it knows about. It must record any newly-used (IE: not\n   previously recorded) flags when completing the WFT.\n\n SDKs which are too old to even know about this field at all are considered to produce\n undefined behavior if they replay workflows which used this mechanism.\n\n (-- api-linter: core::0141::forbidden-types=disabled\n     aip.dev/not-precedent: These really shouldn't have negative values. --)",
    ),
  'langUsedFlags?': type('number.integer >= 0 & number.integer <= 4294967295')
    .array()
    .describe(
      "Flags used by the SDK lang. No attempt is made to distinguish between different SDK languages\n here as processing a workflow with a different language than the one which authored it is\n already undefined behavior. See `core_used_patches` for more.\n\n (-- api-linter: core::0141::forbidden-types=disabled\n     aip.dev/not-precedent: These really shouldn't have negative values. --)",
    ),
  'sdkName?': type('string').describe(
    'Name of the SDK that processed the task. This is usually something like "temporal-go" and is\n usually the same as client-name gRPC header. This should only be set if its value changed\n since the last time recorded on the workflow (or be set on the first task).\n\n (-- api-linter: core::0122::name-suffix=disabled\n     aip.dev/not-precedent: We\'re ok with a name suffix here. --)',
  ),
  'sdkVersion?': type('string').describe(
    'Version of the SDK that processed the task. This is usually something like "1.20.0" and is\n usually the same as client-version gRPC header. This should only be set if its value changed\n since the last time recorded on the workflow (or be set on the first task).',
  ),
})

export type WorkflowTaskCompletedMetadata = typeof WorkflowTaskCompletedMetadataSchema.infer

export const MeteringMetadataSchema = type({
  'nonfirstLocalActivityExecutionAttempts?': type(
    'number.integer >= 0 & number.integer <= 4294967295',
  ).describe(
    'Count of local activities which have begun an execution attempt during this workflow task,\n and whose first attempt occurred in some previous task. This is used for metering\n purposes, and does not affect workflow state.\n\n (-- api-linter: core::0141::forbidden-types=disabled\n     aip.dev/not-precedent: Negative values make no sense to represent. --)',
  ),
}).describe('Metadata relevant for metering purposes')

export type MeteringMetadata = typeof MeteringMetadataSchema.infer

export const WorkflowTaskCompletedEventAttributesSchema = type({
  'scheduledEventId?': type('string').describe(
    'The id of the `WORKFLOW_TASK_SCHEDULED` event this task corresponds to',
  ),
  'startedEventId?': type('string').describe(
    'The id of the `WORKFLOW_TASK_STARTED` event this task corresponds to',
  ),
  'identity?': type('string').describe('Identity of the worker who completed this task'),
  'binaryChecksum?': type('string').describe(
    'Binary ID of the worker who completed this task\n Deprecated. Replaced with `deployment_version`.',
  ),
  'workerVersion?': WorkerVersionStampSchema.describe(
    'Version info of the worker who processed this workflow task. If present, the `build_id` field\n within is also used as `binary_checksum`, which may be omitted in that case (it may also be\n populated to preserve compatibility).\n Deprecated. Use `deployment_version` and `versioning_behavior` instead.',
  ),
  'sdkMetadata?': WorkflowTaskCompletedMetadataSchema.describe(
    'Data the SDK wishes to record for itself, but server need not interpret, and does not\n directly impact workflow state.',
  ),
  'meteringMetadata?': MeteringMetadataSchema.describe(
    'Local usage data sent during workflow task completion and recorded here for posterity',
  ),
  'deployment?': DeploymentSchema.describe(
    "The deployment that completed this task. May or may not be set for unversioned workers,\n depending on whether a value is sent by the SDK. This value updates workflow execution's\n `versioning_info.deployment`.\n Deprecated. Replaced with `deployment_version`.",
  ),
  'versioningBehavior?': type(
    "'VERSIONING_BEHAVIOR_UNSPECIFIED' | 'VERSIONING_BEHAVIOR_PINNED' | 'VERSIONING_BEHAVIOR_AUTO_UPGRADE'",
  ).describe(
    "Versioning behavior sent by the worker that completed this task for this particular workflow\n execution. UNSPECIFIED means the task was completed by an unversioned worker. This value\n updates workflow execution's `versioning_info.behavior`.",
  ),
  'workerDeploymentVersion?': type('string').describe(
    "The Worker Deployment Version that completed this task. Must be set if `versioning_behavior`\n is set. This value updates workflow execution's `versioning_info.version`.\n Deprecated. Replaced with `deployment_version`.",
  ),
  'workerDeploymentName?': type('string').describe(
    "The name of Worker Deployment that completed this task. Must be set if `versioning_behavior`\n is set. This value updates workflow execution's `worker_deployment_name`.",
  ),
  'deploymentVersion?': WorkerDeploymentVersionSchema.describe(
    "The Worker Deployment Version that completed this task. Must be set if `versioning_behavior`\n is set. This value updates workflow execution's `versioning_info.deployment_version`.",
  ),
})

export type WorkflowTaskCompletedEventAttributes =
  typeof WorkflowTaskCompletedEventAttributesSchema.infer

export const WorkflowTaskTimedOutEventAttributesSchema = type({
  'scheduledEventId?': type('string').describe(
    'The id of the `WORKFLOW_TASK_SCHEDULED` event this task corresponds to',
  ),
  'startedEventId?': type('string').describe(
    'The id of the `WORKFLOW_TASK_STARTED` event this task corresponds to',
  ),
  'timeoutType?':
    "'TIMEOUT_TYPE_UNSPECIFIED' | 'TIMEOUT_TYPE_START_TO_CLOSE' | 'TIMEOUT_TYPE_SCHEDULE_TO_START' | 'TIMEOUT_TYPE_SCHEDULE_TO_CLOSE' | 'TIMEOUT_TYPE_HEARTBEAT'",
})

export type WorkflowTaskTimedOutEventAttributes =
  typeof WorkflowTaskTimedOutEventAttributesSchema.infer

export const WorkflowTaskFailedEventAttributesSchema = type({
  'scheduledEventId?': type('string').describe(
    'The id of the `WORKFLOW_TASK_SCHEDULED` event this task corresponds to',
  ),
  'startedEventId?': type('string').describe(
    'The id of the `WORKFLOW_TASK_STARTED` event this task corresponds to',
  ),
  'cause?': type.enumerated(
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
  ),
  'failure?': FailureSchema.describe('The failure details'),
  'identity?': type('string').describe(
    "If a worker explicitly failed this task, this field contains the worker's identity.\n When the server generates the failure internally this field is set as 'history-service'.",
  ),
  'baseRunId?': type('string').describe('The original run id of the workflow. For reset workflow.'),
  'newRunId?': type('string').describe('If the workflow is being reset, the new run id.'),
  'forkEventVersion?': type('string').describe(
    'Version of the event where the history branch was forked. Used by multi-cluster replication\n during resets to identify the correct history branch.',
  ),
  'binaryChecksum?': type('string').describe(
    'Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]\n If a worker explicitly failed this task, its binary id',
  ),
  'workerVersion?': WorkerVersionStampSchema.describe(
    'Version info of the worker who processed this workflow task. If present, the `build_id` field\n within is also used as `binary_checksum`, which may be omitted in that case (it may also be\n populated to preserve compatibility).\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
  ),
})

export type WorkflowTaskFailedEventAttributes = typeof WorkflowTaskFailedEventAttributesSchema.infer

export const TimerStartedEventAttributesSchema = type({
  'timerId?': type('string').describe('The worker/user assigned id for this timer'),
  'startToFireTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'How long until this timer fires\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    ),
  'workflowTaskCompletedEventId?': type('string').describe(
    'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
  ),
})

export type TimerStartedEventAttributes = typeof TimerStartedEventAttributesSchema.infer

export const TimerFiredEventAttributesSchema = type({
  'timerId?': type('string').describe(
    'Will match the `timer_id` from `TIMER_STARTED` event for this timer',
  ),
  'startedEventId?': type('string').describe('The id of the `TIMER_STARTED` event itself'),
})

export type TimerFiredEventAttributes = typeof TimerFiredEventAttributesSchema.infer

export const TimerCanceledEventAttributesSchema = type({
  'timerId?': type('string').describe(
    'Will match the `timer_id` from `TIMER_STARTED` event for this timer',
  ),
  'startedEventId?': type('string').describe('The id of the `TIMER_STARTED` event itself'),
  'workflowTaskCompletedEventId?': type('string').describe(
    'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
  ),
  'identity?': type('string').describe('The id of the worker who requested this cancel'),
})

export type TimerCanceledEventAttributes = typeof TimerCanceledEventAttributesSchema.infer

export const MarkerRecordedEventAttributesSchema = type({
  'markerName?': type('string').describe(
    'Workers use this to identify the "types" of various markers. Ex: Local activity, side effect.',
  ),
  'details?': type({ '[string]': PayloadsSchema }).describe(
    'Serialized information recorded in the marker',
  ),
  'workflowTaskCompletedEventId?': type('string').describe(
    'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
  ),
  'header?': HeaderSchema,
  'failure?': FailureSchema.describe(
    'Some uses of markers, like a local activity, could "fail". If they did that is recorded here.',
  ),
})

export type MarkerRecordedEventAttributes = typeof MarkerRecordedEventAttributesSchema.infer

export const WorkflowExecutionSignaledEventAttributesSchema = type({
  'signalName?': type('string').describe('The name/type of the signal to fire'),
  'input?': PayloadsSchema.describe(
    'Will be deserialized and provided as argument(s) to the signal handler',
  ),
  'identity?': type('string').describe('id of the worker/client who sent this signal'),
  'header?': HeaderSchema.describe(
    'Headers that were passed by the sender of the signal and copied by temporal\n server into the workflow task.',
  ),
  'skipGenerateWorkflowTask?': type('boolean').describe(
    'Deprecated. This field is never respected and should always be set to false.',
  ),
  'externalWorkflowExecution?': WorkflowExecutionSchema.describe(
    'When signal origin is a workflow execution, this field is set.',
  ),
  'requestId?': type('string').describe(
    'The request ID of the Signal request, used by the server to attach this to\n the correct Event ID when generating link.',
  ),
})

export type WorkflowExecutionSignaledEventAttributes =
  typeof WorkflowExecutionSignaledEventAttributesSchema.infer

export const WorkflowExecutionTerminatedEventAttributesSchema = type({
  'reason?': type('string').describe('User/client provided reason for termination'),
  'details?': PayloadsSchema,
  'identity?': type('string').describe('id of the client who requested termination'),
})

export type WorkflowExecutionTerminatedEventAttributes =
  typeof WorkflowExecutionTerminatedEventAttributesSchema.infer

export const WorkflowExecutionCancelRequestedEventAttributesSchema = type({
  'cause?': type('string').describe('User provided reason for requesting cancellation'),
  'externalInitiatedEventId?': type('string').describe(
    'The ID of the `REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED` event in the external\n workflow history when the cancellation was requested by another workflow.',
  ),
  'externalWorkflowExecution?': WorkflowExecutionSchema,
  'identity?': type('string').describe('id of the worker or client who requested this cancel'),
})

export type WorkflowExecutionCancelRequestedEventAttributes =
  typeof WorkflowExecutionCancelRequestedEventAttributesSchema.infer

export const WorkflowExecutionCanceledEventAttributesSchema = type({
  'workflowTaskCompletedEventId?': type('string').describe(
    'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
  ),
  'details?': PayloadsSchema,
})

export type WorkflowExecutionCanceledEventAttributes =
  typeof WorkflowExecutionCanceledEventAttributesSchema.infer

export const RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema = type({
  'workflowTaskCompletedEventId?': type('string').describe(
    'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
  ),
  'namespace?': type('string').describe(
    'The namespace the workflow to be cancelled lives in.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
  ),
  'namespaceId?': 'string',
  'workflowExecution?': WorkflowExecutionSchema,
  'control?': type('string').describe('Deprecated.'),
  'childWorkflowOnly?': type('boolean').describe(
    'Workers are expected to set this to true if the workflow they are requesting to cancel is\n a child of the workflow which issued the request',
  ),
  'reason?': type('string').describe('Reason for requesting the cancellation'),
})

export type RequestCancelExternalWorkflowExecutionInitiatedEventAttributes =
  typeof RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema.infer

export const RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema = type({
  'cause?':
    "'CANCEL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_UNSPECIFIED' | 'CANCEL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_EXTERNAL_WORKFLOW_EXECUTION_NOT_FOUND' | 'CANCEL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_NAMESPACE_NOT_FOUND'",
  'workflowTaskCompletedEventId?': type('string').describe(
    'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
  ),
  'namespace?': type('string').describe(
    'Namespace of the workflow which failed to cancel.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
  ),
  'namespaceId?': 'string',
  'workflowExecution?': WorkflowExecutionSchema,
  'initiatedEventId?': type('string').describe(
    'id of the `REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED` event this failure\n corresponds to',
  ),
  'control?': type('string').describe('Deprecated.'),
})

export type RequestCancelExternalWorkflowExecutionFailedEventAttributes =
  typeof RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema.infer

export const WorkflowExecutionContinuedAsNewEventAttributesSchema = type({
  'newExecutionRunId?': type('string').describe(
    'The run ID of the new workflow started by this continue-as-new',
  ),
  'workflowType?': WorkflowTypeSchema,
  'taskQueue?': TaskQueueSchema,
  'input?': PayloadsSchema,
  'workflowRunTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe('Timeout of a single workflow run.'),
  'workflowTaskTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe('Timeout of a single workflow task.'),
  'workflowTaskCompletedEventId?': type('string').describe(
    'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
  ),
  'backoffStartInterval?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'How long the server will wait before scheduling the first workflow task for the new run.\n Used for cron, retry, and other continue-as-new cases that server may enforce some minimal\n delay between new runs for system protection purpose.',
    ),
  'initiator?':
    "'CONTINUE_AS_NEW_INITIATOR_UNSPECIFIED' | 'CONTINUE_AS_NEW_INITIATOR_WORKFLOW' | 'CONTINUE_AS_NEW_INITIATOR_RETRY' | 'CONTINUE_AS_NEW_INITIATOR_CRON_SCHEDULE'",
  'failure?': FailureSchema.describe(
    "Deprecated. If a workflow's retry policy would cause a new run to start when the current one\n has failed, this field would be populated with that failure. Now (when supported by server\n and sdk) the final event will be `WORKFLOW_EXECUTION_FAILED` with `new_execution_run_id` set.",
  ),
  'lastCompletionResult?': PayloadsSchema.describe(
    'The result from the most recent completed run of this workflow. The SDK surfaces this to the\n new run via APIs such as `GetLastCompletionResult`.',
  ),
  'header?': HeaderSchema,
  'memo?': MemoSchema,
  'searchAttributes?': SearchAttributesSchema,
  'inheritBuildId?': type('boolean').describe(
    'If this is set, the new execution inherits the Build ID of the current execution. Otherwise,\n the assignment rules will be used to independently assign a Build ID to the new execution.\n Deprecated. Only considered for versioning v0.2.',
  ),
  'initialVersioningBehavior?': type(
    "'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_UNSPECIFIED' | 'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_AUTO_UPGRADE' | 'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_USE_RAMPING_VERSION'",
  ).describe(
    'Experimental. Optionally decide the versioning behavior that the first task of the new run should use.\n For example, choose to AutoUpgrade on continue-as-new instead of inheriting the pinned version\n of the previous run.',
  ),
})

export type WorkflowExecutionContinuedAsNewEventAttributes =
  typeof WorkflowExecutionContinuedAsNewEventAttributesSchema.infer

export const StartChildWorkflowExecutionInitiatedEventAttributesSchema = type({
  'namespace?': type('string').describe(
    'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
  ),
  'namespaceId?': 'string',
  'workflowId?': 'string',
  'workflowType?': WorkflowTypeSchema,
  'taskQueue?': TaskQueueSchema,
  'input?': PayloadsSchema,
  'workflowExecutionTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe('Total workflow execution timeout including retries and continue as new.'),
  'workflowRunTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe('Timeout of a single workflow run.'),
  'workflowTaskTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe('Timeout of a single workflow task.'),
  'parentClosePolicy?': type(
    "'PARENT_CLOSE_POLICY_UNSPECIFIED' | 'PARENT_CLOSE_POLICY_TERMINATE' | 'PARENT_CLOSE_POLICY_ABANDON' | 'PARENT_CLOSE_POLICY_REQUEST_CANCEL'",
  ).describe('Default: PARENT_CLOSE_POLICY_TERMINATE.'),
  'control?': type('string').describe('Deprecated.'),
  'workflowTaskCompletedEventId?': type('string').describe(
    'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
  ),
  'workflowIdReusePolicy?': type(
    "'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED' | 'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE' | 'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY' | 'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE' | 'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING'",
  ).describe('Default: WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.'),
  'retryPolicy?': RetryPolicySchema,
  'cronSchedule?': type('string').describe(
    'If this child runs on a cron schedule, it will appear here',
  ),
  'header?': HeaderSchema,
  'memo?': MemoSchema,
  'searchAttributes?': SearchAttributesSchema,
  'inheritBuildId?': type('boolean').describe(
    "If this is set, the child workflow inherits the Build ID of the parent. Otherwise, the assignment\n rules of the child's Task Queue will be used to independently assign a Build ID to it.\n Deprecated. Only considered for versioning v0.2.",
  ),
  'priority?': PrioritySchema.describe('Priority metadata'),
  'timeSkippingConfig?': TimeSkippingConfigSchema.describe(
    'The propagated time-skipping configuration for the child workflow.',
  ),
  'initialSkippedDuration?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe('Propagate the duration skipped to the child workflow.'),
})

export type StartChildWorkflowExecutionInitiatedEventAttributes =
  typeof StartChildWorkflowExecutionInitiatedEventAttributesSchema.infer

export const StartChildWorkflowExecutionFailedEventAttributesSchema = type({
  'namespace?': type('string').describe(
    'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
  ),
  'namespaceId?': 'string',
  'workflowId?': 'string',
  'workflowType?': WorkflowTypeSchema,
  'cause?':
    "'START_CHILD_WORKFLOW_EXECUTION_FAILED_CAUSE_UNSPECIFIED' | 'START_CHILD_WORKFLOW_EXECUTION_FAILED_CAUSE_WORKFLOW_ALREADY_EXISTS' | 'START_CHILD_WORKFLOW_EXECUTION_FAILED_CAUSE_NAMESPACE_NOT_FOUND'",
  'control?': type('string').describe('Deprecated.'),
  'initiatedEventId?': type('string').describe(
    'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
  ),
  'workflowTaskCompletedEventId?': type('string').describe(
    'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
  ),
})

export type StartChildWorkflowExecutionFailedEventAttributes =
  typeof StartChildWorkflowExecutionFailedEventAttributesSchema.infer

export const SignalExternalWorkflowExecutionInitiatedEventAttributesSchema = type({
  'workflowTaskCompletedEventId?': type('string').describe(
    'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
  ),
  'namespace?': type('string').describe(
    'Namespace of the to-be-signalled workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
  ),
  'namespaceId?': 'string',
  'workflowExecution?': WorkflowExecutionSchema,
  'signalName?': type('string').describe(
    'name/type of the signal to fire in the external workflow',
  ),
  'input?': PayloadsSchema.describe('Serialized arguments to provide to the signal handler'),
  'control?': type('string').describe('Deprecated.'),
  'childWorkflowOnly?': type('boolean').describe(
    'Workers are expected to set this to true if the workflow they are requesting to cancel is\n a child of the workflow which issued the request',
  ),
  'header?': HeaderSchema,
})

export type SignalExternalWorkflowExecutionInitiatedEventAttributes =
  typeof SignalExternalWorkflowExecutionInitiatedEventAttributesSchema.infer

export const SignalExternalWorkflowExecutionFailedEventAttributesSchema = type({
  'cause?':
    "'SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_UNSPECIFIED' | 'SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_EXTERNAL_WORKFLOW_EXECUTION_NOT_FOUND' | 'SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_NAMESPACE_NOT_FOUND' | 'SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_SIGNAL_COUNT_LIMIT_EXCEEDED'",
  'workflowTaskCompletedEventId?': type('string').describe(
    'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
  ),
  'namespace?': type('string').describe(
    'Namespace of the workflow which failed the signal.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
  ),
  'namespaceId?': 'string',
  'workflowExecution?': WorkflowExecutionSchema,
  'initiatedEventId?': 'string',
  'control?': type('string').describe('Deprecated.'),
})

export type SignalExternalWorkflowExecutionFailedEventAttributes =
  typeof SignalExternalWorkflowExecutionFailedEventAttributesSchema.infer

export const UpsertWorkflowSearchAttributesEventAttributesSchema = type({
  'workflowTaskCompletedEventId?': type('string').describe(
    'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
  ),
  'searchAttributes?': SearchAttributesSchema,
})

export type UpsertWorkflowSearchAttributesEventAttributes =
  typeof UpsertWorkflowSearchAttributesEventAttributesSchema.infer

export const MetaSchema = type({
  'updateId?': type('string').describe('An ID with workflow-scoped uniqueness for this Update.'),
  'identity?': type('string').describe(
    'A string identifying the agent that requested this Update.',
  ),
}).describe('Metadata about a Workflow Update.')

export type Meta = typeof MetaSchema.infer

export const InputSchema = type({
  'header?': HeaderSchema.describe(
    'Headers that are passed with the Update from the requesting entity.\n These can include things like auth or tracing tokens.',
  ),
  'name?': type('string').describe(
    'The name of the Update handler to invoke on the target Workflow.',
  ),
  'args?': PayloadsSchema.describe('The arguments to pass to the named Update handler.'),
})

export type Input = typeof InputSchema.infer

export const RequestSchema = type({ 'meta?': MetaSchema, 'input?': InputSchema }).describe(
  'The client request that triggers a Workflow Update.',
)

export type Request = typeof RequestSchema.infer

export const WorkflowExecutionUpdateAcceptedEventAttributesSchema = type({
  'protocolInstanceId?': type('string').describe(
    'The instance ID of the update protocol that generated this event.',
  ),
  'acceptedRequestMessageId?': type('string').describe(
    'The message ID of the original request message that initiated this\n update. Needed so that the worker can recreate and deliver that same\n message as part of replay.',
  ),
  'acceptedRequestSequencingEventId?': type('string').describe(
    'The event ID used to sequence the original request message.',
  ),
  'acceptedRequest?': RequestSchema.describe(
    'The message payload of the original request message that initiated this\n update.',
  ),
})

export type WorkflowExecutionUpdateAcceptedEventAttributes =
  typeof WorkflowExecutionUpdateAcceptedEventAttributesSchema.infer

export const WorkflowExecutionUpdateRejectedEventAttributesSchema = type({
  'protocolInstanceId?': type('string').describe(
    'The instance ID of the update protocol that generated this event.',
  ),
  'rejectedRequestMessageId?': type('string').describe(
    'The message ID of the original request message that initiated this\n update. Needed so that the worker can recreate and deliver that same\n message as part of replay.',
  ),
  'rejectedRequestSequencingEventId?': type('string').describe(
    'The event ID used to sequence the original request message.',
  ),
  'rejectedRequest?': RequestSchema.describe(
    'The message payload of the original request message that initiated this\n update.',
  ),
  'failure?': FailureSchema.describe('The cause of rejection.'),
})

export type WorkflowExecutionUpdateRejectedEventAttributes =
  typeof WorkflowExecutionUpdateRejectedEventAttributesSchema.infer

export const OutcomeSchema = type({
  'success?': PayloadsSchema,
  'failure?': FailureSchema,
}).describe('The outcome of a Workflow Update: success or failure.')

export type Outcome = typeof OutcomeSchema.infer

export const WorkflowExecutionUpdateCompletedEventAttributesSchema = type({
  'meta?': MetaSchema.describe('The metadata about this update.'),
  'acceptedEventId?': type('string').describe(
    'The event ID indicating the acceptance of this update.',
  ),
  'outcome?': OutcomeSchema.describe('The outcome of executing the workflow update function.'),
})

export type WorkflowExecutionUpdateCompletedEventAttributes =
  typeof WorkflowExecutionUpdateCompletedEventAttributesSchema.infer

export const WorkflowPropertiesModifiedExternallyEventAttributesSchema = type({
  'newTaskQueue?': type('string').describe('Not used.'),
  'newWorkflowTaskTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe('Not used.'),
  'newWorkflowRunTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe('Not used.'),
  'newWorkflowExecutionTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe('Not used.'),
  'upsertedMemo?': MemoSchema.describe('Not used.'),
}).describe(
  'Not used anywhere. Use case is replaced by WorkflowExecutionOptionsUpdatedEventAttributes',
)

export type WorkflowPropertiesModifiedExternallyEventAttributes =
  typeof WorkflowPropertiesModifiedExternallyEventAttributesSchema.infer

export const WorkflowPropertiesModifiedEventAttributesSchema = type({
  'workflowTaskCompletedEventId?': type('string').describe(
    'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
  ),
  'upsertedMemo?': MemoSchema.describe(
    'If set, update the workflow memo with the provided values. The values will be merged with\n the existing memo. If the user wants to delete values, a default/empty Payload should be\n used as the value for the key being deleted.',
  ),
})

export type WorkflowPropertiesModifiedEventAttributes =
  typeof WorkflowPropertiesModifiedEventAttributesSchema.infer

export const WorkflowExecutionUpdateAdmittedEventAttributesSchema = type({
  'request?': RequestSchema.describe('The update request associated with this event.'),
  'origin?': type(
    "'UPDATE_ADMITTED_EVENT_ORIGIN_UNSPECIFIED' | 'UPDATE_ADMITTED_EVENT_ORIGIN_REAPPLY'",
  ).describe('An explanation of why this event was written to history.'),
})

export type WorkflowExecutionUpdateAdmittedEventAttributes =
  typeof WorkflowExecutionUpdateAdmittedEventAttributesSchema.infer

export const NexusOperationScheduledEventAttributesSchema = type({
  'endpoint?': type('string').describe('Endpoint name, must exist in the endpoint registry.'),
  'service?': type('string').describe('Service name.'),
  'operation?': type('string').describe('Operation name.'),
  'input?': PayloadSchema.describe(
    'Input for the operation. The server converts this into Nexus request content and the appropriate content headers\n internally when sending the StartOperation request. On the handler side, if it is also backed by Temporal, the\n content is transformed back to the original Payload stored in this event.',
  ),
  'scheduleToCloseTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Schedule-to-close timeout for this operation.\n Indicates how long the caller is willing to wait for operation completion.\n Calls are retried internally by the server.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)\n (-- api-linter: core::0142::time-field-names=disabled\n     aip.dev/not-precedent: "timeout" is an acceptable suffix for duration fields in this API. --)',
    ),
  'nexusHeader?': type({ '[string]': 'string' }).describe(
    'Header to attach to the Nexus request. Note these headers are not the same as Temporal headers on internal\n activities and child workflows, these are transmitted to Nexus operations that may be external and are not\n traditional payloads.',
  ),
  'workflowTaskCompletedEventId?': type('string').describe(
    'The `WORKFLOW_TASK_COMPLETED` event that the corresponding ScheduleNexusOperation command was reported with.',
  ),
  'requestId?': type('string').describe(
    'A unique ID generated by the history service upon creation of this event.\n The ID will be transmitted with all nexus StartOperation requests and is used as an idempotentency key.',
  ),
  'endpointId?': type('string').describe(
    'Endpoint ID as resolved in the endpoint registry at the time this event was generated.\n This is stored on the event and used internally by the server in case the endpoint is renamed from the time the\n event was originally scheduled.',
  ),
  'scheduleToStartTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Schedule-to-start timeout for this operation.\n See ScheduleNexusOperationCommandAttributes.schedule_to_start_timeout for details.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    ),
  'startToCloseTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Start-to-close timeout for this operation.\n See ScheduleNexusOperationCommandAttributes.start_to_close_timeout for details.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    ),
}).describe(
  'Event marking that an operation was scheduled by a workflow via the ScheduleNexusOperation command.',
)

export type NexusOperationScheduledEventAttributes =
  typeof NexusOperationScheduledEventAttributesSchema.infer

export const NexusOperationStartedEventAttributesSchema = type({
  'scheduledEventId?': type('string').describe(
    'The ID of the `NEXUS_OPERATION_SCHEDULED` event this task corresponds to.',
  ),
  'operationId?': type('string').describe(
    'The operation ID returned by the Nexus handler in the response to the StartOperation request.\n This ID is used when canceling the operation.\n\n Deprecated: Renamed to operation_token.',
  ),
  'requestId?': type('string').describe('The request ID allocated at schedule time.'),
  'operationToken?': type('string').describe(
    'The operation token returned by the Nexus handler in the response to the StartOperation request.\n This token is used when canceling the operation.',
  ),
}).describe(
  'Event marking an asynchronous operation was started by the responding Nexus handler.\n If the operation completes synchronously, this event is not generated.\n In rare situations, such as request timeouts, the service may fail to record the actual start time and will fabricate\n this event upon receiving the operation completion via callback.',
)

export type NexusOperationStartedEventAttributes =
  typeof NexusOperationStartedEventAttributesSchema.infer

export const NexusOperationCompletedEventAttributesSchema = type({
  'scheduledEventId?': type('string').describe(
    'The ID of the `NEXUS_OPERATION_SCHEDULED` event. Uniquely identifies this operation.',
  ),
  'result?': PayloadSchema.describe(
    'Serialized result of the Nexus operation. The response of the Nexus handler.\n Delivered either via a completion callback or as a response to a synchronous operation.',
  ),
  'requestId?': type('string').describe('The request ID allocated at schedule time.'),
}).describe('Nexus operation completed successfully.')

export type NexusOperationCompletedEventAttributes =
  typeof NexusOperationCompletedEventAttributesSchema.infer

export const NexusOperationFailedEventAttributesSchema = type({
  'scheduledEventId?': type('string').describe(
    'The ID of the `NEXUS_OPERATION_SCHEDULED` event. Uniquely identifies this operation.',
  ),
  'failure?': FailureSchema.describe(
    'Failure details. A NexusOperationFailureInfo wrapping an ApplicationFailureInfo.',
  ),
  'requestId?': type('string').describe('The request ID allocated at schedule time.'),
}).describe('Nexus operation failed.')

export type NexusOperationFailedEventAttributes =
  typeof NexusOperationFailedEventAttributesSchema.infer

export const NexusOperationCanceledEventAttributesSchema = type({
  'scheduledEventId?': type('string').describe(
    'The ID of the `NEXUS_OPERATION_SCHEDULED` event. Uniquely identifies this operation.',
  ),
  'failure?': FailureSchema.describe('Cancellation details.'),
  'requestId?': type('string').describe('The request ID allocated at schedule time.'),
}).describe(
  'Nexus operation completed as canceled. May or may not have been due to a cancellation request by the workflow.',
)

export type NexusOperationCanceledEventAttributes =
  typeof NexusOperationCanceledEventAttributesSchema.infer

export const NexusOperationTimedOutEventAttributesSchema = type({
  'scheduledEventId?': type('string').describe(
    'The ID of the `NEXUS_OPERATION_SCHEDULED` event. Uniquely identifies this operation.',
  ),
  'failure?': FailureSchema.describe(
    'Failure details. A NexusOperationFailureInfo wrapping a CanceledFailureInfo.',
  ),
  'requestId?': type('string').describe('The request ID allocated at schedule time.'),
}).describe('Nexus operation timed out.')

export type NexusOperationTimedOutEventAttributes =
  typeof NexusOperationTimedOutEventAttributesSchema.infer

export const NexusOperationCancelRequestedEventAttributesSchema = type({
  'scheduledEventId?': type('string').describe(
    'The id of the `NEXUS_OPERATION_SCHEDULED` event this cancel request corresponds to.',
  ),
  'workflowTaskCompletedEventId?': type('string').describe(
    'The `WORKFLOW_TASK_COMPLETED` event that the corresponding RequestCancelNexusOperation command was reported\n with.',
  ),
})

export type NexusOperationCancelRequestedEventAttributes =
  typeof NexusOperationCancelRequestedEventAttributesSchema.infer

export const WorkflowExecutionOptionsUpdatedEventAttributesSchema = type({
  'versioningOverride?': VersioningOverrideSchema.describe(
    'Versioning override upserted in this event.\n Ignored if nil or if unset_versioning_override is true.',
  ),
  'unsetVersioningOverride?': type('boolean').describe(
    'Versioning override removed in this event.',
  ),
  'attachedRequestId?': type('string').describe(
    'Request ID attached to the running workflow execution so that subsequent requests with same\n request ID will be deduped.',
  ),
  'attachedCompletionCallbacks?': type(CallbackSchema)
    .array()
    .describe('Completion callbacks attached to the running workflow execution.'),
  'identity?': type('string').describe(
    'Optional. The identity of the client who initiated the request that created this event.',
  ),
  'priority?': PrioritySchema.describe(
    'Priority override upserted in this event. Represents the full priority; not just partial fields.\n Ignored if nil.',
  ),
  'timeSkippingConfig?': TimeSkippingConfigSchema.describe(
    'If set, the time-skipping configuration was changed. Contains the full updated configuration.',
  ),
})

export type WorkflowExecutionOptionsUpdatedEventAttributes =
  typeof WorkflowExecutionOptionsUpdatedEventAttributesSchema.infer

export const NexusOperationCancelRequestCompletedEventAttributesSchema = type({
  'requestedEventId?': type('string').describe(
    'The ID of the `NEXUS_OPERATION_CANCEL_REQUESTED` event.',
  ),
  'workflowTaskCompletedEventId?': type('string').describe(
    'The `WORKFLOW_TASK_COMPLETED` event that the corresponding RequestCancelNexusOperation command was reported\n with.',
  ),
  'scheduledEventId?': type('string').describe(
    'The id of the `NEXUS_OPERATION_SCHEDULED` event this cancel request corresponds to.',
  ),
})

export type NexusOperationCancelRequestCompletedEventAttributes =
  typeof NexusOperationCancelRequestCompletedEventAttributesSchema.infer

export const NexusOperationCancelRequestFailedEventAttributesSchema = type({
  'requestedEventId?': type('string').describe(
    'The ID of the `NEXUS_OPERATION_CANCEL_REQUESTED` event.',
  ),
  'workflowTaskCompletedEventId?': type('string').describe(
    'The `WORKFLOW_TASK_COMPLETED` event that the corresponding RequestCancelNexusOperation command was reported\n with.',
  ),
  'failure?': FailureSchema.describe(
    'Failure details. A NexusOperationFailureInfo wrapping a CanceledFailureInfo.',
  ),
  'scheduledEventId?': type('string').describe(
    'The id of the `NEXUS_OPERATION_SCHEDULED` event this cancel request corresponds to.',
  ),
})

export type NexusOperationCancelRequestFailedEventAttributes =
  typeof NexusOperationCancelRequestFailedEventAttributesSchema.infer

export const WorkflowExecutionPausedEventAttributesSchema = type({
  'identity?': type('string').describe(
    'The identity of the client who paused the workflow execution.',
  ),
  'reason?': type('string').describe('The reason for pausing the workflow execution.'),
  'requestId?': type('string').describe(
    'The request ID of the request that paused the workflow execution.',
  ),
}).describe('Attributes for an event marking that a workflow execution was paused.')

export type WorkflowExecutionPausedEventAttributes =
  typeof WorkflowExecutionPausedEventAttributesSchema.infer

export const WorkflowExecutionUnpausedEventAttributesSchema = type({
  'identity?': type('string').describe(
    'The identity of the client who unpaused the workflow execution.',
  ),
  'reason?': type('string').describe('The reason for unpausing the workflow execution.'),
  'requestId?': type('string').describe(
    'The request ID of the request that unpaused the workflow execution.',
  ),
}).describe('Attributes for an event marking that a workflow execution was unpaused.')

export type WorkflowExecutionUnpausedEventAttributes =
  typeof WorkflowExecutionUnpausedEventAttributesSchema.infer

export const WorkflowExecutionTimeSkippingTransitionedEventAttributesSchema = type({
  'targetTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The virtual time after time skipping was applied.'),
  'disabledAfterBound?': type('boolean').describe(
    'when true, time skipping was disabled automatically due to a bound being reached.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "after" is used to indicate temporal ordering. --)',
  ),
  'wallClockTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The wall-clock time when the time-skipping state changed event was generated.'),
}).describe(
  'Attributes for an event indicating that time skipping state changed for a workflow execution,\n either time was advanced or time skipping was disabled automatically due to a bound being reached.\n The worker_may_ignore field in HistoryEvent should always be set true for this event.',
)

export type WorkflowExecutionTimeSkippingTransitionedEventAttributes =
  typeof WorkflowExecutionTimeSkippingTransitionedEventAttributesSchema.infer

export const HistoryEventSchema = type({
  'eventId?': type('string').describe('Monotonically increasing event number, starts at 1.'),
  'eventTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'eventType?': type.enumerated(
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
  ),
  'version?': type('string').describe(
    'Failover version of the event, used by the server for multi-cluster replication and history\n versioning. SDKs generally ignore this field.',
  ),
  'taskId?': type('string').describe(
    'Identifier used by the service to order replication and transfer tasks associated with this\n event. SDKs generally ignore this field.',
  ),
  'workerMayIgnore?': type('boolean').describe(
    "Set to true when the SDK may ignore the event as it does not impact workflow state or\n information in any way that the SDK need be concerned with. If an SDK encounters an event\n type which it does not understand, it must error unless this is true. If it is true, it's\n acceptable for the event type and/or attributes to be uninterpretable.",
  ),
  'userMetadata?': UserMetadataSchema.describe(
    "Metadata on the event. This is often carried over from commands and client calls. Most events\n won't have this information, and how this information is used is dependent upon the interface\n that reads it.\n\n Current well-known uses:\n  * workflow_execution_started_event_attributes - summary and details from start workflow.\n  * timer_started_event_attributes - summary represents an identifier for the timer for use by\n    user interfaces.",
  ),
  'links?': type(LinkSchema)
    .array()
    .describe("Links to related entities, such as the entity that started this event's workflow."),
  'principal?': PrincipalSchema.describe(
    'Server-computed authenticated caller identity associated with this event.',
  ),
  'workflowExecutionStartedEventAttributes?': WorkflowExecutionStartedEventAttributesSchema,
  'workflowExecutionCompletedEventAttributes?': WorkflowExecutionCompletedEventAttributesSchema,
  'workflowExecutionFailedEventAttributes?': WorkflowExecutionFailedEventAttributesSchema,
  'workflowExecutionTimedOutEventAttributes?': WorkflowExecutionTimedOutEventAttributesSchema,
  'workflowTaskScheduledEventAttributes?': WorkflowTaskScheduledEventAttributesSchema,
  'workflowTaskStartedEventAttributes?': WorkflowTaskStartedEventAttributesSchema,
  'workflowTaskCompletedEventAttributes?': WorkflowTaskCompletedEventAttributesSchema,
  'workflowTaskTimedOutEventAttributes?': WorkflowTaskTimedOutEventAttributesSchema,
  'workflowTaskFailedEventAttributes?': WorkflowTaskFailedEventAttributesSchema,
  'activityTaskScheduledEventAttributes?': ActivityTaskScheduledEventAttributesSchema,
  'activityTaskStartedEventAttributes?': ActivityTaskStartedEventAttributesSchema,
  'activityTaskCompletedEventAttributes?': ActivityTaskCompletedEventAttributesSchema,
  'activityTaskFailedEventAttributes?': ActivityTaskFailedEventAttributesSchema,
  'activityTaskTimedOutEventAttributes?': ActivityTaskTimedOutEventAttributesSchema,
  'timerStartedEventAttributes?': TimerStartedEventAttributesSchema,
  'timerFiredEventAttributes?': TimerFiredEventAttributesSchema,
  'activityTaskCancelRequestedEventAttributes?': ActivityTaskCancelRequestedEventAttributesSchema,
  'activityTaskCanceledEventAttributes?': ActivityTaskCanceledEventAttributesSchema,
  'timerCanceledEventAttributes?': TimerCanceledEventAttributesSchema,
  'markerRecordedEventAttributes?': MarkerRecordedEventAttributesSchema,
  'workflowExecutionSignaledEventAttributes?': WorkflowExecutionSignaledEventAttributesSchema,
  'workflowExecutionTerminatedEventAttributes?': WorkflowExecutionTerminatedEventAttributesSchema,
  'workflowExecutionCancelRequestedEventAttributes?':
    WorkflowExecutionCancelRequestedEventAttributesSchema,
  'workflowExecutionCanceledEventAttributes?': WorkflowExecutionCanceledEventAttributesSchema,
  'requestCancelExternalWorkflowExecutionInitiatedEventAttributes?':
    RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema,
  'requestCancelExternalWorkflowExecutionFailedEventAttributes?':
    RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema,
  'externalWorkflowExecutionCancelRequestedEventAttributes?':
    ExternalWorkflowExecutionCancelRequestedEventAttributesSchema,
  'workflowExecutionContinuedAsNewEventAttributes?':
    WorkflowExecutionContinuedAsNewEventAttributesSchema,
  'startChildWorkflowExecutionInitiatedEventAttributes?':
    StartChildWorkflowExecutionInitiatedEventAttributesSchema,
  'startChildWorkflowExecutionFailedEventAttributes?':
    StartChildWorkflowExecutionFailedEventAttributesSchema,
  'childWorkflowExecutionStartedEventAttributes?':
    ChildWorkflowExecutionStartedEventAttributesSchema,
  'childWorkflowExecutionCompletedEventAttributes?':
    ChildWorkflowExecutionCompletedEventAttributesSchema,
  'childWorkflowExecutionFailedEventAttributes?': ChildWorkflowExecutionFailedEventAttributesSchema,
  'childWorkflowExecutionCanceledEventAttributes?':
    ChildWorkflowExecutionCanceledEventAttributesSchema,
  'childWorkflowExecutionTimedOutEventAttributes?':
    ChildWorkflowExecutionTimedOutEventAttributesSchema,
  'childWorkflowExecutionTerminatedEventAttributes?':
    ChildWorkflowExecutionTerminatedEventAttributesSchema,
  'signalExternalWorkflowExecutionInitiatedEventAttributes?':
    SignalExternalWorkflowExecutionInitiatedEventAttributesSchema,
  'signalExternalWorkflowExecutionFailedEventAttributes?':
    SignalExternalWorkflowExecutionFailedEventAttributesSchema,
  'externalWorkflowExecutionSignaledEventAttributes?':
    ExternalWorkflowExecutionSignaledEventAttributesSchema,
  'upsertWorkflowSearchAttributesEventAttributes?':
    UpsertWorkflowSearchAttributesEventAttributesSchema,
  'workflowExecutionUpdateAcceptedEventAttributes?':
    WorkflowExecutionUpdateAcceptedEventAttributesSchema,
  'workflowExecutionUpdateRejectedEventAttributes?':
    WorkflowExecutionUpdateRejectedEventAttributesSchema,
  'workflowExecutionUpdateCompletedEventAttributes?':
    WorkflowExecutionUpdateCompletedEventAttributesSchema,
  'workflowPropertiesModifiedExternallyEventAttributes?':
    WorkflowPropertiesModifiedExternallyEventAttributesSchema,
  'activityPropertiesModifiedExternallyEventAttributes?':
    ActivityPropertiesModifiedExternallyEventAttributesSchema,
  'workflowPropertiesModifiedEventAttributes?': WorkflowPropertiesModifiedEventAttributesSchema,
  'workflowExecutionUpdateAdmittedEventAttributes?':
    WorkflowExecutionUpdateAdmittedEventAttributesSchema,
  'nexusOperationScheduledEventAttributes?': NexusOperationScheduledEventAttributesSchema,
  'nexusOperationStartedEventAttributes?': NexusOperationStartedEventAttributesSchema,
  'nexusOperationCompletedEventAttributes?': NexusOperationCompletedEventAttributesSchema,
  'nexusOperationFailedEventAttributes?': NexusOperationFailedEventAttributesSchema,
  'nexusOperationCanceledEventAttributes?': NexusOperationCanceledEventAttributesSchema,
  'nexusOperationTimedOutEventAttributes?': NexusOperationTimedOutEventAttributesSchema,
  'nexusOperationCancelRequestedEventAttributes?':
    NexusOperationCancelRequestedEventAttributesSchema,
  'workflowExecutionOptionsUpdatedEventAttributes?':
    WorkflowExecutionOptionsUpdatedEventAttributesSchema,
  'nexusOperationCancelRequestCompletedEventAttributes?':
    NexusOperationCancelRequestCompletedEventAttributesSchema,
  'nexusOperationCancelRequestFailedEventAttributes?':
    NexusOperationCancelRequestFailedEventAttributesSchema,
  'workflowExecutionPausedEventAttributes?': WorkflowExecutionPausedEventAttributesSchema,
  'workflowExecutionUnpausedEventAttributes?': WorkflowExecutionUnpausedEventAttributesSchema,
  'workflowExecutionTimeSkippingTransitionedEventAttributes?':
    WorkflowExecutionTimeSkippingTransitionedEventAttributesSchema,
}).describe(
  'History events are the method by which Temporal SDKs advance (or recreate) workflow state.\n See the `EventType` enum for more info about what each event is for.',
)

export type HistoryEvent = typeof HistoryEventSchema.infer

export const HistorySchema = type({ 'events?': type(HistoryEventSchema).array() })

export type History = typeof HistorySchema.infer

export const GetWorkflowExecutionHistoryResponseSchema = type({
  'history?': HistorySchema,
  'rawHistory?': type(DataBlobSchema)
    .array()
    .describe(
      'Raw history is an alternate representation of history that may be returned if configured on\n the frontend. This is not supported by all SDKs. Either this or `history` will be set.',
    ),
  'nextPageToken?': type('string').describe(
    'Will be set if there are more history events than were included in this response',
  ),
  'archived?': 'boolean',
})

export type GetWorkflowExecutionHistoryResponse =
  typeof GetWorkflowExecutionHistoryResponseSchema.infer

export const GetWorkflowExecutionHistoryReverseResponseSchema = type({
  'history?': HistorySchema,
  'nextPageToken?': type('string').describe(
    'Will be set if there are more history events than were included in this response',
  ),
})

export type GetWorkflowExecutionHistoryReverseResponse =
  typeof GetWorkflowExecutionHistoryReverseResponseSchema.infer

export const GoogleProtobufAnySchema = type({
  '@type?': type('string').describe('The type of the serialized message.'),
  '+': 'delete',
}).describe(
  'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message.',
)

export type GoogleProtobufAny = typeof GoogleProtobufAnySchema.infer

export const ListActivityExecutionsResponseSchema = type({
  'executions?': type(ActivityExecutionListInfoSchema).array(),
  'nextPageToken?': type('string').describe(
    'Token to use to fetch the next page. If empty, there is no next page.',
  ),
})

export type ListActivityExecutionsResponse = typeof ListActivityExecutionsResponseSchema.infer

export const ListArchivedWorkflowExecutionsResponseSchema = type({
  'executions?': type(WorkflowExecutionInfoSchema).array(),
  'nextPageToken?': 'string',
})

export type ListArchivedWorkflowExecutionsResponse =
  typeof ListArchivedWorkflowExecutionsResponseSchema.infer

export const ListBatchOperationsResponseSchema = type({
  'operationInfo?': type(BatchOperationInfoSchema)
    .array()
    .describe('BatchOperationInfo contains the basic info about batch operation'),
  'nextPageToken?': 'string',
})

export type ListBatchOperationsResponse = typeof ListBatchOperationsResponseSchema.infer

export const ListDeploymentsResponseSchema = type({
  'nextPageToken?': 'string',
  'deployments?': type(DeploymentListInfoSchema).array(),
}).describe('[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later')

export type ListDeploymentsResponse = typeof ListDeploymentsResponseSchema.infer

export const ListNamespacesResponseSchema = type({
  'namespaces?': type(DescribeNamespaceResponseSchema).array(),
  'nextPageToken?': 'string',
})

export type ListNamespacesResponse = typeof ListNamespacesResponseSchema.infer

export const ListNexusEndpointsResponseSchema = type({
  'nextPageToken?': type('string').describe('Token for getting the next page.'),
  'endpoints?': type(EndpointSchema).array(),
})

export type ListNexusEndpointsResponse = typeof ListNexusEndpointsResponseSchema.infer

export const NexusOperationExecutionListInfoSchema = type({
  'operationId?': type('string').describe(
    'A unique identifier of this operation within its namespace along with run ID (below).',
  ),
  'runId?': type('string').describe('The run ID of the standalone Nexus operation.'),
  'endpoint?': type('string').describe('Endpoint name.'),
  'service?': type('string').describe('Service name.'),
  'operation?': type('string').describe('Operation name.'),
  'scheduleTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the operation was originally scheduled via a StartNexusOperation request.'),
  'closeTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'If the operation is in a terminal status, this field represents the time the operation transitioned to that status.',
  ),
  'status?': type(
    "'NEXUS_OPERATION_EXECUTION_STATUS_UNSPECIFIED' | 'NEXUS_OPERATION_EXECUTION_STATUS_RUNNING' | 'NEXUS_OPERATION_EXECUTION_STATUS_COMPLETED' | 'NEXUS_OPERATION_EXECUTION_STATUS_FAILED' | 'NEXUS_OPERATION_EXECUTION_STATUS_CANCELED' | 'NEXUS_OPERATION_EXECUTION_STATUS_TERMINATED' | 'NEXUS_OPERATION_EXECUTION_STATUS_TIMED_OUT'",
  ).describe(
    'The status is updated once, when the operation is originally scheduled, and again when the operation reaches a terminal status.',
  ),
  'searchAttributes?': SearchAttributesSchema.describe('Search attributes from the start request.'),
  'stateTransitionCount?': type('string').describe('Updated on terminal status.'),
  'executionDuration?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'The difference between close time and scheduled time.\n This field is only populated if the operation is closed.',
    ),
}).describe(
  'Limited Nexus operation information returned in the list response.\n When adding fields here, ensure that it is also present in NexusOperationExecutionInfo (note that it may already be present in\n NexusOperationExecutionInfo but not at the top-level).',
)

export type NexusOperationExecutionListInfo = typeof NexusOperationExecutionListInfoSchema.infer

export const ListNexusOperationExecutionsResponseSchema = type({
  'operations?': type(NexusOperationExecutionListInfoSchema).array(),
  'nextPageToken?': type('string').describe(
    'Token to use to fetch the next page. If empty, there is no next page.',
  ),
})

export type ListNexusOperationExecutionsResponse =
  typeof ListNexusOperationExecutionsResponseSchema.infer

export const ListScheduleMatchingTimesResponseSchema = type({
  'startTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).array(),
})

export type ListScheduleMatchingTimesResponse = typeof ListScheduleMatchingTimesResponseSchema.infer

export const ScheduleListInfoSchema = type({
  'spec?': ScheduleSpecSchema.describe(
    'From spec:\n Some fields are dropped from this copy of spec: timezone_data',
  ),
  'workflowType?': WorkflowTypeSchema.describe(
    "From action:\n Action is a oneof field, but we need to encode this in JSON and oneof fields don't work\n well with JSON. If action is start_workflow, this is set:",
  ),
  'notes?': type('string').describe('From state:'),
  'paused?': 'boolean',
  'recentActions?': type(ScheduleActionResultSchema)
    .array()
    .describe('From info (maybe fewer entries):'),
  'futureActionTimes?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).array(),
}).describe(
  "ScheduleListInfo is an abbreviated set of values from Schedule and ScheduleInfo\n that's returned in ListSchedules.",
)

export type ScheduleListInfo = typeof ScheduleListInfoSchema.infer

export const ScheduleListEntrySchema = type({
  'scheduleId?': 'string',
  'memo?': MemoSchema,
  'searchAttributes?': SearchAttributesSchema,
  'info?': ScheduleListInfoSchema,
}).describe('ScheduleListEntry is returned by ListSchedules.')

export type ScheduleListEntry = typeof ScheduleListEntrySchema.infer

export const ListSchedulesResponseSchema = type({
  'schedules?': type(ScheduleListEntrySchema).array(),
  'nextPageToken?': 'string',
})

export type ListSchedulesResponse = typeof ListSchedulesResponseSchema.infer

export const ListSearchAttributesResponseSchema = type({
  'customAttributes?': type({
    '[string]':
      "'INDEXED_VALUE_TYPE_UNSPECIFIED' | 'INDEXED_VALUE_TYPE_TEXT' | 'INDEXED_VALUE_TYPE_KEYWORD' | 'INDEXED_VALUE_TYPE_INT' | 'INDEXED_VALUE_TYPE_DOUBLE' | 'INDEXED_VALUE_TYPE_BOOL' | 'INDEXED_VALUE_TYPE_DATETIME' | 'INDEXED_VALUE_TYPE_KEYWORD_LIST'",
  }).describe(
    'Mapping between custom (user-registered) search attribute name to its IndexedValueType.',
  ),
  'systemAttributes?': type({
    '[string]':
      "'INDEXED_VALUE_TYPE_UNSPECIFIED' | 'INDEXED_VALUE_TYPE_TEXT' | 'INDEXED_VALUE_TYPE_KEYWORD' | 'INDEXED_VALUE_TYPE_INT' | 'INDEXED_VALUE_TYPE_DOUBLE' | 'INDEXED_VALUE_TYPE_BOOL' | 'INDEXED_VALUE_TYPE_DATETIME' | 'INDEXED_VALUE_TYPE_KEYWORD_LIST'",
  }).describe('Mapping between system (predefined) search attribute name to its IndexedValueType.'),
  'storageSchema?': type({ '[string]': 'string' }).describe(
    'Mapping from the attribute name to the visibility storage native type.',
  ),
})

export type ListSearchAttributesResponse = typeof ListSearchAttributesResponseSchema.infer

export const ListWorkerDeploymentsResponseWorkerDeploymentSummarySchema = type({
  'name?': 'string',
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'routingConfig?': RoutingConfigSchema,
  'latestVersionSummary?': WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema.describe(
    'Summary of the version that was added most recently in the Worker Deployment.',
  ),
  'currentVersionSummary?': WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema.describe(
    'Summary of the current version of the Worker Deployment.',
  ),
  'rampingVersionSummary?': WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema.describe(
    'Summary of the ramping version of the Worker Deployment.',
  ),
}).describe('A subset of WorkerDeploymentInfo')

export type ListWorkerDeploymentsResponseWorkerDeploymentSummary =
  typeof ListWorkerDeploymentsResponseWorkerDeploymentSummarySchema.infer

export const ListWorkerDeploymentsResponseSchema = type({
  'nextPageToken?': 'string',
  'workerDeployments?': type(ListWorkerDeploymentsResponseWorkerDeploymentSummarySchema)
    .array()
    .describe('The list of worker deployments.'),
})

export type ListWorkerDeploymentsResponse = typeof ListWorkerDeploymentsResponseSchema.infer

export const WorkerListInfoSchema = type({
  'workerInstanceKey?': type('string').describe(
    'Worker identifier, should be unique for the namespace.\n It is distinct from worker identity, which is not necessarily namespace-unique.',
  ),
  'workerIdentity?': type('string').describe(
    'Worker identity, set by the client, may not be unique.\n Usually host_name+(user group name)+process_id, but can be overwritten by the user.',
  ),
  'taskQueue?': type('string').describe('Task queue this worker is polling for tasks.'),
  'deploymentVersion?': WorkerDeploymentVersionSchema,
  'sdkName?': 'string',
  'sdkVersion?': 'string',
  'status?': type(
    "'WORKER_STATUS_UNSPECIFIED' | 'WORKER_STATUS_RUNNING' | 'WORKER_STATUS_SHUTTING_DOWN' | 'WORKER_STATUS_SHUTDOWN'",
  ).describe('Worker status. Defined by SDK.'),
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Worker start time.\n It can be used to determine worker uptime. (current time - start time)',
  ),
  'hostName?': type('string').describe('Worker host identifier.'),
  'workerGroupingKey?': type('string').describe(
    'Worker grouping identifier. A key to group workers that share the same client+namespace+process.\n This will be used to build the worker command nexus task queue name:\n "temporal-sys/worker-commands/{worker_grouping_key}"',
  ),
  'processId?': type('string').describe(
    'Worker process identifier. This id only needs to be unique\n within one host (so using e.g. a unix pid would be appropriate).',
  ),
  'plugins?': type(PluginInfoSchema).array().describe('Plugins currently in use by this SDK.'),
  'drivers?': type(StorageDriverInfoSchema).array().describe('Storage drivers in use by this SDK.'),
}).describe(
  'Limited worker information returned in the list response.\n When adding fields here, ensure that it is also added to WorkerInfo (as it carries the full worker information).',
)

export type WorkerListInfo = typeof WorkerListInfoSchema.infer

export const ListWorkersResponseSchema = type({
  'workersInfo?': type(WorkerInfoSchema)
    .array()
    .describe(
      'Deprecated: Use workers instead. This field returns full WorkerInfo which\n includes expensive runtime metrics. We will stop populating this field in the future.',
    ),
  'workers?': type(WorkerListInfoSchema).array().describe('Limited worker information.'),
  'nextPageToken?': type('string').describe('Next page token'),
})

export type ListWorkersResponse = typeof ListWorkersResponseSchema.infer

export const ListWorkflowExecutionsResponseSchema = type({
  'executions?': type(WorkflowExecutionInfoSchema).array(),
  'nextPageToken?': 'string',
})

export type ListWorkflowExecutionsResponse = typeof ListWorkflowExecutionsResponseSchema.infer

export const ListWorkflowRulesResponseSchema = type({
  'rules?': type(WorkflowRuleSchema).array(),
  'nextPageToken?': 'string',
})

export type ListWorkflowRulesResponse = typeof ListWorkflowRulesResponseSchema.infer

export const MessageSchema = type({
  'id?': type('string').describe('An ID for this specific message.'),
  'protocolInstanceId?': type('string').describe(
    'Identifies the specific instance of a protocol to which this message\n belongs.',
  ),
  'eventId?': 'string',
  'commandIndex?': 'string',
  'body?': GoogleProtobufAnySchema.describe(
    'The opaque data carried by this message. The protocol type can be\n extracted from the package name of the message carried inside the Any.',
  ),
}).describe(
  '(-- api-linter: core::0146::any=disabled\n     aip.dev/not-precedent: We want runtime extensibility for the body field --)',
)

export type Message = typeof MessageSchema.infer

export const OnConflictOptionsSchema = type({
  'attachRequestId?': type('boolean').describe('Attaches the request ID to the running execution.'),
  'attachCompletionCallbacks?': type('boolean').describe(
    'Attaches the completion callbacks to the running execution.',
  ),
  'attachLinks?': type('boolean').describe('Attaches the links to the running execution.'),
}).describe(
  'When starting an execution with a conflict policy that uses an existing execution and there is already an existing\n running execution, OnConflictOptions defines actions to be taken on the existing running execution.',
)

export type OnConflictOptions = typeof OnConflictOptionsSchema.infer

export const PatchScheduleRequestSchema = type({
  'namespace?': type('string').describe('The namespace of the schedule to patch.'),
  'scheduleId?': type('string').describe('The id of the schedule to patch.'),
  'patch?': SchedulePatchSchema,
  'identity?': type('string').describe('The identity of the client who initiated this request.'),
  'requestId?': type('string').describe(
    'A unique identifier for this update request for idempotence. Typically UUIDv4.',
  ),
})

export type PatchScheduleRequest = typeof PatchScheduleRequestSchema.infer

export const PatchScheduleResponseSchema = type({})

export type PatchScheduleResponse = typeof PatchScheduleResponseSchema.infer

export const PauseActivityExecutionRequestSchema = type({
  'namespace?': type('string').describe('Namespace of the workflow which scheduled this activity.'),
  'workflowId?': type('string').describe(
    'If provided, pause a workflow activity (or activities) for the given workflow ID.\n If empty, targets a standalone activity.',
  ),
  'activityId?': type('string').describe('The ID of the activity to target.'),
  'runId?': type('string').describe('Run ID of the workflow or standalone activity.'),
  'identity?': type('string').describe('The identity of the client who initiated this request.'),
  'reason?': type('string').describe('Reason to pause the activity.'),
  'resourceId?': type('string').describe(
    'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
  ),
  'requestId?': type('string').describe('Used to de-dupe pause requests.'),
})

export type PauseActivityExecutionRequest = typeof PauseActivityExecutionRequestSchema.infer

export const PauseActivityExecutionResponseSchema = type({})

export type PauseActivityExecutionResponse = typeof PauseActivityExecutionResponseSchema.infer

export const PauseActivityRequestSchema = type({
  'namespace?': type('string').describe('Namespace of the workflow which scheduled this activity.'),
  'execution?': WorkflowExecutionSchema.describe(
    'Execution info of the workflow which scheduled this activity',
  ),
  'identity?': type('string').describe('The identity of the client who initiated this request.'),
  'id?': type('string').describe('Only the activity with this ID will be paused.'),
  'type?': type('string').describe(
    'Pause all running activities of this type.\n Note: Experimental - the behavior of pause by activity type might change in a future release.',
  ),
  'reason?': type('string').describe('Reason to pause the activity.'),
  'requestId?': type('string').describe('Used to de-dupe pause requests.'),
}).describe('Deprecated. Use `PauseActivityExecutionRequest`.')

export type PauseActivityRequest = typeof PauseActivityRequestSchema.infer

export const PauseActivityResponseSchema = type({}).describe(
  'Deprecated. Use `PauseActivityExecutionResponse`.',
)

export type PauseActivityResponse = typeof PauseActivityResponseSchema.infer

export const PauseWorkflowExecutionRequestSchema = type({
  'namespace?': type('string').describe('Namespace of the workflow to pause.'),
  'workflowId?': type('string').describe('ID of the workflow execution to be paused. Required.'),
  'runId?': type('string').describe(
    'Run ID of the workflow execution to be paused. Optional. If not provided, the current run of the workflow will be paused.',
  ),
  'identity?': type('string').describe('The identity of the client who initiated this request.'),
  'reason?': type('string').describe('Reason to pause the workflow execution.'),
  'requestId?': type('string').describe(
    'A unique identifier for this pause request for idempotence. Typically UUIDv4.',
  ),
}).describe('Request to pause a workflow execution.')

export type PauseWorkflowExecutionRequest = typeof PauseWorkflowExecutionRequestSchema.infer

export const PauseWorkflowExecutionResponseSchema = type({}).describe(
  'Response to a successful PauseWorkflowExecution request.',
)

export type PauseWorkflowExecutionResponse = typeof PauseWorkflowExecutionResponseSchema.infer

export const PayloadExternalPayloadDetailsSchema = type({
  'sizeBytes?': type('string').describe('Size in bytes of the externally stored payload'),
}).describe('Describes an externally stored object referenced by this payload.')

export type PayloadExternalPayloadDetails = typeof PayloadExternalPayloadDetailsSchema.infer

export const PollActivityExecutionResponseSchema = type({
  'runId?': type('string').describe(
    'The run ID of the activity, useful when run_id was not specified in the request.',
  ),
  'outcome?': ActivityExecutionOutcomeSchema,
})

export type PollActivityExecutionResponse = typeof PollActivityExecutionResponseSchema.infer

export const PollNexusOperationExecutionResponseSchema = type({
  'runId?': type('string').describe(
    'The run ID of the operation, useful when run_id was not specified in the request.',
  ),
  'waitStage?': type(
    "'NEXUS_OPERATION_WAIT_STAGE_UNSPECIFIED' | 'NEXUS_OPERATION_WAIT_STAGE_STARTED' | 'NEXUS_OPERATION_WAIT_STAGE_CLOSED'",
  ).describe(
    'The current stage of the operation. May be more advanced than the stage requested in the poll.',
  ),
  'operationToken?': type('string').describe(
    'Operation token. Only populated for asynchronous operations after a successful StartOperation call.',
  ),
  'result?': PayloadSchema.describe('The result if the operation completed successfully.'),
  'failure?': FailureSchema.describe('The failure if the operation completed unsuccessfully.'),
})

export type PollNexusOperationExecutionResponse =
  typeof PollNexusOperationExecutionResponseSchema.infer

export const WorkflowQuerySchema = type({
  'queryType?': type('string').describe(
    'The workflow-author-defined identifier of the query. Typically a function name.',
  ),
  'queryArgs?': PayloadsSchema.describe(
    'Serialized arguments that will be provided to the query handler.',
  ),
  'header?': HeaderSchema.describe(
    'Headers that were passed by the caller of the query and copied by temporal\n server into the workflow task.',
  ),
}).describe('See https://docs.temporal.io/docs/concepts/queries/')

export type WorkflowQuery = typeof WorkflowQuerySchema.infer

export const PollerScalingDecisionSchema = type({
  'pollRequestDeltaSuggestion?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'How many poll requests to suggest should be added or removed, if any. As of now, server only\n scales up or down by 1. However, SDKs should allow for other values (while staying within\n defined min/max).\n\n The SDK is free to ignore this suggestion, EX: making more polls would not make sense because\n all slots are already occupied.',
  ),
}).describe(
  'Attached to task responses to give hints to the SDK about how it may adjust its number of\n pollers.',
)

export type PollerScalingDecision = typeof PollerScalingDecisionSchema.infer

export const PollerGroupInfoSchema = type({
  'id?': 'string',
  'weight?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
})

export type PollerGroupInfo = typeof PollerGroupInfoSchema.infer

export const PollWorkflowTaskQueueResponseSchema = type({
  'taskToken?': type('string').describe('A unique identifier for this task'),
  'workflowExecution?': WorkflowExecutionSchema,
  'workflowType?': WorkflowTypeSchema,
  'previousStartedEventId?': type('string').describe(
    'The last workflow task started event which was processed by some worker for this execution.\n Will be zero if no task has ever started.',
  ),
  'startedEventId?': type('string').describe(
    'The id of the most recent workflow task started event, which will have been generated as a\n result of this poll request being served. Will be zero if the task\n does not contain any events which would advance history (no new WFT started).\n Currently this can happen for queries.',
  ),
  'attempt?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Starting at 1, the number of attempts to complete this task by any worker.',
  ),
  'backlogCountHint?': type('string').describe(
    'A hint that there are more tasks already present in this task queue\n partition. Can be used to prioritize draining a sticky queue.\n\n Specifically, the returned number is the number of tasks remaining in\n the in-memory buffer for this partition, which is currently capped at\n 1000. Because sticky queues only have one partition, this number is\n more useful when draining them. Normal queues, typically having more than one\n partition, will return a number representing only some portion of the\n overall backlog. Subsequent RPCs may not hit the same partition as\n this call.',
  ),
  'history?': HistorySchema.describe(
    'The history for this workflow, which will either be complete or partial. Partial histories\n are sent to workers who have signaled that they are using a sticky queue when completing\n a workflow task.',
  ),
  'nextPageToken?': type('string').describe(
    'Will be set if there are more history events than were included in this response. Such events\n should be fetched via `GetWorkflowExecutionHistory`.',
  ),
  'query?': WorkflowQuerySchema.describe(
    'Legacy queries appear in this field. The query must be responded to via\n `RespondQueryTaskCompleted`. If the workflow is already closed (queries are permitted on\n closed workflows) then the `history` field will be populated with the entire history. It\n may also be populated if this task originates on a non-sticky queue.',
  ),
  'workflowExecutionTaskQueue?': TaskQueueSchema.describe(
    'The task queue this task originated from, which will always be the original non-sticky name\n for the queue, even if this response came from polling a sticky queue.',
  ),
  'scheduledTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this task was scheduled by the server'),
  'startedTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When the current workflow task started event was generated, meaning the current attempt.',
  ),
  'queries?': type({ '[string]': WorkflowQuerySchema }).describe(
    'Queries that should be executed after applying the history in this task. Responses should be\n attached to `RespondWorkflowTaskCompletedRequest::query_results`',
  ),
  'messages?': type(MessageSchema)
    .array()
    .describe('Protocol messages piggybacking on a WFT as a transport'),
  'pollerScalingDecision?': PollerScalingDecisionSchema.describe(
    'Server-advised information the SDK may use to adjust its poller count.',
  ),
  'pollerGroupId?': type('string').describe(
    'This poller group ID identifies the owner of the workflow task awaiting for query response.\n Corresponding RespondQueryTaskCompleted should pass this value for proper routing.',
  ),
  'pollerGroupInfos?': type(PollerGroupInfoSchema)
    .array()
    .describe(
      'The weighted list of poller groups IDs that client should use for future polls to this task\n queue. Client is expected to:\n   1. Maintain minimum number of pollers no less than the number of groups.\n   2. Try to assign the next poll to a group without any pending polls,\n   3. If every group has some pending polls, assign the next poll to a group randomly\n     according to the weights.',
    ),
})

export type PollWorkflowTaskQueueResponse = typeof PollWorkflowTaskQueueResponseSchema.infer

export const QueryRejectedSchema = type({
  'status?':
    "'WORKFLOW_EXECUTION_STATUS_UNSPECIFIED' | 'WORKFLOW_EXECUTION_STATUS_RUNNING' | 'WORKFLOW_EXECUTION_STATUS_COMPLETED' | 'WORKFLOW_EXECUTION_STATUS_FAILED' | 'WORKFLOW_EXECUTION_STATUS_CANCELED' | 'WORKFLOW_EXECUTION_STATUS_TERMINATED' | 'WORKFLOW_EXECUTION_STATUS_CONTINUED_AS_NEW' | 'WORKFLOW_EXECUTION_STATUS_TIMED_OUT' | 'WORKFLOW_EXECUTION_STATUS_PAUSED'",
})

export type QueryRejected = typeof QueryRejectedSchema.infer

export const QueryWorkflowRequestSchema = type({
  'namespace?': 'string',
  'execution?': WorkflowExecutionSchema,
  'query?': WorkflowQuerySchema,
  'queryRejectCondition?': type(
    "'QUERY_REJECT_CONDITION_UNSPECIFIED' | 'QUERY_REJECT_CONDITION_NONE' | 'QUERY_REJECT_CONDITION_NOT_OPEN' | 'QUERY_REJECT_CONDITION_NOT_COMPLETED_CLEANLY'",
  ).describe(
    'QueryRejectCondition can used to reject the query if workflow state does not satisfy condition.\n Default: QUERY_REJECT_CONDITION_NONE.',
  ),
})

export type QueryWorkflowRequest = typeof QueryWorkflowRequestSchema.infer

export const QueryWorkflowResponseSchema = type({
  'queryResult?': PayloadsSchema,
  'queryRejected?': QueryRejectedSchema,
})

export type QueryWorkflowResponse = typeof QueryWorkflowResponseSchema.infer

export const RecordActivityTaskHeartbeatByIdRequestSchema = type({
  'namespace?': type('string').describe('Namespace of the workflow which scheduled this activity'),
  'workflowId?': type('string').describe(
    'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
  ),
  'runId?': type('string').describe(
    'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
  ),
  'activityId?': type('string').describe("Id of the activity we're heartbeating"),
  'details?': PayloadsSchema.describe(
    'Arbitrary data, of which the most recent call is kept, to store for this activity',
  ),
  'identity?': type('string').describe('The identity of the worker/client'),
  'resourceId?': type('string').describe(
    'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
  ),
})

export type RecordActivityTaskHeartbeatByIdRequest =
  typeof RecordActivityTaskHeartbeatByIdRequestSchema.infer

export const RecordActivityTaskHeartbeatByIdResponseSchema = type({
  'cancelRequested?': type('boolean').describe(
    'Will be set to true if the activity has been asked to cancel itself. The SDK should then\n notify the activity of cancellation if it is still running.',
  ),
  'activityPaused?': type('boolean').describe('Will be set to true if the activity is paused.'),
  'activityReset?': type('boolean').describe(
    'Will be set to true if the activity was reset.\n Applies only to the current run.',
  ),
})

export type RecordActivityTaskHeartbeatByIdResponse =
  typeof RecordActivityTaskHeartbeatByIdResponseSchema.infer

export const RecordActivityTaskHeartbeatRequestSchema = type({
  'taskToken?': type('string').describe(
    'The task token as received in `PollActivityTaskQueueResponse`',
  ),
  'details?': PayloadsSchema.describe(
    'Arbitrary data, of which the most recent call is kept, to store for this activity',
  ),
  'identity?': type('string').describe('The identity of the worker/client'),
  'namespace?': 'string',
  'resourceId?': type('string').describe(
    'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
  ),
})

export type RecordActivityTaskHeartbeatRequest =
  typeof RecordActivityTaskHeartbeatRequestSchema.infer

export const RecordActivityTaskHeartbeatResponseSchema = type({
  'cancelRequested?': type('boolean').describe(
    'Will be set to true if the activity has been asked to cancel itself. The SDK should then\n notify the activity of cancellation if it is still running.',
  ),
  'activityPaused?': type('boolean').describe('Will be set to true if the activity is paused.'),
  'activityReset?': type('boolean').describe(
    'Will be set to true if the activity was reset.\n Applies only to the current run.',
  ),
})

export type RecordActivityTaskHeartbeatResponse =
  typeof RecordActivityTaskHeartbeatResponseSchema.infer

export const RecordWorkerHeartbeatRequestSchema = type({
  'namespace?': type('string').describe('Namespace this worker belongs to.'),
  'identity?': type('string').describe('The identity of the client who initiated this request.'),
  'workerHeartbeat?': type(WorkerHeartbeatSchema).array(),
  'resourceId?': type('string').describe(
    'Resource ID for routing. Contains the worker grouping key.',
  ),
})

export type RecordWorkerHeartbeatRequest = typeof RecordWorkerHeartbeatRequestSchema.infer

export const RecordWorkerHeartbeatResponseSchema = type({})

export type RecordWorkerHeartbeatResponse = typeof RecordWorkerHeartbeatResponseSchema.infer

export const RegisterNamespaceRequestSchema = type({
  'namespace?': 'string',
  'description?': 'string',
  'ownerEmail?': 'string',
  'workflowExecutionRetentionPeriod?': type('string').and(
    /^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/,
  ),
  'clusters?': type(ClusterReplicationConfigSchema).array(),
  'activeClusterName?': 'string',
  'data?': type({ '[string]': 'string' }).describe('A key-value map for any customized purpose.'),
  'securityToken?': 'string',
  'isGlobalNamespace?': 'boolean',
  'historyArchivalState?': type(
    "'ARCHIVAL_STATE_UNSPECIFIED' | 'ARCHIVAL_STATE_DISABLED' | 'ARCHIVAL_STATE_ENABLED'",
  ).describe(
    'If unspecified (ARCHIVAL_STATE_UNSPECIFIED) then default server configuration is used.',
  ),
  'historyArchivalUri?': 'string',
  'visibilityArchivalState?': type(
    "'ARCHIVAL_STATE_UNSPECIFIED' | 'ARCHIVAL_STATE_DISABLED' | 'ARCHIVAL_STATE_ENABLED'",
  ).describe(
    'If unspecified (ARCHIVAL_STATE_UNSPECIFIED) then default server configuration is used.',
  ),
  'visibilityArchivalUri?': 'string',
})

export type RegisterNamespaceRequest = typeof RegisterNamespaceRequestSchema.infer

export const RegisterNamespaceResponseSchema = type({})

export type RegisterNamespaceResponse = typeof RegisterNamespaceResponseSchema.infer

export const RequestCancelActivityExecutionRequestSchema = type({
  'namespace?': 'string',
  'activityId?': 'string',
  'runId?': type('string').describe('Activity run ID, targets the latest run if run_id is empty.'),
  'identity?': type('string').describe('The identity of the worker/client.'),
  'requestId?': type('string').describe('Used to de-dupe cancellation requests.'),
  'reason?': type('string').describe(
    'Reason for requesting the cancellation, recorded and available via the PollActivityExecution API.\n Not propagated to a worker if an activity attempt is currently running.',
  ),
})

export type RequestCancelActivityExecutionRequest =
  typeof RequestCancelActivityExecutionRequestSchema.infer

export const RequestCancelActivityExecutionResponseSchema = type({})

export type RequestCancelActivityExecutionResponse =
  typeof RequestCancelActivityExecutionResponseSchema.infer

export const RequestCancelNexusOperationExecutionRequestSchema = type({
  'namespace?': 'string',
  'operationId?': 'string',
  'runId?': type('string').describe('Operation run ID, targets the latest run if empty.'),
  'identity?': type('string').describe('The identity of the client who initiated this request.'),
  'requestId?': type('string').describe('Used to de-dupe cancellation requests.'),
  'reason?': type('string').describe(
    'Reason for requesting the cancellation, recorded and available via the DescribeNexusOperationExecution API.',
  ),
})

export type RequestCancelNexusOperationExecutionRequest =
  typeof RequestCancelNexusOperationExecutionRequestSchema.infer

export const RequestCancelNexusOperationExecutionResponseSchema = type({})

export type RequestCancelNexusOperationExecutionResponse =
  typeof RequestCancelNexusOperationExecutionResponseSchema.infer

export const RequestCancelWorkflowExecutionRequestSchema = type({
  'namespace?': 'string',
  'workflowExecution?': WorkflowExecutionSchema,
  'identity?': type('string').describe('The identity of the worker/client'),
  'requestId?': type('string').describe('Used to de-dupe cancellation requests'),
  'firstExecutionRunId?': type('string').describe(
    'If set, this call will error if the most recent (if no run id is set on\n `workflow_execution`), or specified (if it is) workflow execution is not part of the same\n execution chain as this id.',
  ),
  'reason?': type('string').describe('Reason for requesting the cancellation'),
  'links?': type(LinkSchema)
    .array()
    .describe('Links to be associated with the WorkflowExecutionCanceled event.'),
})

export type RequestCancelWorkflowExecutionRequest =
  typeof RequestCancelWorkflowExecutionRequestSchema.infer

export const RequestCancelWorkflowExecutionResponseSchema = type({})

export type RequestCancelWorkflowExecutionResponse =
  typeof RequestCancelWorkflowExecutionResponseSchema.infer

export const ResetActivityExecutionRequestSchema = type({
  'namespace?': type('string').describe('Namespace of the workflow which scheduled this activity.'),
  'workflowId?': type('string').describe(
    'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
  ),
  'activityId?': type('string').describe('The ID of the activity to target.'),
  'runId?': type('string').describe('Run ID of the workflow or standalone activity.'),
  'identity?': type('string').describe('The identity of the client who initiated this request.'),
  'resetHeartbeat?': type('boolean').describe(
    'Indicates that activity should reset heartbeat details.\n This flag will be applied only to the new instance of the activity.',
  ),
  'keepPaused?': type('boolean').describe(
    'If activity is paused, it will remain paused after reset',
  ),
  'jitter?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'If set, and activity is in backoff, the activity will start at a random time within the specified jitter duration.\n (unless it is paused and keep_paused is set)',
    ),
  'restoreOriginalOptions?': type('boolean').describe(
    'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first schedule event.',
  ),
  'resourceId?': type('string').describe(
    'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
  ),
})

export type ResetActivityExecutionRequest = typeof ResetActivityExecutionRequestSchema.infer

export const ResetActivityExecutionResponseSchema = type({})

export type ResetActivityExecutionResponse = typeof ResetActivityExecutionResponseSchema.infer

export const ResetActivityRequestSchema = type({
  'namespace?': type('string').describe('Namespace of the workflow which scheduled this activity.'),
  'execution?': WorkflowExecutionSchema.describe(
    'Execution info of the workflow which scheduled this activity',
  ),
  'identity?': type('string').describe('The identity of the client who initiated this request.'),
  'id?': type('string').describe('Only activity with this ID will be reset.'),
  'type?': type('string').describe('Reset all running activities with of this type.'),
  'matchAll?': type('boolean').describe('Reset all running activities.'),
  'resetHeartbeat?': type('boolean').describe(
    'Indicates that activity should reset heartbeat details.\n This flag will be applied only to the new instance of the activity.',
  ),
  'keepPaused?': type('boolean').describe(
    'If activity is paused, it will remain paused after reset',
  ),
  'jitter?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'If set, and activity is in backoff, the activity will start at a random time within the specified jitter duration.\n (unless it is paused and keep_paused is set)',
    ),
  'restoreOriginalOptions?': type('boolean').describe(
    'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first schedule event.',
  ),
}).describe(
  'NOTE: keep in sync with temporal.api.batch.v1.BatchOperationResetActivities\n Deprecated. Use `ResetActivityExecutionRequest`.',
)

export type ResetActivityRequest = typeof ResetActivityRequestSchema.infer

export const ResetActivityResponseSchema = type({}).describe(
  'Deprecated. Use `ResetActivityExecutionRequest`.',
)

export type ResetActivityResponse = typeof ResetActivityResponseSchema.infer

export const ResetWorkflowExecutionRequestSchema = type({
  'namespace?': 'string',
  'workflowExecution?': WorkflowExecutionSchema.describe(
    'The workflow to reset. If this contains a run ID then the workflow will be reset back to the\n provided event ID in that run. Otherwise it will be reset to the provided event ID in the\n current run. In all cases the current run will be terminated and a new run started.',
  ),
  'reason?': 'string',
  'workflowTaskFinishEventId?': type('string').describe(
    'The id of a `WORKFLOW_TASK_COMPLETED`,`WORKFLOW_TASK_TIMED_OUT`, `WORKFLOW_TASK_FAILED`, or\n `WORKFLOW_TASK_STARTED` event to reset to.',
  ),
  'requestId?': type('string').describe('Used to de-dupe reset requests'),
  'resetReapplyType?': type(
    "'RESET_REAPPLY_TYPE_UNSPECIFIED' | 'RESET_REAPPLY_TYPE_SIGNAL' | 'RESET_REAPPLY_TYPE_NONE' | 'RESET_REAPPLY_TYPE_ALL_ELIGIBLE'",
  ).describe('Deprecated. Use `options`.\n Default: RESET_REAPPLY_TYPE_SIGNAL'),
  'resetReapplyExcludeTypes?': type(
    "'RESET_REAPPLY_EXCLUDE_TYPE_UNSPECIFIED' | 'RESET_REAPPLY_EXCLUDE_TYPE_SIGNAL' | 'RESET_REAPPLY_EXCLUDE_TYPE_UPDATE' | 'RESET_REAPPLY_EXCLUDE_TYPE_NEXUS' | 'RESET_REAPPLY_EXCLUDE_TYPE_CANCEL_REQUEST'",
  )
    .array()
    .describe('Event types not to be reapplied'),
  'postResetOperations?': type(PostResetOperationSchema)
    .array()
    .describe(
      'Operations to perform after the workflow has been reset. These operations will be applied\n to the *new* run of the workflow execution in the order they are provided.\n All operations are applied to the workflow before the first new workflow task is generated',
    ),
  'identity?': type('string').describe('The identity of the worker/client'),
})

export type ResetWorkflowExecutionRequest = typeof ResetWorkflowExecutionRequestSchema.infer

export const ResetWorkflowExecutionResponseSchema = type({ 'runId?': 'string' })

export type ResetWorkflowExecutionResponse = typeof ResetWorkflowExecutionResponseSchema.infer

export const RespondActivityTaskCanceledByIdRequestSchema = type({
  'namespace?': type('string').describe('Namespace of the workflow which scheduled this activity'),
  'workflowId?': type('string').describe(
    'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
  ),
  'runId?': type('string').describe(
    'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
  ),
  'activityId?': type('string').describe('Id of the activity to confirm is cancelled'),
  'details?': PayloadsSchema.describe(
    'Serialized additional information to attach to the cancellation',
  ),
  'identity?': type('string').describe('The identity of the worker/client'),
  'deploymentOptions?': WorkerDeploymentOptionsSchema.describe(
    'Worker deployment options that user has set in the worker.',
  ),
  'resourceId?': type('string').describe(
    'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
  ),
})

export type RespondActivityTaskCanceledByIdRequest =
  typeof RespondActivityTaskCanceledByIdRequestSchema.infer

export const RespondActivityTaskCanceledByIdResponseSchema = type({})

export type RespondActivityTaskCanceledByIdResponse =
  typeof RespondActivityTaskCanceledByIdResponseSchema.infer

export const RespondActivityTaskCanceledRequestSchema = type({
  'taskToken?': type('string').describe(
    'The task token as received in `PollActivityTaskQueueResponse`',
  ),
  'details?': PayloadsSchema.describe(
    'Serialized additional information to attach to the cancellation',
  ),
  'identity?': type('string').describe('The identity of the worker/client'),
  'namespace?': 'string',
  'resourceId?': type('string').describe(
    'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
  ),
  'workerVersion?': WorkerVersionStampSchema.describe(
    "Version info of the worker who processed this task. This message's `build_id` field should\n always be set by SDKs. Workers opting into versioning will also set the `use_versioning`\n field to true. See message docstrings for more.\n Deprecated. Use `deployment_options` instead.",
  ),
  'deployment?': DeploymentSchema.describe(
    'Deployment info of the worker that completed this task. Must be present if user has set\n `WorkerDeploymentOptions` regardless of versioning being enabled or not.\n Deprecated. Replaced with `deployment_options`.',
  ),
  'deploymentOptions?': WorkerDeploymentOptionsSchema.describe(
    'Worker deployment options that user has set in the worker.',
  ),
})

export type RespondActivityTaskCanceledRequest =
  typeof RespondActivityTaskCanceledRequestSchema.infer

export const RespondActivityTaskCanceledResponseSchema = type({})

export type RespondActivityTaskCanceledResponse =
  typeof RespondActivityTaskCanceledResponseSchema.infer

export const RespondActivityTaskCompletedByIdRequestSchema = type({
  'namespace?': type('string').describe('Namespace of the workflow which scheduled this activity'),
  'workflowId?': type('string').describe(
    'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
  ),
  'runId?': type('string').describe(
    'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
  ),
  'activityId?': type('string').describe('Id of the activity to complete'),
  'result?': PayloadsSchema.describe('The serialized result of activity execution'),
  'identity?': type('string').describe('The identity of the worker/client'),
  'resourceId?': type('string').describe(
    'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
  ),
})

export type RespondActivityTaskCompletedByIdRequest =
  typeof RespondActivityTaskCompletedByIdRequestSchema.infer

export const RespondActivityTaskCompletedByIdResponseSchema = type({})

export type RespondActivityTaskCompletedByIdResponse =
  typeof RespondActivityTaskCompletedByIdResponseSchema.infer

export const RespondActivityTaskCompletedRequestSchema = type({
  'taskToken?': type('string').describe(
    'The task token as received in `PollActivityTaskQueueResponse`',
  ),
  'result?': PayloadsSchema.describe('The result of successfully executing the activity'),
  'identity?': type('string').describe('The identity of the worker/client'),
  'namespace?': 'string',
  'resourceId?': type('string').describe(
    'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
  ),
  'workerVersion?': WorkerVersionStampSchema.describe(
    "Version info of the worker who processed this task. This message's `build_id` field should\n always be set by SDKs. Workers opting into versioning will also set the `use_versioning`\n field to true. See message docstrings for more.\n Deprecated. Use `deployment_options` instead.",
  ),
  'deployment?': DeploymentSchema.describe(
    'Deployment info of the worker that completed this task. Must be present if user has set\n `WorkerDeploymentOptions` regardless of versioning being enabled or not.\n Deprecated. Replaced with `deployment_options`.',
  ),
  'deploymentOptions?': WorkerDeploymentOptionsSchema.describe(
    'Worker deployment options that user has set in the worker.',
  ),
})

export type RespondActivityTaskCompletedRequest =
  typeof RespondActivityTaskCompletedRequestSchema.infer

export const RespondActivityTaskCompletedResponseSchema = type({})

export type RespondActivityTaskCompletedResponse =
  typeof RespondActivityTaskCompletedResponseSchema.infer

export const RespondActivityTaskFailedByIdRequestSchema = type({
  'namespace?': type('string').describe('Namespace of the workflow which scheduled this activity'),
  'workflowId?': type('string').describe(
    'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
  ),
  'runId?': type('string').describe(
    'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
  ),
  'activityId?': type('string').describe('Id of the activity to fail'),
  'failure?': FailureSchema.describe('Detailed failure information'),
  'identity?': type('string').describe('The identity of the worker/client'),
  'lastHeartbeatDetails?': PayloadsSchema.describe(
    'Additional details to be stored as last activity heartbeat',
  ),
  'resourceId?': type('string').describe(
    'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
  ),
})

export type RespondActivityTaskFailedByIdRequest =
  typeof RespondActivityTaskFailedByIdRequestSchema.infer

export const RespondActivityTaskFailedByIdResponseSchema = type({
  'failures?': type(FailureSchema)
    .array()
    .describe(
      'Server validation failures could include\n last_heartbeat_details payload is too large, request failure is too large',
    ),
})

export type RespondActivityTaskFailedByIdResponse =
  typeof RespondActivityTaskFailedByIdResponseSchema.infer

export const RespondActivityTaskFailedRequestSchema = type({
  'taskToken?': type('string').describe(
    'The task token as received in `PollActivityTaskQueueResponse`',
  ),
  'failure?': FailureSchema.describe('Detailed failure information'),
  'identity?': type('string').describe('The identity of the worker/client'),
  'namespace?': 'string',
  'resourceId?': type('string').describe(
    'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
  ),
  'lastHeartbeatDetails?': PayloadsSchema.describe(
    'Additional details to be stored as last activity heartbeat',
  ),
  'workerVersion?': WorkerVersionStampSchema.describe(
    "Version info of the worker who processed this task. This message's `build_id` field should\n always be set by SDKs. Workers opting into versioning will also set the `use_versioning`\n field to true. See message docstrings for more.\n Deprecated. Use `deployment_options` instead.",
  ),
  'deployment?': DeploymentSchema.describe(
    'Deployment info of the worker that completed this task. Must be present if user has set\n `WorkerDeploymentOptions` regardless of versioning being enabled or not.\n Deprecated. Replaced with `deployment_options`.',
  ),
  'deploymentOptions?': WorkerDeploymentOptionsSchema.describe(
    'Worker deployment options that user has set in the worker.',
  ),
})

export type RespondActivityTaskFailedRequest = typeof RespondActivityTaskFailedRequestSchema.infer

export const RespondActivityTaskFailedResponseSchema = type({
  'failures?': type(FailureSchema)
    .array()
    .describe(
      'Server validation failures could include\n last_heartbeat_details payload is too large, request failure is too large',
    ),
})

export type RespondActivityTaskFailedResponse = typeof RespondActivityTaskFailedResponseSchema.infer

export const UpdateDeploymentMetadataSchema = type({
  'upsertEntries?': type({ '[string]': PayloadSchema }),
  'removeEntries?': type('string[]').describe('List of keys to remove from the metadata.'),
}).describe(
  'Used as part of Deployment write APIs to update metadata attached to a deployment.\n Deprecated.',
)

export type UpdateDeploymentMetadata = typeof UpdateDeploymentMetadataSchema.infer

export const SetCurrentDeploymentRequestSchema = type({
  'namespace?': 'string',
  'deployment?': DeploymentSchema,
  'identity?': type('string').describe(
    'Optional. The identity of the client who initiated this request.',
  ),
  'updateMetadata?': UpdateDeploymentMetadataSchema.describe(
    'Optional. Use to add or remove user-defined metadata entries. Metadata entries are exposed\n when describing a deployment. It is a good place for information such as operator name,\n links to internal deployment pipelines, etc.',
  ),
}).describe('[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later')

export type SetCurrentDeploymentRequest = typeof SetCurrentDeploymentRequestSchema.infer

export const SetCurrentDeploymentResponseSchema = type({
  'currentDeploymentInfo?': DeploymentInfoSchema,
  'previousDeploymentInfo?': DeploymentInfoSchema.describe(
    'Info of the deployment that was current before executing this operation.',
  ),
}).describe('[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later')

export type SetCurrentDeploymentResponse = typeof SetCurrentDeploymentResponseSchema.infer

export const SetWorkerDeploymentCurrentVersionRequestSchema = type({
  'namespace?': 'string',
  'deploymentName?': 'string',
  'version?': type('string').describe('Deprecated. Use `build_id`.'),
  'buildId?': type('string').describe(
    'The build id of the Version that you want to set as Current.\n Pass an empty value to set the Current Version to nil.\n A nil Current Version represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)',
  ),
  'conflictToken?': type('string').describe(
    "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
  ),
  'identity?': type('string').describe(
    'Optional. The identity of the client who initiated this request.',
  ),
  'ignoreMissingTaskQueues?': type('boolean').describe(
    'Optional. By default this request would be rejected if not all the expected Task Queues are\n being polled by the new Version, to protect against accidental removal of Task Queues, or\n worker health issues. Pass `true` here to bypass this protection.\n The set of expected Task Queues is the set of all the Task Queues that were ever poller by\n the existing Current Version of the Deployment, with the following exclusions:\n   - Task Queues that are not used anymore (inferred by having empty backlog and a task\n     add_rate of 0.)\n   - Task Queues that are moved to another Worker Deployment (inferred by the Task Queue\n     having a different Current Version than the Current Version of this deployment.)\n WARNING: Do not set this flag unless you are sure that the missing task queue pollers are not\n needed. If the request is unexpectedly rejected due to missing pollers, then that means the\n pollers have not reached to the server yet. Only set this if you expect those pollers to\n never arrive.',
  ),
  'allowNoPollers?': type('boolean').describe(
    'Optional. By default this request will be rejected if no pollers have been seen for the proposed\n Current Version, in order to protect users from routing tasks to pollers that do not exist, leading\n to possible timeouts. Pass `true` here to bypass this protection.',
  ),
}).describe('Set/unset the Current Version of a Worker Deployment.')

export type SetWorkerDeploymentCurrentVersionRequest =
  typeof SetWorkerDeploymentCurrentVersionRequestSchema.infer

export const SetWorkerDeploymentCurrentVersionResponseSchema = type({
  'conflictToken?': type('string').describe(
    'This value is returned so that it can be optionally passed to APIs\n that write to the Worker Deployment state to ensure that the state\n did not change between this API call and a future write.',
  ),
  'previousVersion?': type('string').describe('Deprecated. Use `previous_deployment_version`.'),
  'previousDeploymentVersion?': WorkerDeploymentVersionSchema.describe(
    'The version that was current before executing this operation.\n Deprecated in favor of idempotency of the API. Use `DescribeWorkerDeployment` to get the\n Current version info before calling this API. By passing the `conflict_token` got from the\n `DescribeWorkerDeployment` call to this API you can ensure there is no interfering changes\n between the two calls.',
  ),
})

export type SetWorkerDeploymentCurrentVersionResponse =
  typeof SetWorkerDeploymentCurrentVersionResponseSchema.infer

export const SetWorkerDeploymentManagerRequestSchema = type({
  'namespace?': 'string',
  'deploymentName?': 'string',
  'managerIdentity?': type('string').describe(
    'Arbitrary value for `manager_identity`.\n Empty will unset the field.',
  ),
  'self?': type('boolean').describe('True will set `manager_identity` to `identity`.'),
  'conflictToken?': type('string').describe(
    "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
  ),
  'identity?': type('string').describe(
    'Required. The identity of the client who initiated this request.',
  ),
}).describe('Update the ManagerIdentity of a Worker Deployment.')

export type SetWorkerDeploymentManagerRequest = typeof SetWorkerDeploymentManagerRequestSchema.infer

export const SetWorkerDeploymentManagerResponseSchema = type({
  'conflictToken?': type('string').describe(
    'This value is returned so that it can be optionally passed to APIs\n that write to the Worker Deployment state to ensure that the state\n did not change between this API call and a future write.',
  ),
  'previousManagerIdentity?': type('string').describe(
    'What the `manager_identity` field was before this change.\n Deprecated in favor of idempotency of the API. Use `DescribeWorkerDeployment` to get the\n manager identity before calling this API. By passing the `conflict_token` got from the\n `DescribeWorkerDeployment` call to this API you can ensure there is no interfering changes\n between the two calls.',
  ),
})

export type SetWorkerDeploymentManagerResponse =
  typeof SetWorkerDeploymentManagerResponseSchema.infer

export const SetWorkerDeploymentRampingVersionRequestSchema = type({
  'namespace?': 'string',
  'deploymentName?': 'string',
  'version?': type('string').describe('Deprecated. Use `build_id`.'),
  'buildId?': type('string').describe(
    'The build id of the Version that you want to ramp traffic to.\n Pass an empty value to set the Ramping Version to nil.\n A nil Ramping Version represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)',
  ),
  'percentage?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Ramp percentage to set. Valid range: [0,100].'),
  'conflictToken?': type('string').describe(
    "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
  ),
  'identity?': type('string').describe(
    'Optional. The identity of the client who initiated this request.',
  ),
  'ignoreMissingTaskQueues?': type('boolean').describe(
    "Optional. By default this request would be rejected if not all the expected Task Queues are\n being polled by the new Version, to protect against accidental removal of Task Queues, or\n worker health issues. Pass `true` here to bypass this protection.\n The set of expected Task Queues equals to all the Task Queues ever polled from the existing\n Current Version of the Deployment, with the following exclusions:\n   - Task Queues that are not used anymore (inferred by having empty backlog and a task\n     add_rate of 0.)\n   - Task Queues that are moved to another Worker Deployment (inferred by the Task Queue\n     having a different Current Version than the Current Version of this deployment.)\n WARNING: Do not set this flag unless you are sure that the missing task queue poller are not\n needed. If the request is unexpectedly rejected due to missing pollers, then that means the\n pollers have not reached to the server yet. Only set this if you expect those pollers to\n never arrive.\n Note: this check only happens when the ramping version is about to change, not every time\n that the percentage changes. Also note that the check is against the deployment's Current\n Version, not the previous Ramping Version.",
  ),
  'allowNoPollers?': type('boolean').describe(
    'Optional. By default this request will be rejected if no pollers have been seen for the proposed\n Current Version, in order to protect users from routing tasks to pollers that do not exist, leading\n to possible timeouts. Pass `true` here to bypass this protection.',
  ),
}).describe('Set/unset the Ramping Version of a Worker Deployment and its ramp percentage.')

export type SetWorkerDeploymentRampingVersionRequest =
  typeof SetWorkerDeploymentRampingVersionRequestSchema.infer

export const SetWorkerDeploymentRampingVersionResponseSchema = type({
  'conflictToken?': type('string').describe(
    'This value is returned so that it can be optionally passed to APIs\n that write to the Worker Deployment state to ensure that the state\n did not change between this API call and a future write.',
  ),
  'previousVersion?': type('string').describe('Deprecated. Use `previous_deployment_version`.'),
  'previousDeploymentVersion?': WorkerDeploymentVersionSchema.describe(
    'The version that was ramping before executing this operation.\n Deprecated in favor of idempotency of the API. Use `DescribeWorkerDeployment` to get the\n Ramping version info before calling this API. By passing the `conflict_token` got from the\n `DescribeWorkerDeployment` call to this API you can ensure there is no interfering changes\n between the two calls.',
  ),
  'previousPercentage?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The ramping version percentage before executing this operation.\n Deprecated in favor of idempotency of the API. Use `DescribeWorkerDeployment` to get the\n Ramping version info before calling this API. By passing the `conflict_token` got from the\n `DescribeWorkerDeployment` call to this API you can ensure there is no interfering changes\n between the two calls.',
    ),
})

export type SetWorkerDeploymentRampingVersionResponse =
  typeof SetWorkerDeploymentRampingVersionResponseSchema.infer

export const SignalWithStartWorkflowExecutionRequestSchema = type({
  'namespace?': 'string',
  'workflowId?': 'string',
  'workflowType?': WorkflowTypeSchema,
  'taskQueue?': TaskQueueSchema.describe(
    'The task queue to start this workflow on, if it will be started',
  ),
  'input?': PayloadsSchema.describe(
    'Serialized arguments to the workflow. These are passed as arguments to the workflow function.',
  ),
  'workflowExecutionTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe('Total workflow execution timeout including retries and continue as new'),
  'workflowRunTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe('Timeout of a single workflow run'),
  'workflowTaskTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe('Timeout of a single workflow task'),
  'identity?': type('string').describe('The identity of the worker/client'),
  'requestId?': type('string').describe('Used to de-dupe signal w/ start requests'),
  'workflowIdReusePolicy?': type(
    "'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED' | 'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE' | 'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY' | 'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE' | 'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING'",
  ).describe(
    'Defines whether to allow re-using the workflow id from a previously *closed* workflow.\n The default policy is WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *running* workflow.',
  ),
  'workflowIdConflictPolicy?': type(
    "'WORKFLOW_ID_CONFLICT_POLICY_UNSPECIFIED' | 'WORKFLOW_ID_CONFLICT_POLICY_FAIL' | 'WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING' | 'WORKFLOW_ID_CONFLICT_POLICY_TERMINATE_EXISTING'",
  ).describe(
    'Defines how to resolve a workflow id conflict with a *running* workflow.\n The default policy is WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING.\n Note that WORKFLOW_ID_CONFLICT_POLICY_FAIL is an invalid option.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *closed* workflow.',
  ),
  'signalName?': type('string').describe(
    'The workflow author-defined name of the signal to send to the workflow',
  ),
  'signalInput?': PayloadsSchema.describe('Serialized value(s) to provide with the signal'),
  'control?': type('string').describe('Deprecated.'),
  'retryPolicy?': RetryPolicySchema.describe('Retry policy for the workflow'),
  'cronSchedule?': type('string').describe(
    'See https://docs.temporal.io/docs/content/what-is-a-temporal-cron-job/',
  ),
  'memo?': MemoSchema,
  'searchAttributes?': SearchAttributesSchema,
  'header?': HeaderSchema,
  'workflowStartDelay?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Time to wait before dispatching the first workflow task. Cannot be used with `cron_schedule`.\n Note that the signal will be delivered with the first workflow task. If the workflow gets\n another SignalWithStartWorkflow before the delay a workflow task will be dispatched immediately\n and the rest of the delay period will be ignored, even if that request also had a delay.\n Signal via SignalWorkflowExecution will not unblock the workflow.',
    ),
  'userMetadata?': UserMetadataSchema.describe(
    'Metadata on the workflow if it is started. This is carried over to the WorkflowExecutionInfo\n for use by user interfaces to display the fixed as-of-start summary and details of the\n workflow.',
  ),
  'links?': type(LinkSchema)
    .array()
    .describe(
      'Links to be associated with the WorkflowExecutionStarted and WorkflowExecutionSignaled events.',
    ),
  'versioningOverride?': VersioningOverrideSchema.describe(
    'If set, takes precedence over the Versioning Behavior sent by the SDK on Workflow Task completion.\n To unset the override after the workflow is running, use UpdateWorkflowExecutionOptions.',
  ),
  'priority?': PrioritySchema.describe('Priority metadata'),
  'timeSkippingConfig?': TimeSkippingConfigSchema.describe(
    'Time-skipping configuration. If not set, time skipping is disabled.',
  ),
})

export type SignalWithStartWorkflowExecutionRequest =
  typeof SignalWithStartWorkflowExecutionRequestSchema.infer

export const SignalWithStartWorkflowExecutionResponseSchema = type({
  'runId?': type('string').describe(
    'The run id of the workflow that was started - or just signaled, if it was already running.',
  ),
  'started?': type('boolean').describe('If true, a new workflow was started.'),
  'signalLink?': LinkSchema.describe(
    'Link to be associated with the WorkflowExecutionSignaled event.\n Added on the response to propagate the backlink.\n Available from Temporal server 1.31 and up.',
  ),
})

export type SignalWithStartWorkflowExecutionResponse =
  typeof SignalWithStartWorkflowExecutionResponseSchema.infer

export const SignalWorkflowExecutionRequestSchema = type({
  'namespace?': 'string',
  'workflowExecution?': WorkflowExecutionSchema,
  'signalName?': type('string').describe(
    'The workflow author-defined name of the signal to send to the workflow',
  ),
  'input?': PayloadsSchema.describe('Serialized value(s) to provide with the signal'),
  'identity?': type('string').describe('The identity of the worker/client'),
  'requestId?': type('string').describe('Used to de-dupe sent signals'),
  'control?': type('string').describe('Deprecated.'),
  'header?': HeaderSchema.describe(
    'Headers that are passed with the signal to the processing workflow.\n These can include things like auth or tracing tokens.',
  ),
  'links?': type(LinkSchema)
    .array()
    .describe('Links to be associated with the WorkflowExecutionSignaled event.'),
}).describe(
  'Keep the parameters in sync with:\n   - temporal.api.batch.v1.BatchOperationSignal.\n   - temporal.api.workflow.v1.PostResetOperation.SignalWorkflow.',
)

export type SignalWorkflowExecutionRequest = typeof SignalWorkflowExecutionRequestSchema.infer

export const SignalWorkflowExecutionResponseSchema = type({
  'link?': LinkSchema.describe(
    'Link to be associated with the WorkflowExecutionSignaled event.\n Added on the response to propagate the backlink.\n Available from Temporal server 1.31 and up.',
  ),
})

export type SignalWorkflowExecutionResponse = typeof SignalWorkflowExecutionResponseSchema.infer

export const StartActivityExecutionRequestSchema = type({
  'namespace?': 'string',
  'identity?': type('string').describe('The identity of the client who initiated this request'),
  'requestId?': type('string').describe(
    'A unique identifier for this start request. Typically UUIDv4.',
  ),
  'activityId?': type('string').describe(
    "Identifier for this activity. Required. This identifier should be meaningful in the user's\n own system. It must be unique among activities in the same namespace, subject to the rules\n imposed by id_reuse_policy and id_conflict_policy.",
  ),
  'activityType?': ActivityTypeSchema.describe(
    'The type of the activity, a string that corresponds to a registered activity on a worker.',
  ),
  'taskQueue?': TaskQueueSchema.describe('Task queue to schedule this activity on.'),
  'scheduleToCloseTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted. Either this or `start_to_close_timeout` must be specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    ),
  'scheduleToStartTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout` if not specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    ),
  'startToCloseTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Maximum time an activity is allowed to execute after being picked up by a worker. This\n timeout is always retryable. Either this or `schedule_to_close_timeout` must be\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    ),
  'heartbeatTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe('Maximum permitted time between successful worker heartbeats.'),
  'retryPolicy?': RetryPolicySchema.describe(
    'The retry policy for the activity. Will never exceed `schedule_to_close_timeout`.',
  ),
  'input?': PayloadsSchema.describe(
    'Serialized arguments to the activity. These are passed as arguments to the activity function.',
  ),
  'idReusePolicy?': type(
    "'ACTIVITY_ID_REUSE_POLICY_UNSPECIFIED' | 'ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE' | 'ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY' | 'ACTIVITY_ID_REUSE_POLICY_REJECT_DUPLICATE'",
  ).describe(
    'Defines whether to allow re-using the activity id from a previously *closed* activity.\n The default policy is ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE.',
  ),
  'idConflictPolicy?': type(
    "'ACTIVITY_ID_CONFLICT_POLICY_UNSPECIFIED' | 'ACTIVITY_ID_CONFLICT_POLICY_FAIL' | 'ACTIVITY_ID_CONFLICT_POLICY_USE_EXISTING'",
  ).describe(
    'Defines how to resolve an activity id conflict with a *running* activity.\n The default policy is ACTIVITY_ID_CONFLICT_POLICY_FAIL.',
  ),
  'searchAttributes?': SearchAttributesSchema.describe('Search attributes for indexing.'),
  'header?': HeaderSchema.describe('Header for context propagation and tracing purposes.'),
  'userMetadata?': UserMetadataSchema.describe(
    'Metadata for use by user interfaces to display the fixed as-of-start summary and details of the activity.',
  ),
  'priority?': PrioritySchema.describe('Priority metadata.'),
  'completionCallbacks?': type(CallbackSchema)
    .array()
    .describe(
      "Callbacks to be called by the server when this activity reaches a terminal state.\n Callback addresses must be whitelisted in the server's dynamic configuration.",
    ),
  'links?': type(LinkSchema)
    .array()
    .describe(
      'Links to be associated with the activity. Callbacks may also have associated links;\n links already included with a callback should not be duplicated here.',
    ),
  'onConflictOptions?': OnConflictOptionsSchema.describe(
    'Options for handling conflicts when using ACTIVITY_ID_CONFLICT_POLICY_USE_EXISTING.',
  ),
  'startDelay?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Time to wait before dispatching the first activity task. This delay is not applied to retry attempts.',
    ),
})

export type StartActivityExecutionRequest = typeof StartActivityExecutionRequestSchema.infer

export const StartActivityExecutionResponseSchema = type({
  'runId?': type('string').describe(
    'The run ID of the activity that was started - or used (via ACTIVITY_ID_CONFLICT_POLICY_USE_EXISTING).',
  ),
  'started?': type('boolean').describe('If true, a new activity was started.'),
  'link?': LinkSchema.describe('Link to the started activity.'),
})

export type StartActivityExecutionResponse = typeof StartActivityExecutionResponseSchema.infer

export const StartBatchOperationRequestSchema = type({
  'namespace?': type('string').describe('Namespace that contains the batch operation'),
  'visibilityQuery?': type('string').describe(
    'Visibility query defines the the group of workflow to apply the batch operation\n This field and `executions` are mutually exclusive',
  ),
  'jobId?': type('string').describe('Job ID defines the unique ID for the batch job'),
  'reason?': type('string').describe('Reason to perform the batch operation'),
  'executions?': type(WorkflowExecutionSchema)
    .array()
    .describe(
      'Executions to apply the batch operation\n This field and `visibility_query` are mutually exclusive',
    ),
  'maxOperationsPerSecond?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "Limit for the number of operations processed per second within this batch.\n Its purpose is to reduce the stress on the system caused by batch operations, which helps to prevent system\n overload and minimize potential delays in executing ongoing tasks for user workers.\n Note that when no explicit limit is provided, the server will operate according to its limit defined by the\n dynamic configuration key `worker.batcherRPS`. This also applies if the value in this field exceeds the\n server's configured limit.",
    ),
  'terminationOperation?': BatchOperationTerminationSchema,
  'signalOperation?': BatchOperationSignalSchema,
  'cancellationOperation?': BatchOperationCancellationSchema,
  'deletionOperation?': BatchOperationDeletionSchema,
  'resetOperation?': BatchOperationResetSchema,
  'updateWorkflowOptionsOperation?': BatchOperationUpdateWorkflowExecutionOptionsSchema,
  'unpauseActivitiesOperation?': BatchOperationUnpauseActivitiesSchema,
  'resetActivitiesOperation?': BatchOperationResetActivitiesSchema,
  'updateActivityOptionsOperation?': BatchOperationUpdateActivityOptionsSchema,
})

export type StartBatchOperationRequest = typeof StartBatchOperationRequestSchema.infer

export const StartBatchOperationResponseSchema = type({})

export type StartBatchOperationResponse = typeof StartBatchOperationResponseSchema.infer

export const StartNexusOperationExecutionRequestSchema = type({
  'namespace?': 'string',
  'identity?': type('string').describe('The identity of the client who initiated this request.'),
  'requestId?': type('string').describe(
    'A unique identifier for this caller-side start request. Typically UUIDv4.\n StartOperation requests sent to the handler will use a server-generated request ID.',
  ),
  'operationId?': type('string').describe(
    'Identifier for this operation. This is a caller-side ID, distinct from any internal\n operation identifiers generated by the handler. Must be unique among operations in the\n same namespace, subject to the rules imposed by id_reuse_policy and id_conflict_policy.',
  ),
  'endpoint?': type('string').describe(
    "Endpoint name, resolved to a URL via the cluster's endpoint registry.",
  ),
  'service?': type('string').describe('Service name.'),
  'operation?': type('string').describe('Operation name.'),
  'scheduleToCloseTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Schedule-to-close timeout for this operation.\n Indicates how long the caller is willing to wait for operation completion.\n Calls are retried internally by the server.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    ),
  'scheduleToStartTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Schedule-to-start timeout for this operation.\n Indicates how long the caller is willing to wait for the operation to be started (or completed if synchronous)\n by the handler.\n If not set or zero, no schedule-to-start timeout is enforced.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    ),
  'startToCloseTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Start-to-close timeout for this operation.\n Indicates how long the caller is willing to wait for an asynchronous operation to complete after it has been\n started. Synchronous operations ignore this timeout.\n If not set or zero, no start-to-close timeout is enforced.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    ),
  'input?': PayloadSchema.describe(
    'Serialized input to the operation. Passed as the request payload.',
  ),
  'idReusePolicy?': type(
    "'NEXUS_OPERATION_ID_REUSE_POLICY_UNSPECIFIED' | 'NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE' | 'NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY' | 'NEXUS_OPERATION_ID_REUSE_POLICY_REJECT_DUPLICATE'",
  ).describe(
    'Defines whether to allow re-using the operation id from a previously *closed* operation.\n The default policy is NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE.',
  ),
  'idConflictPolicy?': type(
    "'NEXUS_OPERATION_ID_CONFLICT_POLICY_UNSPECIFIED' | 'NEXUS_OPERATION_ID_CONFLICT_POLICY_FAIL' | 'NEXUS_OPERATION_ID_CONFLICT_POLICY_USE_EXISTING'",
  ).describe(
    'Defines how to resolve an operation id conflict with a *running* operation.\n The default policy is NEXUS_OPERATION_ID_CONFLICT_POLICY_FAIL.',
  ),
  'searchAttributes?': SearchAttributesSchema.describe('Search attributes for indexing.'),
  'nexusHeader?': type({ '[string]': 'string' }).describe(
    'Header to attach to the Nexus request.\n Users are responsible for encrypting sensitive data in this header as it is stored in workflow history and\n transmitted to external services as-is.\n This is useful for propagating tracing information.\n Note these headers are not the same as Temporal headers on internal activities and child workflows, these are\n transmitted to Nexus operations that may be external and are not traditional payloads.',
  ),
  'userMetadata?': UserMetadataSchema.describe(
    'Metadata for use by user interfaces to display the fixed as-of-start summary and details of the operation.',
  ),
})

export type StartNexusOperationExecutionRequest =
  typeof StartNexusOperationExecutionRequestSchema.infer

export const StartNexusOperationExecutionResponseSchema = type({
  'runId?': type('string').describe(
    'The run ID of the operation that was started - or used (via NEXUS_OPERATION_ID_CONFLICT_POLICY_USE_EXISTING).',
  ),
  'started?': type('boolean').describe('If true, a new operation was started.'),
})

export type StartNexusOperationExecutionResponse =
  typeof StartNexusOperationExecutionResponseSchema.infer

export const StartWorkflowExecutionRequestSchema = type({
  'namespace?': 'string',
  'workflowId?': 'string',
  'workflowType?': WorkflowTypeSchema,
  'taskQueue?': TaskQueueSchema,
  'input?': PayloadsSchema.describe(
    'Serialized arguments to the workflow. These are passed as arguments to the workflow function.',
  ),
  'workflowExecutionTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe('Total workflow execution timeout including retries and continue as new.'),
  'workflowRunTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe('Timeout of a single workflow run.'),
  'workflowTaskTimeout?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe('Timeout of a single workflow task.'),
  'identity?': type('string').describe('The identity of the client who initiated this request'),
  'requestId?': type('string').describe(
    'A unique identifier for this start request. Typically UUIDv4.',
  ),
  'workflowIdReusePolicy?': type(
    "'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED' | 'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE' | 'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY' | 'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE' | 'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING'",
  ).describe(
    'Defines whether to allow re-using the workflow id from a previously *closed* workflow.\n The default policy is WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.\n\n See `workflow_id_conflict_policy` for handling a workflow id duplication with a *running* workflow.',
  ),
  'workflowIdConflictPolicy?': type(
    "'WORKFLOW_ID_CONFLICT_POLICY_UNSPECIFIED' | 'WORKFLOW_ID_CONFLICT_POLICY_FAIL' | 'WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING' | 'WORKFLOW_ID_CONFLICT_POLICY_TERMINATE_EXISTING'",
  ).describe(
    'Defines how to resolve a workflow id conflict with a *running* workflow.\n The default policy is WORKFLOW_ID_CONFLICT_POLICY_FAIL.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *closed* workflow.',
  ),
  'retryPolicy?': RetryPolicySchema.describe(
    'The retry policy for the workflow. Will never exceed `workflow_execution_timeout`.',
  ),
  'cronSchedule?': type('string').describe(
    'See https://docs.temporal.io/docs/content/what-is-a-temporal-cron-job/',
  ),
  'memo?': MemoSchema,
  'searchAttributes?': SearchAttributesSchema,
  'header?': HeaderSchema,
  'requestEagerExecution?': type('boolean').describe(
    'Request to get the first workflow task inline in the response bypassing matching service and worker polling.\n If set to `true` the caller is expected to have a worker available and capable of processing the task.\n The returned task will be marked as started and is expected to be completed by the specified\n `workflow_task_timeout`.',
  ),
  'continuedFailure?': FailureSchema.describe(
    'These values will be available as ContinuedFailure and LastCompletionResult in the\n WorkflowExecutionStarted event and through SDKs. The are currently only used by the\n server itself (for the schedules feature) and are not intended to be exposed in\n StartWorkflowExecution.',
  ),
  'lastCompletionResult?': PayloadsSchema,
  'workflowStartDelay?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'Time to wait before dispatching the first workflow task. Cannot be used with `cron_schedule`.\n If the workflow gets a signal before the delay, a workflow task will be dispatched and the rest\n of the delay will be ignored.',
    ),
  'completionCallbacks?': type(CallbackSchema)
    .array()
    .describe(
      "Callbacks to be called by the server when this workflow reaches a terminal state.\n If the workflow continues-as-new, these callbacks will be carried over to the new execution.\n Callback addresses must be whitelisted in the server's dynamic configuration.",
    ),
  'userMetadata?': UserMetadataSchema.describe(
    'Metadata on the workflow if it is started. This is carried over to the WorkflowExecutionInfo\n for use by user interfaces to display the fixed as-of-start summary and details of the\n workflow.',
  ),
  'links?': type(LinkSchema).array().describe('Links to be associated with the workflow.'),
  'versioningOverride?': VersioningOverrideSchema.describe(
    'If set, takes precedence over the Versioning Behavior sent by the SDK on Workflow Task completion.\n To unset the override after the workflow is running, use UpdateWorkflowExecutionOptions.',
  ),
  'onConflictOptions?': OnConflictOptionsSchema.describe(
    "Defines actions to be done to the existing running workflow when the conflict policy\n WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING is used. If not set (ie., nil value) or set to a\n empty object (ie., all options with default value), it won't do anything to the existing\n running workflow. If set, it will add a history event to the running workflow.",
  ),
  'priority?': PrioritySchema.describe('Priority metadata'),
  'eagerWorkerDeploymentOptions?': WorkerDeploymentOptionsSchema.describe(
    'Deployment Options of the worker who will process the eager task. Passed when `request_eager_execution=true`.',
  ),
  'timeSkippingConfig?': TimeSkippingConfigSchema.describe(
    'Time-skipping configuration. If not set, time skipping is disabled.',
  ),
})

export type StartWorkflowExecutionRequest = typeof StartWorkflowExecutionRequestSchema.infer

export const StartWorkflowExecutionResponseSchema = type({
  'runId?': type('string').describe(
    'The run id of the workflow that was started - or used (via WorkflowIdConflictPolicy USE_EXISTING).',
  ),
  'started?': type('boolean').describe('If true, a new workflow was started.'),
  'status?': type(
    "'WORKFLOW_EXECUTION_STATUS_UNSPECIFIED' | 'WORKFLOW_EXECUTION_STATUS_RUNNING' | 'WORKFLOW_EXECUTION_STATUS_COMPLETED' | 'WORKFLOW_EXECUTION_STATUS_FAILED' | 'WORKFLOW_EXECUTION_STATUS_CANCELED' | 'WORKFLOW_EXECUTION_STATUS_TERMINATED' | 'WORKFLOW_EXECUTION_STATUS_CONTINUED_AS_NEW' | 'WORKFLOW_EXECUTION_STATUS_TIMED_OUT' | 'WORKFLOW_EXECUTION_STATUS_PAUSED'",
  ).describe(
    'Current execution status of the workflow. Typically remains WORKFLOW_EXECUTION_STATUS_RUNNING\n unless a de-dupe occurs or in specific scenarios handled within the ExecuteMultiOperation (refer to its docs).',
  ),
  'eagerWorkflowTask?': PollWorkflowTaskQueueResponseSchema.describe(
    'When `request_eager_execution` is set on the `StartWorkflowExecutionRequest`, the server - if supported - will\n return the first workflow task to be eagerly executed.\n The caller is expected to have a worker available to process the task.',
  ),
  'link?': LinkSchema.describe('Link to the workflow event.'),
})

export type StartWorkflowExecutionResponse = typeof StartWorkflowExecutionResponseSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
  ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
  ),
  'details?': type(GoogleProtobufAnySchema)
    .array()
    .describe(
      'A list of messages that carry the error details.  There is a common set of message types for APIs to use.',
    ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const StopBatchOperationRequestSchema = type({
  'namespace?': type('string').describe('Namespace that contains the batch operation'),
  'jobId?': type('string').describe('Batch job id'),
  'reason?': type('string').describe('Reason to stop a batch operation'),
  'identity?': type('string').describe('Identity of the operator'),
})

export type StopBatchOperationRequest = typeof StopBatchOperationRequestSchema.infer

export const StopBatchOperationResponseSchema = type({})

export type StopBatchOperationResponse = typeof StopBatchOperationResponseSchema.infer

export const TerminateActivityExecutionRequestSchema = type({
  'namespace?': 'string',
  'activityId?': 'string',
  'runId?': type('string').describe('Activity run ID, targets the latest run if run_id is empty.'),
  'identity?': type('string').describe('The identity of the worker/client.'),
  'requestId?': type('string').describe('Used to de-dupe termination requests.'),
  'reason?': type('string').describe(
    "Reason for requesting the termination, recorded in in the activity's result failure outcome.",
  ),
})

export type TerminateActivityExecutionRequest = typeof TerminateActivityExecutionRequestSchema.infer

export const TerminateActivityExecutionResponseSchema = type({})

export type TerminateActivityExecutionResponse =
  typeof TerminateActivityExecutionResponseSchema.infer

export const TerminateNexusOperationExecutionRequestSchema = type({
  'namespace?': 'string',
  'operationId?': 'string',
  'runId?': type('string').describe('Operation run ID, targets the latest run if empty.'),
  'identity?': type('string').describe('The identity of the client who initiated this request.'),
  'requestId?': type('string').describe('Used to de-dupe termination requests.'),
  'reason?': type('string').describe(
    "Reason for requesting the termination, recorded in the operation's result failure outcome.",
  ),
})

export type TerminateNexusOperationExecutionRequest =
  typeof TerminateNexusOperationExecutionRequestSchema.infer

export const TerminateNexusOperationExecutionResponseSchema = type({})

export type TerminateNexusOperationExecutionResponse =
  typeof TerminateNexusOperationExecutionResponseSchema.infer

export const TerminateWorkflowExecutionRequestSchema = type({
  'namespace?': 'string',
  'workflowExecution?': WorkflowExecutionSchema,
  'reason?': 'string',
  'details?': PayloadsSchema.describe(
    'Serialized additional information to attach to the termination event',
  ),
  'identity?': type('string').describe('The identity of the worker/client'),
  'firstExecutionRunId?': type('string').describe(
    'If set, this call will error if the most recent (if no run id is set on\n `workflow_execution`), or specified (if it is) workflow execution is not part of the same\n execution chain as this id.',
  ),
  'links?': type(LinkSchema)
    .array()
    .describe('Links to be associated with the WorkflowExecutionTerminated event.'),
})

export type TerminateWorkflowExecutionRequest = typeof TerminateWorkflowExecutionRequestSchema.infer

export const TerminateWorkflowExecutionResponseSchema = type({})

export type TerminateWorkflowExecutionResponse =
  typeof TerminateWorkflowExecutionResponseSchema.infer

export const TriggerWorkflowRuleRequestSchema = type({
  'namespace?': 'string',
  'execution?': WorkflowExecutionSchema.describe(
    'Execution info of the workflow which scheduled this activity',
  ),
  'id?': 'string',
  'spec?': WorkflowRuleSpecSchema.describe(
    'Note: Rule ID and expiration date are not used in the trigger request.',
  ),
  'identity?': type('string').describe('The identity of the client who initiated this request'),
})

export type TriggerWorkflowRuleRequest = typeof TriggerWorkflowRuleRequestSchema.infer

export const TriggerWorkflowRuleResponseSchema = type({
  'applied?': type('boolean').describe(
    'True is the rule was applied, based on the rule conditions (predicate/visibility_query).',
  ),
})

export type TriggerWorkflowRuleResponse = typeof TriggerWorkflowRuleResponseSchema.infer

export const UnpauseActivityExecutionRequestSchema = type({
  'namespace?': type('string').describe('Namespace of the workflow which scheduled this activity.'),
  'workflowId?': type('string').describe(
    'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
  ),
  'activityId?': type('string').describe('The ID of the activity to target.'),
  'runId?': type('string').describe('Run ID of the workflow or standalone activity.'),
  'identity?': type('string').describe('The identity of the client who initiated this request.'),
  'resetAttempts?': type('boolean').describe(
    'Providing this flag will also reset the number of attempts.',
  ),
  'resetHeartbeat?': type('boolean').describe(
    'Providing this flag will also reset the heartbeat details.',
  ),
  'reason?': type('string').describe('Reason to unpause the activity.'),
  'jitter?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'If set, the activity will start at a random time within the specified jitter duration.',
    ),
  'resourceId?': type('string').describe(
    'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
  ),
})

export type UnpauseActivityExecutionRequest = typeof UnpauseActivityExecutionRequestSchema.infer

export const UnpauseActivityExecutionResponseSchema = type({})

export type UnpauseActivityExecutionResponse = typeof UnpauseActivityExecutionResponseSchema.infer

export const UnpauseActivityRequestSchema = type({
  'namespace?': type('string').describe('Namespace of the workflow which scheduled this activity.'),
  'execution?': WorkflowExecutionSchema.describe(
    'Execution info of the workflow which scheduled this activity',
  ),
  'identity?': type('string').describe('The identity of the client who initiated this request.'),
  'id?': type('string').describe('Only the activity with this ID will be unpaused.'),
  'type?': type('string').describe('Unpause all running activities with of this type.'),
  'unpauseAll?': type('boolean').describe('Unpause all running activities.'),
  'resetAttempts?': type('boolean').describe(
    'Providing this flag will also reset the number of attempts.',
  ),
  'resetHeartbeat?': type('boolean').describe(
    'Providing this flag will also reset the heartbeat details.',
  ),
  'jitter?': type('string')
    .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .describe(
      'If set, the activity will start at a random time within the specified jitter duration.',
    ),
}).describe('Deprecated. Use `UnpauseActivityExecutionRequest`.')

export type UnpauseActivityRequest = typeof UnpauseActivityRequestSchema.infer

export const UnpauseActivityResponseSchema = type({}).describe(
  'Deprecated. Use `UnpauseActivityExecutionResponse`.',
)

export type UnpauseActivityResponse = typeof UnpauseActivityResponseSchema.infer

export const UnpauseWorkflowExecutionRequestSchema = type({
  'namespace?': type('string').describe('Namespace of the workflow to unpause.'),
  'workflowId?': type('string').describe('ID of the workflow execution to be paused. Required.'),
  'runId?': type('string').describe(
    'Run ID of the workflow execution to be paused. Optional. If not provided, the current run of the workflow will be paused.',
  ),
  'identity?': type('string').describe('The identity of the client who initiated this request.'),
  'reason?': type('string').describe('Reason to unpause the workflow execution.'),
  'requestId?': type('string').describe(
    'A unique identifier for this unpause request for idempotence. Typically UUIDv4.',
  ),
})

export type UnpauseWorkflowExecutionRequest = typeof UnpauseWorkflowExecutionRequestSchema.infer

export const UnpauseWorkflowExecutionResponseSchema = type({}).describe(
  'Response to a successful UnpauseWorkflowExecution request.',
)

export type UnpauseWorkflowExecutionResponse = typeof UnpauseWorkflowExecutionResponseSchema.infer

export const UpdateActivityExecutionOptionsRequestSchema = type({
  'namespace?': type('string').describe('Namespace of the workflow which scheduled this activity'),
  'workflowId?': type('string').describe(
    'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
  ),
  'activityId?': type('string').describe('The ID of the activity to target.'),
  'runId?': type('string').describe('Run ID of the workflow or standalone activity.'),
  'identity?': type('string').describe('The identity of the client who initiated this request'),
  'activityOptions?': ActivityOptionsSchema.describe(
    'Activity options. Partial updates are accepted and controlled by update_mask',
  ),
  'updateMask?': type('string').describe(
    'Controls which fields from `activity_options` will be applied',
  ),
  'restoreOriginal?': type('boolean').describe(
    'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first schedule event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
  ),
  'resourceId?': type('string').describe(
    'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
  ),
})

export type UpdateActivityExecutionOptionsRequest =
  typeof UpdateActivityExecutionOptionsRequestSchema.infer

export const UpdateActivityExecutionOptionsResponseSchema = type({
  'activityOptions?': ActivityOptionsSchema.describe('Activity options after an update'),
})

export type UpdateActivityExecutionOptionsResponse =
  typeof UpdateActivityExecutionOptionsResponseSchema.infer

export const UpdateActivityOptionsRequestSchema = type({
  'namespace?': type('string').describe('Namespace of the workflow which scheduled this activity'),
  'execution?': WorkflowExecutionSchema.describe(
    'Execution info of the workflow which scheduled this activity',
  ),
  'identity?': type('string').describe('The identity of the client who initiated this request'),
  'activityOptions?': ActivityOptionsSchema.describe(
    'Activity options. Partial updates are accepted and controlled by update_mask',
  ),
  'updateMask?': type('string').describe(
    'Controls which fields from `activity_options` will be applied',
  ),
  'id?': type('string').describe('Only activity with this ID will be updated.'),
  'type?': type('string').describe('Update all running activities of this type.'),
  'matchAll?': type('boolean').describe('Update all running activities.'),
  'restoreOriginal?': type('boolean').describe(
    'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first schedule event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
  ),
}).describe(
  'NOTE: keep in sync with temporal.api.batch.v1.BatchOperationUpdateActivityOptions\n Deprecated. Use `UpdateActivityExecutionOptionsRequest`.',
)

export type UpdateActivityOptionsRequest = typeof UpdateActivityOptionsRequestSchema.infer

export const UpdateActivityOptionsResponseSchema = type({
  'activityOptions?': ActivityOptionsSchema.describe('Activity options after an update'),
}).describe('Deprecated. Use `UpdateActivityExecutionOptionsResponse`.')

export type UpdateActivityOptionsResponse = typeof UpdateActivityOptionsResponseSchema.infer

export const UpdateNamespaceInfoSchema = type({
  'description?': 'string',
  'ownerEmail?': 'string',
  'data?': type({ '[string]': 'string' }).describe(
    'A key-value map for any customized purpose.\n If data already exists on the namespace,\n this will merge with the existing key values.',
  ),
  'state?': type(
    "'NAMESPACE_STATE_UNSPECIFIED' | 'NAMESPACE_STATE_REGISTERED' | 'NAMESPACE_STATE_DEPRECATED' | 'NAMESPACE_STATE_DELETED'",
  ).describe(
    'New namespace state, server will reject if transition is not allowed.\n Allowed transitions are:\n  Registered -> [ Deleted | Deprecated | Handover ]\n  Handover -> [ Registered ]\n Default is NAMESPACE_STATE_UNSPECIFIED which is do not change state.',
  ),
})

export type UpdateNamespaceInfo = typeof UpdateNamespaceInfoSchema.infer

export const UpdateNamespaceRequestSchema = type({
  'namespace?': 'string',
  'updateInfo?': UpdateNamespaceInfoSchema,
  'config?': NamespaceConfigSchema,
  'replicationConfig?': NamespaceReplicationConfigSchema,
  'securityToken?': 'string',
  'deleteBadBinary?': 'string',
  'promoteNamespace?': type('boolean').describe(
    'promote local namespace to global namespace. Ignored if namespace is already global namespace.',
  ),
})

export type UpdateNamespaceRequest = typeof UpdateNamespaceRequestSchema.infer

export const UpdateNamespaceResponseSchema = type({
  'namespaceInfo?': NamespaceInfoSchema,
  'config?': NamespaceConfigSchema,
  'replicationConfig?': NamespaceReplicationConfigSchema,
  'failoverVersion?': 'string',
  'isGlobalNamespace?': 'boolean',
})

export type UpdateNamespaceResponse = typeof UpdateNamespaceResponseSchema.infer

export const UpdateNexusEndpointRequestSchema = type({
  'id?': type('string').describe('Server-generated unique endpoint ID.'),
  'version?': type('string').describe(
    'Data version for this endpoint. Must match current version.',
  ),
  'spec?': EndpointSpecSchema,
})

export type UpdateNexusEndpointRequest = typeof UpdateNexusEndpointRequestSchema.infer

export const UpdateNexusEndpointResponseSchema = type({
  'endpoint?': EndpointSchema.describe(
    'Data post acceptance. Can be used to issue additional updates to this record.',
  ),
})

export type UpdateNexusEndpointResponse = typeof UpdateNexusEndpointResponseSchema.infer

export const UpdateRefSchema = type({
  'workflowExecution?': WorkflowExecutionSchema,
  'updateId?': 'string',
}).describe('The data needed by a client to refer to a previously invoked Workflow Update.')

export type UpdateRef = typeof UpdateRefSchema.infer

export const UpdateScheduleRequestSchema = type({
  'namespace?': type('string').describe('The namespace of the schedule to update.'),
  'scheduleId?': type('string').describe('The id of the schedule to update.'),
  'schedule?': ScheduleSchema.describe(
    'The new schedule. The four main fields of the schedule (spec, action,\n policies, state) are replaced completely by the values in this message.',
  ),
  'conflictToken?': type('string').describe(
    'This can be the value of conflict_token from a DescribeScheduleResponse,\n which will cause this request to fail if the schedule has been modified\n between the Describe and this Update.\n If missing, the schedule will be updated unconditionally.',
  ),
  'identity?': type('string').describe('The identity of the client who initiated this request.'),
  'requestId?': type('string').describe(
    'A unique identifier for this update request for idempotence. Typically UUIDv4.',
  ),
  'searchAttributes?': SearchAttributesSchema.describe(
    'Schedule search attributes to be updated.\n Do not set this field if you do not want to update the search attributes.\n A non-null empty object will set the search attributes to an empty map.\n Note: you cannot only update the search attributes with `UpdateScheduleRequest`,\n you must also set the `schedule` field; otherwise, it will unset the schedule.',
  ),
  'memo?': MemoSchema.describe(
    'Schedule memo to replace. If set, replaces the entire memo.\n Do not set this field if you do not want to update the memo.\n A non-null empty object will clear the memo.',
  ),
})

export type UpdateScheduleRequest = typeof UpdateScheduleRequestSchema.infer

export const UpdateScheduleResponseSchema = type({})

export type UpdateScheduleResponse = typeof UpdateScheduleResponseSchema.infer

export const UpdateTaskQueueConfigRequestRateLimitUpdateSchema = type({
  'rateLimit?': RateLimitSchema.describe('Rate Limit to be updated'),
  'reason?': type('string').describe('Reason for why the rate limit was set.'),
})

export type UpdateTaskQueueConfigRequestRateLimitUpdate =
  typeof UpdateTaskQueueConfigRequestRateLimitUpdateSchema.infer

export const UpdateTaskQueueConfigRequestSchema = type({
  'namespace?': 'string',
  'identity?': 'string',
  'taskQueue?': type('string').describe('Selects the task queue to update.'),
  'taskQueueType?':
    "'TASK_QUEUE_TYPE_UNSPECIFIED' | 'TASK_QUEUE_TYPE_WORKFLOW' | 'TASK_QUEUE_TYPE_ACTIVITY' | 'TASK_QUEUE_TYPE_NEXUS'",
  'updateQueueRateLimit?': UpdateTaskQueueConfigRequestRateLimitUpdateSchema.describe(
    'Update to queue-wide rate limit.\n If not set, this configuration is unchanged.\n NOTE: A limit set by the worker is overriden; and restored again when reset.\n If the `rate_limit` field in the `RateLimitUpdate` is missing, remove the existing rate limit.',
  ),
  'updateFairnessKeyRateLimitDefault?': UpdateTaskQueueConfigRequestRateLimitUpdateSchema.describe(
    'Update to the default fairness key rate limit.\n If not set, this configuration is unchanged.\n If the `rate_limit` field in the `RateLimitUpdate` is missing, remove the existing rate limit.',
  ),
  'setFairnessWeightOverrides?': type({
    '[string]': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  }).describe(
    'If set, overrides the fairness weight for each specified fairness key.\n Fairness keys not listed in this map will keep their existing overrides (if any).',
  ),
  'unsetFairnessWeightOverrides?': type('string[]').describe(
    'If set, removes any existing fairness weight overrides for each specified fairness key.\n Fairness weights for corresponding keys fall back to the values set during task creation (if any),\n or to the default weight of 1.0.',
  ),
})

export type UpdateTaskQueueConfigRequest = typeof UpdateTaskQueueConfigRequestSchema.infer

export const UpdateTaskQueueConfigResponseSchema = type({ 'config?': TaskQueueConfigSchema })

export type UpdateTaskQueueConfigResponse = typeof UpdateTaskQueueConfigResponseSchema.infer

export const UpdateWorkerConfigRequestSchema = type({
  'namespace?': type('string').describe('Namespace this worker belongs to.'),
  'identity?': type('string').describe('The identity of the client who initiated this request.'),
  'reason?': type('string').describe(
    'Reason for sending worker command, can be used for audit purpose.',
  ),
  'workerConfig?': WorkerConfigSchema.describe(
    'Partial updates are accepted and controlled by update_mask.\n The worker configuration to set.',
  ),
  'updateMask?': type('string').describe(
    'Controls which fields from `worker_config` will be applied',
  ),
  'selector?': WorkerSelectorSchema.describe('Defines which workers should receive this command.'),
  'resourceId?': type('string').describe(
    'Resource ID for routing. Contains the worker grouping key.',
  ),
})

export type UpdateWorkerConfigRequest = typeof UpdateWorkerConfigRequestSchema.infer

export const UpdateWorkerConfigResponseSchema = type({
  'workerConfig?': WorkerConfigSchema.describe(
    'The worker configuration. Will be returned if the command was sent to a single worker.',
  ),
})

export type UpdateWorkerConfigResponse = typeof UpdateWorkerConfigResponseSchema.infer

export const UpdateWorkerDeploymentVersionComputeConfigRequestSchema = type({
  'namespace?': 'string',
  'deploymentVersion?': WorkerDeploymentVersionSchema.describe('Required.'),
  'computeConfigScalingGroups?': type({
    '[string]': ComputeConfigScalingGroupUpdateSchema,
  }).describe(
    'Optional. Contains the compute config scaling groups to add or update for the Worker\n Deployment.',
  ),
  'removeComputeConfigScalingGroups?': type('string[]').describe(
    'Optional. Contains the compute config scaling groups to remove from the Worker Deployment.',
  ),
  'identity?': type('string').describe(
    'Optional. The identity of the client who initiated this request.',
  ),
  'requestId?': type('string').describe(
    'A unique identifier for this create request for idempotence. Typically UUIDv4.\n If a second request with the same ID is recieved, it is considered a successful no-op.\n Retrying with a different request ID for the same deployment name + build ID is an error.',
  ),
}).describe('Used to update the compute config of a Worker Deployment Version.')

export type UpdateWorkerDeploymentVersionComputeConfigRequest =
  typeof UpdateWorkerDeploymentVersionComputeConfigRequestSchema.infer

export const UpdateWorkerDeploymentVersionComputeConfigResponseSchema = type({})

export type UpdateWorkerDeploymentVersionComputeConfigResponse =
  typeof UpdateWorkerDeploymentVersionComputeConfigResponseSchema.infer

export const UpdateWorkerDeploymentVersionMetadataRequestSchema = type({
  'namespace?': 'string',
  'version?': type('string').describe('Deprecated. Use `deployment_version`.'),
  'deploymentVersion?': WorkerDeploymentVersionSchema.describe('Required.'),
  'upsertEntries?': type({ '[string]': PayloadSchema }),
  'removeEntries?': type('string[]').describe('List of keys to remove from the metadata.'),
  'identity?': type('string').describe(
    'Optional. The identity of the client who initiated this request.',
  ),
}).describe('Used to update the user-defined metadata of a Worker Deployment Version.')

export type UpdateWorkerDeploymentVersionMetadataRequest =
  typeof UpdateWorkerDeploymentVersionMetadataRequestSchema.infer

export const UpdateWorkerDeploymentVersionMetadataResponseSchema = type({
  'metadata?': VersionMetadataSchema.describe('Full metadata after performing the update.'),
})

export type UpdateWorkerDeploymentVersionMetadataResponse =
  typeof UpdateWorkerDeploymentVersionMetadataResponseSchema.infer

export const UpdateWorkflowExecutionOptionsRequestSchema = type({
  'namespace?': type('string').describe('The namespace name of the target Workflow.'),
  'workflowExecution?': WorkflowExecutionSchema.describe(
    'The target Workflow Id and (optionally) a specific Run Id thereof.\n (-- api-linter: core::0203::optional=disabled\n     aip.dev/not-precedent: false positive triggered by the word "optional" --)',
  ),
  'workflowExecutionOptions?': WorkflowExecutionOptionsSchema.describe(
    'Workflow Execution options. Partial updates are accepted and controlled by update_mask.',
  ),
  'updateMask?': type('string').describe(
    'Controls which fields from `workflow_execution_options` will be applied.\n To unset a field, set it to null and use the update mask to indicate that it should be mutated.',
  ),
  'identity?': type('string').describe(
    'Optional. The identity of the client who initiated this request.',
  ),
}).describe(
  'Keep the parameters in sync with:\n   - temporal.api.batch.v1.BatchOperationUpdateWorkflowExecutionOptions.\n   - temporal.api.workflow.v1.PostResetOperation.UpdateWorkflowOptions.',
)

export type UpdateWorkflowExecutionOptionsRequest =
  typeof UpdateWorkflowExecutionOptionsRequestSchema.infer

export const UpdateWorkflowExecutionOptionsResponseSchema = type({
  'workflowExecutionOptions?': WorkflowExecutionOptionsSchema.describe(
    'Workflow Execution options after update.',
  ),
})

export type UpdateWorkflowExecutionOptionsResponse =
  typeof UpdateWorkflowExecutionOptionsResponseSchema.infer

export const WaitPolicySchema = type({
  'lifecycleStage?': type(
    "'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_UNSPECIFIED' | 'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ADMITTED' | 'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ACCEPTED' | 'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_COMPLETED'",
  ).describe(
    'Indicates the Update lifecycle stage that the Update must reach before\n API call is returned.\n NOTE: This field works together with API call timeout which is limited by\n server timeout (maximum wait time). If server timeout is expired before\n user specified timeout, API call returns even if specified stage is not reached.',
  ),
}).describe("Specifies client's intent to wait for Update results.")

export type WaitPolicy = typeof WaitPolicySchema.infer

export const UpdateWorkflowExecutionRequestSchema = type({
  'namespace?': type('string').describe('The namespace name of the target Workflow.'),
  'workflowExecution?': WorkflowExecutionSchema.describe(
    'The target Workflow Id and (optionally) a specific Run Id thereof.\n (-- api-linter: core::0203::optional=disabled\n     aip.dev/not-precedent: false positive triggered by the word "optional" --)',
  ),
  'firstExecutionRunId?': type('string').describe(
    'If set, this call will error if the most recent (if no Run Id is set on\n `workflow_execution`), or specified (if it is) Workflow Execution is not\n part of the same execution chain as this Id.',
  ),
  'waitPolicy?': WaitPolicySchema.describe(
    "Specifies client's intent to wait for Update results.\n NOTE: This field works together with API call timeout which is limited by\n server timeout (maximum wait time). If server timeout is expired before\n user specified timeout, API call returns even if specified stage is not reached.\n Actual reached stage will be included in the response.",
  ),
  'request?': RequestSchema.describe(
    'The request information that will be delivered all the way down to the\n Workflow Execution.',
  ),
}).describe(
  "(-- api-linter: core::0134=disabled\n     aip.dev/not-precedent: Update RPCs don't follow Google API format. --)",
)

export type UpdateWorkflowExecutionRequest = typeof UpdateWorkflowExecutionRequestSchema.infer

export const UpdateWorkflowExecutionResponseSchema = type({
  'updateRef?': UpdateRefSchema.describe(
    'Enough information for subsequent poll calls if needed. Never null.',
  ),
  'outcome?': OutcomeSchema.describe(
    'The outcome of the Update if and only if the Workflow Update\n has completed. If this response is being returned before the Update has\n completed then this field will not be set.',
  ),
  'stage?': type(
    "'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_UNSPECIFIED' | 'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ADMITTED' | 'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ACCEPTED' | 'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_COMPLETED'",
  ).describe(
    "The most advanced lifecycle stage that the Update is known to have\n reached, where lifecycle stages are ordered\n UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_UNSPECIFIED <\n UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ADMITTED <\n UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ACCEPTED <\n UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_COMPLETED.\n UNSPECIFIED will be returned if and only if the server's maximum wait\n time was reached before the Update reached the stage specified in the\n request WaitPolicy, and before the context deadline expired; clients may\n may then retry the call as needed.",
  ),
})

export type UpdateWorkflowExecutionResponse = typeof UpdateWorkflowExecutionResponseSchema.infer

export const ValidateWorkerDeploymentVersionComputeConfigRequestSchema = type({
  'namespace?': 'string',
  'deploymentVersion?': WorkerDeploymentVersionSchema.describe('Required.'),
  'computeConfigScalingGroups?': type({
    '[string]': ComputeConfigScalingGroupUpdateSchema,
  }).describe(
    'Optional. Contains the compute config scaling groups to add or update for the Worker\n Deployment.',
  ),
  'removeComputeConfigScalingGroups?': type('string[]').describe(
    'Optional. Contains the compute config scaling groups to remove from the Worker Deployment.',
  ),
  'identity?': type('string').describe(
    'Optional. The identity of the client who initiated this request.',
  ),
}).describe(
  'Used to validate the compute config without attaching it to a Worker Deployment Version.',
)

export type ValidateWorkerDeploymentVersionComputeConfigRequest =
  typeof ValidateWorkerDeploymentVersionComputeConfigRequestSchema.infer

export const ValidateWorkerDeploymentVersionComputeConfigResponseSchema = type({})

export type ValidateWorkerDeploymentVersionComputeConfigResponse =
  typeof ValidateWorkerDeploymentVersionComputeConfigResponseSchema.infer

export const getApiV1ClusterInfoHandler = defineHandler({
  response: { '~standard': GetClusterInfoResponseSchema['~standard'] },
})

export const getApiV1NamespacesHandler = defineHandler({
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nextPageToken?': 'string',
      'namespaceFilter.includeDeleted?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': ListNamespacesResponseSchema['~standard'] },
})

export const postApiV1NamespacesHandler = defineHandler({
  json: { '~standard': RegisterNamespaceRequestSchema['~standard'] },
  response: { '~standard': RegisterNamespaceResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'id?': 'string',
      'weakConsistency?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': DescribeNamespaceResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceActivitiesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nextPageToken?': 'string',
      'query?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListActivityExecutionsResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceActivitiesDeprecatedPauseHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  json: { '~standard': PauseActivityRequestSchema['~standard'] },
  response: { '~standard': PauseActivityResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceActivitiesDeprecatedResetHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  json: { '~standard': ResetActivityRequestSchema['~standard'] },
  response: { '~standard': ResetActivityResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceActivitiesDeprecatedUnpauseHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  json: { '~standard': UnpauseActivityRequestSchema['~standard'] },
  response: { '~standard': UnpauseActivityResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceActivitiesDeprecatedUpdateOptionsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  json: { '~standard': UpdateActivityOptionsRequestSchema['~standard'] },
  response: { '~standard': UpdateActivityOptionsResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceActivitiesActivityIdHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', activityId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'runId?': 'string',
      'includeInput?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeOutcome?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'longPollToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeActivityExecutionResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', activityId: 'string' })['~standard'] },
  json: { '~standard': StartActivityExecutionRequestSchema['~standard'] },
  response: { '~standard': StartActivityExecutionResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdCancelHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', activityId: 'string' })['~standard'] },
  json: { '~standard': RequestCancelActivityExecutionRequestSchema['~standard'] },
  response: { '~standard': RequestCancelActivityExecutionResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdCompleteHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', activityId: 'string' })['~standard'] },
  json: { '~standard': RespondActivityTaskCompletedByIdRequestSchema['~standard'] },
  response: { '~standard': RespondActivityTaskCompletedByIdResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdFailHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', activityId: 'string' })['~standard'] },
  json: { '~standard': RespondActivityTaskFailedByIdRequestSchema['~standard'] },
  response: { '~standard': RespondActivityTaskFailedByIdResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdHeartbeatHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', activityId: 'string' })['~standard'] },
  json: { '~standard': RecordActivityTaskHeartbeatByIdRequestSchema['~standard'] },
  response: { '~standard': RecordActivityTaskHeartbeatByIdResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceActivitiesActivityIdOutcomeHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', activityId: 'string' })['~standard'] },
  query: { '~standard': type({ 'runId?': 'string' })['~standard'] },
  response: { '~standard': PollActivityExecutionResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdPauseHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', activityId: 'string' })['~standard'] },
  json: { '~standard': PauseActivityExecutionRequestSchema['~standard'] },
  response: { '~standard': PauseActivityExecutionResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdResetHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', activityId: 'string' })['~standard'] },
  json: { '~standard': ResetActivityExecutionRequestSchema['~standard'] },
  response: { '~standard': ResetActivityExecutionResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdResolveAsCanceledHandler =
  defineHandler({
    param: { '~standard': type({ namespace: 'string', activityId: 'string' })['~standard'] },
    json: { '~standard': RespondActivityTaskCanceledByIdRequestSchema['~standard'] },
    response: { '~standard': RespondActivityTaskCanceledByIdResponseSchema['~standard'] },
  })

export const postApiV1NamespacesNamespaceActivitiesActivityIdTerminateHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', activityId: 'string' })['~standard'] },
  json: { '~standard': TerminateActivityExecutionRequestSchema['~standard'] },
  response: { '~standard': TerminateActivityExecutionResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdUnpauseHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', activityId: 'string' })['~standard'] },
  json: { '~standard': UnpauseActivityExecutionRequestSchema['~standard'] },
  response: { '~standard': UnpauseActivityExecutionResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdUpdateOptionsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', activityId: 'string' })['~standard'] },
  json: { '~standard': UpdateActivityExecutionOptionsRequestSchema['~standard'] },
  response: { '~standard': UpdateActivityExecutionOptionsResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceActivityCompleteHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  json: { '~standard': RespondActivityTaskCompletedRequestSchema['~standard'] },
  response: { '~standard': RespondActivityTaskCompletedResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceActivityCountHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'query?': 'string' })['~standard'] },
  response: { '~standard': CountActivityExecutionsResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceActivityFailHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  json: { '~standard': RespondActivityTaskFailedRequestSchema['~standard'] },
  response: { '~standard': RespondActivityTaskFailedResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceActivityHeartbeatHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  json: { '~standard': RecordActivityTaskHeartbeatRequestSchema['~standard'] },
  response: { '~standard': RecordActivityTaskHeartbeatResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceActivityResolveAsCanceledHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  json: { '~standard': RespondActivityTaskCanceledRequestSchema['~standard'] },
  response: { '~standard': RespondActivityTaskCanceledResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceArchivedWorkflowsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nextPageToken?': 'string',
      'query?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListArchivedWorkflowExecutionsResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceBatchOperationsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nextPageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListBatchOperationsResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceBatchOperationsJobIdHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', jobId: 'string' })['~standard'] },
  response: { '~standard': DescribeBatchOperationResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceBatchOperationsJobIdHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', jobId: 'string' })['~standard'] },
  json: { '~standard': StartBatchOperationRequestSchema['~standard'] },
  response: { '~standard': StartBatchOperationResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceBatchOperationsJobIdStopHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', jobId: 'string' })['~standard'] },
  json: { '~standard': StopBatchOperationRequestSchema['~standard'] },
  response: { '~standard': StopBatchOperationResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceCurrentDeploymentDeploymentSeriesNameHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', 'deployment.series_name': 'string' })['~standard'],
    },
    json: { '~standard': SetCurrentDeploymentRequestSchema['~standard'] },
    response: { '~standard': SetCurrentDeploymentResponseSchema['~standard'] },
  })

export const getApiV1NamespacesNamespaceCurrentDeploymentSeriesNameHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', seriesName: 'string' })['~standard'] },
  response: { '~standard': GetCurrentDeploymentResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceDeploymentsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nextPageToken?': 'string',
      'seriesName?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDeploymentsResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        namespace: 'string',
        'deployment.series_name': 'string',
        'deployment.build_id': 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({ 'deployment.seriesName?': 'string', 'deployment.buildId?': 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': DescribeDeploymentResponseSchema['~standard'] },
  })

export const getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityHandler =
  defineHandler({
    param: {
      '~standard': type({
        namespace: 'string',
        'deployment.series_name': 'string',
        'deployment.build_id': 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({ 'deployment.seriesName?': 'string', 'deployment.buildId?': 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': GetDeploymentReachabilityResponseSchema['~standard'] },
  })

export const getApiV1NamespacesNamespaceNexusOperationCountHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'query?': 'string' })['~standard'] },
  response: { '~standard': CountNexusOperationExecutionsResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceNexusOperationsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nextPageToken?': 'string',
      'query?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListNexusOperationExecutionsResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceNexusOperationsOperationIdHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', operationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'runId?': 'string',
      'includeInput?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeOutcome?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'longPollToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeNexusOperationExecutionResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceNexusOperationsOperationIdHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', operationId: 'string' })['~standard'] },
  json: { '~standard': StartNexusOperationExecutionRequestSchema['~standard'] },
  response: { '~standard': StartNexusOperationExecutionResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceNexusOperationsOperationIdCancelHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', operationId: 'string' })['~standard'] },
  json: { '~standard': RequestCancelNexusOperationExecutionRequestSchema['~standard'] },
  response: { '~standard': RequestCancelNexusOperationExecutionResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceNexusOperationsOperationIdPollHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', operationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'runId?': 'string',
      'waitStage?':
        "'NEXUS_OPERATION_WAIT_STAGE_UNSPECIFIED' | 'NEXUS_OPERATION_WAIT_STAGE_STARTED' | 'NEXUS_OPERATION_WAIT_STAGE_CLOSED'",
    })['~standard'],
  },
  response: { '~standard': PollNexusOperationExecutionResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceNexusOperationsOperationIdTerminateHandler = defineHandler(
  {
    param: { '~standard': type({ namespace: 'string', operationId: 'string' })['~standard'] },
    json: { '~standard': TerminateNexusOperationExecutionRequestSchema['~standard'] },
    response: { '~standard': TerminateNexusOperationExecutionResponseSchema['~standard'] },
  },
)

export const getApiV1NamespacesNamespaceScheduleCountHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'query?': 'string' })['~standard'] },
  response: { '~standard': CountSchedulesResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceSchedulesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'maximumPageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nextPageToken?': 'string',
      'query?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSchedulesResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceSchedulesScheduleIdHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', scheduleId: 'string' })['~standard'] },
  response: { '~standard': DescribeScheduleResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceSchedulesScheduleIdHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', scheduleId: 'string' })['~standard'] },
  json: { '~standard': CreateScheduleRequestSchema['~standard'] },
  response: { '~standard': CreateScheduleResponseSchema['~standard'] },
})

export const deleteApiV1NamespacesNamespaceSchedulesScheduleIdHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', scheduleId: 'string' })['~standard'] },
  query: { '~standard': type({ 'identity?': 'string' })['~standard'] },
  response: { '~standard': DeleteScheduleResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', scheduleId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': ListScheduleMatchingTimesResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceSchedulesScheduleIdPatchHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', scheduleId: 'string' })['~standard'] },
  json: { '~standard': PatchScheduleRequestSchema['~standard'] },
  response: { '~standard': PatchScheduleResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceSchedulesScheduleIdUpdateHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', scheduleId: 'string' })['~standard'] },
  json: { '~standard': UpdateScheduleRequestSchema['~standard'] },
  response: { '~standard': UpdateScheduleResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceSearchAttributesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  response: { '~standard': ListSearchAttributesResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceTaskQueuesTaskQueueUpdateConfigHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', taskQueue: 'string' })['~standard'] },
  json: { '~standard': UpdateTaskQueueConfigRequestSchema['~standard'] },
  response: { '~standard': UpdateTaskQueueConfigResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityHandler =
  defineHandler({
    param: { '~standard': type({ namespace: 'string', taskQueue: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'maxSets?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    response: { '~standard': GetWorkerBuildIdCompatibilityResponseSchema['~standard'] },
  })

export const getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesHandler =
  defineHandler({
    param: { '~standard': type({ namespace: 'string', taskQueue: 'string' })['~standard'] },
    response: { '~standard': GetWorkerVersioningRulesResponseSchema['~standard'] },
  })

export const getApiV1NamespacesNamespaceTaskQueuesTaskQueueNameHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', 'task_queue.name': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'taskQueue.name?': 'string',
      'taskQueue.kind?':
        "'TASK_QUEUE_KIND_UNSPECIFIED' | 'TASK_QUEUE_KIND_NORMAL' | 'TASK_QUEUE_KIND_STICKY' | 'TASK_QUEUE_KIND_WORKER_COMMANDS'",
      'taskQueue.normalName?': 'string',
      'taskQueueType?':
        "'TASK_QUEUE_TYPE_UNSPECIFIED' | 'TASK_QUEUE_TYPE_WORKFLOW' | 'TASK_QUEUE_TYPE_ACTIVITY' | 'TASK_QUEUE_TYPE_NEXUS'",
      'reportStats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'reportConfig?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeTaskQueueStatus?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'apiMode?': "'DESCRIBE_TASK_QUEUE_MODE_UNSPECIFIED' | 'DESCRIBE_TASK_QUEUE_MODE_ENHANCED'",
      'versions.buildIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'versions.unversioned?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'versions.allActive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'taskQueueTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'TASK_QUEUE_TYPE_UNSPECIFIED' | 'TASK_QUEUE_TYPE_WORKFLOW' | 'TASK_QUEUE_TYPE_ACTIVITY' | 'TASK_QUEUE_TYPE_NEXUS'",
        ).array(),
      ),
      'reportPollers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'reportTaskReachability?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': DescribeTaskQueueResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceUpdateHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  json: { '~standard': UpdateNamespaceRequestSchema['~standard'] },
  response: { '~standard': UpdateNamespaceResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', 'deployment_version.deployment_name': 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': CreateWorkerDeploymentVersionRequestSchema['~standard'] },
    response: { '~standard': CreateWorkerDeploymentVersionResponseSchema['~standard'] },
  })

export const getApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        namespace: 'string',
        'deployment_version.deployment_name': 'string',
        'deployment_version.build_id': 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'version?': 'string',
        'deploymentVersion.buildId?': 'string',
        'deploymentVersion.deploymentName?': 'string',
        'reportTaskQueueStats?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      })['~standard'],
    },
    response: { '~standard': DescribeWorkerDeploymentVersionResponseSchema['~standard'] },
  })

export const deleteApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        namespace: 'string',
        'deployment_version.deployment_name': 'string',
        'deployment_version.build_id': 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'version?': 'string',
        'deploymentVersion.buildId?': 'string',
        'deploymentVersion.deploymentName?': 'string',
        'skipDrainage?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'identity?': 'string',
      })['~standard'],
    },
    response: { '~standard': DeleteWorkerDeploymentVersionResponseSchema['~standard'] },
  })

export const postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigHandler =
  defineHandler({
    param: {
      '~standard': type({
        namespace: 'string',
        'deployment_version.deployment_name': 'string',
        'deployment_version.build_id': 'string',
      })['~standard'],
    },
    json: { '~standard': UpdateWorkerDeploymentVersionComputeConfigRequestSchema['~standard'] },
    response: {
      '~standard': UpdateWorkerDeploymentVersionComputeConfigResponseSchema['~standard'],
    },
  })

export const postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataHandler =
  defineHandler({
    param: {
      '~standard': type({
        namespace: 'string',
        'deployment_version.deployment_name': 'string',
        'deployment_version.build_id': 'string',
      })['~standard'],
    },
    json: { '~standard': UpdateWorkerDeploymentVersionMetadataRequestSchema['~standard'] },
    response: { '~standard': UpdateWorkerDeploymentVersionMetadataResponseSchema['~standard'] },
  })

export const postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigHandler =
  defineHandler({
    param: {
      '~standard': type({
        namespace: 'string',
        'deployment_version.deployment_name': 'string',
        'deployment_version.build_id': 'string',
      })['~standard'],
    },
    json: { '~standard': ValidateWorkerDeploymentVersionComputeConfigRequestSchema['~standard'] },
    response: {
      '~standard': ValidateWorkerDeploymentVersionComputeConfigResponseSchema['~standard'],
    },
  })

export const getApiV1NamespacesNamespaceWorkerDeploymentsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nextPageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListWorkerDeploymentsResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', deploymentName: 'string' })['~standard'] },
  response: { '~standard': DescribeWorkerDeploymentResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', deploymentName: 'string' })['~standard'] },
  json: { '~standard': CreateWorkerDeploymentRequestSchema['~standard'] },
  response: { '~standard': CreateWorkerDeploymentResponseSchema['~standard'] },
})

export const deleteApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', deploymentName: 'string' })['~standard'] },
  query: { '~standard': type({ 'identity?': 'string' })['~standard'] },
  response: { '~standard': DeleteWorkerDeploymentResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionHandler =
  defineHandler({
    param: { '~standard': type({ namespace: 'string', deploymentName: 'string' })['~standard'] },
    json: { '~standard': SetWorkerDeploymentCurrentVersionRequestSchema['~standard'] },
    response: { '~standard': SetWorkerDeploymentCurrentVersionResponseSchema['~standard'] },
  })

export const postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerHandler =
  defineHandler({
    param: { '~standard': type({ namespace: 'string', deploymentName: 'string' })['~standard'] },
    json: { '~standard': SetWorkerDeploymentManagerRequestSchema['~standard'] },
    response: { '~standard': SetWorkerDeploymentManagerResponseSchema['~standard'] },
  })

export const postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionHandler =
  defineHandler({
    param: { '~standard': type({ namespace: 'string', deploymentName: 'string' })['~standard'] },
    json: { '~standard': SetWorkerDeploymentRampingVersionRequestSchema['~standard'] },
    response: { '~standard': SetWorkerDeploymentRampingVersionResponseSchema['~standard'] },
  })

export const getApiV1NamespacesNamespaceWorkerTaskReachabilityHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'buildIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'taskQueues?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'reachability?':
        "'TASK_REACHABILITY_UNSPECIFIED' | 'TASK_REACHABILITY_NEW_WORKFLOWS' | 'TASK_REACHABILITY_EXISTING_WORKFLOWS' | 'TASK_REACHABILITY_OPEN_WORKFLOWS' | 'TASK_REACHABILITY_CLOSED_WORKFLOWS'",
    })['~standard'],
  },
  response: { '~standard': GetWorkerTaskReachabilityResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceWorkersHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nextPageToken?': 'string',
      'query?': 'string',
      'includeSystemWorkers?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': ListWorkersResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKeyHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', workerInstanceKey: 'string' })['~standard'] },
  response: { '~standard': DescribeWorkerResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceWorkersFetchConfigHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  json: { '~standard': FetchWorkerConfigRequestSchema['~standard'] },
  response: { '~standard': FetchWorkerConfigResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceWorkersHeartbeatHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  json: { '~standard': RecordWorkerHeartbeatRequestSchema['~standard'] },
  response: { '~standard': RecordWorkerHeartbeatResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceWorkersUpdateConfigHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  json: { '~standard': UpdateWorkerConfigRequestSchema['~standard'] },
  response: { '~standard': UpdateWorkerConfigResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceWorkflowCountHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'query?': 'string' })['~standard'] },
  response: { '~standard': CountWorkflowExecutionsResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceWorkflowRulesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'nextPageToken?': 'string' })['~standard'] },
  response: { '~standard': ListWorkflowRulesResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceWorkflowRulesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  json: { '~standard': CreateWorkflowRuleRequestSchema['~standard'] },
  response: { '~standard': CreateWorkflowRuleResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceWorkflowRulesRuleIdHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', ruleId: 'string' })['~standard'] },
  response: { '~standard': DescribeWorkflowRuleResponseSchema['~standard'] },
})

export const deleteApiV1NamespacesNamespaceWorkflowRulesRuleIdHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', ruleId: 'string' })['~standard'] },
  response: { '~standard': DeleteWorkflowRuleResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceWorkflowsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nextPageToken?': 'string',
      'query?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListWorkflowExecutionsResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHandler = defineHandler({
  param: {
    '~standard': type({ namespace: 'string', 'execution.workflow_id': 'string' })['~standard'],
  },
  query: {
    '~standard': type({ 'execution.workflowId?': 'string', 'execution.runId?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': DescribeWorkflowExecutionResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryHandler = defineHandler({
  param: {
    '~standard': type({ namespace: 'string', 'execution.workflow_id': 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'execution.workflowId?': 'string',
      'execution.runId?': 'string',
      'maximumPageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nextPageToken?': 'string',
      'waitNewEvent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'historyEventFilterType?':
        "'HISTORY_EVENT_FILTER_TYPE_UNSPECIFIED' | 'HISTORY_EVENT_FILTER_TYPE_ALL_EVENT' | 'HISTORY_EVENT_FILTER_TYPE_CLOSE_EVENT'",
      'skipArchival?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetWorkflowExecutionHistoryResponseSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', 'execution.workflow_id': 'string' })['~standard'],
    },
    query: {
      '~standard': type({
        'execution.workflowId?': 'string',
        'execution.runId?': 'string',
        'maximumPageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'nextPageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': GetWorkflowExecutionHistoryReverseResponseSchema['~standard'] },
  })

export const postApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeHandler =
  defineHandler({
    param: {
      '~standard': type({
        namespace: 'string',
        'execution.workflow_id': 'string',
        'query.query_type': 'string',
      })['~standard'],
    },
    json: { '~standard': QueryWorkflowRequestSchema['~standard'] },
    response: { '~standard': QueryWorkflowResponseSchema['~standard'] },
  })

export const postApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', 'execution.workflow_id': 'string' })['~standard'],
    },
    json: { '~standard': TriggerWorkflowRuleRequestSchema['~standard'] },
    response: { '~standard': TriggerWorkflowRuleResponseSchema['~standard'] },
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', workflowId: 'string' })['~standard'] },
  json: { '~standard': StartWorkflowExecutionRequestSchema['~standard'] },
  response: { '~standard': StartWorkflowExecutionResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', workflowId: 'string', activityId: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': RespondActivityTaskCompletedByIdRequestSchema['~standard'] },
    response: { '~standard': RespondActivityTaskCompletedByIdResponseSchema['~standard'] },
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', workflowId: 'string', activityId: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': RespondActivityTaskFailedByIdRequestSchema['~standard'] },
    response: { '~standard': RespondActivityTaskFailedByIdResponseSchema['~standard'] },
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', workflowId: 'string', activityId: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': RecordActivityTaskHeartbeatByIdRequestSchema['~standard'] },
    response: { '~standard': RecordActivityTaskHeartbeatByIdResponseSchema['~standard'] },
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', workflowId: 'string', activityId: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': PauseActivityExecutionRequestSchema['~standard'] },
    response: { '~standard': PauseActivityExecutionResponseSchema['~standard'] },
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', workflowId: 'string', activityId: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': ResetActivityExecutionRequestSchema['~standard'] },
    response: { '~standard': ResetActivityExecutionResponseSchema['~standard'] },
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', workflowId: 'string', activityId: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': RespondActivityTaskCanceledByIdRequestSchema['~standard'] },
    response: { '~standard': RespondActivityTaskCanceledByIdResponseSchema['~standard'] },
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', workflowId: 'string', activityId: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': UnpauseActivityExecutionRequestSchema['~standard'] },
    response: { '~standard': UnpauseActivityExecutionResponseSchema['~standard'] },
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', workflowId: 'string', activityId: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': UpdateActivityExecutionOptionsRequestSchema['~standard'] },
    response: { '~standard': UpdateActivityExecutionOptionsResponseSchema['~standard'] },
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdPauseHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', workflowId: 'string' })['~standard'] },
  json: { '~standard': PauseWorkflowExecutionRequestSchema['~standard'] },
  response: { '~standard': PauseWorkflowExecutionResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', workflowId: 'string', signalName: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': SignalWithStartWorkflowExecutionRequestSchema['~standard'] },
    response: { '~standard': SignalWithStartWorkflowExecutionResponseSchema['~standard'] },
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdUnpauseHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', workflowId: 'string' })['~standard'] },
  json: { '~standard': UnpauseWorkflowExecutionRequestSchema['~standard'] },
  response: { '~standard': UnpauseWorkflowExecutionResponseSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', 'workflow_execution.workflow_id': 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': RequestCancelWorkflowExecutionRequestSchema['~standard'] },
    response: { '~standard': RequestCancelWorkflowExecutionResponseSchema['~standard'] },
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', 'workflow_execution.workflow_id': 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': ResetWorkflowExecutionRequestSchema['~standard'] },
    response: { '~standard': ResetWorkflowExecutionResponseSchema['~standard'] },
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        namespace: 'string',
        'workflow_execution.workflow_id': 'string',
        signalName: 'string',
      })['~standard'],
    },
    json: { '~standard': SignalWorkflowExecutionRequestSchema['~standard'] },
    response: { '~standard': SignalWorkflowExecutionResponseSchema['~standard'] },
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', 'workflow_execution.workflow_id': 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': TerminateWorkflowExecutionRequestSchema['~standard'] },
    response: { '~standard': TerminateWorkflowExecutionResponseSchema['~standard'] },
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', 'workflow_execution.workflow_id': 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': UpdateWorkflowExecutionOptionsRequestSchema['~standard'] },
    response: { '~standard': UpdateWorkflowExecutionOptionsResponseSchema['~standard'] },
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        namespace: 'string',
        'workflow_execution.workflow_id': 'string',
        'request.input.name': 'string',
      })['~standard'],
    },
    json: { '~standard': UpdateWorkflowExecutionRequestSchema['~standard'] },
    response: { '~standard': UpdateWorkflowExecutionResponseSchema['~standard'] },
  })

export const getApiV1NexusEndpointsHandler = defineHandler({
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nextPageToken?': 'string',
      'name?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListNexusEndpointsResponseSchema['~standard'] },
})

export const postApiV1NexusEndpointsHandler = defineHandler({
  json: { '~standard': CreateNexusEndpointRequestSchema['~standard'] },
  response: { '~standard': CreateNexusEndpointResponseSchema['~standard'] },
})

export const getApiV1NexusEndpointsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': GetNexusEndpointResponseSchema['~standard'] },
})

export const deleteApiV1NexusEndpointsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'version?': 'string' })['~standard'] },
  response: { '~standard': DeleteNexusEndpointResponseSchema['~standard'] },
})

export const postApiV1NexusEndpointsIdUpdateHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': UpdateNexusEndpointRequestSchema['~standard'] },
  response: { '~standard': UpdateNexusEndpointResponseSchema['~standard'] },
})

export const getApiV1SystemInfoHandler = defineHandler({
  response: { '~standard': GetSystemInfoResponseSchema['~standard'] },
})

export const getClusterHandler = defineHandler({
  response: { '~standard': GetClusterInfoResponseSchema['~standard'] },
})

export const getClusterNamespacesHandler = defineHandler({
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nextPageToken?': 'string',
      'namespaceFilter.includeDeleted?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': ListNamespacesResponseSchema['~standard'] },
})

export const postClusterNamespacesHandler = defineHandler({
  json: { '~standard': RegisterNamespaceRequestSchema['~standard'] },
  response: { '~standard': RegisterNamespaceResponseSchema['~standard'] },
})

export const getClusterNamespacesNamespaceHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'id?': 'string',
      'weakConsistency?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': DescribeNamespaceResponseSchema['~standard'] },
})

export const getClusterNamespacesNamespaceSearchAttributesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  response: { '~standard': ListSearchAttributesResponseSchema['~standard'] },
})

export const postClusterNamespacesNamespaceUpdateHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  json: { '~standard': UpdateNamespaceRequestSchema['~standard'] },
  response: { '~standard': UpdateNamespaceResponseSchema['~standard'] },
})

export const getClusterNexusEndpointsHandler = defineHandler({
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nextPageToken?': 'string',
      'name?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListNexusEndpointsResponseSchema['~standard'] },
})

export const postClusterNexusEndpointsHandler = defineHandler({
  json: { '~standard': CreateNexusEndpointRequestSchema['~standard'] },
  response: { '~standard': CreateNexusEndpointResponseSchema['~standard'] },
})

export const getClusterNexusEndpointsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': GetNexusEndpointResponseSchema['~standard'] },
})

export const deleteClusterNexusEndpointsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'version?': 'string' })['~standard'] },
  response: { '~standard': DeleteNexusEndpointResponseSchema['~standard'] },
})

export const postClusterNexusEndpointsIdUpdateHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': UpdateNexusEndpointRequestSchema['~standard'] },
  response: { '~standard': UpdateNexusEndpointResponseSchema['~standard'] },
})

export const getNamespacesNamespaceActivitiesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nextPageToken?': 'string',
      'query?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListActivityExecutionsResponseSchema['~standard'] },
})

export const postNamespacesNamespaceActivitiesDeprecatedPauseHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  json: { '~standard': PauseActivityRequestSchema['~standard'] },
  response: { '~standard': PauseActivityResponseSchema['~standard'] },
})

export const postNamespacesNamespaceActivitiesDeprecatedResetHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  json: { '~standard': ResetActivityRequestSchema['~standard'] },
  response: { '~standard': ResetActivityResponseSchema['~standard'] },
})

export const postNamespacesNamespaceActivitiesDeprecatedUnpauseHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  json: { '~standard': UnpauseActivityRequestSchema['~standard'] },
  response: { '~standard': UnpauseActivityResponseSchema['~standard'] },
})

export const postNamespacesNamespaceActivitiesDeprecatedUpdateOptionsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  json: { '~standard': UpdateActivityOptionsRequestSchema['~standard'] },
  response: { '~standard': UpdateActivityOptionsResponseSchema['~standard'] },
})

export const getNamespacesNamespaceActivitiesActivityIdHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', activityId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'runId?': 'string',
      'includeInput?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeOutcome?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'longPollToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeActivityExecutionResponseSchema['~standard'] },
})

export const postNamespacesNamespaceActivitiesActivityIdHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', activityId: 'string' })['~standard'] },
  json: { '~standard': StartActivityExecutionRequestSchema['~standard'] },
  response: { '~standard': StartActivityExecutionResponseSchema['~standard'] },
})

export const postNamespacesNamespaceActivitiesActivityIdCancelHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', activityId: 'string' })['~standard'] },
  json: { '~standard': RequestCancelActivityExecutionRequestSchema['~standard'] },
  response: { '~standard': RequestCancelActivityExecutionResponseSchema['~standard'] },
})

export const postNamespacesNamespaceActivitiesActivityIdCompleteHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', activityId: 'string' })['~standard'] },
  json: { '~standard': RespondActivityTaskCompletedByIdRequestSchema['~standard'] },
  response: { '~standard': RespondActivityTaskCompletedByIdResponseSchema['~standard'] },
})

export const postNamespacesNamespaceActivitiesActivityIdFailHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', activityId: 'string' })['~standard'] },
  json: { '~standard': RespondActivityTaskFailedByIdRequestSchema['~standard'] },
  response: { '~standard': RespondActivityTaskFailedByIdResponseSchema['~standard'] },
})

export const postNamespacesNamespaceActivitiesActivityIdHeartbeatHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', activityId: 'string' })['~standard'] },
  json: { '~standard': RecordActivityTaskHeartbeatByIdRequestSchema['~standard'] },
  response: { '~standard': RecordActivityTaskHeartbeatByIdResponseSchema['~standard'] },
})

export const getNamespacesNamespaceActivitiesActivityIdOutcomeHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', activityId: 'string' })['~standard'] },
  query: { '~standard': type({ 'runId?': 'string' })['~standard'] },
  response: { '~standard': PollActivityExecutionResponseSchema['~standard'] },
})

export const postNamespacesNamespaceActivitiesActivityIdPauseHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', activityId: 'string' })['~standard'] },
  json: { '~standard': PauseActivityExecutionRequestSchema['~standard'] },
  response: { '~standard': PauseActivityExecutionResponseSchema['~standard'] },
})

export const postNamespacesNamespaceActivitiesActivityIdResetHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', activityId: 'string' })['~standard'] },
  json: { '~standard': ResetActivityExecutionRequestSchema['~standard'] },
  response: { '~standard': ResetActivityExecutionResponseSchema['~standard'] },
})

export const postNamespacesNamespaceActivitiesActivityIdResolveAsCanceledHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', activityId: 'string' })['~standard'] },
  json: { '~standard': RespondActivityTaskCanceledByIdRequestSchema['~standard'] },
  response: { '~standard': RespondActivityTaskCanceledByIdResponseSchema['~standard'] },
})

export const postNamespacesNamespaceActivitiesActivityIdTerminateHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', activityId: 'string' })['~standard'] },
  json: { '~standard': TerminateActivityExecutionRequestSchema['~standard'] },
  response: { '~standard': TerminateActivityExecutionResponseSchema['~standard'] },
})

export const postNamespacesNamespaceActivitiesActivityIdUnpauseHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', activityId: 'string' })['~standard'] },
  json: { '~standard': UnpauseActivityExecutionRequestSchema['~standard'] },
  response: { '~standard': UnpauseActivityExecutionResponseSchema['~standard'] },
})

export const postNamespacesNamespaceActivitiesActivityIdUpdateOptionsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', activityId: 'string' })['~standard'] },
  json: { '~standard': UpdateActivityExecutionOptionsRequestSchema['~standard'] },
  response: { '~standard': UpdateActivityExecutionOptionsResponseSchema['~standard'] },
})

export const postNamespacesNamespaceActivityCompleteHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  json: { '~standard': RespondActivityTaskCompletedRequestSchema['~standard'] },
  response: { '~standard': RespondActivityTaskCompletedResponseSchema['~standard'] },
})

export const getNamespacesNamespaceActivityCountHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'query?': 'string' })['~standard'] },
  response: { '~standard': CountActivityExecutionsResponseSchema['~standard'] },
})

export const postNamespacesNamespaceActivityFailHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  json: { '~standard': RespondActivityTaskFailedRequestSchema['~standard'] },
  response: { '~standard': RespondActivityTaskFailedResponseSchema['~standard'] },
})

export const postNamespacesNamespaceActivityHeartbeatHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  json: { '~standard': RecordActivityTaskHeartbeatRequestSchema['~standard'] },
  response: { '~standard': RecordActivityTaskHeartbeatResponseSchema['~standard'] },
})

export const postNamespacesNamespaceActivityResolveAsCanceledHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  json: { '~standard': RespondActivityTaskCanceledRequestSchema['~standard'] },
  response: { '~standard': RespondActivityTaskCanceledResponseSchema['~standard'] },
})

export const getNamespacesNamespaceArchivedWorkflowsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nextPageToken?': 'string',
      'query?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListArchivedWorkflowExecutionsResponseSchema['~standard'] },
})

export const getNamespacesNamespaceBatchOperationsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nextPageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListBatchOperationsResponseSchema['~standard'] },
})

export const getNamespacesNamespaceBatchOperationsJobIdHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', jobId: 'string' })['~standard'] },
  response: { '~standard': DescribeBatchOperationResponseSchema['~standard'] },
})

export const postNamespacesNamespaceBatchOperationsJobIdHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', jobId: 'string' })['~standard'] },
  json: { '~standard': StartBatchOperationRequestSchema['~standard'] },
  response: { '~standard': StartBatchOperationResponseSchema['~standard'] },
})

export const postNamespacesNamespaceBatchOperationsJobIdStopHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', jobId: 'string' })['~standard'] },
  json: { '~standard': StopBatchOperationRequestSchema['~standard'] },
  response: { '~standard': StopBatchOperationResponseSchema['~standard'] },
})

export const postNamespacesNamespaceCurrentDeploymentDeploymentSeriesNameHandler = defineHandler({
  param: {
    '~standard': type({ namespace: 'string', 'deployment.series_name': 'string' })['~standard'],
  },
  json: { '~standard': SetCurrentDeploymentRequestSchema['~standard'] },
  response: { '~standard': SetCurrentDeploymentResponseSchema['~standard'] },
})

export const getNamespacesNamespaceCurrentDeploymentSeriesNameHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', seriesName: 'string' })['~standard'] },
  response: { '~standard': GetCurrentDeploymentResponseSchema['~standard'] },
})

export const getNamespacesNamespaceDeploymentsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nextPageToken?': 'string',
      'seriesName?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDeploymentsResponseSchema['~standard'] },
})

export const getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        namespace: 'string',
        'deployment.series_name': 'string',
        'deployment.build_id': 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({ 'deployment.seriesName?': 'string', 'deployment.buildId?': 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': DescribeDeploymentResponseSchema['~standard'] },
  })

export const getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityHandler =
  defineHandler({
    param: {
      '~standard': type({
        namespace: 'string',
        'deployment.series_name': 'string',
        'deployment.build_id': 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({ 'deployment.seriesName?': 'string', 'deployment.buildId?': 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': GetDeploymentReachabilityResponseSchema['~standard'] },
  })

export const getNamespacesNamespaceNexusOperationCountHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'query?': 'string' })['~standard'] },
  response: { '~standard': CountNexusOperationExecutionsResponseSchema['~standard'] },
})

export const getNamespacesNamespaceNexusOperationsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nextPageToken?': 'string',
      'query?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListNexusOperationExecutionsResponseSchema['~standard'] },
})

export const getNamespacesNamespaceNexusOperationsOperationIdHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', operationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'runId?': 'string',
      'includeInput?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeOutcome?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'longPollToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeNexusOperationExecutionResponseSchema['~standard'] },
})

export const postNamespacesNamespaceNexusOperationsOperationIdHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', operationId: 'string' })['~standard'] },
  json: { '~standard': StartNexusOperationExecutionRequestSchema['~standard'] },
  response: { '~standard': StartNexusOperationExecutionResponseSchema['~standard'] },
})

export const postNamespacesNamespaceNexusOperationsOperationIdCancelHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', operationId: 'string' })['~standard'] },
  json: { '~standard': RequestCancelNexusOperationExecutionRequestSchema['~standard'] },
  response: { '~standard': RequestCancelNexusOperationExecutionResponseSchema['~standard'] },
})

export const getNamespacesNamespaceNexusOperationsOperationIdPollHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', operationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'runId?': 'string',
      'waitStage?':
        "'NEXUS_OPERATION_WAIT_STAGE_UNSPECIFIED' | 'NEXUS_OPERATION_WAIT_STAGE_STARTED' | 'NEXUS_OPERATION_WAIT_STAGE_CLOSED'",
    })['~standard'],
  },
  response: { '~standard': PollNexusOperationExecutionResponseSchema['~standard'] },
})

export const postNamespacesNamespaceNexusOperationsOperationIdTerminateHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', operationId: 'string' })['~standard'] },
  json: { '~standard': TerminateNexusOperationExecutionRequestSchema['~standard'] },
  response: { '~standard': TerminateNexusOperationExecutionResponseSchema['~standard'] },
})

export const getNamespacesNamespaceScheduleCountHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'query?': 'string' })['~standard'] },
  response: { '~standard': CountSchedulesResponseSchema['~standard'] },
})

export const getNamespacesNamespaceSchedulesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'maximumPageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nextPageToken?': 'string',
      'query?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSchedulesResponseSchema['~standard'] },
})

export const getNamespacesNamespaceSchedulesScheduleIdHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', scheduleId: 'string' })['~standard'] },
  response: { '~standard': DescribeScheduleResponseSchema['~standard'] },
})

export const postNamespacesNamespaceSchedulesScheduleIdHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', scheduleId: 'string' })['~standard'] },
  json: { '~standard': CreateScheduleRequestSchema['~standard'] },
  response: { '~standard': CreateScheduleResponseSchema['~standard'] },
})

export const deleteNamespacesNamespaceSchedulesScheduleIdHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', scheduleId: 'string' })['~standard'] },
  query: { '~standard': type({ 'identity?': 'string' })['~standard'] },
  response: { '~standard': DeleteScheduleResponseSchema['~standard'] },
})

export const getNamespacesNamespaceSchedulesScheduleIdMatchingTimesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', scheduleId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': ListScheduleMatchingTimesResponseSchema['~standard'] },
})

export const postNamespacesNamespaceSchedulesScheduleIdPatchHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', scheduleId: 'string' })['~standard'] },
  json: { '~standard': PatchScheduleRequestSchema['~standard'] },
  response: { '~standard': PatchScheduleResponseSchema['~standard'] },
})

export const postNamespacesNamespaceSchedulesScheduleIdUpdateHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', scheduleId: 'string' })['~standard'] },
  json: { '~standard': UpdateScheduleRequestSchema['~standard'] },
  response: { '~standard': UpdateScheduleResponseSchema['~standard'] },
})

export const postNamespacesNamespaceTaskQueuesTaskQueueUpdateConfigHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', taskQueue: 'string' })['~standard'] },
  json: { '~standard': UpdateTaskQueueConfigRequestSchema['~standard'] },
  response: { '~standard': UpdateTaskQueueConfigResponseSchema['~standard'] },
})

export const getNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityHandler =
  defineHandler({
    param: { '~standard': type({ namespace: 'string', taskQueue: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'maxSets?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    response: { '~standard': GetWorkerBuildIdCompatibilityResponseSchema['~standard'] },
  })

export const getNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', taskQueue: 'string' })['~standard'] },
  response: { '~standard': GetWorkerVersioningRulesResponseSchema['~standard'] },
})

export const getNamespacesNamespaceTaskQueuesTaskQueueNameHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', 'task_queue.name': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'taskQueue.name?': 'string',
      'taskQueue.kind?':
        "'TASK_QUEUE_KIND_UNSPECIFIED' | 'TASK_QUEUE_KIND_NORMAL' | 'TASK_QUEUE_KIND_STICKY' | 'TASK_QUEUE_KIND_WORKER_COMMANDS'",
      'taskQueue.normalName?': 'string',
      'taskQueueType?':
        "'TASK_QUEUE_TYPE_UNSPECIFIED' | 'TASK_QUEUE_TYPE_WORKFLOW' | 'TASK_QUEUE_TYPE_ACTIVITY' | 'TASK_QUEUE_TYPE_NEXUS'",
      'reportStats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'reportConfig?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeTaskQueueStatus?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'apiMode?': "'DESCRIBE_TASK_QUEUE_MODE_UNSPECIFIED' | 'DESCRIBE_TASK_QUEUE_MODE_ENHANCED'",
      'versions.buildIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'versions.unversioned?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'versions.allActive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'taskQueueTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'TASK_QUEUE_TYPE_UNSPECIFIED' | 'TASK_QUEUE_TYPE_WORKFLOW' | 'TASK_QUEUE_TYPE_ACTIVITY' | 'TASK_QUEUE_TYPE_NEXUS'",
        ).array(),
      ),
      'reportPollers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'reportTaskReachability?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': DescribeTaskQueueResponseSchema['~standard'] },
})

export const postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', 'deployment_version.deployment_name': 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': CreateWorkerDeploymentVersionRequestSchema['~standard'] },
    response: { '~standard': CreateWorkerDeploymentVersionResponseSchema['~standard'] },
  })

export const getNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        namespace: 'string',
        'deployment_version.deployment_name': 'string',
        'deployment_version.build_id': 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'version?': 'string',
        'deploymentVersion.buildId?': 'string',
        'deploymentVersion.deploymentName?': 'string',
        'reportTaskQueueStats?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      })['~standard'],
    },
    response: { '~standard': DescribeWorkerDeploymentVersionResponseSchema['~standard'] },
  })

export const deleteNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        namespace: 'string',
        'deployment_version.deployment_name': 'string',
        'deployment_version.build_id': 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'version?': 'string',
        'deploymentVersion.buildId?': 'string',
        'deploymentVersion.deploymentName?': 'string',
        'skipDrainage?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'identity?': 'string',
      })['~standard'],
    },
    response: { '~standard': DeleteWorkerDeploymentVersionResponseSchema['~standard'] },
  })

export const postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigHandler =
  defineHandler({
    param: {
      '~standard': type({
        namespace: 'string',
        'deployment_version.deployment_name': 'string',
        'deployment_version.build_id': 'string',
      })['~standard'],
    },
    json: { '~standard': UpdateWorkerDeploymentVersionComputeConfigRequestSchema['~standard'] },
    response: {
      '~standard': UpdateWorkerDeploymentVersionComputeConfigResponseSchema['~standard'],
    },
  })

export const postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataHandler =
  defineHandler({
    param: {
      '~standard': type({
        namespace: 'string',
        'deployment_version.deployment_name': 'string',
        'deployment_version.build_id': 'string',
      })['~standard'],
    },
    json: { '~standard': UpdateWorkerDeploymentVersionMetadataRequestSchema['~standard'] },
    response: { '~standard': UpdateWorkerDeploymentVersionMetadataResponseSchema['~standard'] },
  })

export const postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigHandler =
  defineHandler({
    param: {
      '~standard': type({
        namespace: 'string',
        'deployment_version.deployment_name': 'string',
        'deployment_version.build_id': 'string',
      })['~standard'],
    },
    json: { '~standard': ValidateWorkerDeploymentVersionComputeConfigRequestSchema['~standard'] },
    response: {
      '~standard': ValidateWorkerDeploymentVersionComputeConfigResponseSchema['~standard'],
    },
  })

export const getNamespacesNamespaceWorkerDeploymentsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nextPageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListWorkerDeploymentsResponseSchema['~standard'] },
})

export const getNamespacesNamespaceWorkerDeploymentsDeploymentNameHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', deploymentName: 'string' })['~standard'] },
  response: { '~standard': DescribeWorkerDeploymentResponseSchema['~standard'] },
})

export const postNamespacesNamespaceWorkerDeploymentsDeploymentNameHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', deploymentName: 'string' })['~standard'] },
  json: { '~standard': CreateWorkerDeploymentRequestSchema['~standard'] },
  response: { '~standard': CreateWorkerDeploymentResponseSchema['~standard'] },
})

export const deleteNamespacesNamespaceWorkerDeploymentsDeploymentNameHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', deploymentName: 'string' })['~standard'] },
  query: { '~standard': type({ 'identity?': 'string' })['~standard'] },
  response: { '~standard': DeleteWorkerDeploymentResponseSchema['~standard'] },
})

export const postNamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionHandler =
  defineHandler({
    param: { '~standard': type({ namespace: 'string', deploymentName: 'string' })['~standard'] },
    json: { '~standard': SetWorkerDeploymentCurrentVersionRequestSchema['~standard'] },
    response: { '~standard': SetWorkerDeploymentCurrentVersionResponseSchema['~standard'] },
  })

export const postNamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerHandler =
  defineHandler({
    param: { '~standard': type({ namespace: 'string', deploymentName: 'string' })['~standard'] },
    json: { '~standard': SetWorkerDeploymentManagerRequestSchema['~standard'] },
    response: { '~standard': SetWorkerDeploymentManagerResponseSchema['~standard'] },
  })

export const postNamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionHandler =
  defineHandler({
    param: { '~standard': type({ namespace: 'string', deploymentName: 'string' })['~standard'] },
    json: { '~standard': SetWorkerDeploymentRampingVersionRequestSchema['~standard'] },
    response: { '~standard': SetWorkerDeploymentRampingVersionResponseSchema['~standard'] },
  })

export const getNamespacesNamespaceWorkerTaskReachabilityHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'buildIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'taskQueues?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'reachability?':
        "'TASK_REACHABILITY_UNSPECIFIED' | 'TASK_REACHABILITY_NEW_WORKFLOWS' | 'TASK_REACHABILITY_EXISTING_WORKFLOWS' | 'TASK_REACHABILITY_OPEN_WORKFLOWS' | 'TASK_REACHABILITY_CLOSED_WORKFLOWS'",
    })['~standard'],
  },
  response: { '~standard': GetWorkerTaskReachabilityResponseSchema['~standard'] },
})

export const getNamespacesNamespaceWorkersHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nextPageToken?': 'string',
      'query?': 'string',
      'includeSystemWorkers?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': ListWorkersResponseSchema['~standard'] },
})

export const getNamespacesNamespaceWorkersDescribeWorkerInstanceKeyHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', workerInstanceKey: 'string' })['~standard'] },
  response: { '~standard': DescribeWorkerResponseSchema['~standard'] },
})

export const postNamespacesNamespaceWorkersFetchConfigHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  json: { '~standard': FetchWorkerConfigRequestSchema['~standard'] },
  response: { '~standard': FetchWorkerConfigResponseSchema['~standard'] },
})

export const postNamespacesNamespaceWorkersHeartbeatHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  json: { '~standard': RecordWorkerHeartbeatRequestSchema['~standard'] },
  response: { '~standard': RecordWorkerHeartbeatResponseSchema['~standard'] },
})

export const postNamespacesNamespaceWorkersUpdateConfigHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  json: { '~standard': UpdateWorkerConfigRequestSchema['~standard'] },
  response: { '~standard': UpdateWorkerConfigResponseSchema['~standard'] },
})

export const getNamespacesNamespaceWorkflowCountHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'query?': 'string' })['~standard'] },
  response: { '~standard': CountWorkflowExecutionsResponseSchema['~standard'] },
})

export const getNamespacesNamespaceWorkflowRulesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'nextPageToken?': 'string' })['~standard'] },
  response: { '~standard': ListWorkflowRulesResponseSchema['~standard'] },
})

export const postNamespacesNamespaceWorkflowRulesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  json: { '~standard': CreateWorkflowRuleRequestSchema['~standard'] },
  response: { '~standard': CreateWorkflowRuleResponseSchema['~standard'] },
})

export const getNamespacesNamespaceWorkflowRulesRuleIdHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', ruleId: 'string' })['~standard'] },
  response: { '~standard': DescribeWorkflowRuleResponseSchema['~standard'] },
})

export const deleteNamespacesNamespaceWorkflowRulesRuleIdHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', ruleId: 'string' })['~standard'] },
  response: { '~standard': DeleteWorkflowRuleResponseSchema['~standard'] },
})

export const getNamespacesNamespaceWorkflowsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nextPageToken?': 'string',
      'query?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListWorkflowExecutionsResponseSchema['~standard'] },
})

export const getNamespacesNamespaceWorkflowsExecutionWorkflowIdHandler = defineHandler({
  param: {
    '~standard': type({ namespace: 'string', 'execution.workflow_id': 'string' })['~standard'],
  },
  query: {
    '~standard': type({ 'execution.workflowId?': 'string', 'execution.runId?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': DescribeWorkflowExecutionResponseSchema['~standard'] },
})

export const getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryHandler = defineHandler({
  param: {
    '~standard': type({ namespace: 'string', 'execution.workflow_id': 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'execution.workflowId?': 'string',
      'execution.runId?': 'string',
      'maximumPageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nextPageToken?': 'string',
      'waitNewEvent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'historyEventFilterType?':
        "'HISTORY_EVENT_FILTER_TYPE_UNSPECIFIED' | 'HISTORY_EVENT_FILTER_TYPE_ALL_EVENT' | 'HISTORY_EVENT_FILTER_TYPE_CLOSE_EVENT'",
      'skipArchival?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetWorkflowExecutionHistoryResponseSchema['~standard'] },
})

export const getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', 'execution.workflow_id': 'string' })['~standard'],
    },
    query: {
      '~standard': type({
        'execution.workflowId?': 'string',
        'execution.runId?': 'string',
        'maximumPageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'nextPageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': GetWorkflowExecutionHistoryReverseResponseSchema['~standard'] },
  })

export const postNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeHandler =
  defineHandler({
    param: {
      '~standard': type({
        namespace: 'string',
        'execution.workflow_id': 'string',
        'query.query_type': 'string',
      })['~standard'],
    },
    json: { '~standard': QueryWorkflowRequestSchema['~standard'] },
    response: { '~standard': QueryWorkflowResponseSchema['~standard'] },
  })

export const postNamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleHandler = defineHandler({
  param: {
    '~standard': type({ namespace: 'string', 'execution.workflow_id': 'string' })['~standard'],
  },
  json: { '~standard': TriggerWorkflowRuleRequestSchema['~standard'] },
  response: { '~standard': TriggerWorkflowRuleResponseSchema['~standard'] },
})

export const postNamespacesNamespaceWorkflowsWorkflowIdHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', workflowId: 'string' })['~standard'] },
  json: { '~standard': StartWorkflowExecutionRequestSchema['~standard'] },
  response: { '~standard': StartWorkflowExecutionResponseSchema['~standard'] },
})

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', workflowId: 'string', activityId: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': RespondActivityTaskCompletedByIdRequestSchema['~standard'] },
    response: { '~standard': RespondActivityTaskCompletedByIdResponseSchema['~standard'] },
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', workflowId: 'string', activityId: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': RespondActivityTaskFailedByIdRequestSchema['~standard'] },
    response: { '~standard': RespondActivityTaskFailedByIdResponseSchema['~standard'] },
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', workflowId: 'string', activityId: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': RecordActivityTaskHeartbeatByIdRequestSchema['~standard'] },
    response: { '~standard': RecordActivityTaskHeartbeatByIdResponseSchema['~standard'] },
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', workflowId: 'string', activityId: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': PauseActivityExecutionRequestSchema['~standard'] },
    response: { '~standard': PauseActivityExecutionResponseSchema['~standard'] },
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', workflowId: 'string', activityId: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': ResetActivityExecutionRequestSchema['~standard'] },
    response: { '~standard': ResetActivityExecutionResponseSchema['~standard'] },
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', workflowId: 'string', activityId: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': RespondActivityTaskCanceledByIdRequestSchema['~standard'] },
    response: { '~standard': RespondActivityTaskCanceledByIdResponseSchema['~standard'] },
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', workflowId: 'string', activityId: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': UnpauseActivityExecutionRequestSchema['~standard'] },
    response: { '~standard': UnpauseActivityExecutionResponseSchema['~standard'] },
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', workflowId: 'string', activityId: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': UpdateActivityExecutionOptionsRequestSchema['~standard'] },
    response: { '~standard': UpdateActivityExecutionOptionsResponseSchema['~standard'] },
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdPauseHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', workflowId: 'string' })['~standard'] },
  json: { '~standard': PauseWorkflowExecutionRequestSchema['~standard'] },
  response: { '~standard': PauseWorkflowExecutionResponseSchema['~standard'] },
})

export const postNamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', workflowId: 'string', signalName: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': SignalWithStartWorkflowExecutionRequestSchema['~standard'] },
    response: { '~standard': SignalWithStartWorkflowExecutionResponseSchema['~standard'] },
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdUnpauseHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', workflowId: 'string' })['~standard'] },
  json: { '~standard': UnpauseWorkflowExecutionRequestSchema['~standard'] },
  response: { '~standard': UnpauseWorkflowExecutionResponseSchema['~standard'] },
})

export const postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', 'workflow_execution.workflow_id': 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': RequestCancelWorkflowExecutionRequestSchema['~standard'] },
    response: { '~standard': RequestCancelWorkflowExecutionResponseSchema['~standard'] },
  })

export const postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', 'workflow_execution.workflow_id': 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': ResetWorkflowExecutionRequestSchema['~standard'] },
    response: { '~standard': ResetWorkflowExecutionResponseSchema['~standard'] },
  })

export const postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        namespace: 'string',
        'workflow_execution.workflow_id': 'string',
        signalName: 'string',
      })['~standard'],
    },
    json: { '~standard': SignalWorkflowExecutionRequestSchema['~standard'] },
    response: { '~standard': SignalWorkflowExecutionResponseSchema['~standard'] },
  })

export const postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', 'workflow_execution.workflow_id': 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': TerminateWorkflowExecutionRequestSchema['~standard'] },
    response: { '~standard': TerminateWorkflowExecutionResponseSchema['~standard'] },
  })

export const postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsHandler =
  defineHandler({
    param: {
      '~standard': type({ namespace: 'string', 'workflow_execution.workflow_id': 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': UpdateWorkflowExecutionOptionsRequestSchema['~standard'] },
    response: { '~standard': UpdateWorkflowExecutionOptionsResponseSchema['~standard'] },
  })

export const postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        namespace: 'string',
        'workflow_execution.workflow_id': 'string',
        'request.input.name': 'string',
      })['~standard'],
    },
    json: { '~standard': UpdateWorkflowExecutionRequestSchema['~standard'] },
    response: { '~standard': UpdateWorkflowExecutionResponseSchema['~standard'] },
  })

export const getSystemInfoHandler = defineHandler({
  response: { '~standard': GetSystemInfoResponseSchema['~standard'] },
})
