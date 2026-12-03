import { Type, type Static } from 'typebox'

export const ActivityTypeSchema = Type.Object(
  { name: Type.Optional(Type.String()) },
  {
    ref: 'ActivityType',
    description:
      'Represents the identifier used by a activity author to define the activity. Typically, the\n name of a function. This is sometimes referred to as the activity\'s "name"',
  },
)

export type ActivityType = Static<typeof ActivityTypeSchema>

export const RetryPolicySchema = Type.Object(
  {
    initialInterval: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Interval of the first retry. If retryBackoffCoefficient is 1.0 then it is used for all retries.',
      }),
    ),
    backoffCoefficient: Type.Optional(
      Type.Number({
        description:
          'Coefficient used to calculate the next retry interval.\n The next retry interval is previous interval multiplied by the coefficient.\n Must be 1 or larger.',
      }),
    ),
    maximumInterval: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Maximum interval between retries. Exponential backoff leads to interval increase.\n This value is the cap of the increase. Default is 100x of the initial interval.',
      }),
    ),
    maximumAttempts: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of attempts. When exceeded the retries stop even if not expired yet.\n 1 disables retries. 0 means unlimited (up to the timeouts)',
      }),
    ),
    nonRetryableErrorTypes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Non-Retryable errors types. Will stop retrying if the error type matches this list. Note that\n this is not a substring match, the error *type* (not message) must match exactly.',
      }),
    ),
  },
  {
    ref: 'RetryPolicy',
    description: 'How retries ought to be handled, usable by both workflows and activities',
  },
)

export type RetryPolicy = Static<typeof RetryPolicySchema>

export const PayloadSchema = Type.Any({
  ref: 'Payload',
  description:
    'Represents some binary (byte array) data (ex: activity input parameters or workflow result) with\n metadata which describes this binary data (format, encoding, encryption, etc). Serialization\n of the data may be user-defined.',
})

export type Payload = Static<typeof PayloadSchema>

export const PayloadsSchema = Type.Object(
  { payloads: Type.Optional(Type.Array(PayloadSchema)) },
  { ref: 'Payloads', description: 'See `Payload`' },
)

export type Payloads = Static<typeof PayloadsSchema>

export const ApplicationFailureInfoSchema = Type.Object(
  {
    type: Type.Optional(Type.String()),
    nonRetryable: Type.Optional(Type.Boolean()),
    details: Type.Optional(PayloadsSchema),
    nextRetryDelay: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'next_retry_delay can be used by the client to override the activity\n retry interval calculated by the retry policy. Retry attempts will\n still be subject to the maximum retries limit and total time limit\n defined by the policy.',
      }),
    ),
    category: Type.Optional(
      Type.Union([
        Type.Literal('APPLICATION_ERROR_CATEGORY_UNSPECIFIED'),
        Type.Literal('APPLICATION_ERROR_CATEGORY_BENIGN'),
      ]),
    ),
  },
  { ref: 'ApplicationFailureInfo' },
)

export type ApplicationFailureInfo = Static<typeof ApplicationFailureInfoSchema>

export const TimeoutFailureInfoSchema = Type.Object(
  {
    timeoutType: Type.Optional(
      Type.Union([
        Type.Literal('TIMEOUT_TYPE_UNSPECIFIED'),
        Type.Literal('TIMEOUT_TYPE_START_TO_CLOSE'),
        Type.Literal('TIMEOUT_TYPE_SCHEDULE_TO_START'),
        Type.Literal('TIMEOUT_TYPE_SCHEDULE_TO_CLOSE'),
        Type.Literal('TIMEOUT_TYPE_HEARTBEAT'),
      ]),
    ),
    lastHeartbeatDetails: Type.Optional(PayloadsSchema),
  },
  { ref: 'TimeoutFailureInfo' },
)

export type TimeoutFailureInfo = Static<typeof TimeoutFailureInfoSchema>

export const CanceledFailureInfoSchema = Type.Object(
  {
    details: Type.Optional(PayloadsSchema),
    identity: Type.Optional(
      Type.String({
        description: 'The identity of the worker or client that requested the cancellation.',
      }),
    ),
  },
  { ref: 'CanceledFailureInfo' },
)

export type CanceledFailureInfo = Static<typeof CanceledFailureInfoSchema>

export const TerminatedFailureInfoSchema = Type.Object(
  {
    identity: Type.Optional(
      Type.String({
        description: 'The identity of the worker or client that requested the termination.',
      }),
    ),
  },
  { ref: 'TerminatedFailureInfo' },
)

export type TerminatedFailureInfo = Static<typeof TerminatedFailureInfoSchema>

export const ServerFailureInfoSchema = Type.Object(
  { nonRetryable: Type.Optional(Type.Boolean()) },
  { ref: 'ServerFailureInfo' },
)

export type ServerFailureInfo = Static<typeof ServerFailureInfoSchema>

export const ResetWorkflowFailureInfoSchema = Type.Object(
  { lastHeartbeatDetails: Type.Optional(PayloadsSchema) },
  { ref: 'ResetWorkflowFailureInfo' },
)

export type ResetWorkflowFailureInfo = Static<typeof ResetWorkflowFailureInfoSchema>

export const ActivityFailureInfoSchema = Type.Object(
  {
    scheduledEventId: Type.Optional(Type.String()),
    startedEventId: Type.Optional(Type.String()),
    identity: Type.Optional(Type.String()),
    activityType: Type.Optional(ActivityTypeSchema),
    activityId: Type.Optional(Type.String()),
    retryState: Type.Optional(
      Type.Union([
        Type.Literal('RETRY_STATE_UNSPECIFIED'),
        Type.Literal('RETRY_STATE_IN_PROGRESS'),
        Type.Literal('RETRY_STATE_NON_RETRYABLE_FAILURE'),
        Type.Literal('RETRY_STATE_TIMEOUT'),
        Type.Literal('RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED'),
        Type.Literal('RETRY_STATE_RETRY_POLICY_NOT_SET'),
        Type.Literal('RETRY_STATE_INTERNAL_SERVER_ERROR'),
        Type.Literal('RETRY_STATE_CANCEL_REQUESTED'),
      ]),
    ),
  },
  { ref: 'ActivityFailureInfo' },
)

export type ActivityFailureInfo = Static<typeof ActivityFailureInfoSchema>

export const WorkflowExecutionSchema = Type.Object(
  { workflowId: Type.Optional(Type.String()), runId: Type.Optional(Type.String()) },
  {
    ref: 'WorkflowExecution',
    description:
      'Identifies a specific workflow within a namespace. Practically speaking, because run_id is a\n uuid, a workflow execution is globally unique. Note that many commands allow specifying an empty\n run id as a way of saying "target the latest run of the workflow".',
  },
)

export type WorkflowExecution = Static<typeof WorkflowExecutionSchema>

export const WorkflowTypeSchema = Type.Object(
  { name: Type.Optional(Type.String()) },
  {
    ref: 'WorkflowType',
    description:
      'Represents the identifier used by a workflow author to define the workflow. Typically, the\n name of a function. This is sometimes referred to as the workflow\'s "name"',
  },
)

export type WorkflowType = Static<typeof WorkflowTypeSchema>

export const ChildWorkflowExecutionFailureInfoSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    workflowExecution: Type.Optional(WorkflowExecutionSchema),
    workflowType: Type.Optional(WorkflowTypeSchema),
    initiatedEventId: Type.Optional(Type.String()),
    startedEventId: Type.Optional(Type.String()),
    retryState: Type.Optional(
      Type.Union([
        Type.Literal('RETRY_STATE_UNSPECIFIED'),
        Type.Literal('RETRY_STATE_IN_PROGRESS'),
        Type.Literal('RETRY_STATE_NON_RETRYABLE_FAILURE'),
        Type.Literal('RETRY_STATE_TIMEOUT'),
        Type.Literal('RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED'),
        Type.Literal('RETRY_STATE_RETRY_POLICY_NOT_SET'),
        Type.Literal('RETRY_STATE_INTERNAL_SERVER_ERROR'),
        Type.Literal('RETRY_STATE_CANCEL_REQUESTED'),
      ]),
    ),
  },
  { ref: 'ChildWorkflowExecutionFailureInfo' },
)

export type ChildWorkflowExecutionFailureInfo = Static<
  typeof ChildWorkflowExecutionFailureInfoSchema
>

export const NexusOperationFailureInfoSchema = Type.Object(
  {
    scheduledEventId: Type.Optional(
      Type.String({ description: 'The NexusOperationScheduled event ID.' }),
    ),
    endpoint: Type.Optional(Type.String({ description: 'Endpoint name.' })),
    service: Type.Optional(Type.String({ description: 'Service name.' })),
    operation: Type.Optional(Type.String({ description: 'Operation name.' })),
    operationId: Type.Optional(
      Type.String({
        description:
          'Operation ID - may be empty if the operation completed synchronously.\n\n Deprecated. Renamed to operation_token.',
      }),
    ),
    operationToken: Type.Optional(
      Type.String({
        description: 'Operation token - may be empty if the operation completed synchronously.',
      }),
    ),
  },
  {
    ref: 'NexusOperationFailureInfo',
    description:
      'Representation of the Temporal SDK NexusOperationError object that is returned to workflow callers.',
  },
)

export type NexusOperationFailureInfo = Static<typeof NexusOperationFailureInfoSchema>

export const NexusHandlerFailureInfoSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description:
          'The Nexus error type as defined in the spec:\n https://github.com/nexus-rpc/api/blob/main/SPEC.md#predefined-handler-errors.',
      }),
    ),
    retryBehavior: Type.Optional(
      Type.Union(
        [
          Type.Literal('NEXUS_HANDLER_ERROR_RETRY_BEHAVIOR_UNSPECIFIED'),
          Type.Literal('NEXUS_HANDLER_ERROR_RETRY_BEHAVIOR_RETRYABLE'),
          Type.Literal('NEXUS_HANDLER_ERROR_RETRY_BEHAVIOR_NON_RETRYABLE'),
        ],
        {
          description:
            'Retry behavior, defaults to the retry behavior of the error type as defined in the spec.',
        },
      ),
    ),
  },
  { ref: 'NexusHandlerFailureInfo' },
)

export type NexusHandlerFailureInfo = Static<typeof NexusHandlerFailureInfoSchema>

export const FailureSchema = Type.Cyclic(
  {
    FailureSchema: Type.Object({
      message: Type.Optional(Type.String()),
      source: Type.Optional(
        Type.String({
          description:
            'The source this Failure originated in, e.g. TypeScriptSDK / JavaSDK\n In some SDKs this is used to rehydrate the stack trace into an exception object.',
        }),
      ),
      stackTrace: Type.Optional(Type.String()),
      encodedAttributes: Type.Optional(PayloadSchema),
      cause: Type.Optional(Type.Ref('FailureSchema')),
      applicationFailureInfo: Type.Optional(ApplicationFailureInfoSchema),
      timeoutFailureInfo: Type.Optional(TimeoutFailureInfoSchema),
      canceledFailureInfo: Type.Optional(CanceledFailureInfoSchema),
      terminatedFailureInfo: Type.Optional(TerminatedFailureInfoSchema),
      serverFailureInfo: Type.Optional(ServerFailureInfoSchema),
      resetWorkflowFailureInfo: Type.Optional(ResetWorkflowFailureInfoSchema),
      activityFailureInfo: Type.Optional(ActivityFailureInfoSchema),
      childWorkflowExecutionFailureInfo: Type.Optional(ChildWorkflowExecutionFailureInfoSchema),
      nexusOperationExecutionFailureInfo: Type.Optional(NexusOperationFailureInfoSchema),
      nexusHandlerFailureInfo: Type.Optional(NexusHandlerFailureInfoSchema),
    }),
  },
  'FailureSchema',
  { ref: 'Failure' },
)

export type Failure = Static<typeof FailureSchema>

export const WorkerDeploymentVersionSchema = Type.Object(
  {
    buildId: Type.Optional(
      Type.String({
        description:
          'A unique identifier for this Version within the Deployment it is a part of.\n Not necessarily unique within the namespace.\n The combination of `deployment_name` and `build_id` uniquely identifies this\n Version within the namespace, because Deployment names are unique within a namespace.',
      }),
    ),
    deploymentName: Type.Optional(
      Type.String({ description: 'Identifies the Worker Deployment this Version is part of.' }),
    ),
  },
  {
    ref: 'WorkerDeploymentVersion',
    description:
      'A Worker Deployment Version (Version, for short) represents a\n version of workers within a Worker Deployment. (see documentation of WorkerDeploymentVersionInfo)\n Version records are created in Temporal server automatically when their\n first poller arrives to the server.\n Experimental. Worker Deployment Versions are experimental and might significantly change in the future.',
  },
)

export type WorkerDeploymentVersion = Static<typeof WorkerDeploymentVersionSchema>

export const PrioritySchema = Type.Object(
  {
    priorityKey: Type.Optional(
      Type.Integer({
        description:
          'Priority key is a positive integer from 1 to n, where smaller integers\n correspond to higher priorities (tasks run sooner). In general, tasks in\n a queue should be processed in close to priority order, although small\n deviations are possible.\n\n The maximum priority value (minimum priority) is determined by server\n configuration, and defaults to 5.\n\n If priority is not present (or zero), then the effective priority will be\n the default priority, which is calculated by (min+max)/2. With the\n default max of 5, and min of 1, that comes out to 3.',
      }),
    ),
    fairnessKey: Type.Optional(
      Type.String({
        description:
          'Fairness key is a short string that\'s used as a key for a fairness\n balancing mechanism. It may correspond to a tenant id, or to a fixed\n string like "high" or "low". The default is the empty string.\n\n The fairness mechanism attempts to dispatch tasks for a given key in\n proportion to its weight. For example, using a thousand distinct tenant\n ids, each with a weight of 1.0 (the default) will result in each tenant\n getting a roughly equal share of task dispatch throughput.\n\n (Note: this does not imply equal share of worker capacity! Fairness\n decisions are made based on queue statistics, not\n current worker load.)\n\n As another example, using keys "high" and "low" with weight 9.0 and 1.0\n respectively will prefer dispatching "high" tasks over "low" tasks at a\n 9:1 ratio, while allowing either key to use all worker capacity if the\n other is not present.\n\n All fairness mechanisms, including rate limits, are best-effort and\n probabilistic. The results may not match what a "perfect" algorithm with\n infinite resources would produce. The more unique keys are used, the less\n accurate the results will be.\n\n Fairness keys are limited to 64 bytes.',
      }),
    ),
    fairnessWeight: Type.Optional(
      Type.Number({
        description:
          'Fairness weight for a task can come from multiple sources for\n flexibility. From highest to lowest precedence:\n 1. Weights for a small set of keys can be overridden in task queue\n    configuration with an API.\n 2. It can be attached to the workflow/activity in this field.\n 3. The default weight of 1.0 will be used.\n\n Weight values are clamped to the range [0.001, 1000].',
      }),
    ),
  },
  {
    ref: 'Priority',
    description:
      'Priority contains metadata that controls relative ordering of task processing\n when tasks are backed up in a queue. Initially, Priority will be used in\n matching (workflow and activity) task queues. Later it may be used in history\n task queues and in rate limiting decisions.\n\n Priority is attached to workflows and activities. By default, activities\n inherit Priority from the workflow that created them, but may override fields\n when an activity is started or modified.\n\n Despite being named "Priority", this message also contains fields that\n control "fairness" mechanisms.\n\n For all fields, the field not present or equal to zero/empty string means to\n inherit the value from the calling workflow, or if there is no calling\n workflow, then use the default value.\n\n For all fields other than fairness_key, the zero value isn\'t meaningful so\n there\'s no confusion between inherit/default and a meaningful value. For\n fairness_key, the empty string will be interpreted as "inherit". This means\n that if a workflow has a non-empty fairness key, you can\'t override the\n fairness key of its activity to the empty string.\n\n The overall semantics of Priority are:\n 1. First, consider "priority": higher priority (lower number) goes first.\n 2. Then, consider fairness: try to dispatch tasks for different fairness keys\n    in proportion to their weight.\n\n Applications may use any subset of mechanisms that are useful to them and\n leave the other fields to use default values.\n\n Not all queues in the system may support the "full" semantics of all priority\n fields. (Currently only support in matching task queues is planned.)',
  },
)

export type Priority = Static<typeof PrioritySchema>

export const SearchAttributesSchema = Type.Object(
  { indexedFields: Type.Optional(Type.Record(Type.String(), PayloadSchema)) },
  {
    ref: 'SearchAttributes',
    description:
      'A user-defined set of *indexed* fields that are used/exposed when listing/searching workflows.\n The payload is not serialized in a user-defined way.',
  },
)

export type SearchAttributes = Static<typeof SearchAttributesSchema>

export const HeaderSchema = Type.Object(
  { fields: Type.Optional(Type.Record(Type.String(), PayloadSchema)) },
  {
    ref: 'Header',
    description:
      'Contains metadata that can be attached to a variety of requests, like starting a workflow, and\n can be propagated between, for example, workflows and activities.',
  },
)

export type Header = Static<typeof HeaderSchema>

export const UserMetadataSchema = Type.Object(
  { summary: Type.Optional(PayloadSchema), details: Type.Optional(PayloadSchema) },
  {
    ref: 'UserMetadata',
    description: 'Information a user can set, often for use by user interfaces.',
  },
)

export type UserMetadata = Static<typeof UserMetadataSchema>

export const WorkflowEventEventReferenceSchema = Type.Object(
  {
    eventId: Type.Optional(Type.String()),
    eventType: Type.Optional(
      Type.Union([
        Type.Literal('EVENT_TYPE_UNSPECIFIED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_STARTED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_COMPLETED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_FAILED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_TIMED_OUT'),
        Type.Literal('EVENT_TYPE_WORKFLOW_TASK_SCHEDULED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_TASK_STARTED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_TASK_COMPLETED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_TASK_TIMED_OUT'),
        Type.Literal('EVENT_TYPE_WORKFLOW_TASK_FAILED'),
        Type.Literal('EVENT_TYPE_ACTIVITY_TASK_SCHEDULED'),
        Type.Literal('EVENT_TYPE_ACTIVITY_TASK_STARTED'),
        Type.Literal('EVENT_TYPE_ACTIVITY_TASK_COMPLETED'),
        Type.Literal('EVENT_TYPE_ACTIVITY_TASK_FAILED'),
        Type.Literal('EVENT_TYPE_ACTIVITY_TASK_TIMED_OUT'),
        Type.Literal('EVENT_TYPE_ACTIVITY_TASK_CANCEL_REQUESTED'),
        Type.Literal('EVENT_TYPE_ACTIVITY_TASK_CANCELED'),
        Type.Literal('EVENT_TYPE_TIMER_STARTED'),
        Type.Literal('EVENT_TYPE_TIMER_FIRED'),
        Type.Literal('EVENT_TYPE_TIMER_CANCELED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_CANCEL_REQUESTED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_CANCELED'),
        Type.Literal('EVENT_TYPE_REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED'),
        Type.Literal('EVENT_TYPE_REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_FAILED'),
        Type.Literal('EVENT_TYPE_EXTERNAL_WORKFLOW_EXECUTION_CANCEL_REQUESTED'),
        Type.Literal('EVENT_TYPE_MARKER_RECORDED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_SIGNALED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_TERMINATED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_CONTINUED_AS_NEW'),
        Type.Literal('EVENT_TYPE_START_CHILD_WORKFLOW_EXECUTION_INITIATED'),
        Type.Literal('EVENT_TYPE_START_CHILD_WORKFLOW_EXECUTION_FAILED'),
        Type.Literal('EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_STARTED'),
        Type.Literal('EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_COMPLETED'),
        Type.Literal('EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_FAILED'),
        Type.Literal('EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_CANCELED'),
        Type.Literal('EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_TIMED_OUT'),
        Type.Literal('EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_TERMINATED'),
        Type.Literal('EVENT_TYPE_SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED'),
        Type.Literal('EVENT_TYPE_SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED'),
        Type.Literal('EVENT_TYPE_EXTERNAL_WORKFLOW_EXECUTION_SIGNALED'),
        Type.Literal('EVENT_TYPE_UPSERT_WORKFLOW_SEARCH_ATTRIBUTES'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_ADMITTED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_ACCEPTED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_REJECTED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_COMPLETED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_PROPERTIES_MODIFIED_EXTERNALLY'),
        Type.Literal('EVENT_TYPE_ACTIVITY_PROPERTIES_MODIFIED_EXTERNALLY'),
        Type.Literal('EVENT_TYPE_WORKFLOW_PROPERTIES_MODIFIED'),
        Type.Literal('EVENT_TYPE_NEXUS_OPERATION_SCHEDULED'),
        Type.Literal('EVENT_TYPE_NEXUS_OPERATION_STARTED'),
        Type.Literal('EVENT_TYPE_NEXUS_OPERATION_COMPLETED'),
        Type.Literal('EVENT_TYPE_NEXUS_OPERATION_FAILED'),
        Type.Literal('EVENT_TYPE_NEXUS_OPERATION_CANCELED'),
        Type.Literal('EVENT_TYPE_NEXUS_OPERATION_TIMED_OUT'),
        Type.Literal('EVENT_TYPE_NEXUS_OPERATION_CANCEL_REQUESTED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_OPTIONS_UPDATED'),
        Type.Literal('EVENT_TYPE_NEXUS_OPERATION_CANCEL_REQUEST_COMPLETED'),
        Type.Literal('EVENT_TYPE_NEXUS_OPERATION_CANCEL_REQUEST_FAILED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_PAUSED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_UNPAUSED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_TIME_SKIPPING_TRANSITIONED'),
      ]),
    ),
  },
  {
    ref: 'WorkflowEvent_EventReference',
    description: 'EventReference is a direct reference to a history event through the event ID.',
  },
)

export type WorkflowEventEventReference = Static<typeof WorkflowEventEventReferenceSchema>

export const WorkflowEventRequestIdReferenceSchema = Type.Object(
  {
    requestId: Type.Optional(Type.String()),
    eventType: Type.Optional(
      Type.Union([
        Type.Literal('EVENT_TYPE_UNSPECIFIED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_STARTED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_COMPLETED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_FAILED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_TIMED_OUT'),
        Type.Literal('EVENT_TYPE_WORKFLOW_TASK_SCHEDULED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_TASK_STARTED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_TASK_COMPLETED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_TASK_TIMED_OUT'),
        Type.Literal('EVENT_TYPE_WORKFLOW_TASK_FAILED'),
        Type.Literal('EVENT_TYPE_ACTIVITY_TASK_SCHEDULED'),
        Type.Literal('EVENT_TYPE_ACTIVITY_TASK_STARTED'),
        Type.Literal('EVENT_TYPE_ACTIVITY_TASK_COMPLETED'),
        Type.Literal('EVENT_TYPE_ACTIVITY_TASK_FAILED'),
        Type.Literal('EVENT_TYPE_ACTIVITY_TASK_TIMED_OUT'),
        Type.Literal('EVENT_TYPE_ACTIVITY_TASK_CANCEL_REQUESTED'),
        Type.Literal('EVENT_TYPE_ACTIVITY_TASK_CANCELED'),
        Type.Literal('EVENT_TYPE_TIMER_STARTED'),
        Type.Literal('EVENT_TYPE_TIMER_FIRED'),
        Type.Literal('EVENT_TYPE_TIMER_CANCELED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_CANCEL_REQUESTED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_CANCELED'),
        Type.Literal('EVENT_TYPE_REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED'),
        Type.Literal('EVENT_TYPE_REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_FAILED'),
        Type.Literal('EVENT_TYPE_EXTERNAL_WORKFLOW_EXECUTION_CANCEL_REQUESTED'),
        Type.Literal('EVENT_TYPE_MARKER_RECORDED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_SIGNALED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_TERMINATED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_CONTINUED_AS_NEW'),
        Type.Literal('EVENT_TYPE_START_CHILD_WORKFLOW_EXECUTION_INITIATED'),
        Type.Literal('EVENT_TYPE_START_CHILD_WORKFLOW_EXECUTION_FAILED'),
        Type.Literal('EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_STARTED'),
        Type.Literal('EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_COMPLETED'),
        Type.Literal('EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_FAILED'),
        Type.Literal('EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_CANCELED'),
        Type.Literal('EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_TIMED_OUT'),
        Type.Literal('EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_TERMINATED'),
        Type.Literal('EVENT_TYPE_SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED'),
        Type.Literal('EVENT_TYPE_SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED'),
        Type.Literal('EVENT_TYPE_EXTERNAL_WORKFLOW_EXECUTION_SIGNALED'),
        Type.Literal('EVENT_TYPE_UPSERT_WORKFLOW_SEARCH_ATTRIBUTES'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_ADMITTED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_ACCEPTED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_REJECTED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_COMPLETED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_PROPERTIES_MODIFIED_EXTERNALLY'),
        Type.Literal('EVENT_TYPE_ACTIVITY_PROPERTIES_MODIFIED_EXTERNALLY'),
        Type.Literal('EVENT_TYPE_WORKFLOW_PROPERTIES_MODIFIED'),
        Type.Literal('EVENT_TYPE_NEXUS_OPERATION_SCHEDULED'),
        Type.Literal('EVENT_TYPE_NEXUS_OPERATION_STARTED'),
        Type.Literal('EVENT_TYPE_NEXUS_OPERATION_COMPLETED'),
        Type.Literal('EVENT_TYPE_NEXUS_OPERATION_FAILED'),
        Type.Literal('EVENT_TYPE_NEXUS_OPERATION_CANCELED'),
        Type.Literal('EVENT_TYPE_NEXUS_OPERATION_TIMED_OUT'),
        Type.Literal('EVENT_TYPE_NEXUS_OPERATION_CANCEL_REQUESTED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_OPTIONS_UPDATED'),
        Type.Literal('EVENT_TYPE_NEXUS_OPERATION_CANCEL_REQUEST_COMPLETED'),
        Type.Literal('EVENT_TYPE_NEXUS_OPERATION_CANCEL_REQUEST_FAILED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_PAUSED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_UNPAUSED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_TIME_SKIPPING_TRANSITIONED'),
      ]),
    ),
  },
  {
    ref: 'WorkflowEvent_RequestIdReference',
    description:
      'RequestIdReference is a indirect reference to a history event through the request ID.',
  },
)

export type WorkflowEventRequestIdReference = Static<typeof WorkflowEventRequestIdReferenceSchema>

export const LinkWorkflowEventSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    workflowId: Type.Optional(Type.String()),
    runId: Type.Optional(Type.String()),
    eventRef: Type.Optional(WorkflowEventEventReferenceSchema),
    requestIdRef: Type.Optional(WorkflowEventRequestIdReferenceSchema),
  },
  { ref: 'Link_WorkflowEvent' },
)

export type LinkWorkflowEvent = Static<typeof LinkWorkflowEventSchema>

export const LinkBatchJobSchema = Type.Object(
  { jobId: Type.Optional(Type.String()) },
  {
    ref: 'Link_BatchJob',
    description:
      'A link to a built-in batch job.\n Batch jobs can be used to perform operations on a set of workflows (e.g. terminate, signal, cancel, etc).\n This link can be put on workflow history events generated by actions taken by a batch job.',
  },
)

export type LinkBatchJob = Static<typeof LinkBatchJobSchema>

export const LinkActivitySchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    activityId: Type.Optional(Type.String()),
    runId: Type.Optional(Type.String()),
  },
  { ref: 'Link_Activity', description: 'A link to an activity.' },
)

export type LinkActivity = Static<typeof LinkActivitySchema>

export const LinkNexusOperationSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    operationId: Type.Optional(Type.String()),
    runId: Type.Optional(Type.String()),
  },
  { ref: 'Link_NexusOperation', description: 'A link to a standalone Nexus operation.' },
)

export type LinkNexusOperation = Static<typeof LinkNexusOperationSchema>

export const LinkSchema = Type.Object(
  {
    workflowEvent: Type.Optional(LinkWorkflowEventSchema),
    batchJob: Type.Optional(LinkBatchJobSchema),
    activity: Type.Optional(LinkActivitySchema),
    nexusOperation: Type.Optional(LinkNexusOperationSchema),
  },
  {
    ref: 'Link',
    description:
      'Link can be associated with history events. It might contain information about an external entity\n related to the history event. For example, workflow A makes a Nexus call that starts workflow B:\n in this case, a history event in workflow A could contain a Link to the workflow started event in\n workflow B, and vice-versa.',
  },
)

export type Link = Static<typeof LinkSchema>

export const ActivityExecutionInfoSchema = Type.Object(
  {
    activityId: Type.Optional(
      Type.String({
        description:
          'Unique identifier of this activity within its namespace along with run ID (below).',
      }),
    ),
    runId: Type.Optional(Type.String()),
    activityType: Type.Optional(ActivityTypeSchema),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACTIVITY_EXECUTION_STATUS_UNSPECIFIED'),
          Type.Literal('ACTIVITY_EXECUTION_STATUS_RUNNING'),
          Type.Literal('ACTIVITY_EXECUTION_STATUS_COMPLETED'),
          Type.Literal('ACTIVITY_EXECUTION_STATUS_FAILED'),
          Type.Literal('ACTIVITY_EXECUTION_STATUS_CANCELED'),
          Type.Literal('ACTIVITY_EXECUTION_STATUS_TERMINATED'),
          Type.Literal('ACTIVITY_EXECUTION_STATUS_TIMED_OUT'),
        ],
        {
          description:
            'A general status for this activity, indicates whether it is currently running or in one of the terminal statuses.',
        },
      ),
    ),
    runState: Type.Optional(
      Type.Union(
        [
          Type.Literal('PENDING_ACTIVITY_STATE_UNSPECIFIED'),
          Type.Literal('PENDING_ACTIVITY_STATE_SCHEDULED'),
          Type.Literal('PENDING_ACTIVITY_STATE_STARTED'),
          Type.Literal('PENDING_ACTIVITY_STATE_CANCEL_REQUESTED'),
          Type.Literal('PENDING_ACTIVITY_STATE_PAUSED'),
          Type.Literal('PENDING_ACTIVITY_STATE_PAUSE_REQUESTED'),
        ],
        { description: 'More detailed breakdown of ACTIVITY_EXECUTION_STATUS_RUNNING.' },
      ),
    ),
    taskQueue: Type.Optional(Type.String()),
    scheduleToCloseTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    scheduleToStartTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout`.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    startToCloseTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Maximum time a single activity attempt is allowed to execute after being picked up by a worker. This\n timeout is always retryable.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    heartbeatTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Maximum permitted time between successful worker heartbeats.',
      }),
    ),
    retryPolicy: Type.Optional(RetryPolicySchema),
    heartbeatDetails: Type.Optional(PayloadsSchema),
    lastHeartbeatTime: Type.Optional(
      Type.String({ format: 'date-time', description: 'Time the last heartbeat was recorded.' }),
    ),
    lastStartedTime: Type.Optional(
      Type.String({ format: 'date-time', description: 'Time the last attempt was started.' }),
    ),
    attempt: Type.Optional(
      Type.Integer({
        description:
          'The attempt this activity is currently on. Incremented each time a new attempt is scheduled.',
      }),
    ),
    executionDuration: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'How long this activity has been running for, including all attempts and backoff between attempts.',
      }),
    ),
    scheduleTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Time the activity was originally scheduled via a StartActivityExecution request.',
      }),
    ),
    expirationTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Scheduled time + schedule to close timeout.',
      }),
    ),
    closeTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time when the activity transitioned to a closed state.',
      }),
    ),
    lastFailure: Type.Optional(FailureSchema),
    lastWorkerIdentity: Type.Optional(Type.String()),
    currentRetryInterval: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Time from the last attempt failure to the next activity retry.\n If the activity is currently running, this represents the next retry interval in case the attempt fails.\n If activity is currently backing off between attempt, this represents the current retry interval.\n If there is no next retry allowed, this field will be null.\n This interval is typically calculated from the specified retry policy, but may be modified if an activity fails\n with a retryable application failure specifying a retry delay.',
      }),
    ),
    lastAttemptCompleteTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time when the last activity attempt completed. If activity has not been completed yet, it will be null.',
      }),
    ),
    nextAttemptScheduleTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time when the next activity attempt will be scheduled.\n If activity is currently scheduled or started, this field will be null.',
      }),
    ),
    lastDeploymentVersion: Type.Optional(WorkerDeploymentVersionSchema),
    priority: Type.Optional(PrioritySchema),
    stateTransitionCount: Type.Optional(
      Type.String({
        description: "Incremented each time the activity's state is mutated in persistence.",
      }),
    ),
    stateSizeBytes: Type.Optional(
      Type.String({ description: 'Updated once on scheduled and once on terminal status.' }),
    ),
    searchAttributes: Type.Optional(SearchAttributesSchema),
    header: Type.Optional(HeaderSchema),
    userMetadata: Type.Optional(UserMetadataSchema),
    canceledReason: Type.Optional(
      Type.String({ description: 'Set if activity cancelation was requested.' }),
    ),
    links: Type.Optional(
      Type.Array(LinkSchema, {
        description: 'Links to related entities, such as the entity that started this activity.',
      }),
    ),
    totalHeartbeatCount: Type.Optional(
      Type.String({
        description:
          'Total number of heartbeats recorded across all attempts of this activity, including retries.',
      }),
    ),
  },
  { ref: 'ActivityExecutionInfo', description: 'Information about a standalone activity.' },
)

export type ActivityExecutionInfo = Static<typeof ActivityExecutionInfoSchema>

export const ActivityExecutionListInfoSchema = Type.Object(
  {
    activityId: Type.Optional(
      Type.String({
        description:
          'A unique identifier of this activity within its namespace along with run ID (below).',
      }),
    ),
    runId: Type.Optional(Type.String({ description: 'The run ID of the standalone activity.' })),
    activityType: Type.Optional(ActivityTypeSchema),
    scheduleTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Time the activity was originally scheduled via a StartActivityExecution request.',
      }),
    ),
    closeTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'If the activity is in a terminal status, this field represents the time the activity transitioned to that status.',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACTIVITY_EXECUTION_STATUS_UNSPECIFIED'),
          Type.Literal('ACTIVITY_EXECUTION_STATUS_RUNNING'),
          Type.Literal('ACTIVITY_EXECUTION_STATUS_COMPLETED'),
          Type.Literal('ACTIVITY_EXECUTION_STATUS_FAILED'),
          Type.Literal('ACTIVITY_EXECUTION_STATUS_CANCELED'),
          Type.Literal('ACTIVITY_EXECUTION_STATUS_TERMINATED'),
          Type.Literal('ACTIVITY_EXECUTION_STATUS_TIMED_OUT'),
        ],
        {
          description:
            'Only scheduled and terminal statuses appear here. More detailed information in PendingActivityInfo but not\n available in the list response.',
        },
      ),
    ),
    searchAttributes: Type.Optional(SearchAttributesSchema),
    taskQueue: Type.Optional(
      Type.String({
        description:
          'The task queue this activity was scheduled on when it was originally started, updated on activity options update.',
      }),
    ),
    stateTransitionCount: Type.Optional(
      Type.String({ description: 'Updated on terminal status.' }),
    ),
    stateSizeBytes: Type.Optional(
      Type.String({ description: 'Updated once on scheduled and once on terminal status.' }),
    ),
    executionDuration: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'The difference between close time and scheduled time.\n This field is only populated if the activity is closed.',
      }),
    ),
  },
  {
    ref: 'ActivityExecutionListInfo',
    description:
      'Limited activity information returned in the list response.\n When adding fields here, ensure that it is also present in ActivityExecutionInfo (note that it\n may already be present in ActivityExecutionInfo but not at the top-level).',
  },
)

export type ActivityExecutionListInfo = Static<typeof ActivityExecutionListInfoSchema>

export const ActivityExecutionOutcomeSchema = Type.Object(
  { result: Type.Optional(PayloadsSchema), failure: Type.Optional(FailureSchema) },
  {
    ref: 'ActivityExecutionOutcome',
    description:
      'The outcome of a completed activity execution: either a successful result or a failure.',
  },
)

export type ActivityExecutionOutcome = Static<typeof ActivityExecutionOutcomeSchema>

export const TaskQueueSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    kind: Type.Optional(
      Type.Union(
        [
          Type.Literal('TASK_QUEUE_KIND_UNSPECIFIED'),
          Type.Literal('TASK_QUEUE_KIND_NORMAL'),
          Type.Literal('TASK_QUEUE_KIND_STICKY'),
          Type.Literal('TASK_QUEUE_KIND_WORKER_COMMANDS'),
        ],
        { description: 'Default: TASK_QUEUE_KIND_NORMAL.' },
      ),
    ),
    normalName: Type.Optional(
      Type.String({
        description:
          'Iff kind == TASK_QUEUE_KIND_STICKY, then this field contains the name of\n the normal task queue that the sticky worker is running on.',
      }),
    ),
  },
  { ref: 'TaskQueue', description: 'See https://docs.temporal.io/docs/concepts/task-queues/' },
)

export type TaskQueue = Static<typeof TaskQueueSchema>

export const ActivityOptionsSchema = Type.Object(
  {
    taskQueue: Type.Optional(TaskQueueSchema),
    scheduleToCloseTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted. Either this or `start_to_close_timeout` must be specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    scheduleToStartTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout` or workflow execution timeout if not\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    startToCloseTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Maximum time an activity is allowed to execute after being picked up by a worker. This\n timeout is always retryable. Either this or `schedule_to_close_timeout` must be\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    heartbeatTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Maximum permitted time between successful worker heartbeats.',
      }),
    ),
    retryPolicy: Type.Optional(RetryPolicySchema),
    priority: Type.Optional(PrioritySchema),
  },
  { ref: 'ActivityOptions' },
)

export type ActivityOptions = Static<typeof ActivityOptionsSchema>

export const ActivityPropertiesModifiedExternallyEventAttributesSchema = Type.Object(
  {
    scheduledEventId: Type.Optional(
      Type.String({
        description:
          'The id of the `ACTIVITY_TASK_SCHEDULED` event this modification corresponds to.',
      }),
    ),
    newRetryPolicy: Type.Optional(RetryPolicySchema),
  },
  { ref: 'ActivityPropertiesModifiedExternallyEventAttributes' },
)

export type ActivityPropertiesModifiedExternallyEventAttributes = Static<
  typeof ActivityPropertiesModifiedExternallyEventAttributesSchema
>

export const ActivityTaskCancelRequestedEventAttributesSchema = Type.Object(
  {
    scheduledEventId: Type.Optional(
      Type.String({
        description:
          'The id of the `ACTIVITY_TASK_SCHEDULED` event this cancel request corresponds to',
      }),
    ),
    workflowTaskCompletedEventId: Type.Optional(
      Type.String({
        description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
      }),
    ),
  },
  { ref: 'ActivityTaskCancelRequestedEventAttributes' },
)

export type ActivityTaskCancelRequestedEventAttributes = Static<
  typeof ActivityTaskCancelRequestedEventAttributesSchema
>

export const WorkerVersionStampSchema = Type.Object(
  {
    buildId: Type.Optional(
      Type.String({
        description:
          'An opaque whole-worker identifier. Replaces the deprecated `binary_checksum` field when this\n message is included in requests which previously used that.',
      }),
    ),
    useVersioning: Type.Optional(
      Type.Boolean({
        description:
          'If set, the worker is opting in to worker versioning. Otherwise, this is used only as a\n marker for workflow reset points and the BuildIDs search attribute.',
      }),
    ),
  },
  {
    ref: 'WorkerVersionStamp',
    description:
      'Deprecated. This message is replaced with `Deployment` and `VersioningBehavior`.\n Identifies the version(s) of a worker that processed a task',
  },
)

export type WorkerVersionStamp = Static<typeof WorkerVersionStampSchema>

export const ActivityTaskCanceledEventAttributesSchema = Type.Object(
  {
    details: Type.Optional(PayloadsSchema),
    latestCancelRequestedEventId: Type.Optional(
      Type.String({
        description:
          'id of the most recent `ACTIVITY_TASK_CANCEL_REQUESTED` event which refers to the same\n activity',
      }),
    ),
    scheduledEventId: Type.Optional(
      Type.String({
        description:
          'The id of the `ACTIVITY_TASK_SCHEDULED` event this cancel confirmation corresponds to',
      }),
    ),
    startedEventId: Type.Optional(
      Type.String({
        description:
          'The id of the `ACTIVITY_TASK_STARTED` event this cancel confirmation corresponds to',
      }),
    ),
    identity: Type.Optional(
      Type.String({ description: 'id of the worker who canceled this activity' }),
    ),
    workerVersion: Type.Optional(WorkerVersionStampSchema),
  },
  { ref: 'ActivityTaskCanceledEventAttributes' },
)

export type ActivityTaskCanceledEventAttributes = Static<
  typeof ActivityTaskCanceledEventAttributesSchema
>

export const ActivityTaskCompletedEventAttributesSchema = Type.Object(
  {
    result: Type.Optional(PayloadsSchema),
    scheduledEventId: Type.Optional(
      Type.String({
        description: 'The id of the `ACTIVITY_TASK_SCHEDULED` event this completion corresponds to',
      }),
    ),
    startedEventId: Type.Optional(
      Type.String({
        description: 'The id of the `ACTIVITY_TASK_STARTED` event this completion corresponds to',
      }),
    ),
    identity: Type.Optional(
      Type.String({ description: 'id of the worker that completed this task' }),
    ),
    workerVersion: Type.Optional(WorkerVersionStampSchema),
  },
  { ref: 'ActivityTaskCompletedEventAttributes' },
)

export type ActivityTaskCompletedEventAttributes = Static<
  typeof ActivityTaskCompletedEventAttributesSchema
>

export const ActivityTaskFailedEventAttributesSchema = Type.Object(
  {
    failure: Type.Optional(FailureSchema),
    scheduledEventId: Type.Optional(
      Type.String({
        description: 'The id of the `ACTIVITY_TASK_SCHEDULED` event this failure corresponds to',
      }),
    ),
    startedEventId: Type.Optional(
      Type.String({
        description: 'The id of the `ACTIVITY_TASK_STARTED` event this failure corresponds to',
      }),
    ),
    identity: Type.Optional(Type.String({ description: 'id of the worker that failed this task' })),
    retryState: Type.Optional(
      Type.Union([
        Type.Literal('RETRY_STATE_UNSPECIFIED'),
        Type.Literal('RETRY_STATE_IN_PROGRESS'),
        Type.Literal('RETRY_STATE_NON_RETRYABLE_FAILURE'),
        Type.Literal('RETRY_STATE_TIMEOUT'),
        Type.Literal('RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED'),
        Type.Literal('RETRY_STATE_RETRY_POLICY_NOT_SET'),
        Type.Literal('RETRY_STATE_INTERNAL_SERVER_ERROR'),
        Type.Literal('RETRY_STATE_CANCEL_REQUESTED'),
      ]),
    ),
    workerVersion: Type.Optional(WorkerVersionStampSchema),
  },
  { ref: 'ActivityTaskFailedEventAttributes' },
)

export type ActivityTaskFailedEventAttributes = Static<
  typeof ActivityTaskFailedEventAttributesSchema
>

export const ActivityTaskScheduledEventAttributesSchema = Type.Object(
  {
    activityId: Type.Optional(
      Type.String({ description: 'The worker/user assigned identifier for the activity' }),
    ),
    activityType: Type.Optional(ActivityTypeSchema),
    taskQueue: Type.Optional(TaskQueueSchema),
    header: Type.Optional(HeaderSchema),
    input: Type.Optional(PayloadsSchema),
    scheduleToCloseTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted. Either this or `start_to_close_timeout` must be specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    scheduleToStartTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout` or workflow execution timeout if not\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    startToCloseTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Maximum time an activity is allowed to execute after being picked up by a worker. This\n timeout is always retryable. Either this or `schedule_to_close_timeout` must be\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    heartbeatTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Maximum permitted time between successful worker heartbeats.',
      }),
    ),
    workflowTaskCompletedEventId: Type.Optional(
      Type.String({
        description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
      }),
    ),
    retryPolicy: Type.Optional(RetryPolicySchema),
    useWorkflowBuildId: Type.Optional(
      Type.Boolean({
        description:
          "If this is set, the activity would be assigned to the Build ID of the workflow. Otherwise,\n Assignment rules of the activity's Task Queue will be used to determine the Build ID.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]",
      }),
    ),
    priority: Type.Optional(PrioritySchema),
  },
  { ref: 'ActivityTaskScheduledEventAttributes' },
)

export type ActivityTaskScheduledEventAttributes = Static<
  typeof ActivityTaskScheduledEventAttributesSchema
>

export const ActivityTaskStartedEventAttributesSchema = Type.Object(
  {
    scheduledEventId: Type.Optional(
      Type.String({
        description: 'The id of the `ACTIVITY_TASK_SCHEDULED` event this task corresponds to',
      }),
    ),
    identity: Type.Optional(
      Type.String({ description: 'id of the worker that picked up this task' }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          "This field is populated from the RecordActivityTaskStartedRequest. Matching service would\n set the request_id on the RecordActivityTaskStartedRequest to a new UUID. This is useful\n in case a RecordActivityTaskStarted call succeed but matching doesn't get that response,\n so matching could retry and history service would return success if the request_id matches.\n In that case, matching will continue to deliver the task to worker. Without this field, history\n service would return AlreadyStarted error, and matching would drop the task.",
      }),
    ),
    attempt: Type.Optional(
      Type.Integer({
        description: 'Starting at 1, the number of times this task has been attempted',
      }),
    ),
    lastFailure: Type.Optional(FailureSchema),
    workerVersion: Type.Optional(WorkerVersionStampSchema),
    buildIdRedirectCounter: Type.Optional(
      Type.String({
        description:
          'Used by server internally to properly reapply build ID redirects to an execution\n when rebuilding it from events.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
      }),
    ),
  },
  { ref: 'ActivityTaskStartedEventAttributes' },
)

export type ActivityTaskStartedEventAttributes = Static<
  typeof ActivityTaskStartedEventAttributesSchema
>

export const ActivityTaskTimedOutEventAttributesSchema = Type.Object(
  {
    failure: Type.Optional(FailureSchema),
    scheduledEventId: Type.Optional(
      Type.String({
        description: 'The id of the `ACTIVITY_TASK_SCHEDULED` event this timeout corresponds to',
      }),
    ),
    startedEventId: Type.Optional(
      Type.String({
        description: 'The id of the `ACTIVITY_TASK_STARTED` event this timeout corresponds to',
      }),
    ),
    retryState: Type.Optional(
      Type.Union([
        Type.Literal('RETRY_STATE_UNSPECIFIED'),
        Type.Literal('RETRY_STATE_IN_PROGRESS'),
        Type.Literal('RETRY_STATE_NON_RETRYABLE_FAILURE'),
        Type.Literal('RETRY_STATE_TIMEOUT'),
        Type.Literal('RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED'),
        Type.Literal('RETRY_STATE_RETRY_POLICY_NOT_SET'),
        Type.Literal('RETRY_STATE_INTERNAL_SERVER_ERROR'),
        Type.Literal('RETRY_STATE_CANCEL_REQUESTED'),
      ]),
    ),
  },
  { ref: 'ActivityTaskTimedOutEventAttributes' },
)

export type ActivityTaskTimedOutEventAttributes = Static<
  typeof ActivityTaskTimedOutEventAttributesSchema
>

export const AlertSchema = Type.Object(
  {
    message: Type.Optional(Type.String()),
    severity: Type.Optional(
      Type.Union([
        Type.Literal('SEVERITY_UNSPECIFIED'),
        Type.Literal('SEVERITY_HIGH'),
        Type.Literal('SEVERITY_MEDIUM'),
        Type.Literal('SEVERITY_LOW'),
      ]),
    ),
  },
  { ref: 'Alert', description: 'Alert contains notification and severity.' },
)

export type Alert = Static<typeof AlertSchema>

export const BackfillRequestSchema = Type.Object(
  {
    startTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Time range to evaluate schedule in. Currently, this time range is\n exclusive on start_time and inclusive on end_time. (This is admittedly\n counterintuitive and it may change in the future, so to be safe, use a\n start time strictly before a scheduled time.) Also note that an action\n nominally scheduled in the interval but with jitter that pushes it after\n end_time will not be included.',
      }),
    ),
    endTime: Type.Optional(Type.String({ format: 'date-time' })),
    overlapPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('SCHEDULE_OVERLAP_POLICY_UNSPECIFIED'),
          Type.Literal('SCHEDULE_OVERLAP_POLICY_SKIP'),
          Type.Literal('SCHEDULE_OVERLAP_POLICY_BUFFER_ONE'),
          Type.Literal('SCHEDULE_OVERLAP_POLICY_BUFFER_ALL'),
          Type.Literal('SCHEDULE_OVERLAP_POLICY_CANCEL_OTHER'),
          Type.Literal('SCHEDULE_OVERLAP_POLICY_TERMINATE_OTHER'),
          Type.Literal('SCHEDULE_OVERLAP_POLICY_ALLOW_ALL'),
        ],
        { description: 'If set, override overlap policy for this request.' },
      ),
    ),
  },
  { ref: 'BackfillRequest' },
)

export type BackfillRequest = Static<typeof BackfillRequestSchema>

export const BadBinaryInfoSchema = Type.Object(
  {
    reason: Type.Optional(Type.String()),
    operator: Type.Optional(Type.String()),
    createTime: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'BadBinaryInfo' },
)

export type BadBinaryInfo = Static<typeof BadBinaryInfoSchema>

export const BadBinariesSchema = Type.Object(
  { binaries: Type.Optional(Type.Record(Type.String(), BadBinaryInfoSchema)) },
  { ref: 'BadBinaries' },
)

export type BadBinaries = Static<typeof BadBinariesSchema>

export const BatchOperationCancellationSchema = Type.Object(
  { identity: Type.Optional(Type.String({ description: 'The identity of the worker/client' })) },
  {
    ref: 'BatchOperationCancellation',
    description:
      'BatchOperationCancellation sends cancel requests to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.RequestCancelWorkflowExecutionRequest.\n Ignore first_execution_run_id because this is used for single workflow operation.',
  },
)

export type BatchOperationCancellation = Static<typeof BatchOperationCancellationSchema>

export const BatchOperationDeletionSchema = Type.Object(
  { identity: Type.Optional(Type.String({ description: 'The identity of the worker/client' })) },
  {
    ref: 'BatchOperationDeletion',
    description:
      'BatchOperationDeletion sends deletion requests to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.DeleteWorkflowExecutionRequest.',
  },
)

export type BatchOperationDeletion = Static<typeof BatchOperationDeletionSchema>

export const BatchOperationInfoSchema = Type.Object(
  {
    jobId: Type.Optional(Type.String({ description: 'Batch job ID' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('BATCH_OPERATION_STATE_UNSPECIFIED'),
          Type.Literal('BATCH_OPERATION_STATE_RUNNING'),
          Type.Literal('BATCH_OPERATION_STATE_COMPLETED'),
          Type.Literal('BATCH_OPERATION_STATE_FAILED'),
        ],
        { description: 'Batch operation state' },
      ),
    ),
    startTime: Type.Optional(
      Type.String({ format: 'date-time', description: 'Batch operation start time' }),
    ),
    closeTime: Type.Optional(
      Type.String({ format: 'date-time', description: 'Batch operation close time' }),
    ),
  },
  { ref: 'BatchOperationInfo' },
)

export type BatchOperationInfo = Static<typeof BatchOperationInfoSchema>

export const ResetOptionsSchema = Type.Object(
  {
    workflowTaskId: Type.Optional(
      Type.String({
        description:
          "The id of a specific `WORKFLOW_TASK_COMPLETED`,`WORKFLOW_TASK_TIMED_OUT`, `WORKFLOW_TASK_FAILED`, or\n `WORKFLOW_TASK_STARTED` event to reset to.\n Note that this option doesn't make sense when used as part of a batch request.",
      }),
    ),
    buildId: Type.Optional(
      Type.String({
        description:
          "Resets to the first workflow task processed by this build id.\n If the workflow was not processed by the build id, or the workflow task can't be\n determined, no reset will be performed.\n Note that by default, this reset is allowed to be to a prior run in a chain of\n continue-as-new.",
      }),
    ),
    resetReapplyType: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESET_REAPPLY_TYPE_UNSPECIFIED'),
          Type.Literal('RESET_REAPPLY_TYPE_SIGNAL'),
          Type.Literal('RESET_REAPPLY_TYPE_NONE'),
          Type.Literal('RESET_REAPPLY_TYPE_ALL_ELIGIBLE'),
        ],
        { description: 'Deprecated. Use `options`.\n Default: RESET_REAPPLY_TYPE_SIGNAL' },
      ),
    ),
    currentRunOnly: Type.Optional(
      Type.Boolean({
        description:
          'If true, limit the reset to only within the current run. (Applies to build_id targets and\n possibly others in the future.)',
      }),
    ),
    resetReapplyExcludeTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('RESET_REAPPLY_EXCLUDE_TYPE_UNSPECIFIED'),
          Type.Literal('RESET_REAPPLY_EXCLUDE_TYPE_SIGNAL'),
          Type.Literal('RESET_REAPPLY_EXCLUDE_TYPE_UPDATE'),
          Type.Literal('RESET_REAPPLY_EXCLUDE_TYPE_NEXUS'),
          Type.Literal('RESET_REAPPLY_EXCLUDE_TYPE_CANCEL_REQUEST'),
        ]),
        { description: 'Event types not to be reapplied' },
      ),
    ),
  },
  {
    ref: 'ResetOptions',
    description:
      'Describes where and how to reset a workflow, used for batch reset currently\n and may be used for single-workflow reset later.',
  },
)

export type ResetOptions = Static<typeof ResetOptionsSchema>

export const PostResetOperationSignalWorkflowSchema = Type.Object(
  {
    signalName: Type.Optional(
      Type.String({
        description: 'The workflow author-defined name of the signal to send to the workflow.',
      }),
    ),
    input: Type.Optional(PayloadsSchema),
    header: Type.Optional(HeaderSchema),
    links: Type.Optional(
      Type.Array(LinkSchema, {
        description: 'Links to be associated with the WorkflowExecutionSignaled event.',
      }),
    ),
  },
  {
    ref: 'PostResetOperation_SignalWorkflow',
    description:
      'SignalWorkflow represents sending a signal after a workflow reset.\n Keep the parameter in sync with temporal.api.workflowservice.v1.SignalWorkflowExecutionRequest.',
  },
)

export type PostResetOperationSignalWorkflow = Static<typeof PostResetOperationSignalWorkflowSchema>

export const VersioningOverridePinnedOverrideSchema = Type.Object(
  {
    behavior: Type.Optional(
      Type.Union(
        [
          Type.Literal('PINNED_OVERRIDE_BEHAVIOR_UNSPECIFIED'),
          Type.Literal('PINNED_OVERRIDE_BEHAVIOR_PINNED'),
        ],
        {
          description:
            'Defaults to PINNED_OVERRIDE_BEHAVIOR_UNSPECIFIED.\n See `PinnedOverrideBehavior` for details.',
        },
      ),
    ),
    version: Type.Optional(WorkerDeploymentVersionSchema),
  },
  { ref: 'VersioningOverride_PinnedOverride' },
)

export type VersioningOverridePinnedOverride = Static<typeof VersioningOverridePinnedOverrideSchema>

export const DeploymentSchema = Type.Object(
  {
    seriesName: Type.Optional(
      Type.String({
        description:
          'Different versions of the same worker service/application are related together by having a\n shared series name.\n Out of all deployments of a series, one can be designated as the current deployment, which\n receives new workflow executions and new tasks of workflows with\n `VERSIONING_BEHAVIOR_AUTO_UPGRADE` versioning behavior.',
      }),
    ),
    buildId: Type.Optional(
      Type.String({
        description:
          'Build ID changes with each version of the worker when the worker program code and/or config\n changes.',
      }),
    ),
  },
  {
    ref: 'Deployment',
    description:
      '`Deployment` identifies a deployment of Temporal workers. The combination of deployment series\n name + build ID serves as the identifier. User can use `WorkerDeploymentOptions` in their worker\n programs to specify these values.\n Deprecated.',
  },
)

export type Deployment = Static<typeof DeploymentSchema>

export const VersioningOverrideSchema = Type.Object(
  {
    pinned: Type.Optional(VersioningOverridePinnedOverrideSchema),
    autoUpgrade: Type.Optional(
      Type.Boolean({ description: 'Override the workflow to have AutoUpgrade behavior.' }),
    ),
    behavior: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERSIONING_BEHAVIOR_UNSPECIFIED'),
          Type.Literal('VERSIONING_BEHAVIOR_PINNED'),
          Type.Literal('VERSIONING_BEHAVIOR_AUTO_UPGRADE'),
        ],
        { description: 'Required.\n Deprecated. Use `override`.' },
      ),
    ),
    deployment: Type.Optional(DeploymentSchema),
    pinnedVersion: Type.Optional(
      Type.String({
        description:
          'Required if behavior is `PINNED`. Must be absent if behavior is not `PINNED`.\n Identifies the worker deployment version to pin the workflow to, in the format\n "<deployment_name>.<build_id>".\n Deprecated. Use `override.pinned.version`.',
      }),
    ),
  },
  {
    ref: 'VersioningOverride',
    description:
      'Used to override the versioning behavior (and pinned deployment version, if applicable) of a\n specific workflow execution. If set, this override takes precedence over worker-sent values.\n See `WorkflowExecutionInfo.VersioningInfo` for more information.\n\n To remove the override, call `UpdateWorkflowExecutionOptions` with a null\n `VersioningOverride`, and use the `update_mask` to indicate that it should be mutated.\n\n Pinned behavior overrides are automatically inherited by child workflows, workflow retries, continue-as-new\n workflows, and cron workflows.',
  },
)

export type VersioningOverride = Static<typeof VersioningOverrideSchema>

export const TimeSkippingConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Enables or disables time skipping for this workflow execution.',
      }),
    ),
    maxSkippedDuration: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Maximum total virtual time that can be skipped.',
      }),
    ),
    maxElapsedDuration: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Maximum elapsed time since time skipping was enabled.\n This includes both skipped time and real time elapsing.',
      }),
    ),
  },
  {
    ref: 'TimeSkippingConfig',
    description:
      'Configuration for time skipping during a workflow execution.\n When enabled, virtual time advances automatically whenever there is no in-flight work.\n In-flight work includes activities, child workflows, Nexus operations, signal/cancel external workflow operations,\n and possibly other features added in the future.\n User timers are not classified as in-flight work and will be skipped over.\n When time advances, it skips to the earlier of the next user timer or the configured bound, if either exists.\n \n Propagation behavior of time skipping:\n The enabled flag, bound fields, and accumulated skipped duration are propagated to related executions as follows:\n (1) Child workflows and continue-as-new: both the configuration and the accumulated skipped duration are\n     inherited from the current execution. The configured bound is shared between the inherited skipped\n     duration and any additional duration skipped by the new run.\n (2) Retry and cron: the configuration and accumulated skipped duration are inherited as recorded when the\n     current workflow started; the accumulated skipped duration of the current run is not propagated.\n (3) Reset: the new run retains the time-skipping configuration of the current execution. Because reset replays\n     all events up to the reset point and re-applies any UpdateWorkflowExecutionOptions changes made after that\n     point, the resulting run ends up with the same final time-skipping configuration as the previous run.',
  },
)

export type TimeSkippingConfig = Static<typeof TimeSkippingConfigSchema>

export const WorkflowExecutionOptionsSchema = Type.Object(
  {
    versioningOverride: Type.Optional(VersioningOverrideSchema),
    priority: Type.Optional(PrioritySchema),
    timeSkippingConfig: Type.Optional(TimeSkippingConfigSchema),
  },
  { ref: 'WorkflowExecutionOptions' },
)

export type WorkflowExecutionOptions = Static<typeof WorkflowExecutionOptionsSchema>

export const PostResetOperationUpdateWorkflowOptionsSchema = Type.Object(
  {
    workflowExecutionOptions: Type.Optional(WorkflowExecutionOptionsSchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'Controls which fields from `workflow_execution_options` will be applied.\n To unset a field, set it to null and use the update mask to indicate that it should be mutated.',
      }),
    ),
  },
  {
    ref: 'PostResetOperation_UpdateWorkflowOptions',
    description:
      'UpdateWorkflowOptions represents updating workflow execution options after a workflow reset.\n Keep the parameters in sync with temporal.api.workflowservice.v1.UpdateWorkflowExecutionOptionsRequest.',
  },
)

export type PostResetOperationUpdateWorkflowOptions = Static<
  typeof PostResetOperationUpdateWorkflowOptionsSchema
>

export const PostResetOperationSchema = Type.Object(
  {
    signalWorkflow: Type.Optional(PostResetOperationSignalWorkflowSchema),
    updateWorkflowOptions: Type.Optional(PostResetOperationUpdateWorkflowOptionsSchema),
  },
  {
    ref: 'PostResetOperation',
    description:
      'PostResetOperation represents an operation to be performed on the new workflow execution after a workflow reset.',
  },
)

export type PostResetOperation = Static<typeof PostResetOperationSchema>

export const BatchOperationResetSchema = Type.Object(
  {
    identity: Type.Optional(Type.String({ description: 'The identity of the worker/client.' })),
    options: Type.Optional(ResetOptionsSchema),
    resetType: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESET_TYPE_UNSPECIFIED'),
          Type.Literal('RESET_TYPE_FIRST_WORKFLOW_TASK'),
          Type.Literal('RESET_TYPE_LAST_WORKFLOW_TASK'),
        ],
        { description: 'Deprecated. Use `options`.' },
      ),
    ),
    resetReapplyType: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESET_REAPPLY_TYPE_UNSPECIFIED'),
          Type.Literal('RESET_REAPPLY_TYPE_SIGNAL'),
          Type.Literal('RESET_REAPPLY_TYPE_NONE'),
          Type.Literal('RESET_REAPPLY_TYPE_ALL_ELIGIBLE'),
        ],
        { description: 'Deprecated. Use `options`.' },
      ),
    ),
    postResetOperations: Type.Optional(
      Type.Array(PostResetOperationSchema, {
        description:
          'Operations to perform after the workflow has been reset. These operations will be applied\n to the *new* run of the workflow execution in the order they are provided.\n All operations are applied to the workflow before the first new workflow task is generated',
      }),
    ),
  },
  {
    ref: 'BatchOperationReset',
    description:
      'BatchOperationReset sends reset requests to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.ResetWorkflowExecutionRequest.',
  },
)

export type BatchOperationReset = Static<typeof BatchOperationResetSchema>

export const BatchOperationResetActivitiesSchema = Type.Object(
  {
    identity: Type.Optional(Type.String({ description: 'The identity of the worker/client.' })),
    type: Type.Optional(Type.String()),
    matchAll: Type.Optional(Type.Boolean()),
    resetAttempts: Type.Optional(
      Type.Boolean({ description: 'Setting this flag will also reset the number of attempts.' }),
    ),
    resetHeartbeat: Type.Optional(
      Type.Boolean({ description: 'Setting this flag will also reset the heartbeat details.' }),
    ),
    keepPaused: Type.Optional(
      Type.Boolean({ description: 'If activity is paused, it will remain paused after reset' }),
    ),
    jitter: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'If set, the activity will start at a random time within the specified jitter\n duration, introducing variability to the start time.',
      }),
    ),
    restoreOriginalOptions: Type.Optional(
      Type.Boolean({
        description:
          'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first ActivityTaskScheduled event.',
      }),
    ),
  },
  {
    ref: 'BatchOperationResetActivities',
    description:
      'BatchOperationResetActivities sends activity reset requests in a batch.\n NOTE: keep in sync with temporal.api.workflowservice.v1.ResetActivityRequest',
  },
)

export type BatchOperationResetActivities = Static<typeof BatchOperationResetActivitiesSchema>

export const BatchOperationSignalSchema = Type.Object(
  {
    signal: Type.Optional(
      Type.String({
        description: 'The workflow author-defined name of the signal to send to the workflow',
      }),
    ),
    input: Type.Optional(PayloadsSchema),
    header: Type.Optional(HeaderSchema),
    identity: Type.Optional(Type.String({ description: 'The identity of the worker/client' })),
  },
  {
    ref: 'BatchOperationSignal',
    description:
      'BatchOperationSignal sends signals to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.SignalWorkflowExecutionRequest.',
  },
)

export type BatchOperationSignal = Static<typeof BatchOperationSignalSchema>

export const BatchOperationTerminationSchema = Type.Object(
  {
    details: Type.Optional(PayloadsSchema),
    identity: Type.Optional(Type.String({ description: 'The identity of the worker/client' })),
  },
  {
    ref: 'BatchOperationTermination',
    description:
      'BatchOperationTermination sends terminate requests to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.TerminateWorkflowExecutionRequest.\n Ignore first_execution_run_id because this is used for single workflow operation.',
  },
)

export type BatchOperationTermination = Static<typeof BatchOperationTerminationSchema>

export const BatchOperationUnpauseActivitiesSchema = Type.Object(
  {
    identity: Type.Optional(Type.String({ description: 'The identity of the worker/client.' })),
    type: Type.Optional(Type.String()),
    matchAll: Type.Optional(Type.Boolean()),
    resetAttempts: Type.Optional(
      Type.Boolean({ description: 'Setting this flag will also reset the number of attempts.' }),
    ),
    resetHeartbeat: Type.Optional(
      Type.Boolean({ description: 'Setting this flag will also reset the heartbeat details.' }),
    ),
    jitter: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'If set, the activity will start at a random time within the specified jitter\n duration, introducing variability to the start time.',
      }),
    ),
  },
  {
    ref: 'BatchOperationUnpauseActivities',
    description: 'BatchOperationUnpauseActivities sends unpause requests to batch workflows.',
  },
)

export type BatchOperationUnpauseActivities = Static<typeof BatchOperationUnpauseActivitiesSchema>

export const BatchOperationUpdateActivityOptionsSchema = Type.Object(
  {
    identity: Type.Optional(Type.String({ description: 'The identity of the worker/client.' })),
    type: Type.Optional(Type.String()),
    matchAll: Type.Optional(Type.Boolean()),
    activityOptions: Type.Optional(ActivityOptionsSchema),
    updateMask: Type.Optional(
      Type.String({ description: 'Controls which fields from `activity_options` will be applied' }),
    ),
    restoreOriginal: Type.Optional(
      Type.Boolean({
        description:
          'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first ActivityTaskScheduled event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
      }),
    ),
  },
  {
    ref: 'BatchOperationUpdateActivityOptions',
    description:
      'BatchOperationUpdateActivityOptions sends an update-activity-options requests in a batch.\n NOTE: keep in sync with temporal.api.workflowservice.v1.UpdateActivityRequest',
  },
)

export type BatchOperationUpdateActivityOptions = Static<
  typeof BatchOperationUpdateActivityOptionsSchema
>

export const BatchOperationUpdateWorkflowExecutionOptionsSchema = Type.Object(
  {
    identity: Type.Optional(Type.String({ description: 'The identity of the worker/client.' })),
    workflowExecutionOptions: Type.Optional(WorkflowExecutionOptionsSchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'Controls which fields from `workflow_execution_options` will be applied.\n To unset a field, set it to null and use the update mask to indicate that it should be mutated.',
      }),
    ),
  },
  {
    ref: 'BatchOperationUpdateWorkflowExecutionOptions',
    description:
      'BatchOperationUpdateWorkflowExecutionOptions sends UpdateWorkflowExecutionOptions requests to batch workflows.\n Keep the parameters in sync with temporal.api.workflowservice.v1.UpdateWorkflowExecutionOptionsRequest.',
  },
)

export type BatchOperationUpdateWorkflowExecutionOptions = Static<
  typeof BatchOperationUpdateWorkflowExecutionOptionsSchema
>

export const RampByPercentageSchema = Type.Object(
  { rampPercentage: Type.Optional(Type.Number({ description: 'Acceptable range is [0,100).' })) },
  { ref: 'RampByPercentage' },
)

export type RampByPercentage = Static<typeof RampByPercentageSchema>

export const BuildIdAssignmentRuleSchema = Type.Object(
  {
    targetBuildId: Type.Optional(Type.String()),
    percentageRamp: Type.Optional(RampByPercentageSchema),
  },
  {
    ref: 'BuildIdAssignmentRule',
    description:
      'Assignment rules are applied to *new* Workflow and Activity executions at\n schedule time to assign them to a Build ID.\n\n Assignment rules will not be used in the following cases:\n    - Child Workflows or Continue-As-New Executions who inherit their\n      parent/previous Workflow\'s assigned Build ID (by setting the\n      `inherit_build_id` flag - default behavior in SDKs when the same Task Queue\n      is used.)\n    - An Activity that inherits the assigned Build ID of its Workflow (by\n      setting the `use_workflow_build_id` flag - default behavior in SDKs\n      when the same Task Queue is used.)\n\n In absence of (applicable) redirect rules (`CompatibleBuildIdRedirectRule`s)\n the task will be dispatched to Workers of the Build ID determined by the\n assignment rules (or inherited). Otherwise, the final Build ID will be\n determined by the redirect rules.\n\n Once a Workflow completes its first Workflow Task in a particular Build ID it\n stays in that Build ID regardless of changes to assignment rules. Redirect\n rules can be used to move the workflow to another compatible Build ID.\n\n When using Worker Versioning on a Task Queue, in the steady state,\n there should typically be a single assignment rule to send all new executions\n to the latest Build ID. Existence of at least one such "unconditional"\n rule at all times is enforces by the system, unless the `force` flag is used\n by the user when replacing/deleting these rules (for exceptional cases).\n\n During a deployment, one or more additional rules can be added to assign a\n subset of the tasks to a new Build ID based on a "ramp percentage".\n\n When there are multiple assignment rules for a Task Queue, the rules are\n evaluated in order, starting from index 0. The first applicable rule will be\n applied and the rest will be ignored.\n\n In the event that no assignment rule is applicable on a task (or the Task\n Queue is simply not versioned), the tasks will be dispatched to an\n unversioned Worker.',
  },
)

export type BuildIdAssignmentRule = Static<typeof BuildIdAssignmentRuleSchema>

export const TaskQueueReachabilitySchema = Type.Object(
  {
    taskQueue: Type.Optional(Type.String()),
    reachability: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('TASK_REACHABILITY_UNSPECIFIED'),
          Type.Literal('TASK_REACHABILITY_NEW_WORKFLOWS'),
          Type.Literal('TASK_REACHABILITY_EXISTING_WORKFLOWS'),
          Type.Literal('TASK_REACHABILITY_OPEN_WORKFLOWS'),
          Type.Literal('TASK_REACHABILITY_CLOSED_WORKFLOWS'),
        ]),
        {
          description:
            'Task reachability for a worker in a single task queue.\n See the TaskReachability docstring for information about each enum variant.\n If reachability is empty, this worker is considered unreachable in this task queue.',
        },
      ),
    ),
  },
  {
    ref: 'TaskQueueReachability',
    description: 'Reachability of tasks for a worker on a single task queue.',
  },
)

export type TaskQueueReachability = Static<typeof TaskQueueReachabilitySchema>

export const BuildIdReachabilitySchema = Type.Object(
  {
    buildId: Type.Optional(Type.String({ description: 'A build id or empty if unversioned.' })),
    taskQueueReachability: Type.Optional(
      Type.Array(TaskQueueReachabilitySchema, { description: 'Reachability per task queue.' }),
    ),
  },
  {
    ref: 'BuildIdReachability',
    description: 'Reachability of tasks for a worker by build id, in one or more task queues.',
  },
)

export type BuildIdReachability = Static<typeof BuildIdReachabilitySchema>

export const CalendarSpecSchema = Type.Object(
  {
    second: Type.Optional(Type.String({ description: 'Expression to match seconds. Default: 0' })),
    minute: Type.Optional(Type.String({ description: 'Expression to match minutes. Default: 0' })),
    hour: Type.Optional(Type.String({ description: 'Expression to match hours. Default: 0' })),
    dayOfMonth: Type.Optional(
      Type.String({
        description:
          'Expression to match days of the month. Default: *\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: standard name of field --)',
      }),
    ),
    month: Type.Optional(Type.String({ description: 'Expression to match months. Default: *' })),
    year: Type.Optional(Type.String({ description: 'Expression to match years. Default: *' })),
    dayOfWeek: Type.Optional(
      Type.String({ description: 'Expression to match days of the week. Default: *' }),
    ),
    comment: Type.Optional(
      Type.String({ description: 'Free-form comment describing the intention of this spec.' }),
    ),
  },
  {
    ref: 'CalendarSpec',
    description:
      'CalendarSpec describes an event specification relative to the calendar,\n similar to a traditional cron specification, but with labeled fields. Each\n field can be one of:\n   *: matches always\n   x: matches when the field equals x\n   x/y : matches when the field equals x+n*y where n is an integer\n   x-z: matches when the field is between x and z inclusive\n   w,x,y,...: matches when the field is one of the listed values\n Each x, y, z, ... is either a decimal integer, or a month or day of week name\n or abbreviation (in the appropriate fields).\n A timestamp matches if all fields match.\n Note that fields have different default values, for convenience.\n Note that the special case that some cron implementations have for treating\n day_of_month and day_of_week as "or" instead of "and" when both are set is\n not implemented.\n day_of_week can accept 0 or 7 as Sunday\n CalendarSpec gets compiled into StructuredCalendarSpec, which is what will be\n returned if you describe the schedule.',
  },
)

export type CalendarSpec = Static<typeof CalendarSpecSchema>

export const CallbackNexusSchema = Type.Object(
  {
    url: Type.Optional(Type.String({ description: 'Callback URL.' })),
    header: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Header to attach to callback request.',
      }),
    ),
  },
  { ref: 'Callback_Nexus' },
)

export type CallbackNexus = Static<typeof CallbackNexusSchema>

export const CallbackInternalSchema = Type.Object(
  { data: Type.Optional(Type.String({ description: 'Opaque internal data.' })) },
  {
    ref: 'Callback_Internal',
    description:
      'Callbacks to be delivered internally within the system.\n This variant is not settable in the API and will be rejected by the service with an INVALID_ARGUMENT error.\n The only reason that this is exposed is because callbacks are replicated across clusters via the\n WorkflowExecutionStarted event, which is defined in the public API.',
  },
)

export type CallbackInternal = Static<typeof CallbackInternalSchema>

export const CallbackSchema = Type.Object(
  {
    nexus: Type.Optional(CallbackNexusSchema),
    internal: Type.Optional(CallbackInternalSchema),
    links: Type.Optional(
      Type.Array(LinkSchema, {
        description:
          'Links associated with the callback. It can be used to link to underlying resources of the\n callback.',
      }),
    ),
  },
  {
    ref: 'Callback',
    description:
      'Callback to attach to various events in the system, e.g. workflow run completion.',
  },
)

export type Callback = Static<typeof CallbackSchema>

export const CallbackInfoSchema = Type.Object(
  {
    callback: Type.Optional(CallbackSchema),
    registrationTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time when the callback was registered.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('CALLBACK_STATE_UNSPECIFIED'),
          Type.Literal('CALLBACK_STATE_STANDBY'),
          Type.Literal('CALLBACK_STATE_SCHEDULED'),
          Type.Literal('CALLBACK_STATE_BACKING_OFF'),
          Type.Literal('CALLBACK_STATE_FAILED'),
          Type.Literal('CALLBACK_STATE_SUCCEEDED'),
          Type.Literal('CALLBACK_STATE_BLOCKED'),
        ],
        { description: 'The current state of the callback.' },
      ),
    ),
    attempt: Type.Optional(
      Type.Integer({
        description:
          'The number of attempts made to deliver the callback.\n This number represents a minimum bound since the attempt is incremented after the callback request completes.',
      }),
    ),
    lastAttemptCompleteTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time when the last attempt completed.',
      }),
    ),
    lastAttemptFailure: Type.Optional(FailureSchema),
    nextAttemptScheduleTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time when the next attempt is scheduled.',
      }),
    ),
    blockedReason: Type.Optional(
      Type.String({
        description: 'If the state is BLOCKED, blocked reason provides additional information.',
      }),
    ),
  },
  {
    ref: 'CallbackInfo',
    description:
      'Common callback information. Specific CallbackInfo messages should embed this and may include additional fields.',
  },
)

export type CallbackInfo = Static<typeof CallbackInfoSchema>

export const ChildWorkflowExecutionCanceledEventAttributesSchema = Type.Object(
  {
    details: Type.Optional(PayloadsSchema),
    namespace: Type.Optional(
      Type.String({
        description:
          'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      }),
    ),
    namespaceId: Type.Optional(Type.String()),
    workflowExecution: Type.Optional(WorkflowExecutionSchema),
    workflowType: Type.Optional(WorkflowTypeSchema),
    initiatedEventId: Type.Optional(
      Type.String({
        description:
          'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
      }),
    ),
    startedEventId: Type.Optional(
      Type.String({
        description:
          'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
      }),
    ),
  },
  { ref: 'ChildWorkflowExecutionCanceledEventAttributes' },
)

export type ChildWorkflowExecutionCanceledEventAttributes = Static<
  typeof ChildWorkflowExecutionCanceledEventAttributesSchema
>

export const ChildWorkflowExecutionCompletedEventAttributesSchema = Type.Object(
  {
    result: Type.Optional(PayloadsSchema),
    namespace: Type.Optional(
      Type.String({
        description:
          'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      }),
    ),
    namespaceId: Type.Optional(Type.String()),
    workflowExecution: Type.Optional(WorkflowExecutionSchema),
    workflowType: Type.Optional(WorkflowTypeSchema),
    initiatedEventId: Type.Optional(
      Type.String({
        description:
          'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
      }),
    ),
    startedEventId: Type.Optional(
      Type.String({
        description:
          'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
      }),
    ),
  },
  { ref: 'ChildWorkflowExecutionCompletedEventAttributes' },
)

export type ChildWorkflowExecutionCompletedEventAttributes = Static<
  typeof ChildWorkflowExecutionCompletedEventAttributesSchema
>

export const ChildWorkflowExecutionFailedEventAttributesSchema = Type.Object(
  {
    failure: Type.Optional(FailureSchema),
    namespace: Type.Optional(
      Type.String({
        description:
          'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      }),
    ),
    namespaceId: Type.Optional(Type.String()),
    workflowExecution: Type.Optional(WorkflowExecutionSchema),
    workflowType: Type.Optional(WorkflowTypeSchema),
    initiatedEventId: Type.Optional(
      Type.String({
        description:
          'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
      }),
    ),
    startedEventId: Type.Optional(
      Type.String({
        description:
          'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
      }),
    ),
    retryState: Type.Optional(
      Type.Union([
        Type.Literal('RETRY_STATE_UNSPECIFIED'),
        Type.Literal('RETRY_STATE_IN_PROGRESS'),
        Type.Literal('RETRY_STATE_NON_RETRYABLE_FAILURE'),
        Type.Literal('RETRY_STATE_TIMEOUT'),
        Type.Literal('RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED'),
        Type.Literal('RETRY_STATE_RETRY_POLICY_NOT_SET'),
        Type.Literal('RETRY_STATE_INTERNAL_SERVER_ERROR'),
        Type.Literal('RETRY_STATE_CANCEL_REQUESTED'),
      ]),
    ),
  },
  { ref: 'ChildWorkflowExecutionFailedEventAttributes' },
)

export type ChildWorkflowExecutionFailedEventAttributes = Static<
  typeof ChildWorkflowExecutionFailedEventAttributesSchema
>

export const ChildWorkflowExecutionStartedEventAttributesSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.String({
        description:
          'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      }),
    ),
    namespaceId: Type.Optional(Type.String()),
    initiatedEventId: Type.Optional(
      Type.String({
        description:
          'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
      }),
    ),
    workflowExecution: Type.Optional(WorkflowExecutionSchema),
    workflowType: Type.Optional(WorkflowTypeSchema),
    header: Type.Optional(HeaderSchema),
  },
  { ref: 'ChildWorkflowExecutionStartedEventAttributes' },
)

export type ChildWorkflowExecutionStartedEventAttributes = Static<
  typeof ChildWorkflowExecutionStartedEventAttributesSchema
>

export const ChildWorkflowExecutionTerminatedEventAttributesSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.String({
        description:
          'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      }),
    ),
    namespaceId: Type.Optional(Type.String()),
    workflowExecution: Type.Optional(WorkflowExecutionSchema),
    workflowType: Type.Optional(WorkflowTypeSchema),
    initiatedEventId: Type.Optional(
      Type.String({
        description:
          'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
      }),
    ),
    startedEventId: Type.Optional(
      Type.String({
        description:
          'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
      }),
    ),
  },
  { ref: 'ChildWorkflowExecutionTerminatedEventAttributes' },
)

export type ChildWorkflowExecutionTerminatedEventAttributes = Static<
  typeof ChildWorkflowExecutionTerminatedEventAttributesSchema
>

export const ChildWorkflowExecutionTimedOutEventAttributesSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.String({
        description:
          'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      }),
    ),
    namespaceId: Type.Optional(Type.String()),
    workflowExecution: Type.Optional(WorkflowExecutionSchema),
    workflowType: Type.Optional(WorkflowTypeSchema),
    initiatedEventId: Type.Optional(
      Type.String({
        description:
          'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
      }),
    ),
    startedEventId: Type.Optional(
      Type.String({
        description:
          'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
      }),
    ),
    retryState: Type.Optional(
      Type.Union([
        Type.Literal('RETRY_STATE_UNSPECIFIED'),
        Type.Literal('RETRY_STATE_IN_PROGRESS'),
        Type.Literal('RETRY_STATE_NON_RETRYABLE_FAILURE'),
        Type.Literal('RETRY_STATE_TIMEOUT'),
        Type.Literal('RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED'),
        Type.Literal('RETRY_STATE_RETRY_POLICY_NOT_SET'),
        Type.Literal('RETRY_STATE_INTERNAL_SERVER_ERROR'),
        Type.Literal('RETRY_STATE_CANCEL_REQUESTED'),
      ]),
    ),
  },
  { ref: 'ChildWorkflowExecutionTimedOutEventAttributes' },
)

export type ChildWorkflowExecutionTimedOutEventAttributes = Static<
  typeof ChildWorkflowExecutionTimedOutEventAttributesSchema
>

export const ClusterReplicationConfigSchema = Type.Object(
  { clusterName: Type.Optional(Type.String()) },
  { ref: 'ClusterReplicationConfig' },
)

export type ClusterReplicationConfig = Static<typeof ClusterReplicationConfigSchema>

export const CompatibleBuildIdRedirectRuleSchema = Type.Object(
  {
    sourceBuildId: Type.Optional(Type.String()),
    targetBuildId: Type.Optional(
      Type.String({
        description:
          'Target Build ID must be compatible with the Source Build ID; that is it\n must be able to process event histories made by the Source Build ID by\n using [Patching](https://docs.temporal.io/workflows#patching) or other\n means.',
      }),
    ),
  },
  {
    ref: 'CompatibleBuildIdRedirectRule',
    description:
      "These rules apply to tasks assigned to a particular Build ID\n (`source_build_id`) to redirect them to another *compatible* Build ID\n (`target_build_id`).\n\n It is user's responsibility to ensure that the target Build ID is compatible\n with the source Build ID (e.g. by using the Patching API).\n\n Most deployments are not expected to need these rules, however following\n situations can greatly benefit from redirects:\n  - Need to move long-running Workflow Executions from an old Build ID to a\n    newer one.\n  - Need to hotfix some broken or stuck Workflow Executions.\n\n In steady state, redirect rules are beneficial when dealing with old\n Executions ran on now-decommissioned Build IDs:\n  - To redirecting the Workflow Queries to the current (compatible) Build ID.\n  - To be able to Reset an old Execution so it can run on the current\n    (compatible) Build ID.\n\n Redirect rules can be chained.",
  },
)

export type CompatibleBuildIdRedirectRule = Static<typeof CompatibleBuildIdRedirectRuleSchema>

export const CompatibleVersionSetSchema = Type.Object(
  {
    buildIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'All the compatible versions, unordered, except for the last element, which is considered the set "default".',
      }),
    ),
  },
  {
    ref: 'CompatibleVersionSet',
    description:
      'Used by the worker versioning APIs, represents an unordered set of one or more versions which are\n considered to be compatible with each other. Currently the versions are always worker build IDs.',
  },
)

export type CompatibleVersionSet = Static<typeof CompatibleVersionSetSchema>

export const ComputeProviderSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description:
          'Type of the compute provider. This string is implementation-specific and\n can be used by implementations to understand how to interpret the\n contents of the provider_details field.',
      }),
    ),
    details: Type.Optional(PayloadSchema),
    nexusEndpoint: Type.Optional(
      Type.String({
        description:
          'Optional. If the compute provider is a Nexus service, this should point\n there.',
      }),
    ),
  },
  {
    ref: 'ComputeProvider',
    description:
      "ComputeProvider stores information used by a worker control plane controller\n to respond to worker lifecycle events. For example, when a Task is received\n on a TaskQueue that has no active pollers, a serverless worker lifecycle\n controller might need to invoke an AWS Lambda Function that itself ends up\n calling the SDK's worker.New() function.",
  },
)

export type ComputeProvider = Static<typeof ComputeProviderSchema>

export const ComputeScalerSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description:
          'Type of the compute scaler. this string is implementation-specific and\n can be used by implementations to understand how to interpret the\n contents of the scaler_details field.',
      }),
    ),
    details: Type.Optional(PayloadSchema),
  },
  {
    ref: 'ComputeScaler',
    description:
      'ComputeScaler instructs the Temporal Service when to scale up or down the number of\n Workers that comprise a WorkerDeployment.',
  },
)

export type ComputeScaler = Static<typeof ComputeScalerSchema>

export const ComputeConfigScalingGroupSchema = Type.Object(
  {
    taskQueueTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('TASK_QUEUE_TYPE_UNSPECIFIED'),
          Type.Literal('TASK_QUEUE_TYPE_WORKFLOW'),
          Type.Literal('TASK_QUEUE_TYPE_ACTIVITY'),
          Type.Literal('TASK_QUEUE_TYPE_NEXUS'),
        ]),
        {
          description:
            'Optional. The set of task queue types this scaling group serves.\n If not provided, this scaling group serves all not otherwise defined\n task types.',
        },
      ),
    ),
    provider: Type.Optional(ComputeProviderSchema),
    scaler: Type.Optional(ComputeScalerSchema),
  },
  { ref: 'ComputeConfigScalingGroup' },
)

export type ComputeConfigScalingGroup = Static<typeof ComputeConfigScalingGroupSchema>

export const ComputeConfigSchema = Type.Object(
  {
    scalingGroups: Type.Optional(
      Type.Record(Type.String(), ComputeConfigScalingGroupSchema, {
        description:
          'Each scaling group describes a compute config for a specific subset of the worker\n deployment version: covering a specific set of task types and/or regions.\n Having different configurations for different task types, allows independent\n tuning of activity and workflow task processing (for example).\n\n The key of the map is the ID of the scaling group used to reference it in subsequent\n update calls.',
      }),
    ),
  },
  {
    ref: 'ComputeConfig',
    description:
      'ComputeConfig stores configuration that helps a worker control plane\n controller understand *when* and *how* to respond to worker lifecycle\n events.',
  },
)

export type ComputeConfig = Static<typeof ComputeConfigSchema>

export const ComputeConfigScalingGroupSummarySchema = Type.Object(
  {
    taskQueueTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('TASK_QUEUE_TYPE_UNSPECIFIED'),
          Type.Literal('TASK_QUEUE_TYPE_WORKFLOW'),
          Type.Literal('TASK_QUEUE_TYPE_ACTIVITY'),
          Type.Literal('TASK_QUEUE_TYPE_NEXUS'),
        ]),
      ),
    ),
    providerType: Type.Optional(Type.String()),
  },
  { ref: 'ComputeConfigScalingGroupSummary' },
)

export type ComputeConfigScalingGroupSummary = Static<typeof ComputeConfigScalingGroupSummarySchema>

export const ComputeConfigScalingGroupUpdateSchema = Type.Object(
  {
    scalingGroup: Type.Optional(ComputeConfigScalingGroupSchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'Controls which fields from `scaling_group` will be applied. Semantics:\n - Mask is ignored for new scaling groups (only applicable when scaling group already exists).\n - Empty mask for an existing scaling group is no-op: no change.\n - Non-empty mask for an existing scaling group will update/unset only to the fields\n   mentioned in the mask.\n - Accepted paths: "task_queue_types", "provider", "provider.type", "provider.details",\n   "provider.nexus_endpoint", "scaler", "scaler.type", "scaler.details"',
      }),
    ),
  },
  { ref: 'ComputeConfigScalingGroupUpdate' },
)

export type ComputeConfigScalingGroupUpdate = Static<typeof ComputeConfigScalingGroupUpdateSchema>

export const ComputeConfigSummarySchema = Type.Object(
  {
    scalingGroups: Type.Optional(
      Type.Record(Type.String(), ComputeConfigScalingGroupSummarySchema),
    ),
  },
  {
    ref: 'ComputeConfigSummary',
    description: 'A subset of information in ComputeConfig optimized for list views.',
  },
)

export type ComputeConfigSummary = Static<typeof ComputeConfigSummarySchema>

export const ConfigMetadataSchema = Type.Object(
  {
    reason: Type.Optional(Type.String({ description: 'Reason for why the config was set.' })),
    updateIdentity: Type.Optional(
      Type.String({
        description: "Identity of the last updater.\n Set by the request's identity field.",
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ format: 'date-time', description: 'Time of the last update.' }),
    ),
  },
  { ref: 'ConfigMetadata' },
)

export type ConfigMetadata = Static<typeof ConfigMetadataSchema>

export const CountActivityExecutionsResponseAggregationGroupSchema = Type.Object(
  { groupValues: Type.Optional(Type.Array(PayloadSchema)), count: Type.Optional(Type.String()) },
  { ref: 'CountActivityExecutionsResponse_AggregationGroup' },
)

export type CountActivityExecutionsResponseAggregationGroup = Static<
  typeof CountActivityExecutionsResponseAggregationGroupSchema
>

export const CountActivityExecutionsResponseSchema = Type.Object(
  {
    count: Type.Optional(
      Type.String({
        description:
          'If `query` is not grouping by any field, the count is an approximate number\n of activities that match the query.\n If `query` is grouping by a field, the count is simply the sum of the counts\n of the groups returned in the response. This number can be smaller than the\n total number of activities matching the query.',
      }),
    ),
    groups: Type.Optional(
      Type.Array(CountActivityExecutionsResponseAggregationGroupSchema, {
        description:
          'Contains the groups if the request is grouping by a field.\n The list might not be complete, and the counts of each group is approximate.',
      }),
    ),
  },
  { ref: 'CountActivityExecutionsResponse' },
)

export type CountActivityExecutionsResponse = Static<typeof CountActivityExecutionsResponseSchema>

export const CountNexusOperationExecutionsResponseAggregationGroupSchema = Type.Object(
  { groupValues: Type.Optional(Type.Array(PayloadSchema)), count: Type.Optional(Type.String()) },
  { ref: 'CountNexusOperationExecutionsResponse_AggregationGroup' },
)

export type CountNexusOperationExecutionsResponseAggregationGroup = Static<
  typeof CountNexusOperationExecutionsResponseAggregationGroupSchema
>

export const CountNexusOperationExecutionsResponseSchema = Type.Object(
  {
    count: Type.Optional(
      Type.String({
        description:
          'If `query` is not grouping by any field, the count is an approximate number\n of operations that match the query.\n If `query` is grouping by a field, the count is simply the sum of the counts\n of the groups returned in the response. This number can be smaller than the\n total number of operations matching the query.',
      }),
    ),
    groups: Type.Optional(
      Type.Array(CountNexusOperationExecutionsResponseAggregationGroupSchema, {
        description:
          'Contains the groups if the request is grouping by a field.\n The list might not be complete, and the counts of each group is approximate.',
      }),
    ),
  },
  { ref: 'CountNexusOperationExecutionsResponse' },
)

export type CountNexusOperationExecutionsResponse = Static<
  typeof CountNexusOperationExecutionsResponseSchema
>

export const CountSchedulesResponseAggregationGroupSchema = Type.Object(
  { groupValues: Type.Optional(Type.Array(PayloadSchema)), count: Type.Optional(Type.String()) },
  { ref: 'CountSchedulesResponse_AggregationGroup' },
)

export type CountSchedulesResponseAggregationGroup = Static<
  typeof CountSchedulesResponseAggregationGroupSchema
>

export const CountSchedulesResponseSchema = Type.Object(
  {
    count: Type.Optional(
      Type.String({
        description:
          'If `query` is not grouping by any field, the count is an approximate number\n of schedules that match the query.\n If `query` is grouping by a field, the count is simply the sum of the counts\n of the groups returned in the response. This number can be smaller than the\n total number of schedules matching the query.',
      }),
    ),
    groups: Type.Optional(
      Type.Array(CountSchedulesResponseAggregationGroupSchema, {
        description:
          'Contains the groups if the request is grouping by a field.\n The list might not be complete, and the counts of each group is approximate.',
      }),
    ),
  },
  { ref: 'CountSchedulesResponse' },
)

export type CountSchedulesResponse = Static<typeof CountSchedulesResponseSchema>

export const CountWorkflowExecutionsResponseAggregationGroupSchema = Type.Object(
  { groupValues: Type.Optional(Type.Array(PayloadSchema)), count: Type.Optional(Type.String()) },
  { ref: 'CountWorkflowExecutionsResponse_AggregationGroup' },
)

export type CountWorkflowExecutionsResponseAggregationGroup = Static<
  typeof CountWorkflowExecutionsResponseAggregationGroupSchema
>

export const CountWorkflowExecutionsResponseSchema = Type.Object(
  {
    count: Type.Optional(
      Type.String({
        description:
          'If `query` is not grouping by any field, the count is an approximate number\n of workflows that matches the query.\n If `query` is grouping by a field, the count is simply the sum of the counts\n of the groups returned in the response. This number can be smaller than the\n total number of workflows matching the query.',
      }),
    ),
    groups: Type.Optional(
      Type.Array(CountWorkflowExecutionsResponseAggregationGroupSchema, {
        description:
          '`groups` contains the groups if the request is grouping by a field.\n The list might not be complete, and the counts of each group is approximate.',
      }),
    ),
  },
  { ref: 'CountWorkflowExecutionsResponse' },
)

export type CountWorkflowExecutionsResponse = Static<typeof CountWorkflowExecutionsResponseSchema>

export const EndpointTargetWorkerSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String({ description: 'Namespace to route requests to.' })),
    taskQueue: Type.Optional(
      Type.String({ description: 'Nexus task queue to route requests to.' }),
    ),
  },
  {
    ref: 'EndpointTarget_Worker',
    description: 'Target a worker polling on a Nexus task queue in a specific namespace.',
  },
)

export type EndpointTargetWorker = Static<typeof EndpointTargetWorkerSchema>

export const EndpointTargetExternalSchema = Type.Object(
  { url: Type.Optional(Type.String({ description: 'URL to call.' })) },
  {
    ref: 'EndpointTarget_External',
    description:
      'Target an external server by URL.\n At a later point, this will support providing credentials, in the meantime, an http.RoundTripper can be injected\n into the server to modify the request.',
  },
)

export type EndpointTargetExternal = Static<typeof EndpointTargetExternalSchema>

export const EndpointTargetSchema = Type.Object(
  {
    worker: Type.Optional(EndpointTargetWorkerSchema),
    external: Type.Optional(EndpointTargetExternalSchema),
  },
  { ref: 'EndpointTarget', description: 'Target to route requests to.' },
)

export type EndpointTarget = Static<typeof EndpointTargetSchema>

export const EndpointSpecSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Endpoint name, unique for this cluster. Must match `[a-zA-Z_][a-zA-Z0-9_]*`.\n Renaming an endpoint breaks all workflow callers that reference this endpoint, causing operations to fail.',
      }),
    ),
    description: Type.Optional(PayloadSchema),
    target: Type.Optional(EndpointTargetSchema),
  },
  { ref: 'EndpointSpec', description: 'Contains mutable fields for an Endpoint.' },
)

export type EndpointSpec = Static<typeof EndpointSpecSchema>

export const CreateNexusEndpointRequestSchema = Type.Object(
  { spec: Type.Optional(EndpointSpecSchema) },
  { ref: 'CreateNexusEndpointRequest' },
)

export type CreateNexusEndpointRequest = Static<typeof CreateNexusEndpointRequestSchema>

export const EndpointSchema = Type.Object(
  {
    version: Type.Optional(
      Type.String({
        description:
          'Data version for this endpoint, incremented for every update issued via the UpdateNexusEndpoint API.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'Unique server-generated endpoint ID.' })),
    spec: Type.Optional(EndpointSpecSchema),
    createdTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the endpoint was created.\n (-- api-linter: core::0142::time-field-names=disabled\n     aip.dev/not-precedent: Not following linter rules. --)',
      }),
    ),
    lastModifiedTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the endpoint was last modified.\n Will not be set if the endpoint has never been modified.\n (-- api-linter: core::0142::time-field-names=disabled\n     aip.dev/not-precedent: Not following linter rules. --)',
      }),
    ),
    urlPrefix: Type.Optional(
      Type.String({
        description:
          "Server exposed URL prefix for invocation of operations on this endpoint.\n This doesn't include the protocol, hostname or port as the server does not know how it should be accessed\n publicly. The URL is stable in the face of endpoint renames.",
      }),
    ),
  },
  {
    ref: 'Endpoint',
    description:
      'A cluster-global binding from an endpoint ID to a target for dispatching incoming Nexus requests.',
  },
)

export type Endpoint = Static<typeof EndpointSchema>

export const CreateNexusEndpointResponseSchema = Type.Object(
  { endpoint: Type.Optional(EndpointSchema) },
  { ref: 'CreateNexusEndpointResponse' },
)

export type CreateNexusEndpointResponse = Static<typeof CreateNexusEndpointResponseSchema>

export const RangeSchema = Type.Object(
  {
    start: Type.Optional(Type.Integer({ description: 'Start of range (inclusive).' })),
    end: Type.Optional(Type.Integer({ description: 'End of range (inclusive).' })),
    step: Type.Optional(Type.Integer({ description: 'Step (optional, default 1).' })),
  },
  {
    ref: 'Range',
    description:
      'Range represents a set of integer values, used to match fields of a calendar\n time in StructuredCalendarSpec. If end < start, then end is interpreted as\n equal to start. This means you can use a Range with start set to a value, and\n end and step unset (defaulting to 0) to represent a single value.',
  },
)

export type Range = Static<typeof RangeSchema>

export const StructuredCalendarSpecSchema = Type.Object(
  {
    second: Type.Optional(Type.Array(RangeSchema, { description: 'Match seconds (0-59)' })),
    minute: Type.Optional(Type.Array(RangeSchema, { description: 'Match minutes (0-59)' })),
    hour: Type.Optional(Type.Array(RangeSchema, { description: 'Match hours (0-23)' })),
    dayOfMonth: Type.Optional(
      Type.Array(RangeSchema, {
        description:
          'Match days of the month (1-31)\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: standard name of field --)',
      }),
    ),
    month: Type.Optional(Type.Array(RangeSchema, { description: 'Match months (1-12)' })),
    year: Type.Optional(Type.Array(RangeSchema, { description: 'Match years.' })),
    dayOfWeek: Type.Optional(
      Type.Array(RangeSchema, { description: 'Match days of the week (0-6; 0 is Sunday).' }),
    ),
    comment: Type.Optional(
      Type.String({ description: 'Free-form comment describing the intention of this spec.' }),
    ),
  },
  {
    ref: 'StructuredCalendarSpec',
    description:
      'StructuredCalendarSpec describes an event specification relative to the\n calendar, in a form that\'s easy to work with programmatically. Each field can\n be one or more ranges.\n A timestamp matches if at least one range of each field matches the\n corresponding fields of the timestamp, except for year: if year is missing,\n that means all years match. For all fields besides year, at least one Range\n must be present to match anything.\n Relative expressions such as "last day of the month" or "third Monday" are not currently\n representable; callers must enumerate the concrete days they require.',
  },
)

export type StructuredCalendarSpec = Static<typeof StructuredCalendarSpecSchema>

export const IntervalSpecSchema = Type.Object(
  {
    interval: Type.Optional(
      Type.String({ pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$' }),
    ),
    phase: Type.Optional(Type.String({ pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$' })),
  },
  {
    ref: 'IntervalSpec',
    description:
      'IntervalSpec matches times that can be expressed as:\n epoch + n * interval + phase\n where n is an integer.\n phase defaults to zero if missing. interval is required.\n Both interval and phase must be non-negative and are truncated to the nearest\n second before any calculations.\n For example, an interval of 1 hour with phase of zero would match every hour,\n on the hour. The same interval but a phase of 19 minutes would match every\n xx:19:00. An interval of 28 days with phase zero would match\n 2022-02-17T00:00:00Z (among other times). The same interval with a phase of 3\n days, 5 hours, and 23 minutes would match 2022-02-20T05:23:00Z instead.',
  },
)

export type IntervalSpec = Static<typeof IntervalSpecSchema>

export const ScheduleSpecSchema = Type.Object(
  {
    structuredCalendar: Type.Optional(
      Type.Array(StructuredCalendarSpecSchema, {
        description: 'Calendar-based specifications of times.',
      }),
    ),
    cronString: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'cron_string holds a traditional cron specification as a string. It\n accepts 5, 6, or 7 fields, separated by spaces, and interprets them the\n same way as CalendarSpec.\n 5 fields:         minute, hour, day_of_month, month, day_of_week\n 6 fields:         minute, hour, day_of_month, month, day_of_week, year\n 7 fields: second, minute, hour, day_of_month, month, day_of_week, year\n If year is not given, it defaults to *. If second is not given, it\n defaults to 0.\n Shorthands @yearly, @monthly, @weekly, @daily, and @hourly are also\n accepted instead of the 5-7 time fields.\n Optionally, the string can be preceded by CRON_TZ=<timezone name> or\n TZ=<timezone name>, which will get copied to timezone_name. (There must\n not also be a timezone_name present.)\n Optionally "#" followed by a comment can appear at the end of the string.\n Note that the special case that some cron implementations have for\n treating day_of_month and day_of_week as "or" instead of "and" when both\n are set is not implemented.\n @every <interval>[/<phase>] is accepted and gets compiled into an\n IntervalSpec instead. <interval> and <phase> should be a decimal integer\n with a unit suffix s, m, h, or d.',
      }),
    ),
    calendar: Type.Optional(
      Type.Array(CalendarSpecSchema, { description: 'Calendar-based specifications of times.' }),
    ),
    interval: Type.Optional(
      Type.Array(IntervalSpecSchema, { description: 'Interval-based specifications of times.' }),
    ),
    excludeCalendar: Type.Optional(
      Type.Array(CalendarSpecSchema, {
        description:
          'Any timestamps matching any of exclude_* will be skipped.\n Deprecated. Use exclude_structured_calendar.',
      }),
    ),
    excludeStructuredCalendar: Type.Optional(Type.Array(StructuredCalendarSpecSchema)),
    startTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'If start_time is set, any timestamps before start_time will be skipped.\n (Together, start_time and end_time make an inclusive interval.)',
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'If end_time is set, any timestamps after end_time will be skipped.',
      }),
    ),
    jitter: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'All timestamps will be incremented by a random value from 0 to this\n amount of jitter. Default: 0',
      }),
    ),
    timezoneName: Type.Optional(
      Type.String({
        description:
          'Time zone to interpret all calendar-based specs in.\n\n If unset, defaults to UTC. We recommend using UTC for your application if\n at all possible, to avoid various surprising properties of time zones.\n\n Time zones may be provided by name, corresponding to names in the IANA\n time zone database (see https://www.iana.org/time-zones). The definition\n will be loaded by the Temporal server from the environment it runs in.\n\n If your application requires more control over the time zone definition\n used, it may pass in a complete definition in the form of a TZif file\n from the time zone database. If present, this will be used instead of\n loading anything from the environment. You are then responsible for\n updating timezone_data when the definition changes.\n\n Calendar spec matching is based on literal matching of the clock time\n with no special handling of DST: if you write a calendar spec that fires\n at 2:30am and specify a time zone that follows DST, that action will not\n be triggered on the day that has no 2:30am. Similarly, an action that\n fires at 1:30am will be triggered twice on the day that has two 1:30s.\n\n Also note that no actions are taken on leap-seconds (e.g. 23:59:60 UTC).',
      }),
    ),
    timezoneData: Type.Optional(Type.String()),
  },
  {
    ref: 'ScheduleSpec',
    description:
      "ScheduleSpec is a complete description of a set of absolute timestamps\n (possibly infinite) that an action should occur at. The meaning of a\n ScheduleSpec depends only on its contents and never changes, except that the\n definition of a time zone can change over time (most commonly, when daylight\n saving time policy changes for an area). To create a totally self-contained\n ScheduleSpec, use UTC or include timezone_data.\n\n For input, you can provide zero or more of: structured_calendar, calendar,\n cron_string, interval, and exclude_structured_calendar, and all of them will\n be used (the schedule will take action at the union of all of their times,\n minus the ones that match exclude_structured_calendar).\n\n On input, calendar and cron_string fields will be compiled into\n structured_calendar (and maybe interval and timezone_name), so if you\n Describe a schedule, you'll see only structured_calendar, interval, etc.\n\n If a spec has no matching times after the current time, then the schedule\n will be subject to automatic deletion (after several days).",
  },
)

export type ScheduleSpec = Static<typeof ScheduleSpecSchema>

export const MemoSchema = Type.Object(
  { fields: Type.Optional(Type.Record(Type.String(), PayloadSchema)) },
  {
    ref: 'Memo',
    description:
      'A user-defined set of *unindexed* fields that are exposed when listing/searching workflows',
  },
)

export type Memo = Static<typeof MemoSchema>

export const NewWorkflowExecutionInfoSchema = Type.Object(
  {
    workflowId: Type.Optional(Type.String()),
    workflowType: Type.Optional(WorkflowTypeSchema),
    taskQueue: Type.Optional(TaskQueueSchema),
    input: Type.Optional(PayloadsSchema),
    workflowExecutionTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Total workflow execution timeout including retries and continue as new.',
      }),
    ),
    workflowRunTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Timeout of a single workflow run.',
      }),
    ),
    workflowTaskTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Timeout of a single workflow task.',
      }),
    ),
    workflowIdReusePolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED'),
          Type.Literal('WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE'),
          Type.Literal('WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY'),
          Type.Literal('WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE'),
          Type.Literal('WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING'),
        ],
        { description: 'Default: WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.' },
      ),
    ),
    retryPolicy: Type.Optional(RetryPolicySchema),
    cronSchedule: Type.Optional(
      Type.String({
        description: 'See https://docs.temporal.io/docs/content/what-is-a-temporal-cron-job/',
      }),
    ),
    memo: Type.Optional(MemoSchema),
    searchAttributes: Type.Optional(SearchAttributesSchema),
    header: Type.Optional(HeaderSchema),
    userMetadata: Type.Optional(UserMetadataSchema),
    versioningOverride: Type.Optional(VersioningOverrideSchema),
    priority: Type.Optional(PrioritySchema),
  },
  {
    ref: 'NewWorkflowExecutionInfo',
    description:
      'NewWorkflowExecutionInfo is a shared message that encapsulates all the\n required arguments to starting a workflow in different contexts.',
  },
)

export type NewWorkflowExecutionInfo = Static<typeof NewWorkflowExecutionInfoSchema>

export const ScheduleActionSchema = Type.Object(
  { startWorkflow: Type.Optional(NewWorkflowExecutionInfoSchema) },
  { ref: 'ScheduleAction' },
)

export type ScheduleAction = Static<typeof ScheduleActionSchema>

export const SchedulePoliciesSchema = Type.Object(
  {
    overlapPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('SCHEDULE_OVERLAP_POLICY_UNSPECIFIED'),
          Type.Literal('SCHEDULE_OVERLAP_POLICY_SKIP'),
          Type.Literal('SCHEDULE_OVERLAP_POLICY_BUFFER_ONE'),
          Type.Literal('SCHEDULE_OVERLAP_POLICY_BUFFER_ALL'),
          Type.Literal('SCHEDULE_OVERLAP_POLICY_CANCEL_OTHER'),
          Type.Literal('SCHEDULE_OVERLAP_POLICY_TERMINATE_OTHER'),
          Type.Literal('SCHEDULE_OVERLAP_POLICY_ALLOW_ALL'),
        ],
        {
          description:
            'Policy for overlaps.\n Note that this can be changed after a schedule has taken some actions,\n and some changes might produce unintuitive results. In general, the later\n policy overrides the earlier policy.',
        },
      ),
    ),
    catchupWindow: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          "Policy for catchups:\n If the Temporal server misses an action due to one or more components\n being down, and comes back up, the action will be run if the scheduled\n time is within this window from the current time.\n This value defaults to one year, and can't be less than 10 seconds.",
      }),
    ),
    pauseOnFailure: Type.Optional(
      Type.Boolean({
        description:
          'If true, and a workflow run fails or times out, turn on "paused".\n This applies after retry policies: the full chain of retries must fail to\n trigger a pause here.',
      }),
    ),
    keepOriginalWorkflowId: Type.Optional(
      Type.Boolean({
        description:
          'If true, and the action would start a workflow, a timestamp will not be\n appended to the scheduled workflow id.',
      }),
    ),
  },
  { ref: 'SchedulePolicies' },
)

export type SchedulePolicies = Static<typeof SchedulePoliciesSchema>

export const ScheduleStateSchema = Type.Object(
  {
    notes: Type.Optional(
      Type.String({
        description:
          'Informative human-readable message with contextual notes, e.g. the reason\n a schedule is paused. The system may overwrite this message on certain\n conditions, e.g. when pause-on-failure happens.',
      }),
    ),
    paused: Type.Optional(
      Type.Boolean({ description: 'If true, do not take any actions based on the schedule spec.' }),
    ),
    limitedActions: Type.Optional(
      Type.Boolean({
        description:
          'If limited_actions is true, decrement remaining_actions after each\n action, and do not take any more scheduled actions if remaining_actions\n is zero. Actions may still be taken by explicit request (i.e. trigger\n immediately or backfill). Skipped actions (due to overlap policy) do not\n count against remaining actions.\n If a schedule has no more remaining actions, then the schedule will be\n subject to automatic deletion (after several days).',
      }),
    ),
    remainingActions: Type.Optional(Type.String()),
  },
  { ref: 'ScheduleState' },
)

export type ScheduleState = Static<typeof ScheduleStateSchema>

export const ScheduleSchema = Type.Object(
  {
    spec: Type.Optional(ScheduleSpecSchema),
    action: Type.Optional(ScheduleActionSchema),
    policies: Type.Optional(SchedulePoliciesSchema),
    state: Type.Optional(ScheduleStateSchema),
  },
  { ref: 'Schedule' },
)

export type Schedule = Static<typeof ScheduleSchema>

export const TriggerImmediatelyRequestSchema = Type.Object(
  {
    overlapPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('SCHEDULE_OVERLAP_POLICY_UNSPECIFIED'),
          Type.Literal('SCHEDULE_OVERLAP_POLICY_SKIP'),
          Type.Literal('SCHEDULE_OVERLAP_POLICY_BUFFER_ONE'),
          Type.Literal('SCHEDULE_OVERLAP_POLICY_BUFFER_ALL'),
          Type.Literal('SCHEDULE_OVERLAP_POLICY_CANCEL_OTHER'),
          Type.Literal('SCHEDULE_OVERLAP_POLICY_TERMINATE_OTHER'),
          Type.Literal('SCHEDULE_OVERLAP_POLICY_ALLOW_ALL'),
        ],
        { description: 'If set, override overlap policy for this one request.' },
      ),
    ),
    scheduledTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Timestamp used for the identity of the target workflow.\n If not set the default value is the current time.',
      }),
    ),
  },
  { ref: 'TriggerImmediatelyRequest' },
)

export type TriggerImmediatelyRequest = Static<typeof TriggerImmediatelyRequestSchema>

export const SchedulePatchSchema = Type.Object(
  {
    triggerImmediately: Type.Optional(TriggerImmediatelyRequestSchema),
    backfillRequest: Type.Optional(
      Type.Array(BackfillRequestSchema, {
        description:
          'If set, runs though the specified time period(s) and takes actions as if that time\n passed by right now, all at once. The overlap policy can be overridden for the\n scope of the backfill.',
      }),
    ),
    pause: Type.Optional(
      Type.String({
        description:
          'If set, change the state to paused or unpaused (respectively) and set the\n notes field to the value of the string.',
      }),
    ),
    unpause: Type.Optional(Type.String()),
  },
  { ref: 'SchedulePatch' },
)

export type SchedulePatch = Static<typeof SchedulePatchSchema>

export const CreateScheduleRequestSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.String({ description: 'The namespace the schedule should be created in.' }),
    ),
    scheduleId: Type.Optional(Type.String({ description: 'The id of the new schedule.' })),
    schedule: Type.Optional(ScheduleSchema),
    initialPatch: Type.Optional(SchedulePatchSchema),
    identity: Type.Optional(
      Type.String({ description: 'The identity of the client who initiated this request.' }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'A unique identifier for this create request for idempotence. Typically UUIDv4.',
      }),
    ),
    memo: Type.Optional(MemoSchema),
    searchAttributes: Type.Optional(SearchAttributesSchema),
  },
  {
    ref: 'CreateScheduleRequest',
    description:
      '(-- api-linter: core::0203::optional=disabled\n     aip.dev/not-precedent: field_behavior annotation not available in our gogo fork --)',
  },
)

export type CreateScheduleRequest = Static<typeof CreateScheduleRequestSchema>

export const CreateScheduleResponseSchema = Type.Object(
  { conflictToken: Type.Optional(Type.String()) },
  { ref: 'CreateScheduleResponse' },
)

export type CreateScheduleResponse = Static<typeof CreateScheduleResponseSchema>

export const CreateWorkerDeploymentRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    deploymentName: Type.Optional(
      Type.String({
        description:
          'The name of the Worker Deployment to create. If a Worker Deployment with\n this name already exists, an error will be returned.',
      }),
    ),
    identity: Type.Optional(
      Type.String({
        description: 'Optional. The identity of the client who initiated this request.',
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'A unique identifier for this create request for idempotence. Typically UUIDv4.',
      }),
    ),
  },
  { ref: 'CreateWorkerDeploymentRequest', description: 'Creates a new WorkerDeployment.' },
)

export type CreateWorkerDeploymentRequest = Static<typeof CreateWorkerDeploymentRequestSchema>

export const CreateWorkerDeploymentResponseSchema = Type.Object(
  {
    conflictToken: Type.Optional(
      Type.String({
        description:
          'This value is returned so that it can be optionally passed to APIs that\n write to the WorkerDeployment state to ensure that the state did not\n change between this API call and a future write.',
      }),
    ),
  },
  { ref: 'CreateWorkerDeploymentResponse' },
)

export type CreateWorkerDeploymentResponse = Static<typeof CreateWorkerDeploymentResponseSchema>

export const CreateWorkerDeploymentVersionRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    deploymentVersion: Type.Optional(WorkerDeploymentVersionSchema),
    computeConfig: Type.Optional(ComputeConfigSchema),
    identity: Type.Optional(
      Type.String({
        description: 'Optional. The identity of the client who initiated this request.',
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'A unique identifier for this create request for idempotence. Typically UUIDv4.\n If a second request with the same ID is recieved, it is considered a successful no-op.\n Retrying with a different request ID for the same deployment name + build ID is an error.',
      }),
    ),
  },
  {
    ref: 'CreateWorkerDeploymentVersionRequest',
    description: 'Creates a new WorkerDeploymentVersion.',
  },
)

export type CreateWorkerDeploymentVersionRequest = Static<
  typeof CreateWorkerDeploymentVersionRequestSchema
>

export const CreateWorkerDeploymentVersionResponseSchema = Type.Object(
  {},
  { ref: 'CreateWorkerDeploymentVersionResponse' },
)

export type CreateWorkerDeploymentVersionResponse = Static<
  typeof CreateWorkerDeploymentVersionResponseSchema
>

export const WorkflowRuleSpecActivityStartingTriggerSchema = Type.Object(
  {
    predicate: Type.Optional(
      Type.String({
        description:
          'Activity predicate is a SQL-like string filter parameter.\n It is used to match against workflow data.\n The following activity attributes are supported as part of the predicate:\n - ActivityType: An Activity Type is the mapping of a name to an Activity Definition..\n - ActivityId: The ID of the activity.\n - ActivityAttempt: The number attempts of the activity.\n - BackoffInterval: The current amount of time between scheduled attempts of the activity.\n - ActivityStatus: The status of the activity. Can be one of "Scheduled", "Started", "Paused".\n - TaskQueue: The name of the task queue the workflow specified that the activity should run on.\n Activity predicate support the following operators:\n  * =, !=, >, >=, <, <=\n  * AND, OR, ()\n  * BETWEEN ... AND\n    STARTS_WITH',
      }),
    ),
  },
  {
    ref: 'WorkflowRuleSpec_ActivityStartingTrigger',
    description: 'Activity trigger will be triggered when an activity is about to start.',
  },
)

export type WorkflowRuleSpecActivityStartingTrigger = Static<
  typeof WorkflowRuleSpecActivityStartingTriggerSchema
>

export const WorkflowRuleActionActionActivityPauseSchema = Type.Object(
  {},
  { ref: 'WorkflowRuleAction_ActionActivityPause' },
)

export type WorkflowRuleActionActionActivityPause = Static<
  typeof WorkflowRuleActionActionActivityPauseSchema
>

export const WorkflowRuleActionSchema = Type.Object(
  { activityPause: Type.Optional(WorkflowRuleActionActionActivityPauseSchema) },
  { ref: 'WorkflowRuleAction' },
)

export type WorkflowRuleAction = Static<typeof WorkflowRuleActionSchema>

export const WorkflowRuleSpecSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'The id of the new workflow rule. Must be unique within the namespace.\n Can be set by the user, and can have business meaning.',
      }),
    ),
    activityStart: Type.Optional(WorkflowRuleSpecActivityStartingTriggerSchema),
    visibilityQuery: Type.Optional(
      Type.String({
        description:
          'Restricted Visibility query.\n This query is used to filter workflows in this namespace to which this rule should apply.\n It is applied to any running workflow each time a triggering event occurs, before the trigger predicate is evaluated.\n The following workflow attributes are supported:\n - WorkflowType\n - WorkflowId\n - StartTime\n - ExecutionStatus',
      }),
    ),
    actions: Type.Optional(
      Type.Array(WorkflowRuleActionSchema, {
        description:
          'WorkflowRuleAction to be taken when the rule is triggered and predicate is matched.',
      }),
    ),
    expirationTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Expiration time of the rule. After this time, the rule will be deleted.\n Can be empty if the rule should never expire.',
      }),
    ),
  },
  { ref: 'WorkflowRuleSpec' },
)

export type WorkflowRuleSpec = Static<typeof WorkflowRuleSpecSchema>

export const CreateWorkflowRuleRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    spec: Type.Optional(WorkflowRuleSpecSchema),
    forceScan: Type.Optional(
      Type.Boolean({
        description:
          'If true, the rule will be applied to the currently running workflows via batch job.\n If not set , the rule will only be applied when triggering condition is satisfied.\n visibility_query in the rule will be used to select the workflows to apply the rule to.',
      }),
    ),
    requestId: Type.Optional(
      Type.String({ description: 'Used to de-dupe requests. Typically should be UUID.' }),
    ),
    identity: Type.Optional(
      Type.String({
        description: 'Identity of the actor who created the rule. Will be stored with the rule.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Rule description.Will be stored with the rule.' }),
    ),
  },
  { ref: 'CreateWorkflowRuleRequest' },
)

export type CreateWorkflowRuleRequest = Static<typeof CreateWorkflowRuleRequestSchema>

export const WorkflowRuleSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ format: 'date-time', description: 'Rule creation time.' }),
    ),
    spec: Type.Optional(WorkflowRuleSpecSchema),
    createdByIdentity: Type.Optional(
      Type.String({
        description:
          'Identity of the actor that created the rule\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: It is better reflect the intent this way, we will also have updated_by. --)\n (-- api-linter: core::0142::time-field-names=disabled\n     aip.dev/not-precedent: Same as above. All other options sounds clumsy --)',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Rule description.' })),
  },
  {
    ref: 'WorkflowRule',
    description:
      'WorkflowRule describes a rule that can be applied to any workflow in this namespace.',
  },
)

export type WorkflowRule = Static<typeof WorkflowRuleSchema>

export const CreateWorkflowRuleResponseSchema = Type.Object(
  {
    rule: Type.Optional(WorkflowRuleSchema),
    jobId: Type.Optional(
      Type.String({
        description: 'Batch Job ID if force-scan flag was provided. Otherwise empty.',
      }),
    ),
  },
  { ref: 'CreateWorkflowRuleResponse' },
)

export type CreateWorkflowRuleResponse = Static<typeof CreateWorkflowRuleResponseSchema>

export const DataBlobSchema = Type.Object(
  {
    encodingType: Type.Optional(
      Type.Union([
        Type.Literal('ENCODING_TYPE_UNSPECIFIED'),
        Type.Literal('ENCODING_TYPE_PROTO3'),
        Type.Literal('ENCODING_TYPE_JSON'),
      ]),
    ),
    data: Type.Optional(Type.String()),
  },
  { ref: 'DataBlob' },
)

export type DataBlob = Static<typeof DataBlobSchema>

export const DeclinedTargetVersionUpgradeSchema = Type.Object(
  {
    deploymentVersion: Type.Optional(WorkerDeploymentVersionSchema),
    revisionNumber: Type.Optional(
      Type.String({
        description:
          "Revision number of the task queue routing config at the time the target\n was declined. If an incoming target's revision is <= this value, it is\n not newer and is not used for deciding whether or not to suppress the\n upgrade signal.",
      }),
    ),
  },
  {
    ref: 'DeclinedTargetVersionUpgrade',
    description:
      'Wrapper for a target deployment version that the SDK declined to upgrade to.\n See declined_target_version_upgrade on WorkflowExecutionStartedEventAttributes.',
  },
)

export type DeclinedTargetVersionUpgrade = Static<typeof DeclinedTargetVersionUpgradeSchema>

export const DeleteNexusEndpointResponseSchema = Type.Object(
  {},
  { ref: 'DeleteNexusEndpointResponse' },
)

export type DeleteNexusEndpointResponse = Static<typeof DeleteNexusEndpointResponseSchema>

export const DeleteScheduleResponseSchema = Type.Object({}, { ref: 'DeleteScheduleResponse' })

export type DeleteScheduleResponse = Static<typeof DeleteScheduleResponseSchema>

export const DeleteWorkerDeploymentResponseSchema = Type.Object(
  {},
  { ref: 'DeleteWorkerDeploymentResponse' },
)

export type DeleteWorkerDeploymentResponse = Static<typeof DeleteWorkerDeploymentResponseSchema>

export const DeleteWorkerDeploymentVersionResponseSchema = Type.Object(
  {},
  { ref: 'DeleteWorkerDeploymentVersionResponse' },
)

export type DeleteWorkerDeploymentVersionResponse = Static<
  typeof DeleteWorkerDeploymentVersionResponseSchema
>

export const DeleteWorkflowRuleResponseSchema = Type.Object(
  {},
  { ref: 'DeleteWorkflowRuleResponse' },
)

export type DeleteWorkflowRuleResponse = Static<typeof DeleteWorkflowRuleResponseSchema>

export const DeploymentInfoTaskQueueInfoSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('TASK_QUEUE_TYPE_UNSPECIFIED'),
        Type.Literal('TASK_QUEUE_TYPE_WORKFLOW'),
        Type.Literal('TASK_QUEUE_TYPE_ACTIVITY'),
        Type.Literal('TASK_QUEUE_TYPE_NEXUS'),
      ]),
    ),
    firstPollerTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When server saw the first poller for this task queue in this deployment.',
      }),
    ),
  },
  { ref: 'DeploymentInfo_TaskQueueInfo' },
)

export type DeploymentInfoTaskQueueInfo = Static<typeof DeploymentInfoTaskQueueInfoSchema>

export const DeploymentInfoSchema = Type.Object(
  {
    deployment: Type.Optional(DeploymentSchema),
    createTime: Type.Optional(Type.String({ format: 'date-time' })),
    taskQueueInfos: Type.Optional(Type.Array(DeploymentInfoTaskQueueInfoSchema)),
    metadata: Type.Optional(
      Type.Record(Type.String(), PayloadSchema, {
        description:
          'A user-defined set of key-values. Can be updated as part of write operations to the\n deployment, such as `SetCurrentDeployment`.',
      }),
    ),
    isCurrent: Type.Optional(
      Type.Boolean({
        description: 'If this deployment is the current deployment of its deployment series.',
      }),
    ),
  },
  {
    ref: 'DeploymentInfo',
    description:
      '`DeploymentInfo` holds information about a deployment. Deployment information is tracked\n automatically by server as soon as the first poll from that deployment reaches the server. There\n can be multiple task queue workers in a single deployment which are listed in this message.\n Deprecated.',
  },
)

export type DeploymentInfo = Static<typeof DeploymentInfoSchema>

export const DeploymentListInfoSchema = Type.Object(
  {
    deployment: Type.Optional(DeploymentSchema),
    createTime: Type.Optional(Type.String({ format: 'date-time' })),
    isCurrent: Type.Optional(
      Type.Boolean({
        description: 'If this deployment is the current deployment of its deployment series.',
      }),
    ),
  },
  {
    ref: 'DeploymentListInfo',
    description:
      "DeploymentListInfo is an abbreviated set of fields from DeploymentInfo that's returned in\n ListDeployments.\n Deprecated.",
  },
)

export type DeploymentListInfo = Static<typeof DeploymentListInfoSchema>

export const DeploymentTransitionSchema = Type.Object(
  { deployment: Type.Optional(DeploymentSchema) },
  {
    ref: 'DeploymentTransition',
    description:
      'Holds information about ongoing transition of a workflow execution from one deployment to another.\n Deprecated. Use DeploymentVersionTransition.',
  },
)

export type DeploymentTransition = Static<typeof DeploymentTransitionSchema>

export const DeploymentVersionTransitionSchema = Type.Object(
  {
    version: Type.Optional(Type.String({ description: 'Deprecated. Use `deployment_version`.' })),
    deploymentVersion: Type.Optional(WorkerDeploymentVersionSchema),
  },
  {
    ref: 'DeploymentVersionTransition',
    description:
      'Holds information about ongoing transition of a workflow execution from one worker\n deployment version to another.\n Experimental. Might change in the future.',
  },
)

export type DeploymentVersionTransition = Static<typeof DeploymentVersionTransitionSchema>

export const DescribeActivityExecutionResponseSchema = Type.Object(
  {
    runId: Type.Optional(
      Type.String({
        description:
          'The run ID of the activity, useful when run_id was not specified in the request.',
      }),
    ),
    info: Type.Optional(ActivityExecutionInfoSchema),
    input: Type.Optional(PayloadsSchema),
    outcome: Type.Optional(ActivityExecutionOutcomeSchema),
    longPollToken: Type.Optional(
      Type.String({
        description:
          'Token for follow-on long-poll requests. Absent only if the activity is complete.',
      }),
    ),
    callbacks: Type.Optional(
      Type.Array(CallbackInfoSchema, {
        description: 'Callbacks attached to this activity execution and their current state.',
      }),
    ),
  },
  { ref: 'DescribeActivityExecutionResponse' },
)

export type DescribeActivityExecutionResponse = Static<
  typeof DescribeActivityExecutionResponseSchema
>

export const DescribeBatchOperationResponseSchema = Type.Object(
  {
    operationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('BATCH_OPERATION_TYPE_UNSPECIFIED'),
          Type.Literal('BATCH_OPERATION_TYPE_TERMINATE'),
          Type.Literal('BATCH_OPERATION_TYPE_CANCEL'),
          Type.Literal('BATCH_OPERATION_TYPE_SIGNAL'),
          Type.Literal('BATCH_OPERATION_TYPE_DELETE'),
          Type.Literal('BATCH_OPERATION_TYPE_RESET'),
          Type.Literal('BATCH_OPERATION_TYPE_UPDATE_EXECUTION_OPTIONS'),
          Type.Literal('BATCH_OPERATION_TYPE_UNPAUSE_ACTIVITY'),
          Type.Literal('BATCH_OPERATION_TYPE_UPDATE_ACTIVITY_OPTIONS'),
          Type.Literal('BATCH_OPERATION_TYPE_RESET_ACTIVITY'),
        ],
        { description: 'Batch operation type' },
      ),
    ),
    jobId: Type.Optional(Type.String({ description: 'Batch job ID' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('BATCH_OPERATION_STATE_UNSPECIFIED'),
          Type.Literal('BATCH_OPERATION_STATE_RUNNING'),
          Type.Literal('BATCH_OPERATION_STATE_COMPLETED'),
          Type.Literal('BATCH_OPERATION_STATE_FAILED'),
        ],
        { description: 'Batch operation state' },
      ),
    ),
    startTime: Type.Optional(
      Type.String({ format: 'date-time', description: 'Batch operation start time' }),
    ),
    closeTime: Type.Optional(
      Type.String({ format: 'date-time', description: 'Batch operation close time' }),
    ),
    totalOperationCount: Type.Optional(Type.String({ description: 'Total operation count' })),
    completeOperationCount: Type.Optional(Type.String({ description: 'Complete operation count' })),
    failureOperationCount: Type.Optional(Type.String({ description: 'Failure operation count' })),
    identity: Type.Optional(
      Type.String({ description: 'Identity indicates the operator identity' }),
    ),
    reason: Type.Optional(
      Type.String({ description: 'Reason indicates the reason to stop a operation' }),
    ),
  },
  { ref: 'DescribeBatchOperationResponse' },
)

export type DescribeBatchOperationResponse = Static<typeof DescribeBatchOperationResponseSchema>

export const DescribeDeploymentResponseSchema = Type.Object(
  { deploymentInfo: Type.Optional(DeploymentInfoSchema) },
  {
    ref: 'DescribeDeploymentResponse',
    description: '[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later',
  },
)

export type DescribeDeploymentResponse = Static<typeof DescribeDeploymentResponseSchema>

export const NamespaceInfoCapabilitiesSchema = Type.Object(
  {
    eagerWorkflowStart: Type.Optional(
      Type.Boolean({ description: 'True if the namespace supports eager workflow start.' }),
    ),
    syncUpdate: Type.Optional(
      Type.Boolean({ description: 'True if the namespace supports sync update' }),
    ),
    asyncUpdate: Type.Optional(
      Type.Boolean({ description: 'True if the namespace supports async update' }),
    ),
    workerHeartbeats: Type.Optional(
      Type.Boolean({ description: 'True if the namespace supports worker heartbeats' }),
    ),
    reportedProblemsSearchAttribute: Type.Optional(
      Type.Boolean({
        description: 'True if the namespace supports reported problems search attribute',
      }),
    ),
    workflowPause: Type.Optional(
      Type.Boolean({ description: 'True if the namespace supports pausing workflows' }),
    ),
    standaloneActivities: Type.Optional(
      Type.Boolean({ description: 'True if the namespace supports standalone activities' }),
    ),
    workerPollCompleteOnShutdown: Type.Optional(
      Type.Boolean({
        description:
          'True if the namespace supports server-side completion of outstanding worker polls on shutdown.\n When enabled, the server will complete polls for workers that send WorkerInstanceKey in their\n poll requests and call ShutdownWorker with the same WorkerInstanceKey. The poll will return\n an empty response. When this flag is true, workers should allow polls to return gracefully\n rather than terminating any open polls on shutdown.',
      }),
    ),
    pollerAutoscaling: Type.Optional(
      Type.Boolean({ description: 'True if the namespace supports poller autoscaling' }),
    ),
    workerCommands: Type.Optional(
      Type.Boolean({
        description:
          'True if the namespace supports worker commands (server-to-worker communication via control queues).',
      }),
    ),
  },
  {
    ref: 'NamespaceInfo_Capabilities',
    description:
      'Namespace capability details. Should contain what features are enabled in a namespace.',
  },
)

export type NamespaceInfoCapabilities = Static<typeof NamespaceInfoCapabilitiesSchema>

export const NamespaceInfoLimitsSchema = Type.Object(
  {
    blobSizeLimitError: Type.Optional(
      Type.String({
        description:
          'Maximum size in bytes for payload fields in workflow history events\n (e.g., workflow/activity inputs and results, failure details, signal payloads).\n When exceeded, the server will reject the operation with an error.',
      }),
    ),
    memoSizeLimitError: Type.Optional(
      Type.String({ description: 'Maximum total memo size in bytes per workflow execution.' }),
    ),
  },
  { ref: 'NamespaceInfo_Limits' },
)

export type NamespaceInfoLimits = Static<typeof NamespaceInfoLimitsSchema>

export const NamespaceInfoSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    state: Type.Optional(
      Type.Union([
        Type.Literal('NAMESPACE_STATE_UNSPECIFIED'),
        Type.Literal('NAMESPACE_STATE_REGISTERED'),
        Type.Literal('NAMESPACE_STATE_DEPRECATED'),
        Type.Literal('NAMESPACE_STATE_DELETED'),
      ]),
    ),
    description: Type.Optional(Type.String()),
    ownerEmail: Type.Optional(Type.String()),
    data: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'A key-value map for any customized purpose.',
      }),
    ),
    id: Type.Optional(Type.String()),
    capabilities: Type.Optional(NamespaceInfoCapabilitiesSchema),
    limits: Type.Optional(NamespaceInfoLimitsSchema),
    supportsSchedules: Type.Optional(
      Type.Boolean({
        description:
          'Whether scheduled workflows are supported on this namespace. This is only needed\n temporarily while the feature is experimental, so we can give it a high tag.',
      }),
    ),
  },
  { ref: 'NamespaceInfo' },
)

export type NamespaceInfo = Static<typeof NamespaceInfoSchema>

export const NamespaceConfigSchema = Type.Object(
  {
    workflowExecutionRetentionTtl: Type.Optional(
      Type.String({ pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$' }),
    ),
    badBinaries: Type.Optional(BadBinariesSchema),
    historyArchivalState: Type.Optional(
      Type.Union(
        [
          Type.Literal('ARCHIVAL_STATE_UNSPECIFIED'),
          Type.Literal('ARCHIVAL_STATE_DISABLED'),
          Type.Literal('ARCHIVAL_STATE_ENABLED'),
        ],
        {
          description:
            'If unspecified (ARCHIVAL_STATE_UNSPECIFIED) then default server configuration is used.',
        },
      ),
    ),
    historyArchivalUri: Type.Optional(Type.String()),
    visibilityArchivalState: Type.Optional(
      Type.Union(
        [
          Type.Literal('ARCHIVAL_STATE_UNSPECIFIED'),
          Type.Literal('ARCHIVAL_STATE_DISABLED'),
          Type.Literal('ARCHIVAL_STATE_ENABLED'),
        ],
        {
          description:
            'If unspecified (ARCHIVAL_STATE_UNSPECIFIED) then default server configuration is used.',
        },
      ),
    ),
    visibilityArchivalUri: Type.Optional(Type.String()),
    customSearchAttributeAliases: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Map from field name to alias.' }),
    ),
  },
  { ref: 'NamespaceConfig' },
)

export type NamespaceConfig = Static<typeof NamespaceConfigSchema>

export const NamespaceReplicationConfigSchema = Type.Object(
  {
    activeClusterName: Type.Optional(Type.String()),
    clusters: Type.Optional(Type.Array(ClusterReplicationConfigSchema)),
    state: Type.Optional(
      Type.Union([
        Type.Literal('REPLICATION_STATE_UNSPECIFIED'),
        Type.Literal('REPLICATION_STATE_NORMAL'),
        Type.Literal('REPLICATION_STATE_HANDOVER'),
      ]),
    ),
  },
  { ref: 'NamespaceReplicationConfig' },
)

export type NamespaceReplicationConfig = Static<typeof NamespaceReplicationConfigSchema>

export const FailoverStatusSchema = Type.Object(
  {
    failoverTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the Cluster switched to the following failover_version',
      }),
    ),
    failoverVersion: Type.Optional(Type.String()),
  },
  {
    ref: 'FailoverStatus',
    description: 'Represents a historical replication status of a Namespace',
  },
)

export type FailoverStatus = Static<typeof FailoverStatusSchema>

export const DescribeNamespaceResponseSchema = Type.Object(
  {
    namespaceInfo: Type.Optional(NamespaceInfoSchema),
    config: Type.Optional(NamespaceConfigSchema),
    replicationConfig: Type.Optional(NamespaceReplicationConfigSchema),
    failoverVersion: Type.Optional(Type.String()),
    isGlobalNamespace: Type.Optional(Type.Boolean()),
    failoverHistory: Type.Optional(
      Type.Array(FailoverStatusSchema, {
        description:
          'Contains the historical state of failover_versions for the cluster, truncated to contain only the last N\n states to ensure that the list does not grow unbounded.',
      }),
    ),
  },
  { ref: 'DescribeNamespaceResponse' },
)

export type DescribeNamespaceResponse = Static<typeof DescribeNamespaceResponseSchema>

export const NexusOperationExecutionCancellationInfoSchema = Type.Object(
  {
    requestedTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time when cancellation was requested.',
      }),
    ),
    state: Type.Optional(
      Type.Union([
        Type.Literal('NEXUS_OPERATION_CANCELLATION_STATE_UNSPECIFIED'),
        Type.Literal('NEXUS_OPERATION_CANCELLATION_STATE_SCHEDULED'),
        Type.Literal('NEXUS_OPERATION_CANCELLATION_STATE_BACKING_OFF'),
        Type.Literal('NEXUS_OPERATION_CANCELLATION_STATE_SUCCEEDED'),
        Type.Literal('NEXUS_OPERATION_CANCELLATION_STATE_FAILED'),
        Type.Literal('NEXUS_OPERATION_CANCELLATION_STATE_TIMED_OUT'),
        Type.Literal('NEXUS_OPERATION_CANCELLATION_STATE_BLOCKED'),
      ]),
    ),
    attempt: Type.Optional(
      Type.Integer({
        description:
          'The number of attempts made to deliver the cancel operation request.\n This number represents a minimum bound since the attempt is incremented after the request completes.',
      }),
    ),
    lastAttemptCompleteTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time when the last attempt completed.',
      }),
    ),
    lastAttemptFailure: Type.Optional(FailureSchema),
    nextAttemptScheduleTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time when the next attempt is scheduled.',
      }),
    ),
    blockedReason: Type.Optional(
      Type.String({
        description: 'If the state is BLOCKED, blocked reason provides additional information.',
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description: 'A reason that may be specified in the CancelNexusOperationRequest.',
      }),
    ),
  },
  {
    ref: 'NexusOperationExecutionCancellationInfo',
    description:
      'NexusOperationExecutionCancellationInfo contains the state of a Nexus operation cancellation.',
  },
)

export type NexusOperationExecutionCancellationInfo = Static<
  typeof NexusOperationExecutionCancellationInfoSchema
>

export const NexusOperationExecutionInfoSchema = Type.Object(
  {
    operationId: Type.Optional(
      Type.String({
        description:
          'Unique identifier of this Nexus operation within its namespace along with run ID (below).',
      }),
    ),
    runId: Type.Optional(Type.String()),
    endpoint: Type.Optional(
      Type.String({
        description: "Endpoint name, resolved to a URL via the cluster's endpoint registry.",
      }),
    ),
    service: Type.Optional(Type.String({ description: 'Service name.' })),
    operation: Type.Optional(Type.String({ description: 'Operation name.' })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('NEXUS_OPERATION_EXECUTION_STATUS_UNSPECIFIED'),
          Type.Literal('NEXUS_OPERATION_EXECUTION_STATUS_RUNNING'),
          Type.Literal('NEXUS_OPERATION_EXECUTION_STATUS_COMPLETED'),
          Type.Literal('NEXUS_OPERATION_EXECUTION_STATUS_FAILED'),
          Type.Literal('NEXUS_OPERATION_EXECUTION_STATUS_CANCELED'),
          Type.Literal('NEXUS_OPERATION_EXECUTION_STATUS_TERMINATED'),
          Type.Literal('NEXUS_OPERATION_EXECUTION_STATUS_TIMED_OUT'),
        ],
        {
          description:
            'A general status for this operation, indicates whether it is currently running or in one of the terminal statuses.\n Updated once when the operation is originally scheduled, and again when it reaches a terminal status.',
        },
      ),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('PENDING_NEXUS_OPERATION_STATE_UNSPECIFIED'),
          Type.Literal('PENDING_NEXUS_OPERATION_STATE_SCHEDULED'),
          Type.Literal('PENDING_NEXUS_OPERATION_STATE_BACKING_OFF'),
          Type.Literal('PENDING_NEXUS_OPERATION_STATE_STARTED'),
          Type.Literal('PENDING_NEXUS_OPERATION_STATE_BLOCKED'),
        ],
        { description: 'More detailed breakdown of NEXUS_OPERATION_EXECUTION_STATUS_RUNNING.' },
      ),
    ),
    scheduleToCloseTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Schedule-to-close timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    scheduleToStartTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Schedule-to-start timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    startToCloseTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Start-to-close timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    attempt: Type.Optional(
      Type.Integer({
        description:
          'The number of attempts made to deliver the start operation request.\n This number is approximate, it is incremented when a task is added to the history queue.\n In practice, there could be more attempts if a task is executed but fails to commit, or less attempts if a task\n was never executed.',
      }),
    ),
    scheduleTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Time the operation was originally scheduled via a StartNexusOperation request.',
      }),
    ),
    expirationTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Scheduled time + schedule to close timeout.',
      }),
    ),
    closeTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time when the operation transitioned to a closed state.',
      }),
    ),
    lastAttemptCompleteTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time when the last attempt completed.',
      }),
    ),
    lastAttemptFailure: Type.Optional(FailureSchema),
    nextAttemptScheduleTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time when the next attempt is scheduled.',
      }),
    ),
    executionDuration: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Elapsed time from schedule_time to now for running operations or to close_time for closed\n operations, including all attempts and backoff between attempts.',
      }),
    ),
    cancellationInfo: Type.Optional(NexusOperationExecutionCancellationInfoSchema),
    blockedReason: Type.Optional(
      Type.String({
        description: 'If the state is BLOCKED, blocked reason provides additional information.',
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'Server-generated request ID used as an idempotency token when submitting start requests to\n the handler. Distinct from the request_id in StartNexusOperationRequest, which is the\n caller-side idempotency key for the StartNexusOperation RPC itself.',
      }),
    ),
    operationToken: Type.Optional(
      Type.String({
        description:
          'Operation token. Only set for asynchronous operations after a successful StartOperation call.',
      }),
    ),
    stateTransitionCount: Type.Optional(
      Type.String({
        description: "Incremented each time the operation's state is mutated in persistence.",
      }),
    ),
    searchAttributes: Type.Optional(SearchAttributesSchema),
    nexusHeader: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Header for context propagation and tracing purposes.',
      }),
    ),
    userMetadata: Type.Optional(UserMetadataSchema),
    links: Type.Optional(
      Type.Array(LinkSchema, {
        description: 'Links attached by the handler of this operation on start or completion.',
      }),
    ),
    identity: Type.Optional(
      Type.String({ description: 'The identity of the client who started this operation.' }),
    ),
  },
  {
    ref: 'NexusOperationExecutionInfo',
    description:
      'Full current state of a standalone Nexus operation, as of the time of the request.',
  },
)

export type NexusOperationExecutionInfo = Static<typeof NexusOperationExecutionInfoSchema>

export const DescribeNexusOperationExecutionResponseSchema = Type.Object(
  {
    runId: Type.Optional(
      Type.String({
        description:
          'The run ID of the operation, useful when run_id was not specified in the request.',
      }),
    ),
    info: Type.Optional(NexusOperationExecutionInfoSchema),
    input: Type.Optional(PayloadSchema),
    result: Type.Optional(PayloadSchema),
    failure: Type.Optional(FailureSchema),
    longPollToken: Type.Optional(
      Type.String({
        description:
          'Token for follow-on long-poll requests. Absent only if the operation is complete.',
      }),
    ),
  },
  { ref: 'DescribeNexusOperationExecutionResponse' },
)

export type DescribeNexusOperationExecutionResponse = Static<
  typeof DescribeNexusOperationExecutionResponseSchema
>

export const ScheduleActionResultSchema = Type.Object(
  {
    scheduleTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Time that the action was taken (according to the schedule, including jitter).',
      }),
    ),
    actualTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time that the action was taken (real time).',
      }),
    ),
    startWorkflowResult: Type.Optional(WorkflowExecutionSchema),
    startWorkflowStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('WORKFLOW_EXECUTION_STATUS_UNSPECIFIED'),
          Type.Literal('WORKFLOW_EXECUTION_STATUS_RUNNING'),
          Type.Literal('WORKFLOW_EXECUTION_STATUS_COMPLETED'),
          Type.Literal('WORKFLOW_EXECUTION_STATUS_FAILED'),
          Type.Literal('WORKFLOW_EXECUTION_STATUS_CANCELED'),
          Type.Literal('WORKFLOW_EXECUTION_STATUS_TERMINATED'),
          Type.Literal('WORKFLOW_EXECUTION_STATUS_CONTINUED_AS_NEW'),
          Type.Literal('WORKFLOW_EXECUTION_STATUS_TIMED_OUT'),
          Type.Literal('WORKFLOW_EXECUTION_STATUS_PAUSED'),
        ],
        {
          description:
            "If the action was start_workflow, this field will reflect an\n eventually-consistent view of the started workflow's status.",
        },
      ),
    ),
  },
  { ref: 'ScheduleActionResult' },
)

export type ScheduleActionResult = Static<typeof ScheduleActionResultSchema>

export const ScheduleInfoSchema = Type.Object(
  {
    actionCount: Type.Optional(Type.String({ description: 'Number of actions taken so far.' })),
    missedCatchupWindow: Type.Optional(
      Type.String({
        description:
          'Number of times a scheduled action was skipped due to missing the catchup window.',
      }),
    ),
    overlapSkipped: Type.Optional(
      Type.String({ description: 'Number of skipped actions due to overlap.' }),
    ),
    bufferDropped: Type.Optional(
      Type.String({ description: 'Number of dropped actions due to buffer limit.' }),
    ),
    bufferSize: Type.Optional(
      Type.String({
        description:
          'Number of actions in the buffer. The buffer holds the actions that cannot\n be immediately triggered (due to the overlap policy). These actions can be a result of\n the normal schedule or a backfill.',
      }),
    ),
    runningWorkflows: Type.Optional(
      Type.Array(WorkflowExecutionSchema, {
        description:
          'Currently-running workflows started by this schedule. (There might be\n more than one if the overlap policy allows overlaps.)\n Note that the run_ids in here are the original execution run ids as\n started by the schedule. If the workflows retried, did continue-as-new,\n or were reset, they might still be running but with a different run_id.',
      }),
    ),
    recentActions: Type.Optional(
      Type.Array(ScheduleActionResultSchema, {
        description: 'Most recent ten actual action times (including manual triggers).',
      }),
    ),
    futureActionTimes: Type.Optional(
      Type.Array(Type.String({ format: 'date-time' }), {
        description: 'Next ten scheduled action times.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamps of schedule creation and last update.',
      }),
    ),
    updateTime: Type.Optional(Type.String({ format: 'date-time' })),
    invalidScheduleError: Type.Optional(Type.String({ description: 'Deprecated.' })),
  },
  { ref: 'ScheduleInfo' },
)

export type ScheduleInfo = Static<typeof ScheduleInfoSchema>

export const DescribeScheduleResponseSchema = Type.Object(
  {
    schedule: Type.Optional(ScheduleSchema),
    info: Type.Optional(ScheduleInfoSchema),
    memo: Type.Optional(MemoSchema),
    searchAttributes: Type.Optional(SearchAttributesSchema),
    conflictToken: Type.Optional(
      Type.String({
        description:
          'This value can be passed back to UpdateSchedule to ensure that the\n schedule was not modified between a Describe and an Update, which could\n lead to lost updates and other confusion.',
      }),
    ),
  },
  { ref: 'DescribeScheduleResponse' },
)

export type DescribeScheduleResponse = Static<typeof DescribeScheduleResponseSchema>

export const WorkerVersionCapabilitiesSchema = Type.Object(
  {
    buildId: Type.Optional(Type.String({ description: 'An opaque whole-worker identifier' })),
    useVersioning: Type.Optional(
      Type.Boolean({
        description:
          'If set, the worker is opting in to worker versioning, and wishes to only receive appropriate\n tasks.',
      }),
    ),
    deploymentSeriesName: Type.Optional(
      Type.String({
        description: 'Must be sent if user has set a deployment series name (versioning-3).',
      }),
    ),
  },
  {
    ref: 'WorkerVersionCapabilities',
    description:
      'Identifies the version that a worker is compatible with when polling or identifying itself,\n and whether or not this worker is opting into the build-id based versioning feature. This is\n used by matching to determine which workers ought to receive what tasks.\n Deprecated. Use WorkerDeploymentOptions instead.',
  },
)

export type WorkerVersionCapabilities = Static<typeof WorkerVersionCapabilitiesSchema>

export const WorkerDeploymentOptionsSchema = Type.Object(
  {
    deploymentName: Type.Optional(
      Type.String({ description: 'Required when `worker_versioning_mode==VERSIONED`.' }),
    ),
    buildId: Type.Optional(
      Type.String({
        description:
          'The Build ID of the worker. Required when `worker_versioning_mode==VERSIONED`, in which case,\n the worker will be part of a Deployment Version.',
      }),
    ),
    workerVersioningMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('WORKER_VERSIONING_MODE_UNSPECIFIED'),
          Type.Literal('WORKER_VERSIONING_MODE_UNVERSIONED'),
          Type.Literal('WORKER_VERSIONING_MODE_VERSIONED'),
        ],
        {
          description:
            'Required. Versioning Mode for this worker. Must be the same for all workers with the\n same `deployment_name` and `build_id` combination, across all Task Queues.\n When `worker_versioning_mode==VERSIONED`, the worker will be part of a Deployment Version.',
        },
      ),
    ),
  },
  {
    ref: 'WorkerDeploymentOptions',
    description:
      'Worker Deployment options set in SDK that need to be sent to server in every poll.',
  },
)

export type WorkerDeploymentOptions = Static<typeof WorkerDeploymentOptionsSchema>

export const PollerInfoSchema = Type.Object(
  {
    lastAccessTime: Type.Optional(Type.String({ format: 'date-time' })),
    identity: Type.Optional(Type.String()),
    ratePerSecond: Type.Optional(Type.Number()),
    workerVersionCapabilities: Type.Optional(WorkerVersionCapabilitiesSchema),
    deploymentOptions: Type.Optional(WorkerDeploymentOptionsSchema),
  },
  { ref: 'PollerInfo' },
)

export type PollerInfo = Static<typeof PollerInfoSchema>

export const TaskQueueStatsSchema = Type.Object(
  {
    approximateBacklogCount: Type.Optional(
      Type.String({
        description:
          'The approximate number of tasks backlogged in this task queue. May count expired tasks but eventually\n converges to the right value. Can be relied upon for scaling decisions.\n\n Special note for workflow task queue type: this metric does not count sticky queue tasks. However, because\n those tasks only remain valid for a few seconds, the inaccuracy becomes less significant as the backlog size\n grows.',
      }),
    ),
    approximateBacklogAge: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Approximate age of the oldest task in the backlog based on the creation time of the task at the head of\n the queue. Can be relied upon for scaling decisions.\n\n Special note for workflow task queue type: this metric does not count sticky queue tasks. However, because\n those tasks only remain valid for a few seconds, they should not affect the result when backlog is older than\n few seconds.',
      }),
    ),
    tasksAddRate: Type.Optional(
      Type.Number({
        description:
          'The approximate tasks per second added to the task queue, averaging the last 30 seconds. These includes tasks\n whether or not they were added to/dispatched from the backlog or they were dispatched immediately without going\n to the backlog (sync-matched).\n\n The difference between `tasks_add_rate` and `tasks_dispatch_rate` is a reliable metric for the rate at which\n backlog grows/shrinks.\n\n Note: the actual tasks delivered to the workers may significantly be higher than the numbers reported by\n tasks_add_rate, because:\n - Tasks can be sent to workers without going to the task queue. This is called Eager dispatch. Eager dispatch is\n   enable for activities by default in the latest SDKs.\n - Tasks going to Sticky queue are not accounted for. Note that, typically, only the first workflow task of each\n   workflow goes to a normal queue, and the rest workflow tasks go to the Sticky queue associated with a specific\n   worker instance.',
      }),
    ),
    tasksDispatchRate: Type.Optional(
      Type.Number({
        description:
          'The approximate tasks per second dispatched from the task queue, averaging the last 30 seconds. These includes\n tasks whether or not they were added to/dispatched from the backlog or they were dispatched immediately without\n going to the backlog (sync-matched).\n\n The difference between `tasks_add_rate` and `tasks_dispatch_rate` is a reliable metric for the rate at which\n backlog grows/shrinks.\n\n Note: the actual tasks delivered to the workers may significantly be higher than the numbers reported by\n tasks_dispatch_rate, because:\n - Tasks can be sent to workers without going to the task queue. This is called Eager dispatch. Eager dispatch is\n   enable for activities by default in the latest SDKs.\n - Tasks going to Sticky queue are not accounted for. Note that, typically, only the first workflow task of each\n   workflow goes to a normal queue, and the rest workflow tasks go to the Sticky queue associated with a specific\n   worker instance.',
      }),
    ),
  },
  {
    ref: 'TaskQueueStats',
    description:
      'TaskQueueStats contains statistics about task queue backlog and activity.\n\n For workflow task queue type, this result is partial because tasks sent to sticky queues are not included. Read\n comments above each metric to understand the impact of sticky queue exclusion on that metric accuracy.',
  },
)

export type TaskQueueStats = Static<typeof TaskQueueStatsSchema>

export const TaskQueueVersioningInfoSchema = Type.Object(
  {
    currentDeploymentVersion: Type.Optional(WorkerDeploymentVersionSchema),
    currentVersion: Type.Optional(
      Type.String({ description: 'Deprecated. Use `current_deployment_version`.' }),
    ),
    rampingDeploymentVersion: Type.Optional(WorkerDeploymentVersionSchema),
    rampingVersion: Type.Optional(
      Type.String({ description: 'Deprecated. Use `ramping_deployment_version`.' }),
    ),
    rampingVersionPercentage: Type.Optional(
      Type.Number({
        description:
          'Percentage of tasks that are routed to the Ramping Version instead of the Current Version.\n Valid range: [0, 100]. A 100% value means the Ramping Version is receiving full traffic but\n not yet "promoted" to be the Current Version, likely due to pending validations.\n A 0% value means the Ramping Version is receiving no traffic.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Last time versioning information of this Task Queue changed.',
      }),
    ),
  },
  { ref: 'TaskQueueVersioningInfo' },
)

export type TaskQueueVersioningInfo = Static<typeof TaskQueueVersioningInfoSchema>

export const RateLimitSchema = Type.Object(
  { requestsPerSecond: Type.Optional(Type.Number({ description: 'Zero is a valid rate limit.' })) },
  { ref: 'RateLimit' },
)

export type RateLimit = Static<typeof RateLimitSchema>

export const RateLimitConfigSchema = Type.Object(
  { rateLimit: Type.Optional(RateLimitSchema), metadata: Type.Optional(ConfigMetadataSchema) },
  { ref: 'RateLimitConfig' },
)

export type RateLimitConfig = Static<typeof RateLimitConfigSchema>

export const TaskQueueConfigSchema = Type.Object(
  {
    queueRateLimit: Type.Optional(RateLimitConfigSchema),
    fairnessKeysRateLimitDefault: Type.Optional(RateLimitConfigSchema),
    fairnessWeightOverrides: Type.Optional(
      Type.Record(Type.String(), Type.Number(), {
        description: 'If set, overrides the fairness weights for the corresponding fairness keys.',
      }),
    ),
  },
  { ref: 'TaskQueueConfig' },
)

export type TaskQueueConfig = Static<typeof TaskQueueConfigSchema>

export const DescribeTaskQueueResponseEffectiveRateLimitSchema = Type.Object(
  {
    requestsPerSecond: Type.Optional(
      Type.Number({ description: 'The effective rate limit for the task queue.' }),
    ),
    rateLimitSource: Type.Optional(
      Type.Union(
        [
          Type.Literal('RATE_LIMIT_SOURCE_UNSPECIFIED'),
          Type.Literal('RATE_LIMIT_SOURCE_API'),
          Type.Literal('RATE_LIMIT_SOURCE_WORKER'),
          Type.Literal('RATE_LIMIT_SOURCE_SYSTEM'),
        ],
        {
          description:
            'Source of the RateLimit Configuration,which can be one of the following values:\n - SOURCE_API: The rate limit that is set via the TaskQueueConfig api.\n - SOURCE_WORKER: The rate limit is the value set using the workerOptions in TaskQueueActivitiesPerSecond.\n - SOURCE_SYSTEM: The rate limit is the default value set by the system',
        },
      ),
    ),
  },
  { ref: 'DescribeTaskQueueResponse_EffectiveRateLimit' },
)

export type DescribeTaskQueueResponseEffectiveRateLimit = Static<
  typeof DescribeTaskQueueResponseEffectiveRateLimitSchema
>

export const TaskIdBlockSchema = Type.Object(
  { startId: Type.Optional(Type.String()), endId: Type.Optional(Type.String()) },
  { ref: 'TaskIdBlock' },
)

export type TaskIdBlock = Static<typeof TaskIdBlockSchema>

export const TaskQueueStatusSchema = Type.Object(
  {
    backlogCountHint: Type.Optional(Type.String()),
    readLevel: Type.Optional(Type.String()),
    ackLevel: Type.Optional(Type.String()),
    ratePerSecond: Type.Optional(Type.Number()),
    taskIdBlock: Type.Optional(TaskIdBlockSchema),
  },
  {
    ref: 'TaskQueueStatus',
    description:
      'Deprecated. Use `InternalTaskQueueStatus`. This is kept until `DescribeTaskQueue` supports legacy behavior.',
  },
)

export type TaskQueueStatus = Static<typeof TaskQueueStatusSchema>

export const TaskQueueTypeInfoSchema = Type.Object(
  {
    pollers: Type.Optional(
      Type.Array(PollerInfoSchema, {
        description:
          'Unversioned workers (with `useVersioning=false`) are reported in unversioned result even if they set a Build ID.',
      }),
    ),
    stats: Type.Optional(TaskQueueStatsSchema),
  },
  { ref: 'TaskQueueTypeInfo' },
)

export type TaskQueueTypeInfo = Static<typeof TaskQueueTypeInfoSchema>

export const TaskQueueVersionInfoSchema = Type.Object(
  {
    typesInfo: Type.Optional(
      Type.Record(Type.String(), TaskQueueTypeInfoSchema, {
        description:
          'Task Queue info per Task Type. Key is the numerical value of the temporal.api.enums.v1.TaskQueueType enum.',
      }),
    ),
    taskReachability: Type.Optional(
      Type.Union(
        [
          Type.Literal('BUILD_ID_TASK_REACHABILITY_UNSPECIFIED'),
          Type.Literal('BUILD_ID_TASK_REACHABILITY_REACHABLE'),
          Type.Literal('BUILD_ID_TASK_REACHABILITY_CLOSED_WORKFLOWS_ONLY'),
          Type.Literal('BUILD_ID_TASK_REACHABILITY_UNREACHABLE'),
        ],
        {
          description:
            "Task Reachability is eventually consistent; there may be a delay until it converges to the most\n accurate value but it is designed in a way to take the more conservative side until it converges.\n For example REACHABLE is more conservative than CLOSED_WORKFLOWS_ONLY.\n\n Note: future activities who inherit their workflow's Build ID but not its Task Queue will not be\n accounted for reachability as server cannot know if they'll happen as they do not use\n assignment rules of their Task Queue. Same goes for Child Workflows or Continue-As-New Workflows\n who inherit the parent/previous workflow's Build ID but not its Task Queue. In those cases, make\n sure to query reachability for the parent/previous workflow's Task Queue as well.",
        },
      ),
    ),
  },
  { ref: 'TaskQueueVersionInfo' },
)

export type TaskQueueVersionInfo = Static<typeof TaskQueueVersionInfoSchema>

export const DescribeTaskQueueResponseSchema = Type.Object(
  {
    pollers: Type.Optional(Type.Array(PollerInfoSchema)),
    stats: Type.Optional(TaskQueueStatsSchema),
    statsByPriorityKey: Type.Optional(
      Type.Record(Type.String(), TaskQueueStatsSchema, {
        description:
          'Task queue stats breakdown by priority key. Only contains actively used priority keys.\n Only set if `report_stats` is set on the request.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "by" is used to clarify the keys and values. --)',
      }),
    ),
    versioningInfo: Type.Optional(TaskQueueVersioningInfoSchema),
    config: Type.Optional(TaskQueueConfigSchema),
    effectiveRateLimit: Type.Optional(DescribeTaskQueueResponseEffectiveRateLimitSchema),
    taskQueueStatus: Type.Optional(TaskQueueStatusSchema),
    versionsInfo: Type.Optional(
      Type.Record(Type.String(), TaskQueueVersionInfoSchema, {
        description:
          'Deprecated.\n Only returned in ENHANCED mode.\n This map contains Task Queue information for each Build ID. Empty string as key value means unversioned.',
      }),
    ),
  },
  { ref: 'DescribeTaskQueueResponse' },
)

export type DescribeTaskQueueResponse = Static<typeof DescribeTaskQueueResponseSchema>

export const VersionDrainageInfoSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERSION_DRAINAGE_STATUS_UNSPECIFIED'),
          Type.Literal('VERSION_DRAINAGE_STATUS_DRAINING'),
          Type.Literal('VERSION_DRAINAGE_STATUS_DRAINED'),
        ],
        {
          description:
            'Set to DRAINING when the version first stops accepting new executions (is no longer current or ramping).\n Set to DRAINED when no more open pinned workflows exist on this version.',
        },
      ),
    ),
    lastChangedTime: Type.Optional(
      Type.String({ format: 'date-time', description: 'Last time the drainage status changed.' }),
    ),
    lastCheckedTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Last time the system checked for drainage of this version.',
      }),
    ),
  },
  {
    ref: 'VersionDrainageInfo',
    description:
      'Information about workflow drainage to help the user determine when it is safe\n to decommission a Version. Not present while version is current or ramping.',
  },
)

export type VersionDrainageInfo = Static<typeof VersionDrainageInfoSchema>

export const WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema = Type.Object(
  {
    version: Type.Optional(Type.String({ description: 'Deprecated. Use `deployment_version`.' })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('WORKER_DEPLOYMENT_VERSION_STATUS_UNSPECIFIED'),
          Type.Literal('WORKER_DEPLOYMENT_VERSION_STATUS_INACTIVE'),
          Type.Literal('WORKER_DEPLOYMENT_VERSION_STATUS_CURRENT'),
          Type.Literal('WORKER_DEPLOYMENT_VERSION_STATUS_RAMPING'),
          Type.Literal('WORKER_DEPLOYMENT_VERSION_STATUS_DRAINING'),
          Type.Literal('WORKER_DEPLOYMENT_VERSION_STATUS_DRAINED'),
          Type.Literal('WORKER_DEPLOYMENT_VERSION_STATUS_CREATED'),
        ],
        { description: 'The status of the Worker Deployment Version.' },
      ),
    ),
    deploymentVersion: Type.Optional(WorkerDeploymentVersionSchema),
    createTime: Type.Optional(Type.String({ format: 'date-time' })),
    drainageStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERSION_DRAINAGE_STATUS_UNSPECIFIED'),
          Type.Literal('VERSION_DRAINAGE_STATUS_DRAINING'),
          Type.Literal('VERSION_DRAINAGE_STATUS_DRAINED'),
        ],
        { description: 'Deprecated. Use `drainage_info` instead.' },
      ),
    ),
    drainageInfo: Type.Optional(VersionDrainageInfoSchema),
    currentSinceTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "Unset if not current.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: 'Since' captures the field semantics despite being a preposition. --)",
      }),
    ),
    rampingSinceTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "Unset if not ramping. Updated when the version first starts ramping, not on each ramp change.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: 'Since' captures the field semantics despite being a preposition. --)",
      }),
    ),
    routingUpdateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Last time `current_since_time`, `ramping_since_time, or `ramp_percentage` of this version changed.',
      }),
    ),
    firstActivationTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when this version first became current or ramping.',
      }),
    ),
    lastCurrentTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Timestamp when this version last became current.\n Can be used to determine whether a version has ever been Current.',
      }),
    ),
    lastDeactivationTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Timestamp when this version last stopped being current or ramping.\n Cleared if the version becomes current or ramping again.',
      }),
    ),
    computeConfig: Type.Optional(ComputeConfigSummarySchema),
  },
  { ref: 'WorkerDeploymentInfo_WorkerDeploymentVersionSummary' },
)

export type WorkerDeploymentInfoWorkerDeploymentVersionSummary = Static<
  typeof WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema
>

export const RoutingConfigSchema = Type.Object(
  {
    currentDeploymentVersion: Type.Optional(WorkerDeploymentVersionSchema),
    currentVersion: Type.Optional(
      Type.String({ description: 'Deprecated. Use `current_deployment_version`.' }),
    ),
    rampingDeploymentVersion: Type.Optional(WorkerDeploymentVersionSchema),
    rampingVersion: Type.Optional(
      Type.String({ description: 'Deprecated. Use `ramping_deployment_version`.' }),
    ),
    rampingVersionPercentage: Type.Optional(
      Type.Number({
        description:
          'Percentage of tasks that are routed to the Ramping Version instead of the Current Version.\n Valid range: [0, 100]. A 100% value means the Ramping Version is receiving full traffic but\n not yet "promoted" to be the Current Version, likely due to pending validations.\n A 0% value means the Ramping Version is receiving no traffic.',
      }),
    ),
    currentVersionChangedTime: Type.Optional(
      Type.String({ format: 'date-time', description: 'Last time current version was changed.' }),
    ),
    rampingVersionChangedTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Last time ramping version was changed. Not updated if only the ramp percentage changes.',
      }),
    ),
    rampingVersionPercentageChangedTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Last time ramping version percentage was changed.\n If ramping version is changed, this is also updated, even if the percentage stays the same.',
      }),
    ),
    revisionNumber: Type.Optional(
      Type.String({
        description:
          'Monotonically increasing value which is incremented on every mutation\n to any field of this message to achieve eventual consistency between task queues and their partitions.',
      }),
    ),
  },
  { ref: 'RoutingConfig' },
)

export type RoutingConfig = Static<typeof RoutingConfigSchema>

export const WorkerDeploymentInfoSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'Identifies a Worker Deployment. Must be unique within the namespace.',
      }),
    ),
    versionSummaries: Type.Optional(
      Type.Array(WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema, {
        description:
          'Deployment Versions that are currently tracked in this Deployment. A DeploymentVersion will be\n cleaned up automatically if all the following conditions meet:\n - It does not receive new executions (is not current or ramping)\n - It has no active pollers (see WorkerDeploymentVersionInfo.pollers_status)\n - It is drained (see WorkerDeploymentVersionInfo.drainage_status)',
      }),
    ),
    createTime: Type.Optional(Type.String({ format: 'date-time' })),
    routingConfig: Type.Optional(RoutingConfigSchema),
    lastModifierIdentity: Type.Optional(
      Type.String({
        description:
          'Identity of the last client who modified the configuration of this Deployment. Set to the\n `identity` value sent by APIs such as `SetWorkerDeploymentCurrentVersion` and\n `SetWorkerDeploymentRampingVersion`.',
      }),
    ),
    managerIdentity: Type.Optional(
      Type.String({
        description:
          'Identity of the client that has the exclusive right to make changes to this Worker Deployment.\n Empty by default.\n If this is set, clients whose identity does not match `manager_identity` will not be able to make changes\n to this Worker Deployment. They can either set their own identity as the manager or unset the field to proceed.',
      }),
    ),
    routingConfigUpdateState: Type.Optional(
      Type.Union(
        [
          Type.Literal('ROUTING_CONFIG_UPDATE_STATE_UNSPECIFIED'),
          Type.Literal('ROUTING_CONFIG_UPDATE_STATE_IN_PROGRESS'),
          Type.Literal('ROUTING_CONFIG_UPDATE_STATE_COMPLETED'),
        ],
        {
          description:
            'Indicates whether the routing_config has been fully propagated to all\n relevant task queues and their partitions.',
        },
      ),
    ),
  },
  {
    ref: 'WorkerDeploymentInfo',
    description:
      'A Worker Deployment (Deployment, for short) represents all workers serving\n a shared set of Task Queues. Typically, a Deployment represents one service or\n application.\n A Deployment contains multiple Deployment Versions, each representing a different\n version of workers. (see documentation of WorkerDeploymentVersionInfo)\n Deployment records are created in Temporal server automatically when their\n first poller arrives to the server.',
  },
)

export type WorkerDeploymentInfo = Static<typeof WorkerDeploymentInfoSchema>

export const DescribeWorkerDeploymentResponseSchema = Type.Object(
  {
    conflictToken: Type.Optional(
      Type.String({
        description:
          'This value is returned so that it can be optionally passed to APIs\n that write to the Worker Deployment state to ensure that the state\n did not change between this read and a future write.',
      }),
    ),
    workerDeploymentInfo: Type.Optional(WorkerDeploymentInfoSchema),
  },
  { ref: 'DescribeWorkerDeploymentResponse' },
)

export type DescribeWorkerDeploymentResponse = Static<typeof DescribeWorkerDeploymentResponseSchema>

export const WorkerDeploymentVersionInfoVersionTaskQueueInfoSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('TASK_QUEUE_TYPE_UNSPECIFIED'),
        Type.Literal('TASK_QUEUE_TYPE_WORKFLOW'),
        Type.Literal('TASK_QUEUE_TYPE_ACTIVITY'),
        Type.Literal('TASK_QUEUE_TYPE_NEXUS'),
      ]),
    ),
  },
  { ref: 'WorkerDeploymentVersionInfo_VersionTaskQueueInfo' },
)

export type WorkerDeploymentVersionInfoVersionTaskQueueInfo = Static<
  typeof WorkerDeploymentVersionInfoVersionTaskQueueInfoSchema
>

export const VersionMetadataSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Record(Type.String(), PayloadSchema, { description: 'Arbitrary key-values.' }),
    ),
  },
  { ref: 'VersionMetadata' },
)

export type VersionMetadata = Static<typeof VersionMetadataSchema>

export const WorkerDeploymentVersionInfoSchema = Type.Object(
  {
    version: Type.Optional(Type.String({ description: 'Deprecated. Use `deployment_version`.' })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('WORKER_DEPLOYMENT_VERSION_STATUS_UNSPECIFIED'),
          Type.Literal('WORKER_DEPLOYMENT_VERSION_STATUS_INACTIVE'),
          Type.Literal('WORKER_DEPLOYMENT_VERSION_STATUS_CURRENT'),
          Type.Literal('WORKER_DEPLOYMENT_VERSION_STATUS_RAMPING'),
          Type.Literal('WORKER_DEPLOYMENT_VERSION_STATUS_DRAINING'),
          Type.Literal('WORKER_DEPLOYMENT_VERSION_STATUS_DRAINED'),
          Type.Literal('WORKER_DEPLOYMENT_VERSION_STATUS_CREATED'),
        ],
        { description: 'The status of the Worker Deployment Version.' },
      ),
    ),
    deploymentVersion: Type.Optional(WorkerDeploymentVersionSchema),
    deploymentName: Type.Optional(
      Type.String({ description: 'Deprecated. User deployment_version.deployment_name.' }),
    ),
    createTime: Type.Optional(Type.String({ format: 'date-time' })),
    routingChangedTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Last time `current_since_time`, `ramping_since_time, or `ramp_percentage` of this version changed.',
      }),
    ),
    currentSinceTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "(-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: 'Since' captures the field semantics despite being a preposition. --)\n Unset if not current.",
      }),
    ),
    rampingSinceTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "(-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: 'Since' captures the field semantics despite being a preposition. --)\n Unset if not ramping. Updated when the version first starts ramping, not on each ramp change.",
      }),
    ),
    firstActivationTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when this version first became current or ramping.',
      }),
    ),
    lastCurrentTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Timestamp when this version last became current.\n Can be used to determine whether a version has ever been Current.',
      }),
    ),
    lastDeactivationTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Timestamp when this version last stopped being current or ramping.\n Cleared if the version becomes current or ramping again.',
      }),
    ),
    rampPercentage: Type.Optional(
      Type.Number({
        description:
          'Range: [0, 100]. Must be zero if the version is not ramping (i.e. `ramping_since_time` is nil).\n Can be in the range [0, 100] if the version is ramping.',
      }),
    ),
    taskQueueInfos: Type.Optional(
      Type.Array(WorkerDeploymentVersionInfoVersionTaskQueueInfoSchema, {
        description:
          'All the Task Queues that have ever polled from this Deployment version.\n Deprecated. Use `version_task_queues` in DescribeWorkerDeploymentVersionResponse instead.',
      }),
    ),
    drainageInfo: Type.Optional(VersionDrainageInfoSchema),
    metadata: Type.Optional(VersionMetadataSchema),
    computeConfig: Type.Optional(ComputeConfigSchema),
    lastModifierIdentity: Type.Optional(
      Type.String({
        description:
          'Identity of the last client who modified the configuration of this Version.\n As of now, this field only covers changes through the following APIs:\n - `CreateWorkerDeploymentVersion`\n - `UpdateWorkerDeploymentVersionComputeConfig`\n - `UpdateWorkerDeploymentVersionMetadata`',
      }),
    ),
  },
  {
    ref: 'WorkerDeploymentVersionInfo',
    description:
      'A Worker Deployment Version (Version, for short) represents all workers of the same\n code and config within a Deployment. Workers of the same Version are expected to\n behave exactly the same so when executions move between them there are no\n non-determinism issues.\n Worker Deployment Versions are created in Temporal server automatically when\n their first poller arrives to the server.',
  },
)

export type WorkerDeploymentVersionInfo = Static<typeof WorkerDeploymentVersionInfoSchema>

export const DescribeWorkerDeploymentVersionResponseVersionTaskQueueSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('TASK_QUEUE_TYPE_UNSPECIFIED'),
        Type.Literal('TASK_QUEUE_TYPE_WORKFLOW'),
        Type.Literal('TASK_QUEUE_TYPE_ACTIVITY'),
        Type.Literal('TASK_QUEUE_TYPE_NEXUS'),
      ]),
    ),
    stats: Type.Optional(TaskQueueStatsSchema),
    statsByPriorityKey: Type.Optional(
      Type.Record(Type.String(), TaskQueueStatsSchema, {
        description:
          'Task queue stats breakdown by priority key. Only contains actively used priority keys.\n Only set if `report_task_queue_stats` is set to true in the request.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "by" is used to clarify the key. --)',
      }),
    ),
  },
  { ref: 'DescribeWorkerDeploymentVersionResponse_VersionTaskQueue' },
)

export type DescribeWorkerDeploymentVersionResponseVersionTaskQueue = Static<
  typeof DescribeWorkerDeploymentVersionResponseVersionTaskQueueSchema
>

export const DescribeWorkerDeploymentVersionResponseSchema = Type.Object(
  {
    workerDeploymentVersionInfo: Type.Optional(WorkerDeploymentVersionInfoSchema),
    versionTaskQueues: Type.Optional(
      Type.Array(DescribeWorkerDeploymentVersionResponseVersionTaskQueueSchema, {
        description: 'All the Task Queues that have ever polled from this Deployment version.',
      }),
    ),
  },
  { ref: 'DescribeWorkerDeploymentVersionResponse' },
)

export type DescribeWorkerDeploymentVersionResponse = Static<
  typeof DescribeWorkerDeploymentVersionResponseSchema
>

export const WorkerHostInfoSchema = Type.Object(
  {
    hostName: Type.Optional(Type.String({ description: 'Worker host identifier.' })),
    workerGroupingKey: Type.Optional(
      Type.String({
        description:
          'Worker grouping identifier. A key to group workers that share the same client+namespace+process.\n This will be used to build the worker command nexus task queue name:\n "temporal-sys/worker-commands/{worker_grouping_key}"',
      }),
    ),
    processId: Type.Optional(
      Type.String({
        description:
          'Worker process identifier. This id only needs to be unique\n within one host (so using e.g. a unix pid would be appropriate).',
      }),
    ),
    currentHostCpuUsage: Type.Optional(
      Type.Number({
        description:
          'System used CPU as a float in the range [0.0, 1.0] where 1.0 is defined as all\n cores on the host pegged.',
      }),
    ),
    currentHostMemUsage: Type.Optional(
      Type.Number({
        description:
          'System used memory as a float in the range [0.0, 1.0] where 1.0 is defined as\n all available memory on the host is used.',
      }),
    ),
  },
  {
    ref: 'WorkerHostInfo',
    description: 'Holds everything needed to identify the worker host/process context',
  },
)

export type WorkerHostInfo = Static<typeof WorkerHostInfoSchema>

export const WorkerSlotsInfoSchema = Type.Object(
  {
    currentAvailableSlots: Type.Optional(
      Type.Integer({
        description:
          'Number of slots available for the worker to specific tasks.\n May be -1 if the upper bound is not known.',
      }),
    ),
    currentUsedSlots: Type.Optional(
      Type.Integer({ description: 'Number of slots used by the worker for specific tasks.' }),
    ),
    slotSupplierKind: Type.Optional(
      Type.String({
        description:
          'Kind of the slot supplier, which is used to determine how the slots are allocated.\n Possible values: "Fixed | ResourceBased | Custom String"',
      }),
    ),
    totalProcessedTasks: Type.Optional(
      Type.Integer({
        description:
          'Total number of tasks processed (completed both successfully and unsuccesfully, or any other way)\n by the worker since the worker started. This is a cumulative counter.',
      }),
    ),
    totalFailedTasks: Type.Optional(
      Type.Integer({ description: 'Total number of failed tasks processed by the worker so far.' }),
    ),
    lastIntervalProcessedTasks: Type.Optional(
      Type.Integer({
        description:
          'Number of tasks processed in since the last heartbeat from the worker.\n This is a cumulative counter, and it is reset to 0 each time the worker sends a heartbeat.\n Contains both successful and failed tasks.',
      }),
    ),
    lastIntervalFailureTasks: Type.Optional(
      Type.Integer({
        description: 'Number of failed tasks processed since the last heartbeat from the worker.',
      }),
    ),
  },
  { ref: 'WorkerSlotsInfo' },
)

export type WorkerSlotsInfo = Static<typeof WorkerSlotsInfoSchema>

export const WorkerPollerInfoSchema = Type.Object(
  {
    currentPollers: Type.Optional(
      Type.Integer({ description: 'Number of polling RPCs that are currently in flight.' }),
    ),
    lastSuccessfulPollTime: Type.Optional(Type.String({ format: 'date-time' })),
    isAutoscaling: Type.Optional(
      Type.Boolean({ description: 'Set true if the number of concurrent pollers is auto-scaled' }),
    ),
  },
  { ref: 'WorkerPollerInfo' },
)

export type WorkerPollerInfo = Static<typeof WorkerPollerInfoSchema>

export const PluginInfoSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the plugin, required.' })),
    version: Type.Optional(
      Type.String({ description: 'The version of the plugin, may be empty.' }),
    ),
  },
  { ref: 'PluginInfo' },
)

export type PluginInfo = Static<typeof PluginInfoSchema>

export const StorageDriverInfoSchema = Type.Object(
  { type: Type.Optional(Type.String({ description: 'The type of the driver, required.' })) },
  { ref: 'StorageDriverInfo' },
)

export type StorageDriverInfo = Static<typeof StorageDriverInfoSchema>

export const WorkerHeartbeatSchema = Type.Object(
  {
    workerInstanceKey: Type.Optional(
      Type.String({
        description:
          'Worker identifier, should be unique for the namespace.\n It is distinct from worker identity, which is not necessarily namespace-unique.',
      }),
    ),
    workerIdentity: Type.Optional(
      Type.String({
        description:
          'Worker identity, set by the client, may not be unique.\n Usually host_name+(user group name)+process_id, but can be overwritten by the user.',
      }),
    ),
    hostInfo: Type.Optional(WorkerHostInfoSchema),
    taskQueue: Type.Optional(
      Type.String({ description: 'Task queue this worker is polling for tasks.' }),
    ),
    deploymentVersion: Type.Optional(WorkerDeploymentVersionSchema),
    sdkName: Type.Optional(Type.String()),
    sdkVersion: Type.Optional(Type.String()),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('WORKER_STATUS_UNSPECIFIED'),
          Type.Literal('WORKER_STATUS_RUNNING'),
          Type.Literal('WORKER_STATUS_SHUTTING_DOWN'),
          Type.Literal('WORKER_STATUS_SHUTDOWN'),
        ],
        { description: 'Worker status. Defined by SDK.' },
      ),
    ),
    startTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Worker start time.\n It can be used to determine worker uptime. (current time - start time)',
      }),
    ),
    heartbeatTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Timestamp of this heartbeat, coming from the worker. Worker should set it to "now".\n Note that this timestamp comes directly from the worker and is subject to workers\' clock skew.',
      }),
    ),
    elapsedSinceLastHeartbeat: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Elapsed time since the last heartbeat from the worker.',
      }),
    ),
    workflowTaskSlotsInfo: Type.Optional(WorkerSlotsInfoSchema),
    activityTaskSlotsInfo: Type.Optional(WorkerSlotsInfoSchema),
    nexusTaskSlotsInfo: Type.Optional(WorkerSlotsInfoSchema),
    localActivitySlotsInfo: Type.Optional(WorkerSlotsInfoSchema),
    workflowPollerInfo: Type.Optional(WorkerPollerInfoSchema),
    workflowStickyPollerInfo: Type.Optional(WorkerPollerInfoSchema),
    activityPollerInfo: Type.Optional(WorkerPollerInfoSchema),
    nexusPollerInfo: Type.Optional(WorkerPollerInfoSchema),
    totalStickyCacheHit: Type.Optional(
      Type.Integer({
        description: 'A Workflow Task found a cached Workflow Execution to run against.',
      }),
    ),
    totalStickyCacheMiss: Type.Optional(
      Type.Integer({
        description: 'A Workflow Task did not find a cached Workflow execution to run against.',
      }),
    ),
    currentStickyCacheSize: Type.Optional(
      Type.Integer({
        description: 'Current cache size, expressed in number of Workflow Executions.',
      }),
    ),
    plugins: Type.Optional(
      Type.Array(PluginInfoSchema, { description: 'Plugins currently in use by this SDK.' }),
    ),
    drivers: Type.Optional(
      Type.Array(StorageDriverInfoSchema, { description: 'Storage drivers in use by this SDK.' }),
    ),
  },
  {
    ref: 'WorkerHeartbeat',
    description:
      'Worker info message, contains information about the worker and its current state.\n All information is provided by the worker itself.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: Removing those words make names less clear. --)',
  },
)

export type WorkerHeartbeat = Static<typeof WorkerHeartbeatSchema>

export const WorkerInfoSchema = Type.Object(
  { workerHeartbeat: Type.Optional(WorkerHeartbeatSchema) },
  { ref: 'WorkerInfo', description: 'Detailed worker information.' },
)

export type WorkerInfo = Static<typeof WorkerInfoSchema>

export const DescribeWorkerResponseSchema = Type.Object(
  { workerInfo: Type.Optional(WorkerInfoSchema) },
  { ref: 'DescribeWorkerResponse' },
)

export type DescribeWorkerResponse = Static<typeof DescribeWorkerResponseSchema>

export const WorkflowExecutionConfigSchema = Type.Object(
  {
    taskQueue: Type.Optional(TaskQueueSchema),
    workflowExecutionTimeout: Type.Optional(
      Type.String({ pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$' }),
    ),
    workflowRunTimeout: Type.Optional(
      Type.String({ pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$' }),
    ),
    defaultWorkflowTaskTimeout: Type.Optional(
      Type.String({ pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$' }),
    ),
    userMetadata: Type.Optional(UserMetadataSchema),
  },
  { ref: 'WorkflowExecutionConfig' },
)

export type WorkflowExecutionConfig = Static<typeof WorkflowExecutionConfigSchema>

export const ResetPointInfoSchema = Type.Object(
  {
    buildId: Type.Optional(Type.String({ description: 'Worker build id.' })),
    binaryChecksum: Type.Optional(
      Type.String({ description: 'Deprecated. A worker binary version identifier.' }),
    ),
    runId: Type.Optional(
      Type.String({
        description:
          'The first run ID in the execution chain that was touched by this worker build.',
      }),
    ),
    firstWorkflowTaskCompletedId: Type.Optional(
      Type.String({
        description:
          'Event ID of the first WorkflowTaskCompleted event processed by this worker build.',
      }),
    ),
    createTime: Type.Optional(Type.String({ format: 'date-time' })),
    expireTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '(-- api-linter: core::0214::resource-expiry=disabled\n     aip.dev/not-precedent: TTL is not defined for ResetPointInfo. --)\n The time that the run is deleted due to retention.',
      }),
    ),
    resettable: Type.Optional(
      Type.Boolean({
        description: 'false if the reset point has pending childWFs/reqCancels/signalExternals.',
      }),
    ),
  },
  {
    ref: 'ResetPointInfo',
    description:
      'ResetPointInfo records the workflow event id that is the first one processed by a given\n build id or binary checksum. A new reset point will be created if either build id or binary\n checksum changes (although in general only one or the other will be used at a time).',
  },
)

export type ResetPointInfo = Static<typeof ResetPointInfoSchema>

export const ResetPointsSchema = Type.Object(
  { points: Type.Optional(Type.Array(ResetPointInfoSchema)) },
  { ref: 'ResetPoints' },
)

export type ResetPoints = Static<typeof ResetPointsSchema>

export const WorkflowExecutionVersioningInfoSchema = Type.Object(
  {
    behavior: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERSIONING_BEHAVIOR_UNSPECIFIED'),
          Type.Literal('VERSIONING_BEHAVIOR_PINNED'),
          Type.Literal('VERSIONING_BEHAVIOR_AUTO_UPGRADE'),
        ],
        {
          description:
            "Versioning behavior determines how the server should treat this execution when workers are\n upgraded. When present it means this workflow execution is versioned; UNSPECIFIED means\n unversioned. See the comments in `VersioningBehavior` enum for more info about different\n behaviors.\n\n Child workflows or CaN executions **inherit** their parent/previous run's effective Versioning \n Behavior and Version (except when the new execution runs on a task queue not belonging to the \n same deployment version as the parent/previous run's task queue). The first workflow task will\n be dispatched according to the inherited behavior (or to the current version of the task-queue's \n deployment in the case of AutoUpgrade.) After completion of their first workflow task the \n Deployment Version and Behavior of the execution will update according to configuration on the worker.\n \n Note that `behavior` is overridden by `versioning_override` if the latter is present.",
        },
      ),
    ),
    deployment: Type.Optional(DeploymentSchema),
    version: Type.Optional(Type.String({ description: 'Deprecated. Use `deployment_version`.' })),
    deploymentVersion: Type.Optional(WorkerDeploymentVersionSchema),
    versioningOverride: Type.Optional(VersioningOverrideSchema),
    deploymentTransition: Type.Optional(DeploymentTransitionSchema),
    versionTransition: Type.Optional(DeploymentVersionTransitionSchema),
    revisionNumber: Type.Optional(
      Type.String({
        description:
          'Monotonic counter reflecting the latest routing decision for this workflow execution.\n Used for staleness detection between history and matching when dispatching tasks to workers.\n Incremented when a workflow execution routes to a new deployment version, which happens\n when a worker of the new deployment version completes a workflow task.\n Note: Pinned tasks and sticky tasks send a value of 0 for this field since these tasks do not\n face the problem of inconsistent dispatching that arises from eventual consistency between\n task queues and their partitions.',
      }),
    ),
    continueAsNewInitialVersioningBehavior: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_UNSPECIFIED'),
          Type.Literal('CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_AUTO_UPGRADE'),
          Type.Literal('CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_USE_RAMPING_VERSION'),
        ],
        {
          description:
            'Experimental.\n If this workflow is the result of a continue-as-new, this field is set to the initial_versioning_behavior\n specified in that command.\n Only used for the initial task of this run and the initial task of any retries of this run.\n Not passed to children or to future continue-as-new.\n\n Note: In the first release of Upgrade-on-CaN, when the only ContinueAsNewVersioningBehavior was AutoUpgrade,\n a non-empty InheritedAutoUpgradeInfo meant that the workflow should start as AutoUpgrade. So for compatibility\n with ContinueAsNew history commands generated during that time, know that an UNSPECIFIED value here is equivalent\n to ContinueAsNewVersioningBehaviorAutoUpgrade if the behavior of the workflow is AutoUpgrade.',
        },
      ),
    ),
  },
  {
    ref: 'WorkflowExecutionVersioningInfo',
    description:
      'Holds all the information about worker versioning for a particular workflow execution.\n Experimental. Versioning info is experimental and might change in the future.',
  },
)

export type WorkflowExecutionVersioningInfo = Static<typeof WorkflowExecutionVersioningInfoSchema>

export const WorkflowExecutionInfoSchema = Type.Object(
  {
    execution: Type.Optional(WorkflowExecutionSchema),
    type: Type.Optional(WorkflowTypeSchema),
    startTime: Type.Optional(Type.String({ format: 'date-time' })),
    closeTime: Type.Optional(Type.String({ format: 'date-time' })),
    status: Type.Optional(
      Type.Union([
        Type.Literal('WORKFLOW_EXECUTION_STATUS_UNSPECIFIED'),
        Type.Literal('WORKFLOW_EXECUTION_STATUS_RUNNING'),
        Type.Literal('WORKFLOW_EXECUTION_STATUS_COMPLETED'),
        Type.Literal('WORKFLOW_EXECUTION_STATUS_FAILED'),
        Type.Literal('WORKFLOW_EXECUTION_STATUS_CANCELED'),
        Type.Literal('WORKFLOW_EXECUTION_STATUS_TERMINATED'),
        Type.Literal('WORKFLOW_EXECUTION_STATUS_CONTINUED_AS_NEW'),
        Type.Literal('WORKFLOW_EXECUTION_STATUS_TIMED_OUT'),
        Type.Literal('WORKFLOW_EXECUTION_STATUS_PAUSED'),
      ]),
    ),
    historyLength: Type.Optional(Type.String()),
    parentNamespaceId: Type.Optional(Type.String()),
    parentExecution: Type.Optional(WorkflowExecutionSchema),
    executionTime: Type.Optional(Type.String({ format: 'date-time' })),
    memo: Type.Optional(MemoSchema),
    searchAttributes: Type.Optional(SearchAttributesSchema),
    autoResetPoints: Type.Optional(ResetPointsSchema),
    taskQueue: Type.Optional(Type.String()),
    stateTransitionCount: Type.Optional(Type.String()),
    historySizeBytes: Type.Optional(Type.String()),
    mostRecentWorkerVersionStamp: Type.Optional(WorkerVersionStampSchema),
    executionDuration: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Workflow execution duration is defined as difference between close time and execution time.\n This field is only populated if the workflow is closed.',
      }),
    ),
    rootExecution: Type.Optional(WorkflowExecutionSchema),
    assignedBuildId: Type.Optional(
      Type.String({
        description:
          'The currently assigned build ID for this execution. Presence of this value means worker versioning is used\n for this execution. Assigned build ID is selected based on Worker Versioning Assignment Rules\n when the first workflow task of the execution is scheduled. If the first workflow task fails and is scheduled\n again, the assigned build ID may change according to the latest versioning rules.\n Assigned build ID can also change in the middle of a execution if Compatible Redirect Rules are applied to\n this execution.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
      }),
    ),
    inheritedBuildId: Type.Optional(
      Type.String({
        description:
          'Build ID inherited from a previous/parent execution. If present, assigned_build_id will be set to this, instead\n of using the assignment rules.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
      }),
    ),
    firstRunId: Type.Optional(
      Type.String({
        description:
          'The first run ID in the execution chain.\n Executions created via the following operations are considered to be in the same chain\n - ContinueAsNew\n - Workflow Retry\n - Workflow Reset\n - Cron Schedule',
      }),
    ),
    versioningInfo: Type.Optional(WorkflowExecutionVersioningInfoSchema),
    workerDeploymentName: Type.Optional(
      Type.String({
        description: 'The name of Worker Deployment that completed the most recent workflow task.',
      }),
    ),
    priority: Type.Optional(PrioritySchema),
    externalPayloadSizeBytes: Type.Optional(
      Type.String({
        description: 'Total size in bytes of all external payloads referenced in workflow history.',
      }),
    ),
    externalPayloadCount: Type.Optional(
      Type.String({ description: 'Count of external payloads referenced in workflow history.' }),
    ),
  },
  {
    ref: 'WorkflowExecutionInfo',
    description:
      'Hold basic information about a workflow execution.\n This structure is a part of visibility, and thus contain a limited subset of information.',
  },
)

export type WorkflowExecutionInfo = Static<typeof WorkflowExecutionInfoSchema>

export const PauseInfoManualSchema = Type.Object(
  {
    identity: Type.Optional(
      Type.String({ description: 'The identity of the actor that paused the activity.' }),
    ),
    reason: Type.Optional(Type.String({ description: 'Reason for pausing the activity.' })),
  },
  { ref: 'PauseInfo_Manual' },
)

export type PauseInfoManual = Static<typeof PauseInfoManualSchema>

export const PauseInfoRuleSchema = Type.Object(
  {
    ruleId: Type.Optional(Type.String({ description: 'The rule that paused the activity.' })),
    identity: Type.Optional(
      Type.String({ description: 'The identity of the actor that created the rule.' }),
    ),
    reason: Type.Optional(
      Type.String({ description: 'Reason why rule was created. Populated from rule description.' }),
    ),
  },
  { ref: 'PauseInfo_Rule' },
)

export type PauseInfoRule = Static<typeof PauseInfoRuleSchema>

export const PendingActivityInfoPauseInfoSchema = Type.Object(
  {
    pauseTime: Type.Optional(
      Type.String({ format: 'date-time', description: 'The time when the activity was paused.' }),
    ),
    manual: Type.Optional(PauseInfoManualSchema),
    rule: Type.Optional(PauseInfoRuleSchema),
  },
  { ref: 'PendingActivityInfo_PauseInfo' },
)

export type PendingActivityInfoPauseInfo = Static<typeof PendingActivityInfoPauseInfoSchema>

export const PendingActivityInfoSchema = Type.Object(
  {
    activityId: Type.Optional(Type.String()),
    activityType: Type.Optional(ActivityTypeSchema),
    state: Type.Optional(
      Type.Union([
        Type.Literal('PENDING_ACTIVITY_STATE_UNSPECIFIED'),
        Type.Literal('PENDING_ACTIVITY_STATE_SCHEDULED'),
        Type.Literal('PENDING_ACTIVITY_STATE_STARTED'),
        Type.Literal('PENDING_ACTIVITY_STATE_CANCEL_REQUESTED'),
        Type.Literal('PENDING_ACTIVITY_STATE_PAUSED'),
        Type.Literal('PENDING_ACTIVITY_STATE_PAUSE_REQUESTED'),
      ]),
    ),
    heartbeatDetails: Type.Optional(PayloadsSchema),
    lastHeartbeatTime: Type.Optional(Type.String({ format: 'date-time' })),
    lastStartedTime: Type.Optional(Type.String({ format: 'date-time' })),
    attempt: Type.Optional(Type.Integer()),
    maximumAttempts: Type.Optional(Type.Integer()),
    scheduledTime: Type.Optional(Type.String({ format: 'date-time' })),
    expirationTime: Type.Optional(Type.String({ format: 'date-time' })),
    lastFailure: Type.Optional(FailureSchema),
    lastWorkerIdentity: Type.Optional(Type.String()),
    lastIndependentlyAssignedBuildId: Type.Optional(
      Type.String({
        description:
          'Deprecated. This means the activity is independently versioned and not bound to the build ID of its workflow.\n The activity will use the build id in this field instead.\n If the task fails and is scheduled again, the assigned build ID may change according to the latest versioning\n rules.',
      }),
    ),
    lastWorkerVersionStamp: Type.Optional(WorkerVersionStampSchema),
    currentRetryInterval: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'The time activity will wait until the next retry.\n If activity is currently running it will be next retry interval if activity failed.\n If activity is currently waiting it will be current retry interval.\n If there will be no retry it will be null.',
      }),
    ),
    lastAttemptCompleteTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time when the last activity attempt was completed. If activity has not been completed yet then it will be null.',
      }),
    ),
    nextAttemptScheduleTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Next time when activity will be scheduled.\n If activity is currently scheduled or started it will be null.',
      }),
    ),
    paused: Type.Optional(Type.Boolean({ description: 'Indicates if activity is paused.' })),
    lastDeployment: Type.Optional(DeploymentSchema),
    lastWorkerDeploymentVersion: Type.Optional(
      Type.String({
        description:
          'The Worker Deployment Version this activity was dispatched to most recently.\n Deprecated. Use `last_deployment_version`.',
      }),
    ),
    lastDeploymentVersion: Type.Optional(WorkerDeploymentVersionSchema),
    priority: Type.Optional(PrioritySchema),
    pauseInfo: Type.Optional(PendingActivityInfoPauseInfoSchema),
    activityOptions: Type.Optional(ActivityOptionsSchema),
  },
  { ref: 'PendingActivityInfo' },
)

export type PendingActivityInfo = Static<typeof PendingActivityInfoSchema>

export const PendingChildExecutionInfoSchema = Type.Object(
  {
    workflowId: Type.Optional(Type.String()),
    runId: Type.Optional(Type.String()),
    workflowTypeName: Type.Optional(Type.String()),
    initiatedId: Type.Optional(Type.String()),
    parentClosePolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('PARENT_CLOSE_POLICY_UNSPECIFIED'),
          Type.Literal('PARENT_CLOSE_POLICY_TERMINATE'),
          Type.Literal('PARENT_CLOSE_POLICY_ABANDON'),
          Type.Literal('PARENT_CLOSE_POLICY_REQUEST_CANCEL'),
        ],
        { description: 'Default: PARENT_CLOSE_POLICY_TERMINATE.' },
      ),
    ),
  },
  { ref: 'PendingChildExecutionInfo' },
)

export type PendingChildExecutionInfo = Static<typeof PendingChildExecutionInfoSchema>

export const PendingWorkflowTaskInfoSchema = Type.Object(
  {
    state: Type.Optional(
      Type.Union([
        Type.Literal('PENDING_WORKFLOW_TASK_STATE_UNSPECIFIED'),
        Type.Literal('PENDING_WORKFLOW_TASK_STATE_SCHEDULED'),
        Type.Literal('PENDING_WORKFLOW_TASK_STATE_STARTED'),
      ]),
    ),
    scheduledTime: Type.Optional(Type.String({ format: 'date-time' })),
    originalScheduledTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "original_scheduled_time is the scheduled time of the first workflow task during workflow task heartbeat.\n Heartbeat workflow task is done by RespondWorkflowTaskComplete with ForceCreateNewWorkflowTask == true and no command\n In this case, OriginalScheduledTime won't change. Then when current time - original_scheduled_time exceeds\n some threshold, the workflow task will be forced timeout.",
      }),
    ),
    startedTime: Type.Optional(Type.String({ format: 'date-time' })),
    attempt: Type.Optional(Type.Integer()),
  },
  { ref: 'PendingWorkflowTaskInfo' },
)

export type PendingWorkflowTaskInfo = Static<typeof PendingWorkflowTaskInfoSchema>

export const NexusOperationCancellationInfoSchema = Type.Object(
  {
    requestedTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time when cancellation was requested.',
      }),
    ),
    state: Type.Optional(
      Type.Union([
        Type.Literal('NEXUS_OPERATION_CANCELLATION_STATE_UNSPECIFIED'),
        Type.Literal('NEXUS_OPERATION_CANCELLATION_STATE_SCHEDULED'),
        Type.Literal('NEXUS_OPERATION_CANCELLATION_STATE_BACKING_OFF'),
        Type.Literal('NEXUS_OPERATION_CANCELLATION_STATE_SUCCEEDED'),
        Type.Literal('NEXUS_OPERATION_CANCELLATION_STATE_FAILED'),
        Type.Literal('NEXUS_OPERATION_CANCELLATION_STATE_TIMED_OUT'),
        Type.Literal('NEXUS_OPERATION_CANCELLATION_STATE_BLOCKED'),
      ]),
    ),
    attempt: Type.Optional(
      Type.Integer({
        description:
          'The number of attempts made to deliver the cancel operation request.\n This number represents a minimum bound since the attempt is incremented after the request completes.',
      }),
    ),
    lastAttemptCompleteTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time when the last attempt completed.',
      }),
    ),
    lastAttemptFailure: Type.Optional(FailureSchema),
    nextAttemptScheduleTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time when the next attempt is scheduled.',
      }),
    ),
    blockedReason: Type.Optional(
      Type.String({
        description: 'If the state is BLOCKED, blocked reason provides additional information.',
      }),
    ),
  },
  {
    ref: 'NexusOperationCancellationInfo',
    description:
      'NexusOperationCancellationInfo contains the state of a nexus operation cancellation.',
  },
)

export type NexusOperationCancellationInfo = Static<typeof NexusOperationCancellationInfoSchema>

export const PendingNexusOperationInfoSchema = Type.Object(
  {
    endpoint: Type.Optional(
      Type.String({
        description: "Endpoint name.\n Resolved to a URL via the cluster's endpoint registry.",
      }),
    ),
    service: Type.Optional(Type.String({ description: 'Service name.' })),
    operation: Type.Optional(Type.String({ description: 'Operation name.' })),
    operationId: Type.Optional(
      Type.String({
        description:
          'Operation ID. Only set for asynchronous operations after a successful StartOperation call.\n\n Deprecated. Renamed to operation_token.',
      }),
    ),
    scheduleToCloseTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Schedule-to-close timeout for this operation.\n This is the only timeout settable by a workflow.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    scheduledTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time when the operation was scheduled.',
      }),
    ),
    state: Type.Optional(
      Type.Union([
        Type.Literal('PENDING_NEXUS_OPERATION_STATE_UNSPECIFIED'),
        Type.Literal('PENDING_NEXUS_OPERATION_STATE_SCHEDULED'),
        Type.Literal('PENDING_NEXUS_OPERATION_STATE_BACKING_OFF'),
        Type.Literal('PENDING_NEXUS_OPERATION_STATE_STARTED'),
        Type.Literal('PENDING_NEXUS_OPERATION_STATE_BLOCKED'),
      ]),
    ),
    attempt: Type.Optional(
      Type.Integer({
        description:
          'The number of attempts made to deliver the start operation request.\n This number is approximate, it is incremented when a task is added to the history queue.\n In practice, there could be more attempts if a task is executed but fails to commit, or less attempts if a task\n was never executed.',
      }),
    ),
    lastAttemptCompleteTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time when the last attempt completed.',
      }),
    ),
    lastAttemptFailure: Type.Optional(FailureSchema),
    nextAttemptScheduleTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time when the next attempt is scheduled.',
      }),
    ),
    cancellationInfo: Type.Optional(NexusOperationCancellationInfoSchema),
    scheduledEventId: Type.Optional(
      Type.String({
        description:
          'The event ID of the NexusOperationScheduled event. Can be used to correlate an operation in the\n DescribeWorkflowExecution response with workflow history.',
      }),
    ),
    blockedReason: Type.Optional(
      Type.String({
        description: 'If the state is BLOCKED, blocked reason provides additional information.',
      }),
    ),
    operationToken: Type.Optional(
      Type.String({
        description:
          'Operation token. Only set for asynchronous operations after a successful StartOperation call.',
      }),
    ),
    scheduleToStartTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Schedule-to-start timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    startToCloseTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Start-to-close timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
  },
  {
    ref: 'PendingNexusOperationInfo',
    description: 'PendingNexusOperationInfo contains the state of a pending Nexus operation.',
  },
)

export type PendingNexusOperationInfo = Static<typeof PendingNexusOperationInfoSchema>

export const RequestIdInfoSchema = Type.Object(
  {
    eventType: Type.Optional(
      Type.Union(
        [
          Type.Literal('EVENT_TYPE_UNSPECIFIED'),
          Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_STARTED'),
          Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_COMPLETED'),
          Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_FAILED'),
          Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_TIMED_OUT'),
          Type.Literal('EVENT_TYPE_WORKFLOW_TASK_SCHEDULED'),
          Type.Literal('EVENT_TYPE_WORKFLOW_TASK_STARTED'),
          Type.Literal('EVENT_TYPE_WORKFLOW_TASK_COMPLETED'),
          Type.Literal('EVENT_TYPE_WORKFLOW_TASK_TIMED_OUT'),
          Type.Literal('EVENT_TYPE_WORKFLOW_TASK_FAILED'),
          Type.Literal('EVENT_TYPE_ACTIVITY_TASK_SCHEDULED'),
          Type.Literal('EVENT_TYPE_ACTIVITY_TASK_STARTED'),
          Type.Literal('EVENT_TYPE_ACTIVITY_TASK_COMPLETED'),
          Type.Literal('EVENT_TYPE_ACTIVITY_TASK_FAILED'),
          Type.Literal('EVENT_TYPE_ACTIVITY_TASK_TIMED_OUT'),
          Type.Literal('EVENT_TYPE_ACTIVITY_TASK_CANCEL_REQUESTED'),
          Type.Literal('EVENT_TYPE_ACTIVITY_TASK_CANCELED'),
          Type.Literal('EVENT_TYPE_TIMER_STARTED'),
          Type.Literal('EVENT_TYPE_TIMER_FIRED'),
          Type.Literal('EVENT_TYPE_TIMER_CANCELED'),
          Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_CANCEL_REQUESTED'),
          Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_CANCELED'),
          Type.Literal('EVENT_TYPE_REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED'),
          Type.Literal('EVENT_TYPE_REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_FAILED'),
          Type.Literal('EVENT_TYPE_EXTERNAL_WORKFLOW_EXECUTION_CANCEL_REQUESTED'),
          Type.Literal('EVENT_TYPE_MARKER_RECORDED'),
          Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_SIGNALED'),
          Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_TERMINATED'),
          Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_CONTINUED_AS_NEW'),
          Type.Literal('EVENT_TYPE_START_CHILD_WORKFLOW_EXECUTION_INITIATED'),
          Type.Literal('EVENT_TYPE_START_CHILD_WORKFLOW_EXECUTION_FAILED'),
          Type.Literal('EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_STARTED'),
          Type.Literal('EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_COMPLETED'),
          Type.Literal('EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_FAILED'),
          Type.Literal('EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_CANCELED'),
          Type.Literal('EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_TIMED_OUT'),
          Type.Literal('EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_TERMINATED'),
          Type.Literal('EVENT_TYPE_SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED'),
          Type.Literal('EVENT_TYPE_SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED'),
          Type.Literal('EVENT_TYPE_EXTERNAL_WORKFLOW_EXECUTION_SIGNALED'),
          Type.Literal('EVENT_TYPE_UPSERT_WORKFLOW_SEARCH_ATTRIBUTES'),
          Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_ADMITTED'),
          Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_ACCEPTED'),
          Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_REJECTED'),
          Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_COMPLETED'),
          Type.Literal('EVENT_TYPE_WORKFLOW_PROPERTIES_MODIFIED_EXTERNALLY'),
          Type.Literal('EVENT_TYPE_ACTIVITY_PROPERTIES_MODIFIED_EXTERNALLY'),
          Type.Literal('EVENT_TYPE_WORKFLOW_PROPERTIES_MODIFIED'),
          Type.Literal('EVENT_TYPE_NEXUS_OPERATION_SCHEDULED'),
          Type.Literal('EVENT_TYPE_NEXUS_OPERATION_STARTED'),
          Type.Literal('EVENT_TYPE_NEXUS_OPERATION_COMPLETED'),
          Type.Literal('EVENT_TYPE_NEXUS_OPERATION_FAILED'),
          Type.Literal('EVENT_TYPE_NEXUS_OPERATION_CANCELED'),
          Type.Literal('EVENT_TYPE_NEXUS_OPERATION_TIMED_OUT'),
          Type.Literal('EVENT_TYPE_NEXUS_OPERATION_CANCEL_REQUESTED'),
          Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_OPTIONS_UPDATED'),
          Type.Literal('EVENT_TYPE_NEXUS_OPERATION_CANCEL_REQUEST_COMPLETED'),
          Type.Literal('EVENT_TYPE_NEXUS_OPERATION_CANCEL_REQUEST_FAILED'),
          Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_PAUSED'),
          Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_UNPAUSED'),
          Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_TIME_SKIPPING_TRANSITIONED'),
        ],
        { description: 'The event type of the history event generated by the request.' },
      ),
    ),
    eventId: Type.Optional(
      Type.String({
        description:
          "The event id of the history event generated by the request. It's possible the event ID is not\n known (unflushed buffered event). In this case, the value will be zero or a negative value,\n representing an invalid ID.",
      }),
    ),
    buffered: Type.Optional(
      Type.Boolean({
        description:
          'Indicate if the request is still buffered. If so, the event ID is not known and its value\n will be an invalid event ID.',
      }),
    ),
  },
  { ref: 'RequestIdInfo', description: 'RequestIdInfo contains details of a request ID.' },
)

export type RequestIdInfo = Static<typeof RequestIdInfoSchema>

export const WorkflowExecutionPauseInfoSchema = Type.Object(
  {
    identity: Type.Optional(
      Type.String({ description: 'The identity of the client who paused the workflow execution.' }),
    ),
    pausedTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time when the workflow execution was paused.',
      }),
    ),
    reason: Type.Optional(
      Type.String({ description: 'The reason for pausing the workflow execution.' }),
    ),
  },
  {
    ref: 'WorkflowExecutionPauseInfo',
    description:
      'WorkflowExecutionPauseInfo contains the information about a workflow execution pause.',
  },
)

export type WorkflowExecutionPauseInfo = Static<typeof WorkflowExecutionPauseInfoSchema>

export const WorkflowExecutionExtendedInfoSchema = Type.Object(
  {
    executionExpirationTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Workflow execution expiration time is defined as workflow start time plus expiration timeout.\n Workflow start time may change after workflow reset.',
      }),
    ),
    runExpirationTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Workflow run expiration time is defined as current workflow run start time plus workflow run timeout.',
      }),
    ),
    cancelRequested: Type.Optional(
      Type.Boolean({ description: 'indicates if the workflow received a cancel request' }),
    ),
    lastResetTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Last workflow reset time. Nil if the workflow was never reset.',
      }),
    ),
    originalStartTime: Type.Optional(
      Type.String({ format: 'date-time', description: 'Original workflow start time.' }),
    ),
    resetRunId: Type.Optional(
      Type.String({
        description:
          'Reset Run ID points to the new run when this execution is reset. If the execution is reset multiple times, it points to the latest run.',
      }),
    ),
    requestIdInfos: Type.Optional(
      Type.Record(Type.String(), RequestIdInfoSchema, {
        description:
          'Request ID information (eg: history event information associated with the request ID).\n Note: It only contains request IDs from StartWorkflowExecution requests, including indirect\n calls (eg: if SignalWithStartWorkflowExecution starts a new workflow, then the request ID is\n used in the StartWorkflowExecution request).',
      }),
    ),
    pauseInfo: Type.Optional(WorkflowExecutionPauseInfoSchema),
  },
  {
    ref: 'WorkflowExecutionExtendedInfo',
    description:
      'Holds all the extra information about workflow execution that is not part of Visibility.',
  },
)

export type WorkflowExecutionExtendedInfo = Static<typeof WorkflowExecutionExtendedInfoSchema>

export const DescribeWorkflowExecutionResponseSchema = Type.Object(
  {
    executionConfig: Type.Optional(WorkflowExecutionConfigSchema),
    workflowExecutionInfo: Type.Optional(WorkflowExecutionInfoSchema),
    pendingActivities: Type.Optional(Type.Array(PendingActivityInfoSchema)),
    pendingChildren: Type.Optional(Type.Array(PendingChildExecutionInfoSchema)),
    pendingWorkflowTask: Type.Optional(PendingWorkflowTaskInfoSchema),
    callbacks: Type.Optional(Type.Array(CallbackInfoSchema)),
    pendingNexusOperations: Type.Optional(Type.Array(PendingNexusOperationInfoSchema)),
    workflowExtendedInfo: Type.Optional(WorkflowExecutionExtendedInfoSchema),
  },
  { ref: 'DescribeWorkflowExecutionResponse' },
)

export type DescribeWorkflowExecutionResponse = Static<
  typeof DescribeWorkflowExecutionResponseSchema
>

export const DescribeWorkflowRuleResponseSchema = Type.Object(
  { rule: Type.Optional(WorkflowRuleSchema) },
  { ref: 'DescribeWorkflowRuleResponse' },
)

export type DescribeWorkflowRuleResponse = Static<typeof DescribeWorkflowRuleResponseSchema>

export const ExternalWorkflowExecutionCancelRequestedEventAttributesSchema = Type.Object(
  {
    initiatedEventId: Type.Optional(
      Type.String({
        description:
          'id of the `REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED` event this event corresponds\n to',
      }),
    ),
    namespace: Type.Optional(
      Type.String({
        description:
          'Namespace of the to-be-cancelled workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      }),
    ),
    namespaceId: Type.Optional(Type.String()),
    workflowExecution: Type.Optional(WorkflowExecutionSchema),
  },
  { ref: 'ExternalWorkflowExecutionCancelRequestedEventAttributes' },
)

export type ExternalWorkflowExecutionCancelRequestedEventAttributes = Static<
  typeof ExternalWorkflowExecutionCancelRequestedEventAttributesSchema
>

export const ExternalWorkflowExecutionSignaledEventAttributesSchema = Type.Object(
  {
    initiatedEventId: Type.Optional(
      Type.String({
        description:
          'id of the `SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED` event this event corresponds to',
      }),
    ),
    namespace: Type.Optional(
      Type.String({
        description:
          'Namespace of the workflow which was signaled.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      }),
    ),
    namespaceId: Type.Optional(Type.String()),
    workflowExecution: Type.Optional(WorkflowExecutionSchema),
    control: Type.Optional(Type.String({ description: 'Deprecated.' })),
  },
  { ref: 'ExternalWorkflowExecutionSignaledEventAttributes' },
)

export type ExternalWorkflowExecutionSignaledEventAttributes = Static<
  typeof ExternalWorkflowExecutionSignaledEventAttributesSchema
>

export const WorkerSelectorSchema = Type.Object(
  {
    workerInstanceKey: Type.Optional(
      Type.String({ description: 'Worker instance key to which the command should be sent.' }),
    ),
  },
  {
    ref: 'WorkerSelector',
    description:
      'This is used to send commands to a specific worker or a group of workers.\n Right now, it is used to send commands to a specific worker instance.\n Will be extended to be able to send command to multiple workers.',
  },
)

export type WorkerSelector = Static<typeof WorkerSelectorSchema>

export const FetchWorkerConfigRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String({ description: 'Namespace this worker belongs to.' })),
    identity: Type.Optional(
      Type.String({ description: 'The identity of the client who initiated this request.' }),
    ),
    reason: Type.Optional(
      Type.String({
        description: 'Reason for sending worker command, can be used for audit purpose.',
      }),
    ),
    selector: Type.Optional(WorkerSelectorSchema),
    resourceId: Type.Optional(
      Type.String({ description: 'Resource ID for routing. Contains the worker grouping key.' }),
    ),
  },
  { ref: 'FetchWorkerConfigRequest' },
)

export type FetchWorkerConfigRequest = Static<typeof FetchWorkerConfigRequestSchema>

export const WorkerConfigSimplePollerBehaviorSchema = Type.Object(
  { maxPollers: Type.Optional(Type.Integer()) },
  { ref: 'WorkerConfig_SimplePollerBehavior' },
)

export type WorkerConfigSimplePollerBehavior = Static<typeof WorkerConfigSimplePollerBehaviorSchema>

export const WorkerConfigAutoscalingPollerBehaviorSchema = Type.Object(
  {
    minPollers: Type.Optional(
      Type.Integer({
        description:
          'At least this many poll calls will always be attempted (assuming slots are available).\n Cannot be zero.',
      }),
    ),
    maxPollers: Type.Optional(
      Type.Integer({
        description:
          'At most this many poll calls will ever be open at once. Must be >= `minimum`.',
      }),
    ),
    initialPollers: Type.Optional(
      Type.Integer({
        description:
          'This many polls will be attempted initially before scaling kicks in. Must be between\n  `minimum` and `maximum`.',
      }),
    ),
  },
  { ref: 'WorkerConfig_AutoscalingPollerBehavior' },
)

export type WorkerConfigAutoscalingPollerBehavior = Static<
  typeof WorkerConfigAutoscalingPollerBehaviorSchema
>

export const WorkerConfigSchema = Type.Object(
  {
    workflowCacheSize: Type.Optional(Type.Integer()),
    simplePollerBehavior: Type.Optional(WorkerConfigSimplePollerBehaviorSchema),
    autoscalingPollerBehavior: Type.Optional(WorkerConfigAutoscalingPollerBehaviorSchema),
  },
  { ref: 'WorkerConfig' },
)

export type WorkerConfig = Static<typeof WorkerConfigSchema>

export const FetchWorkerConfigResponseSchema = Type.Object(
  { workerConfig: Type.Optional(WorkerConfigSchema) },
  { ref: 'FetchWorkerConfigResponse' },
)

export type FetchWorkerConfigResponse = Static<typeof FetchWorkerConfigResponseSchema>

export const ReleaseInfoSchema = Type.Object(
  {
    version: Type.Optional(Type.String()),
    releaseTime: Type.Optional(Type.String({ format: 'date-time' })),
    notes: Type.Optional(Type.String()),
  },
  {
    ref: 'ReleaseInfo',
    description: 'ReleaseInfo contains information about specific version of temporal.',
  },
)

export type ReleaseInfo = Static<typeof ReleaseInfoSchema>

export const VersionInfoSchema = Type.Object(
  {
    current: Type.Optional(ReleaseInfoSchema),
    recommended: Type.Optional(ReleaseInfoSchema),
    instructions: Type.Optional(Type.String()),
    alerts: Type.Optional(Type.Array(AlertSchema)),
    lastUpdateTime: Type.Optional(Type.String({ format: 'date-time' })),
  },
  {
    ref: 'VersionInfo',
    description:
      'VersionInfo contains details about current and recommended release versions as well as alerts and upgrade instructions.',
  },
)

export type VersionInfo = Static<typeof VersionInfoSchema>

export const GetClusterInfoResponseSchema = Type.Object(
  {
    supportedClients: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Key is client name i.e "temporal-go", "temporal-java", or "temporal-cli".\n Value is ranges of supported versions of this client i.e ">1.1.1 <=1.4.0 || ^5.0.0".',
      }),
    ),
    serverVersion: Type.Optional(Type.String()),
    clusterId: Type.Optional(Type.String()),
    versionInfo: Type.Optional(VersionInfoSchema),
    clusterName: Type.Optional(Type.String()),
    historyShardCount: Type.Optional(Type.Integer()),
    persistenceStore: Type.Optional(Type.String()),
    visibilityStore: Type.Optional(Type.String()),
    initialFailoverVersion: Type.Optional(Type.String()),
    failoverVersionIncrement: Type.Optional(Type.String()),
  },
  {
    ref: 'GetClusterInfoResponse',
    description: 'GetClusterInfoResponse contains information about Temporal cluster.',
  },
)

export type GetClusterInfoResponse = Static<typeof GetClusterInfoResponseSchema>

export const GetCurrentDeploymentResponseSchema = Type.Object(
  { currentDeploymentInfo: Type.Optional(DeploymentInfoSchema) },
  {
    ref: 'GetCurrentDeploymentResponse',
    description: '[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later',
  },
)

export type GetCurrentDeploymentResponse = Static<typeof GetCurrentDeploymentResponseSchema>

export const GetDeploymentReachabilityResponseSchema = Type.Object(
  {
    deploymentInfo: Type.Optional(DeploymentInfoSchema),
    reachability: Type.Optional(
      Type.Union([
        Type.Literal('DEPLOYMENT_REACHABILITY_UNSPECIFIED'),
        Type.Literal('DEPLOYMENT_REACHABILITY_REACHABLE'),
        Type.Literal('DEPLOYMENT_REACHABILITY_CLOSED_WORKFLOWS_ONLY'),
        Type.Literal('DEPLOYMENT_REACHABILITY_UNREACHABLE'),
      ]),
    ),
    lastUpdateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Reachability level might come from server cache. This timestamp specifies when the value\n was actually calculated.',
      }),
    ),
  },
  {
    ref: 'GetDeploymentReachabilityResponse',
    description: '[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later',
  },
)

export type GetDeploymentReachabilityResponse = Static<
  typeof GetDeploymentReachabilityResponseSchema
>

export const GetNexusEndpointResponseSchema = Type.Object(
  { endpoint: Type.Optional(EndpointSchema) },
  { ref: 'GetNexusEndpointResponse' },
)

export type GetNexusEndpointResponse = Static<typeof GetNexusEndpointResponseSchema>

export const GetSystemInfoResponseCapabilitiesSchema = Type.Object(
  {
    signalAndQueryHeader: Type.Optional(
      Type.Boolean({ description: 'True if signal and query headers are supported.' }),
    ),
    internalErrorDifferentiation: Type.Optional(
      Type.Boolean({
        description:
          'True if internal errors are differentiated from other types of errors for purposes of\n retrying non-internal errors.\n\n When unset/false, clients retry all failures. When true, clients should only retry\n non-internal errors.',
      }),
    ),
    activityFailureIncludeHeartbeat: Type.Optional(
      Type.Boolean({
        description: 'True if RespondActivityTaskFailed API supports including heartbeat details',
      }),
    ),
    supportsSchedules: Type.Optional(
      Type.Boolean({ description: 'Supports scheduled workflow features.' }),
    ),
    encodedFailureAttributes: Type.Optional(
      Type.Boolean({
        description:
          'True if server uses protos that include temporal.api.failure.v1.Failure.encoded_attributes',
      }),
    ),
    buildIdBasedVersioning: Type.Optional(
      Type.Boolean({
        description:
          "True if server supports dispatching Workflow and Activity tasks based on a worker's build_id\n (see:\n https://github.com/temporalio/proposals/blob/a123af3b559f43db16ea6dd31870bfb754c4dc5e/versioning/worker-versions.md)",
      }),
    ),
    upsertMemo: Type.Optional(
      Type.Boolean({ description: 'True if server supports upserting workflow memo' }),
    ),
    eagerWorkflowStart: Type.Optional(
      Type.Boolean({
        description:
          'True if server supports eager workflow task dispatching for the StartWorkflowExecution API',
      }),
    ),
    sdkMetadata: Type.Optional(
      Type.Boolean({
        description:
          'True if the server knows about the sdk metadata field on WFT completions and will record\n it in history',
      }),
    ),
    countGroupByExecutionStatus: Type.Optional(
      Type.Boolean({ description: 'True if the server supports count group by execution status' }),
    ),
    nexus: Type.Optional(
      Type.Boolean({
        description:
          'True if the server supports Nexus operations.\n This flag is dependent both on server version and for Nexus to be enabled via server configuration.',
      }),
    ),
    serverScaledDeployments: Type.Optional(
      Type.Boolean({
        description:
          'True if the server supports server-scaled deployments.\n This flag is dependent both on server version and for server-scaled deployments\n to be enabled via server configuration.',
      }),
    ),
  },
  { ref: 'GetSystemInfoResponse_Capabilities', description: 'System capability details.' },
)

export type GetSystemInfoResponseCapabilities = Static<
  typeof GetSystemInfoResponseCapabilitiesSchema
>

export const GetSystemInfoResponseSchema = Type.Object(
  {
    serverVersion: Type.Optional(Type.String({ description: 'Version of the server.' })),
    capabilities: Type.Optional(GetSystemInfoResponseCapabilitiesSchema),
  },
  { ref: 'GetSystemInfoResponse' },
)

export type GetSystemInfoResponse = Static<typeof GetSystemInfoResponseSchema>

export const GetWorkerBuildIdCompatibilityResponseSchema = Type.Object(
  {
    majorVersionSets: Type.Optional(
      Type.Array(CompatibleVersionSetSchema, {
        description:
          'Major version sets, in order from oldest to newest. The last element of the list will always\n be the current default major version. IE: New workflows will target the most recent version\n in that version set.\n\n There may be fewer sets returned than exist, if the request chose to limit this response.',
      }),
    ),
  },
  { ref: 'GetWorkerBuildIdCompatibilityResponse', description: '[cleanup-wv-pre-release]' },
)

export type GetWorkerBuildIdCompatibilityResponse = Static<
  typeof GetWorkerBuildIdCompatibilityResponseSchema
>

export const GetWorkerTaskReachabilityResponseSchema = Type.Object(
  {
    buildIdReachability: Type.Optional(
      Type.Array(BuildIdReachabilitySchema, {
        description:
          "Task reachability, broken down by build id and then task queue.\n When requesting a large number of task queues or all task queues associated with the given build ids in a\n namespace, all task queues will be listed in the response but some of them may not contain reachability\n information due to a server enforced limit. When reaching the limit, task queues that reachability information\n could not be retrieved for will be marked with a single TASK_REACHABILITY_UNSPECIFIED entry. The caller may issue\n another call to get the reachability for those task queues.\n\n Open source users can adjust this limit by setting the server's dynamic config value for\n `limit.reachabilityTaskQueueScan` with the caveat that this call can strain the visibility store.",
      }),
    ),
  },
  {
    ref: 'GetWorkerTaskReachabilityResponse',
    description: '[cleanup-wv-pre-release]\n Deprecated. Use `DescribeTaskQueue`.',
  },
)

export type GetWorkerTaskReachabilityResponse = Static<
  typeof GetWorkerTaskReachabilityResponseSchema
>

export const TimestampedBuildIdAssignmentRuleSchema = Type.Object(
  {
    rule: Type.Optional(BuildIdAssignmentRuleSchema),
    createTime: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'TimestampedBuildIdAssignmentRule' },
)

export type TimestampedBuildIdAssignmentRule = Static<typeof TimestampedBuildIdAssignmentRuleSchema>

export const TimestampedCompatibleBuildIdRedirectRuleSchema = Type.Object(
  {
    rule: Type.Optional(CompatibleBuildIdRedirectRuleSchema),
    createTime: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'TimestampedCompatibleBuildIdRedirectRule' },
)

export type TimestampedCompatibleBuildIdRedirectRule = Static<
  typeof TimestampedCompatibleBuildIdRedirectRuleSchema
>

export const GetWorkerVersioningRulesResponseSchema = Type.Object(
  {
    assignmentRules: Type.Optional(Type.Array(TimestampedBuildIdAssignmentRuleSchema)),
    compatibleRedirectRules: Type.Optional(
      Type.Array(TimestampedCompatibleBuildIdRedirectRuleSchema),
    ),
    conflictToken: Type.Optional(
      Type.String({
        description:
          'This value can be passed back to UpdateWorkerVersioningRulesRequest to\n ensure that the rules were not modified between this List and the Update,\n which could lead to lost updates and other confusion.',
      }),
    ),
  },
  { ref: 'GetWorkerVersioningRulesResponse', description: '[cleanup-wv-pre-release]' },
)

export type GetWorkerVersioningRulesResponse = Static<typeof GetWorkerVersioningRulesResponseSchema>

export const PrincipalSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: 'Low-cardinality category of the principal (e.g., "jwt", "users").',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Identifier within that category (e.g., sub JWT claim, email address).',
      }),
    ),
  },
  {
    ref: 'Principal',
    description:
      'Principal is an authenticated caller identity computed by the server from trusted\n authentication context.',
  },
)

export type Principal = Static<typeof PrincipalSchema>

export const InheritedAutoUpgradeInfoSchema = Type.Object(
  {
    sourceDeploymentVersion: Type.Optional(WorkerDeploymentVersionSchema),
    sourceDeploymentRevisionNumber: Type.Optional(
      Type.String({
        description:
          'The revision number of the source deployment version of the parent/previous workflow.',
      }),
    ),
    continueAsNewInitialVersioningBehavior: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_UNSPECIFIED'),
          Type.Literal('CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_AUTO_UPGRADE'),
          Type.Literal('CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_USE_RAMPING_VERSION'),
        ],
        {
          description:
            'Experimental.\n If this workflow is the result of a continue-as-new, this field is set to the initial_versioning_behavior\n specified in that command.\n Only used for the initial task of this run and the initial task of any retries of this run.\n Not passed to children or to future continue-as-new.\n\n Note: In the first release of Upgrade-on-CaN, when the only ContinueAsNewVersioningBehavior was AutoUpgrade,\n a non-empty InheritedAutoUpgradeInfo meant that the workflow should start as AutoUpgrade. So for compatibility\n with history events generated during that time, know that an UNSPECIFIED value here is equivalent to AutoUpgrade\n value if the InheritedAutoUpgradeInfo is non-empty.',
        },
      ),
    ),
  },
  {
    ref: 'InheritedAutoUpgradeInfo',
    description:
      'Used as part of WorkflowExecutionStartedEventAttributes to pass down the AutoUpgrade behavior and source deployment version\n to a workflow execution whose parent/previous workflow has an AutoUpgrade behavior.\n Also used for Upgrade-on-CaN behaviors AutoUpgrade and UseRampingVersion.',
  },
)

export type InheritedAutoUpgradeInfo = Static<typeof InheritedAutoUpgradeInfoSchema>

export const WorkflowExecutionStartedEventAttributesSchema = Type.Object(
  {
    workflowType: Type.Optional(WorkflowTypeSchema),
    parentWorkflowNamespace: Type.Optional(
      Type.String({
        description:
          'If this workflow is a child, the namespace our parent lives in.\n SDKs and UI tools should use `parent_workflow_namespace` field but server must use `parent_workflow_namespace_id` only.',
      }),
    ),
    parentWorkflowNamespaceId: Type.Optional(Type.String()),
    parentWorkflowExecution: Type.Optional(WorkflowExecutionSchema),
    parentInitiatedEventId: Type.Optional(
      Type.String({
        description: 'EventID of the child execution initiated event in parent workflow',
      }),
    ),
    taskQueue: Type.Optional(TaskQueueSchema),
    input: Type.Optional(PayloadsSchema),
    workflowExecutionTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Total workflow execution timeout including retries and continue as new.',
      }),
    ),
    workflowRunTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Timeout of a single workflow run.',
      }),
    ),
    workflowTaskTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Timeout of a single workflow task.',
      }),
    ),
    continuedExecutionRunId: Type.Optional(
      Type.String({
        description:
          'Run id of the previous workflow which continued-as-new or retried or cron executed into this\n workflow.',
      }),
    ),
    initiator: Type.Optional(
      Type.Union([
        Type.Literal('CONTINUE_AS_NEW_INITIATOR_UNSPECIFIED'),
        Type.Literal('CONTINUE_AS_NEW_INITIATOR_WORKFLOW'),
        Type.Literal('CONTINUE_AS_NEW_INITIATOR_RETRY'),
        Type.Literal('CONTINUE_AS_NEW_INITIATOR_CRON_SCHEDULE'),
      ]),
    ),
    continuedFailure: Type.Optional(FailureSchema),
    lastCompletionResult: Type.Optional(PayloadsSchema),
    originalExecutionRunId: Type.Optional(
      Type.String({
        description:
          'This is the run id when the WorkflowExecutionStarted event was written.\n A workflow reset changes the execution run_id, but preserves this field.',
      }),
    ),
    identity: Type.Optional(
      Type.String({ description: 'Identity of the client who requested this execution' }),
    ),
    firstExecutionRunId: Type.Optional(
      Type.String({
        description:
          'This is the very first runId along the chain of ContinueAsNew, Retry, Cron and Reset.\n Used to identify a chain.',
      }),
    ),
    retryPolicy: Type.Optional(RetryPolicySchema),
    attempt: Type.Optional(
      Type.Integer({
        description: 'Starting at 1, the number of times we have tried to execute this workflow',
      }),
    ),
    workflowExecutionExpirationTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The absolute time at which the workflow will be timed out.\n This is passed without change to the next run/retry of a workflow.',
      }),
    ),
    cronSchedule: Type.Optional(
      Type.String({ description: 'If this workflow runs on a cron schedule, it will appear here' }),
    ),
    firstWorkflowTaskBackoff: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'For a cron workflow, this contains the amount of time between when this iteration of\n the cron workflow was scheduled and when it should run next per its cron_schedule.',
      }),
    ),
    memo: Type.Optional(MemoSchema),
    searchAttributes: Type.Optional(SearchAttributesSchema),
    prevAutoResetPoints: Type.Optional(ResetPointsSchema),
    header: Type.Optional(HeaderSchema),
    parentInitiatedEventVersion: Type.Optional(
      Type.String({
        description:
          'Version of the child execution initiated event in parent workflow\n It should be used together with parent_initiated_event_id to identify\n a child initiated event for global namespace',
      }),
    ),
    workflowId: Type.Optional(Type.String({ description: 'This field is new in 1.21.' })),
    sourceVersionStamp: Type.Optional(WorkerVersionStampSchema),
    completionCallbacks: Type.Optional(
      Type.Array(CallbackSchema, {
        description: 'Completion callbacks attached when this workflow was started.',
      }),
    ),
    rootWorkflowExecution: Type.Optional(WorkflowExecutionSchema),
    inheritedBuildId: Type.Optional(
      Type.String({
        description:
          'When present, this execution is assigned to the build ID of its parent or previous execution.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
      }),
    ),
    versioningOverride: Type.Optional(VersioningOverrideSchema),
    parentPinnedWorkerDeploymentVersion: Type.Optional(
      Type.String({
        description:
          'When present, it means this is a child workflow of a parent that is Pinned to this Worker\n Deployment Version. In this case, child workflow will start as Pinned to this Version instead\n of starting on the Current Version of its Task Queue.\n This is set only if the child workflow is starting on a Task Queue belonging to the same\n Worker Deployment Version.\n Deprecated. Use `parent_versioning_info`.',
      }),
    ),
    priority: Type.Optional(PrioritySchema),
    inheritedPinnedVersion: Type.Optional(WorkerDeploymentVersionSchema),
    inheritedAutoUpgradeInfo: Type.Optional(InheritedAutoUpgradeInfoSchema),
    eagerExecutionAccepted: Type.Optional(
      Type.Boolean({
        description:
          'A boolean indicating whether the SDK has asked to eagerly execute the first workflow task for this workflow and\n eager execution was accepted by the server.\n Only populated by server with version >= 1.29.0.',
      }),
    ),
    declinedTargetVersionUpgrade: Type.Optional(DeclinedTargetVersionUpgradeSchema),
    timeSkippingConfig: Type.Optional(TimeSkippingConfigSchema),
    initialSkippedDuration: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'The time skipped by the previous execution that started this workflow.\n It can happen in cases of child workflows and continue-as-new workflows.',
      }),
    ),
  },
  {
    ref: 'WorkflowExecutionStartedEventAttributes',
    description: 'Always the first event in workflow history',
  },
)

export type WorkflowExecutionStartedEventAttributes = Static<
  typeof WorkflowExecutionStartedEventAttributesSchema
>

export const WorkflowExecutionCompletedEventAttributesSchema = Type.Object(
  {
    result: Type.Optional(PayloadsSchema),
    workflowTaskCompletedEventId: Type.Optional(
      Type.String({
        description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
      }),
    ),
    newExecutionRunId: Type.Optional(
      Type.String({
        description: 'If another run is started by cron, this contains the new run id.',
      }),
    ),
  },
  { ref: 'WorkflowExecutionCompletedEventAttributes' },
)

export type WorkflowExecutionCompletedEventAttributes = Static<
  typeof WorkflowExecutionCompletedEventAttributesSchema
>

export const WorkflowExecutionFailedEventAttributesSchema = Type.Object(
  {
    failure: Type.Optional(FailureSchema),
    retryState: Type.Optional(
      Type.Union([
        Type.Literal('RETRY_STATE_UNSPECIFIED'),
        Type.Literal('RETRY_STATE_IN_PROGRESS'),
        Type.Literal('RETRY_STATE_NON_RETRYABLE_FAILURE'),
        Type.Literal('RETRY_STATE_TIMEOUT'),
        Type.Literal('RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED'),
        Type.Literal('RETRY_STATE_RETRY_POLICY_NOT_SET'),
        Type.Literal('RETRY_STATE_INTERNAL_SERVER_ERROR'),
        Type.Literal('RETRY_STATE_CANCEL_REQUESTED'),
      ]),
    ),
    workflowTaskCompletedEventId: Type.Optional(
      Type.String({
        description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
      }),
    ),
    newExecutionRunId: Type.Optional(
      Type.String({
        description: 'If another run is started by cron or retry, this contains the new run id.',
      }),
    ),
  },
  { ref: 'WorkflowExecutionFailedEventAttributes' },
)

export type WorkflowExecutionFailedEventAttributes = Static<
  typeof WorkflowExecutionFailedEventAttributesSchema
>

export const WorkflowExecutionTimedOutEventAttributesSchema = Type.Object(
  {
    retryState: Type.Optional(
      Type.Union([
        Type.Literal('RETRY_STATE_UNSPECIFIED'),
        Type.Literal('RETRY_STATE_IN_PROGRESS'),
        Type.Literal('RETRY_STATE_NON_RETRYABLE_FAILURE'),
        Type.Literal('RETRY_STATE_TIMEOUT'),
        Type.Literal('RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED'),
        Type.Literal('RETRY_STATE_RETRY_POLICY_NOT_SET'),
        Type.Literal('RETRY_STATE_INTERNAL_SERVER_ERROR'),
        Type.Literal('RETRY_STATE_CANCEL_REQUESTED'),
      ]),
    ),
    newExecutionRunId: Type.Optional(
      Type.String({
        description: 'If another run is started by cron or retry, this contains the new run id.',
      }),
    ),
  },
  { ref: 'WorkflowExecutionTimedOutEventAttributes' },
)

export type WorkflowExecutionTimedOutEventAttributes = Static<
  typeof WorkflowExecutionTimedOutEventAttributesSchema
>

export const WorkflowTaskScheduledEventAttributesSchema = Type.Object(
  {
    taskQueue: Type.Optional(TaskQueueSchema),
    startToCloseTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'How long the worker has to process this task once receiving it before it times out\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    attempt: Type.Optional(
      Type.Integer({
        description: 'Starting at 1, how many attempts there have been to complete this task',
      }),
    ),
  },
  { ref: 'WorkflowTaskScheduledEventAttributes' },
)

export type WorkflowTaskScheduledEventAttributes = Static<
  typeof WorkflowTaskScheduledEventAttributesSchema
>

export const WorkflowTaskStartedEventAttributesSchema = Type.Object(
  {
    scheduledEventId: Type.Optional(
      Type.String({
        description: 'The id of the `WORKFLOW_TASK_SCHEDULED` event this task corresponds to',
      }),
    ),
    identity: Type.Optional(
      Type.String({ description: 'Identity of the worker who picked up this task' }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          "This field is populated from the RecordWorkflowTaskStartedRequest. Matching service would\n set the request_id on the RecordWorkflowTaskStartedRequest to a new UUID. This is useful\n in case a RecordWorkflowTaskStarted call succeed but matching doesn't get that response,\n so matching could retry and history service would return success if the request_id matches.\n In that case, matching will continue to deliver the task to worker. Without this field, history\n service would return AlreadyStarted error, and matching would drop the task.",
      }),
    ),
    suggestContinueAsNew: Type.Optional(
      Type.Boolean({
        description:
          'True if this workflow should continue-as-new soon. See `suggest_continue_as_new_reasons` for why.',
      }),
    ),
    suggestContinueAsNewReasons: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('SUGGEST_CONTINUE_AS_NEW_REASON_UNSPECIFIED'),
          Type.Literal('SUGGEST_CONTINUE_AS_NEW_REASON_HISTORY_SIZE_TOO_LARGE'),
          Type.Literal('SUGGEST_CONTINUE_AS_NEW_REASON_TOO_MANY_HISTORY_EVENTS'),
          Type.Literal('SUGGEST_CONTINUE_AS_NEW_REASON_TOO_MANY_UPDATES'),
        ]),
        {
          description:
            'The reason(s) that suggest_continue_as_new is true, if it is.\n Unset if suggest_continue_as_new is false.',
        },
      ),
    ),
    targetWorkerDeploymentVersionChanged: Type.Optional(
      Type.Boolean({
        description:
          "True if Workflow's Target Worker Deployment Version is different from its Pinned Version and\n the workflow is Pinned.\n Experimental.",
      }),
    ),
    historySizeBytes: Type.Optional(
      Type.String({
        description:
          "Total history size in bytes, which the workflow might use to decide when to\n continue-as-new regardless of the suggestion. Note that history event count is\n just the event id of this event, so we don't include it explicitly here.",
      }),
    ),
    workerVersion: Type.Optional(WorkerVersionStampSchema),
    buildIdRedirectCounter: Type.Optional(
      Type.String({
        description:
          'Used by server internally to properly reapply build ID redirects to an execution\n when rebuilding it from events.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
      }),
    ),
  },
  { ref: 'WorkflowTaskStartedEventAttributes' },
)

export type WorkflowTaskStartedEventAttributes = Static<
  typeof WorkflowTaskStartedEventAttributesSchema
>

export const WorkflowTaskCompletedMetadataSchema = Type.Object(
  {
    coreUsedFlags: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          "Internal flags used by the core SDK. SDKs using flags must comply with the following behavior:\n\n During replay:\n * If a flag is not recognized (value is too high or not defined), it must fail the workflow\n   task.\n * If a flag is recognized, it is stored in a set of used flags for the run. Code checks for\n   that flag during and after this WFT are allowed to assume that the flag is present.\n * If a code check for a flag does not find the flag in the set of used flags, it must take\n   the branch corresponding to the absence of that flag.\n\n During non-replay execution of new WFTs:\n * The SDK is free to use all flags it knows about. It must record any newly-used (IE: not\n   previously recorded) flags when completing the WFT.\n\n SDKs which are too old to even know about this field at all are considered to produce\n undefined behavior if they replay workflows which used this mechanism.\n\n (-- api-linter: core::0141::forbidden-types=disabled\n     aip.dev/not-precedent: These really shouldn't have negative values. --)",
      }),
    ),
    langUsedFlags: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          "Flags used by the SDK lang. No attempt is made to distinguish between different SDK languages\n here as processing a workflow with a different language than the one which authored it is\n already undefined behavior. See `core_used_patches` for more.\n\n (-- api-linter: core::0141::forbidden-types=disabled\n     aip.dev/not-precedent: These really shouldn't have negative values. --)",
      }),
    ),
    sdkName: Type.Optional(
      Type.String({
        description:
          'Name of the SDK that processed the task. This is usually something like "temporal-go" and is\n usually the same as client-name gRPC header. This should only be set if its value changed\n since the last time recorded on the workflow (or be set on the first task).\n\n (-- api-linter: core::0122::name-suffix=disabled\n     aip.dev/not-precedent: We\'re ok with a name suffix here. --)',
      }),
    ),
    sdkVersion: Type.Optional(
      Type.String({
        description:
          'Version of the SDK that processed the task. This is usually something like "1.20.0" and is\n usually the same as client-version gRPC header. This should only be set if its value changed\n since the last time recorded on the workflow (or be set on the first task).',
      }),
    ),
  },
  { ref: 'WorkflowTaskCompletedMetadata' },
)

export type WorkflowTaskCompletedMetadata = Static<typeof WorkflowTaskCompletedMetadataSchema>

export const MeteringMetadataSchema = Type.Object(
  {
    nonfirstLocalActivityExecutionAttempts: Type.Optional(
      Type.Integer({
        description:
          'Count of local activities which have begun an execution attempt during this workflow task,\n and whose first attempt occurred in some previous task. This is used for metering\n purposes, and does not affect workflow state.\n\n (-- api-linter: core::0141::forbidden-types=disabled\n     aip.dev/not-precedent: Negative values make no sense to represent. --)',
      }),
    ),
  },
  { ref: 'MeteringMetadata', description: 'Metadata relevant for metering purposes' },
)

export type MeteringMetadata = Static<typeof MeteringMetadataSchema>

export const WorkflowTaskCompletedEventAttributesSchema = Type.Object(
  {
    scheduledEventId: Type.Optional(
      Type.String({
        description: 'The id of the `WORKFLOW_TASK_SCHEDULED` event this task corresponds to',
      }),
    ),
    startedEventId: Type.Optional(
      Type.String({
        description: 'The id of the `WORKFLOW_TASK_STARTED` event this task corresponds to',
      }),
    ),
    identity: Type.Optional(
      Type.String({ description: 'Identity of the worker who completed this task' }),
    ),
    binaryChecksum: Type.Optional(
      Type.String({
        description:
          'Binary ID of the worker who completed this task\n Deprecated. Replaced with `deployment_version`.',
      }),
    ),
    workerVersion: Type.Optional(WorkerVersionStampSchema),
    sdkMetadata: Type.Optional(WorkflowTaskCompletedMetadataSchema),
    meteringMetadata: Type.Optional(MeteringMetadataSchema),
    deployment: Type.Optional(DeploymentSchema),
    versioningBehavior: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERSIONING_BEHAVIOR_UNSPECIFIED'),
          Type.Literal('VERSIONING_BEHAVIOR_PINNED'),
          Type.Literal('VERSIONING_BEHAVIOR_AUTO_UPGRADE'),
        ],
        {
          description:
            "Versioning behavior sent by the worker that completed this task for this particular workflow\n execution. UNSPECIFIED means the task was completed by an unversioned worker. This value\n updates workflow execution's `versioning_info.behavior`.",
        },
      ),
    ),
    workerDeploymentVersion: Type.Optional(
      Type.String({
        description:
          "The Worker Deployment Version that completed this task. Must be set if `versioning_behavior`\n is set. This value updates workflow execution's `versioning_info.version`.\n Deprecated. Replaced with `deployment_version`.",
      }),
    ),
    workerDeploymentName: Type.Optional(
      Type.String({
        description:
          "The name of Worker Deployment that completed this task. Must be set if `versioning_behavior`\n is set. This value updates workflow execution's `worker_deployment_name`.",
      }),
    ),
    deploymentVersion: Type.Optional(WorkerDeploymentVersionSchema),
  },
  { ref: 'WorkflowTaskCompletedEventAttributes' },
)

export type WorkflowTaskCompletedEventAttributes = Static<
  typeof WorkflowTaskCompletedEventAttributesSchema
>

export const WorkflowTaskTimedOutEventAttributesSchema = Type.Object(
  {
    scheduledEventId: Type.Optional(
      Type.String({
        description: 'The id of the `WORKFLOW_TASK_SCHEDULED` event this task corresponds to',
      }),
    ),
    startedEventId: Type.Optional(
      Type.String({
        description: 'The id of the `WORKFLOW_TASK_STARTED` event this task corresponds to',
      }),
    ),
    timeoutType: Type.Optional(
      Type.Union([
        Type.Literal('TIMEOUT_TYPE_UNSPECIFIED'),
        Type.Literal('TIMEOUT_TYPE_START_TO_CLOSE'),
        Type.Literal('TIMEOUT_TYPE_SCHEDULE_TO_START'),
        Type.Literal('TIMEOUT_TYPE_SCHEDULE_TO_CLOSE'),
        Type.Literal('TIMEOUT_TYPE_HEARTBEAT'),
      ]),
    ),
  },
  { ref: 'WorkflowTaskTimedOutEventAttributes' },
)

export type WorkflowTaskTimedOutEventAttributes = Static<
  typeof WorkflowTaskTimedOutEventAttributesSchema
>

export const WorkflowTaskFailedEventAttributesSchema = Type.Object(
  {
    scheduledEventId: Type.Optional(
      Type.String({
        description: 'The id of the `WORKFLOW_TASK_SCHEDULED` event this task corresponds to',
      }),
    ),
    startedEventId: Type.Optional(
      Type.String({
        description: 'The id of the `WORKFLOW_TASK_STARTED` event this task corresponds to',
      }),
    ),
    cause: Type.Optional(
      Type.Union([
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_UNSPECIFIED'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_UNHANDLED_COMMAND'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_BAD_SCHEDULE_ACTIVITY_ATTRIBUTES'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_BAD_REQUEST_CANCEL_ACTIVITY_ATTRIBUTES'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_BAD_START_TIMER_ATTRIBUTES'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_BAD_CANCEL_TIMER_ATTRIBUTES'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_BAD_RECORD_MARKER_ATTRIBUTES'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_BAD_COMPLETE_WORKFLOW_EXECUTION_ATTRIBUTES'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_BAD_FAIL_WORKFLOW_EXECUTION_ATTRIBUTES'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_BAD_CANCEL_WORKFLOW_EXECUTION_ATTRIBUTES'),
        Type.Literal(
          'WORKFLOW_TASK_FAILED_CAUSE_BAD_REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_ATTRIBUTES',
        ),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_BAD_CONTINUE_AS_NEW_ATTRIBUTES'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_START_TIMER_DUPLICATE_ID'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_RESET_STICKY_TASK_QUEUE'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_WORKFLOW_WORKER_UNHANDLED_FAILURE'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_BAD_SIGNAL_WORKFLOW_EXECUTION_ATTRIBUTES'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_BAD_START_CHILD_EXECUTION_ATTRIBUTES'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_FORCE_CLOSE_COMMAND'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_FAILOVER_CLOSE_COMMAND'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_BAD_SIGNAL_INPUT_SIZE'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_RESET_WORKFLOW'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_BAD_BINARY'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_SCHEDULE_ACTIVITY_DUPLICATE_ID'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_BAD_SEARCH_ATTRIBUTES'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_NON_DETERMINISTIC_ERROR'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_BAD_MODIFY_WORKFLOW_PROPERTIES_ATTRIBUTES'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_PENDING_CHILD_WORKFLOWS_LIMIT_EXCEEDED'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_PENDING_ACTIVITIES_LIMIT_EXCEEDED'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_PENDING_SIGNALS_LIMIT_EXCEEDED'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_PENDING_REQUEST_CANCEL_LIMIT_EXCEEDED'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_BAD_UPDATE_WORKFLOW_EXECUTION_MESSAGE'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_UNHANDLED_UPDATE'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_BAD_SCHEDULE_NEXUS_OPERATION_ATTRIBUTES'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_PENDING_NEXUS_OPERATIONS_LIMIT_EXCEEDED'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_BAD_REQUEST_CANCEL_NEXUS_OPERATION_ATTRIBUTES'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_FEATURE_DISABLED'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_GRPC_MESSAGE_TOO_LARGE'),
        Type.Literal('WORKFLOW_TASK_FAILED_CAUSE_PAYLOADS_TOO_LARGE'),
      ]),
    ),
    failure: Type.Optional(FailureSchema),
    identity: Type.Optional(
      Type.String({
        description:
          "If a worker explicitly failed this task, this field contains the worker's identity.\n When the server generates the failure internally this field is set as 'history-service'.",
      }),
    ),
    baseRunId: Type.Optional(
      Type.String({ description: 'The original run id of the workflow. For reset workflow.' }),
    ),
    newRunId: Type.Optional(
      Type.String({ description: 'If the workflow is being reset, the new run id.' }),
    ),
    forkEventVersion: Type.Optional(
      Type.String({
        description:
          'Version of the event where the history branch was forked. Used by multi-cluster replication\n during resets to identify the correct history branch.',
      }),
    ),
    binaryChecksum: Type.Optional(
      Type.String({
        description:
          'Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]\n If a worker explicitly failed this task, its binary id',
      }),
    ),
    workerVersion: Type.Optional(WorkerVersionStampSchema),
  },
  { ref: 'WorkflowTaskFailedEventAttributes' },
)

export type WorkflowTaskFailedEventAttributes = Static<
  typeof WorkflowTaskFailedEventAttributesSchema
>

export const TimerStartedEventAttributesSchema = Type.Object(
  {
    timerId: Type.Optional(
      Type.String({ description: 'The worker/user assigned id for this timer' }),
    ),
    startToFireTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'How long until this timer fires\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    workflowTaskCompletedEventId: Type.Optional(
      Type.String({
        description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
      }),
    ),
  },
  { ref: 'TimerStartedEventAttributes' },
)

export type TimerStartedEventAttributes = Static<typeof TimerStartedEventAttributesSchema>

export const TimerFiredEventAttributesSchema = Type.Object(
  {
    timerId: Type.Optional(
      Type.String({
        description: 'Will match the `timer_id` from `TIMER_STARTED` event for this timer',
      }),
    ),
    startedEventId: Type.Optional(
      Type.String({ description: 'The id of the `TIMER_STARTED` event itself' }),
    ),
  },
  { ref: 'TimerFiredEventAttributes' },
)

export type TimerFiredEventAttributes = Static<typeof TimerFiredEventAttributesSchema>

export const TimerCanceledEventAttributesSchema = Type.Object(
  {
    timerId: Type.Optional(
      Type.String({
        description: 'Will match the `timer_id` from `TIMER_STARTED` event for this timer',
      }),
    ),
    startedEventId: Type.Optional(
      Type.String({ description: 'The id of the `TIMER_STARTED` event itself' }),
    ),
    workflowTaskCompletedEventId: Type.Optional(
      Type.String({
        description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
      }),
    ),
    identity: Type.Optional(
      Type.String({ description: 'The id of the worker who requested this cancel' }),
    ),
  },
  { ref: 'TimerCanceledEventAttributes' },
)

export type TimerCanceledEventAttributes = Static<typeof TimerCanceledEventAttributesSchema>

export const MarkerRecordedEventAttributesSchema = Type.Object(
  {
    markerName: Type.Optional(
      Type.String({
        description:
          'Workers use this to identify the "types" of various markers. Ex: Local activity, side effect.',
      }),
    ),
    details: Type.Optional(
      Type.Record(Type.String(), PayloadsSchema, {
        description: 'Serialized information recorded in the marker',
      }),
    ),
    workflowTaskCompletedEventId: Type.Optional(
      Type.String({
        description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
      }),
    ),
    header: Type.Optional(HeaderSchema),
    failure: Type.Optional(FailureSchema),
  },
  { ref: 'MarkerRecordedEventAttributes' },
)

export type MarkerRecordedEventAttributes = Static<typeof MarkerRecordedEventAttributesSchema>

export const WorkflowExecutionSignaledEventAttributesSchema = Type.Object(
  {
    signalName: Type.Optional(Type.String({ description: 'The name/type of the signal to fire' })),
    input: Type.Optional(PayloadsSchema),
    identity: Type.Optional(
      Type.String({ description: 'id of the worker/client who sent this signal' }),
    ),
    header: Type.Optional(HeaderSchema),
    skipGenerateWorkflowTask: Type.Optional(
      Type.Boolean({
        description: 'Deprecated. This field is never respected and should always be set to false.',
      }),
    ),
    externalWorkflowExecution: Type.Optional(WorkflowExecutionSchema),
    requestId: Type.Optional(
      Type.String({
        description:
          'The request ID of the Signal request, used by the server to attach this to\n the correct Event ID when generating link.',
      }),
    ),
  },
  { ref: 'WorkflowExecutionSignaledEventAttributes' },
)

export type WorkflowExecutionSignaledEventAttributes = Static<
  typeof WorkflowExecutionSignaledEventAttributesSchema
>

export const WorkflowExecutionTerminatedEventAttributesSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.String({ description: 'User/client provided reason for termination' }),
    ),
    details: Type.Optional(PayloadsSchema),
    identity: Type.Optional(
      Type.String({ description: 'id of the client who requested termination' }),
    ),
  },
  { ref: 'WorkflowExecutionTerminatedEventAttributes' },
)

export type WorkflowExecutionTerminatedEventAttributes = Static<
  typeof WorkflowExecutionTerminatedEventAttributesSchema
>

export const WorkflowExecutionCancelRequestedEventAttributesSchema = Type.Object(
  {
    cause: Type.Optional(
      Type.String({ description: 'User provided reason for requesting cancellation' }),
    ),
    externalInitiatedEventId: Type.Optional(
      Type.String({
        description:
          'The ID of the `REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED` event in the external\n workflow history when the cancellation was requested by another workflow.',
      }),
    ),
    externalWorkflowExecution: Type.Optional(WorkflowExecutionSchema),
    identity: Type.Optional(
      Type.String({ description: 'id of the worker or client who requested this cancel' }),
    ),
  },
  { ref: 'WorkflowExecutionCancelRequestedEventAttributes' },
)

export type WorkflowExecutionCancelRequestedEventAttributes = Static<
  typeof WorkflowExecutionCancelRequestedEventAttributesSchema
>

export const WorkflowExecutionCanceledEventAttributesSchema = Type.Object(
  {
    workflowTaskCompletedEventId: Type.Optional(
      Type.String({
        description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
      }),
    ),
    details: Type.Optional(PayloadsSchema),
  },
  { ref: 'WorkflowExecutionCanceledEventAttributes' },
)

export type WorkflowExecutionCanceledEventAttributes = Static<
  typeof WorkflowExecutionCanceledEventAttributesSchema
>

export const RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema = Type.Object(
  {
    workflowTaskCompletedEventId: Type.Optional(
      Type.String({
        description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
      }),
    ),
    namespace: Type.Optional(
      Type.String({
        description:
          'The namespace the workflow to be cancelled lives in.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      }),
    ),
    namespaceId: Type.Optional(Type.String()),
    workflowExecution: Type.Optional(WorkflowExecutionSchema),
    control: Type.Optional(Type.String({ description: 'Deprecated.' })),
    childWorkflowOnly: Type.Optional(
      Type.Boolean({
        description:
          'Workers are expected to set this to true if the workflow they are requesting to cancel is\n a child of the workflow which issued the request',
      }),
    ),
    reason: Type.Optional(Type.String({ description: 'Reason for requesting the cancellation' })),
  },
  { ref: 'RequestCancelExternalWorkflowExecutionInitiatedEventAttributes' },
)

export type RequestCancelExternalWorkflowExecutionInitiatedEventAttributes = Static<
  typeof RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema
>

export const RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema = Type.Object(
  {
    cause: Type.Optional(
      Type.Union([
        Type.Literal('CANCEL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_UNSPECIFIED'),
        Type.Literal(
          'CANCEL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_EXTERNAL_WORKFLOW_EXECUTION_NOT_FOUND',
        ),
        Type.Literal('CANCEL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_NAMESPACE_NOT_FOUND'),
      ]),
    ),
    workflowTaskCompletedEventId: Type.Optional(
      Type.String({
        description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
      }),
    ),
    namespace: Type.Optional(
      Type.String({
        description:
          'Namespace of the workflow which failed to cancel.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      }),
    ),
    namespaceId: Type.Optional(Type.String()),
    workflowExecution: Type.Optional(WorkflowExecutionSchema),
    initiatedEventId: Type.Optional(
      Type.String({
        description:
          'id of the `REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED` event this failure\n corresponds to',
      }),
    ),
    control: Type.Optional(Type.String({ description: 'Deprecated.' })),
  },
  { ref: 'RequestCancelExternalWorkflowExecutionFailedEventAttributes' },
)

export type RequestCancelExternalWorkflowExecutionFailedEventAttributes = Static<
  typeof RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema
>

export const WorkflowExecutionContinuedAsNewEventAttributesSchema = Type.Object(
  {
    newExecutionRunId: Type.Optional(
      Type.String({
        description: 'The run ID of the new workflow started by this continue-as-new',
      }),
    ),
    workflowType: Type.Optional(WorkflowTypeSchema),
    taskQueue: Type.Optional(TaskQueueSchema),
    input: Type.Optional(PayloadsSchema),
    workflowRunTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Timeout of a single workflow run.',
      }),
    ),
    workflowTaskTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Timeout of a single workflow task.',
      }),
    ),
    workflowTaskCompletedEventId: Type.Optional(
      Type.String({
        description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
      }),
    ),
    backoffStartInterval: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'How long the server will wait before scheduling the first workflow task for the new run.\n Used for cron, retry, and other continue-as-new cases that server may enforce some minimal\n delay between new runs for system protection purpose.',
      }),
    ),
    initiator: Type.Optional(
      Type.Union([
        Type.Literal('CONTINUE_AS_NEW_INITIATOR_UNSPECIFIED'),
        Type.Literal('CONTINUE_AS_NEW_INITIATOR_WORKFLOW'),
        Type.Literal('CONTINUE_AS_NEW_INITIATOR_RETRY'),
        Type.Literal('CONTINUE_AS_NEW_INITIATOR_CRON_SCHEDULE'),
      ]),
    ),
    failure: Type.Optional(FailureSchema),
    lastCompletionResult: Type.Optional(PayloadsSchema),
    header: Type.Optional(HeaderSchema),
    memo: Type.Optional(MemoSchema),
    searchAttributes: Type.Optional(SearchAttributesSchema),
    inheritBuildId: Type.Optional(
      Type.Boolean({
        description:
          'If this is set, the new execution inherits the Build ID of the current execution. Otherwise,\n the assignment rules will be used to independently assign a Build ID to the new execution.\n Deprecated. Only considered for versioning v0.2.',
      }),
    ),
    initialVersioningBehavior: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_UNSPECIFIED'),
          Type.Literal('CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_AUTO_UPGRADE'),
          Type.Literal('CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_USE_RAMPING_VERSION'),
        ],
        {
          description:
            'Experimental. Optionally decide the versioning behavior that the first task of the new run should use.\n For example, choose to AutoUpgrade on continue-as-new instead of inheriting the pinned version\n of the previous run.',
        },
      ),
    ),
  },
  { ref: 'WorkflowExecutionContinuedAsNewEventAttributes' },
)

export type WorkflowExecutionContinuedAsNewEventAttributes = Static<
  typeof WorkflowExecutionContinuedAsNewEventAttributesSchema
>

export const StartChildWorkflowExecutionInitiatedEventAttributesSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.String({
        description:
          'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      }),
    ),
    namespaceId: Type.Optional(Type.String()),
    workflowId: Type.Optional(Type.String()),
    workflowType: Type.Optional(WorkflowTypeSchema),
    taskQueue: Type.Optional(TaskQueueSchema),
    input: Type.Optional(PayloadsSchema),
    workflowExecutionTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Total workflow execution timeout including retries and continue as new.',
      }),
    ),
    workflowRunTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Timeout of a single workflow run.',
      }),
    ),
    workflowTaskTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Timeout of a single workflow task.',
      }),
    ),
    parentClosePolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('PARENT_CLOSE_POLICY_UNSPECIFIED'),
          Type.Literal('PARENT_CLOSE_POLICY_TERMINATE'),
          Type.Literal('PARENT_CLOSE_POLICY_ABANDON'),
          Type.Literal('PARENT_CLOSE_POLICY_REQUEST_CANCEL'),
        ],
        { description: 'Default: PARENT_CLOSE_POLICY_TERMINATE.' },
      ),
    ),
    control: Type.Optional(Type.String({ description: 'Deprecated.' })),
    workflowTaskCompletedEventId: Type.Optional(
      Type.String({
        description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
      }),
    ),
    workflowIdReusePolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED'),
          Type.Literal('WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE'),
          Type.Literal('WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY'),
          Type.Literal('WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE'),
          Type.Literal('WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING'),
        ],
        { description: 'Default: WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.' },
      ),
    ),
    retryPolicy: Type.Optional(RetryPolicySchema),
    cronSchedule: Type.Optional(
      Type.String({ description: 'If this child runs on a cron schedule, it will appear here' }),
    ),
    header: Type.Optional(HeaderSchema),
    memo: Type.Optional(MemoSchema),
    searchAttributes: Type.Optional(SearchAttributesSchema),
    inheritBuildId: Type.Optional(
      Type.Boolean({
        description:
          "If this is set, the child workflow inherits the Build ID of the parent. Otherwise, the assignment\n rules of the child's Task Queue will be used to independently assign a Build ID to it.\n Deprecated. Only considered for versioning v0.2.",
      }),
    ),
    priority: Type.Optional(PrioritySchema),
    timeSkippingConfig: Type.Optional(TimeSkippingConfigSchema),
    initialSkippedDuration: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Propagate the duration skipped to the child workflow.',
      }),
    ),
  },
  { ref: 'StartChildWorkflowExecutionInitiatedEventAttributes' },
)

export type StartChildWorkflowExecutionInitiatedEventAttributes = Static<
  typeof StartChildWorkflowExecutionInitiatedEventAttributesSchema
>

export const StartChildWorkflowExecutionFailedEventAttributesSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.String({
        description:
          'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      }),
    ),
    namespaceId: Type.Optional(Type.String()),
    workflowId: Type.Optional(Type.String()),
    workflowType: Type.Optional(WorkflowTypeSchema),
    cause: Type.Optional(
      Type.Union([
        Type.Literal('START_CHILD_WORKFLOW_EXECUTION_FAILED_CAUSE_UNSPECIFIED'),
        Type.Literal('START_CHILD_WORKFLOW_EXECUTION_FAILED_CAUSE_WORKFLOW_ALREADY_EXISTS'),
        Type.Literal('START_CHILD_WORKFLOW_EXECUTION_FAILED_CAUSE_NAMESPACE_NOT_FOUND'),
      ]),
    ),
    control: Type.Optional(Type.String({ description: 'Deprecated.' })),
    initiatedEventId: Type.Optional(
      Type.String({
        description:
          'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
      }),
    ),
    workflowTaskCompletedEventId: Type.Optional(
      Type.String({
        description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
      }),
    ),
  },
  { ref: 'StartChildWorkflowExecutionFailedEventAttributes' },
)

export type StartChildWorkflowExecutionFailedEventAttributes = Static<
  typeof StartChildWorkflowExecutionFailedEventAttributesSchema
>

export const SignalExternalWorkflowExecutionInitiatedEventAttributesSchema = Type.Object(
  {
    workflowTaskCompletedEventId: Type.Optional(
      Type.String({
        description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
      }),
    ),
    namespace: Type.Optional(
      Type.String({
        description:
          'Namespace of the to-be-signalled workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      }),
    ),
    namespaceId: Type.Optional(Type.String()),
    workflowExecution: Type.Optional(WorkflowExecutionSchema),
    signalName: Type.Optional(
      Type.String({ description: 'name/type of the signal to fire in the external workflow' }),
    ),
    input: Type.Optional(PayloadsSchema),
    control: Type.Optional(Type.String({ description: 'Deprecated.' })),
    childWorkflowOnly: Type.Optional(
      Type.Boolean({
        description:
          'Workers are expected to set this to true if the workflow they are requesting to cancel is\n a child of the workflow which issued the request',
      }),
    ),
    header: Type.Optional(HeaderSchema),
  },
  { ref: 'SignalExternalWorkflowExecutionInitiatedEventAttributes' },
)

export type SignalExternalWorkflowExecutionInitiatedEventAttributes = Static<
  typeof SignalExternalWorkflowExecutionInitiatedEventAttributesSchema
>

export const SignalExternalWorkflowExecutionFailedEventAttributesSchema = Type.Object(
  {
    cause: Type.Optional(
      Type.Union([
        Type.Literal('SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_UNSPECIFIED'),
        Type.Literal(
          'SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_EXTERNAL_WORKFLOW_EXECUTION_NOT_FOUND',
        ),
        Type.Literal('SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_NAMESPACE_NOT_FOUND'),
        Type.Literal('SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_SIGNAL_COUNT_LIMIT_EXCEEDED'),
      ]),
    ),
    workflowTaskCompletedEventId: Type.Optional(
      Type.String({
        description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
      }),
    ),
    namespace: Type.Optional(
      Type.String({
        description:
          'Namespace of the workflow which failed the signal.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      }),
    ),
    namespaceId: Type.Optional(Type.String()),
    workflowExecution: Type.Optional(WorkflowExecutionSchema),
    initiatedEventId: Type.Optional(Type.String()),
    control: Type.Optional(Type.String({ description: 'Deprecated.' })),
  },
  { ref: 'SignalExternalWorkflowExecutionFailedEventAttributes' },
)

export type SignalExternalWorkflowExecutionFailedEventAttributes = Static<
  typeof SignalExternalWorkflowExecutionFailedEventAttributesSchema
>

export const UpsertWorkflowSearchAttributesEventAttributesSchema = Type.Object(
  {
    workflowTaskCompletedEventId: Type.Optional(
      Type.String({
        description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
      }),
    ),
    searchAttributes: Type.Optional(SearchAttributesSchema),
  },
  { ref: 'UpsertWorkflowSearchAttributesEventAttributes' },
)

export type UpsertWorkflowSearchAttributesEventAttributes = Static<
  typeof UpsertWorkflowSearchAttributesEventAttributesSchema
>

export const MetaSchema = Type.Object(
  {
    updateId: Type.Optional(
      Type.String({ description: 'An ID with workflow-scoped uniqueness for this Update.' }),
    ),
    identity: Type.Optional(
      Type.String({ description: 'A string identifying the agent that requested this Update.' }),
    ),
  },
  { ref: 'Meta', description: 'Metadata about a Workflow Update.' },
)

export type Meta = Static<typeof MetaSchema>

export const InputSchema = Type.Object(
  {
    header: Type.Optional(HeaderSchema),
    name: Type.Optional(
      Type.String({
        description: 'The name of the Update handler to invoke on the target Workflow.',
      }),
    ),
    args: Type.Optional(PayloadsSchema),
  },
  { ref: 'Input' },
)

export type Input = Static<typeof InputSchema>

export const RequestSchema = Type.Object(
  { meta: Type.Optional(MetaSchema), input: Type.Optional(InputSchema) },
  { ref: 'Request', description: 'The client request that triggers a Workflow Update.' },
)

export type Request = Static<typeof RequestSchema>

export const WorkflowExecutionUpdateAcceptedEventAttributesSchema = Type.Object(
  {
    protocolInstanceId: Type.Optional(
      Type.String({
        description: 'The instance ID of the update protocol that generated this event.',
      }),
    ),
    acceptedRequestMessageId: Type.Optional(
      Type.String({
        description:
          'The message ID of the original request message that initiated this\n update. Needed so that the worker can recreate and deliver that same\n message as part of replay.',
      }),
    ),
    acceptedRequestSequencingEventId: Type.Optional(
      Type.String({ description: 'The event ID used to sequence the original request message.' }),
    ),
    acceptedRequest: Type.Optional(RequestSchema),
  },
  { ref: 'WorkflowExecutionUpdateAcceptedEventAttributes' },
)

export type WorkflowExecutionUpdateAcceptedEventAttributes = Static<
  typeof WorkflowExecutionUpdateAcceptedEventAttributesSchema
>

export const WorkflowExecutionUpdateRejectedEventAttributesSchema = Type.Object(
  {
    protocolInstanceId: Type.Optional(
      Type.String({
        description: 'The instance ID of the update protocol that generated this event.',
      }),
    ),
    rejectedRequestMessageId: Type.Optional(
      Type.String({
        description:
          'The message ID of the original request message that initiated this\n update. Needed so that the worker can recreate and deliver that same\n message as part of replay.',
      }),
    ),
    rejectedRequestSequencingEventId: Type.Optional(
      Type.String({ description: 'The event ID used to sequence the original request message.' }),
    ),
    rejectedRequest: Type.Optional(RequestSchema),
    failure: Type.Optional(FailureSchema),
  },
  { ref: 'WorkflowExecutionUpdateRejectedEventAttributes' },
)

export type WorkflowExecutionUpdateRejectedEventAttributes = Static<
  typeof WorkflowExecutionUpdateRejectedEventAttributesSchema
>

export const OutcomeSchema = Type.Object(
  { success: Type.Optional(PayloadsSchema), failure: Type.Optional(FailureSchema) },
  { ref: 'Outcome', description: 'The outcome of a Workflow Update: success or failure.' },
)

export type Outcome = Static<typeof OutcomeSchema>

export const WorkflowExecutionUpdateCompletedEventAttributesSchema = Type.Object(
  {
    meta: Type.Optional(MetaSchema),
    acceptedEventId: Type.Optional(
      Type.String({ description: 'The event ID indicating the acceptance of this update.' }),
    ),
    outcome: Type.Optional(OutcomeSchema),
  },
  { ref: 'WorkflowExecutionUpdateCompletedEventAttributes' },
)

export type WorkflowExecutionUpdateCompletedEventAttributes = Static<
  typeof WorkflowExecutionUpdateCompletedEventAttributesSchema
>

export const WorkflowPropertiesModifiedExternallyEventAttributesSchema = Type.Object(
  {
    newTaskQueue: Type.Optional(Type.String({ description: 'Not used.' })),
    newWorkflowTaskTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Not used.',
      }),
    ),
    newWorkflowRunTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Not used.',
      }),
    ),
    newWorkflowExecutionTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Not used.',
      }),
    ),
    upsertedMemo: Type.Optional(MemoSchema),
  },
  {
    ref: 'WorkflowPropertiesModifiedExternallyEventAttributes',
    description:
      'Not used anywhere. Use case is replaced by WorkflowExecutionOptionsUpdatedEventAttributes',
  },
)

export type WorkflowPropertiesModifiedExternallyEventAttributes = Static<
  typeof WorkflowPropertiesModifiedExternallyEventAttributesSchema
>

export const WorkflowPropertiesModifiedEventAttributesSchema = Type.Object(
  {
    workflowTaskCompletedEventId: Type.Optional(
      Type.String({
        description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
      }),
    ),
    upsertedMemo: Type.Optional(MemoSchema),
  },
  { ref: 'WorkflowPropertiesModifiedEventAttributes' },
)

export type WorkflowPropertiesModifiedEventAttributes = Static<
  typeof WorkflowPropertiesModifiedEventAttributesSchema
>

export const WorkflowExecutionUpdateAdmittedEventAttributesSchema = Type.Object(
  {
    request: Type.Optional(RequestSchema),
    origin: Type.Optional(
      Type.Union(
        [
          Type.Literal('UPDATE_ADMITTED_EVENT_ORIGIN_UNSPECIFIED'),
          Type.Literal('UPDATE_ADMITTED_EVENT_ORIGIN_REAPPLY'),
        ],
        { description: 'An explanation of why this event was written to history.' },
      ),
    ),
  },
  { ref: 'WorkflowExecutionUpdateAdmittedEventAttributes' },
)

export type WorkflowExecutionUpdateAdmittedEventAttributes = Static<
  typeof WorkflowExecutionUpdateAdmittedEventAttributesSchema
>

export const NexusOperationScheduledEventAttributesSchema = Type.Object(
  {
    endpoint: Type.Optional(
      Type.String({ description: 'Endpoint name, must exist in the endpoint registry.' }),
    ),
    service: Type.Optional(Type.String({ description: 'Service name.' })),
    operation: Type.Optional(Type.String({ description: 'Operation name.' })),
    input: Type.Optional(PayloadSchema),
    scheduleToCloseTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Schedule-to-close timeout for this operation.\n Indicates how long the caller is willing to wait for operation completion.\n Calls are retried internally by the server.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)\n (-- api-linter: core::0142::time-field-names=disabled\n     aip.dev/not-precedent: "timeout" is an acceptable suffix for duration fields in this API. --)',
      }),
    ),
    nexusHeader: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Header to attach to the Nexus request. Note these headers are not the same as Temporal headers on internal\n activities and child workflows, these are transmitted to Nexus operations that may be external and are not\n traditional payloads.',
      }),
    ),
    workflowTaskCompletedEventId: Type.Optional(
      Type.String({
        description:
          'The `WORKFLOW_TASK_COMPLETED` event that the corresponding ScheduleNexusOperation command was reported with.',
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'A unique ID generated by the history service upon creation of this event.\n The ID will be transmitted with all nexus StartOperation requests and is used as an idempotentency key.',
      }),
    ),
    endpointId: Type.Optional(
      Type.String({
        description:
          'Endpoint ID as resolved in the endpoint registry at the time this event was generated.\n This is stored on the event and used internally by the server in case the endpoint is renamed from the time the\n event was originally scheduled.',
      }),
    ),
    scheduleToStartTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Schedule-to-start timeout for this operation.\n See ScheduleNexusOperationCommandAttributes.schedule_to_start_timeout for details.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    startToCloseTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Start-to-close timeout for this operation.\n See ScheduleNexusOperationCommandAttributes.start_to_close_timeout for details.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
  },
  {
    ref: 'NexusOperationScheduledEventAttributes',
    description:
      'Event marking that an operation was scheduled by a workflow via the ScheduleNexusOperation command.',
  },
)

export type NexusOperationScheduledEventAttributes = Static<
  typeof NexusOperationScheduledEventAttributesSchema
>

export const NexusOperationStartedEventAttributesSchema = Type.Object(
  {
    scheduledEventId: Type.Optional(
      Type.String({
        description: 'The ID of the `NEXUS_OPERATION_SCHEDULED` event this task corresponds to.',
      }),
    ),
    operationId: Type.Optional(
      Type.String({
        description:
          'The operation ID returned by the Nexus handler in the response to the StartOperation request.\n This ID is used when canceling the operation.\n\n Deprecated: Renamed to operation_token.',
      }),
    ),
    requestId: Type.Optional(
      Type.String({ description: 'The request ID allocated at schedule time.' }),
    ),
    operationToken: Type.Optional(
      Type.String({
        description:
          'The operation token returned by the Nexus handler in the response to the StartOperation request.\n This token is used when canceling the operation.',
      }),
    ),
  },
  {
    ref: 'NexusOperationStartedEventAttributes',
    description:
      'Event marking an asynchronous operation was started by the responding Nexus handler.\n If the operation completes synchronously, this event is not generated.\n In rare situations, such as request timeouts, the service may fail to record the actual start time and will fabricate\n this event upon receiving the operation completion via callback.',
  },
)

export type NexusOperationStartedEventAttributes = Static<
  typeof NexusOperationStartedEventAttributesSchema
>

export const NexusOperationCompletedEventAttributesSchema = Type.Object(
  {
    scheduledEventId: Type.Optional(
      Type.String({
        description:
          'The ID of the `NEXUS_OPERATION_SCHEDULED` event. Uniquely identifies this operation.',
      }),
    ),
    result: Type.Optional(PayloadSchema),
    requestId: Type.Optional(
      Type.String({ description: 'The request ID allocated at schedule time.' }),
    ),
  },
  {
    ref: 'NexusOperationCompletedEventAttributes',
    description: 'Nexus operation completed successfully.',
  },
)

export type NexusOperationCompletedEventAttributes = Static<
  typeof NexusOperationCompletedEventAttributesSchema
>

export const NexusOperationFailedEventAttributesSchema = Type.Object(
  {
    scheduledEventId: Type.Optional(
      Type.String({
        description:
          'The ID of the `NEXUS_OPERATION_SCHEDULED` event. Uniquely identifies this operation.',
      }),
    ),
    failure: Type.Optional(FailureSchema),
    requestId: Type.Optional(
      Type.String({ description: 'The request ID allocated at schedule time.' }),
    ),
  },
  { ref: 'NexusOperationFailedEventAttributes', description: 'Nexus operation failed.' },
)

export type NexusOperationFailedEventAttributes = Static<
  typeof NexusOperationFailedEventAttributesSchema
>

export const NexusOperationCanceledEventAttributesSchema = Type.Object(
  {
    scheduledEventId: Type.Optional(
      Type.String({
        description:
          'The ID of the `NEXUS_OPERATION_SCHEDULED` event. Uniquely identifies this operation.',
      }),
    ),
    failure: Type.Optional(FailureSchema),
    requestId: Type.Optional(
      Type.String({ description: 'The request ID allocated at schedule time.' }),
    ),
  },
  {
    ref: 'NexusOperationCanceledEventAttributes',
    description:
      'Nexus operation completed as canceled. May or may not have been due to a cancellation request by the workflow.',
  },
)

export type NexusOperationCanceledEventAttributes = Static<
  typeof NexusOperationCanceledEventAttributesSchema
>

export const NexusOperationTimedOutEventAttributesSchema = Type.Object(
  {
    scheduledEventId: Type.Optional(
      Type.String({
        description:
          'The ID of the `NEXUS_OPERATION_SCHEDULED` event. Uniquely identifies this operation.',
      }),
    ),
    failure: Type.Optional(FailureSchema),
    requestId: Type.Optional(
      Type.String({ description: 'The request ID allocated at schedule time.' }),
    ),
  },
  { ref: 'NexusOperationTimedOutEventAttributes', description: 'Nexus operation timed out.' },
)

export type NexusOperationTimedOutEventAttributes = Static<
  typeof NexusOperationTimedOutEventAttributesSchema
>

export const NexusOperationCancelRequestedEventAttributesSchema = Type.Object(
  {
    scheduledEventId: Type.Optional(
      Type.String({
        description:
          'The id of the `NEXUS_OPERATION_SCHEDULED` event this cancel request corresponds to.',
      }),
    ),
    workflowTaskCompletedEventId: Type.Optional(
      Type.String({
        description:
          'The `WORKFLOW_TASK_COMPLETED` event that the corresponding RequestCancelNexusOperation command was reported\n with.',
      }),
    ),
  },
  { ref: 'NexusOperationCancelRequestedEventAttributes' },
)

export type NexusOperationCancelRequestedEventAttributes = Static<
  typeof NexusOperationCancelRequestedEventAttributesSchema
>

export const WorkflowExecutionOptionsUpdatedEventAttributesSchema = Type.Object(
  {
    versioningOverride: Type.Optional(VersioningOverrideSchema),
    unsetVersioningOverride: Type.Optional(
      Type.Boolean({ description: 'Versioning override removed in this event.' }),
    ),
    attachedRequestId: Type.Optional(
      Type.String({
        description:
          'Request ID attached to the running workflow execution so that subsequent requests with same\n request ID will be deduped.',
      }),
    ),
    attachedCompletionCallbacks: Type.Optional(
      Type.Array(CallbackSchema, {
        description: 'Completion callbacks attached to the running workflow execution.',
      }),
    ),
    identity: Type.Optional(
      Type.String({
        description:
          'Optional. The identity of the client who initiated the request that created this event.',
      }),
    ),
    priority: Type.Optional(PrioritySchema),
    timeSkippingConfig: Type.Optional(TimeSkippingConfigSchema),
  },
  { ref: 'WorkflowExecutionOptionsUpdatedEventAttributes' },
)

export type WorkflowExecutionOptionsUpdatedEventAttributes = Static<
  typeof WorkflowExecutionOptionsUpdatedEventAttributesSchema
>

export const NexusOperationCancelRequestCompletedEventAttributesSchema = Type.Object(
  {
    requestedEventId: Type.Optional(
      Type.String({ description: 'The ID of the `NEXUS_OPERATION_CANCEL_REQUESTED` event.' }),
    ),
    workflowTaskCompletedEventId: Type.Optional(
      Type.String({
        description:
          'The `WORKFLOW_TASK_COMPLETED` event that the corresponding RequestCancelNexusOperation command was reported\n with.',
      }),
    ),
    scheduledEventId: Type.Optional(
      Type.String({
        description:
          'The id of the `NEXUS_OPERATION_SCHEDULED` event this cancel request corresponds to.',
      }),
    ),
  },
  { ref: 'NexusOperationCancelRequestCompletedEventAttributes' },
)

export type NexusOperationCancelRequestCompletedEventAttributes = Static<
  typeof NexusOperationCancelRequestCompletedEventAttributesSchema
>

export const NexusOperationCancelRequestFailedEventAttributesSchema = Type.Object(
  {
    requestedEventId: Type.Optional(
      Type.String({ description: 'The ID of the `NEXUS_OPERATION_CANCEL_REQUESTED` event.' }),
    ),
    workflowTaskCompletedEventId: Type.Optional(
      Type.String({
        description:
          'The `WORKFLOW_TASK_COMPLETED` event that the corresponding RequestCancelNexusOperation command was reported\n with.',
      }),
    ),
    failure: Type.Optional(FailureSchema),
    scheduledEventId: Type.Optional(
      Type.String({
        description:
          'The id of the `NEXUS_OPERATION_SCHEDULED` event this cancel request corresponds to.',
      }),
    ),
  },
  { ref: 'NexusOperationCancelRequestFailedEventAttributes' },
)

export type NexusOperationCancelRequestFailedEventAttributes = Static<
  typeof NexusOperationCancelRequestFailedEventAttributesSchema
>

export const WorkflowExecutionPausedEventAttributesSchema = Type.Object(
  {
    identity: Type.Optional(
      Type.String({ description: 'The identity of the client who paused the workflow execution.' }),
    ),
    reason: Type.Optional(
      Type.String({ description: 'The reason for pausing the workflow execution.' }),
    ),
    requestId: Type.Optional(
      Type.String({
        description: 'The request ID of the request that paused the workflow execution.',
      }),
    ),
  },
  {
    ref: 'WorkflowExecutionPausedEventAttributes',
    description: 'Attributes for an event marking that a workflow execution was paused.',
  },
)

export type WorkflowExecutionPausedEventAttributes = Static<
  typeof WorkflowExecutionPausedEventAttributesSchema
>

export const WorkflowExecutionUnpausedEventAttributesSchema = Type.Object(
  {
    identity: Type.Optional(
      Type.String({
        description: 'The identity of the client who unpaused the workflow execution.',
      }),
    ),
    reason: Type.Optional(
      Type.String({ description: 'The reason for unpausing the workflow execution.' }),
    ),
    requestId: Type.Optional(
      Type.String({
        description: 'The request ID of the request that unpaused the workflow execution.',
      }),
    ),
  },
  {
    ref: 'WorkflowExecutionUnpausedEventAttributes',
    description: 'Attributes for an event marking that a workflow execution was unpaused.',
  },
)

export type WorkflowExecutionUnpausedEventAttributes = Static<
  typeof WorkflowExecutionUnpausedEventAttributesSchema
>

export const WorkflowExecutionTimeSkippingTransitionedEventAttributesSchema = Type.Object(
  {
    targetTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The virtual time after time skipping was applied.',
      }),
    ),
    disabledAfterBound: Type.Optional(
      Type.Boolean({
        description:
          'when true, time skipping was disabled automatically due to a bound being reached.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "after" is used to indicate temporal ordering. --)',
      }),
    ),
    wallClockTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The wall-clock time when the time-skipping state changed event was generated.',
      }),
    ),
  },
  {
    ref: 'WorkflowExecutionTimeSkippingTransitionedEventAttributes',
    description:
      'Attributes for an event indicating that time skipping state changed for a workflow execution,\n either time was advanced or time skipping was disabled automatically due to a bound being reached.\n The worker_may_ignore field in HistoryEvent should always be set true for this event.',
  },
)

export type WorkflowExecutionTimeSkippingTransitionedEventAttributes = Static<
  typeof WorkflowExecutionTimeSkippingTransitionedEventAttributesSchema
>

export const HistoryEventSchema = Type.Object(
  {
    eventId: Type.Optional(
      Type.String({ description: 'Monotonically increasing event number, starts at 1.' }),
    ),
    eventTime: Type.Optional(Type.String({ format: 'date-time' })),
    eventType: Type.Optional(
      Type.Union([
        Type.Literal('EVENT_TYPE_UNSPECIFIED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_STARTED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_COMPLETED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_FAILED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_TIMED_OUT'),
        Type.Literal('EVENT_TYPE_WORKFLOW_TASK_SCHEDULED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_TASK_STARTED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_TASK_COMPLETED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_TASK_TIMED_OUT'),
        Type.Literal('EVENT_TYPE_WORKFLOW_TASK_FAILED'),
        Type.Literal('EVENT_TYPE_ACTIVITY_TASK_SCHEDULED'),
        Type.Literal('EVENT_TYPE_ACTIVITY_TASK_STARTED'),
        Type.Literal('EVENT_TYPE_ACTIVITY_TASK_COMPLETED'),
        Type.Literal('EVENT_TYPE_ACTIVITY_TASK_FAILED'),
        Type.Literal('EVENT_TYPE_ACTIVITY_TASK_TIMED_OUT'),
        Type.Literal('EVENT_TYPE_ACTIVITY_TASK_CANCEL_REQUESTED'),
        Type.Literal('EVENT_TYPE_ACTIVITY_TASK_CANCELED'),
        Type.Literal('EVENT_TYPE_TIMER_STARTED'),
        Type.Literal('EVENT_TYPE_TIMER_FIRED'),
        Type.Literal('EVENT_TYPE_TIMER_CANCELED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_CANCEL_REQUESTED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_CANCELED'),
        Type.Literal('EVENT_TYPE_REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED'),
        Type.Literal('EVENT_TYPE_REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_FAILED'),
        Type.Literal('EVENT_TYPE_EXTERNAL_WORKFLOW_EXECUTION_CANCEL_REQUESTED'),
        Type.Literal('EVENT_TYPE_MARKER_RECORDED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_SIGNALED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_TERMINATED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_CONTINUED_AS_NEW'),
        Type.Literal('EVENT_TYPE_START_CHILD_WORKFLOW_EXECUTION_INITIATED'),
        Type.Literal('EVENT_TYPE_START_CHILD_WORKFLOW_EXECUTION_FAILED'),
        Type.Literal('EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_STARTED'),
        Type.Literal('EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_COMPLETED'),
        Type.Literal('EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_FAILED'),
        Type.Literal('EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_CANCELED'),
        Type.Literal('EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_TIMED_OUT'),
        Type.Literal('EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_TERMINATED'),
        Type.Literal('EVENT_TYPE_SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED'),
        Type.Literal('EVENT_TYPE_SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED'),
        Type.Literal('EVENT_TYPE_EXTERNAL_WORKFLOW_EXECUTION_SIGNALED'),
        Type.Literal('EVENT_TYPE_UPSERT_WORKFLOW_SEARCH_ATTRIBUTES'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_ADMITTED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_ACCEPTED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_REJECTED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_COMPLETED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_PROPERTIES_MODIFIED_EXTERNALLY'),
        Type.Literal('EVENT_TYPE_ACTIVITY_PROPERTIES_MODIFIED_EXTERNALLY'),
        Type.Literal('EVENT_TYPE_WORKFLOW_PROPERTIES_MODIFIED'),
        Type.Literal('EVENT_TYPE_NEXUS_OPERATION_SCHEDULED'),
        Type.Literal('EVENT_TYPE_NEXUS_OPERATION_STARTED'),
        Type.Literal('EVENT_TYPE_NEXUS_OPERATION_COMPLETED'),
        Type.Literal('EVENT_TYPE_NEXUS_OPERATION_FAILED'),
        Type.Literal('EVENT_TYPE_NEXUS_OPERATION_CANCELED'),
        Type.Literal('EVENT_TYPE_NEXUS_OPERATION_TIMED_OUT'),
        Type.Literal('EVENT_TYPE_NEXUS_OPERATION_CANCEL_REQUESTED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_OPTIONS_UPDATED'),
        Type.Literal('EVENT_TYPE_NEXUS_OPERATION_CANCEL_REQUEST_COMPLETED'),
        Type.Literal('EVENT_TYPE_NEXUS_OPERATION_CANCEL_REQUEST_FAILED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_PAUSED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_UNPAUSED'),
        Type.Literal('EVENT_TYPE_WORKFLOW_EXECUTION_TIME_SKIPPING_TRANSITIONED'),
      ]),
    ),
    version: Type.Optional(
      Type.String({
        description:
          'Failover version of the event, used by the server for multi-cluster replication and history\n versioning. SDKs generally ignore this field.',
      }),
    ),
    taskId: Type.Optional(
      Type.String({
        description:
          'Identifier used by the service to order replication and transfer tasks associated with this\n event. SDKs generally ignore this field.',
      }),
    ),
    workerMayIgnore: Type.Optional(
      Type.Boolean({
        description:
          "Set to true when the SDK may ignore the event as it does not impact workflow state or\n information in any way that the SDK need be concerned with. If an SDK encounters an event\n type which it does not understand, it must error unless this is true. If it is true, it's\n acceptable for the event type and/or attributes to be uninterpretable.",
      }),
    ),
    userMetadata: Type.Optional(UserMetadataSchema),
    links: Type.Optional(
      Type.Array(LinkSchema, {
        description:
          "Links to related entities, such as the entity that started this event's workflow.",
      }),
    ),
    principal: Type.Optional(PrincipalSchema),
    workflowExecutionStartedEventAttributes: Type.Optional(
      WorkflowExecutionStartedEventAttributesSchema,
    ),
    workflowExecutionCompletedEventAttributes: Type.Optional(
      WorkflowExecutionCompletedEventAttributesSchema,
    ),
    workflowExecutionFailedEventAttributes: Type.Optional(
      WorkflowExecutionFailedEventAttributesSchema,
    ),
    workflowExecutionTimedOutEventAttributes: Type.Optional(
      WorkflowExecutionTimedOutEventAttributesSchema,
    ),
    workflowTaskScheduledEventAttributes: Type.Optional(WorkflowTaskScheduledEventAttributesSchema),
    workflowTaskStartedEventAttributes: Type.Optional(WorkflowTaskStartedEventAttributesSchema),
    workflowTaskCompletedEventAttributes: Type.Optional(WorkflowTaskCompletedEventAttributesSchema),
    workflowTaskTimedOutEventAttributes: Type.Optional(WorkflowTaskTimedOutEventAttributesSchema),
    workflowTaskFailedEventAttributes: Type.Optional(WorkflowTaskFailedEventAttributesSchema),
    activityTaskScheduledEventAttributes: Type.Optional(ActivityTaskScheduledEventAttributesSchema),
    activityTaskStartedEventAttributes: Type.Optional(ActivityTaskStartedEventAttributesSchema),
    activityTaskCompletedEventAttributes: Type.Optional(ActivityTaskCompletedEventAttributesSchema),
    activityTaskFailedEventAttributes: Type.Optional(ActivityTaskFailedEventAttributesSchema),
    activityTaskTimedOutEventAttributes: Type.Optional(ActivityTaskTimedOutEventAttributesSchema),
    timerStartedEventAttributes: Type.Optional(TimerStartedEventAttributesSchema),
    timerFiredEventAttributes: Type.Optional(TimerFiredEventAttributesSchema),
    activityTaskCancelRequestedEventAttributes: Type.Optional(
      ActivityTaskCancelRequestedEventAttributesSchema,
    ),
    activityTaskCanceledEventAttributes: Type.Optional(ActivityTaskCanceledEventAttributesSchema),
    timerCanceledEventAttributes: Type.Optional(TimerCanceledEventAttributesSchema),
    markerRecordedEventAttributes: Type.Optional(MarkerRecordedEventAttributesSchema),
    workflowExecutionSignaledEventAttributes: Type.Optional(
      WorkflowExecutionSignaledEventAttributesSchema,
    ),
    workflowExecutionTerminatedEventAttributes: Type.Optional(
      WorkflowExecutionTerminatedEventAttributesSchema,
    ),
    workflowExecutionCancelRequestedEventAttributes: Type.Optional(
      WorkflowExecutionCancelRequestedEventAttributesSchema,
    ),
    workflowExecutionCanceledEventAttributes: Type.Optional(
      WorkflowExecutionCanceledEventAttributesSchema,
    ),
    requestCancelExternalWorkflowExecutionInitiatedEventAttributes: Type.Optional(
      RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema,
    ),
    requestCancelExternalWorkflowExecutionFailedEventAttributes: Type.Optional(
      RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema,
    ),
    externalWorkflowExecutionCancelRequestedEventAttributes: Type.Optional(
      ExternalWorkflowExecutionCancelRequestedEventAttributesSchema,
    ),
    workflowExecutionContinuedAsNewEventAttributes: Type.Optional(
      WorkflowExecutionContinuedAsNewEventAttributesSchema,
    ),
    startChildWorkflowExecutionInitiatedEventAttributes: Type.Optional(
      StartChildWorkflowExecutionInitiatedEventAttributesSchema,
    ),
    startChildWorkflowExecutionFailedEventAttributes: Type.Optional(
      StartChildWorkflowExecutionFailedEventAttributesSchema,
    ),
    childWorkflowExecutionStartedEventAttributes: Type.Optional(
      ChildWorkflowExecutionStartedEventAttributesSchema,
    ),
    childWorkflowExecutionCompletedEventAttributes: Type.Optional(
      ChildWorkflowExecutionCompletedEventAttributesSchema,
    ),
    childWorkflowExecutionFailedEventAttributes: Type.Optional(
      ChildWorkflowExecutionFailedEventAttributesSchema,
    ),
    childWorkflowExecutionCanceledEventAttributes: Type.Optional(
      ChildWorkflowExecutionCanceledEventAttributesSchema,
    ),
    childWorkflowExecutionTimedOutEventAttributes: Type.Optional(
      ChildWorkflowExecutionTimedOutEventAttributesSchema,
    ),
    childWorkflowExecutionTerminatedEventAttributes: Type.Optional(
      ChildWorkflowExecutionTerminatedEventAttributesSchema,
    ),
    signalExternalWorkflowExecutionInitiatedEventAttributes: Type.Optional(
      SignalExternalWorkflowExecutionInitiatedEventAttributesSchema,
    ),
    signalExternalWorkflowExecutionFailedEventAttributes: Type.Optional(
      SignalExternalWorkflowExecutionFailedEventAttributesSchema,
    ),
    externalWorkflowExecutionSignaledEventAttributes: Type.Optional(
      ExternalWorkflowExecutionSignaledEventAttributesSchema,
    ),
    upsertWorkflowSearchAttributesEventAttributes: Type.Optional(
      UpsertWorkflowSearchAttributesEventAttributesSchema,
    ),
    workflowExecutionUpdateAcceptedEventAttributes: Type.Optional(
      WorkflowExecutionUpdateAcceptedEventAttributesSchema,
    ),
    workflowExecutionUpdateRejectedEventAttributes: Type.Optional(
      WorkflowExecutionUpdateRejectedEventAttributesSchema,
    ),
    workflowExecutionUpdateCompletedEventAttributes: Type.Optional(
      WorkflowExecutionUpdateCompletedEventAttributesSchema,
    ),
    workflowPropertiesModifiedExternallyEventAttributes: Type.Optional(
      WorkflowPropertiesModifiedExternallyEventAttributesSchema,
    ),
    activityPropertiesModifiedExternallyEventAttributes: Type.Optional(
      ActivityPropertiesModifiedExternallyEventAttributesSchema,
    ),
    workflowPropertiesModifiedEventAttributes: Type.Optional(
      WorkflowPropertiesModifiedEventAttributesSchema,
    ),
    workflowExecutionUpdateAdmittedEventAttributes: Type.Optional(
      WorkflowExecutionUpdateAdmittedEventAttributesSchema,
    ),
    nexusOperationScheduledEventAttributes: Type.Optional(
      NexusOperationScheduledEventAttributesSchema,
    ),
    nexusOperationStartedEventAttributes: Type.Optional(NexusOperationStartedEventAttributesSchema),
    nexusOperationCompletedEventAttributes: Type.Optional(
      NexusOperationCompletedEventAttributesSchema,
    ),
    nexusOperationFailedEventAttributes: Type.Optional(NexusOperationFailedEventAttributesSchema),
    nexusOperationCanceledEventAttributes: Type.Optional(
      NexusOperationCanceledEventAttributesSchema,
    ),
    nexusOperationTimedOutEventAttributes: Type.Optional(
      NexusOperationTimedOutEventAttributesSchema,
    ),
    nexusOperationCancelRequestedEventAttributes: Type.Optional(
      NexusOperationCancelRequestedEventAttributesSchema,
    ),
    workflowExecutionOptionsUpdatedEventAttributes: Type.Optional(
      WorkflowExecutionOptionsUpdatedEventAttributesSchema,
    ),
    nexusOperationCancelRequestCompletedEventAttributes: Type.Optional(
      NexusOperationCancelRequestCompletedEventAttributesSchema,
    ),
    nexusOperationCancelRequestFailedEventAttributes: Type.Optional(
      NexusOperationCancelRequestFailedEventAttributesSchema,
    ),
    workflowExecutionPausedEventAttributes: Type.Optional(
      WorkflowExecutionPausedEventAttributesSchema,
    ),
    workflowExecutionUnpausedEventAttributes: Type.Optional(
      WorkflowExecutionUnpausedEventAttributesSchema,
    ),
    workflowExecutionTimeSkippingTransitionedEventAttributes: Type.Optional(
      WorkflowExecutionTimeSkippingTransitionedEventAttributesSchema,
    ),
  },
  {
    ref: 'HistoryEvent',
    description:
      'History events are the method by which Temporal SDKs advance (or recreate) workflow state.\n See the `EventType` enum for more info about what each event is for.',
  },
)

export type HistoryEvent = Static<typeof HistoryEventSchema>

export const HistorySchema = Type.Object(
  { events: Type.Optional(Type.Array(HistoryEventSchema)) },
  { ref: 'History' },
)

export type History = Static<typeof HistorySchema>

export const GetWorkflowExecutionHistoryResponseSchema = Type.Object(
  {
    history: Type.Optional(HistorySchema),
    rawHistory: Type.Optional(
      Type.Array(DataBlobSchema, {
        description:
          'Raw history is an alternate representation of history that may be returned if configured on\n the frontend. This is not supported by all SDKs. Either this or `history` will be set.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Will be set if there are more history events than were included in this response',
      }),
    ),
    archived: Type.Optional(Type.Boolean()),
  },
  { ref: 'GetWorkflowExecutionHistoryResponse' },
)

export type GetWorkflowExecutionHistoryResponse = Static<
  typeof GetWorkflowExecutionHistoryResponseSchema
>

export const GetWorkflowExecutionHistoryReverseResponseSchema = Type.Object(
  {
    history: Type.Optional(HistorySchema),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Will be set if there are more history events than were included in this response',
      }),
    ),
  },
  { ref: 'GetWorkflowExecutionHistoryReverseResponse' },
)

export type GetWorkflowExecutionHistoryReverseResponse = Static<
  typeof GetWorkflowExecutionHistoryReverseResponseSchema
>

export const GoogleProtobufAnySchema = Type.Object(
  { '@type': Type.Optional(Type.String({ description: 'The type of the serialized message.' })) },
  {
    ref: 'GoogleProtobufAny',
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message.',
  },
)

export type GoogleProtobufAny = Static<typeof GoogleProtobufAnySchema>

export const ListActivityExecutionsResponseSchema = Type.Object(
  {
    executions: Type.Optional(Type.Array(ActivityExecutionListInfoSchema)),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'Token to use to fetch the next page. If empty, there is no next page.',
      }),
    ),
  },
  { ref: 'ListActivityExecutionsResponse' },
)

export type ListActivityExecutionsResponse = Static<typeof ListActivityExecutionsResponseSchema>

export const ListArchivedWorkflowExecutionsResponseSchema = Type.Object(
  {
    executions: Type.Optional(Type.Array(WorkflowExecutionInfoSchema)),
    nextPageToken: Type.Optional(Type.String()),
  },
  { ref: 'ListArchivedWorkflowExecutionsResponse' },
)

export type ListArchivedWorkflowExecutionsResponse = Static<
  typeof ListArchivedWorkflowExecutionsResponseSchema
>

export const ListBatchOperationsResponseSchema = Type.Object(
  {
    operationInfo: Type.Optional(
      Type.Array(BatchOperationInfoSchema, {
        description: 'BatchOperationInfo contains the basic info about batch operation',
      }),
    ),
    nextPageToken: Type.Optional(Type.String()),
  },
  { ref: 'ListBatchOperationsResponse' },
)

export type ListBatchOperationsResponse = Static<typeof ListBatchOperationsResponseSchema>

export const ListDeploymentsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(Type.String()),
    deployments: Type.Optional(Type.Array(DeploymentListInfoSchema)),
  },
  {
    ref: 'ListDeploymentsResponse',
    description: '[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later',
  },
)

export type ListDeploymentsResponse = Static<typeof ListDeploymentsResponseSchema>

export const ListNamespacesResponseSchema = Type.Object(
  {
    namespaces: Type.Optional(Type.Array(DescribeNamespaceResponseSchema)),
    nextPageToken: Type.Optional(Type.String()),
  },
  { ref: 'ListNamespacesResponse' },
)

export type ListNamespacesResponse = Static<typeof ListNamespacesResponseSchema>

export const ListNexusEndpointsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(Type.String({ description: 'Token for getting the next page.' })),
    endpoints: Type.Optional(Type.Array(EndpointSchema)),
  },
  { ref: 'ListNexusEndpointsResponse' },
)

export type ListNexusEndpointsResponse = Static<typeof ListNexusEndpointsResponseSchema>

export const NexusOperationExecutionListInfoSchema = Type.Object(
  {
    operationId: Type.Optional(
      Type.String({
        description:
          'A unique identifier of this operation within its namespace along with run ID (below).',
      }),
    ),
    runId: Type.Optional(
      Type.String({ description: 'The run ID of the standalone Nexus operation.' }),
    ),
    endpoint: Type.Optional(Type.String({ description: 'Endpoint name.' })),
    service: Type.Optional(Type.String({ description: 'Service name.' })),
    operation: Type.Optional(Type.String({ description: 'Operation name.' })),
    scheduleTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Time the operation was originally scheduled via a StartNexusOperation request.',
      }),
    ),
    closeTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'If the operation is in a terminal status, this field represents the time the operation transitioned to that status.',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('NEXUS_OPERATION_EXECUTION_STATUS_UNSPECIFIED'),
          Type.Literal('NEXUS_OPERATION_EXECUTION_STATUS_RUNNING'),
          Type.Literal('NEXUS_OPERATION_EXECUTION_STATUS_COMPLETED'),
          Type.Literal('NEXUS_OPERATION_EXECUTION_STATUS_FAILED'),
          Type.Literal('NEXUS_OPERATION_EXECUTION_STATUS_CANCELED'),
          Type.Literal('NEXUS_OPERATION_EXECUTION_STATUS_TERMINATED'),
          Type.Literal('NEXUS_OPERATION_EXECUTION_STATUS_TIMED_OUT'),
        ],
        {
          description:
            'The status is updated once, when the operation is originally scheduled, and again when the operation reaches a terminal status.',
        },
      ),
    ),
    searchAttributes: Type.Optional(SearchAttributesSchema),
    stateTransitionCount: Type.Optional(
      Type.String({ description: 'Updated on terminal status.' }),
    ),
    executionDuration: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'The difference between close time and scheduled time.\n This field is only populated if the operation is closed.',
      }),
    ),
  },
  {
    ref: 'NexusOperationExecutionListInfo',
    description:
      'Limited Nexus operation information returned in the list response.\n When adding fields here, ensure that it is also present in NexusOperationExecutionInfo (note that it may already be present in\n NexusOperationExecutionInfo but not at the top-level).',
  },
)

export type NexusOperationExecutionListInfo = Static<typeof NexusOperationExecutionListInfoSchema>

export const ListNexusOperationExecutionsResponseSchema = Type.Object(
  {
    operations: Type.Optional(Type.Array(NexusOperationExecutionListInfoSchema)),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'Token to use to fetch the next page. If empty, there is no next page.',
      }),
    ),
  },
  { ref: 'ListNexusOperationExecutionsResponse' },
)

export type ListNexusOperationExecutionsResponse = Static<
  typeof ListNexusOperationExecutionsResponseSchema
>

export const ListScheduleMatchingTimesResponseSchema = Type.Object(
  { startTime: Type.Optional(Type.Array(Type.String({ format: 'date-time' }))) },
  { ref: 'ListScheduleMatchingTimesResponse' },
)

export type ListScheduleMatchingTimesResponse = Static<
  typeof ListScheduleMatchingTimesResponseSchema
>

export const ScheduleListInfoSchema = Type.Object(
  {
    spec: Type.Optional(ScheduleSpecSchema),
    workflowType: Type.Optional(WorkflowTypeSchema),
    notes: Type.Optional(Type.String({ description: 'From state:' })),
    paused: Type.Optional(Type.Boolean()),
    recentActions: Type.Optional(
      Type.Array(ScheduleActionResultSchema, { description: 'From info (maybe fewer entries):' }),
    ),
    futureActionTimes: Type.Optional(Type.Array(Type.String({ format: 'date-time' }))),
  },
  {
    ref: 'ScheduleListInfo',
    description:
      "ScheduleListInfo is an abbreviated set of values from Schedule and ScheduleInfo\n that's returned in ListSchedules.",
  },
)

export type ScheduleListInfo = Static<typeof ScheduleListInfoSchema>

export const ScheduleListEntrySchema = Type.Object(
  {
    scheduleId: Type.Optional(Type.String()),
    memo: Type.Optional(MemoSchema),
    searchAttributes: Type.Optional(SearchAttributesSchema),
    info: Type.Optional(ScheduleListInfoSchema),
  },
  { ref: 'ScheduleListEntry', description: 'ScheduleListEntry is returned by ListSchedules.' },
)

export type ScheduleListEntry = Static<typeof ScheduleListEntrySchema>

export const ListSchedulesResponseSchema = Type.Object(
  {
    schedules: Type.Optional(Type.Array(ScheduleListEntrySchema)),
    nextPageToken: Type.Optional(Type.String()),
  },
  { ref: 'ListSchedulesResponse' },
)

export type ListSchedulesResponse = Static<typeof ListSchedulesResponseSchema>

export const ListSearchAttributesResponseSchema = Type.Object(
  {
    customAttributes: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Union([
          Type.Literal('INDEXED_VALUE_TYPE_UNSPECIFIED'),
          Type.Literal('INDEXED_VALUE_TYPE_TEXT'),
          Type.Literal('INDEXED_VALUE_TYPE_KEYWORD'),
          Type.Literal('INDEXED_VALUE_TYPE_INT'),
          Type.Literal('INDEXED_VALUE_TYPE_DOUBLE'),
          Type.Literal('INDEXED_VALUE_TYPE_BOOL'),
          Type.Literal('INDEXED_VALUE_TYPE_DATETIME'),
          Type.Literal('INDEXED_VALUE_TYPE_KEYWORD_LIST'),
        ]),
        {
          description:
            'Mapping between custom (user-registered) search attribute name to its IndexedValueType.',
        },
      ),
    ),
    systemAttributes: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Union([
          Type.Literal('INDEXED_VALUE_TYPE_UNSPECIFIED'),
          Type.Literal('INDEXED_VALUE_TYPE_TEXT'),
          Type.Literal('INDEXED_VALUE_TYPE_KEYWORD'),
          Type.Literal('INDEXED_VALUE_TYPE_INT'),
          Type.Literal('INDEXED_VALUE_TYPE_DOUBLE'),
          Type.Literal('INDEXED_VALUE_TYPE_BOOL'),
          Type.Literal('INDEXED_VALUE_TYPE_DATETIME'),
          Type.Literal('INDEXED_VALUE_TYPE_KEYWORD_LIST'),
        ]),
        {
          description:
            'Mapping between system (predefined) search attribute name to its IndexedValueType.',
        },
      ),
    ),
    storageSchema: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Mapping from the attribute name to the visibility storage native type.',
      }),
    ),
  },
  { ref: 'ListSearchAttributesResponse' },
)

export type ListSearchAttributesResponse = Static<typeof ListSearchAttributesResponseSchema>

export const ListWorkerDeploymentsResponseWorkerDeploymentSummarySchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    createTime: Type.Optional(Type.String({ format: 'date-time' })),
    routingConfig: Type.Optional(RoutingConfigSchema),
    latestVersionSummary: Type.Optional(WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema),
    currentVersionSummary: Type.Optional(WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema),
    rampingVersionSummary: Type.Optional(WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema),
  },
  {
    ref: 'ListWorkerDeploymentsResponse_WorkerDeploymentSummary',
    description: 'A subset of WorkerDeploymentInfo',
  },
)

export type ListWorkerDeploymentsResponseWorkerDeploymentSummary = Static<
  typeof ListWorkerDeploymentsResponseWorkerDeploymentSummarySchema
>

export const ListWorkerDeploymentsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(Type.String()),
    workerDeployments: Type.Optional(
      Type.Array(ListWorkerDeploymentsResponseWorkerDeploymentSummarySchema, {
        description: 'The list of worker deployments.',
      }),
    ),
  },
  { ref: 'ListWorkerDeploymentsResponse' },
)

export type ListWorkerDeploymentsResponse = Static<typeof ListWorkerDeploymentsResponseSchema>

export const WorkerListInfoSchema = Type.Object(
  {
    workerInstanceKey: Type.Optional(
      Type.String({
        description:
          'Worker identifier, should be unique for the namespace.\n It is distinct from worker identity, which is not necessarily namespace-unique.',
      }),
    ),
    workerIdentity: Type.Optional(
      Type.String({
        description:
          'Worker identity, set by the client, may not be unique.\n Usually host_name+(user group name)+process_id, but can be overwritten by the user.',
      }),
    ),
    taskQueue: Type.Optional(
      Type.String({ description: 'Task queue this worker is polling for tasks.' }),
    ),
    deploymentVersion: Type.Optional(WorkerDeploymentVersionSchema),
    sdkName: Type.Optional(Type.String()),
    sdkVersion: Type.Optional(Type.String()),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('WORKER_STATUS_UNSPECIFIED'),
          Type.Literal('WORKER_STATUS_RUNNING'),
          Type.Literal('WORKER_STATUS_SHUTTING_DOWN'),
          Type.Literal('WORKER_STATUS_SHUTDOWN'),
        ],
        { description: 'Worker status. Defined by SDK.' },
      ),
    ),
    startTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Worker start time.\n It can be used to determine worker uptime. (current time - start time)',
      }),
    ),
    hostName: Type.Optional(Type.String({ description: 'Worker host identifier.' })),
    workerGroupingKey: Type.Optional(
      Type.String({
        description:
          'Worker grouping identifier. A key to group workers that share the same client+namespace+process.\n This will be used to build the worker command nexus task queue name:\n "temporal-sys/worker-commands/{worker_grouping_key}"',
      }),
    ),
    processId: Type.Optional(
      Type.String({
        description:
          'Worker process identifier. This id only needs to be unique\n within one host (so using e.g. a unix pid would be appropriate).',
      }),
    ),
    plugins: Type.Optional(
      Type.Array(PluginInfoSchema, { description: 'Plugins currently in use by this SDK.' }),
    ),
    drivers: Type.Optional(
      Type.Array(StorageDriverInfoSchema, { description: 'Storage drivers in use by this SDK.' }),
    ),
  },
  {
    ref: 'WorkerListInfo',
    description:
      'Limited worker information returned in the list response.\n When adding fields here, ensure that it is also added to WorkerInfo (as it carries the full worker information).',
  },
)

export type WorkerListInfo = Static<typeof WorkerListInfoSchema>

export const ListWorkersResponseSchema = Type.Object(
  {
    workersInfo: Type.Optional(
      Type.Array(WorkerInfoSchema, {
        description:
          'Deprecated: Use workers instead. This field returns full WorkerInfo which\n includes expensive runtime metrics. We will stop populating this field in the future.',
      }),
    ),
    workers: Type.Optional(
      Type.Array(WorkerListInfoSchema, { description: 'Limited worker information.' }),
    ),
    nextPageToken: Type.Optional(Type.String({ description: 'Next page token' })),
  },
  { ref: 'ListWorkersResponse' },
)

export type ListWorkersResponse = Static<typeof ListWorkersResponseSchema>

export const ListWorkflowExecutionsResponseSchema = Type.Object(
  {
    executions: Type.Optional(Type.Array(WorkflowExecutionInfoSchema)),
    nextPageToken: Type.Optional(Type.String()),
  },
  { ref: 'ListWorkflowExecutionsResponse' },
)

export type ListWorkflowExecutionsResponse = Static<typeof ListWorkflowExecutionsResponseSchema>

export const ListWorkflowRulesResponseSchema = Type.Object(
  {
    rules: Type.Optional(Type.Array(WorkflowRuleSchema)),
    nextPageToken: Type.Optional(Type.String()),
  },
  { ref: 'ListWorkflowRulesResponse' },
)

export type ListWorkflowRulesResponse = Static<typeof ListWorkflowRulesResponseSchema>

export const MessageSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'An ID for this specific message.' })),
    protocolInstanceId: Type.Optional(
      Type.String({
        description:
          'Identifies the specific instance of a protocol to which this message\n belongs.',
      }),
    ),
    eventId: Type.Optional(Type.String()),
    commandIndex: Type.Optional(Type.String()),
    body: Type.Optional(GoogleProtobufAnySchema),
  },
  {
    ref: 'Message',
    description:
      '(-- api-linter: core::0146::any=disabled\n     aip.dev/not-precedent: We want runtime extensibility for the body field --)',
  },
)

export type Message = Static<typeof MessageSchema>

export const OnConflictOptionsSchema = Type.Object(
  {
    attachRequestId: Type.Optional(
      Type.Boolean({ description: 'Attaches the request ID to the running execution.' }),
    ),
    attachCompletionCallbacks: Type.Optional(
      Type.Boolean({ description: 'Attaches the completion callbacks to the running execution.' }),
    ),
    attachLinks: Type.Optional(
      Type.Boolean({ description: 'Attaches the links to the running execution.' }),
    ),
  },
  {
    ref: 'OnConflictOptions',
    description:
      'When starting an execution with a conflict policy that uses an existing execution and there is already an existing\n running execution, OnConflictOptions defines actions to be taken on the existing running execution.',
  },
)

export type OnConflictOptions = Static<typeof OnConflictOptionsSchema>

export const PatchScheduleRequestSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.String({ description: 'The namespace of the schedule to patch.' }),
    ),
    scheduleId: Type.Optional(Type.String({ description: 'The id of the schedule to patch.' })),
    patch: Type.Optional(SchedulePatchSchema),
    identity: Type.Optional(
      Type.String({ description: 'The identity of the client who initiated this request.' }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'A unique identifier for this update request for idempotence. Typically UUIDv4.',
      }),
    ),
  },
  { ref: 'PatchScheduleRequest' },
)

export type PatchScheduleRequest = Static<typeof PatchScheduleRequestSchema>

export const PatchScheduleResponseSchema = Type.Object({}, { ref: 'PatchScheduleResponse' })

export type PatchScheduleResponse = Static<typeof PatchScheduleResponseSchema>

export const PauseActivityExecutionRequestSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.String({ description: 'Namespace of the workflow which scheduled this activity.' }),
    ),
    workflowId: Type.Optional(
      Type.String({
        description:
          'If provided, pause a workflow activity (or activities) for the given workflow ID.\n If empty, targets a standalone activity.',
      }),
    ),
    activityId: Type.Optional(Type.String({ description: 'The ID of the activity to target.' })),
    runId: Type.Optional(
      Type.String({ description: 'Run ID of the workflow or standalone activity.' }),
    ),
    identity: Type.Optional(
      Type.String({ description: 'The identity of the client who initiated this request.' }),
    ),
    reason: Type.Optional(Type.String({ description: 'Reason to pause the activity.' })),
    resourceId: Type.Optional(
      Type.String({
        description:
          'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
      }),
    ),
    requestId: Type.Optional(Type.String({ description: 'Used to de-dupe pause requests.' })),
  },
  { ref: 'PauseActivityExecutionRequest' },
)

export type PauseActivityExecutionRequest = Static<typeof PauseActivityExecutionRequestSchema>

export const PauseActivityExecutionResponseSchema = Type.Object(
  {},
  { ref: 'PauseActivityExecutionResponse' },
)

export type PauseActivityExecutionResponse = Static<typeof PauseActivityExecutionResponseSchema>

export const PauseActivityRequestSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.String({ description: 'Namespace of the workflow which scheduled this activity.' }),
    ),
    execution: Type.Optional(WorkflowExecutionSchema),
    identity: Type.Optional(
      Type.String({ description: 'The identity of the client who initiated this request.' }),
    ),
    id: Type.Optional(
      Type.String({ description: 'Only the activity with this ID will be paused.' }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Pause all running activities of this type.\n Note: Experimental - the behavior of pause by activity type might change in a future release.',
      }),
    ),
    reason: Type.Optional(Type.String({ description: 'Reason to pause the activity.' })),
    requestId: Type.Optional(Type.String({ description: 'Used to de-dupe pause requests.' })),
  },
  { ref: 'PauseActivityRequest', description: 'Deprecated. Use `PauseActivityExecutionRequest`.' },
)

export type PauseActivityRequest = Static<typeof PauseActivityRequestSchema>

export const PauseActivityResponseSchema = Type.Object(
  {},
  {
    ref: 'PauseActivityResponse',
    description: 'Deprecated. Use `PauseActivityExecutionResponse`.',
  },
)

export type PauseActivityResponse = Static<typeof PauseActivityResponseSchema>

export const PauseWorkflowExecutionRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String({ description: 'Namespace of the workflow to pause.' })),
    workflowId: Type.Optional(
      Type.String({ description: 'ID of the workflow execution to be paused. Required.' }),
    ),
    runId: Type.Optional(
      Type.String({
        description:
          'Run ID of the workflow execution to be paused. Optional. If not provided, the current run of the workflow will be paused.',
      }),
    ),
    identity: Type.Optional(
      Type.String({ description: 'The identity of the client who initiated this request.' }),
    ),
    reason: Type.Optional(Type.String({ description: 'Reason to pause the workflow execution.' })),
    requestId: Type.Optional(
      Type.String({
        description:
          'A unique identifier for this pause request for idempotence. Typically UUIDv4.',
      }),
    ),
  },
  { ref: 'PauseWorkflowExecutionRequest', description: 'Request to pause a workflow execution.' },
)

export type PauseWorkflowExecutionRequest = Static<typeof PauseWorkflowExecutionRequestSchema>

export const PauseWorkflowExecutionResponseSchema = Type.Object(
  {},
  {
    ref: 'PauseWorkflowExecutionResponse',
    description: 'Response to a successful PauseWorkflowExecution request.',
  },
)

export type PauseWorkflowExecutionResponse = Static<typeof PauseWorkflowExecutionResponseSchema>

export const PayloadExternalPayloadDetailsSchema = Type.Object(
  {
    sizeBytes: Type.Optional(
      Type.String({ description: 'Size in bytes of the externally stored payload' }),
    ),
  },
  {
    ref: 'Payload_ExternalPayloadDetails',
    description: 'Describes an externally stored object referenced by this payload.',
  },
)

export type PayloadExternalPayloadDetails = Static<typeof PayloadExternalPayloadDetailsSchema>

export const PollActivityExecutionResponseSchema = Type.Object(
  {
    runId: Type.Optional(
      Type.String({
        description:
          'The run ID of the activity, useful when run_id was not specified in the request.',
      }),
    ),
    outcome: Type.Optional(ActivityExecutionOutcomeSchema),
  },
  { ref: 'PollActivityExecutionResponse' },
)

export type PollActivityExecutionResponse = Static<typeof PollActivityExecutionResponseSchema>

export const PollNexusOperationExecutionResponseSchema = Type.Object(
  {
    runId: Type.Optional(
      Type.String({
        description:
          'The run ID of the operation, useful when run_id was not specified in the request.',
      }),
    ),
    waitStage: Type.Optional(
      Type.Union(
        [
          Type.Literal('NEXUS_OPERATION_WAIT_STAGE_UNSPECIFIED'),
          Type.Literal('NEXUS_OPERATION_WAIT_STAGE_STARTED'),
          Type.Literal('NEXUS_OPERATION_WAIT_STAGE_CLOSED'),
        ],
        {
          description:
            'The current stage of the operation. May be more advanced than the stage requested in the poll.',
        },
      ),
    ),
    operationToken: Type.Optional(
      Type.String({
        description:
          'Operation token. Only populated for asynchronous operations after a successful StartOperation call.',
      }),
    ),
    result: Type.Optional(PayloadSchema),
    failure: Type.Optional(FailureSchema),
  },
  { ref: 'PollNexusOperationExecutionResponse' },
)

export type PollNexusOperationExecutionResponse = Static<
  typeof PollNexusOperationExecutionResponseSchema
>

export const WorkflowQuerySchema = Type.Object(
  {
    queryType: Type.Optional(
      Type.String({
        description:
          'The workflow-author-defined identifier of the query. Typically a function name.',
      }),
    ),
    queryArgs: Type.Optional(PayloadsSchema),
    header: Type.Optional(HeaderSchema),
  },
  { ref: 'WorkflowQuery', description: 'See https://docs.temporal.io/docs/concepts/queries/' },
)

export type WorkflowQuery = Static<typeof WorkflowQuerySchema>

export const PollerScalingDecisionSchema = Type.Object(
  {
    pollRequestDeltaSuggestion: Type.Optional(
      Type.Integer({
        description:
          'How many poll requests to suggest should be added or removed, if any. As of now, server only\n scales up or down by 1. However, SDKs should allow for other values (while staying within\n defined min/max).\n\n The SDK is free to ignore this suggestion, EX: making more polls would not make sense because\n all slots are already occupied.',
      }),
    ),
  },
  {
    ref: 'PollerScalingDecision',
    description:
      'Attached to task responses to give hints to the SDK about how it may adjust its number of\n pollers.',
  },
)

export type PollerScalingDecision = Static<typeof PollerScalingDecisionSchema>

export const PollerGroupInfoSchema = Type.Object(
  { id: Type.Optional(Type.String()), weight: Type.Optional(Type.Number()) },
  { ref: 'PollerGroupInfo' },
)

export type PollerGroupInfo = Static<typeof PollerGroupInfoSchema>

export const PollWorkflowTaskQueueResponseSchema = Type.Object(
  {
    taskToken: Type.Optional(Type.String({ description: 'A unique identifier for this task' })),
    workflowExecution: Type.Optional(WorkflowExecutionSchema),
    workflowType: Type.Optional(WorkflowTypeSchema),
    previousStartedEventId: Type.Optional(
      Type.String({
        description:
          'The last workflow task started event which was processed by some worker for this execution.\n Will be zero if no task has ever started.',
      }),
    ),
    startedEventId: Type.Optional(
      Type.String({
        description:
          'The id of the most recent workflow task started event, which will have been generated as a\n result of this poll request being served. Will be zero if the task\n does not contain any events which would advance history (no new WFT started).\n Currently this can happen for queries.',
      }),
    ),
    attempt: Type.Optional(
      Type.Integer({
        description: 'Starting at 1, the number of attempts to complete this task by any worker.',
      }),
    ),
    backlogCountHint: Type.Optional(
      Type.String({
        description:
          'A hint that there are more tasks already present in this task queue\n partition. Can be used to prioritize draining a sticky queue.\n\n Specifically, the returned number is the number of tasks remaining in\n the in-memory buffer for this partition, which is currently capped at\n 1000. Because sticky queues only have one partition, this number is\n more useful when draining them. Normal queues, typically having more than one\n partition, will return a number representing only some portion of the\n overall backlog. Subsequent RPCs may not hit the same partition as\n this call.',
      }),
    ),
    history: Type.Optional(HistorySchema),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Will be set if there are more history events than were included in this response. Such events\n should be fetched via `GetWorkflowExecutionHistory`.',
      }),
    ),
    query: Type.Optional(WorkflowQuerySchema),
    workflowExecutionTaskQueue: Type.Optional(TaskQueueSchema),
    scheduledTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When this task was scheduled by the server',
      }),
    ),
    startedTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the current workflow task started event was generated, meaning the current attempt.',
      }),
    ),
    queries: Type.Optional(
      Type.Record(Type.String(), WorkflowQuerySchema, {
        description:
          'Queries that should be executed after applying the history in this task. Responses should be\n attached to `RespondWorkflowTaskCompletedRequest::query_results`',
      }),
    ),
    messages: Type.Optional(
      Type.Array(MessageSchema, {
        description: 'Protocol messages piggybacking on a WFT as a transport',
      }),
    ),
    pollerScalingDecision: Type.Optional(PollerScalingDecisionSchema),
    pollerGroupId: Type.Optional(
      Type.String({
        description:
          'This poller group ID identifies the owner of the workflow task awaiting for query response.\n Corresponding RespondQueryTaskCompleted should pass this value for proper routing.',
      }),
    ),
    pollerGroupInfos: Type.Optional(
      Type.Array(PollerGroupInfoSchema, {
        description:
          'The weighted list of poller groups IDs that client should use for future polls to this task\n queue. Client is expected to:\n   1. Maintain minimum number of pollers no less than the number of groups.\n   2. Try to assign the next poll to a group without any pending polls,\n   3. If every group has some pending polls, assign the next poll to a group randomly\n     according to the weights.',
      }),
    ),
  },
  { ref: 'PollWorkflowTaskQueueResponse' },
)

export type PollWorkflowTaskQueueResponse = Static<typeof PollWorkflowTaskQueueResponseSchema>

export const QueryRejectedSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union([
        Type.Literal('WORKFLOW_EXECUTION_STATUS_UNSPECIFIED'),
        Type.Literal('WORKFLOW_EXECUTION_STATUS_RUNNING'),
        Type.Literal('WORKFLOW_EXECUTION_STATUS_COMPLETED'),
        Type.Literal('WORKFLOW_EXECUTION_STATUS_FAILED'),
        Type.Literal('WORKFLOW_EXECUTION_STATUS_CANCELED'),
        Type.Literal('WORKFLOW_EXECUTION_STATUS_TERMINATED'),
        Type.Literal('WORKFLOW_EXECUTION_STATUS_CONTINUED_AS_NEW'),
        Type.Literal('WORKFLOW_EXECUTION_STATUS_TIMED_OUT'),
        Type.Literal('WORKFLOW_EXECUTION_STATUS_PAUSED'),
      ]),
    ),
  },
  { ref: 'QueryRejected' },
)

export type QueryRejected = Static<typeof QueryRejectedSchema>

export const QueryWorkflowRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    execution: Type.Optional(WorkflowExecutionSchema),
    query: Type.Optional(WorkflowQuerySchema),
    queryRejectCondition: Type.Optional(
      Type.Union(
        [
          Type.Literal('QUERY_REJECT_CONDITION_UNSPECIFIED'),
          Type.Literal('QUERY_REJECT_CONDITION_NONE'),
          Type.Literal('QUERY_REJECT_CONDITION_NOT_OPEN'),
          Type.Literal('QUERY_REJECT_CONDITION_NOT_COMPLETED_CLEANLY'),
        ],
        {
          description:
            'QueryRejectCondition can used to reject the query if workflow state does not satisfy condition.\n Default: QUERY_REJECT_CONDITION_NONE.',
        },
      ),
    ),
  },
  { ref: 'QueryWorkflowRequest' },
)

export type QueryWorkflowRequest = Static<typeof QueryWorkflowRequestSchema>

export const QueryWorkflowResponseSchema = Type.Object(
  { queryResult: Type.Optional(PayloadsSchema), queryRejected: Type.Optional(QueryRejectedSchema) },
  { ref: 'QueryWorkflowResponse' },
)

export type QueryWorkflowResponse = Static<typeof QueryWorkflowResponseSchema>

export const RecordActivityTaskHeartbeatByIdRequestSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.String({ description: 'Namespace of the workflow which scheduled this activity' }),
    ),
    workflowId: Type.Optional(
      Type.String({
        description:
          'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
      }),
    ),
    runId: Type.Optional(
      Type.String({
        description:
          'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
      }),
    ),
    activityId: Type.Optional(
      Type.String({ description: "Id of the activity we're heartbeating" }),
    ),
    details: Type.Optional(PayloadsSchema),
    identity: Type.Optional(Type.String({ description: 'The identity of the worker/client' })),
    resourceId: Type.Optional(
      Type.String({
        description:
          'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
      }),
    ),
  },
  { ref: 'RecordActivityTaskHeartbeatByIdRequest' },
)

export type RecordActivityTaskHeartbeatByIdRequest = Static<
  typeof RecordActivityTaskHeartbeatByIdRequestSchema
>

export const RecordActivityTaskHeartbeatByIdResponseSchema = Type.Object(
  {
    cancelRequested: Type.Optional(
      Type.Boolean({
        description:
          'Will be set to true if the activity has been asked to cancel itself. The SDK should then\n notify the activity of cancellation if it is still running.',
      }),
    ),
    activityPaused: Type.Optional(
      Type.Boolean({ description: 'Will be set to true if the activity is paused.' }),
    ),
    activityReset: Type.Optional(
      Type.Boolean({
        description:
          'Will be set to true if the activity was reset.\n Applies only to the current run.',
      }),
    ),
  },
  { ref: 'RecordActivityTaskHeartbeatByIdResponse' },
)

export type RecordActivityTaskHeartbeatByIdResponse = Static<
  typeof RecordActivityTaskHeartbeatByIdResponseSchema
>

export const RecordActivityTaskHeartbeatRequestSchema = Type.Object(
  {
    taskToken: Type.Optional(
      Type.String({ description: 'The task token as received in `PollActivityTaskQueueResponse`' }),
    ),
    details: Type.Optional(PayloadsSchema),
    identity: Type.Optional(Type.String({ description: 'The identity of the worker/client' })),
    namespace: Type.Optional(Type.String()),
    resourceId: Type.Optional(
      Type.String({
        description:
          'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
      }),
    ),
  },
  { ref: 'RecordActivityTaskHeartbeatRequest' },
)

export type RecordActivityTaskHeartbeatRequest = Static<
  typeof RecordActivityTaskHeartbeatRequestSchema
>

export const RecordActivityTaskHeartbeatResponseSchema = Type.Object(
  {
    cancelRequested: Type.Optional(
      Type.Boolean({
        description:
          'Will be set to true if the activity has been asked to cancel itself. The SDK should then\n notify the activity of cancellation if it is still running.',
      }),
    ),
    activityPaused: Type.Optional(
      Type.Boolean({ description: 'Will be set to true if the activity is paused.' }),
    ),
    activityReset: Type.Optional(
      Type.Boolean({
        description:
          'Will be set to true if the activity was reset.\n Applies only to the current run.',
      }),
    ),
  },
  { ref: 'RecordActivityTaskHeartbeatResponse' },
)

export type RecordActivityTaskHeartbeatResponse = Static<
  typeof RecordActivityTaskHeartbeatResponseSchema
>

export const RecordWorkerHeartbeatRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String({ description: 'Namespace this worker belongs to.' })),
    identity: Type.Optional(
      Type.String({ description: 'The identity of the client who initiated this request.' }),
    ),
    workerHeartbeat: Type.Optional(Type.Array(WorkerHeartbeatSchema)),
    resourceId: Type.Optional(
      Type.String({ description: 'Resource ID for routing. Contains the worker grouping key.' }),
    ),
  },
  { ref: 'RecordWorkerHeartbeatRequest' },
)

export type RecordWorkerHeartbeatRequest = Static<typeof RecordWorkerHeartbeatRequestSchema>

export const RecordWorkerHeartbeatResponseSchema = Type.Object(
  {},
  { ref: 'RecordWorkerHeartbeatResponse' },
)

export type RecordWorkerHeartbeatResponse = Static<typeof RecordWorkerHeartbeatResponseSchema>

export const RegisterNamespaceRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    ownerEmail: Type.Optional(Type.String()),
    workflowExecutionRetentionPeriod: Type.Optional(
      Type.String({ pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$' }),
    ),
    clusters: Type.Optional(Type.Array(ClusterReplicationConfigSchema)),
    activeClusterName: Type.Optional(Type.String()),
    data: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'A key-value map for any customized purpose.',
      }),
    ),
    securityToken: Type.Optional(Type.String()),
    isGlobalNamespace: Type.Optional(Type.Boolean()),
    historyArchivalState: Type.Optional(
      Type.Union(
        [
          Type.Literal('ARCHIVAL_STATE_UNSPECIFIED'),
          Type.Literal('ARCHIVAL_STATE_DISABLED'),
          Type.Literal('ARCHIVAL_STATE_ENABLED'),
        ],
        {
          description:
            'If unspecified (ARCHIVAL_STATE_UNSPECIFIED) then default server configuration is used.',
        },
      ),
    ),
    historyArchivalUri: Type.Optional(Type.String()),
    visibilityArchivalState: Type.Optional(
      Type.Union(
        [
          Type.Literal('ARCHIVAL_STATE_UNSPECIFIED'),
          Type.Literal('ARCHIVAL_STATE_DISABLED'),
          Type.Literal('ARCHIVAL_STATE_ENABLED'),
        ],
        {
          description:
            'If unspecified (ARCHIVAL_STATE_UNSPECIFIED) then default server configuration is used.',
        },
      ),
    ),
    visibilityArchivalUri: Type.Optional(Type.String()),
  },
  { ref: 'RegisterNamespaceRequest' },
)

export type RegisterNamespaceRequest = Static<typeof RegisterNamespaceRequestSchema>

export const RegisterNamespaceResponseSchema = Type.Object({}, { ref: 'RegisterNamespaceResponse' })

export type RegisterNamespaceResponse = Static<typeof RegisterNamespaceResponseSchema>

export const RequestCancelActivityExecutionRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    activityId: Type.Optional(Type.String()),
    runId: Type.Optional(
      Type.String({ description: 'Activity run ID, targets the latest run if run_id is empty.' }),
    ),
    identity: Type.Optional(Type.String({ description: 'The identity of the worker/client.' })),
    requestId: Type.Optional(
      Type.String({ description: 'Used to de-dupe cancellation requests.' }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'Reason for requesting the cancellation, recorded and available via the PollActivityExecution API.\n Not propagated to a worker if an activity attempt is currently running.',
      }),
    ),
  },
  { ref: 'RequestCancelActivityExecutionRequest' },
)

export type RequestCancelActivityExecutionRequest = Static<
  typeof RequestCancelActivityExecutionRequestSchema
>

export const RequestCancelActivityExecutionResponseSchema = Type.Object(
  {},
  { ref: 'RequestCancelActivityExecutionResponse' },
)

export type RequestCancelActivityExecutionResponse = Static<
  typeof RequestCancelActivityExecutionResponseSchema
>

export const RequestCancelNexusOperationExecutionRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    operationId: Type.Optional(Type.String()),
    runId: Type.Optional(
      Type.String({ description: 'Operation run ID, targets the latest run if empty.' }),
    ),
    identity: Type.Optional(
      Type.String({ description: 'The identity of the client who initiated this request.' }),
    ),
    requestId: Type.Optional(
      Type.String({ description: 'Used to de-dupe cancellation requests.' }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'Reason for requesting the cancellation, recorded and available via the DescribeNexusOperationExecution API.',
      }),
    ),
  },
  { ref: 'RequestCancelNexusOperationExecutionRequest' },
)

export type RequestCancelNexusOperationExecutionRequest = Static<
  typeof RequestCancelNexusOperationExecutionRequestSchema
>

export const RequestCancelNexusOperationExecutionResponseSchema = Type.Object(
  {},
  { ref: 'RequestCancelNexusOperationExecutionResponse' },
)

export type RequestCancelNexusOperationExecutionResponse = Static<
  typeof RequestCancelNexusOperationExecutionResponseSchema
>

export const RequestCancelWorkflowExecutionRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    workflowExecution: Type.Optional(WorkflowExecutionSchema),
    identity: Type.Optional(Type.String({ description: 'The identity of the worker/client' })),
    requestId: Type.Optional(Type.String({ description: 'Used to de-dupe cancellation requests' })),
    firstExecutionRunId: Type.Optional(
      Type.String({
        description:
          'If set, this call will error if the most recent (if no run id is set on\n `workflow_execution`), or specified (if it is) workflow execution is not part of the same\n execution chain as this id.',
      }),
    ),
    reason: Type.Optional(Type.String({ description: 'Reason for requesting the cancellation' })),
    links: Type.Optional(
      Type.Array(LinkSchema, {
        description: 'Links to be associated with the WorkflowExecutionCanceled event.',
      }),
    ),
  },
  { ref: 'RequestCancelWorkflowExecutionRequest' },
)

export type RequestCancelWorkflowExecutionRequest = Static<
  typeof RequestCancelWorkflowExecutionRequestSchema
>

export const RequestCancelWorkflowExecutionResponseSchema = Type.Object(
  {},
  { ref: 'RequestCancelWorkflowExecutionResponse' },
)

export type RequestCancelWorkflowExecutionResponse = Static<
  typeof RequestCancelWorkflowExecutionResponseSchema
>

export const ResetActivityExecutionRequestSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.String({ description: 'Namespace of the workflow which scheduled this activity.' }),
    ),
    workflowId: Type.Optional(
      Type.String({
        description:
          'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
      }),
    ),
    activityId: Type.Optional(Type.String({ description: 'The ID of the activity to target.' })),
    runId: Type.Optional(
      Type.String({ description: 'Run ID of the workflow or standalone activity.' }),
    ),
    identity: Type.Optional(
      Type.String({ description: 'The identity of the client who initiated this request.' }),
    ),
    resetHeartbeat: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that activity should reset heartbeat details.\n This flag will be applied only to the new instance of the activity.',
      }),
    ),
    keepPaused: Type.Optional(
      Type.Boolean({ description: 'If activity is paused, it will remain paused after reset' }),
    ),
    jitter: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'If set, and activity is in backoff, the activity will start at a random time within the specified jitter duration.\n (unless it is paused and keep_paused is set)',
      }),
    ),
    restoreOriginalOptions: Type.Optional(
      Type.Boolean({
        description:
          'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first schedule event.',
      }),
    ),
    resourceId: Type.Optional(
      Type.String({
        description:
          'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
      }),
    ),
  },
  { ref: 'ResetActivityExecutionRequest' },
)

export type ResetActivityExecutionRequest = Static<typeof ResetActivityExecutionRequestSchema>

export const ResetActivityExecutionResponseSchema = Type.Object(
  {},
  { ref: 'ResetActivityExecutionResponse' },
)

export type ResetActivityExecutionResponse = Static<typeof ResetActivityExecutionResponseSchema>

export const ResetActivityRequestSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.String({ description: 'Namespace of the workflow which scheduled this activity.' }),
    ),
    execution: Type.Optional(WorkflowExecutionSchema),
    identity: Type.Optional(
      Type.String({ description: 'The identity of the client who initiated this request.' }),
    ),
    id: Type.Optional(Type.String({ description: 'Only activity with this ID will be reset.' })),
    type: Type.Optional(
      Type.String({ description: 'Reset all running activities with of this type.' }),
    ),
    matchAll: Type.Optional(Type.Boolean({ description: 'Reset all running activities.' })),
    resetHeartbeat: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that activity should reset heartbeat details.\n This flag will be applied only to the new instance of the activity.',
      }),
    ),
    keepPaused: Type.Optional(
      Type.Boolean({ description: 'If activity is paused, it will remain paused after reset' }),
    ),
    jitter: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'If set, and activity is in backoff, the activity will start at a random time within the specified jitter duration.\n (unless it is paused and keep_paused is set)',
      }),
    ),
    restoreOriginalOptions: Type.Optional(
      Type.Boolean({
        description:
          'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first schedule event.',
      }),
    ),
  },
  {
    ref: 'ResetActivityRequest',
    description:
      'NOTE: keep in sync with temporal.api.batch.v1.BatchOperationResetActivities\n Deprecated. Use `ResetActivityExecutionRequest`.',
  },
)

export type ResetActivityRequest = Static<typeof ResetActivityRequestSchema>

export const ResetActivityResponseSchema = Type.Object(
  {},
  { ref: 'ResetActivityResponse', description: 'Deprecated. Use `ResetActivityExecutionRequest`.' },
)

export type ResetActivityResponse = Static<typeof ResetActivityResponseSchema>

export const ResetWorkflowExecutionRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    workflowExecution: Type.Optional(WorkflowExecutionSchema),
    reason: Type.Optional(Type.String()),
    workflowTaskFinishEventId: Type.Optional(
      Type.String({
        description:
          'The id of a `WORKFLOW_TASK_COMPLETED`,`WORKFLOW_TASK_TIMED_OUT`, `WORKFLOW_TASK_FAILED`, or\n `WORKFLOW_TASK_STARTED` event to reset to.',
      }),
    ),
    requestId: Type.Optional(Type.String({ description: 'Used to de-dupe reset requests' })),
    resetReapplyType: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESET_REAPPLY_TYPE_UNSPECIFIED'),
          Type.Literal('RESET_REAPPLY_TYPE_SIGNAL'),
          Type.Literal('RESET_REAPPLY_TYPE_NONE'),
          Type.Literal('RESET_REAPPLY_TYPE_ALL_ELIGIBLE'),
        ],
        { description: 'Deprecated. Use `options`.\n Default: RESET_REAPPLY_TYPE_SIGNAL' },
      ),
    ),
    resetReapplyExcludeTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('RESET_REAPPLY_EXCLUDE_TYPE_UNSPECIFIED'),
          Type.Literal('RESET_REAPPLY_EXCLUDE_TYPE_SIGNAL'),
          Type.Literal('RESET_REAPPLY_EXCLUDE_TYPE_UPDATE'),
          Type.Literal('RESET_REAPPLY_EXCLUDE_TYPE_NEXUS'),
          Type.Literal('RESET_REAPPLY_EXCLUDE_TYPE_CANCEL_REQUEST'),
        ]),
        { description: 'Event types not to be reapplied' },
      ),
    ),
    postResetOperations: Type.Optional(
      Type.Array(PostResetOperationSchema, {
        description:
          'Operations to perform after the workflow has been reset. These operations will be applied\n to the *new* run of the workflow execution in the order they are provided.\n All operations are applied to the workflow before the first new workflow task is generated',
      }),
    ),
    identity: Type.Optional(Type.String({ description: 'The identity of the worker/client' })),
  },
  { ref: 'ResetWorkflowExecutionRequest' },
)

export type ResetWorkflowExecutionRequest = Static<typeof ResetWorkflowExecutionRequestSchema>

export const ResetWorkflowExecutionResponseSchema = Type.Object(
  { runId: Type.Optional(Type.String()) },
  { ref: 'ResetWorkflowExecutionResponse' },
)

export type ResetWorkflowExecutionResponse = Static<typeof ResetWorkflowExecutionResponseSchema>

export const RespondActivityTaskCanceledByIdRequestSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.String({ description: 'Namespace of the workflow which scheduled this activity' }),
    ),
    workflowId: Type.Optional(
      Type.String({
        description:
          'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
      }),
    ),
    runId: Type.Optional(
      Type.String({
        description:
          'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
      }),
    ),
    activityId: Type.Optional(
      Type.String({ description: 'Id of the activity to confirm is cancelled' }),
    ),
    details: Type.Optional(PayloadsSchema),
    identity: Type.Optional(Type.String({ description: 'The identity of the worker/client' })),
    deploymentOptions: Type.Optional(WorkerDeploymentOptionsSchema),
    resourceId: Type.Optional(
      Type.String({
        description:
          'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
      }),
    ),
  },
  { ref: 'RespondActivityTaskCanceledByIdRequest' },
)

export type RespondActivityTaskCanceledByIdRequest = Static<
  typeof RespondActivityTaskCanceledByIdRequestSchema
>

export const RespondActivityTaskCanceledByIdResponseSchema = Type.Object(
  {},
  { ref: 'RespondActivityTaskCanceledByIdResponse' },
)

export type RespondActivityTaskCanceledByIdResponse = Static<
  typeof RespondActivityTaskCanceledByIdResponseSchema
>

export const RespondActivityTaskCanceledRequestSchema = Type.Object(
  {
    taskToken: Type.Optional(
      Type.String({ description: 'The task token as received in `PollActivityTaskQueueResponse`' }),
    ),
    details: Type.Optional(PayloadsSchema),
    identity: Type.Optional(Type.String({ description: 'The identity of the worker/client' })),
    namespace: Type.Optional(Type.String()),
    resourceId: Type.Optional(
      Type.String({
        description:
          'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
      }),
    ),
    workerVersion: Type.Optional(WorkerVersionStampSchema),
    deployment: Type.Optional(DeploymentSchema),
    deploymentOptions: Type.Optional(WorkerDeploymentOptionsSchema),
  },
  { ref: 'RespondActivityTaskCanceledRequest' },
)

export type RespondActivityTaskCanceledRequest = Static<
  typeof RespondActivityTaskCanceledRequestSchema
>

export const RespondActivityTaskCanceledResponseSchema = Type.Object(
  {},
  { ref: 'RespondActivityTaskCanceledResponse' },
)

export type RespondActivityTaskCanceledResponse = Static<
  typeof RespondActivityTaskCanceledResponseSchema
>

export const RespondActivityTaskCompletedByIdRequestSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.String({ description: 'Namespace of the workflow which scheduled this activity' }),
    ),
    workflowId: Type.Optional(
      Type.String({
        description:
          'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
      }),
    ),
    runId: Type.Optional(
      Type.String({
        description:
          'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
      }),
    ),
    activityId: Type.Optional(Type.String({ description: 'Id of the activity to complete' })),
    result: Type.Optional(PayloadsSchema),
    identity: Type.Optional(Type.String({ description: 'The identity of the worker/client' })),
    resourceId: Type.Optional(
      Type.String({
        description:
          'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
      }),
    ),
  },
  { ref: 'RespondActivityTaskCompletedByIdRequest' },
)

export type RespondActivityTaskCompletedByIdRequest = Static<
  typeof RespondActivityTaskCompletedByIdRequestSchema
>

export const RespondActivityTaskCompletedByIdResponseSchema = Type.Object(
  {},
  { ref: 'RespondActivityTaskCompletedByIdResponse' },
)

export type RespondActivityTaskCompletedByIdResponse = Static<
  typeof RespondActivityTaskCompletedByIdResponseSchema
>

export const RespondActivityTaskCompletedRequestSchema = Type.Object(
  {
    taskToken: Type.Optional(
      Type.String({ description: 'The task token as received in `PollActivityTaskQueueResponse`' }),
    ),
    result: Type.Optional(PayloadsSchema),
    identity: Type.Optional(Type.String({ description: 'The identity of the worker/client' })),
    namespace: Type.Optional(Type.String()),
    resourceId: Type.Optional(
      Type.String({
        description:
          'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
      }),
    ),
    workerVersion: Type.Optional(WorkerVersionStampSchema),
    deployment: Type.Optional(DeploymentSchema),
    deploymentOptions: Type.Optional(WorkerDeploymentOptionsSchema),
  },
  { ref: 'RespondActivityTaskCompletedRequest' },
)

export type RespondActivityTaskCompletedRequest = Static<
  typeof RespondActivityTaskCompletedRequestSchema
>

export const RespondActivityTaskCompletedResponseSchema = Type.Object(
  {},
  { ref: 'RespondActivityTaskCompletedResponse' },
)

export type RespondActivityTaskCompletedResponse = Static<
  typeof RespondActivityTaskCompletedResponseSchema
>

export const RespondActivityTaskFailedByIdRequestSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.String({ description: 'Namespace of the workflow which scheduled this activity' }),
    ),
    workflowId: Type.Optional(
      Type.String({
        description:
          'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
      }),
    ),
    runId: Type.Optional(
      Type.String({
        description:
          'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
      }),
    ),
    activityId: Type.Optional(Type.String({ description: 'Id of the activity to fail' })),
    failure: Type.Optional(FailureSchema),
    identity: Type.Optional(Type.String({ description: 'The identity of the worker/client' })),
    lastHeartbeatDetails: Type.Optional(PayloadsSchema),
    resourceId: Type.Optional(
      Type.String({
        description:
          'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
      }),
    ),
  },
  { ref: 'RespondActivityTaskFailedByIdRequest' },
)

export type RespondActivityTaskFailedByIdRequest = Static<
  typeof RespondActivityTaskFailedByIdRequestSchema
>

export const RespondActivityTaskFailedByIdResponseSchema = Type.Object(
  {
    failures: Type.Optional(
      Type.Array(FailureSchema, {
        description:
          'Server validation failures could include\n last_heartbeat_details payload is too large, request failure is too large',
      }),
    ),
  },
  { ref: 'RespondActivityTaskFailedByIdResponse' },
)

export type RespondActivityTaskFailedByIdResponse = Static<
  typeof RespondActivityTaskFailedByIdResponseSchema
>

export const RespondActivityTaskFailedRequestSchema = Type.Object(
  {
    taskToken: Type.Optional(
      Type.String({ description: 'The task token as received in `PollActivityTaskQueueResponse`' }),
    ),
    failure: Type.Optional(FailureSchema),
    identity: Type.Optional(Type.String({ description: 'The identity of the worker/client' })),
    namespace: Type.Optional(Type.String()),
    resourceId: Type.Optional(
      Type.String({
        description:
          'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
      }),
    ),
    lastHeartbeatDetails: Type.Optional(PayloadsSchema),
    workerVersion: Type.Optional(WorkerVersionStampSchema),
    deployment: Type.Optional(DeploymentSchema),
    deploymentOptions: Type.Optional(WorkerDeploymentOptionsSchema),
  },
  { ref: 'RespondActivityTaskFailedRequest' },
)

export type RespondActivityTaskFailedRequest = Static<typeof RespondActivityTaskFailedRequestSchema>

export const RespondActivityTaskFailedResponseSchema = Type.Object(
  {
    failures: Type.Optional(
      Type.Array(FailureSchema, {
        description:
          'Server validation failures could include\n last_heartbeat_details payload is too large, request failure is too large',
      }),
    ),
  },
  { ref: 'RespondActivityTaskFailedResponse' },
)

export type RespondActivityTaskFailedResponse = Static<
  typeof RespondActivityTaskFailedResponseSchema
>

export const UpdateDeploymentMetadataSchema = Type.Object(
  {
    upsertEntries: Type.Optional(Type.Record(Type.String(), PayloadSchema)),
    removeEntries: Type.Optional(
      Type.Array(Type.String(), { description: 'List of keys to remove from the metadata.' }),
    ),
  },
  {
    ref: 'UpdateDeploymentMetadata',
    description:
      'Used as part of Deployment write APIs to update metadata attached to a deployment.\n Deprecated.',
  },
)

export type UpdateDeploymentMetadata = Static<typeof UpdateDeploymentMetadataSchema>

export const SetCurrentDeploymentRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    deployment: Type.Optional(DeploymentSchema),
    identity: Type.Optional(
      Type.String({
        description: 'Optional. The identity of the client who initiated this request.',
      }),
    ),
    updateMetadata: Type.Optional(UpdateDeploymentMetadataSchema),
  },
  {
    ref: 'SetCurrentDeploymentRequest',
    description: '[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later',
  },
)

export type SetCurrentDeploymentRequest = Static<typeof SetCurrentDeploymentRequestSchema>

export const SetCurrentDeploymentResponseSchema = Type.Object(
  {
    currentDeploymentInfo: Type.Optional(DeploymentInfoSchema),
    previousDeploymentInfo: Type.Optional(DeploymentInfoSchema),
  },
  {
    ref: 'SetCurrentDeploymentResponse',
    description: '[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later',
  },
)

export type SetCurrentDeploymentResponse = Static<typeof SetCurrentDeploymentResponseSchema>

export const SetWorkerDeploymentCurrentVersionRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    deploymentName: Type.Optional(Type.String()),
    version: Type.Optional(Type.String({ description: 'Deprecated. Use `build_id`.' })),
    buildId: Type.Optional(
      Type.String({
        description:
          'The build id of the Version that you want to set as Current.\n Pass an empty value to set the Current Version to nil.\n A nil Current Version represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)',
      }),
    ),
    conflictToken: Type.Optional(
      Type.String({
        description:
          "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
      }),
    ),
    identity: Type.Optional(
      Type.String({
        description: 'Optional. The identity of the client who initiated this request.',
      }),
    ),
    ignoreMissingTaskQueues: Type.Optional(
      Type.Boolean({
        description:
          'Optional. By default this request would be rejected if not all the expected Task Queues are\n being polled by the new Version, to protect against accidental removal of Task Queues, or\n worker health issues. Pass `true` here to bypass this protection.\n The set of expected Task Queues is the set of all the Task Queues that were ever poller by\n the existing Current Version of the Deployment, with the following exclusions:\n   - Task Queues that are not used anymore (inferred by having empty backlog and a task\n     add_rate of 0.)\n   - Task Queues that are moved to another Worker Deployment (inferred by the Task Queue\n     having a different Current Version than the Current Version of this deployment.)\n WARNING: Do not set this flag unless you are sure that the missing task queue pollers are not\n needed. If the request is unexpectedly rejected due to missing pollers, then that means the\n pollers have not reached to the server yet. Only set this if you expect those pollers to\n never arrive.',
      }),
    ),
    allowNoPollers: Type.Optional(
      Type.Boolean({
        description:
          'Optional. By default this request will be rejected if no pollers have been seen for the proposed\n Current Version, in order to protect users from routing tasks to pollers that do not exist, leading\n to possible timeouts. Pass `true` here to bypass this protection.',
      }),
    ),
  },
  {
    ref: 'SetWorkerDeploymentCurrentVersionRequest',
    description: 'Set/unset the Current Version of a Worker Deployment.',
  },
)

export type SetWorkerDeploymentCurrentVersionRequest = Static<
  typeof SetWorkerDeploymentCurrentVersionRequestSchema
>

export const SetWorkerDeploymentCurrentVersionResponseSchema = Type.Object(
  {
    conflictToken: Type.Optional(
      Type.String({
        description:
          'This value is returned so that it can be optionally passed to APIs\n that write to the Worker Deployment state to ensure that the state\n did not change between this API call and a future write.',
      }),
    ),
    previousVersion: Type.Optional(
      Type.String({ description: 'Deprecated. Use `previous_deployment_version`.' }),
    ),
    previousDeploymentVersion: Type.Optional(WorkerDeploymentVersionSchema),
  },
  { ref: 'SetWorkerDeploymentCurrentVersionResponse' },
)

export type SetWorkerDeploymentCurrentVersionResponse = Static<
  typeof SetWorkerDeploymentCurrentVersionResponseSchema
>

export const SetWorkerDeploymentManagerRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    deploymentName: Type.Optional(Type.String()),
    managerIdentity: Type.Optional(
      Type.String({
        description: 'Arbitrary value for `manager_identity`.\n Empty will unset the field.',
      }),
    ),
    self: Type.Optional(
      Type.Boolean({ description: 'True will set `manager_identity` to `identity`.' }),
    ),
    conflictToken: Type.Optional(
      Type.String({
        description:
          "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
      }),
    ),
    identity: Type.Optional(
      Type.String({
        description: 'Required. The identity of the client who initiated this request.',
      }),
    ),
  },
  {
    ref: 'SetWorkerDeploymentManagerRequest',
    description: 'Update the ManagerIdentity of a Worker Deployment.',
  },
)

export type SetWorkerDeploymentManagerRequest = Static<
  typeof SetWorkerDeploymentManagerRequestSchema
>

export const SetWorkerDeploymentManagerResponseSchema = Type.Object(
  {
    conflictToken: Type.Optional(
      Type.String({
        description:
          'This value is returned so that it can be optionally passed to APIs\n that write to the Worker Deployment state to ensure that the state\n did not change between this API call and a future write.',
      }),
    ),
    previousManagerIdentity: Type.Optional(
      Type.String({
        description:
          'What the `manager_identity` field was before this change.\n Deprecated in favor of idempotency of the API. Use `DescribeWorkerDeployment` to get the\n manager identity before calling this API. By passing the `conflict_token` got from the\n `DescribeWorkerDeployment` call to this API you can ensure there is no interfering changes\n between the two calls.',
      }),
    ),
  },
  { ref: 'SetWorkerDeploymentManagerResponse' },
)

export type SetWorkerDeploymentManagerResponse = Static<
  typeof SetWorkerDeploymentManagerResponseSchema
>

export const SetWorkerDeploymentRampingVersionRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    deploymentName: Type.Optional(Type.String()),
    version: Type.Optional(Type.String({ description: 'Deprecated. Use `build_id`.' })),
    buildId: Type.Optional(
      Type.String({
        description:
          'The build id of the Version that you want to ramp traffic to.\n Pass an empty value to set the Ramping Version to nil.\n A nil Ramping Version represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)',
      }),
    ),
    percentage: Type.Optional(
      Type.Number({ description: 'Ramp percentage to set. Valid range: [0,100].' }),
    ),
    conflictToken: Type.Optional(
      Type.String({
        description:
          "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
      }),
    ),
    identity: Type.Optional(
      Type.String({
        description: 'Optional. The identity of the client who initiated this request.',
      }),
    ),
    ignoreMissingTaskQueues: Type.Optional(
      Type.Boolean({
        description:
          "Optional. By default this request would be rejected if not all the expected Task Queues are\n being polled by the new Version, to protect against accidental removal of Task Queues, or\n worker health issues. Pass `true` here to bypass this protection.\n The set of expected Task Queues equals to all the Task Queues ever polled from the existing\n Current Version of the Deployment, with the following exclusions:\n   - Task Queues that are not used anymore (inferred by having empty backlog and a task\n     add_rate of 0.)\n   - Task Queues that are moved to another Worker Deployment (inferred by the Task Queue\n     having a different Current Version than the Current Version of this deployment.)\n WARNING: Do not set this flag unless you are sure that the missing task queue poller are not\n needed. If the request is unexpectedly rejected due to missing pollers, then that means the\n pollers have not reached to the server yet. Only set this if you expect those pollers to\n never arrive.\n Note: this check only happens when the ramping version is about to change, not every time\n that the percentage changes. Also note that the check is against the deployment's Current\n Version, not the previous Ramping Version.",
      }),
    ),
    allowNoPollers: Type.Optional(
      Type.Boolean({
        description:
          'Optional. By default this request will be rejected if no pollers have been seen for the proposed\n Current Version, in order to protect users from routing tasks to pollers that do not exist, leading\n to possible timeouts. Pass `true` here to bypass this protection.',
      }),
    ),
  },
  {
    ref: 'SetWorkerDeploymentRampingVersionRequest',
    description: 'Set/unset the Ramping Version of a Worker Deployment and its ramp percentage.',
  },
)

export type SetWorkerDeploymentRampingVersionRequest = Static<
  typeof SetWorkerDeploymentRampingVersionRequestSchema
>

export const SetWorkerDeploymentRampingVersionResponseSchema = Type.Object(
  {
    conflictToken: Type.Optional(
      Type.String({
        description:
          'This value is returned so that it can be optionally passed to APIs\n that write to the Worker Deployment state to ensure that the state\n did not change between this API call and a future write.',
      }),
    ),
    previousVersion: Type.Optional(
      Type.String({ description: 'Deprecated. Use `previous_deployment_version`.' }),
    ),
    previousDeploymentVersion: Type.Optional(WorkerDeploymentVersionSchema),
    previousPercentage: Type.Optional(
      Type.Number({
        description:
          'The ramping version percentage before executing this operation.\n Deprecated in favor of idempotency of the API. Use `DescribeWorkerDeployment` to get the\n Ramping version info before calling this API. By passing the `conflict_token` got from the\n `DescribeWorkerDeployment` call to this API you can ensure there is no interfering changes\n between the two calls.',
      }),
    ),
  },
  { ref: 'SetWorkerDeploymentRampingVersionResponse' },
)

export type SetWorkerDeploymentRampingVersionResponse = Static<
  typeof SetWorkerDeploymentRampingVersionResponseSchema
>

export const SignalWithStartWorkflowExecutionRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    workflowId: Type.Optional(Type.String()),
    workflowType: Type.Optional(WorkflowTypeSchema),
    taskQueue: Type.Optional(TaskQueueSchema),
    input: Type.Optional(PayloadsSchema),
    workflowExecutionTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Total workflow execution timeout including retries and continue as new',
      }),
    ),
    workflowRunTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Timeout of a single workflow run',
      }),
    ),
    workflowTaskTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Timeout of a single workflow task',
      }),
    ),
    identity: Type.Optional(Type.String({ description: 'The identity of the worker/client' })),
    requestId: Type.Optional(
      Type.String({ description: 'Used to de-dupe signal w/ start requests' }),
    ),
    workflowIdReusePolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED'),
          Type.Literal('WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE'),
          Type.Literal('WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY'),
          Type.Literal('WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE'),
          Type.Literal('WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING'),
        ],
        {
          description:
            'Defines whether to allow re-using the workflow id from a previously *closed* workflow.\n The default policy is WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *running* workflow.',
        },
      ),
    ),
    workflowIdConflictPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('WORKFLOW_ID_CONFLICT_POLICY_UNSPECIFIED'),
          Type.Literal('WORKFLOW_ID_CONFLICT_POLICY_FAIL'),
          Type.Literal('WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING'),
          Type.Literal('WORKFLOW_ID_CONFLICT_POLICY_TERMINATE_EXISTING'),
        ],
        {
          description:
            'Defines how to resolve a workflow id conflict with a *running* workflow.\n The default policy is WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING.\n Note that WORKFLOW_ID_CONFLICT_POLICY_FAIL is an invalid option.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *closed* workflow.',
        },
      ),
    ),
    signalName: Type.Optional(
      Type.String({
        description: 'The workflow author-defined name of the signal to send to the workflow',
      }),
    ),
    signalInput: Type.Optional(PayloadsSchema),
    control: Type.Optional(Type.String({ description: 'Deprecated.' })),
    retryPolicy: Type.Optional(RetryPolicySchema),
    cronSchedule: Type.Optional(
      Type.String({
        description: 'See https://docs.temporal.io/docs/content/what-is-a-temporal-cron-job/',
      }),
    ),
    memo: Type.Optional(MemoSchema),
    searchAttributes: Type.Optional(SearchAttributesSchema),
    header: Type.Optional(HeaderSchema),
    workflowStartDelay: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Time to wait before dispatching the first workflow task. Cannot be used with `cron_schedule`.\n Note that the signal will be delivered with the first workflow task. If the workflow gets\n another SignalWithStartWorkflow before the delay a workflow task will be dispatched immediately\n and the rest of the delay period will be ignored, even if that request also had a delay.\n Signal via SignalWorkflowExecution will not unblock the workflow.',
      }),
    ),
    userMetadata: Type.Optional(UserMetadataSchema),
    links: Type.Optional(
      Type.Array(LinkSchema, {
        description:
          'Links to be associated with the WorkflowExecutionStarted and WorkflowExecutionSignaled events.',
      }),
    ),
    versioningOverride: Type.Optional(VersioningOverrideSchema),
    priority: Type.Optional(PrioritySchema),
    timeSkippingConfig: Type.Optional(TimeSkippingConfigSchema),
  },
  { ref: 'SignalWithStartWorkflowExecutionRequest' },
)

export type SignalWithStartWorkflowExecutionRequest = Static<
  typeof SignalWithStartWorkflowExecutionRequestSchema
>

export const SignalWithStartWorkflowExecutionResponseSchema = Type.Object(
  {
    runId: Type.Optional(
      Type.String({
        description:
          'The run id of the workflow that was started - or just signaled, if it was already running.',
      }),
    ),
    started: Type.Optional(Type.Boolean({ description: 'If true, a new workflow was started.' })),
    signalLink: Type.Optional(LinkSchema),
  },
  { ref: 'SignalWithStartWorkflowExecutionResponse' },
)

export type SignalWithStartWorkflowExecutionResponse = Static<
  typeof SignalWithStartWorkflowExecutionResponseSchema
>

export const SignalWorkflowExecutionRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    workflowExecution: Type.Optional(WorkflowExecutionSchema),
    signalName: Type.Optional(
      Type.String({
        description: 'The workflow author-defined name of the signal to send to the workflow',
      }),
    ),
    input: Type.Optional(PayloadsSchema),
    identity: Type.Optional(Type.String({ description: 'The identity of the worker/client' })),
    requestId: Type.Optional(Type.String({ description: 'Used to de-dupe sent signals' })),
    control: Type.Optional(Type.String({ description: 'Deprecated.' })),
    header: Type.Optional(HeaderSchema),
    links: Type.Optional(
      Type.Array(LinkSchema, {
        description: 'Links to be associated with the WorkflowExecutionSignaled event.',
      }),
    ),
  },
  {
    ref: 'SignalWorkflowExecutionRequest',
    description:
      'Keep the parameters in sync with:\n   - temporal.api.batch.v1.BatchOperationSignal.\n   - temporal.api.workflow.v1.PostResetOperation.SignalWorkflow.',
  },
)

export type SignalWorkflowExecutionRequest = Static<typeof SignalWorkflowExecutionRequestSchema>

export const SignalWorkflowExecutionResponseSchema = Type.Object(
  { link: Type.Optional(LinkSchema) },
  { ref: 'SignalWorkflowExecutionResponse' },
)

export type SignalWorkflowExecutionResponse = Static<typeof SignalWorkflowExecutionResponseSchema>

export const StartActivityExecutionRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    identity: Type.Optional(
      Type.String({ description: 'The identity of the client who initiated this request' }),
    ),
    requestId: Type.Optional(
      Type.String({ description: 'A unique identifier for this start request. Typically UUIDv4.' }),
    ),
    activityId: Type.Optional(
      Type.String({
        description:
          "Identifier for this activity. Required. This identifier should be meaningful in the user's\n own system. It must be unique among activities in the same namespace, subject to the rules\n imposed by id_reuse_policy and id_conflict_policy.",
      }),
    ),
    activityType: Type.Optional(ActivityTypeSchema),
    taskQueue: Type.Optional(TaskQueueSchema),
    scheduleToCloseTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted. Either this or `start_to_close_timeout` must be specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    scheduleToStartTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout` if not specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    startToCloseTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Maximum time an activity is allowed to execute after being picked up by a worker. This\n timeout is always retryable. Either this or `schedule_to_close_timeout` must be\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    heartbeatTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Maximum permitted time between successful worker heartbeats.',
      }),
    ),
    retryPolicy: Type.Optional(RetryPolicySchema),
    input: Type.Optional(PayloadsSchema),
    idReusePolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACTIVITY_ID_REUSE_POLICY_UNSPECIFIED'),
          Type.Literal('ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE'),
          Type.Literal('ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY'),
          Type.Literal('ACTIVITY_ID_REUSE_POLICY_REJECT_DUPLICATE'),
        ],
        {
          description:
            'Defines whether to allow re-using the activity id from a previously *closed* activity.\n The default policy is ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE.',
        },
      ),
    ),
    idConflictPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACTIVITY_ID_CONFLICT_POLICY_UNSPECIFIED'),
          Type.Literal('ACTIVITY_ID_CONFLICT_POLICY_FAIL'),
          Type.Literal('ACTIVITY_ID_CONFLICT_POLICY_USE_EXISTING'),
        ],
        {
          description:
            'Defines how to resolve an activity id conflict with a *running* activity.\n The default policy is ACTIVITY_ID_CONFLICT_POLICY_FAIL.',
        },
      ),
    ),
    searchAttributes: Type.Optional(SearchAttributesSchema),
    header: Type.Optional(HeaderSchema),
    userMetadata: Type.Optional(UserMetadataSchema),
    priority: Type.Optional(PrioritySchema),
    completionCallbacks: Type.Optional(
      Type.Array(CallbackSchema, {
        description:
          "Callbacks to be called by the server when this activity reaches a terminal state.\n Callback addresses must be whitelisted in the server's dynamic configuration.",
      }),
    ),
    links: Type.Optional(
      Type.Array(LinkSchema, {
        description:
          'Links to be associated with the activity. Callbacks may also have associated links;\n links already included with a callback should not be duplicated here.',
      }),
    ),
    onConflictOptions: Type.Optional(OnConflictOptionsSchema),
    startDelay: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Time to wait before dispatching the first activity task. This delay is not applied to retry attempts.',
      }),
    ),
  },
  { ref: 'StartActivityExecutionRequest' },
)

export type StartActivityExecutionRequest = Static<typeof StartActivityExecutionRequestSchema>

export const StartActivityExecutionResponseSchema = Type.Object(
  {
    runId: Type.Optional(
      Type.String({
        description:
          'The run ID of the activity that was started - or used (via ACTIVITY_ID_CONFLICT_POLICY_USE_EXISTING).',
      }),
    ),
    started: Type.Optional(Type.Boolean({ description: 'If true, a new activity was started.' })),
    link: Type.Optional(LinkSchema),
  },
  { ref: 'StartActivityExecutionResponse' },
)

export type StartActivityExecutionResponse = Static<typeof StartActivityExecutionResponseSchema>

export const StartBatchOperationRequestSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.String({ description: 'Namespace that contains the batch operation' }),
    ),
    visibilityQuery: Type.Optional(
      Type.String({
        description:
          'Visibility query defines the the group of workflow to apply the batch operation\n This field and `executions` are mutually exclusive',
      }),
    ),
    jobId: Type.Optional(
      Type.String({ description: 'Job ID defines the unique ID for the batch job' }),
    ),
    reason: Type.Optional(Type.String({ description: 'Reason to perform the batch operation' })),
    executions: Type.Optional(
      Type.Array(WorkflowExecutionSchema, {
        description:
          'Executions to apply the batch operation\n This field and `visibility_query` are mutually exclusive',
      }),
    ),
    maxOperationsPerSecond: Type.Optional(
      Type.Number({
        description:
          "Limit for the number of operations processed per second within this batch.\n Its purpose is to reduce the stress on the system caused by batch operations, which helps to prevent system\n overload and minimize potential delays in executing ongoing tasks for user workers.\n Note that when no explicit limit is provided, the server will operate according to its limit defined by the\n dynamic configuration key `worker.batcherRPS`. This also applies if the value in this field exceeds the\n server's configured limit.",
      }),
    ),
    terminationOperation: Type.Optional(BatchOperationTerminationSchema),
    signalOperation: Type.Optional(BatchOperationSignalSchema),
    cancellationOperation: Type.Optional(BatchOperationCancellationSchema),
    deletionOperation: Type.Optional(BatchOperationDeletionSchema),
    resetOperation: Type.Optional(BatchOperationResetSchema),
    updateWorkflowOptionsOperation: Type.Optional(
      BatchOperationUpdateWorkflowExecutionOptionsSchema,
    ),
    unpauseActivitiesOperation: Type.Optional(BatchOperationUnpauseActivitiesSchema),
    resetActivitiesOperation: Type.Optional(BatchOperationResetActivitiesSchema),
    updateActivityOptionsOperation: Type.Optional(BatchOperationUpdateActivityOptionsSchema),
  },
  { ref: 'StartBatchOperationRequest' },
)

export type StartBatchOperationRequest = Static<typeof StartBatchOperationRequestSchema>

export const StartBatchOperationResponseSchema = Type.Object(
  {},
  { ref: 'StartBatchOperationResponse' },
)

export type StartBatchOperationResponse = Static<typeof StartBatchOperationResponseSchema>

export const StartNexusOperationExecutionRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    identity: Type.Optional(
      Type.String({ description: 'The identity of the client who initiated this request.' }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'A unique identifier for this caller-side start request. Typically UUIDv4.\n StartOperation requests sent to the handler will use a server-generated request ID.',
      }),
    ),
    operationId: Type.Optional(
      Type.String({
        description:
          'Identifier for this operation. This is a caller-side ID, distinct from any internal\n operation identifiers generated by the handler. Must be unique among operations in the\n same namespace, subject to the rules imposed by id_reuse_policy and id_conflict_policy.',
      }),
    ),
    endpoint: Type.Optional(
      Type.String({
        description: "Endpoint name, resolved to a URL via the cluster's endpoint registry.",
      }),
    ),
    service: Type.Optional(Type.String({ description: 'Service name.' })),
    operation: Type.Optional(Type.String({ description: 'Operation name.' })),
    scheduleToCloseTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Schedule-to-close timeout for this operation.\n Indicates how long the caller is willing to wait for operation completion.\n Calls are retried internally by the server.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    scheduleToStartTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Schedule-to-start timeout for this operation.\n Indicates how long the caller is willing to wait for the operation to be started (or completed if synchronous)\n by the handler.\n If not set or zero, no schedule-to-start timeout is enforced.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    startToCloseTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Start-to-close timeout for this operation.\n Indicates how long the caller is willing to wait for an asynchronous operation to complete after it has been\n started. Synchronous operations ignore this timeout.\n If not set or zero, no start-to-close timeout is enforced.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    input: Type.Optional(PayloadSchema),
    idReusePolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('NEXUS_OPERATION_ID_REUSE_POLICY_UNSPECIFIED'),
          Type.Literal('NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE'),
          Type.Literal('NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY'),
          Type.Literal('NEXUS_OPERATION_ID_REUSE_POLICY_REJECT_DUPLICATE'),
        ],
        {
          description:
            'Defines whether to allow re-using the operation id from a previously *closed* operation.\n The default policy is NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE.',
        },
      ),
    ),
    idConflictPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('NEXUS_OPERATION_ID_CONFLICT_POLICY_UNSPECIFIED'),
          Type.Literal('NEXUS_OPERATION_ID_CONFLICT_POLICY_FAIL'),
          Type.Literal('NEXUS_OPERATION_ID_CONFLICT_POLICY_USE_EXISTING'),
        ],
        {
          description:
            'Defines how to resolve an operation id conflict with a *running* operation.\n The default policy is NEXUS_OPERATION_ID_CONFLICT_POLICY_FAIL.',
        },
      ),
    ),
    searchAttributes: Type.Optional(SearchAttributesSchema),
    nexusHeader: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Header to attach to the Nexus request.\n Users are responsible for encrypting sensitive data in this header as it is stored in workflow history and\n transmitted to external services as-is.\n This is useful for propagating tracing information.\n Note these headers are not the same as Temporal headers on internal activities and child workflows, these are\n transmitted to Nexus operations that may be external and are not traditional payloads.',
      }),
    ),
    userMetadata: Type.Optional(UserMetadataSchema),
  },
  { ref: 'StartNexusOperationExecutionRequest' },
)

export type StartNexusOperationExecutionRequest = Static<
  typeof StartNexusOperationExecutionRequestSchema
>

export const StartNexusOperationExecutionResponseSchema = Type.Object(
  {
    runId: Type.Optional(
      Type.String({
        description:
          'The run ID of the operation that was started - or used (via NEXUS_OPERATION_ID_CONFLICT_POLICY_USE_EXISTING).',
      }),
    ),
    started: Type.Optional(Type.Boolean({ description: 'If true, a new operation was started.' })),
  },
  { ref: 'StartNexusOperationExecutionResponse' },
)

export type StartNexusOperationExecutionResponse = Static<
  typeof StartNexusOperationExecutionResponseSchema
>

export const StartWorkflowExecutionRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    workflowId: Type.Optional(Type.String()),
    workflowType: Type.Optional(WorkflowTypeSchema),
    taskQueue: Type.Optional(TaskQueueSchema),
    input: Type.Optional(PayloadsSchema),
    workflowExecutionTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Total workflow execution timeout including retries and continue as new.',
      }),
    ),
    workflowRunTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Timeout of a single workflow run.',
      }),
    ),
    workflowTaskTimeout: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Timeout of a single workflow task.',
      }),
    ),
    identity: Type.Optional(
      Type.String({ description: 'The identity of the client who initiated this request' }),
    ),
    requestId: Type.Optional(
      Type.String({ description: 'A unique identifier for this start request. Typically UUIDv4.' }),
    ),
    workflowIdReusePolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED'),
          Type.Literal('WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE'),
          Type.Literal('WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY'),
          Type.Literal('WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE'),
          Type.Literal('WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING'),
        ],
        {
          description:
            'Defines whether to allow re-using the workflow id from a previously *closed* workflow.\n The default policy is WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.\n\n See `workflow_id_conflict_policy` for handling a workflow id duplication with a *running* workflow.',
        },
      ),
    ),
    workflowIdConflictPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('WORKFLOW_ID_CONFLICT_POLICY_UNSPECIFIED'),
          Type.Literal('WORKFLOW_ID_CONFLICT_POLICY_FAIL'),
          Type.Literal('WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING'),
          Type.Literal('WORKFLOW_ID_CONFLICT_POLICY_TERMINATE_EXISTING'),
        ],
        {
          description:
            'Defines how to resolve a workflow id conflict with a *running* workflow.\n The default policy is WORKFLOW_ID_CONFLICT_POLICY_FAIL.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *closed* workflow.',
        },
      ),
    ),
    retryPolicy: Type.Optional(RetryPolicySchema),
    cronSchedule: Type.Optional(
      Type.String({
        description: 'See https://docs.temporal.io/docs/content/what-is-a-temporal-cron-job/',
      }),
    ),
    memo: Type.Optional(MemoSchema),
    searchAttributes: Type.Optional(SearchAttributesSchema),
    header: Type.Optional(HeaderSchema),
    requestEagerExecution: Type.Optional(
      Type.Boolean({
        description:
          'Request to get the first workflow task inline in the response bypassing matching service and worker polling.\n If set to `true` the caller is expected to have a worker available and capable of processing the task.\n The returned task will be marked as started and is expected to be completed by the specified\n `workflow_task_timeout`.',
      }),
    ),
    continuedFailure: Type.Optional(FailureSchema),
    lastCompletionResult: Type.Optional(PayloadsSchema),
    workflowStartDelay: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Time to wait before dispatching the first workflow task. Cannot be used with `cron_schedule`.\n If the workflow gets a signal before the delay, a workflow task will be dispatched and the rest\n of the delay will be ignored.',
      }),
    ),
    completionCallbacks: Type.Optional(
      Type.Array(CallbackSchema, {
        description:
          "Callbacks to be called by the server when this workflow reaches a terminal state.\n If the workflow continues-as-new, these callbacks will be carried over to the new execution.\n Callback addresses must be whitelisted in the server's dynamic configuration.",
      }),
    ),
    userMetadata: Type.Optional(UserMetadataSchema),
    links: Type.Optional(
      Type.Array(LinkSchema, { description: 'Links to be associated with the workflow.' }),
    ),
    versioningOverride: Type.Optional(VersioningOverrideSchema),
    onConflictOptions: Type.Optional(OnConflictOptionsSchema),
    priority: Type.Optional(PrioritySchema),
    eagerWorkerDeploymentOptions: Type.Optional(WorkerDeploymentOptionsSchema),
    timeSkippingConfig: Type.Optional(TimeSkippingConfigSchema),
  },
  { ref: 'StartWorkflowExecutionRequest' },
)

export type StartWorkflowExecutionRequest = Static<typeof StartWorkflowExecutionRequestSchema>

export const StartWorkflowExecutionResponseSchema = Type.Object(
  {
    runId: Type.Optional(
      Type.String({
        description:
          'The run id of the workflow that was started - or used (via WorkflowIdConflictPolicy USE_EXISTING).',
      }),
    ),
    started: Type.Optional(Type.Boolean({ description: 'If true, a new workflow was started.' })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('WORKFLOW_EXECUTION_STATUS_UNSPECIFIED'),
          Type.Literal('WORKFLOW_EXECUTION_STATUS_RUNNING'),
          Type.Literal('WORKFLOW_EXECUTION_STATUS_COMPLETED'),
          Type.Literal('WORKFLOW_EXECUTION_STATUS_FAILED'),
          Type.Literal('WORKFLOW_EXECUTION_STATUS_CANCELED'),
          Type.Literal('WORKFLOW_EXECUTION_STATUS_TERMINATED'),
          Type.Literal('WORKFLOW_EXECUTION_STATUS_CONTINUED_AS_NEW'),
          Type.Literal('WORKFLOW_EXECUTION_STATUS_TIMED_OUT'),
          Type.Literal('WORKFLOW_EXECUTION_STATUS_PAUSED'),
        ],
        {
          description:
            'Current execution status of the workflow. Typically remains WORKFLOW_EXECUTION_STATUS_RUNNING\n unless a de-dupe occurs or in specific scenarios handled within the ExecuteMultiOperation (refer to its docs).',
        },
      ),
    ),
    eagerWorkflowTask: Type.Optional(PollWorkflowTaskQueueResponseSchema),
    link: Type.Optional(LinkSchema),
  },
  { ref: 'StartWorkflowExecutionResponse' },
)

export type StartWorkflowExecutionResponse = Static<typeof StartWorkflowExecutionResponseSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description:
          'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
      }),
    ),
    details: Type.Optional(
      Type.Array(GoogleProtobufAnySchema, {
        description:
          'A list of messages that carry the error details.  There is a common set of message types for APIs to use.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const StopBatchOperationRequestSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.String({ description: 'Namespace that contains the batch operation' }),
    ),
    jobId: Type.Optional(Type.String({ description: 'Batch job id' })),
    reason: Type.Optional(Type.String({ description: 'Reason to stop a batch operation' })),
    identity: Type.Optional(Type.String({ description: 'Identity of the operator' })),
  },
  { ref: 'StopBatchOperationRequest' },
)

export type StopBatchOperationRequest = Static<typeof StopBatchOperationRequestSchema>

export const StopBatchOperationResponseSchema = Type.Object(
  {},
  { ref: 'StopBatchOperationResponse' },
)

export type StopBatchOperationResponse = Static<typeof StopBatchOperationResponseSchema>

export const TerminateActivityExecutionRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    activityId: Type.Optional(Type.String()),
    runId: Type.Optional(
      Type.String({ description: 'Activity run ID, targets the latest run if run_id is empty.' }),
    ),
    identity: Type.Optional(Type.String({ description: 'The identity of the worker/client.' })),
    requestId: Type.Optional(Type.String({ description: 'Used to de-dupe termination requests.' })),
    reason: Type.Optional(
      Type.String({
        description:
          "Reason for requesting the termination, recorded in in the activity's result failure outcome.",
      }),
    ),
  },
  { ref: 'TerminateActivityExecutionRequest' },
)

export type TerminateActivityExecutionRequest = Static<
  typeof TerminateActivityExecutionRequestSchema
>

export const TerminateActivityExecutionResponseSchema = Type.Object(
  {},
  { ref: 'TerminateActivityExecutionResponse' },
)

export type TerminateActivityExecutionResponse = Static<
  typeof TerminateActivityExecutionResponseSchema
>

export const TerminateNexusOperationExecutionRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    operationId: Type.Optional(Type.String()),
    runId: Type.Optional(
      Type.String({ description: 'Operation run ID, targets the latest run if empty.' }),
    ),
    identity: Type.Optional(
      Type.String({ description: 'The identity of the client who initiated this request.' }),
    ),
    requestId: Type.Optional(Type.String({ description: 'Used to de-dupe termination requests.' })),
    reason: Type.Optional(
      Type.String({
        description:
          "Reason for requesting the termination, recorded in the operation's result failure outcome.",
      }),
    ),
  },
  { ref: 'TerminateNexusOperationExecutionRequest' },
)

export type TerminateNexusOperationExecutionRequest = Static<
  typeof TerminateNexusOperationExecutionRequestSchema
>

export const TerminateNexusOperationExecutionResponseSchema = Type.Object(
  {},
  { ref: 'TerminateNexusOperationExecutionResponse' },
)

export type TerminateNexusOperationExecutionResponse = Static<
  typeof TerminateNexusOperationExecutionResponseSchema
>

export const TerminateWorkflowExecutionRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    workflowExecution: Type.Optional(WorkflowExecutionSchema),
    reason: Type.Optional(Type.String()),
    details: Type.Optional(PayloadsSchema),
    identity: Type.Optional(Type.String({ description: 'The identity of the worker/client' })),
    firstExecutionRunId: Type.Optional(
      Type.String({
        description:
          'If set, this call will error if the most recent (if no run id is set on\n `workflow_execution`), or specified (if it is) workflow execution is not part of the same\n execution chain as this id.',
      }),
    ),
    links: Type.Optional(
      Type.Array(LinkSchema, {
        description: 'Links to be associated with the WorkflowExecutionTerminated event.',
      }),
    ),
  },
  { ref: 'TerminateWorkflowExecutionRequest' },
)

export type TerminateWorkflowExecutionRequest = Static<
  typeof TerminateWorkflowExecutionRequestSchema
>

export const TerminateWorkflowExecutionResponseSchema = Type.Object(
  {},
  { ref: 'TerminateWorkflowExecutionResponse' },
)

export type TerminateWorkflowExecutionResponse = Static<
  typeof TerminateWorkflowExecutionResponseSchema
>

export const TriggerWorkflowRuleRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    execution: Type.Optional(WorkflowExecutionSchema),
    id: Type.Optional(Type.String()),
    spec: Type.Optional(WorkflowRuleSpecSchema),
    identity: Type.Optional(
      Type.String({ description: 'The identity of the client who initiated this request' }),
    ),
  },
  { ref: 'TriggerWorkflowRuleRequest' },
)

export type TriggerWorkflowRuleRequest = Static<typeof TriggerWorkflowRuleRequestSchema>

export const TriggerWorkflowRuleResponseSchema = Type.Object(
  {
    applied: Type.Optional(
      Type.Boolean({
        description:
          'True is the rule was applied, based on the rule conditions (predicate/visibility_query).',
      }),
    ),
  },
  { ref: 'TriggerWorkflowRuleResponse' },
)

export type TriggerWorkflowRuleResponse = Static<typeof TriggerWorkflowRuleResponseSchema>

export const UnpauseActivityExecutionRequestSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.String({ description: 'Namespace of the workflow which scheduled this activity.' }),
    ),
    workflowId: Type.Optional(
      Type.String({
        description:
          'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
      }),
    ),
    activityId: Type.Optional(Type.String({ description: 'The ID of the activity to target.' })),
    runId: Type.Optional(
      Type.String({ description: 'Run ID of the workflow or standalone activity.' }),
    ),
    identity: Type.Optional(
      Type.String({ description: 'The identity of the client who initiated this request.' }),
    ),
    resetAttempts: Type.Optional(
      Type.Boolean({ description: 'Providing this flag will also reset the number of attempts.' }),
    ),
    resetHeartbeat: Type.Optional(
      Type.Boolean({ description: 'Providing this flag will also reset the heartbeat details.' }),
    ),
    reason: Type.Optional(Type.String({ description: 'Reason to unpause the activity.' })),
    jitter: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'If set, the activity will start at a random time within the specified jitter duration.',
      }),
    ),
    resourceId: Type.Optional(
      Type.String({
        description:
          'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
      }),
    ),
  },
  { ref: 'UnpauseActivityExecutionRequest' },
)

export type UnpauseActivityExecutionRequest = Static<typeof UnpauseActivityExecutionRequestSchema>

export const UnpauseActivityExecutionResponseSchema = Type.Object(
  {},
  { ref: 'UnpauseActivityExecutionResponse' },
)

export type UnpauseActivityExecutionResponse = Static<typeof UnpauseActivityExecutionResponseSchema>

export const UnpauseActivityRequestSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.String({ description: 'Namespace of the workflow which scheduled this activity.' }),
    ),
    execution: Type.Optional(WorkflowExecutionSchema),
    identity: Type.Optional(
      Type.String({ description: 'The identity of the client who initiated this request.' }),
    ),
    id: Type.Optional(
      Type.String({ description: 'Only the activity with this ID will be unpaused.' }),
    ),
    type: Type.Optional(
      Type.String({ description: 'Unpause all running activities with of this type.' }),
    ),
    unpauseAll: Type.Optional(Type.Boolean({ description: 'Unpause all running activities.' })),
    resetAttempts: Type.Optional(
      Type.Boolean({ description: 'Providing this flag will also reset the number of attempts.' }),
    ),
    resetHeartbeat: Type.Optional(
      Type.Boolean({ description: 'Providing this flag will also reset the heartbeat details.' }),
    ),
    jitter: Type.Optional(
      Type.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'If set, the activity will start at a random time within the specified jitter duration.',
      }),
    ),
  },
  {
    ref: 'UnpauseActivityRequest',
    description: 'Deprecated. Use `UnpauseActivityExecutionRequest`.',
  },
)

export type UnpauseActivityRequest = Static<typeof UnpauseActivityRequestSchema>

export const UnpauseActivityResponseSchema = Type.Object(
  {},
  {
    ref: 'UnpauseActivityResponse',
    description: 'Deprecated. Use `UnpauseActivityExecutionResponse`.',
  },
)

export type UnpauseActivityResponse = Static<typeof UnpauseActivityResponseSchema>

export const UnpauseWorkflowExecutionRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String({ description: 'Namespace of the workflow to unpause.' })),
    workflowId: Type.Optional(
      Type.String({ description: 'ID of the workflow execution to be paused. Required.' }),
    ),
    runId: Type.Optional(
      Type.String({
        description:
          'Run ID of the workflow execution to be paused. Optional. If not provided, the current run of the workflow will be paused.',
      }),
    ),
    identity: Type.Optional(
      Type.String({ description: 'The identity of the client who initiated this request.' }),
    ),
    reason: Type.Optional(
      Type.String({ description: 'Reason to unpause the workflow execution.' }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'A unique identifier for this unpause request for idempotence. Typically UUIDv4.',
      }),
    ),
  },
  { ref: 'UnpauseWorkflowExecutionRequest' },
)

export type UnpauseWorkflowExecutionRequest = Static<typeof UnpauseWorkflowExecutionRequestSchema>

export const UnpauseWorkflowExecutionResponseSchema = Type.Object(
  {},
  {
    ref: 'UnpauseWorkflowExecutionResponse',
    description: 'Response to a successful UnpauseWorkflowExecution request.',
  },
)

export type UnpauseWorkflowExecutionResponse = Static<typeof UnpauseWorkflowExecutionResponseSchema>

export const UpdateActivityExecutionOptionsRequestSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.String({ description: 'Namespace of the workflow which scheduled this activity' }),
    ),
    workflowId: Type.Optional(
      Type.String({
        description:
          'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
      }),
    ),
    activityId: Type.Optional(Type.String({ description: 'The ID of the activity to target.' })),
    runId: Type.Optional(
      Type.String({ description: 'Run ID of the workflow or standalone activity.' }),
    ),
    identity: Type.Optional(
      Type.String({ description: 'The identity of the client who initiated this request' }),
    ),
    activityOptions: Type.Optional(ActivityOptionsSchema),
    updateMask: Type.Optional(
      Type.String({ description: 'Controls which fields from `activity_options` will be applied' }),
    ),
    restoreOriginal: Type.Optional(
      Type.Boolean({
        description:
          'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first schedule event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
      }),
    ),
    resourceId: Type.Optional(
      Type.String({
        description:
          'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
      }),
    ),
  },
  { ref: 'UpdateActivityExecutionOptionsRequest' },
)

export type UpdateActivityExecutionOptionsRequest = Static<
  typeof UpdateActivityExecutionOptionsRequestSchema
>

export const UpdateActivityExecutionOptionsResponseSchema = Type.Object(
  { activityOptions: Type.Optional(ActivityOptionsSchema) },
  { ref: 'UpdateActivityExecutionOptionsResponse' },
)

export type UpdateActivityExecutionOptionsResponse = Static<
  typeof UpdateActivityExecutionOptionsResponseSchema
>

export const UpdateActivityOptionsRequestSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.String({ description: 'Namespace of the workflow which scheduled this activity' }),
    ),
    execution: Type.Optional(WorkflowExecutionSchema),
    identity: Type.Optional(
      Type.String({ description: 'The identity of the client who initiated this request' }),
    ),
    activityOptions: Type.Optional(ActivityOptionsSchema),
    updateMask: Type.Optional(
      Type.String({ description: 'Controls which fields from `activity_options` will be applied' }),
    ),
    id: Type.Optional(Type.String({ description: 'Only activity with this ID will be updated.' })),
    type: Type.Optional(
      Type.String({ description: 'Update all running activities of this type.' }),
    ),
    matchAll: Type.Optional(Type.Boolean({ description: 'Update all running activities.' })),
    restoreOriginal: Type.Optional(
      Type.Boolean({
        description:
          'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first schedule event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
      }),
    ),
  },
  {
    ref: 'UpdateActivityOptionsRequest',
    description:
      'NOTE: keep in sync with temporal.api.batch.v1.BatchOperationUpdateActivityOptions\n Deprecated. Use `UpdateActivityExecutionOptionsRequest`.',
  },
)

export type UpdateActivityOptionsRequest = Static<typeof UpdateActivityOptionsRequestSchema>

export const UpdateActivityOptionsResponseSchema = Type.Object(
  { activityOptions: Type.Optional(ActivityOptionsSchema) },
  {
    ref: 'UpdateActivityOptionsResponse',
    description: 'Deprecated. Use `UpdateActivityExecutionOptionsResponse`.',
  },
)

export type UpdateActivityOptionsResponse = Static<typeof UpdateActivityOptionsResponseSchema>

export const UpdateNamespaceInfoSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    ownerEmail: Type.Optional(Type.String()),
    data: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A key-value map for any customized purpose.\n If data already exists on the namespace,\n this will merge with the existing key values.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('NAMESPACE_STATE_UNSPECIFIED'),
          Type.Literal('NAMESPACE_STATE_REGISTERED'),
          Type.Literal('NAMESPACE_STATE_DEPRECATED'),
          Type.Literal('NAMESPACE_STATE_DELETED'),
        ],
        {
          description:
            'New namespace state, server will reject if transition is not allowed.\n Allowed transitions are:\n  Registered -> [ Deleted | Deprecated | Handover ]\n  Handover -> [ Registered ]\n Default is NAMESPACE_STATE_UNSPECIFIED which is do not change state.',
        },
      ),
    ),
  },
  { ref: 'UpdateNamespaceInfo' },
)

export type UpdateNamespaceInfo = Static<typeof UpdateNamespaceInfoSchema>

export const UpdateNamespaceRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    updateInfo: Type.Optional(UpdateNamespaceInfoSchema),
    config: Type.Optional(NamespaceConfigSchema),
    replicationConfig: Type.Optional(NamespaceReplicationConfigSchema),
    securityToken: Type.Optional(Type.String()),
    deleteBadBinary: Type.Optional(Type.String()),
    promoteNamespace: Type.Optional(
      Type.Boolean({
        description:
          'promote local namespace to global namespace. Ignored if namespace is already global namespace.',
      }),
    ),
  },
  { ref: 'UpdateNamespaceRequest' },
)

export type UpdateNamespaceRequest = Static<typeof UpdateNamespaceRequestSchema>

export const UpdateNamespaceResponseSchema = Type.Object(
  {
    namespaceInfo: Type.Optional(NamespaceInfoSchema),
    config: Type.Optional(NamespaceConfigSchema),
    replicationConfig: Type.Optional(NamespaceReplicationConfigSchema),
    failoverVersion: Type.Optional(Type.String()),
    isGlobalNamespace: Type.Optional(Type.Boolean()),
  },
  { ref: 'UpdateNamespaceResponse' },
)

export type UpdateNamespaceResponse = Static<typeof UpdateNamespaceResponseSchema>

export const UpdateNexusEndpointRequestSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Server-generated unique endpoint ID.' })),
    version: Type.Optional(
      Type.String({ description: 'Data version for this endpoint. Must match current version.' }),
    ),
    spec: Type.Optional(EndpointSpecSchema),
  },
  { ref: 'UpdateNexusEndpointRequest' },
)

export type UpdateNexusEndpointRequest = Static<typeof UpdateNexusEndpointRequestSchema>

export const UpdateNexusEndpointResponseSchema = Type.Object(
  { endpoint: Type.Optional(EndpointSchema) },
  { ref: 'UpdateNexusEndpointResponse' },
)

export type UpdateNexusEndpointResponse = Static<typeof UpdateNexusEndpointResponseSchema>

export const UpdateRefSchema = Type.Object(
  {
    workflowExecution: Type.Optional(WorkflowExecutionSchema),
    updateId: Type.Optional(Type.String()),
  },
  {
    ref: 'UpdateRef',
    description: 'The data needed by a client to refer to a previously invoked Workflow Update.',
  },
)

export type UpdateRef = Static<typeof UpdateRefSchema>

export const UpdateScheduleRequestSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.String({ description: 'The namespace of the schedule to update.' }),
    ),
    scheduleId: Type.Optional(Type.String({ description: 'The id of the schedule to update.' })),
    schedule: Type.Optional(ScheduleSchema),
    conflictToken: Type.Optional(
      Type.String({
        description:
          'This can be the value of conflict_token from a DescribeScheduleResponse,\n which will cause this request to fail if the schedule has been modified\n between the Describe and this Update.\n If missing, the schedule will be updated unconditionally.',
      }),
    ),
    identity: Type.Optional(
      Type.String({ description: 'The identity of the client who initiated this request.' }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'A unique identifier for this update request for idempotence. Typically UUIDv4.',
      }),
    ),
    searchAttributes: Type.Optional(SearchAttributesSchema),
    memo: Type.Optional(MemoSchema),
  },
  { ref: 'UpdateScheduleRequest' },
)

export type UpdateScheduleRequest = Static<typeof UpdateScheduleRequestSchema>

export const UpdateScheduleResponseSchema = Type.Object({}, { ref: 'UpdateScheduleResponse' })

export type UpdateScheduleResponse = Static<typeof UpdateScheduleResponseSchema>

export const UpdateTaskQueueConfigRequestRateLimitUpdateSchema = Type.Object(
  {
    rateLimit: Type.Optional(RateLimitSchema),
    reason: Type.Optional(Type.String({ description: 'Reason for why the rate limit was set.' })),
  },
  { ref: 'UpdateTaskQueueConfigRequest_RateLimitUpdate' },
)

export type UpdateTaskQueueConfigRequestRateLimitUpdate = Static<
  typeof UpdateTaskQueueConfigRequestRateLimitUpdateSchema
>

export const UpdateTaskQueueConfigRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    identity: Type.Optional(Type.String()),
    taskQueue: Type.Optional(Type.String({ description: 'Selects the task queue to update.' })),
    taskQueueType: Type.Optional(
      Type.Union([
        Type.Literal('TASK_QUEUE_TYPE_UNSPECIFIED'),
        Type.Literal('TASK_QUEUE_TYPE_WORKFLOW'),
        Type.Literal('TASK_QUEUE_TYPE_ACTIVITY'),
        Type.Literal('TASK_QUEUE_TYPE_NEXUS'),
      ]),
    ),
    updateQueueRateLimit: Type.Optional(UpdateTaskQueueConfigRequestRateLimitUpdateSchema),
    updateFairnessKeyRateLimitDefault: Type.Optional(
      UpdateTaskQueueConfigRequestRateLimitUpdateSchema,
    ),
    setFairnessWeightOverrides: Type.Optional(
      Type.Record(Type.String(), Type.Number(), {
        description:
          'If set, overrides the fairness weight for each specified fairness key.\n Fairness keys not listed in this map will keep their existing overrides (if any).',
      }),
    ),
    unsetFairnessWeightOverrides: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'If set, removes any existing fairness weight overrides for each specified fairness key.\n Fairness weights for corresponding keys fall back to the values set during task creation (if any),\n or to the default weight of 1.0.',
      }),
    ),
  },
  { ref: 'UpdateTaskQueueConfigRequest' },
)

export type UpdateTaskQueueConfigRequest = Static<typeof UpdateTaskQueueConfigRequestSchema>

export const UpdateTaskQueueConfigResponseSchema = Type.Object(
  { config: Type.Optional(TaskQueueConfigSchema) },
  { ref: 'UpdateTaskQueueConfigResponse' },
)

export type UpdateTaskQueueConfigResponse = Static<typeof UpdateTaskQueueConfigResponseSchema>

export const UpdateWorkerConfigRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String({ description: 'Namespace this worker belongs to.' })),
    identity: Type.Optional(
      Type.String({ description: 'The identity of the client who initiated this request.' }),
    ),
    reason: Type.Optional(
      Type.String({
        description: 'Reason for sending worker command, can be used for audit purpose.',
      }),
    ),
    workerConfig: Type.Optional(WorkerConfigSchema),
    updateMask: Type.Optional(
      Type.String({ description: 'Controls which fields from `worker_config` will be applied' }),
    ),
    selector: Type.Optional(WorkerSelectorSchema),
    resourceId: Type.Optional(
      Type.String({ description: 'Resource ID for routing. Contains the worker grouping key.' }),
    ),
  },
  { ref: 'UpdateWorkerConfigRequest' },
)

export type UpdateWorkerConfigRequest = Static<typeof UpdateWorkerConfigRequestSchema>

export const UpdateWorkerConfigResponseSchema = Type.Object(
  { workerConfig: Type.Optional(WorkerConfigSchema) },
  { ref: 'UpdateWorkerConfigResponse' },
)

export type UpdateWorkerConfigResponse = Static<typeof UpdateWorkerConfigResponseSchema>

export const UpdateWorkerDeploymentVersionComputeConfigRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    deploymentVersion: Type.Optional(WorkerDeploymentVersionSchema),
    computeConfigScalingGroups: Type.Optional(
      Type.Record(Type.String(), ComputeConfigScalingGroupUpdateSchema, {
        description:
          'Optional. Contains the compute config scaling groups to add or update for the Worker\n Deployment.',
      }),
    ),
    removeComputeConfigScalingGroups: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. Contains the compute config scaling groups to remove from the Worker Deployment.',
      }),
    ),
    identity: Type.Optional(
      Type.String({
        description: 'Optional. The identity of the client who initiated this request.',
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'A unique identifier for this create request for idempotence. Typically UUIDv4.\n If a second request with the same ID is recieved, it is considered a successful no-op.\n Retrying with a different request ID for the same deployment name + build ID is an error.',
      }),
    ),
  },
  {
    ref: 'UpdateWorkerDeploymentVersionComputeConfigRequest',
    description: 'Used to update the compute config of a Worker Deployment Version.',
  },
)

export type UpdateWorkerDeploymentVersionComputeConfigRequest = Static<
  typeof UpdateWorkerDeploymentVersionComputeConfigRequestSchema
>

export const UpdateWorkerDeploymentVersionComputeConfigResponseSchema = Type.Object(
  {},
  { ref: 'UpdateWorkerDeploymentVersionComputeConfigResponse' },
)

export type UpdateWorkerDeploymentVersionComputeConfigResponse = Static<
  typeof UpdateWorkerDeploymentVersionComputeConfigResponseSchema
>

export const UpdateWorkerDeploymentVersionMetadataRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    version: Type.Optional(Type.String({ description: 'Deprecated. Use `deployment_version`.' })),
    deploymentVersion: Type.Optional(WorkerDeploymentVersionSchema),
    upsertEntries: Type.Optional(Type.Record(Type.String(), PayloadSchema)),
    removeEntries: Type.Optional(
      Type.Array(Type.String(), { description: 'List of keys to remove from the metadata.' }),
    ),
    identity: Type.Optional(
      Type.String({
        description: 'Optional. The identity of the client who initiated this request.',
      }),
    ),
  },
  {
    ref: 'UpdateWorkerDeploymentVersionMetadataRequest',
    description: 'Used to update the user-defined metadata of a Worker Deployment Version.',
  },
)

export type UpdateWorkerDeploymentVersionMetadataRequest = Static<
  typeof UpdateWorkerDeploymentVersionMetadataRequestSchema
>

export const UpdateWorkerDeploymentVersionMetadataResponseSchema = Type.Object(
  { metadata: Type.Optional(VersionMetadataSchema) },
  { ref: 'UpdateWorkerDeploymentVersionMetadataResponse' },
)

export type UpdateWorkerDeploymentVersionMetadataResponse = Static<
  typeof UpdateWorkerDeploymentVersionMetadataResponseSchema
>

export const UpdateWorkflowExecutionOptionsRequestSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.String({ description: 'The namespace name of the target Workflow.' }),
    ),
    workflowExecution: Type.Optional(WorkflowExecutionSchema),
    workflowExecutionOptions: Type.Optional(WorkflowExecutionOptionsSchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'Controls which fields from `workflow_execution_options` will be applied.\n To unset a field, set it to null and use the update mask to indicate that it should be mutated.',
      }),
    ),
    identity: Type.Optional(
      Type.String({
        description: 'Optional. The identity of the client who initiated this request.',
      }),
    ),
  },
  {
    ref: 'UpdateWorkflowExecutionOptionsRequest',
    description:
      'Keep the parameters in sync with:\n   - temporal.api.batch.v1.BatchOperationUpdateWorkflowExecutionOptions.\n   - temporal.api.workflow.v1.PostResetOperation.UpdateWorkflowOptions.',
  },
)

export type UpdateWorkflowExecutionOptionsRequest = Static<
  typeof UpdateWorkflowExecutionOptionsRequestSchema
>

export const UpdateWorkflowExecutionOptionsResponseSchema = Type.Object(
  { workflowExecutionOptions: Type.Optional(WorkflowExecutionOptionsSchema) },
  { ref: 'UpdateWorkflowExecutionOptionsResponse' },
)

export type UpdateWorkflowExecutionOptionsResponse = Static<
  typeof UpdateWorkflowExecutionOptionsResponseSchema
>

export const WaitPolicySchema = Type.Object(
  {
    lifecycleStage: Type.Optional(
      Type.Union(
        [
          Type.Literal('UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_UNSPECIFIED'),
          Type.Literal('UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ADMITTED'),
          Type.Literal('UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ACCEPTED'),
          Type.Literal('UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_COMPLETED'),
        ],
        {
          description:
            'Indicates the Update lifecycle stage that the Update must reach before\n API call is returned.\n NOTE: This field works together with API call timeout which is limited by\n server timeout (maximum wait time). If server timeout is expired before\n user specified timeout, API call returns even if specified stage is not reached.',
        },
      ),
    ),
  },
  { ref: 'WaitPolicy', description: "Specifies client's intent to wait for Update results." },
)

export type WaitPolicy = Static<typeof WaitPolicySchema>

export const UpdateWorkflowExecutionRequestSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.String({ description: 'The namespace name of the target Workflow.' }),
    ),
    workflowExecution: Type.Optional(WorkflowExecutionSchema),
    firstExecutionRunId: Type.Optional(
      Type.String({
        description:
          'If set, this call will error if the most recent (if no Run Id is set on\n `workflow_execution`), or specified (if it is) Workflow Execution is not\n part of the same execution chain as this Id.',
      }),
    ),
    waitPolicy: Type.Optional(WaitPolicySchema),
    request: Type.Optional(RequestSchema),
  },
  {
    ref: 'UpdateWorkflowExecutionRequest',
    description:
      "(-- api-linter: core::0134=disabled\n     aip.dev/not-precedent: Update RPCs don't follow Google API format. --)",
  },
)

export type UpdateWorkflowExecutionRequest = Static<typeof UpdateWorkflowExecutionRequestSchema>

export const UpdateWorkflowExecutionResponseSchema = Type.Object(
  {
    updateRef: Type.Optional(UpdateRefSchema),
    outcome: Type.Optional(OutcomeSchema),
    stage: Type.Optional(
      Type.Union(
        [
          Type.Literal('UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_UNSPECIFIED'),
          Type.Literal('UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ADMITTED'),
          Type.Literal('UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ACCEPTED'),
          Type.Literal('UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_COMPLETED'),
        ],
        {
          description:
            "The most advanced lifecycle stage that the Update is known to have\n reached, where lifecycle stages are ordered\n UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_UNSPECIFIED <\n UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ADMITTED <\n UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ACCEPTED <\n UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_COMPLETED.\n UNSPECIFIED will be returned if and only if the server's maximum wait\n time was reached before the Update reached the stage specified in the\n request WaitPolicy, and before the context deadline expired; clients may\n may then retry the call as needed.",
        },
      ),
    ),
  },
  { ref: 'UpdateWorkflowExecutionResponse' },
)

export type UpdateWorkflowExecutionResponse = Static<typeof UpdateWorkflowExecutionResponseSchema>

export const ValidateWorkerDeploymentVersionComputeConfigRequestSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String()),
    deploymentVersion: Type.Optional(WorkerDeploymentVersionSchema),
    computeConfigScalingGroups: Type.Optional(
      Type.Record(Type.String(), ComputeConfigScalingGroupUpdateSchema, {
        description:
          'Optional. Contains the compute config scaling groups to add or update for the Worker\n Deployment.',
      }),
    ),
    removeComputeConfigScalingGroups: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. Contains the compute config scaling groups to remove from the Worker Deployment.',
      }),
    ),
    identity: Type.Optional(
      Type.String({
        description: 'Optional. The identity of the client who initiated this request.',
      }),
    ),
  },
  {
    ref: 'ValidateWorkerDeploymentVersionComputeConfigRequest',
    description:
      'Used to validate the compute config without attaching it to a Worker Deployment Version.',
  },
)

export type ValidateWorkerDeploymentVersionComputeConfigRequest = Static<
  typeof ValidateWorkerDeploymentVersionComputeConfigRequestSchema
>

export const ValidateWorkerDeploymentVersionComputeConfigResponseSchema = Type.Object(
  {},
  { ref: 'ValidateWorkerDeploymentVersionComputeConfigResponse' },
)

export type ValidateWorkerDeploymentVersionComputeConfigResponse = Static<
  typeof ValidateWorkerDeploymentVersionComputeConfigResponseSchema
>
