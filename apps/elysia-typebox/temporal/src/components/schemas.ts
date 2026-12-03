import { t } from 'elysia'

export const ActivityTypeSchema = t.Object(
  { name: t.Optional(t.String()) },
  {
    description:
      'Represents the identifier used by a activity author to define the activity. Typically, the\n name of a function. This is sometimes referred to as the activity\'s "name"',
  },
)

export const RetryPolicySchema = t.Object(
  {
    initialInterval: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Interval of the first retry. If retryBackoffCoefficient is 1.0 then it is used for all retries.',
      }),
    ),
    backoffCoefficient: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Coefficient used to calculate the next retry interval.\n The next retry interval is previous interval multiplied by the coefficient.\n Must be 1 or larger.',
      }),
    ),
    maximumInterval: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Maximum interval between retries. Exponential backoff leads to interval increase.\n This value is the cap of the increase. Default is 100x of the initial interval.',
      }),
    ),
    maximumAttempts: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum number of attempts. When exceeded the retries stop even if not expired yet.\n 1 disables retries. 0 means unlimited (up to the timeouts)',
      }),
    ),
    nonRetryableErrorTypes: t.Optional(
      t.Array(t.String(), {
        description:
          'Non-Retryable errors types. Will stop retrying if the error type matches this list. Note that\n this is not a substring match, the error *type* (not message) must match exactly.',
      }),
    ),
  },
  { description: 'How retries ought to be handled, usable by both workflows and activities' },
)

export const PayloadSchema = t.Unknown()

export const PayloadsSchema = t.Object(
  { payloads: t.Optional(t.Array(PayloadSchema)) },
  { description: 'See `Payload`' },
)

export const ApplicationFailureInfoSchema = t.Object({
  type: t.Optional(t.String()),
  nonRetryable: t.Optional(t.Boolean()),
  details: t.Optional(PayloadsSchema),
  nextRetryDelay: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description:
        'next_retry_delay can be used by the client to override the activity\n retry interval calculated by the retry policy. Retry attempts will\n still be subject to the maximum retries limit and total time limit\n defined by the policy.',
    }),
  ),
  category: t.Optional(
    t.UnionEnum(['APPLICATION_ERROR_CATEGORY_UNSPECIFIED', 'APPLICATION_ERROR_CATEGORY_BENIGN'], {
      default: undefined,
    }),
  ),
})

export const TimeoutFailureInfoSchema = t.Object({
  timeoutType: t.Optional(
    t.UnionEnum(
      [
        'TIMEOUT_TYPE_UNSPECIFIED',
        'TIMEOUT_TYPE_START_TO_CLOSE',
        'TIMEOUT_TYPE_SCHEDULE_TO_START',
        'TIMEOUT_TYPE_SCHEDULE_TO_CLOSE',
        'TIMEOUT_TYPE_HEARTBEAT',
      ],
      { default: undefined },
    ),
  ),
  lastHeartbeatDetails: t.Optional(PayloadsSchema),
})

export const CanceledFailureInfoSchema = t.Object({
  details: t.Optional(PayloadsSchema),
  identity: t.Optional(
    t.String({
      description: 'The identity of the worker or client that requested the cancellation.',
    }),
  ),
})

export const TerminatedFailureInfoSchema = t.Object({
  identity: t.Optional(
    t.String({
      description: 'The identity of the worker or client that requested the termination.',
    }),
  ),
})

export const ServerFailureInfoSchema = t.Object({ nonRetryable: t.Optional(t.Boolean()) })

export const ResetWorkflowFailureInfoSchema = t.Object({
  lastHeartbeatDetails: t.Optional(PayloadsSchema),
})

export const ActivityFailureInfoSchema = t.Object({
  scheduledEventId: t.Optional(t.String()),
  startedEventId: t.Optional(t.String()),
  identity: t.Optional(t.String()),
  activityType: t.Optional(ActivityTypeSchema),
  activityId: t.Optional(t.String()),
  retryState: t.Optional(
    t.UnionEnum(
      [
        'RETRY_STATE_UNSPECIFIED',
        'RETRY_STATE_IN_PROGRESS',
        'RETRY_STATE_NON_RETRYABLE_FAILURE',
        'RETRY_STATE_TIMEOUT',
        'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
        'RETRY_STATE_RETRY_POLICY_NOT_SET',
        'RETRY_STATE_INTERNAL_SERVER_ERROR',
        'RETRY_STATE_CANCEL_REQUESTED',
      ],
      { default: undefined },
    ),
  ),
})

export const WorkflowExecutionSchema = t.Object(
  { workflowId: t.Optional(t.String()), runId: t.Optional(t.String()) },
  {
    description:
      'Identifies a specific workflow within a namespace. Practically speaking, because run_id is a\n uuid, a workflow execution is globally unique. Note that many commands allow specifying an empty\n run id as a way of saying "target the latest run of the workflow".',
  },
)

export const WorkflowTypeSchema = t.Object(
  { name: t.Optional(t.String()) },
  {
    description:
      'Represents the identifier used by a workflow author to define the workflow. Typically, the\n name of a function. This is sometimes referred to as the workflow\'s "name"',
  },
)

export const ChildWorkflowExecutionFailureInfoSchema = t.Object({
  namespace: t.Optional(t.String()),
  workflowExecution: t.Optional(WorkflowExecutionSchema),
  workflowType: t.Optional(WorkflowTypeSchema),
  initiatedEventId: t.Optional(t.String()),
  startedEventId: t.Optional(t.String()),
  retryState: t.Optional(
    t.UnionEnum(
      [
        'RETRY_STATE_UNSPECIFIED',
        'RETRY_STATE_IN_PROGRESS',
        'RETRY_STATE_NON_RETRYABLE_FAILURE',
        'RETRY_STATE_TIMEOUT',
        'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
        'RETRY_STATE_RETRY_POLICY_NOT_SET',
        'RETRY_STATE_INTERNAL_SERVER_ERROR',
        'RETRY_STATE_CANCEL_REQUESTED',
      ],
      { default: undefined },
    ),
  ),
})

export const NexusOperationFailureInfoSchema = t.Object(
  {
    scheduledEventId: t.Optional(
      t.String({ description: 'The NexusOperationScheduled event ID.' }),
    ),
    endpoint: t.Optional(t.String({ description: 'Endpoint name.' })),
    service: t.Optional(t.String({ description: 'Service name.' })),
    operation: t.Optional(t.String({ description: 'Operation name.' })),
    operationId: t.Optional(
      t.String({
        description:
          'Operation ID - may be empty if the operation completed synchronously.\n\n Deprecated. Renamed to operation_token.',
      }),
    ),
    operationToken: t.Optional(
      t.String({
        description: 'Operation token - may be empty if the operation completed synchronously.',
      }),
    ),
  },
  {
    description:
      'Representation of the Temporal SDK NexusOperationError object that is returned to workflow callers.',
  },
)

export const NexusHandlerFailureInfoSchema = t.Object({
  type: t.Optional(
    t.String({
      description:
        'The Nexus error type as defined in the spec:\n https://github.com/nexus-rpc/api/blob/main/SPEC.md#predefined-handler-errors.',
    }),
  ),
  retryBehavior: t.Optional(
    t.UnionEnum(
      [
        'NEXUS_HANDLER_ERROR_RETRY_BEHAVIOR_UNSPECIFIED',
        'NEXUS_HANDLER_ERROR_RETRY_BEHAVIOR_RETRYABLE',
        'NEXUS_HANDLER_ERROR_RETRY_BEHAVIOR_NON_RETRYABLE',
      ],
      {
        description:
          'Retry behavior, defaults to the retry behavior of the error type as defined in the spec.',
        default: undefined,
      },
    ),
  ),
})

export const FailureSchema = t.Recursive((Self) =>
  t.Object({
    message: t.Optional(t.String()),
    source: t.Optional(
      t.String({
        description:
          'The source this Failure originated in, e.g. TypeScriptSDK / JavaSDK\n In some SDKs this is used to rehydrate the stack trace into an exception object.',
      }),
    ),
    stackTrace: t.Optional(t.String()),
    encodedAttributes: t.Optional(PayloadSchema),
    cause: t.Optional(Self),
    applicationFailureInfo: t.Optional(ApplicationFailureInfoSchema),
    timeoutFailureInfo: t.Optional(TimeoutFailureInfoSchema),
    canceledFailureInfo: t.Optional(CanceledFailureInfoSchema),
    terminatedFailureInfo: t.Optional(TerminatedFailureInfoSchema),
    serverFailureInfo: t.Optional(ServerFailureInfoSchema),
    resetWorkflowFailureInfo: t.Optional(ResetWorkflowFailureInfoSchema),
    activityFailureInfo: t.Optional(ActivityFailureInfoSchema),
    childWorkflowExecutionFailureInfo: t.Optional(ChildWorkflowExecutionFailureInfoSchema),
    nexusOperationExecutionFailureInfo: t.Optional(NexusOperationFailureInfoSchema),
    nexusHandlerFailureInfo: t.Optional(NexusHandlerFailureInfoSchema),
  }),
)

export const WorkerDeploymentVersionSchema = t.Object(
  {
    buildId: t.Optional(
      t.String({
        description:
          'A unique identifier for this Version within the Deployment it is a part of.\n Not necessarily unique within the namespace.\n The combination of `deployment_name` and `build_id` uniquely identifies this\n Version within the namespace, because Deployment names are unique within a namespace.',
      }),
    ),
    deploymentName: t.Optional(
      t.String({ description: 'Identifies the Worker Deployment this Version is part of.' }),
    ),
  },
  {
    description:
      'A Worker Deployment Version (Version, for short) represents a\n version of workers within a Worker Deployment. (see documentation of WorkerDeploymentVersionInfo)\n Version records are created in Temporal server automatically when their\n first poller arrives to the server.\n Experimental. Worker Deployment Versions are experimental and might significantly change in the future.',
  },
)

export const PrioritySchema = t.Object(
  {
    priorityKey: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Priority key is a positive integer from 1 to n, where smaller integers\n correspond to higher priorities (tasks run sooner). In general, tasks in\n a queue should be processed in close to priority order, although small\n deviations are possible.\n\n The maximum priority value (minimum priority) is determined by server\n configuration, and defaults to 5.\n\n If priority is not present (or zero), then the effective priority will be\n the default priority, which is calculated by (min+max)/2. With the\n default max of 5, and min of 1, that comes out to 3.',
      }),
    ),
    fairnessKey: t.Optional(
      t.String({
        description:
          'Fairness key is a short string that\'s used as a key for a fairness\n balancing mechanism. It may correspond to a tenant id, or to a fixed\n string like "high" or "low". The default is the empty string.\n\n The fairness mechanism attempts to dispatch tasks for a given key in\n proportion to its weight. For example, using a thousand distinct tenant\n ids, each with a weight of 1.0 (the default) will result in each tenant\n getting a roughly equal share of task dispatch throughput.\n\n (Note: this does not imply equal share of worker capacity! Fairness\n decisions are made based on queue statistics, not\n current worker load.)\n\n As another example, using keys "high" and "low" with weight 9.0 and 1.0\n respectively will prefer dispatching "high" tasks over "low" tasks at a\n 9:1 ratio, while allowing either key to use all worker capacity if the\n other is not present.\n\n All fairness mechanisms, including rate limits, are best-effort and\n probabilistic. The results may not match what a "perfect" algorithm with\n infinite resources would produce. The more unique keys are used, the less\n accurate the results will be.\n\n Fairness keys are limited to 64 bytes.',
      }),
    ),
    fairnessWeight: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Fairness weight for a task can come from multiple sources for\n flexibility. From highest to lowest precedence:\n 1. Weights for a small set of keys can be overridden in task queue\n    configuration with an API.\n 2. It can be attached to the workflow/activity in this field.\n 3. The default weight of 1.0 will be used.\n\n Weight values are clamped to the range [0.001, 1000].',
      }),
    ),
  },
  {
    description:
      'Priority contains metadata that controls relative ordering of task processing\n when tasks are backed up in a queue. Initially, Priority will be used in\n matching (workflow and activity) task queues. Later it may be used in history\n task queues and in rate limiting decisions.\n\n Priority is attached to workflows and activities. By default, activities\n inherit Priority from the workflow that created them, but may override fields\n when an activity is started or modified.\n\n Despite being named "Priority", this message also contains fields that\n control "fairness" mechanisms.\n\n For all fields, the field not present or equal to zero/empty string means to\n inherit the value from the calling workflow, or if there is no calling\n workflow, then use the default value.\n\n For all fields other than fairness_key, the zero value isn\'t meaningful so\n there\'s no confusion between inherit/default and a meaningful value. For\n fairness_key, the empty string will be interpreted as "inherit". This means\n that if a workflow has a non-empty fairness key, you can\'t override the\n fairness key of its activity to the empty string.\n\n The overall semantics of Priority are:\n 1. First, consider "priority": higher priority (lower number) goes first.\n 2. Then, consider fairness: try to dispatch tasks for different fairness keys\n    in proportion to their weight.\n\n Applications may use any subset of mechanisms that are useful to them and\n leave the other fields to use default values.\n\n Not all queues in the system may support the "full" semantics of all priority\n fields. (Currently only support in matching task queues is planned.)',
  },
)

export const SearchAttributesSchema = t.Object(
  { indexedFields: t.Optional(t.Record(t.String(), PayloadSchema)) },
  {
    description:
      'A user-defined set of *indexed* fields that are used/exposed when listing/searching workflows.\n The payload is not serialized in a user-defined way.',
  },
)

export const HeaderSchema = t.Object(
  { fields: t.Optional(t.Record(t.String(), PayloadSchema)) },
  {
    description:
      'Contains metadata that can be attached to a variety of requests, like starting a workflow, and\n can be propagated between, for example, workflows and activities.',
  },
)

export const UserMetadataSchema = t.Object(
  { summary: t.Optional(PayloadSchema), details: t.Optional(PayloadSchema) },
  { description: 'Information a user can set, often for use by user interfaces.' },
)

export const WorkflowEventEventReferenceSchema = t.Object(
  {
    eventId: t.Optional(t.String()),
    eventType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
  },
  { description: 'EventReference is a direct reference to a history event through the event ID.' },
)

export const WorkflowEventRequestIdReferenceSchema = t.Object(
  {
    requestId: t.Optional(t.String()),
    eventType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
  },
  {
    description:
      'RequestIdReference is a indirect reference to a history event through the request ID.',
  },
)

export const LinkWorkflowEventSchema = t.Object({
  namespace: t.Optional(t.String()),
  workflowId: t.Optional(t.String()),
  runId: t.Optional(t.String()),
  eventRef: t.Optional(WorkflowEventEventReferenceSchema),
  requestIdRef: t.Optional(WorkflowEventRequestIdReferenceSchema),
})

export const LinkBatchJobSchema = t.Object(
  { jobId: t.Optional(t.String()) },
  {
    description:
      'A link to a built-in batch job.\n Batch jobs can be used to perform operations on a set of workflows (e.g. terminate, signal, cancel, etc).\n This link can be put on workflow history events generated by actions taken by a batch job.',
  },
)

export const LinkActivitySchema = t.Object(
  {
    namespace: t.Optional(t.String()),
    activityId: t.Optional(t.String()),
    runId: t.Optional(t.String()),
  },
  { description: 'A link to an activity.' },
)

export const LinkNexusOperationSchema = t.Object(
  {
    namespace: t.Optional(t.String()),
    operationId: t.Optional(t.String()),
    runId: t.Optional(t.String()),
  },
  { description: 'A link to a standalone Nexus operation.' },
)

export const LinkSchema = t.Object(
  {
    workflowEvent: t.Optional(LinkWorkflowEventSchema),
    batchJob: t.Optional(LinkBatchJobSchema),
    activity: t.Optional(LinkActivitySchema),
    nexusOperation: t.Optional(LinkNexusOperationSchema),
  },
  {
    description:
      'Link can be associated with history events. It might contain information about an external entity\n related to the history event. For example, workflow A makes a Nexus call that starts workflow B:\n in this case, a history event in workflow A could contain a Link to the workflow started event in\n workflow B, and vice-versa.',
  },
)

export const ActivityExecutionInfoSchema = t.Object(
  {
    activityId: t.Optional(
      t.String({
        description:
          'Unique identifier of this activity within its namespace along with run ID (below).',
      }),
    ),
    runId: t.Optional(t.String()),
    activityType: t.Optional(ActivityTypeSchema),
    status: t.Optional(
      t.UnionEnum(
        [
          'ACTIVITY_EXECUTION_STATUS_UNSPECIFIED',
          'ACTIVITY_EXECUTION_STATUS_RUNNING',
          'ACTIVITY_EXECUTION_STATUS_COMPLETED',
          'ACTIVITY_EXECUTION_STATUS_FAILED',
          'ACTIVITY_EXECUTION_STATUS_CANCELED',
          'ACTIVITY_EXECUTION_STATUS_TERMINATED',
          'ACTIVITY_EXECUTION_STATUS_TIMED_OUT',
        ],
        {
          description:
            'A general status for this activity, indicates whether it is currently running or in one of the terminal statuses.',
          default: undefined,
        },
      ),
    ),
    runState: t.Optional(
      t.UnionEnum(
        [
          'PENDING_ACTIVITY_STATE_UNSPECIFIED',
          'PENDING_ACTIVITY_STATE_SCHEDULED',
          'PENDING_ACTIVITY_STATE_STARTED',
          'PENDING_ACTIVITY_STATE_CANCEL_REQUESTED',
          'PENDING_ACTIVITY_STATE_PAUSED',
          'PENDING_ACTIVITY_STATE_PAUSE_REQUESTED',
        ],
        {
          description: 'More detailed breakdown of ACTIVITY_EXECUTION_STATUS_RUNNING.',
          default: undefined,
        },
      ),
    ),
    taskQueue: t.Optional(t.String()),
    scheduleToCloseTimeout: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    scheduleToStartTimeout: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout`.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    startToCloseTimeout: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Maximum time a single activity attempt is allowed to execute after being picked up by a worker. This\n timeout is always retryable.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    heartbeatTimeout: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Maximum permitted time between successful worker heartbeats.',
      }),
    ),
    retryPolicy: t.Optional(RetryPolicySchema),
    heartbeatDetails: t.Optional(PayloadsSchema),
    lastHeartbeatTime: t.Optional(t.Date({ description: 'Time the last heartbeat was recorded.' })),
    lastStartedTime: t.Optional(t.Date({ description: 'Time the last attempt was started.' })),
    attempt: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The attempt this activity is currently on. Incremented each time a new attempt is scheduled.',
      }),
    ),
    executionDuration: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'How long this activity has been running for, including all attempts and backoff between attempts.',
      }),
    ),
    scheduleTime: t.Optional(
      t.Date({
        description:
          'Time the activity was originally scheduled via a StartActivityExecution request.',
      }),
    ),
    expirationTime: t.Optional(
      t.Date({ description: 'Scheduled time + schedule to close timeout.' }),
    ),
    closeTime: t.Optional(
      t.Date({ description: 'Time when the activity transitioned to a closed state.' }),
    ),
    lastFailure: t.Optional(FailureSchema),
    lastWorkerIdentity: t.Optional(t.String()),
    currentRetryInterval: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Time from the last attempt failure to the next activity retry.\n If the activity is currently running, this represents the next retry interval in case the attempt fails.\n If activity is currently backing off between attempt, this represents the current retry interval.\n If there is no next retry allowed, this field will be null.\n This interval is typically calculated from the specified retry policy, but may be modified if an activity fails\n with a retryable application failure specifying a retry delay.',
      }),
    ),
    lastAttemptCompleteTime: t.Optional(
      t.Date({
        description:
          'The time when the last activity attempt completed. If activity has not been completed yet, it will be null.',
      }),
    ),
    nextAttemptScheduleTime: t.Optional(
      t.Date({
        description:
          'The time when the next activity attempt will be scheduled.\n If activity is currently scheduled or started, this field will be null.',
      }),
    ),
    lastDeploymentVersion: t.Optional(WorkerDeploymentVersionSchema),
    priority: t.Optional(PrioritySchema),
    stateTransitionCount: t.Optional(
      t.String({
        description: "Incremented each time the activity's state is mutated in persistence.",
      }),
    ),
    stateSizeBytes: t.Optional(
      t.String({ description: 'Updated once on scheduled and once on terminal status.' }),
    ),
    searchAttributes: t.Optional(SearchAttributesSchema),
    header: t.Optional(HeaderSchema),
    userMetadata: t.Optional(UserMetadataSchema),
    canceledReason: t.Optional(
      t.String({ description: 'Set if activity cancelation was requested.' }),
    ),
    links: t.Optional(
      t.Array(LinkSchema, {
        description: 'Links to related entities, such as the entity that started this activity.',
      }),
    ),
    totalHeartbeatCount: t.Optional(
      t.String({
        description:
          'Total number of heartbeats recorded across all attempts of this activity, including retries.',
      }),
    ),
  },
  { description: 'Information about a standalone activity.' },
)

export const ActivityExecutionListInfoSchema = t.Object(
  {
    activityId: t.Optional(
      t.String({
        description:
          'A unique identifier of this activity within its namespace along with run ID (below).',
      }),
    ),
    runId: t.Optional(t.String({ description: 'The run ID of the standalone activity.' })),
    activityType: t.Optional(ActivityTypeSchema),
    scheduleTime: t.Optional(
      t.Date({
        description:
          'Time the activity was originally scheduled via a StartActivityExecution request.',
      }),
    ),
    closeTime: t.Optional(
      t.Date({
        description:
          'If the activity is in a terminal status, this field represents the time the activity transitioned to that status.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(
        [
          'ACTIVITY_EXECUTION_STATUS_UNSPECIFIED',
          'ACTIVITY_EXECUTION_STATUS_RUNNING',
          'ACTIVITY_EXECUTION_STATUS_COMPLETED',
          'ACTIVITY_EXECUTION_STATUS_FAILED',
          'ACTIVITY_EXECUTION_STATUS_CANCELED',
          'ACTIVITY_EXECUTION_STATUS_TERMINATED',
          'ACTIVITY_EXECUTION_STATUS_TIMED_OUT',
        ],
        {
          description:
            'Only scheduled and terminal statuses appear here. More detailed information in PendingActivityInfo but not\n available in the list response.',
          default: undefined,
        },
      ),
    ),
    searchAttributes: t.Optional(SearchAttributesSchema),
    taskQueue: t.Optional(
      t.String({
        description:
          'The task queue this activity was scheduled on when it was originally started, updated on activity options update.',
      }),
    ),
    stateTransitionCount: t.Optional(t.String({ description: 'Updated on terminal status.' })),
    stateSizeBytes: t.Optional(
      t.String({ description: 'Updated once on scheduled and once on terminal status.' }),
    ),
    executionDuration: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'The difference between close time and scheduled time.\n This field is only populated if the activity is closed.',
      }),
    ),
  },
  {
    description:
      'Limited activity information returned in the list response.\n When adding fields here, ensure that it is also present in ActivityExecutionInfo (note that it\n may already be present in ActivityExecutionInfo but not at the top-level).',
  },
)

export const ActivityExecutionOutcomeSchema = t.Object(
  { result: t.Optional(PayloadsSchema), failure: t.Optional(FailureSchema) },
  {
    description:
      'The outcome of a completed activity execution: either a successful result or a failure.',
  },
)

export const TaskQueueSchema = t.Object(
  {
    name: t.Optional(t.String()),
    kind: t.Optional(
      t.UnionEnum(
        [
          'TASK_QUEUE_KIND_UNSPECIFIED',
          'TASK_QUEUE_KIND_NORMAL',
          'TASK_QUEUE_KIND_STICKY',
          'TASK_QUEUE_KIND_WORKER_COMMANDS',
        ],
        { description: 'Default: TASK_QUEUE_KIND_NORMAL.', default: undefined },
      ),
    ),
    normalName: t.Optional(
      t.String({
        description:
          'Iff kind == TASK_QUEUE_KIND_STICKY, then this field contains the name of\n the normal task queue that the sticky worker is running on.',
      }),
    ),
  },
  { description: 'See https://docs.temporal.io/docs/concepts/task-queues/' },
)

export const ActivityOptionsSchema = t.Object({
  taskQueue: t.Optional(TaskQueueSchema),
  scheduleToCloseTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description:
        'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted. Either this or `start_to_close_timeout` must be specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  scheduleToStartTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description:
        'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout` or workflow execution timeout if not\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  startToCloseTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description:
        'Maximum time an activity is allowed to execute after being picked up by a worker. This\n timeout is always retryable. Either this or `schedule_to_close_timeout` must be\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  heartbeatTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description: 'Maximum permitted time between successful worker heartbeats.',
    }),
  ),
  retryPolicy: t.Optional(RetryPolicySchema),
  priority: t.Optional(PrioritySchema),
})

export const ActivityPropertiesModifiedExternallyEventAttributesSchema = t.Object({
  scheduledEventId: t.Optional(
    t.String({
      description:
        'The id of the `ACTIVITY_TASK_SCHEDULED` event this modification corresponds to.',
    }),
  ),
  newRetryPolicy: t.Optional(RetryPolicySchema),
})

export const ActivityTaskCancelRequestedEventAttributesSchema = t.Object({
  scheduledEventId: t.Optional(
    t.String({
      description:
        'The id of the `ACTIVITY_TASK_SCHEDULED` event this cancel request corresponds to',
    }),
  ),
  workflowTaskCompletedEventId: t.Optional(
    t.String({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
})

export const WorkerVersionStampSchema = t.Object(
  {
    buildId: t.Optional(
      t.String({
        description:
          'An opaque whole-worker identifier. Replaces the deprecated `binary_checksum` field when this\n message is included in requests which previously used that.',
      }),
    ),
    useVersioning: t.Optional(
      t.Boolean({
        description:
          'If set, the worker is opting in to worker versioning. Otherwise, this is used only as a\n marker for workflow reset points and the BuildIDs search attribute.',
      }),
    ),
  },
  {
    description:
      'Deprecated. This message is replaced with `Deployment` and `VersioningBehavior`.\n Identifies the version(s) of a worker that processed a task',
  },
)

export const ActivityTaskCanceledEventAttributesSchema = t.Object({
  details: t.Optional(PayloadsSchema),
  latestCancelRequestedEventId: t.Optional(
    t.String({
      description:
        'id of the most recent `ACTIVITY_TASK_CANCEL_REQUESTED` event which refers to the same\n activity',
    }),
  ),
  scheduledEventId: t.Optional(
    t.String({
      description:
        'The id of the `ACTIVITY_TASK_SCHEDULED` event this cancel confirmation corresponds to',
    }),
  ),
  startedEventId: t.Optional(
    t.String({
      description:
        'The id of the `ACTIVITY_TASK_STARTED` event this cancel confirmation corresponds to',
    }),
  ),
  identity: t.Optional(t.String({ description: 'id of the worker who canceled this activity' })),
  workerVersion: t.Optional(WorkerVersionStampSchema),
})

export const ActivityTaskCompletedEventAttributesSchema = t.Object({
  result: t.Optional(PayloadsSchema),
  scheduledEventId: t.Optional(
    t.String({
      description: 'The id of the `ACTIVITY_TASK_SCHEDULED` event this completion corresponds to',
    }),
  ),
  startedEventId: t.Optional(
    t.String({
      description: 'The id of the `ACTIVITY_TASK_STARTED` event this completion corresponds to',
    }),
  ),
  identity: t.Optional(t.String({ description: 'id of the worker that completed this task' })),
  workerVersion: t.Optional(WorkerVersionStampSchema),
})

export const ActivityTaskFailedEventAttributesSchema = t.Object({
  failure: t.Optional(FailureSchema),
  scheduledEventId: t.Optional(
    t.String({
      description: 'The id of the `ACTIVITY_TASK_SCHEDULED` event this failure corresponds to',
    }),
  ),
  startedEventId: t.Optional(
    t.String({
      description: 'The id of the `ACTIVITY_TASK_STARTED` event this failure corresponds to',
    }),
  ),
  identity: t.Optional(t.String({ description: 'id of the worker that failed this task' })),
  retryState: t.Optional(
    t.UnionEnum(
      [
        'RETRY_STATE_UNSPECIFIED',
        'RETRY_STATE_IN_PROGRESS',
        'RETRY_STATE_NON_RETRYABLE_FAILURE',
        'RETRY_STATE_TIMEOUT',
        'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
        'RETRY_STATE_RETRY_POLICY_NOT_SET',
        'RETRY_STATE_INTERNAL_SERVER_ERROR',
        'RETRY_STATE_CANCEL_REQUESTED',
      ],
      { default: undefined },
    ),
  ),
  workerVersion: t.Optional(WorkerVersionStampSchema),
})

export const ActivityTaskScheduledEventAttributesSchema = t.Object({
  activityId: t.Optional(
    t.String({ description: 'The worker/user assigned identifier for the activity' }),
  ),
  activityType: t.Optional(ActivityTypeSchema),
  taskQueue: t.Optional(TaskQueueSchema),
  header: t.Optional(HeaderSchema),
  input: t.Optional(PayloadsSchema),
  scheduleToCloseTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description:
        'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted. Either this or `start_to_close_timeout` must be specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  scheduleToStartTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description:
        'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout` or workflow execution timeout if not\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  startToCloseTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description:
        'Maximum time an activity is allowed to execute after being picked up by a worker. This\n timeout is always retryable. Either this or `schedule_to_close_timeout` must be\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  heartbeatTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description: 'Maximum permitted time between successful worker heartbeats.',
    }),
  ),
  workflowTaskCompletedEventId: t.Optional(
    t.String({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  retryPolicy: t.Optional(RetryPolicySchema),
  useWorkflowBuildId: t.Optional(
    t.Boolean({
      description:
        "If this is set, the activity would be assigned to the Build ID of the workflow. Otherwise,\n Assignment rules of the activity's Task Queue will be used to determine the Build ID.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]",
    }),
  ),
  priority: t.Optional(PrioritySchema),
})

export const ActivityTaskStartedEventAttributesSchema = t.Object({
  scheduledEventId: t.Optional(
    t.String({
      description: 'The id of the `ACTIVITY_TASK_SCHEDULED` event this task corresponds to',
    }),
  ),
  identity: t.Optional(t.String({ description: 'id of the worker that picked up this task' })),
  requestId: t.Optional(
    t.String({
      description:
        "This field is populated from the RecordActivityTaskStartedRequest. Matching service would\n set the request_id on the RecordActivityTaskStartedRequest to a new UUID. This is useful\n in case a RecordActivityTaskStarted call succeed but matching doesn't get that response,\n so matching could retry and history service would return success if the request_id matches.\n In that case, matching will continue to deliver the task to worker. Without this field, history\n service would return AlreadyStarted error, and matching would drop the task.",
    }),
  ),
  attempt: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Starting at 1, the number of times this task has been attempted',
    }),
  ),
  lastFailure: t.Optional(FailureSchema),
  workerVersion: t.Optional(WorkerVersionStampSchema),
  buildIdRedirectCounter: t.Optional(
    t.String({
      description:
        'Used by server internally to properly reapply build ID redirects to an execution\n when rebuilding it from events.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
    }),
  ),
})

export const ActivityTaskTimedOutEventAttributesSchema = t.Object({
  failure: t.Optional(FailureSchema),
  scheduledEventId: t.Optional(
    t.String({
      description: 'The id of the `ACTIVITY_TASK_SCHEDULED` event this timeout corresponds to',
    }),
  ),
  startedEventId: t.Optional(
    t.String({
      description: 'The id of the `ACTIVITY_TASK_STARTED` event this timeout corresponds to',
    }),
  ),
  retryState: t.Optional(
    t.UnionEnum(
      [
        'RETRY_STATE_UNSPECIFIED',
        'RETRY_STATE_IN_PROGRESS',
        'RETRY_STATE_NON_RETRYABLE_FAILURE',
        'RETRY_STATE_TIMEOUT',
        'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
        'RETRY_STATE_RETRY_POLICY_NOT_SET',
        'RETRY_STATE_INTERNAL_SERVER_ERROR',
        'RETRY_STATE_CANCEL_REQUESTED',
      ],
      { default: undefined },
    ),
  ),
})

export const AlertSchema = t.Object(
  {
    message: t.Optional(t.String()),
    severity: t.Optional(
      t.UnionEnum(['SEVERITY_UNSPECIFIED', 'SEVERITY_HIGH', 'SEVERITY_MEDIUM', 'SEVERITY_LOW'], {
        default: undefined,
      }),
    ),
  },
  { description: 'Alert contains notification and severity.' },
)

export const BackfillRequestSchema = t.Object({
  startTime: t.Optional(
    t.Date({
      description:
        'Time range to evaluate schedule in. Currently, this time range is\n exclusive on start_time and inclusive on end_time. (This is admittedly\n counterintuitive and it may change in the future, so to be safe, use a\n start time strictly before a scheduled time.) Also note that an action\n nominally scheduled in the interval but with jitter that pushes it after\n end_time will not be included.',
    }),
  ),
  endTime: t.Optional(t.Date()),
  overlapPolicy: t.Optional(
    t.UnionEnum(
      [
        'SCHEDULE_OVERLAP_POLICY_UNSPECIFIED',
        'SCHEDULE_OVERLAP_POLICY_SKIP',
        'SCHEDULE_OVERLAP_POLICY_BUFFER_ONE',
        'SCHEDULE_OVERLAP_POLICY_BUFFER_ALL',
        'SCHEDULE_OVERLAP_POLICY_CANCEL_OTHER',
        'SCHEDULE_OVERLAP_POLICY_TERMINATE_OTHER',
        'SCHEDULE_OVERLAP_POLICY_ALLOW_ALL',
      ],
      { description: 'If set, override overlap policy for this request.', default: undefined },
    ),
  ),
})

export const BadBinaryInfoSchema = t.Object({
  reason: t.Optional(t.String()),
  operator: t.Optional(t.String()),
  createTime: t.Optional(t.Date()),
})

export const BadBinariesSchema = t.Object({
  binaries: t.Optional(t.Record(t.String(), BadBinaryInfoSchema)),
})

export const BatchOperationCancellationSchema = t.Object(
  { identity: t.Optional(t.String({ description: 'The identity of the worker/client' })) },
  {
    description:
      'BatchOperationCancellation sends cancel requests to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.RequestCancelWorkflowExecutionRequest.\n Ignore first_execution_run_id because this is used for single workflow operation.',
  },
)

export const BatchOperationDeletionSchema = t.Object(
  { identity: t.Optional(t.String({ description: 'The identity of the worker/client' })) },
  {
    description:
      'BatchOperationDeletion sends deletion requests to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.DeleteWorkflowExecutionRequest.',
  },
)

export const BatchOperationInfoSchema = t.Object({
  jobId: t.Optional(t.String({ description: 'Batch job ID' })),
  state: t.Optional(
    t.UnionEnum(
      [
        'BATCH_OPERATION_STATE_UNSPECIFIED',
        'BATCH_OPERATION_STATE_RUNNING',
        'BATCH_OPERATION_STATE_COMPLETED',
        'BATCH_OPERATION_STATE_FAILED',
      ],
      { description: 'Batch operation state', default: undefined },
    ),
  ),
  startTime: t.Optional(t.Date({ description: 'Batch operation start time' })),
  closeTime: t.Optional(t.Date({ description: 'Batch operation close time' })),
})

export const ResetOptionsSchema = t.Object(
  {
    workflowTaskId: t.Optional(
      t.String({
        description:
          "The id of a specific `WORKFLOW_TASK_COMPLETED`,`WORKFLOW_TASK_TIMED_OUT`, `WORKFLOW_TASK_FAILED`, or\n `WORKFLOW_TASK_STARTED` event to reset to.\n Note that this option doesn't make sense when used as part of a batch request.",
      }),
    ),
    buildId: t.Optional(
      t.String({
        description:
          "Resets to the first workflow task processed by this build id.\n If the workflow was not processed by the build id, or the workflow task can't be\n determined, no reset will be performed.\n Note that by default, this reset is allowed to be to a prior run in a chain of\n continue-as-new.",
      }),
    ),
    resetReapplyType: t.Optional(
      t.UnionEnum(
        [
          'RESET_REAPPLY_TYPE_UNSPECIFIED',
          'RESET_REAPPLY_TYPE_SIGNAL',
          'RESET_REAPPLY_TYPE_NONE',
          'RESET_REAPPLY_TYPE_ALL_ELIGIBLE',
        ],
        {
          description: 'Deprecated. Use `options`.\n Default: RESET_REAPPLY_TYPE_SIGNAL',
          default: undefined,
        },
      ),
    ),
    currentRunOnly: t.Optional(
      t.Boolean({
        description:
          'If true, limit the reset to only within the current run. (Applies to build_id targets and\n possibly others in the future.)',
      }),
    ),
    resetReapplyExcludeTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'RESET_REAPPLY_EXCLUDE_TYPE_UNSPECIFIED',
            'RESET_REAPPLY_EXCLUDE_TYPE_SIGNAL',
            'RESET_REAPPLY_EXCLUDE_TYPE_UPDATE',
            'RESET_REAPPLY_EXCLUDE_TYPE_NEXUS',
            'RESET_REAPPLY_EXCLUDE_TYPE_CANCEL_REQUEST',
          ],
          { default: undefined },
        ),
        { description: 'Event types not to be reapplied' },
      ),
    ),
  },
  {
    description:
      'Describes where and how to reset a workflow, used for batch reset currently\n and may be used for single-workflow reset later.',
  },
)

export const PostResetOperationSignalWorkflowSchema = t.Object(
  {
    signalName: t.Optional(
      t.String({
        description: 'The workflow author-defined name of the signal to send to the workflow.',
      }),
    ),
    input: t.Optional(PayloadsSchema),
    header: t.Optional(HeaderSchema),
    links: t.Optional(
      t.Array(LinkSchema, {
        description: 'Links to be associated with the WorkflowExecutionSignaled event.',
      }),
    ),
  },
  {
    description:
      'SignalWorkflow represents sending a signal after a workflow reset.\n Keep the parameter in sync with temporal.api.workflowservice.v1.SignalWorkflowExecutionRequest.',
  },
)

export const VersioningOverridePinnedOverrideSchema = t.Object({
  behavior: t.Optional(
    t.UnionEnum(['PINNED_OVERRIDE_BEHAVIOR_UNSPECIFIED', 'PINNED_OVERRIDE_BEHAVIOR_PINNED'], {
      description:
        'Defaults to PINNED_OVERRIDE_BEHAVIOR_UNSPECIFIED.\n See `PinnedOverrideBehavior` for details.',
      default: undefined,
    }),
  ),
  version: t.Optional(WorkerDeploymentVersionSchema),
})

export const DeploymentSchema = t.Object(
  {
    seriesName: t.Optional(
      t.String({
        description:
          'Different versions of the same worker service/application are related together by having a\n shared series name.\n Out of all deployments of a series, one can be designated as the current deployment, which\n receives new workflow executions and new tasks of workflows with\n `VERSIONING_BEHAVIOR_AUTO_UPGRADE` versioning behavior.',
      }),
    ),
    buildId: t.Optional(
      t.String({
        description:
          'Build ID changes with each version of the worker when the worker program code and/or config\n changes.',
      }),
    ),
  },
  {
    description:
      '`Deployment` identifies a deployment of Temporal workers. The combination of deployment series\n name + build ID serves as the identifier. User can use `WorkerDeploymentOptions` in their worker\n programs to specify these values.\n Deprecated.',
  },
)

export const VersioningOverrideSchema = t.Object(
  {
    pinned: t.Optional(VersioningOverridePinnedOverrideSchema),
    autoUpgrade: t.Optional(
      t.Boolean({ description: 'Override the workflow to have AutoUpgrade behavior.' }),
    ),
    behavior: t.Optional(
      t.UnionEnum(
        [
          'VERSIONING_BEHAVIOR_UNSPECIFIED',
          'VERSIONING_BEHAVIOR_PINNED',
          'VERSIONING_BEHAVIOR_AUTO_UPGRADE',
        ],
        { description: 'Required.\n Deprecated. Use `override`.', default: undefined },
      ),
    ),
    deployment: t.Optional(DeploymentSchema),
    pinnedVersion: t.Optional(
      t.String({
        description:
          'Required if behavior is `PINNED`. Must be absent if behavior is not `PINNED`.\n Identifies the worker deployment version to pin the workflow to, in the format\n "<deployment_name>.<build_id>".\n Deprecated. Use `override.pinned.version`.',
      }),
    ),
  },
  {
    description:
      'Used to override the versioning behavior (and pinned deployment version, if applicable) of a\n specific workflow execution. If set, this override takes precedence over worker-sent values.\n See `WorkflowExecutionInfo.VersioningInfo` for more information.\n\n To remove the override, call `UpdateWorkflowExecutionOptions` with a null\n `VersioningOverride`, and use the `update_mask` to indicate that it should be mutated.\n\n Pinned behavior overrides are automatically inherited by child workflows, workflow retries, continue-as-new\n workflows, and cron workflows.',
  },
)

export const TimeSkippingConfigSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Enables or disables time skipping for this workflow execution.' }),
    ),
    maxSkippedDuration: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Maximum total virtual time that can be skipped.',
      }),
    ),
    maxElapsedDuration: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Maximum elapsed time since time skipping was enabled.\n This includes both skipped time and real time elapsing.',
      }),
    ),
  },
  {
    description:
      'Configuration for time skipping during a workflow execution.\n When enabled, virtual time advances automatically whenever there is no in-flight work.\n In-flight work includes activities, child workflows, Nexus operations, signal/cancel external workflow operations,\n and possibly other features added in the future.\n User timers are not classified as in-flight work and will be skipped over.\n When time advances, it skips to the earlier of the next user timer or the configured bound, if either exists.\n \n Propagation behavior of time skipping:\n The enabled flag, bound fields, and accumulated skipped duration are propagated to related executions as follows:\n (1) Child workflows and continue-as-new: both the configuration and the accumulated skipped duration are\n     inherited from the current execution. The configured bound is shared between the inherited skipped\n     duration and any additional duration skipped by the new run.\n (2) Retry and cron: the configuration and accumulated skipped duration are inherited as recorded when the\n     current workflow started; the accumulated skipped duration of the current run is not propagated.\n (3) Reset: the new run retains the time-skipping configuration of the current execution. Because reset replays\n     all events up to the reset point and re-applies any UpdateWorkflowExecutionOptions changes made after that\n     point, the resulting run ends up with the same final time-skipping configuration as the previous run.',
  },
)

export const WorkflowExecutionOptionsSchema = t.Object({
  versioningOverride: t.Optional(VersioningOverrideSchema),
  priority: t.Optional(PrioritySchema),
  timeSkippingConfig: t.Optional(TimeSkippingConfigSchema),
})

export const PostResetOperationUpdateWorkflowOptionsSchema = t.Object(
  {
    workflowExecutionOptions: t.Optional(WorkflowExecutionOptionsSchema),
    updateMask: t.Optional(
      t.String({
        description:
          'Controls which fields from `workflow_execution_options` will be applied.\n To unset a field, set it to null and use the update mask to indicate that it should be mutated.',
      }),
    ),
  },
  {
    description:
      'UpdateWorkflowOptions represents updating workflow execution options after a workflow reset.\n Keep the parameters in sync with temporal.api.workflowservice.v1.UpdateWorkflowExecutionOptionsRequest.',
  },
)

export const PostResetOperationSchema = t.Object(
  {
    signalWorkflow: t.Optional(PostResetOperationSignalWorkflowSchema),
    updateWorkflowOptions: t.Optional(PostResetOperationUpdateWorkflowOptionsSchema),
  },
  {
    description:
      'PostResetOperation represents an operation to be performed on the new workflow execution after a workflow reset.',
  },
)

export const BatchOperationResetSchema = t.Object(
  {
    identity: t.Optional(t.String({ description: 'The identity of the worker/client.' })),
    options: t.Optional(ResetOptionsSchema),
    resetType: t.Optional(
      t.UnionEnum(
        [
          'RESET_TYPE_UNSPECIFIED',
          'RESET_TYPE_FIRST_WORKFLOW_TASK',
          'RESET_TYPE_LAST_WORKFLOW_TASK',
        ],
        { description: 'Deprecated. Use `options`.', default: undefined },
      ),
    ),
    resetReapplyType: t.Optional(
      t.UnionEnum(
        [
          'RESET_REAPPLY_TYPE_UNSPECIFIED',
          'RESET_REAPPLY_TYPE_SIGNAL',
          'RESET_REAPPLY_TYPE_NONE',
          'RESET_REAPPLY_TYPE_ALL_ELIGIBLE',
        ],
        { description: 'Deprecated. Use `options`.', default: undefined },
      ),
    ),
    postResetOperations: t.Optional(
      t.Array(PostResetOperationSchema, {
        description:
          'Operations to perform after the workflow has been reset. These operations will be applied\n to the *new* run of the workflow execution in the order they are provided.\n All operations are applied to the workflow before the first new workflow task is generated',
      }),
    ),
  },
  {
    description:
      'BatchOperationReset sends reset requests to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.ResetWorkflowExecutionRequest.',
  },
)

export const BatchOperationResetActivitiesSchema = t.Object(
  {
    identity: t.Optional(t.String({ description: 'The identity of the worker/client.' })),
    type: t.Optional(t.String()),
    matchAll: t.Optional(t.Boolean()),
    resetAttempts: t.Optional(
      t.Boolean({ description: 'Setting this flag will also reset the number of attempts.' }),
    ),
    resetHeartbeat: t.Optional(
      t.Boolean({ description: 'Setting this flag will also reset the heartbeat details.' }),
    ),
    keepPaused: t.Optional(
      t.Boolean({ description: 'If activity is paused, it will remain paused after reset' }),
    ),
    jitter: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'If set, the activity will start at a random time within the specified jitter\n duration, introducing variability to the start time.',
      }),
    ),
    restoreOriginalOptions: t.Optional(
      t.Boolean({
        description:
          'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first ActivityTaskScheduled event.',
      }),
    ),
  },
  {
    description:
      'BatchOperationResetActivities sends activity reset requests in a batch.\n NOTE: keep in sync with temporal.api.workflowservice.v1.ResetActivityRequest',
  },
)

export const BatchOperationSignalSchema = t.Object(
  {
    signal: t.Optional(
      t.String({
        description: 'The workflow author-defined name of the signal to send to the workflow',
      }),
    ),
    input: t.Optional(PayloadsSchema),
    header: t.Optional(HeaderSchema),
    identity: t.Optional(t.String({ description: 'The identity of the worker/client' })),
  },
  {
    description:
      'BatchOperationSignal sends signals to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.SignalWorkflowExecutionRequest.',
  },
)

export const BatchOperationTerminationSchema = t.Object(
  {
    details: t.Optional(PayloadsSchema),
    identity: t.Optional(t.String({ description: 'The identity of the worker/client' })),
  },
  {
    description:
      'BatchOperationTermination sends terminate requests to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.TerminateWorkflowExecutionRequest.\n Ignore first_execution_run_id because this is used for single workflow operation.',
  },
)

export const BatchOperationUnpauseActivitiesSchema = t.Object(
  {
    identity: t.Optional(t.String({ description: 'The identity of the worker/client.' })),
    type: t.Optional(t.String()),
    matchAll: t.Optional(t.Boolean()),
    resetAttempts: t.Optional(
      t.Boolean({ description: 'Setting this flag will also reset the number of attempts.' }),
    ),
    resetHeartbeat: t.Optional(
      t.Boolean({ description: 'Setting this flag will also reset the heartbeat details.' }),
    ),
    jitter: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'If set, the activity will start at a random time within the specified jitter\n duration, introducing variability to the start time.',
      }),
    ),
  },
  { description: 'BatchOperationUnpauseActivities sends unpause requests to batch workflows.' },
)

export const BatchOperationUpdateActivityOptionsSchema = t.Object(
  {
    identity: t.Optional(t.String({ description: 'The identity of the worker/client.' })),
    type: t.Optional(t.String()),
    matchAll: t.Optional(t.Boolean()),
    activityOptions: t.Optional(ActivityOptionsSchema),
    updateMask: t.Optional(
      t.String({ description: 'Controls which fields from `activity_options` will be applied' }),
    ),
    restoreOriginal: t.Optional(
      t.Boolean({
        description:
          'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first ActivityTaskScheduled event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
      }),
    ),
  },
  {
    description:
      'BatchOperationUpdateActivityOptions sends an update-activity-options requests in a batch.\n NOTE: keep in sync with temporal.api.workflowservice.v1.UpdateActivityRequest',
  },
)

export const BatchOperationUpdateWorkflowExecutionOptionsSchema = t.Object(
  {
    identity: t.Optional(t.String({ description: 'The identity of the worker/client.' })),
    workflowExecutionOptions: t.Optional(WorkflowExecutionOptionsSchema),
    updateMask: t.Optional(
      t.String({
        description:
          'Controls which fields from `workflow_execution_options` will be applied.\n To unset a field, set it to null and use the update mask to indicate that it should be mutated.',
      }),
    ),
  },
  {
    description:
      'BatchOperationUpdateWorkflowExecutionOptions sends UpdateWorkflowExecutionOptions requests to batch workflows.\n Keep the parameters in sync with temporal.api.workflowservice.v1.UpdateWorkflowExecutionOptionsRequest.',
  },
)

export const RampByPercentageSchema = t.Object({
  rampPercentage: t.Optional(
    t.Number({ format: 'float', description: 'Acceptable range is [0,100).' }),
  ),
})

export const BuildIdAssignmentRuleSchema = t.Object(
  { targetBuildId: t.Optional(t.String()), percentageRamp: t.Optional(RampByPercentageSchema) },
  {
    description:
      'Assignment rules are applied to *new* Workflow and Activity executions at\n schedule time to assign them to a Build ID.\n\n Assignment rules will not be used in the following cases:\n    - Child Workflows or Continue-As-New Executions who inherit their\n      parent/previous Workflow\'s assigned Build ID (by setting the\n      `inherit_build_id` flag - default behavior in SDKs when the same Task Queue\n      is used.)\n    - An Activity that inherits the assigned Build ID of its Workflow (by\n      setting the `use_workflow_build_id` flag - default behavior in SDKs\n      when the same Task Queue is used.)\n\n In absence of (applicable) redirect rules (`CompatibleBuildIdRedirectRule`s)\n the task will be dispatched to Workers of the Build ID determined by the\n assignment rules (or inherited). Otherwise, the final Build ID will be\n determined by the redirect rules.\n\n Once a Workflow completes its first Workflow Task in a particular Build ID it\n stays in that Build ID regardless of changes to assignment rules. Redirect\n rules can be used to move the workflow to another compatible Build ID.\n\n When using Worker Versioning on a Task Queue, in the steady state,\n there should typically be a single assignment rule to send all new executions\n to the latest Build ID. Existence of at least one such "unconditional"\n rule at all times is enforces by the system, unless the `force` flag is used\n by the user when replacing/deleting these rules (for exceptional cases).\n\n During a deployment, one or more additional rules can be added to assign a\n subset of the tasks to a new Build ID based on a "ramp percentage".\n\n When there are multiple assignment rules for a Task Queue, the rules are\n evaluated in order, starting from index 0. The first applicable rule will be\n applied and the rest will be ignored.\n\n In the event that no assignment rule is applicable on a task (or the Task\n Queue is simply not versioned), the tasks will be dispatched to an\n unversioned Worker.',
  },
)

export const TaskQueueReachabilitySchema = t.Object(
  {
    taskQueue: t.Optional(t.String()),
    reachability: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'TASK_REACHABILITY_UNSPECIFIED',
            'TASK_REACHABILITY_NEW_WORKFLOWS',
            'TASK_REACHABILITY_EXISTING_WORKFLOWS',
            'TASK_REACHABILITY_OPEN_WORKFLOWS',
            'TASK_REACHABILITY_CLOSED_WORKFLOWS',
          ],
          { default: undefined },
        ),
        {
          description:
            'Task reachability for a worker in a single task queue.\n See the TaskReachability docstring for information about each enum variant.\n If reachability is empty, this worker is considered unreachable in this task queue.',
        },
      ),
    ),
  },
  { description: 'Reachability of tasks for a worker on a single task queue.' },
)

export const BuildIdReachabilitySchema = t.Object(
  {
    buildId: t.Optional(t.String({ description: 'A build id or empty if unversioned.' })),
    taskQueueReachability: t.Optional(
      t.Array(TaskQueueReachabilitySchema, { description: 'Reachability per task queue.' }),
    ),
  },
  { description: 'Reachability of tasks for a worker by build id, in one or more task queues.' },
)

export const CalendarSpecSchema = t.Object(
  {
    second: t.Optional(t.String({ description: 'Expression to match seconds. Default: 0' })),
    minute: t.Optional(t.String({ description: 'Expression to match minutes. Default: 0' })),
    hour: t.Optional(t.String({ description: 'Expression to match hours. Default: 0' })),
    dayOfMonth: t.Optional(
      t.String({
        description:
          'Expression to match days of the month. Default: *\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: standard name of field --)',
      }),
    ),
    month: t.Optional(t.String({ description: 'Expression to match months. Default: *' })),
    year: t.Optional(t.String({ description: 'Expression to match years. Default: *' })),
    dayOfWeek: t.Optional(
      t.String({ description: 'Expression to match days of the week. Default: *' }),
    ),
    comment: t.Optional(
      t.String({ description: 'Free-form comment describing the intention of this spec.' }),
    ),
  },
  {
    description:
      'CalendarSpec describes an event specification relative to the calendar,\n similar to a traditional cron specification, but with labeled fields. Each\n field can be one of:\n   *: matches always\n   x: matches when the field equals x\n   x/y : matches when the field equals x+n*y where n is an integer\n   x-z: matches when the field is between x and z inclusive\n   w,x,y,...: matches when the field is one of the listed values\n Each x, y, z, ... is either a decimal integer, or a month or day of week name\n or abbreviation (in the appropriate fields).\n A timestamp matches if all fields match.\n Note that fields have different default values, for convenience.\n Note that the special case that some cron implementations have for treating\n day_of_month and day_of_week as "or" instead of "and" when both are set is\n not implemented.\n day_of_week can accept 0 or 7 as Sunday\n CalendarSpec gets compiled into StructuredCalendarSpec, which is what will be\n returned if you describe the schedule.',
  },
)

export const CallbackNexusSchema = t.Object({
  url: t.Optional(t.String({ description: 'Callback URL.' })),
  header: t.Optional(
    t.Record(t.String(), t.String(), { description: 'Header to attach to callback request.' }),
  ),
})

export const CallbackInternalSchema = t.Object(
  { data: t.Optional(t.String({ description: 'Opaque internal data.' })) },
  {
    description:
      'Callbacks to be delivered internally within the system.\n This variant is not settable in the API and will be rejected by the service with an INVALID_ARGUMENT error.\n The only reason that this is exposed is because callbacks are replicated across clusters via the\n WorkflowExecutionStarted event, which is defined in the public API.',
  },
)

export const CallbackSchema = t.Object(
  {
    nexus: t.Optional(CallbackNexusSchema),
    internal: t.Optional(CallbackInternalSchema),
    links: t.Optional(
      t.Array(LinkSchema, {
        description:
          'Links associated with the callback. It can be used to link to underlying resources of the\n callback.',
      }),
    ),
  },
  {
    description:
      'Callback to attach to various events in the system, e.g. workflow run completion.',
  },
)

export const CallbackInfoSchema = t.Object(
  {
    callback: t.Optional(CallbackSchema),
    registrationTime: t.Optional(
      t.Date({ description: 'The time when the callback was registered.' }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
          'CALLBACK_STATE_UNSPECIFIED',
          'CALLBACK_STATE_STANDBY',
          'CALLBACK_STATE_SCHEDULED',
          'CALLBACK_STATE_BACKING_OFF',
          'CALLBACK_STATE_FAILED',
          'CALLBACK_STATE_SUCCEEDED',
          'CALLBACK_STATE_BLOCKED',
        ],
        { description: 'The current state of the callback.', default: undefined },
      ),
    ),
    attempt: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of attempts made to deliver the callback.\n This number represents a minimum bound since the attempt is incremented after the callback request completes.',
      }),
    ),
    lastAttemptCompleteTime: t.Optional(
      t.Date({ description: 'The time when the last attempt completed.' }),
    ),
    lastAttemptFailure: t.Optional(FailureSchema),
    nextAttemptScheduleTime: t.Optional(
      t.Date({ description: 'The time when the next attempt is scheduled.' }),
    ),
    blockedReason: t.Optional(
      t.String({
        description: 'If the state is BLOCKED, blocked reason provides additional information.',
      }),
    ),
  },
  {
    description:
      'Common callback information. Specific CallbackInfo messages should embed this and may include additional fields.',
  },
)

export const ChildWorkflowExecutionCanceledEventAttributesSchema = t.Object({
  details: t.Optional(PayloadsSchema),
  namespace: t.Optional(
    t.String({
      description:
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: t.Optional(t.String()),
  workflowExecution: t.Optional(WorkflowExecutionSchema),
  workflowType: t.Optional(WorkflowTypeSchema),
  initiatedEventId: t.Optional(
    t.String({
      description:
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
    }),
  ),
  startedEventId: t.Optional(
    t.String({
      description:
        'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
    }),
  ),
})

export const ChildWorkflowExecutionCompletedEventAttributesSchema = t.Object({
  result: t.Optional(PayloadsSchema),
  namespace: t.Optional(
    t.String({
      description:
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: t.Optional(t.String()),
  workflowExecution: t.Optional(WorkflowExecutionSchema),
  workflowType: t.Optional(WorkflowTypeSchema),
  initiatedEventId: t.Optional(
    t.String({
      description:
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
    }),
  ),
  startedEventId: t.Optional(
    t.String({
      description:
        'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
    }),
  ),
})

export const ChildWorkflowExecutionFailedEventAttributesSchema = t.Object({
  failure: t.Optional(FailureSchema),
  namespace: t.Optional(
    t.String({
      description:
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: t.Optional(t.String()),
  workflowExecution: t.Optional(WorkflowExecutionSchema),
  workflowType: t.Optional(WorkflowTypeSchema),
  initiatedEventId: t.Optional(
    t.String({
      description:
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
    }),
  ),
  startedEventId: t.Optional(
    t.String({
      description:
        'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
    }),
  ),
  retryState: t.Optional(
    t.UnionEnum(
      [
        'RETRY_STATE_UNSPECIFIED',
        'RETRY_STATE_IN_PROGRESS',
        'RETRY_STATE_NON_RETRYABLE_FAILURE',
        'RETRY_STATE_TIMEOUT',
        'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
        'RETRY_STATE_RETRY_POLICY_NOT_SET',
        'RETRY_STATE_INTERNAL_SERVER_ERROR',
        'RETRY_STATE_CANCEL_REQUESTED',
      ],
      { default: undefined },
    ),
  ),
})

export const ChildWorkflowExecutionStartedEventAttributesSchema = t.Object({
  namespace: t.Optional(
    t.String({
      description:
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: t.Optional(t.String()),
  initiatedEventId: t.Optional(
    t.String({
      description:
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
    }),
  ),
  workflowExecution: t.Optional(WorkflowExecutionSchema),
  workflowType: t.Optional(WorkflowTypeSchema),
  header: t.Optional(HeaderSchema),
})

export const ChildWorkflowExecutionTerminatedEventAttributesSchema = t.Object({
  namespace: t.Optional(
    t.String({
      description:
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: t.Optional(t.String()),
  workflowExecution: t.Optional(WorkflowExecutionSchema),
  workflowType: t.Optional(WorkflowTypeSchema),
  initiatedEventId: t.Optional(
    t.String({
      description:
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
    }),
  ),
  startedEventId: t.Optional(
    t.String({
      description:
        'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
    }),
  ),
})

export const ChildWorkflowExecutionTimedOutEventAttributesSchema = t.Object({
  namespace: t.Optional(
    t.String({
      description:
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: t.Optional(t.String()),
  workflowExecution: t.Optional(WorkflowExecutionSchema),
  workflowType: t.Optional(WorkflowTypeSchema),
  initiatedEventId: t.Optional(
    t.String({
      description:
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
    }),
  ),
  startedEventId: t.Optional(
    t.String({
      description:
        'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
    }),
  ),
  retryState: t.Optional(
    t.UnionEnum(
      [
        'RETRY_STATE_UNSPECIFIED',
        'RETRY_STATE_IN_PROGRESS',
        'RETRY_STATE_NON_RETRYABLE_FAILURE',
        'RETRY_STATE_TIMEOUT',
        'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
        'RETRY_STATE_RETRY_POLICY_NOT_SET',
        'RETRY_STATE_INTERNAL_SERVER_ERROR',
        'RETRY_STATE_CANCEL_REQUESTED',
      ],
      { default: undefined },
    ),
  ),
})

export const ClusterReplicationConfigSchema = t.Object({ clusterName: t.Optional(t.String()) })

export const CompatibleBuildIdRedirectRuleSchema = t.Object(
  {
    sourceBuildId: t.Optional(t.String()),
    targetBuildId: t.Optional(
      t.String({
        description:
          'Target Build ID must be compatible with the Source Build ID; that is it\n must be able to process event histories made by the Source Build ID by\n using [Patching](https://docs.temporal.io/workflows#patching) or other\n means.',
      }),
    ),
  },
  {
    description:
      "These rules apply to tasks assigned to a particular Build ID\n (`source_build_id`) to redirect them to another *compatible* Build ID\n (`target_build_id`).\n\n It is user's responsibility to ensure that the target Build ID is compatible\n with the source Build ID (e.g. by using the Patching API).\n\n Most deployments are not expected to need these rules, however following\n situations can greatly benefit from redirects:\n  - Need to move long-running Workflow Executions from an old Build ID to a\n    newer one.\n  - Need to hotfix some broken or stuck Workflow Executions.\n\n In steady state, redirect rules are beneficial when dealing with old\n Executions ran on now-decommissioned Build IDs:\n  - To redirecting the Workflow Queries to the current (compatible) Build ID.\n  - To be able to Reset an old Execution so it can run on the current\n    (compatible) Build ID.\n\n Redirect rules can be chained.",
  },
)

export const CompatibleVersionSetSchema = t.Object(
  {
    buildIds: t.Optional(
      t.Array(t.String(), {
        description:
          'All the compatible versions, unordered, except for the last element, which is considered the set "default".',
      }),
    ),
  },
  {
    description:
      'Used by the worker versioning APIs, represents an unordered set of one or more versions which are\n considered to be compatible with each other. Currently the versions are always worker build IDs.',
  },
)

export const ComputeProviderSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        description:
          'Type of the compute provider. This string is implementation-specific and\n can be used by implementations to understand how to interpret the\n contents of the provider_details field.',
      }),
    ),
    details: t.Optional(PayloadSchema),
    nexusEndpoint: t.Optional(
      t.String({
        description:
          'Optional. If the compute provider is a Nexus service, this should point\n there.',
      }),
    ),
  },
  {
    description:
      "ComputeProvider stores information used by a worker control plane controller\n to respond to worker lifecycle events. For example, when a Task is received\n on a TaskQueue that has no active pollers, a serverless worker lifecycle\n controller might need to invoke an AWS Lambda Function that itself ends up\n calling the SDK's worker.New() function.",
  },
)

export const ComputeScalerSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        description:
          'Type of the compute scaler. this string is implementation-specific and\n can be used by implementations to understand how to interpret the\n contents of the scaler_details field.',
      }),
    ),
    details: t.Optional(PayloadSchema),
  },
  {
    description:
      'ComputeScaler instructs the Temporal Service when to scale up or down the number of\n Workers that comprise a WorkerDeployment.',
  },
)

export const ComputeConfigScalingGroupSchema = t.Object({
  taskQueueTypes: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'TASK_QUEUE_TYPE_UNSPECIFIED',
          'TASK_QUEUE_TYPE_WORKFLOW',
          'TASK_QUEUE_TYPE_ACTIVITY',
          'TASK_QUEUE_TYPE_NEXUS',
        ],
        { default: undefined },
      ),
      {
        description:
          'Optional. The set of task queue types this scaling group serves.\n If not provided, this scaling group serves all not otherwise defined\n task types.',
      },
    ),
  ),
  provider: t.Optional(ComputeProviderSchema),
  scaler: t.Optional(ComputeScalerSchema),
})

export const ComputeConfigSchema = t.Object(
  {
    scalingGroups: t.Optional(
      t.Record(t.String(), ComputeConfigScalingGroupSchema, {
        description:
          'Each scaling group describes a compute config for a specific subset of the worker\n deployment version: covering a specific set of task types and/or regions.\n Having different configurations for different task types, allows independent\n tuning of activity and workflow task processing (for example).\n\n The key of the map is the ID of the scaling group used to reference it in subsequent\n update calls.',
      }),
    ),
  },
  {
    description:
      'ComputeConfig stores configuration that helps a worker control plane\n controller understand *when* and *how* to respond to worker lifecycle\n events.',
  },
)

export const ComputeConfigScalingGroupSummarySchema = t.Object({
  taskQueueTypes: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'TASK_QUEUE_TYPE_UNSPECIFIED',
          'TASK_QUEUE_TYPE_WORKFLOW',
          'TASK_QUEUE_TYPE_ACTIVITY',
          'TASK_QUEUE_TYPE_NEXUS',
        ],
        { default: undefined },
      ),
    ),
  ),
  providerType: t.Optional(t.String()),
})

export const ComputeConfigScalingGroupUpdateSchema = t.Object({
  scalingGroup: t.Optional(ComputeConfigScalingGroupSchema),
  updateMask: t.Optional(
    t.String({
      description:
        'Controls which fields from `scaling_group` will be applied. Semantics:\n - Mask is ignored for new scaling groups (only applicable when scaling group already exists).\n - Empty mask for an existing scaling group is no-op: no change.\n - Non-empty mask for an existing scaling group will update/unset only to the fields\n   mentioned in the mask.\n - Accepted paths: "task_queue_types", "provider", "provider.type", "provider.details",\n   "provider.nexus_endpoint", "scaler", "scaler.type", "scaler.details"',
    }),
  ),
})

export const ComputeConfigSummarySchema = t.Object(
  { scalingGroups: t.Optional(t.Record(t.String(), ComputeConfigScalingGroupSummarySchema)) },
  { description: 'A subset of information in ComputeConfig optimized for list views.' },
)

export const ConfigMetadataSchema = t.Object({
  reason: t.Optional(t.String({ description: 'Reason for why the config was set.' })),
  updateIdentity: t.Optional(
    t.String({
      description: "Identity of the last updater.\n Set by the request's identity field.",
    }),
  ),
  updateTime: t.Optional(t.Date({ description: 'Time of the last update.' })),
})

export const CountActivityExecutionsResponseAggregationGroupSchema = t.Object({
  groupValues: t.Optional(t.Array(PayloadSchema)),
  count: t.Optional(t.String()),
})

export const CountActivityExecutionsResponseSchema = t.Object({
  count: t.Optional(
    t.String({
      description:
        'If `query` is not grouping by any field, the count is an approximate number\n of activities that match the query.\n If `query` is grouping by a field, the count is simply the sum of the counts\n of the groups returned in the response. This number can be smaller than the\n total number of activities matching the query.',
    }),
  ),
  groups: t.Optional(
    t.Array(CountActivityExecutionsResponseAggregationGroupSchema, {
      description:
        'Contains the groups if the request is grouping by a field.\n The list might not be complete, and the counts of each group is approximate.',
    }),
  ),
})

export const CountNexusOperationExecutionsResponseAggregationGroupSchema = t.Object({
  groupValues: t.Optional(t.Array(PayloadSchema)),
  count: t.Optional(t.String()),
})

export const CountNexusOperationExecutionsResponseSchema = t.Object({
  count: t.Optional(
    t.String({
      description:
        'If `query` is not grouping by any field, the count is an approximate number\n of operations that match the query.\n If `query` is grouping by a field, the count is simply the sum of the counts\n of the groups returned in the response. This number can be smaller than the\n total number of operations matching the query.',
    }),
  ),
  groups: t.Optional(
    t.Array(CountNexusOperationExecutionsResponseAggregationGroupSchema, {
      description:
        'Contains the groups if the request is grouping by a field.\n The list might not be complete, and the counts of each group is approximate.',
    }),
  ),
})

export const CountSchedulesResponseAggregationGroupSchema = t.Object({
  groupValues: t.Optional(t.Array(PayloadSchema)),
  count: t.Optional(t.String()),
})

export const CountSchedulesResponseSchema = t.Object({
  count: t.Optional(
    t.String({
      description:
        'If `query` is not grouping by any field, the count is an approximate number\n of schedules that match the query.\n If `query` is grouping by a field, the count is simply the sum of the counts\n of the groups returned in the response. This number can be smaller than the\n total number of schedules matching the query.',
    }),
  ),
  groups: t.Optional(
    t.Array(CountSchedulesResponseAggregationGroupSchema, {
      description:
        'Contains the groups if the request is grouping by a field.\n The list might not be complete, and the counts of each group is approximate.',
    }),
  ),
})

export const CountWorkflowExecutionsResponseAggregationGroupSchema = t.Object({
  groupValues: t.Optional(t.Array(PayloadSchema)),
  count: t.Optional(t.String()),
})

export const CountWorkflowExecutionsResponseSchema = t.Object({
  count: t.Optional(
    t.String({
      description:
        'If `query` is not grouping by any field, the count is an approximate number\n of workflows that matches the query.\n If `query` is grouping by a field, the count is simply the sum of the counts\n of the groups returned in the response. This number can be smaller than the\n total number of workflows matching the query.',
    }),
  ),
  groups: t.Optional(
    t.Array(CountWorkflowExecutionsResponseAggregationGroupSchema, {
      description:
        '`groups` contains the groups if the request is grouping by a field.\n The list might not be complete, and the counts of each group is approximate.',
    }),
  ),
})

export const EndpointTargetWorkerSchema = t.Object(
  {
    namespace: t.Optional(t.String({ description: 'Namespace to route requests to.' })),
    taskQueue: t.Optional(t.String({ description: 'Nexus task queue to route requests to.' })),
  },
  { description: 'Target a worker polling on a Nexus task queue in a specific namespace.' },
)

export const EndpointTargetExternalSchema = t.Object(
  { url: t.Optional(t.String({ description: 'URL to call.' })) },
  {
    description:
      'Target an external server by URL.\n At a later point, this will support providing credentials, in the meantime, an http.RoundTripper can be injected\n into the server to modify the request.',
  },
)

export const EndpointTargetSchema = t.Object(
  {
    worker: t.Optional(EndpointTargetWorkerSchema),
    external: t.Optional(EndpointTargetExternalSchema),
  },
  { description: 'Target to route requests to.' },
)

export const EndpointSpecSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Endpoint name, unique for this cluster. Must match `[a-zA-Z_][a-zA-Z0-9_]*`.\n Renaming an endpoint breaks all workflow callers that reference this endpoint, causing operations to fail.',
      }),
    ),
    description: t.Optional(PayloadSchema),
    target: t.Optional(EndpointTargetSchema),
  },
  { description: 'Contains mutable fields for an Endpoint.' },
)

export const CreateNexusEndpointRequestSchema = t.Object({ spec: t.Optional(EndpointSpecSchema) })

export const EndpointSchema = t.Object(
  {
    version: t.Optional(
      t.String({
        description:
          'Data version for this endpoint, incremented for every update issued via the UpdateNexusEndpoint API.',
      }),
    ),
    id: t.Optional(t.String({ description: 'Unique server-generated endpoint ID.' })),
    spec: t.Optional(EndpointSpecSchema),
    createdTime: t.Optional(
      t.Date({
        description:
          'The date and time when the endpoint was created.\n (-- api-linter: core::0142::time-field-names=disabled\n     aip.dev/not-precedent: Not following linter rules. --)',
      }),
    ),
    lastModifiedTime: t.Optional(
      t.Date({
        description:
          'The date and time when the endpoint was last modified.\n Will not be set if the endpoint has never been modified.\n (-- api-linter: core::0142::time-field-names=disabled\n     aip.dev/not-precedent: Not following linter rules. --)',
      }),
    ),
    urlPrefix: t.Optional(
      t.String({
        description:
          "Server exposed URL prefix for invocation of operations on this endpoint.\n This doesn't include the protocol, hostname or port as the server does not know how it should be accessed\n publicly. The URL is stable in the face of endpoint renames.",
      }),
    ),
  },
  {
    description:
      'A cluster-global binding from an endpoint ID to a target for dispatching incoming Nexus requests.',
  },
)

export const CreateNexusEndpointResponseSchema = t.Object({ endpoint: t.Optional(EndpointSchema) })

export const RangeSchema = t.Object(
  {
    start: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Start of range (inclusive).',
      }),
    ),
    end: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'End of range (inclusive).',
      }),
    ),
    step: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Step (optional, default 1).',
      }),
    ),
  },
  {
    description:
      'Range represents a set of integer values, used to match fields of a calendar\n time in StructuredCalendarSpec. If end < start, then end is interpreted as\n equal to start. This means you can use a Range with start set to a value, and\n end and step unset (defaulting to 0) to represent a single value.',
  },
)

export const StructuredCalendarSpecSchema = t.Object(
  {
    second: t.Optional(t.Array(RangeSchema, { description: 'Match seconds (0-59)' })),
    minute: t.Optional(t.Array(RangeSchema, { description: 'Match minutes (0-59)' })),
    hour: t.Optional(t.Array(RangeSchema, { description: 'Match hours (0-23)' })),
    dayOfMonth: t.Optional(
      t.Array(RangeSchema, {
        description:
          'Match days of the month (1-31)\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: standard name of field --)',
      }),
    ),
    month: t.Optional(t.Array(RangeSchema, { description: 'Match months (1-12)' })),
    year: t.Optional(t.Array(RangeSchema, { description: 'Match years.' })),
    dayOfWeek: t.Optional(
      t.Array(RangeSchema, { description: 'Match days of the week (0-6; 0 is Sunday).' }),
    ),
    comment: t.Optional(
      t.String({ description: 'Free-form comment describing the intention of this spec.' }),
    ),
  },
  {
    description:
      'StructuredCalendarSpec describes an event specification relative to the\n calendar, in a form that\'s easy to work with programmatically. Each field can\n be one or more ranges.\n A timestamp matches if at least one range of each field matches the\n corresponding fields of the timestamp, except for year: if year is missing,\n that means all years match. For all fields besides year, at least one Range\n must be present to match anything.\n Relative expressions such as "last day of the month" or "third Monday" are not currently\n representable; callers must enumerate the concrete days they require.',
  },
)

export const IntervalSpecSchema = t.Object(
  {
    interval: t.Optional(t.String({ pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$' })),
    phase: t.Optional(t.String({ pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$' })),
  },
  {
    description:
      'IntervalSpec matches times that can be expressed as:\n epoch + n * interval + phase\n where n is an integer.\n phase defaults to zero if missing. interval is required.\n Both interval and phase must be non-negative and are truncated to the nearest\n second before any calculations.\n For example, an interval of 1 hour with phase of zero would match every hour,\n on the hour. The same interval but a phase of 19 minutes would match every\n xx:19:00. An interval of 28 days with phase zero would match\n 2022-02-17T00:00:00Z (among other times). The same interval with a phase of 3\n days, 5 hours, and 23 minutes would match 2022-02-20T05:23:00Z instead.',
  },
)

export const ScheduleSpecSchema = t.Object(
  {
    structuredCalendar: t.Optional(
      t.Array(StructuredCalendarSpecSchema, {
        description: 'Calendar-based specifications of times.',
      }),
    ),
    cronString: t.Optional(
      t.Array(t.String(), {
        description:
          'cron_string holds a traditional cron specification as a string. It\n accepts 5, 6, or 7 fields, separated by spaces, and interprets them the\n same way as CalendarSpec.\n 5 fields:         minute, hour, day_of_month, month, day_of_week\n 6 fields:         minute, hour, day_of_month, month, day_of_week, year\n 7 fields: second, minute, hour, day_of_month, month, day_of_week, year\n If year is not given, it defaults to *. If second is not given, it\n defaults to 0.\n Shorthands @yearly, @monthly, @weekly, @daily, and @hourly are also\n accepted instead of the 5-7 time fields.\n Optionally, the string can be preceded by CRON_TZ=<timezone name> or\n TZ=<timezone name>, which will get copied to timezone_name. (There must\n not also be a timezone_name present.)\n Optionally "#" followed by a comment can appear at the end of the string.\n Note that the special case that some cron implementations have for\n treating day_of_month and day_of_week as "or" instead of "and" when both\n are set is not implemented.\n @every <interval>[/<phase>] is accepted and gets compiled into an\n IntervalSpec instead. <interval> and <phase> should be a decimal integer\n with a unit suffix s, m, h, or d.',
      }),
    ),
    calendar: t.Optional(
      t.Array(CalendarSpecSchema, { description: 'Calendar-based specifications of times.' }),
    ),
    interval: t.Optional(
      t.Array(IntervalSpecSchema, { description: 'Interval-based specifications of times.' }),
    ),
    excludeCalendar: t.Optional(
      t.Array(CalendarSpecSchema, {
        description:
          'Any timestamps matching any of exclude_* will be skipped.\n Deprecated. Use exclude_structured_calendar.',
      }),
    ),
    excludeStructuredCalendar: t.Optional(t.Array(StructuredCalendarSpecSchema)),
    startTime: t.Optional(
      t.Date({
        description:
          'If start_time is set, any timestamps before start_time will be skipped.\n (Together, start_time and end_time make an inclusive interval.)',
      }),
    ),
    endTime: t.Optional(
      t.Date({ description: 'If end_time is set, any timestamps after end_time will be skipped.' }),
    ),
    jitter: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'All timestamps will be incremented by a random value from 0 to this\n amount of jitter. Default: 0',
      }),
    ),
    timezoneName: t.Optional(
      t.String({
        description:
          'Time zone to interpret all calendar-based specs in.\n\n If unset, defaults to UTC. We recommend using UTC for your application if\n at all possible, to avoid various surprising properties of time zones.\n\n Time zones may be provided by name, corresponding to names in the IANA\n time zone database (see https://www.iana.org/time-zones). The definition\n will be loaded by the Temporal server from the environment it runs in.\n\n If your application requires more control over the time zone definition\n used, it may pass in a complete definition in the form of a TZif file\n from the time zone database. If present, this will be used instead of\n loading anything from the environment. You are then responsible for\n updating timezone_data when the definition changes.\n\n Calendar spec matching is based on literal matching of the clock time\n with no special handling of DST: if you write a calendar spec that fires\n at 2:30am and specify a time zone that follows DST, that action will not\n be triggered on the day that has no 2:30am. Similarly, an action that\n fires at 1:30am will be triggered twice on the day that has two 1:30s.\n\n Also note that no actions are taken on leap-seconds (e.g. 23:59:60 UTC).',
      }),
    ),
    timezoneData: t.Optional(t.String()),
  },
  {
    description:
      "ScheduleSpec is a complete description of a set of absolute timestamps\n (possibly infinite) that an action should occur at. The meaning of a\n ScheduleSpec depends only on its contents and never changes, except that the\n definition of a time zone can change over time (most commonly, when daylight\n saving time policy changes for an area). To create a totally self-contained\n ScheduleSpec, use UTC or include timezone_data.\n\n For input, you can provide zero or more of: structured_calendar, calendar,\n cron_string, interval, and exclude_structured_calendar, and all of them will\n be used (the schedule will take action at the union of all of their times,\n minus the ones that match exclude_structured_calendar).\n\n On input, calendar and cron_string fields will be compiled into\n structured_calendar (and maybe interval and timezone_name), so if you\n Describe a schedule, you'll see only structured_calendar, interval, etc.\n\n If a spec has no matching times after the current time, then the schedule\n will be subject to automatic deletion (after several days).",
  },
)

export const MemoSchema = t.Object(
  { fields: t.Optional(t.Record(t.String(), PayloadSchema)) },
  {
    description:
      'A user-defined set of *unindexed* fields that are exposed when listing/searching workflows',
  },
)

export const NewWorkflowExecutionInfoSchema = t.Object(
  {
    workflowId: t.Optional(t.String()),
    workflowType: t.Optional(WorkflowTypeSchema),
    taskQueue: t.Optional(TaskQueueSchema),
    input: t.Optional(PayloadsSchema),
    workflowExecutionTimeout: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Total workflow execution timeout including retries and continue as new.',
      }),
    ),
    workflowRunTimeout: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Timeout of a single workflow run.',
      }),
    ),
    workflowTaskTimeout: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Timeout of a single workflow task.',
      }),
    ),
    workflowIdReusePolicy: t.Optional(
      t.UnionEnum(
        [
          'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED',
          'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE',
          'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
          'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE',
          'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING',
        ],
        { description: 'Default: WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.', default: undefined },
      ),
    ),
    retryPolicy: t.Optional(RetryPolicySchema),
    cronSchedule: t.Optional(
      t.String({
        description: 'See https://docs.temporal.io/docs/content/what-is-a-temporal-cron-job/',
      }),
    ),
    memo: t.Optional(MemoSchema),
    searchAttributes: t.Optional(SearchAttributesSchema),
    header: t.Optional(HeaderSchema),
    userMetadata: t.Optional(UserMetadataSchema),
    versioningOverride: t.Optional(VersioningOverrideSchema),
    priority: t.Optional(PrioritySchema),
  },
  {
    description:
      'NewWorkflowExecutionInfo is a shared message that encapsulates all the\n required arguments to starting a workflow in different contexts.',
  },
)

export const ScheduleActionSchema = t.Object({
  startWorkflow: t.Optional(NewWorkflowExecutionInfoSchema),
})

export const SchedulePoliciesSchema = t.Object({
  overlapPolicy: t.Optional(
    t.UnionEnum(
      [
        'SCHEDULE_OVERLAP_POLICY_UNSPECIFIED',
        'SCHEDULE_OVERLAP_POLICY_SKIP',
        'SCHEDULE_OVERLAP_POLICY_BUFFER_ONE',
        'SCHEDULE_OVERLAP_POLICY_BUFFER_ALL',
        'SCHEDULE_OVERLAP_POLICY_CANCEL_OTHER',
        'SCHEDULE_OVERLAP_POLICY_TERMINATE_OTHER',
        'SCHEDULE_OVERLAP_POLICY_ALLOW_ALL',
      ],
      {
        description:
          'Policy for overlaps.\n Note that this can be changed after a schedule has taken some actions,\n and some changes might produce unintuitive results. In general, the later\n policy overrides the earlier policy.',
        default: undefined,
      },
    ),
  ),
  catchupWindow: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description:
        "Policy for catchups:\n If the Temporal server misses an action due to one or more components\n being down, and comes back up, the action will be run if the scheduled\n time is within this window from the current time.\n This value defaults to one year, and can't be less than 10 seconds.",
    }),
  ),
  pauseOnFailure: t.Optional(
    t.Boolean({
      description:
        'If true, and a workflow run fails or times out, turn on "paused".\n This applies after retry policies: the full chain of retries must fail to\n trigger a pause here.',
    }),
  ),
  keepOriginalWorkflowId: t.Optional(
    t.Boolean({
      description:
        'If true, and the action would start a workflow, a timestamp will not be\n appended to the scheduled workflow id.',
    }),
  ),
})

export const ScheduleStateSchema = t.Object({
  notes: t.Optional(
    t.String({
      description:
        'Informative human-readable message with contextual notes, e.g. the reason\n a schedule is paused. The system may overwrite this message on certain\n conditions, e.g. when pause-on-failure happens.',
    }),
  ),
  paused: t.Optional(
    t.Boolean({ description: 'If true, do not take any actions based on the schedule spec.' }),
  ),
  limitedActions: t.Optional(
    t.Boolean({
      description:
        'If limited_actions is true, decrement remaining_actions after each\n action, and do not take any more scheduled actions if remaining_actions\n is zero. Actions may still be taken by explicit request (i.e. trigger\n immediately or backfill). Skipped actions (due to overlap policy) do not\n count against remaining actions.\n If a schedule has no more remaining actions, then the schedule will be\n subject to automatic deletion (after several days).',
    }),
  ),
  remainingActions: t.Optional(t.String()),
})

export const ScheduleSchema = t.Object({
  spec: t.Optional(ScheduleSpecSchema),
  action: t.Optional(ScheduleActionSchema),
  policies: t.Optional(SchedulePoliciesSchema),
  state: t.Optional(ScheduleStateSchema),
})

export const TriggerImmediatelyRequestSchema = t.Object({
  overlapPolicy: t.Optional(
    t.UnionEnum(
      [
        'SCHEDULE_OVERLAP_POLICY_UNSPECIFIED',
        'SCHEDULE_OVERLAP_POLICY_SKIP',
        'SCHEDULE_OVERLAP_POLICY_BUFFER_ONE',
        'SCHEDULE_OVERLAP_POLICY_BUFFER_ALL',
        'SCHEDULE_OVERLAP_POLICY_CANCEL_OTHER',
        'SCHEDULE_OVERLAP_POLICY_TERMINATE_OTHER',
        'SCHEDULE_OVERLAP_POLICY_ALLOW_ALL',
      ],
      { description: 'If set, override overlap policy for this one request.', default: undefined },
    ),
  ),
  scheduledTime: t.Optional(
    t.Date({
      description:
        'Timestamp used for the identity of the target workflow.\n If not set the default value is the current time.',
    }),
  ),
})

export const SchedulePatchSchema = t.Object({
  triggerImmediately: t.Optional(TriggerImmediatelyRequestSchema),
  backfillRequest: t.Optional(
    t.Array(BackfillRequestSchema, {
      description:
        'If set, runs though the specified time period(s) and takes actions as if that time\n passed by right now, all at once. The overlap policy can be overridden for the\n scope of the backfill.',
    }),
  ),
  pause: t.Optional(
    t.String({
      description:
        'If set, change the state to paused or unpaused (respectively) and set the\n notes field to the value of the string.',
    }),
  ),
  unpause: t.Optional(t.String()),
})

export const CreateScheduleRequestSchema = t.Object(
  {
    namespace: t.Optional(
      t.String({ description: 'The namespace the schedule should be created in.' }),
    ),
    scheduleId: t.Optional(t.String({ description: 'The id of the new schedule.' })),
    schedule: t.Optional(ScheduleSchema),
    initialPatch: t.Optional(SchedulePatchSchema),
    identity: t.Optional(
      t.String({ description: 'The identity of the client who initiated this request.' }),
    ),
    requestId: t.Optional(
      t.String({
        description:
          'A unique identifier for this create request for idempotence. Typically UUIDv4.',
      }),
    ),
    memo: t.Optional(MemoSchema),
    searchAttributes: t.Optional(SearchAttributesSchema),
  },
  {
    description:
      '(-- api-linter: core::0203::optional=disabled\n     aip.dev/not-precedent: field_behavior annotation not available in our gogo fork --)',
  },
)

export const CreateScheduleResponseSchema = t.Object({ conflictToken: t.Optional(t.String()) })

export const CreateWorkerDeploymentRequestSchema = t.Object(
  {
    namespace: t.Optional(t.String()),
    deploymentName: t.Optional(
      t.String({
        description:
          'The name of the Worker Deployment to create. If a Worker Deployment with\n this name already exists, an error will be returned.',
      }),
    ),
    identity: t.Optional(
      t.String({ description: 'Optional. The identity of the client who initiated this request.' }),
    ),
    requestId: t.Optional(
      t.String({
        description:
          'A unique identifier for this create request for idempotence. Typically UUIDv4.',
      }),
    ),
  },
  { description: 'Creates a new WorkerDeployment.' },
)

export const CreateWorkerDeploymentResponseSchema = t.Object({
  conflictToken: t.Optional(
    t.String({
      description:
        'This value is returned so that it can be optionally passed to APIs that\n write to the WorkerDeployment state to ensure that the state did not\n change between this API call and a future write.',
    }),
  ),
})

export const CreateWorkerDeploymentVersionRequestSchema = t.Object(
  {
    namespace: t.Optional(t.String()),
    deploymentVersion: t.Optional(WorkerDeploymentVersionSchema),
    computeConfig: t.Optional(ComputeConfigSchema),
    identity: t.Optional(
      t.String({ description: 'Optional. The identity of the client who initiated this request.' }),
    ),
    requestId: t.Optional(
      t.String({
        description:
          'A unique identifier for this create request for idempotence. Typically UUIDv4.\n If a second request with the same ID is recieved, it is considered a successful no-op.\n Retrying with a different request ID for the same deployment name + build ID is an error.',
      }),
    ),
  },
  { description: 'Creates a new WorkerDeploymentVersion.' },
)

export const CreateWorkerDeploymentVersionResponseSchema = t.Object({})

export const WorkflowRuleSpecActivityStartingTriggerSchema = t.Object(
  {
    predicate: t.Optional(
      t.String({
        description:
          'Activity predicate is a SQL-like string filter parameter.\n It is used to match against workflow data.\n The following activity attributes are supported as part of the predicate:\n - ActivityType: An Activity Type is the mapping of a name to an Activity Definition..\n - ActivityId: The ID of the activity.\n - ActivityAttempt: The number attempts of the activity.\n - BackoffInterval: The current amount of time between scheduled attempts of the activity.\n - ActivityStatus: The status of the activity. Can be one of "Scheduled", "Started", "Paused".\n - TaskQueue: The name of the task queue the workflow specified that the activity should run on.\n Activity predicate support the following operators:\n  * =, !=, >, >=, <, <=\n  * AND, OR, ()\n  * BETWEEN ... AND\n    STARTS_WITH',
      }),
    ),
  },
  { description: 'Activity trigger will be triggered when an activity is about to start.' },
)

export const WorkflowRuleActionActionActivityPauseSchema = t.Object({})

export const WorkflowRuleActionSchema = t.Object({
  activityPause: t.Optional(WorkflowRuleActionActionActivityPauseSchema),
})

export const WorkflowRuleSpecSchema = t.Object({
  id: t.Optional(
    t.String({
      description:
        'The id of the new workflow rule. Must be unique within the namespace.\n Can be set by the user, and can have business meaning.',
    }),
  ),
  activityStart: t.Optional(WorkflowRuleSpecActivityStartingTriggerSchema),
  visibilityQuery: t.Optional(
    t.String({
      description:
        'Restricted Visibility query.\n This query is used to filter workflows in this namespace to which this rule should apply.\n It is applied to any running workflow each time a triggering event occurs, before the trigger predicate is evaluated.\n The following workflow attributes are supported:\n - WorkflowType\n - WorkflowId\n - StartTime\n - ExecutionStatus',
    }),
  ),
  actions: t.Optional(
    t.Array(WorkflowRuleActionSchema, {
      description:
        'WorkflowRuleAction to be taken when the rule is triggered and predicate is matched.',
    }),
  ),
  expirationTime: t.Optional(
    t.Date({
      description:
        'Expiration time of the rule. After this time, the rule will be deleted.\n Can be empty if the rule should never expire.',
    }),
  ),
})

export const CreateWorkflowRuleRequestSchema = t.Object({
  namespace: t.Optional(t.String()),
  spec: t.Optional(WorkflowRuleSpecSchema),
  forceScan: t.Optional(
    t.Boolean({
      description:
        'If true, the rule will be applied to the currently running workflows via batch job.\n If not set , the rule will only be applied when triggering condition is satisfied.\n visibility_query in the rule will be used to select the workflows to apply the rule to.',
    }),
  ),
  requestId: t.Optional(
    t.String({ description: 'Used to de-dupe requests. Typically should be UUID.' }),
  ),
  identity: t.Optional(
    t.String({
      description: 'Identity of the actor who created the rule. Will be stored with the rule.',
    }),
  ),
  description: t.Optional(
    t.String({ description: 'Rule description.Will be stored with the rule.' }),
  ),
})

export const WorkflowRuleSchema = t.Object(
  {
    createTime: t.Optional(t.Date({ description: 'Rule creation time.' })),
    spec: t.Optional(WorkflowRuleSpecSchema),
    createdByIdentity: t.Optional(
      t.String({
        description:
          'Identity of the actor that created the rule\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: It is better reflect the intent this way, we will also have updated_by. --)\n (-- api-linter: core::0142::time-field-names=disabled\n     aip.dev/not-precedent: Same as above. All other options sounds clumsy --)',
      }),
    ),
    description: t.Optional(t.String({ description: 'Rule description.' })),
  },
  {
    description:
      'WorkflowRule describes a rule that can be applied to any workflow in this namespace.',
  },
)

export const CreateWorkflowRuleResponseSchema = t.Object({
  rule: t.Optional(WorkflowRuleSchema),
  jobId: t.Optional(
    t.String({ description: 'Batch Job ID if force-scan flag was provided. Otherwise empty.' }),
  ),
})

export const DataBlobSchema = t.Object({
  encodingType: t.Optional(
    t.UnionEnum(['ENCODING_TYPE_UNSPECIFIED', 'ENCODING_TYPE_PROTO3', 'ENCODING_TYPE_JSON'], {
      default: undefined,
    }),
  ),
  data: t.Optional(t.String()),
})

export const DeclinedTargetVersionUpgradeSchema = t.Object(
  {
    deploymentVersion: t.Optional(WorkerDeploymentVersionSchema),
    revisionNumber: t.Optional(
      t.String({
        description:
          "Revision number of the task queue routing config at the time the target\n was declined. If an incoming target's revision is <= this value, it is\n not newer and is not used for deciding whether or not to suppress the\n upgrade signal.",
      }),
    ),
  },
  {
    description:
      'Wrapper for a target deployment version that the SDK declined to upgrade to.\n See declined_target_version_upgrade on WorkflowExecutionStartedEventAttributes.',
  },
)

export const DeleteNexusEndpointResponseSchema = t.Object({})

export const DeleteScheduleResponseSchema = t.Object({})

export const DeleteWorkerDeploymentResponseSchema = t.Object({})

export const DeleteWorkerDeploymentVersionResponseSchema = t.Object({})

export const DeleteWorkflowRuleResponseSchema = t.Object({})

export const DeploymentInfoTaskQueueInfoSchema = t.Object({
  name: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'TASK_QUEUE_TYPE_UNSPECIFIED',
        'TASK_QUEUE_TYPE_WORKFLOW',
        'TASK_QUEUE_TYPE_ACTIVITY',
        'TASK_QUEUE_TYPE_NEXUS',
      ],
      { default: undefined },
    ),
  ),
  firstPollerTime: t.Optional(
    t.Date({
      description: 'When server saw the first poller for this task queue in this deployment.',
    }),
  ),
})

export const DeploymentInfoSchema = t.Object(
  {
    deployment: t.Optional(DeploymentSchema),
    createTime: t.Optional(t.Date()),
    taskQueueInfos: t.Optional(t.Array(DeploymentInfoTaskQueueInfoSchema)),
    metadata: t.Optional(
      t.Record(t.String(), PayloadSchema, {
        description:
          'A user-defined set of key-values. Can be updated as part of write operations to the\n deployment, such as `SetCurrentDeployment`.',
      }),
    ),
    isCurrent: t.Optional(
      t.Boolean({
        description: 'If this deployment is the current deployment of its deployment series.',
      }),
    ),
  },
  {
    description:
      '`DeploymentInfo` holds information about a deployment. Deployment information is tracked\n automatically by server as soon as the first poll from that deployment reaches the server. There\n can be multiple task queue workers in a single deployment which are listed in this message.\n Deprecated.',
  },
)

export const DeploymentListInfoSchema = t.Object(
  {
    deployment: t.Optional(DeploymentSchema),
    createTime: t.Optional(t.Date()),
    isCurrent: t.Optional(
      t.Boolean({
        description: 'If this deployment is the current deployment of its deployment series.',
      }),
    ),
  },
  {
    description:
      "DeploymentListInfo is an abbreviated set of fields from DeploymentInfo that's returned in\n ListDeployments.\n Deprecated.",
  },
)

export const DeploymentTransitionSchema = t.Object(
  { deployment: t.Optional(DeploymentSchema) },
  {
    description:
      'Holds information about ongoing transition of a workflow execution from one deployment to another.\n Deprecated. Use DeploymentVersionTransition.',
  },
)

export const DeploymentVersionTransitionSchema = t.Object(
  {
    version: t.Optional(t.String({ description: 'Deprecated. Use `deployment_version`.' })),
    deploymentVersion: t.Optional(WorkerDeploymentVersionSchema),
  },
  {
    description:
      'Holds information about ongoing transition of a workflow execution from one worker\n deployment version to another.\n Experimental. Might change in the future.',
  },
)

export const DescribeActivityExecutionResponseSchema = t.Object({
  runId: t.Optional(
    t.String({
      description:
        'The run ID of the activity, useful when run_id was not specified in the request.',
    }),
  ),
  info: t.Optional(ActivityExecutionInfoSchema),
  input: t.Optional(PayloadsSchema),
  outcome: t.Optional(ActivityExecutionOutcomeSchema),
  longPollToken: t.Optional(
    t.String({
      description:
        'Token for follow-on long-poll requests. Absent only if the activity is complete.',
    }),
  ),
  callbacks: t.Optional(
    t.Array(CallbackInfoSchema, {
      description: 'Callbacks attached to this activity execution and their current state.',
    }),
  ),
})

export const DescribeBatchOperationResponseSchema = t.Object({
  operationType: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { description: 'Batch operation type', default: undefined },
    ),
  ),
  jobId: t.Optional(t.String({ description: 'Batch job ID' })),
  state: t.Optional(
    t.UnionEnum(
      [
        'BATCH_OPERATION_STATE_UNSPECIFIED',
        'BATCH_OPERATION_STATE_RUNNING',
        'BATCH_OPERATION_STATE_COMPLETED',
        'BATCH_OPERATION_STATE_FAILED',
      ],
      { description: 'Batch operation state', default: undefined },
    ),
  ),
  startTime: t.Optional(t.Date({ description: 'Batch operation start time' })),
  closeTime: t.Optional(t.Date({ description: 'Batch operation close time' })),
  totalOperationCount: t.Optional(t.String({ description: 'Total operation count' })),
  completeOperationCount: t.Optional(t.String({ description: 'Complete operation count' })),
  failureOperationCount: t.Optional(t.String({ description: 'Failure operation count' })),
  identity: t.Optional(t.String({ description: 'Identity indicates the operator identity' })),
  reason: t.Optional(t.String({ description: 'Reason indicates the reason to stop a operation' })),
})

export const DescribeDeploymentResponseSchema = t.Object(
  { deploymentInfo: t.Optional(DeploymentInfoSchema) },
  { description: '[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later' },
)

export const NamespaceInfoCapabilitiesSchema = t.Object(
  {
    eagerWorkflowStart: t.Optional(
      t.Boolean({ description: 'True if the namespace supports eager workflow start.' }),
    ),
    syncUpdate: t.Optional(
      t.Boolean({ description: 'True if the namespace supports sync update' }),
    ),
    asyncUpdate: t.Optional(
      t.Boolean({ description: 'True if the namespace supports async update' }),
    ),
    workerHeartbeats: t.Optional(
      t.Boolean({ description: 'True if the namespace supports worker heartbeats' }),
    ),
    reportedProblemsSearchAttribute: t.Optional(
      t.Boolean({
        description: 'True if the namespace supports reported problems search attribute',
      }),
    ),
    workflowPause: t.Optional(
      t.Boolean({ description: 'True if the namespace supports pausing workflows' }),
    ),
    standaloneActivities: t.Optional(
      t.Boolean({ description: 'True if the namespace supports standalone activities' }),
    ),
    workerPollCompleteOnShutdown: t.Optional(
      t.Boolean({
        description:
          'True if the namespace supports server-side completion of outstanding worker polls on shutdown.\n When enabled, the server will complete polls for workers that send WorkerInstanceKey in their\n poll requests and call ShutdownWorker with the same WorkerInstanceKey. The poll will return\n an empty response. When this flag is true, workers should allow polls to return gracefully\n rather than terminating any open polls on shutdown.',
      }),
    ),
    pollerAutoscaling: t.Optional(
      t.Boolean({ description: 'True if the namespace supports poller autoscaling' }),
    ),
    workerCommands: t.Optional(
      t.Boolean({
        description:
          'True if the namespace supports worker commands (server-to-worker communication via control queues).',
      }),
    ),
  },
  {
    description:
      'Namespace capability details. Should contain what features are enabled in a namespace.',
  },
)

export const NamespaceInfoLimitsSchema = t.Object({
  blobSizeLimitError: t.Optional(
    t.String({
      description:
        'Maximum size in bytes for payload fields in workflow history events\n (e.g., workflow/activity inputs and results, failure details, signal payloads).\n When exceeded, the server will reject the operation with an error.',
    }),
  ),
  memoSizeLimitError: t.Optional(
    t.String({ description: 'Maximum total memo size in bytes per workflow execution.' }),
  ),
})

export const NamespaceInfoSchema = t.Object({
  name: t.Optional(t.String()),
  state: t.Optional(
    t.UnionEnum(
      [
        'NAMESPACE_STATE_UNSPECIFIED',
        'NAMESPACE_STATE_REGISTERED',
        'NAMESPACE_STATE_DEPRECATED',
        'NAMESPACE_STATE_DELETED',
      ],
      { default: undefined },
    ),
  ),
  description: t.Optional(t.String()),
  ownerEmail: t.Optional(t.String()),
  data: t.Optional(
    t.Record(t.String(), t.String(), {
      description: 'A key-value map for any customized purpose.',
    }),
  ),
  id: t.Optional(t.String()),
  capabilities: t.Optional(NamespaceInfoCapabilitiesSchema),
  limits: t.Optional(NamespaceInfoLimitsSchema),
  supportsSchedules: t.Optional(
    t.Boolean({
      description:
        'Whether scheduled workflows are supported on this namespace. This is only needed\n temporarily while the feature is experimental, so we can give it a high tag.',
    }),
  ),
})

export const NamespaceConfigSchema = t.Object({
  workflowExecutionRetentionTtl: t.Optional(
    t.String({ pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$' }),
  ),
  badBinaries: t.Optional(BadBinariesSchema),
  historyArchivalState: t.Optional(
    t.UnionEnum(
      ['ARCHIVAL_STATE_UNSPECIFIED', 'ARCHIVAL_STATE_DISABLED', 'ARCHIVAL_STATE_ENABLED'],
      {
        description:
          'If unspecified (ARCHIVAL_STATE_UNSPECIFIED) then default server configuration is used.',
        default: undefined,
      },
    ),
  ),
  historyArchivalUri: t.Optional(t.String()),
  visibilityArchivalState: t.Optional(
    t.UnionEnum(
      ['ARCHIVAL_STATE_UNSPECIFIED', 'ARCHIVAL_STATE_DISABLED', 'ARCHIVAL_STATE_ENABLED'],
      {
        description:
          'If unspecified (ARCHIVAL_STATE_UNSPECIFIED) then default server configuration is used.',
        default: undefined,
      },
    ),
  ),
  visibilityArchivalUri: t.Optional(t.String()),
  customSearchAttributeAliases: t.Optional(
    t.Record(t.String(), t.String(), { description: 'Map from field name to alias.' }),
  ),
})

export const NamespaceReplicationConfigSchema = t.Object({
  activeClusterName: t.Optional(t.String()),
  clusters: t.Optional(t.Array(ClusterReplicationConfigSchema)),
  state: t.Optional(
    t.UnionEnum(
      ['REPLICATION_STATE_UNSPECIFIED', 'REPLICATION_STATE_NORMAL', 'REPLICATION_STATE_HANDOVER'],
      { default: undefined },
    ),
  ),
})

export const FailoverStatusSchema = t.Object(
  {
    failoverTime: t.Optional(
      t.Date({
        description: 'Timestamp when the Cluster switched to the following failover_version',
      }),
    ),
    failoverVersion: t.Optional(t.String()),
  },
  { description: 'Represents a historical replication status of a Namespace' },
)

export const DescribeNamespaceResponseSchema = t.Object({
  namespaceInfo: t.Optional(NamespaceInfoSchema),
  config: t.Optional(NamespaceConfigSchema),
  replicationConfig: t.Optional(NamespaceReplicationConfigSchema),
  failoverVersion: t.Optional(t.String()),
  isGlobalNamespace: t.Optional(t.Boolean()),
  failoverHistory: t.Optional(
    t.Array(FailoverStatusSchema, {
      description:
        'Contains the historical state of failover_versions for the cluster, truncated to contain only the last N\n states to ensure that the list does not grow unbounded.',
    }),
  ),
})

export const NexusOperationExecutionCancellationInfoSchema = t.Object(
  {
    requestedTime: t.Optional(t.Date({ description: 'The time when cancellation was requested.' })),
    state: t.Optional(
      t.UnionEnum(
        [
          'NEXUS_OPERATION_CANCELLATION_STATE_UNSPECIFIED',
          'NEXUS_OPERATION_CANCELLATION_STATE_SCHEDULED',
          'NEXUS_OPERATION_CANCELLATION_STATE_BACKING_OFF',
          'NEXUS_OPERATION_CANCELLATION_STATE_SUCCEEDED',
          'NEXUS_OPERATION_CANCELLATION_STATE_FAILED',
          'NEXUS_OPERATION_CANCELLATION_STATE_TIMED_OUT',
          'NEXUS_OPERATION_CANCELLATION_STATE_BLOCKED',
        ],
        { default: undefined },
      ),
    ),
    attempt: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of attempts made to deliver the cancel operation request.\n This number represents a minimum bound since the attempt is incremented after the request completes.',
      }),
    ),
    lastAttemptCompleteTime: t.Optional(
      t.Date({ description: 'The time when the last attempt completed.' }),
    ),
    lastAttemptFailure: t.Optional(FailureSchema),
    nextAttemptScheduleTime: t.Optional(
      t.Date({ description: 'The time when the next attempt is scheduled.' }),
    ),
    blockedReason: t.Optional(
      t.String({
        description: 'If the state is BLOCKED, blocked reason provides additional information.',
      }),
    ),
    reason: t.Optional(
      t.String({
        description: 'A reason that may be specified in the CancelNexusOperationRequest.',
      }),
    ),
  },
  {
    description:
      'NexusOperationExecutionCancellationInfo contains the state of a Nexus operation cancellation.',
  },
)

export const NexusOperationExecutionInfoSchema = t.Object(
  {
    operationId: t.Optional(
      t.String({
        description:
          'Unique identifier of this Nexus operation within its namespace along with run ID (below).',
      }),
    ),
    runId: t.Optional(t.String()),
    endpoint: t.Optional(
      t.String({
        description: "Endpoint name, resolved to a URL via the cluster's endpoint registry.",
      }),
    ),
    service: t.Optional(t.String({ description: 'Service name.' })),
    operation: t.Optional(t.String({ description: 'Operation name.' })),
    status: t.Optional(
      t.UnionEnum(
        [
          'NEXUS_OPERATION_EXECUTION_STATUS_UNSPECIFIED',
          'NEXUS_OPERATION_EXECUTION_STATUS_RUNNING',
          'NEXUS_OPERATION_EXECUTION_STATUS_COMPLETED',
          'NEXUS_OPERATION_EXECUTION_STATUS_FAILED',
          'NEXUS_OPERATION_EXECUTION_STATUS_CANCELED',
          'NEXUS_OPERATION_EXECUTION_STATUS_TERMINATED',
          'NEXUS_OPERATION_EXECUTION_STATUS_TIMED_OUT',
        ],
        {
          description:
            'A general status for this operation, indicates whether it is currently running or in one of the terminal statuses.\n Updated once when the operation is originally scheduled, and again when it reaches a terminal status.',
          default: undefined,
        },
      ),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
          'PENDING_NEXUS_OPERATION_STATE_UNSPECIFIED',
          'PENDING_NEXUS_OPERATION_STATE_SCHEDULED',
          'PENDING_NEXUS_OPERATION_STATE_BACKING_OFF',
          'PENDING_NEXUS_OPERATION_STATE_STARTED',
          'PENDING_NEXUS_OPERATION_STATE_BLOCKED',
        ],
        {
          description: 'More detailed breakdown of NEXUS_OPERATION_EXECUTION_STATUS_RUNNING.',
          default: undefined,
        },
      ),
    ),
    scheduleToCloseTimeout: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Schedule-to-close timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    scheduleToStartTimeout: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Schedule-to-start timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    startToCloseTimeout: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Start-to-close timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    attempt: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of attempts made to deliver the start operation request.\n This number is approximate, it is incremented when a task is added to the history queue.\n In practice, there could be more attempts if a task is executed but fails to commit, or less attempts if a task\n was never executed.',
      }),
    ),
    scheduleTime: t.Optional(
      t.Date({
        description:
          'Time the operation was originally scheduled via a StartNexusOperation request.',
      }),
    ),
    expirationTime: t.Optional(
      t.Date({ description: 'Scheduled time + schedule to close timeout.' }),
    ),
    closeTime: t.Optional(
      t.Date({ description: 'Time when the operation transitioned to a closed state.' }),
    ),
    lastAttemptCompleteTime: t.Optional(
      t.Date({ description: 'The time when the last attempt completed.' }),
    ),
    lastAttemptFailure: t.Optional(FailureSchema),
    nextAttemptScheduleTime: t.Optional(
      t.Date({ description: 'The time when the next attempt is scheduled.' }),
    ),
    executionDuration: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Elapsed time from schedule_time to now for running operations or to close_time for closed\n operations, including all attempts and backoff between attempts.',
      }),
    ),
    cancellationInfo: t.Optional(NexusOperationExecutionCancellationInfoSchema),
    blockedReason: t.Optional(
      t.String({
        description: 'If the state is BLOCKED, blocked reason provides additional information.',
      }),
    ),
    requestId: t.Optional(
      t.String({
        description:
          'Server-generated request ID used as an idempotency token when submitting start requests to\n the handler. Distinct from the request_id in StartNexusOperationRequest, which is the\n caller-side idempotency key for the StartNexusOperation RPC itself.',
      }),
    ),
    operationToken: t.Optional(
      t.String({
        description:
          'Operation token. Only set for asynchronous operations after a successful StartOperation call.',
      }),
    ),
    stateTransitionCount: t.Optional(
      t.String({
        description: "Incremented each time the operation's state is mutated in persistence.",
      }),
    ),
    searchAttributes: t.Optional(SearchAttributesSchema),
    nexusHeader: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Header for context propagation and tracing purposes.',
      }),
    ),
    userMetadata: t.Optional(UserMetadataSchema),
    links: t.Optional(
      t.Array(LinkSchema, {
        description: 'Links attached by the handler of this operation on start or completion.',
      }),
    ),
    identity: t.Optional(
      t.String({ description: 'The identity of the client who started this operation.' }),
    ),
  },
  {
    description:
      'Full current state of a standalone Nexus operation, as of the time of the request.',
  },
)

export const DescribeNexusOperationExecutionResponseSchema = t.Object({
  runId: t.Optional(
    t.String({
      description:
        'The run ID of the operation, useful when run_id was not specified in the request.',
    }),
  ),
  info: t.Optional(NexusOperationExecutionInfoSchema),
  input: t.Optional(PayloadSchema),
  result: t.Optional(PayloadSchema),
  failure: t.Optional(FailureSchema),
  longPollToken: t.Optional(
    t.String({
      description:
        'Token for follow-on long-poll requests. Absent only if the operation is complete.',
    }),
  ),
})

export const ScheduleActionResultSchema = t.Object({
  scheduleTime: t.Optional(
    t.Date({
      description: 'Time that the action was taken (according to the schedule, including jitter).',
    }),
  ),
  actualTime: t.Optional(t.Date({ description: 'Time that the action was taken (real time).' })),
  startWorkflowResult: t.Optional(WorkflowExecutionSchema),
  startWorkflowStatus: t.Optional(
    t.UnionEnum(
      [
        'WORKFLOW_EXECUTION_STATUS_UNSPECIFIED',
        'WORKFLOW_EXECUTION_STATUS_RUNNING',
        'WORKFLOW_EXECUTION_STATUS_COMPLETED',
        'WORKFLOW_EXECUTION_STATUS_FAILED',
        'WORKFLOW_EXECUTION_STATUS_CANCELED',
        'WORKFLOW_EXECUTION_STATUS_TERMINATED',
        'WORKFLOW_EXECUTION_STATUS_CONTINUED_AS_NEW',
        'WORKFLOW_EXECUTION_STATUS_TIMED_OUT',
        'WORKFLOW_EXECUTION_STATUS_PAUSED',
      ],
      {
        description:
          "If the action was start_workflow, this field will reflect an\n eventually-consistent view of the started workflow's status.",
        default: undefined,
      },
    ),
  ),
})

export const ScheduleInfoSchema = t.Object({
  actionCount: t.Optional(t.String({ description: 'Number of actions taken so far.' })),
  missedCatchupWindow: t.Optional(
    t.String({
      description:
        'Number of times a scheduled action was skipped due to missing the catchup window.',
    }),
  ),
  overlapSkipped: t.Optional(
    t.String({ description: 'Number of skipped actions due to overlap.' }),
  ),
  bufferDropped: t.Optional(
    t.String({ description: 'Number of dropped actions due to buffer limit.' }),
  ),
  bufferSize: t.Optional(
    t.String({
      description:
        'Number of actions in the buffer. The buffer holds the actions that cannot\n be immediately triggered (due to the overlap policy). These actions can be a result of\n the normal schedule or a backfill.',
    }),
  ),
  runningWorkflows: t.Optional(
    t.Array(WorkflowExecutionSchema, {
      description:
        'Currently-running workflows started by this schedule. (There might be\n more than one if the overlap policy allows overlaps.)\n Note that the run_ids in here are the original execution run ids as\n started by the schedule. If the workflows retried, did continue-as-new,\n or were reset, they might still be running but with a different run_id.',
    }),
  ),
  recentActions: t.Optional(
    t.Array(ScheduleActionResultSchema, {
      description: 'Most recent ten actual action times (including manual triggers).',
    }),
  ),
  futureActionTimes: t.Optional(
    t.Array(t.Date(), { description: 'Next ten scheduled action times.' }),
  ),
  createTime: t.Optional(
    t.Date({ description: 'Timestamps of schedule creation and last update.' }),
  ),
  updateTime: t.Optional(t.Date()),
  invalidScheduleError: t.Optional(t.String({ description: 'Deprecated.' })),
})

export const DescribeScheduleResponseSchema = t.Object({
  schedule: t.Optional(ScheduleSchema),
  info: t.Optional(ScheduleInfoSchema),
  memo: t.Optional(MemoSchema),
  searchAttributes: t.Optional(SearchAttributesSchema),
  conflictToken: t.Optional(
    t.String({
      description:
        'This value can be passed back to UpdateSchedule to ensure that the\n schedule was not modified between a Describe and an Update, which could\n lead to lost updates and other confusion.',
    }),
  ),
})

export const WorkerVersionCapabilitiesSchema = t.Object(
  {
    buildId: t.Optional(t.String({ description: 'An opaque whole-worker identifier' })),
    useVersioning: t.Optional(
      t.Boolean({
        description:
          'If set, the worker is opting in to worker versioning, and wishes to only receive appropriate\n tasks.',
      }),
    ),
    deploymentSeriesName: t.Optional(
      t.String({
        description: 'Must be sent if user has set a deployment series name (versioning-3).',
      }),
    ),
  },
  {
    description:
      'Identifies the version that a worker is compatible with when polling or identifying itself,\n and whether or not this worker is opting into the build-id based versioning feature. This is\n used by matching to determine which workers ought to receive what tasks.\n Deprecated. Use WorkerDeploymentOptions instead.',
  },
)

export const WorkerDeploymentOptionsSchema = t.Object(
  {
    deploymentName: t.Optional(
      t.String({ description: 'Required when `worker_versioning_mode==VERSIONED`.' }),
    ),
    buildId: t.Optional(
      t.String({
        description:
          'The Build ID of the worker. Required when `worker_versioning_mode==VERSIONED`, in which case,\n the worker will be part of a Deployment Version.',
      }),
    ),
    workerVersioningMode: t.Optional(
      t.UnionEnum(
        [
          'WORKER_VERSIONING_MODE_UNSPECIFIED',
          'WORKER_VERSIONING_MODE_UNVERSIONED',
          'WORKER_VERSIONING_MODE_VERSIONED',
        ],
        {
          description:
            'Required. Versioning Mode for this worker. Must be the same for all workers with the\n same `deployment_name` and `build_id` combination, across all Task Queues.\n When `worker_versioning_mode==VERSIONED`, the worker will be part of a Deployment Version.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Worker Deployment options set in SDK that need to be sent to server in every poll.',
  },
)

export const PollerInfoSchema = t.Object({
  lastAccessTime: t.Optional(t.Date()),
  identity: t.Optional(t.String()),
  ratePerSecond: t.Optional(t.Number({ format: 'double' })),
  workerVersionCapabilities: t.Optional(WorkerVersionCapabilitiesSchema),
  deploymentOptions: t.Optional(WorkerDeploymentOptionsSchema),
})

export const TaskQueueStatsSchema = t.Object(
  {
    approximateBacklogCount: t.Optional(
      t.String({
        description:
          'The approximate number of tasks backlogged in this task queue. May count expired tasks but eventually\n converges to the right value. Can be relied upon for scaling decisions.\n\n Special note for workflow task queue type: this metric does not count sticky queue tasks. However, because\n those tasks only remain valid for a few seconds, the inaccuracy becomes less significant as the backlog size\n grows.',
      }),
    ),
    approximateBacklogAge: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Approximate age of the oldest task in the backlog based on the creation time of the task at the head of\n the queue. Can be relied upon for scaling decisions.\n\n Special note for workflow task queue type: this metric does not count sticky queue tasks. However, because\n those tasks only remain valid for a few seconds, they should not affect the result when backlog is older than\n few seconds.',
      }),
    ),
    tasksAddRate: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The approximate tasks per second added to the task queue, averaging the last 30 seconds. These includes tasks\n whether or not they were added to/dispatched from the backlog or they were dispatched immediately without going\n to the backlog (sync-matched).\n\n The difference between `tasks_add_rate` and `tasks_dispatch_rate` is a reliable metric for the rate at which\n backlog grows/shrinks.\n\n Note: the actual tasks delivered to the workers may significantly be higher than the numbers reported by\n tasks_add_rate, because:\n - Tasks can be sent to workers without going to the task queue. This is called Eager dispatch. Eager dispatch is\n   enable for activities by default in the latest SDKs.\n - Tasks going to Sticky queue are not accounted for. Note that, typically, only the first workflow task of each\n   workflow goes to a normal queue, and the rest workflow tasks go to the Sticky queue associated with a specific\n   worker instance.',
      }),
    ),
    tasksDispatchRate: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The approximate tasks per second dispatched from the task queue, averaging the last 30 seconds. These includes\n tasks whether or not they were added to/dispatched from the backlog or they were dispatched immediately without\n going to the backlog (sync-matched).\n\n The difference between `tasks_add_rate` and `tasks_dispatch_rate` is a reliable metric for the rate at which\n backlog grows/shrinks.\n\n Note: the actual tasks delivered to the workers may significantly be higher than the numbers reported by\n tasks_dispatch_rate, because:\n - Tasks can be sent to workers without going to the task queue. This is called Eager dispatch. Eager dispatch is\n   enable for activities by default in the latest SDKs.\n - Tasks going to Sticky queue are not accounted for. Note that, typically, only the first workflow task of each\n   workflow goes to a normal queue, and the rest workflow tasks go to the Sticky queue associated with a specific\n   worker instance.',
      }),
    ),
  },
  {
    description:
      'TaskQueueStats contains statistics about task queue backlog and activity.\n\n For workflow task queue type, this result is partial because tasks sent to sticky queues are not included. Read\n comments above each metric to understand the impact of sticky queue exclusion on that metric accuracy.',
  },
)

export const TaskQueueVersioningInfoSchema = t.Object({
  currentDeploymentVersion: t.Optional(WorkerDeploymentVersionSchema),
  currentVersion: t.Optional(
    t.String({ description: 'Deprecated. Use `current_deployment_version`.' }),
  ),
  rampingDeploymentVersion: t.Optional(WorkerDeploymentVersionSchema),
  rampingVersion: t.Optional(
    t.String({ description: 'Deprecated. Use `ramping_deployment_version`.' }),
  ),
  rampingVersionPercentage: t.Optional(
    t.Number({
      format: 'float',
      description:
        'Percentage of tasks that are routed to the Ramping Version instead of the Current Version.\n Valid range: [0, 100]. A 100% value means the Ramping Version is receiving full traffic but\n not yet "promoted" to be the Current Version, likely due to pending validations.\n A 0% value means the Ramping Version is receiving no traffic.',
    }),
  ),
  updateTime: t.Optional(
    t.Date({ description: 'Last time versioning information of this Task Queue changed.' }),
  ),
})

export const RateLimitSchema = t.Object({
  requestsPerSecond: t.Optional(
    t.Number({ format: 'float', description: 'Zero is a valid rate limit.' }),
  ),
})

export const RateLimitConfigSchema = t.Object({
  rateLimit: t.Optional(RateLimitSchema),
  metadata: t.Optional(ConfigMetadataSchema),
})

export const TaskQueueConfigSchema = t.Object({
  queueRateLimit: t.Optional(RateLimitConfigSchema),
  fairnessKeysRateLimitDefault: t.Optional(RateLimitConfigSchema),
  fairnessWeightOverrides: t.Optional(
    t.Record(t.String(), t.Number({ format: 'float' }), {
      description: 'If set, overrides the fairness weights for the corresponding fairness keys.',
    }),
  ),
})

export const DescribeTaskQueueResponseEffectiveRateLimitSchema = t.Object({
  requestsPerSecond: t.Optional(
    t.Number({ format: 'float', description: 'The effective rate limit for the task queue.' }),
  ),
  rateLimitSource: t.Optional(
    t.UnionEnum(
      [
        'RATE_LIMIT_SOURCE_UNSPECIFIED',
        'RATE_LIMIT_SOURCE_API',
        'RATE_LIMIT_SOURCE_WORKER',
        'RATE_LIMIT_SOURCE_SYSTEM',
      ],
      {
        description:
          'Source of the RateLimit Configuration,which can be one of the following values:\n - SOURCE_API: The rate limit that is set via the TaskQueueConfig api.\n - SOURCE_WORKER: The rate limit is the value set using the workerOptions in TaskQueueActivitiesPerSecond.\n - SOURCE_SYSTEM: The rate limit is the default value set by the system',
        default: undefined,
      },
    ),
  ),
})

export const TaskIdBlockSchema = t.Object({
  startId: t.Optional(t.String()),
  endId: t.Optional(t.String()),
})

export const TaskQueueStatusSchema = t.Object(
  {
    backlogCountHint: t.Optional(t.String()),
    readLevel: t.Optional(t.String()),
    ackLevel: t.Optional(t.String()),
    ratePerSecond: t.Optional(t.Number({ format: 'double' })),
    taskIdBlock: t.Optional(TaskIdBlockSchema),
  },
  {
    description:
      'Deprecated. Use `InternalTaskQueueStatus`. This is kept until `DescribeTaskQueue` supports legacy behavior.',
  },
)

export const TaskQueueTypeInfoSchema = t.Object({
  pollers: t.Optional(
    t.Array(PollerInfoSchema, {
      description:
        'Unversioned workers (with `useVersioning=false`) are reported in unversioned result even if they set a Build ID.',
    }),
  ),
  stats: t.Optional(TaskQueueStatsSchema),
})

export const TaskQueueVersionInfoSchema = t.Object({
  typesInfo: t.Optional(
    t.Record(t.String(), TaskQueueTypeInfoSchema, {
      description:
        'Task Queue info per Task Type. Key is the numerical value of the temporal.api.enums.v1.TaskQueueType enum.',
    }),
  ),
  taskReachability: t.Optional(
    t.UnionEnum(
      [
        'BUILD_ID_TASK_REACHABILITY_UNSPECIFIED',
        'BUILD_ID_TASK_REACHABILITY_REACHABLE',
        'BUILD_ID_TASK_REACHABILITY_CLOSED_WORKFLOWS_ONLY',
        'BUILD_ID_TASK_REACHABILITY_UNREACHABLE',
      ],
      {
        description:
          "Task Reachability is eventually consistent; there may be a delay until it converges to the most\n accurate value but it is designed in a way to take the more conservative side until it converges.\n For example REACHABLE is more conservative than CLOSED_WORKFLOWS_ONLY.\n\n Note: future activities who inherit their workflow's Build ID but not its Task Queue will not be\n accounted for reachability as server cannot know if they'll happen as they do not use\n assignment rules of their Task Queue. Same goes for Child Workflows or Continue-As-New Workflows\n who inherit the parent/previous workflow's Build ID but not its Task Queue. In those cases, make\n sure to query reachability for the parent/previous workflow's Task Queue as well.",
        default: undefined,
      },
    ),
  ),
})

export const DescribeTaskQueueResponseSchema = t.Object({
  pollers: t.Optional(t.Array(PollerInfoSchema)),
  stats: t.Optional(TaskQueueStatsSchema),
  statsByPriorityKey: t.Optional(
    t.Record(t.String(), TaskQueueStatsSchema, {
      description:
        'Task queue stats breakdown by priority key. Only contains actively used priority keys.\n Only set if `report_stats` is set on the request.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "by" is used to clarify the keys and values. --)',
    }),
  ),
  versioningInfo: t.Optional(TaskQueueVersioningInfoSchema),
  config: t.Optional(TaskQueueConfigSchema),
  effectiveRateLimit: t.Optional(DescribeTaskQueueResponseEffectiveRateLimitSchema),
  taskQueueStatus: t.Optional(TaskQueueStatusSchema),
  versionsInfo: t.Optional(
    t.Record(t.String(), TaskQueueVersionInfoSchema, {
      description:
        'Deprecated.\n Only returned in ENHANCED mode.\n This map contains Task Queue information for each Build ID. Empty string as key value means unversioned.',
    }),
  ),
})

export const VersionDrainageInfoSchema = t.Object(
  {
    status: t.Optional(
      t.UnionEnum(
        [
          'VERSION_DRAINAGE_STATUS_UNSPECIFIED',
          'VERSION_DRAINAGE_STATUS_DRAINING',
          'VERSION_DRAINAGE_STATUS_DRAINED',
        ],
        {
          description:
            'Set to DRAINING when the version first stops accepting new executions (is no longer current or ramping).\n Set to DRAINED when no more open pinned workflows exist on this version.',
          default: undefined,
        },
      ),
    ),
    lastChangedTime: t.Optional(t.Date({ description: 'Last time the drainage status changed.' })),
    lastCheckedTime: t.Optional(
      t.Date({ description: 'Last time the system checked for drainage of this version.' }),
    ),
  },
  {
    description:
      'Information about workflow drainage to help the user determine when it is safe\n to decommission a Version. Not present while version is current or ramping.',
  },
)

export const WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema = t.Object({
  version: t.Optional(t.String({ description: 'Deprecated. Use `deployment_version`.' })),
  status: t.Optional(
    t.UnionEnum(
      [
        'WORKER_DEPLOYMENT_VERSION_STATUS_UNSPECIFIED',
        'WORKER_DEPLOYMENT_VERSION_STATUS_INACTIVE',
        'WORKER_DEPLOYMENT_VERSION_STATUS_CURRENT',
        'WORKER_DEPLOYMENT_VERSION_STATUS_RAMPING',
        'WORKER_DEPLOYMENT_VERSION_STATUS_DRAINING',
        'WORKER_DEPLOYMENT_VERSION_STATUS_DRAINED',
        'WORKER_DEPLOYMENT_VERSION_STATUS_CREATED',
      ],
      { description: 'The status of the Worker Deployment Version.', default: undefined },
    ),
  ),
  deploymentVersion: t.Optional(WorkerDeploymentVersionSchema),
  createTime: t.Optional(t.Date()),
  drainageStatus: t.Optional(
    t.UnionEnum(
      [
        'VERSION_DRAINAGE_STATUS_UNSPECIFIED',
        'VERSION_DRAINAGE_STATUS_DRAINING',
        'VERSION_DRAINAGE_STATUS_DRAINED',
      ],
      { description: 'Deprecated. Use `drainage_info` instead.', default: undefined },
    ),
  ),
  drainageInfo: t.Optional(VersionDrainageInfoSchema),
  currentSinceTime: t.Optional(
    t.Date({
      description:
        "Unset if not current.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: 'Since' captures the field semantics despite being a preposition. --)",
    }),
  ),
  rampingSinceTime: t.Optional(
    t.Date({
      description:
        "Unset if not ramping. Updated when the version first starts ramping, not on each ramp change.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: 'Since' captures the field semantics despite being a preposition. --)",
    }),
  ),
  routingUpdateTime: t.Optional(
    t.Date({
      description:
        'Last time `current_since_time`, `ramping_since_time, or `ramp_percentage` of this version changed.',
    }),
  ),
  firstActivationTime: t.Optional(
    t.Date({ description: 'Timestamp when this version first became current or ramping.' }),
  ),
  lastCurrentTime: t.Optional(
    t.Date({
      description:
        'Timestamp when this version last became current.\n Can be used to determine whether a version has ever been Current.',
    }),
  ),
  lastDeactivationTime: t.Optional(
    t.Date({
      description:
        'Timestamp when this version last stopped being current or ramping.\n Cleared if the version becomes current or ramping again.',
    }),
  ),
  computeConfig: t.Optional(ComputeConfigSummarySchema),
})

export const RoutingConfigSchema = t.Object({
  currentDeploymentVersion: t.Optional(WorkerDeploymentVersionSchema),
  currentVersion: t.Optional(
    t.String({ description: 'Deprecated. Use `current_deployment_version`.' }),
  ),
  rampingDeploymentVersion: t.Optional(WorkerDeploymentVersionSchema),
  rampingVersion: t.Optional(
    t.String({ description: 'Deprecated. Use `ramping_deployment_version`.' }),
  ),
  rampingVersionPercentage: t.Optional(
    t.Number({
      format: 'float',
      description:
        'Percentage of tasks that are routed to the Ramping Version instead of the Current Version.\n Valid range: [0, 100]. A 100% value means the Ramping Version is receiving full traffic but\n not yet "promoted" to be the Current Version, likely due to pending validations.\n A 0% value means the Ramping Version is receiving no traffic.',
    }),
  ),
  currentVersionChangedTime: t.Optional(
    t.Date({ description: 'Last time current version was changed.' }),
  ),
  rampingVersionChangedTime: t.Optional(
    t.Date({
      description:
        'Last time ramping version was changed. Not updated if only the ramp percentage changes.',
    }),
  ),
  rampingVersionPercentageChangedTime: t.Optional(
    t.Date({
      description:
        'Last time ramping version percentage was changed.\n If ramping version is changed, this is also updated, even if the percentage stays the same.',
    }),
  ),
  revisionNumber: t.Optional(
    t.String({
      description:
        'Monotonically increasing value which is incremented on every mutation\n to any field of this message to achieve eventual consistency between task queues and their partitions.',
    }),
  ),
})

export const WorkerDeploymentInfoSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description: 'Identifies a Worker Deployment. Must be unique within the namespace.',
      }),
    ),
    versionSummaries: t.Optional(
      t.Array(WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema, {
        description:
          'Deployment Versions that are currently tracked in this Deployment. A DeploymentVersion will be\n cleaned up automatically if all the following conditions meet:\n - It does not receive new executions (is not current or ramping)\n - It has no active pollers (see WorkerDeploymentVersionInfo.pollers_status)\n - It is drained (see WorkerDeploymentVersionInfo.drainage_status)',
      }),
    ),
    createTime: t.Optional(t.Date()),
    routingConfig: t.Optional(RoutingConfigSchema),
    lastModifierIdentity: t.Optional(
      t.String({
        description:
          'Identity of the last client who modified the configuration of this Deployment. Set to the\n `identity` value sent by APIs such as `SetWorkerDeploymentCurrentVersion` and\n `SetWorkerDeploymentRampingVersion`.',
      }),
    ),
    managerIdentity: t.Optional(
      t.String({
        description:
          'Identity of the client that has the exclusive right to make changes to this Worker Deployment.\n Empty by default.\n If this is set, clients whose identity does not match `manager_identity` will not be able to make changes\n to this Worker Deployment. They can either set their own identity as the manager or unset the field to proceed.',
      }),
    ),
    routingConfigUpdateState: t.Optional(
      t.UnionEnum(
        [
          'ROUTING_CONFIG_UPDATE_STATE_UNSPECIFIED',
          'ROUTING_CONFIG_UPDATE_STATE_IN_PROGRESS',
          'ROUTING_CONFIG_UPDATE_STATE_COMPLETED',
        ],
        {
          description:
            'Indicates whether the routing_config has been fully propagated to all\n relevant task queues and their partitions.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'A Worker Deployment (Deployment, for short) represents all workers serving\n a shared set of Task Queues. Typically, a Deployment represents one service or\n application.\n A Deployment contains multiple Deployment Versions, each representing a different\n version of workers. (see documentation of WorkerDeploymentVersionInfo)\n Deployment records are created in Temporal server automatically when their\n first poller arrives to the server.',
  },
)

export const DescribeWorkerDeploymentResponseSchema = t.Object({
  conflictToken: t.Optional(
    t.String({
      description:
        'This value is returned so that it can be optionally passed to APIs\n that write to the Worker Deployment state to ensure that the state\n did not change between this read and a future write.',
    }),
  ),
  workerDeploymentInfo: t.Optional(WorkerDeploymentInfoSchema),
})

export const WorkerDeploymentVersionInfoVersionTaskQueueInfoSchema = t.Object({
  name: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'TASK_QUEUE_TYPE_UNSPECIFIED',
        'TASK_QUEUE_TYPE_WORKFLOW',
        'TASK_QUEUE_TYPE_ACTIVITY',
        'TASK_QUEUE_TYPE_NEXUS',
      ],
      { default: undefined },
    ),
  ),
})

export const VersionMetadataSchema = t.Object({
  entries: t.Optional(
    t.Record(t.String(), PayloadSchema, { description: 'Arbitrary key-values.' }),
  ),
})

export const WorkerDeploymentVersionInfoSchema = t.Object(
  {
    version: t.Optional(t.String({ description: 'Deprecated. Use `deployment_version`.' })),
    status: t.Optional(
      t.UnionEnum(
        [
          'WORKER_DEPLOYMENT_VERSION_STATUS_UNSPECIFIED',
          'WORKER_DEPLOYMENT_VERSION_STATUS_INACTIVE',
          'WORKER_DEPLOYMENT_VERSION_STATUS_CURRENT',
          'WORKER_DEPLOYMENT_VERSION_STATUS_RAMPING',
          'WORKER_DEPLOYMENT_VERSION_STATUS_DRAINING',
          'WORKER_DEPLOYMENT_VERSION_STATUS_DRAINED',
          'WORKER_DEPLOYMENT_VERSION_STATUS_CREATED',
        ],
        { description: 'The status of the Worker Deployment Version.', default: undefined },
      ),
    ),
    deploymentVersion: t.Optional(WorkerDeploymentVersionSchema),
    deploymentName: t.Optional(
      t.String({ description: 'Deprecated. User deployment_version.deployment_name.' }),
    ),
    createTime: t.Optional(t.Date()),
    routingChangedTime: t.Optional(
      t.Date({
        description:
          'Last time `current_since_time`, `ramping_since_time, or `ramp_percentage` of this version changed.',
      }),
    ),
    currentSinceTime: t.Optional(
      t.Date({
        description:
          "(-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: 'Since' captures the field semantics despite being a preposition. --)\n Unset if not current.",
      }),
    ),
    rampingSinceTime: t.Optional(
      t.Date({
        description:
          "(-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: 'Since' captures the field semantics despite being a preposition. --)\n Unset if not ramping. Updated when the version first starts ramping, not on each ramp change.",
      }),
    ),
    firstActivationTime: t.Optional(
      t.Date({ description: 'Timestamp when this version first became current or ramping.' }),
    ),
    lastCurrentTime: t.Optional(
      t.Date({
        description:
          'Timestamp when this version last became current.\n Can be used to determine whether a version has ever been Current.',
      }),
    ),
    lastDeactivationTime: t.Optional(
      t.Date({
        description:
          'Timestamp when this version last stopped being current or ramping.\n Cleared if the version becomes current or ramping again.',
      }),
    ),
    rampPercentage: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Range: [0, 100]. Must be zero if the version is not ramping (i.e. `ramping_since_time` is nil).\n Can be in the range [0, 100] if the version is ramping.',
      }),
    ),
    taskQueueInfos: t.Optional(
      t.Array(WorkerDeploymentVersionInfoVersionTaskQueueInfoSchema, {
        description:
          'All the Task Queues that have ever polled from this Deployment version.\n Deprecated. Use `version_task_queues` in DescribeWorkerDeploymentVersionResponse instead.',
      }),
    ),
    drainageInfo: t.Optional(VersionDrainageInfoSchema),
    metadata: t.Optional(VersionMetadataSchema),
    computeConfig: t.Optional(ComputeConfigSchema),
    lastModifierIdentity: t.Optional(
      t.String({
        description:
          'Identity of the last client who modified the configuration of this Version.\n As of now, this field only covers changes through the following APIs:\n - `CreateWorkerDeploymentVersion`\n - `UpdateWorkerDeploymentVersionComputeConfig`\n - `UpdateWorkerDeploymentVersionMetadata`',
      }),
    ),
  },
  {
    description:
      'A Worker Deployment Version (Version, for short) represents all workers of the same\n code and config within a Deployment. Workers of the same Version are expected to\n behave exactly the same so when executions move between them there are no\n non-determinism issues.\n Worker Deployment Versions are created in Temporal server automatically when\n their first poller arrives to the server.',
  },
)

export const DescribeWorkerDeploymentVersionResponseVersionTaskQueueSchema = t.Object({
  name: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'TASK_QUEUE_TYPE_UNSPECIFIED',
        'TASK_QUEUE_TYPE_WORKFLOW',
        'TASK_QUEUE_TYPE_ACTIVITY',
        'TASK_QUEUE_TYPE_NEXUS',
      ],
      { default: undefined },
    ),
  ),
  stats: t.Optional(TaskQueueStatsSchema),
  statsByPriorityKey: t.Optional(
    t.Record(t.String(), TaskQueueStatsSchema, {
      description:
        'Task queue stats breakdown by priority key. Only contains actively used priority keys.\n Only set if `report_task_queue_stats` is set to true in the request.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "by" is used to clarify the key. --)',
    }),
  ),
})

export const DescribeWorkerDeploymentVersionResponseSchema = t.Object({
  workerDeploymentVersionInfo: t.Optional(WorkerDeploymentVersionInfoSchema),
  versionTaskQueues: t.Optional(
    t.Array(DescribeWorkerDeploymentVersionResponseVersionTaskQueueSchema, {
      description: 'All the Task Queues that have ever polled from this Deployment version.',
    }),
  ),
})

export const WorkerHostInfoSchema = t.Object(
  {
    hostName: t.Optional(t.String({ description: 'Worker host identifier.' })),
    workerGroupingKey: t.Optional(
      t.String({
        description:
          'Worker grouping identifier. A key to group workers that share the same client+namespace+process.\n This will be used to build the worker command nexus task queue name:\n "temporal-sys/worker-commands/{worker_grouping_key}"',
      }),
    ),
    processId: t.Optional(
      t.String({
        description:
          'Worker process identifier. This id only needs to be unique\n within one host (so using e.g. a unix pid would be appropriate).',
      }),
    ),
    currentHostCpuUsage: t.Optional(
      t.Number({
        format: 'float',
        description:
          'System used CPU as a float in the range [0.0, 1.0] where 1.0 is defined as all\n cores on the host pegged.',
      }),
    ),
    currentHostMemUsage: t.Optional(
      t.Number({
        format: 'float',
        description:
          'System used memory as a float in the range [0.0, 1.0] where 1.0 is defined as\n all available memory on the host is used.',
      }),
    ),
  },
  { description: 'Holds everything needed to identify the worker host/process context' },
)

export const WorkerSlotsInfoSchema = t.Object({
  currentAvailableSlots: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Number of slots available for the worker to specific tasks.\n May be -1 if the upper bound is not known.',
    }),
  ),
  currentUsedSlots: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of slots used by the worker for specific tasks.',
    }),
  ),
  slotSupplierKind: t.Optional(
    t.String({
      description:
        'Kind of the slot supplier, which is used to determine how the slots are allocated.\n Possible values: "Fixed | ResourceBased | Custom String"',
    }),
  ),
  totalProcessedTasks: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Total number of tasks processed (completed both successfully and unsuccesfully, or any other way)\n by the worker since the worker started. This is a cumulative counter.',
    }),
  ),
  totalFailedTasks: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of failed tasks processed by the worker so far.',
    }),
  ),
  lastIntervalProcessedTasks: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Number of tasks processed in since the last heartbeat from the worker.\n This is a cumulative counter, and it is reset to 0 each time the worker sends a heartbeat.\n Contains both successful and failed tasks.',
    }),
  ),
  lastIntervalFailureTasks: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of failed tasks processed since the last heartbeat from the worker.',
    }),
  ),
})

export const WorkerPollerInfoSchema = t.Object({
  currentPollers: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of polling RPCs that are currently in flight.',
    }),
  ),
  lastSuccessfulPollTime: t.Optional(t.Date()),
  isAutoscaling: t.Optional(
    t.Boolean({ description: 'Set true if the number of concurrent pollers is auto-scaled' }),
  ),
})

export const PluginInfoSchema = t.Object({
  name: t.Optional(t.String({ description: 'The name of the plugin, required.' })),
  version: t.Optional(t.String({ description: 'The version of the plugin, may be empty.' })),
})

export const StorageDriverInfoSchema = t.Object({
  type: t.Optional(t.String({ description: 'The type of the driver, required.' })),
})

export const WorkerHeartbeatSchema = t.Object(
  {
    workerInstanceKey: t.Optional(
      t.String({
        description:
          'Worker identifier, should be unique for the namespace.\n It is distinct from worker identity, which is not necessarily namespace-unique.',
      }),
    ),
    workerIdentity: t.Optional(
      t.String({
        description:
          'Worker identity, set by the client, may not be unique.\n Usually host_name+(user group name)+process_id, but can be overwritten by the user.',
      }),
    ),
    hostInfo: t.Optional(WorkerHostInfoSchema),
    taskQueue: t.Optional(
      t.String({ description: 'Task queue this worker is polling for tasks.' }),
    ),
    deploymentVersion: t.Optional(WorkerDeploymentVersionSchema),
    sdkName: t.Optional(t.String()),
    sdkVersion: t.Optional(t.String()),
    status: t.Optional(
      t.UnionEnum(
        [
          'WORKER_STATUS_UNSPECIFIED',
          'WORKER_STATUS_RUNNING',
          'WORKER_STATUS_SHUTTING_DOWN',
          'WORKER_STATUS_SHUTDOWN',
        ],
        { description: 'Worker status. Defined by SDK.', default: undefined },
      ),
    ),
    startTime: t.Optional(
      t.Date({
        description:
          'Worker start time.\n It can be used to determine worker uptime. (current time - start time)',
      }),
    ),
    heartbeatTime: t.Optional(
      t.Date({
        description:
          'Timestamp of this heartbeat, coming from the worker. Worker should set it to "now".\n Note that this timestamp comes directly from the worker and is subject to workers\' clock skew.',
      }),
    ),
    elapsedSinceLastHeartbeat: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Elapsed time since the last heartbeat from the worker.',
      }),
    ),
    workflowTaskSlotsInfo: t.Optional(WorkerSlotsInfoSchema),
    activityTaskSlotsInfo: t.Optional(WorkerSlotsInfoSchema),
    nexusTaskSlotsInfo: t.Optional(WorkerSlotsInfoSchema),
    localActivitySlotsInfo: t.Optional(WorkerSlotsInfoSchema),
    workflowPollerInfo: t.Optional(WorkerPollerInfoSchema),
    workflowStickyPollerInfo: t.Optional(WorkerPollerInfoSchema),
    activityPollerInfo: t.Optional(WorkerPollerInfoSchema),
    nexusPollerInfo: t.Optional(WorkerPollerInfoSchema),
    totalStickyCacheHit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'A Workflow Task found a cached Workflow Execution to run against.',
      }),
    ),
    totalStickyCacheMiss: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'A Workflow Task did not find a cached Workflow execution to run against.',
      }),
    ),
    currentStickyCacheSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Current cache size, expressed in number of Workflow Executions.',
      }),
    ),
    plugins: t.Optional(
      t.Array(PluginInfoSchema, { description: 'Plugins currently in use by this SDK.' }),
    ),
    drivers: t.Optional(
      t.Array(StorageDriverInfoSchema, { description: 'Storage drivers in use by this SDK.' }),
    ),
  },
  {
    description:
      'Worker info message, contains information about the worker and its current state.\n All information is provided by the worker itself.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: Removing those words make names less clear. --)',
  },
)

export const WorkerInfoSchema = t.Object(
  { workerHeartbeat: t.Optional(WorkerHeartbeatSchema) },
  { description: 'Detailed worker information.' },
)

export const DescribeWorkerResponseSchema = t.Object({ workerInfo: t.Optional(WorkerInfoSchema) })

export const WorkflowExecutionConfigSchema = t.Object({
  taskQueue: t.Optional(TaskQueueSchema),
  workflowExecutionTimeout: t.Optional(
    t.String({ pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$' }),
  ),
  workflowRunTimeout: t.Optional(
    t.String({ pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$' }),
  ),
  defaultWorkflowTaskTimeout: t.Optional(
    t.String({ pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$' }),
  ),
  userMetadata: t.Optional(UserMetadataSchema),
})

export const ResetPointInfoSchema = t.Object(
  {
    buildId: t.Optional(t.String({ description: 'Worker build id.' })),
    binaryChecksum: t.Optional(
      t.String({ description: 'Deprecated. A worker binary version identifier.' }),
    ),
    runId: t.Optional(
      t.String({
        description:
          'The first run ID in the execution chain that was touched by this worker build.',
      }),
    ),
    firstWorkflowTaskCompletedId: t.Optional(
      t.String({
        description:
          'Event ID of the first WorkflowTaskCompleted event processed by this worker build.',
      }),
    ),
    createTime: t.Optional(t.Date()),
    expireTime: t.Optional(
      t.Date({
        description:
          '(-- api-linter: core::0214::resource-expiry=disabled\n     aip.dev/not-precedent: TTL is not defined for ResetPointInfo. --)\n The time that the run is deleted due to retention.',
      }),
    ),
    resettable: t.Optional(
      t.Boolean({
        description: 'false if the reset point has pending childWFs/reqCancels/signalExternals.',
      }),
    ),
  },
  {
    description:
      'ResetPointInfo records the workflow event id that is the first one processed by a given\n build id or binary checksum. A new reset point will be created if either build id or binary\n checksum changes (although in general only one or the other will be used at a time).',
  },
)

export const ResetPointsSchema = t.Object({ points: t.Optional(t.Array(ResetPointInfoSchema)) })

export const WorkflowExecutionVersioningInfoSchema = t.Object(
  {
    behavior: t.Optional(
      t.UnionEnum(
        [
          'VERSIONING_BEHAVIOR_UNSPECIFIED',
          'VERSIONING_BEHAVIOR_PINNED',
          'VERSIONING_BEHAVIOR_AUTO_UPGRADE',
        ],
        {
          description:
            "Versioning behavior determines how the server should treat this execution when workers are\n upgraded. When present it means this workflow execution is versioned; UNSPECIFIED means\n unversioned. See the comments in `VersioningBehavior` enum for more info about different\n behaviors.\n\n Child workflows or CaN executions **inherit** their parent/previous run's effective Versioning \n Behavior and Version (except when the new execution runs on a task queue not belonging to the \n same deployment version as the parent/previous run's task queue). The first workflow task will\n be dispatched according to the inherited behavior (or to the current version of the task-queue's \n deployment in the case of AutoUpgrade.) After completion of their first workflow task the \n Deployment Version and Behavior of the execution will update according to configuration on the worker.\n \n Note that `behavior` is overridden by `versioning_override` if the latter is present.",
          default: undefined,
        },
      ),
    ),
    deployment: t.Optional(DeploymentSchema),
    version: t.Optional(t.String({ description: 'Deprecated. Use `deployment_version`.' })),
    deploymentVersion: t.Optional(WorkerDeploymentVersionSchema),
    versioningOverride: t.Optional(VersioningOverrideSchema),
    deploymentTransition: t.Optional(DeploymentTransitionSchema),
    versionTransition: t.Optional(DeploymentVersionTransitionSchema),
    revisionNumber: t.Optional(
      t.String({
        description:
          'Monotonic counter reflecting the latest routing decision for this workflow execution.\n Used for staleness detection between history and matching when dispatching tasks to workers.\n Incremented when a workflow execution routes to a new deployment version, which happens\n when a worker of the new deployment version completes a workflow task.\n Note: Pinned tasks and sticky tasks send a value of 0 for this field since these tasks do not\n face the problem of inconsistent dispatching that arises from eventual consistency between\n task queues and their partitions.',
      }),
    ),
    continueAsNewInitialVersioningBehavior: t.Optional(
      t.UnionEnum(
        [
          'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_UNSPECIFIED',
          'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_AUTO_UPGRADE',
          'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_USE_RAMPING_VERSION',
        ],
        {
          description:
            'Experimental.\n If this workflow is the result of a continue-as-new, this field is set to the initial_versioning_behavior\n specified in that command.\n Only used for the initial task of this run and the initial task of any retries of this run.\n Not passed to children or to future continue-as-new.\n\n Note: In the first release of Upgrade-on-CaN, when the only ContinueAsNewVersioningBehavior was AutoUpgrade,\n a non-empty InheritedAutoUpgradeInfo meant that the workflow should start as AutoUpgrade. So for compatibility\n with ContinueAsNew history commands generated during that time, know that an UNSPECIFIED value here is equivalent\n to ContinueAsNewVersioningBehaviorAutoUpgrade if the behavior of the workflow is AutoUpgrade.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Holds all the information about worker versioning for a particular workflow execution.\n Experimental. Versioning info is experimental and might change in the future.',
  },
)

export const WorkflowExecutionInfoSchema = t.Object(
  {
    execution: t.Optional(WorkflowExecutionSchema),
    type: t.Optional(WorkflowTypeSchema),
    startTime: t.Optional(t.Date()),
    closeTime: t.Optional(t.Date()),
    status: t.Optional(
      t.UnionEnum(
        [
          'WORKFLOW_EXECUTION_STATUS_UNSPECIFIED',
          'WORKFLOW_EXECUTION_STATUS_RUNNING',
          'WORKFLOW_EXECUTION_STATUS_COMPLETED',
          'WORKFLOW_EXECUTION_STATUS_FAILED',
          'WORKFLOW_EXECUTION_STATUS_CANCELED',
          'WORKFLOW_EXECUTION_STATUS_TERMINATED',
          'WORKFLOW_EXECUTION_STATUS_CONTINUED_AS_NEW',
          'WORKFLOW_EXECUTION_STATUS_TIMED_OUT',
          'WORKFLOW_EXECUTION_STATUS_PAUSED',
        ],
        { default: undefined },
      ),
    ),
    historyLength: t.Optional(t.String()),
    parentNamespaceId: t.Optional(t.String()),
    parentExecution: t.Optional(WorkflowExecutionSchema),
    executionTime: t.Optional(t.Date()),
    memo: t.Optional(MemoSchema),
    searchAttributes: t.Optional(SearchAttributesSchema),
    autoResetPoints: t.Optional(ResetPointsSchema),
    taskQueue: t.Optional(t.String()),
    stateTransitionCount: t.Optional(t.String()),
    historySizeBytes: t.Optional(t.String()),
    mostRecentWorkerVersionStamp: t.Optional(WorkerVersionStampSchema),
    executionDuration: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Workflow execution duration is defined as difference between close time and execution time.\n This field is only populated if the workflow is closed.',
      }),
    ),
    rootExecution: t.Optional(WorkflowExecutionSchema),
    assignedBuildId: t.Optional(
      t.String({
        description:
          'The currently assigned build ID for this execution. Presence of this value means worker versioning is used\n for this execution. Assigned build ID is selected based on Worker Versioning Assignment Rules\n when the first workflow task of the execution is scheduled. If the first workflow task fails and is scheduled\n again, the assigned build ID may change according to the latest versioning rules.\n Assigned build ID can also change in the middle of a execution if Compatible Redirect Rules are applied to\n this execution.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
      }),
    ),
    inheritedBuildId: t.Optional(
      t.String({
        description:
          'Build ID inherited from a previous/parent execution. If present, assigned_build_id will be set to this, instead\n of using the assignment rules.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
      }),
    ),
    firstRunId: t.Optional(
      t.String({
        description:
          'The first run ID in the execution chain.\n Executions created via the following operations are considered to be in the same chain\n - ContinueAsNew\n - Workflow Retry\n - Workflow Reset\n - Cron Schedule',
      }),
    ),
    versioningInfo: t.Optional(WorkflowExecutionVersioningInfoSchema),
    workerDeploymentName: t.Optional(
      t.String({
        description: 'The name of Worker Deployment that completed the most recent workflow task.',
      }),
    ),
    priority: t.Optional(PrioritySchema),
    externalPayloadSizeBytes: t.Optional(
      t.String({
        description: 'Total size in bytes of all external payloads referenced in workflow history.',
      }),
    ),
    externalPayloadCount: t.Optional(
      t.String({ description: 'Count of external payloads referenced in workflow history.' }),
    ),
  },
  {
    description:
      'Hold basic information about a workflow execution.\n This structure is a part of visibility, and thus contain a limited subset of information.',
  },
)

export const PauseInfoManualSchema = t.Object({
  identity: t.Optional(
    t.String({ description: 'The identity of the actor that paused the activity.' }),
  ),
  reason: t.Optional(t.String({ description: 'Reason for pausing the activity.' })),
})

export const PauseInfoRuleSchema = t.Object({
  ruleId: t.Optional(t.String({ description: 'The rule that paused the activity.' })),
  identity: t.Optional(
    t.String({ description: 'The identity of the actor that created the rule.' }),
  ),
  reason: t.Optional(
    t.String({ description: 'Reason why rule was created. Populated from rule description.' }),
  ),
})

export const PendingActivityInfoPauseInfoSchema = t.Object({
  pauseTime: t.Optional(t.Date({ description: 'The time when the activity was paused.' })),
  manual: t.Optional(PauseInfoManualSchema),
  rule: t.Optional(PauseInfoRuleSchema),
})

export const PendingActivityInfoSchema = t.Object({
  activityId: t.Optional(t.String()),
  activityType: t.Optional(ActivityTypeSchema),
  state: t.Optional(
    t.UnionEnum(
      [
        'PENDING_ACTIVITY_STATE_UNSPECIFIED',
        'PENDING_ACTIVITY_STATE_SCHEDULED',
        'PENDING_ACTIVITY_STATE_STARTED',
        'PENDING_ACTIVITY_STATE_CANCEL_REQUESTED',
        'PENDING_ACTIVITY_STATE_PAUSED',
        'PENDING_ACTIVITY_STATE_PAUSE_REQUESTED',
      ],
      { default: undefined },
    ),
  ),
  heartbeatDetails: t.Optional(PayloadsSchema),
  lastHeartbeatTime: t.Optional(t.Date()),
  lastStartedTime: t.Optional(t.Date()),
  attempt: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  maximumAttempts: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  scheduledTime: t.Optional(t.Date()),
  expirationTime: t.Optional(t.Date()),
  lastFailure: t.Optional(FailureSchema),
  lastWorkerIdentity: t.Optional(t.String()),
  lastIndependentlyAssignedBuildId: t.Optional(
    t.String({
      description:
        'Deprecated. This means the activity is independently versioned and not bound to the build ID of its workflow.\n The activity will use the build id in this field instead.\n If the task fails and is scheduled again, the assigned build ID may change according to the latest versioning\n rules.',
    }),
  ),
  lastWorkerVersionStamp: t.Optional(WorkerVersionStampSchema),
  currentRetryInterval: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description:
        'The time activity will wait until the next retry.\n If activity is currently running it will be next retry interval if activity failed.\n If activity is currently waiting it will be current retry interval.\n If there will be no retry it will be null.',
    }),
  ),
  lastAttemptCompleteTime: t.Optional(
    t.Date({
      description:
        'The time when the last activity attempt was completed. If activity has not been completed yet then it will be null.',
    }),
  ),
  nextAttemptScheduleTime: t.Optional(
    t.Date({
      description:
        'Next time when activity will be scheduled.\n If activity is currently scheduled or started it will be null.',
    }),
  ),
  paused: t.Optional(t.Boolean({ description: 'Indicates if activity is paused.' })),
  lastDeployment: t.Optional(DeploymentSchema),
  lastWorkerDeploymentVersion: t.Optional(
    t.String({
      description:
        'The Worker Deployment Version this activity was dispatched to most recently.\n Deprecated. Use `last_deployment_version`.',
    }),
  ),
  lastDeploymentVersion: t.Optional(WorkerDeploymentVersionSchema),
  priority: t.Optional(PrioritySchema),
  pauseInfo: t.Optional(PendingActivityInfoPauseInfoSchema),
  activityOptions: t.Optional(ActivityOptionsSchema),
})

export const PendingChildExecutionInfoSchema = t.Object({
  workflowId: t.Optional(t.String()),
  runId: t.Optional(t.String()),
  workflowTypeName: t.Optional(t.String()),
  initiatedId: t.Optional(t.String()),
  parentClosePolicy: t.Optional(
    t.UnionEnum(
      [
        'PARENT_CLOSE_POLICY_UNSPECIFIED',
        'PARENT_CLOSE_POLICY_TERMINATE',
        'PARENT_CLOSE_POLICY_ABANDON',
        'PARENT_CLOSE_POLICY_REQUEST_CANCEL',
      ],
      { description: 'Default: PARENT_CLOSE_POLICY_TERMINATE.', default: undefined },
    ),
  ),
})

export const PendingWorkflowTaskInfoSchema = t.Object({
  state: t.Optional(
    t.UnionEnum(
      [
        'PENDING_WORKFLOW_TASK_STATE_UNSPECIFIED',
        'PENDING_WORKFLOW_TASK_STATE_SCHEDULED',
        'PENDING_WORKFLOW_TASK_STATE_STARTED',
      ],
      { default: undefined },
    ),
  ),
  scheduledTime: t.Optional(t.Date()),
  originalScheduledTime: t.Optional(
    t.Date({
      description:
        "original_scheduled_time is the scheduled time of the first workflow task during workflow task heartbeat.\n Heartbeat workflow task is done by RespondWorkflowTaskComplete with ForceCreateNewWorkflowTask == true and no command\n In this case, OriginalScheduledTime won't change. Then when current time - original_scheduled_time exceeds\n some threshold, the workflow task will be forced timeout.",
    }),
  ),
  startedTime: t.Optional(t.Date()),
  attempt: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const NexusOperationCancellationInfoSchema = t.Object(
  {
    requestedTime: t.Optional(t.Date({ description: 'The time when cancellation was requested.' })),
    state: t.Optional(
      t.UnionEnum(
        [
          'NEXUS_OPERATION_CANCELLATION_STATE_UNSPECIFIED',
          'NEXUS_OPERATION_CANCELLATION_STATE_SCHEDULED',
          'NEXUS_OPERATION_CANCELLATION_STATE_BACKING_OFF',
          'NEXUS_OPERATION_CANCELLATION_STATE_SUCCEEDED',
          'NEXUS_OPERATION_CANCELLATION_STATE_FAILED',
          'NEXUS_OPERATION_CANCELLATION_STATE_TIMED_OUT',
          'NEXUS_OPERATION_CANCELLATION_STATE_BLOCKED',
        ],
        { default: undefined },
      ),
    ),
    attempt: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of attempts made to deliver the cancel operation request.\n This number represents a minimum bound since the attempt is incremented after the request completes.',
      }),
    ),
    lastAttemptCompleteTime: t.Optional(
      t.Date({ description: 'The time when the last attempt completed.' }),
    ),
    lastAttemptFailure: t.Optional(FailureSchema),
    nextAttemptScheduleTime: t.Optional(
      t.Date({ description: 'The time when the next attempt is scheduled.' }),
    ),
    blockedReason: t.Optional(
      t.String({
        description: 'If the state is BLOCKED, blocked reason provides additional information.',
      }),
    ),
  },
  {
    description:
      'NexusOperationCancellationInfo contains the state of a nexus operation cancellation.',
  },
)

export const PendingNexusOperationInfoSchema = t.Object(
  {
    endpoint: t.Optional(
      t.String({
        description: "Endpoint name.\n Resolved to a URL via the cluster's endpoint registry.",
      }),
    ),
    service: t.Optional(t.String({ description: 'Service name.' })),
    operation: t.Optional(t.String({ description: 'Operation name.' })),
    operationId: t.Optional(
      t.String({
        description:
          'Operation ID. Only set for asynchronous operations after a successful StartOperation call.\n\n Deprecated. Renamed to operation_token.',
      }),
    ),
    scheduleToCloseTimeout: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Schedule-to-close timeout for this operation.\n This is the only timeout settable by a workflow.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    scheduledTime: t.Optional(
      t.Date({ description: 'The time when the operation was scheduled.' }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
          'PENDING_NEXUS_OPERATION_STATE_UNSPECIFIED',
          'PENDING_NEXUS_OPERATION_STATE_SCHEDULED',
          'PENDING_NEXUS_OPERATION_STATE_BACKING_OFF',
          'PENDING_NEXUS_OPERATION_STATE_STARTED',
          'PENDING_NEXUS_OPERATION_STATE_BLOCKED',
        ],
        { default: undefined },
      ),
    ),
    attempt: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of attempts made to deliver the start operation request.\n This number is approximate, it is incremented when a task is added to the history queue.\n In practice, there could be more attempts if a task is executed but fails to commit, or less attempts if a task\n was never executed.',
      }),
    ),
    lastAttemptCompleteTime: t.Optional(
      t.Date({ description: 'The time when the last attempt completed.' }),
    ),
    lastAttemptFailure: t.Optional(FailureSchema),
    nextAttemptScheduleTime: t.Optional(
      t.Date({ description: 'The time when the next attempt is scheduled.' }),
    ),
    cancellationInfo: t.Optional(NexusOperationCancellationInfoSchema),
    scheduledEventId: t.Optional(
      t.String({
        description:
          'The event ID of the NexusOperationScheduled event. Can be used to correlate an operation in the\n DescribeWorkflowExecution response with workflow history.',
      }),
    ),
    blockedReason: t.Optional(
      t.String({
        description: 'If the state is BLOCKED, blocked reason provides additional information.',
      }),
    ),
    operationToken: t.Optional(
      t.String({
        description:
          'Operation token. Only set for asynchronous operations after a successful StartOperation call.',
      }),
    ),
    scheduleToStartTimeout: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Schedule-to-start timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    startToCloseTimeout: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Start-to-close timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
  },
  { description: 'PendingNexusOperationInfo contains the state of a pending Nexus operation.' },
)

export const RequestIdInfoSchema = t.Object(
  {
    eventType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'The event type of the history event generated by the request.',
          default: undefined,
        },
      ),
    ),
    eventId: t.Optional(
      t.String({
        description:
          "The event id of the history event generated by the request. It's possible the event ID is not\n known (unflushed buffered event). In this case, the value will be zero or a negative value,\n representing an invalid ID.",
      }),
    ),
    buffered: t.Optional(
      t.Boolean({
        description:
          'Indicate if the request is still buffered. If so, the event ID is not known and its value\n will be an invalid event ID.',
      }),
    ),
  },
  { description: 'RequestIdInfo contains details of a request ID.' },
)

export const WorkflowExecutionPauseInfoSchema = t.Object(
  {
    identity: t.Optional(
      t.String({ description: 'The identity of the client who paused the workflow execution.' }),
    ),
    pausedTime: t.Optional(
      t.Date({ description: 'The time when the workflow execution was paused.' }),
    ),
    reason: t.Optional(t.String({ description: 'The reason for pausing the workflow execution.' })),
  },
  {
    description:
      'WorkflowExecutionPauseInfo contains the information about a workflow execution pause.',
  },
)

export const WorkflowExecutionExtendedInfoSchema = t.Object(
  {
    executionExpirationTime: t.Optional(
      t.Date({
        description:
          'Workflow execution expiration time is defined as workflow start time plus expiration timeout.\n Workflow start time may change after workflow reset.',
      }),
    ),
    runExpirationTime: t.Optional(
      t.Date({
        description:
          'Workflow run expiration time is defined as current workflow run start time plus workflow run timeout.',
      }),
    ),
    cancelRequested: t.Optional(
      t.Boolean({ description: 'indicates if the workflow received a cancel request' }),
    ),
    lastResetTime: t.Optional(
      t.Date({ description: 'Last workflow reset time. Nil if the workflow was never reset.' }),
    ),
    originalStartTime: t.Optional(t.Date({ description: 'Original workflow start time.' })),
    resetRunId: t.Optional(
      t.String({
        description:
          'Reset Run ID points to the new run when this execution is reset. If the execution is reset multiple times, it points to the latest run.',
      }),
    ),
    requestIdInfos: t.Optional(
      t.Record(t.String(), RequestIdInfoSchema, {
        description:
          'Request ID information (eg: history event information associated with the request ID).\n Note: It only contains request IDs from StartWorkflowExecution requests, including indirect\n calls (eg: if SignalWithStartWorkflowExecution starts a new workflow, then the request ID is\n used in the StartWorkflowExecution request).',
      }),
    ),
    pauseInfo: t.Optional(WorkflowExecutionPauseInfoSchema),
  },
  {
    description:
      'Holds all the extra information about workflow execution that is not part of Visibility.',
  },
)

export const DescribeWorkflowExecutionResponseSchema = t.Object({
  executionConfig: t.Optional(WorkflowExecutionConfigSchema),
  workflowExecutionInfo: t.Optional(WorkflowExecutionInfoSchema),
  pendingActivities: t.Optional(t.Array(PendingActivityInfoSchema)),
  pendingChildren: t.Optional(t.Array(PendingChildExecutionInfoSchema)),
  pendingWorkflowTask: t.Optional(PendingWorkflowTaskInfoSchema),
  callbacks: t.Optional(t.Array(CallbackInfoSchema)),
  pendingNexusOperations: t.Optional(t.Array(PendingNexusOperationInfoSchema)),
  workflowExtendedInfo: t.Optional(WorkflowExecutionExtendedInfoSchema),
})

export const DescribeWorkflowRuleResponseSchema = t.Object({ rule: t.Optional(WorkflowRuleSchema) })

export const ExternalWorkflowExecutionCancelRequestedEventAttributesSchema = t.Object({
  initiatedEventId: t.Optional(
    t.String({
      description:
        'id of the `REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED` event this event corresponds\n to',
    }),
  ),
  namespace: t.Optional(
    t.String({
      description:
        'Namespace of the to-be-cancelled workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: t.Optional(t.String()),
  workflowExecution: t.Optional(WorkflowExecutionSchema),
})

export const ExternalWorkflowExecutionSignaledEventAttributesSchema = t.Object({
  initiatedEventId: t.Optional(
    t.String({
      description:
        'id of the `SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED` event this event corresponds to',
    }),
  ),
  namespace: t.Optional(
    t.String({
      description:
        'Namespace of the workflow which was signaled.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: t.Optional(t.String()),
  workflowExecution: t.Optional(WorkflowExecutionSchema),
  control: t.Optional(t.String({ description: 'Deprecated.' })),
})

export const WorkerSelectorSchema = t.Object(
  {
    workerInstanceKey: t.Optional(
      t.String({ description: 'Worker instance key to which the command should be sent.' }),
    ),
  },
  {
    description:
      'This is used to send commands to a specific worker or a group of workers.\n Right now, it is used to send commands to a specific worker instance.\n Will be extended to be able to send command to multiple workers.',
  },
)

export const FetchWorkerConfigRequestSchema = t.Object({
  namespace: t.Optional(t.String({ description: 'Namespace this worker belongs to.' })),
  identity: t.Optional(
    t.String({ description: 'The identity of the client who initiated this request.' }),
  ),
  reason: t.Optional(
    t.String({ description: 'Reason for sending worker command, can be used for audit purpose.' }),
  ),
  selector: t.Optional(WorkerSelectorSchema),
  resourceId: t.Optional(
    t.String({ description: 'Resource ID for routing. Contains the worker grouping key.' }),
  ),
})

export const WorkerConfigSimplePollerBehaviorSchema = t.Object({
  maxPollers: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const WorkerConfigAutoscalingPollerBehaviorSchema = t.Object({
  minPollers: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'At least this many poll calls will always be attempted (assuming slots are available).\n Cannot be zero.',
    }),
  ),
  maxPollers: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'At most this many poll calls will ever be open at once. Must be >= `minimum`.',
    }),
  ),
  initialPollers: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'This many polls will be attempted initially before scaling kicks in. Must be between\n  `minimum` and `maximum`.',
    }),
  ),
})

export const WorkerConfigSchema = t.Object({
  workflowCacheSize: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  simplePollerBehavior: t.Optional(WorkerConfigSimplePollerBehaviorSchema),
  autoscalingPollerBehavior: t.Optional(WorkerConfigAutoscalingPollerBehaviorSchema),
})

export const FetchWorkerConfigResponseSchema = t.Object({
  workerConfig: t.Optional(WorkerConfigSchema),
})

export const ReleaseInfoSchema = t.Object(
  {
    version: t.Optional(t.String()),
    releaseTime: t.Optional(t.Date()),
    notes: t.Optional(t.String()),
  },
  { description: 'ReleaseInfo contains information about specific version of temporal.' },
)

export const VersionInfoSchema = t.Object(
  {
    current: t.Optional(ReleaseInfoSchema),
    recommended: t.Optional(ReleaseInfoSchema),
    instructions: t.Optional(t.String()),
    alerts: t.Optional(t.Array(AlertSchema)),
    lastUpdateTime: t.Optional(t.Date()),
  },
  {
    description:
      'VersionInfo contains details about current and recommended release versions as well as alerts and upgrade instructions.',
  },
)

export const GetClusterInfoResponseSchema = t.Object(
  {
    supportedClients: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Key is client name i.e "temporal-go", "temporal-java", or "temporal-cli".\n Value is ranges of supported versions of this client i.e ">1.1.1 <=1.4.0 || ^5.0.0".',
      }),
    ),
    serverVersion: t.Optional(t.String()),
    clusterId: t.Optional(t.String()),
    versionInfo: t.Optional(VersionInfoSchema),
    clusterName: t.Optional(t.String()),
    historyShardCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    persistenceStore: t.Optional(t.String()),
    visibilityStore: t.Optional(t.String()),
    initialFailoverVersion: t.Optional(t.String()),
    failoverVersionIncrement: t.Optional(t.String()),
  },
  { description: 'GetClusterInfoResponse contains information about Temporal cluster.' },
)

export const GetCurrentDeploymentResponseSchema = t.Object(
  { currentDeploymentInfo: t.Optional(DeploymentInfoSchema) },
  { description: '[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later' },
)

export const GetDeploymentReachabilityResponseSchema = t.Object(
  {
    deploymentInfo: t.Optional(DeploymentInfoSchema),
    reachability: t.Optional(
      t.UnionEnum(
        [
          'DEPLOYMENT_REACHABILITY_UNSPECIFIED',
          'DEPLOYMENT_REACHABILITY_REACHABLE',
          'DEPLOYMENT_REACHABILITY_CLOSED_WORKFLOWS_ONLY',
          'DEPLOYMENT_REACHABILITY_UNREACHABLE',
        ],
        { default: undefined },
      ),
    ),
    lastUpdateTime: t.Optional(
      t.Date({
        description:
          'Reachability level might come from server cache. This timestamp specifies when the value\n was actually calculated.',
      }),
    ),
  },
  { description: '[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later' },
)

export const GetNexusEndpointResponseSchema = t.Object({ endpoint: t.Optional(EndpointSchema) })

export const GetSystemInfoResponseCapabilitiesSchema = t.Object(
  {
    signalAndQueryHeader: t.Optional(
      t.Boolean({ description: 'True if signal and query headers are supported.' }),
    ),
    internalErrorDifferentiation: t.Optional(
      t.Boolean({
        description:
          'True if internal errors are differentiated from other types of errors for purposes of\n retrying non-internal errors.\n\n When unset/false, clients retry all failures. When true, clients should only retry\n non-internal errors.',
      }),
    ),
    activityFailureIncludeHeartbeat: t.Optional(
      t.Boolean({
        description: 'True if RespondActivityTaskFailed API supports including heartbeat details',
      }),
    ),
    supportsSchedules: t.Optional(
      t.Boolean({ description: 'Supports scheduled workflow features.' }),
    ),
    encodedFailureAttributes: t.Optional(
      t.Boolean({
        description:
          'True if server uses protos that include temporal.api.failure.v1.Failure.encoded_attributes',
      }),
    ),
    buildIdBasedVersioning: t.Optional(
      t.Boolean({
        description:
          "True if server supports dispatching Workflow and Activity tasks based on a worker's build_id\n (see:\n https://github.com/temporalio/proposals/blob/a123af3b559f43db16ea6dd31870bfb754c4dc5e/versioning/worker-versions.md)",
      }),
    ),
    upsertMemo: t.Optional(
      t.Boolean({ description: 'True if server supports upserting workflow memo' }),
    ),
    eagerWorkflowStart: t.Optional(
      t.Boolean({
        description:
          'True if server supports eager workflow task dispatching for the StartWorkflowExecution API',
      }),
    ),
    sdkMetadata: t.Optional(
      t.Boolean({
        description:
          'True if the server knows about the sdk metadata field on WFT completions and will record\n it in history',
      }),
    ),
    countGroupByExecutionStatus: t.Optional(
      t.Boolean({ description: 'True if the server supports count group by execution status' }),
    ),
    nexus: t.Optional(
      t.Boolean({
        description:
          'True if the server supports Nexus operations.\n This flag is dependent both on server version and for Nexus to be enabled via server configuration.',
      }),
    ),
    serverScaledDeployments: t.Optional(
      t.Boolean({
        description:
          'True if the server supports server-scaled deployments.\n This flag is dependent both on server version and for server-scaled deployments\n to be enabled via server configuration.',
      }),
    ),
  },
  { description: 'System capability details.' },
)

export const GetSystemInfoResponseSchema = t.Object({
  serverVersion: t.Optional(t.String({ description: 'Version of the server.' })),
  capabilities: t.Optional(GetSystemInfoResponseCapabilitiesSchema),
})

export const GetWorkerBuildIdCompatibilityResponseSchema = t.Object(
  {
    majorVersionSets: t.Optional(
      t.Array(CompatibleVersionSetSchema, {
        description:
          'Major version sets, in order from oldest to newest. The last element of the list will always\n be the current default major version. IE: New workflows will target the most recent version\n in that version set.\n\n There may be fewer sets returned than exist, if the request chose to limit this response.',
      }),
    ),
  },
  { description: '[cleanup-wv-pre-release]' },
)

export const GetWorkerTaskReachabilityResponseSchema = t.Object(
  {
    buildIdReachability: t.Optional(
      t.Array(BuildIdReachabilitySchema, {
        description:
          "Task reachability, broken down by build id and then task queue.\n When requesting a large number of task queues or all task queues associated with the given build ids in a\n namespace, all task queues will be listed in the response but some of them may not contain reachability\n information due to a server enforced limit. When reaching the limit, task queues that reachability information\n could not be retrieved for will be marked with a single TASK_REACHABILITY_UNSPECIFIED entry. The caller may issue\n another call to get the reachability for those task queues.\n\n Open source users can adjust this limit by setting the server's dynamic config value for\n `limit.reachabilityTaskQueueScan` with the caveat that this call can strain the visibility store.",
      }),
    ),
  },
  { description: '[cleanup-wv-pre-release]\n Deprecated. Use `DescribeTaskQueue`.' },
)

export const TimestampedBuildIdAssignmentRuleSchema = t.Object({
  rule: t.Optional(BuildIdAssignmentRuleSchema),
  createTime: t.Optional(t.Date()),
})

export const TimestampedCompatibleBuildIdRedirectRuleSchema = t.Object({
  rule: t.Optional(CompatibleBuildIdRedirectRuleSchema),
  createTime: t.Optional(t.Date()),
})

export const GetWorkerVersioningRulesResponseSchema = t.Object(
  {
    assignmentRules: t.Optional(t.Array(TimestampedBuildIdAssignmentRuleSchema)),
    compatibleRedirectRules: t.Optional(t.Array(TimestampedCompatibleBuildIdRedirectRuleSchema)),
    conflictToken: t.Optional(
      t.String({
        description:
          'This value can be passed back to UpdateWorkerVersioningRulesRequest to\n ensure that the rules were not modified between this List and the Update,\n which could lead to lost updates and other confusion.',
      }),
    ),
  },
  { description: '[cleanup-wv-pre-release]' },
)

export const PrincipalSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        description: 'Low-cardinality category of the principal (e.g., "jwt", "users").',
      }),
    ),
    name: t.Optional(
      t.String({
        description: 'Identifier within that category (e.g., sub JWT claim, email address).',
      }),
    ),
  },
  {
    description:
      'Principal is an authenticated caller identity computed by the server from trusted\n authentication context.',
  },
)

export const InheritedAutoUpgradeInfoSchema = t.Object(
  {
    sourceDeploymentVersion: t.Optional(WorkerDeploymentVersionSchema),
    sourceDeploymentRevisionNumber: t.Optional(
      t.String({
        description:
          'The revision number of the source deployment version of the parent/previous workflow.',
      }),
    ),
    continueAsNewInitialVersioningBehavior: t.Optional(
      t.UnionEnum(
        [
          'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_UNSPECIFIED',
          'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_AUTO_UPGRADE',
          'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_USE_RAMPING_VERSION',
        ],
        {
          description:
            'Experimental.\n If this workflow is the result of a continue-as-new, this field is set to the initial_versioning_behavior\n specified in that command.\n Only used for the initial task of this run and the initial task of any retries of this run.\n Not passed to children or to future continue-as-new.\n\n Note: In the first release of Upgrade-on-CaN, when the only ContinueAsNewVersioningBehavior was AutoUpgrade,\n a non-empty InheritedAutoUpgradeInfo meant that the workflow should start as AutoUpgrade. So for compatibility\n with history events generated during that time, know that an UNSPECIFIED value here is equivalent to AutoUpgrade\n value if the InheritedAutoUpgradeInfo is non-empty.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Used as part of WorkflowExecutionStartedEventAttributes to pass down the AutoUpgrade behavior and source deployment version\n to a workflow execution whose parent/previous workflow has an AutoUpgrade behavior.\n Also used for Upgrade-on-CaN behaviors AutoUpgrade and UseRampingVersion.',
  },
)

export const WorkflowExecutionStartedEventAttributesSchema = t.Object(
  {
    workflowType: t.Optional(WorkflowTypeSchema),
    parentWorkflowNamespace: t.Optional(
      t.String({
        description:
          'If this workflow is a child, the namespace our parent lives in.\n SDKs and UI tools should use `parent_workflow_namespace` field but server must use `parent_workflow_namespace_id` only.',
      }),
    ),
    parentWorkflowNamespaceId: t.Optional(t.String()),
    parentWorkflowExecution: t.Optional(WorkflowExecutionSchema),
    parentInitiatedEventId: t.Optional(
      t.String({
        description: 'EventID of the child execution initiated event in parent workflow',
      }),
    ),
    taskQueue: t.Optional(TaskQueueSchema),
    input: t.Optional(PayloadsSchema),
    workflowExecutionTimeout: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Total workflow execution timeout including retries and continue as new.',
      }),
    ),
    workflowRunTimeout: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Timeout of a single workflow run.',
      }),
    ),
    workflowTaskTimeout: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Timeout of a single workflow task.',
      }),
    ),
    continuedExecutionRunId: t.Optional(
      t.String({
        description:
          'Run id of the previous workflow which continued-as-new or retried or cron executed into this\n workflow.',
      }),
    ),
    initiator: t.Optional(
      t.UnionEnum(
        [
          'CONTINUE_AS_NEW_INITIATOR_UNSPECIFIED',
          'CONTINUE_AS_NEW_INITIATOR_WORKFLOW',
          'CONTINUE_AS_NEW_INITIATOR_RETRY',
          'CONTINUE_AS_NEW_INITIATOR_CRON_SCHEDULE',
        ],
        { default: undefined },
      ),
    ),
    continuedFailure: t.Optional(FailureSchema),
    lastCompletionResult: t.Optional(PayloadsSchema),
    originalExecutionRunId: t.Optional(
      t.String({
        description:
          'This is the run id when the WorkflowExecutionStarted event was written.\n A workflow reset changes the execution run_id, but preserves this field.',
      }),
    ),
    identity: t.Optional(
      t.String({ description: 'Identity of the client who requested this execution' }),
    ),
    firstExecutionRunId: t.Optional(
      t.String({
        description:
          'This is the very first runId along the chain of ContinueAsNew, Retry, Cron and Reset.\n Used to identify a chain.',
      }),
    ),
    retryPolicy: t.Optional(RetryPolicySchema),
    attempt: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Starting at 1, the number of times we have tried to execute this workflow',
      }),
    ),
    workflowExecutionExpirationTime: t.Optional(
      t.Date({
        description:
          'The absolute time at which the workflow will be timed out.\n This is passed without change to the next run/retry of a workflow.',
      }),
    ),
    cronSchedule: t.Optional(
      t.String({ description: 'If this workflow runs on a cron schedule, it will appear here' }),
    ),
    firstWorkflowTaskBackoff: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'For a cron workflow, this contains the amount of time between when this iteration of\n the cron workflow was scheduled and when it should run next per its cron_schedule.',
      }),
    ),
    memo: t.Optional(MemoSchema),
    searchAttributes: t.Optional(SearchAttributesSchema),
    prevAutoResetPoints: t.Optional(ResetPointsSchema),
    header: t.Optional(HeaderSchema),
    parentInitiatedEventVersion: t.Optional(
      t.String({
        description:
          'Version of the child execution initiated event in parent workflow\n It should be used together with parent_initiated_event_id to identify\n a child initiated event for global namespace',
      }),
    ),
    workflowId: t.Optional(t.String({ description: 'This field is new in 1.21.' })),
    sourceVersionStamp: t.Optional(WorkerVersionStampSchema),
    completionCallbacks: t.Optional(
      t.Array(CallbackSchema, {
        description: 'Completion callbacks attached when this workflow was started.',
      }),
    ),
    rootWorkflowExecution: t.Optional(WorkflowExecutionSchema),
    inheritedBuildId: t.Optional(
      t.String({
        description:
          'When present, this execution is assigned to the build ID of its parent or previous execution.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
      }),
    ),
    versioningOverride: t.Optional(VersioningOverrideSchema),
    parentPinnedWorkerDeploymentVersion: t.Optional(
      t.String({
        description:
          'When present, it means this is a child workflow of a parent that is Pinned to this Worker\n Deployment Version. In this case, child workflow will start as Pinned to this Version instead\n of starting on the Current Version of its Task Queue.\n This is set only if the child workflow is starting on a Task Queue belonging to the same\n Worker Deployment Version.\n Deprecated. Use `parent_versioning_info`.',
      }),
    ),
    priority: t.Optional(PrioritySchema),
    inheritedPinnedVersion: t.Optional(WorkerDeploymentVersionSchema),
    inheritedAutoUpgradeInfo: t.Optional(InheritedAutoUpgradeInfoSchema),
    eagerExecutionAccepted: t.Optional(
      t.Boolean({
        description:
          'A boolean indicating whether the SDK has asked to eagerly execute the first workflow task for this workflow and\n eager execution was accepted by the server.\n Only populated by server with version >= 1.29.0.',
      }),
    ),
    declinedTargetVersionUpgrade: t.Optional(DeclinedTargetVersionUpgradeSchema),
    timeSkippingConfig: t.Optional(TimeSkippingConfigSchema),
    initialSkippedDuration: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'The time skipped by the previous execution that started this workflow.\n It can happen in cases of child workflows and continue-as-new workflows.',
      }),
    ),
  },
  { description: 'Always the first event in workflow history' },
)

export const WorkflowExecutionCompletedEventAttributesSchema = t.Object({
  result: t.Optional(PayloadsSchema),
  workflowTaskCompletedEventId: t.Optional(
    t.String({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  newExecutionRunId: t.Optional(
    t.String({ description: 'If another run is started by cron, this contains the new run id.' }),
  ),
})

export const WorkflowExecutionFailedEventAttributesSchema = t.Object({
  failure: t.Optional(FailureSchema),
  retryState: t.Optional(
    t.UnionEnum(
      [
        'RETRY_STATE_UNSPECIFIED',
        'RETRY_STATE_IN_PROGRESS',
        'RETRY_STATE_NON_RETRYABLE_FAILURE',
        'RETRY_STATE_TIMEOUT',
        'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
        'RETRY_STATE_RETRY_POLICY_NOT_SET',
        'RETRY_STATE_INTERNAL_SERVER_ERROR',
        'RETRY_STATE_CANCEL_REQUESTED',
      ],
      { default: undefined },
    ),
  ),
  workflowTaskCompletedEventId: t.Optional(
    t.String({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  newExecutionRunId: t.Optional(
    t.String({
      description: 'If another run is started by cron or retry, this contains the new run id.',
    }),
  ),
})

export const WorkflowExecutionTimedOutEventAttributesSchema = t.Object({
  retryState: t.Optional(
    t.UnionEnum(
      [
        'RETRY_STATE_UNSPECIFIED',
        'RETRY_STATE_IN_PROGRESS',
        'RETRY_STATE_NON_RETRYABLE_FAILURE',
        'RETRY_STATE_TIMEOUT',
        'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
        'RETRY_STATE_RETRY_POLICY_NOT_SET',
        'RETRY_STATE_INTERNAL_SERVER_ERROR',
        'RETRY_STATE_CANCEL_REQUESTED',
      ],
      { default: undefined },
    ),
  ),
  newExecutionRunId: t.Optional(
    t.String({
      description: 'If another run is started by cron or retry, this contains the new run id.',
    }),
  ),
})

export const WorkflowTaskScheduledEventAttributesSchema = t.Object({
  taskQueue: t.Optional(TaskQueueSchema),
  startToCloseTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description:
        'How long the worker has to process this task once receiving it before it times out\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  attempt: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Starting at 1, how many attempts there have been to complete this task',
    }),
  ),
})

export const WorkflowTaskStartedEventAttributesSchema = t.Object({
  scheduledEventId: t.Optional(
    t.String({
      description: 'The id of the `WORKFLOW_TASK_SCHEDULED` event this task corresponds to',
    }),
  ),
  identity: t.Optional(t.String({ description: 'Identity of the worker who picked up this task' })),
  requestId: t.Optional(
    t.String({
      description:
        "This field is populated from the RecordWorkflowTaskStartedRequest. Matching service would\n set the request_id on the RecordWorkflowTaskStartedRequest to a new UUID. This is useful\n in case a RecordWorkflowTaskStarted call succeed but matching doesn't get that response,\n so matching could retry and history service would return success if the request_id matches.\n In that case, matching will continue to deliver the task to worker. Without this field, history\n service would return AlreadyStarted error, and matching would drop the task.",
    }),
  ),
  suggestContinueAsNew: t.Optional(
    t.Boolean({
      description:
        'True if this workflow should continue-as-new soon. See `suggest_continue_as_new_reasons` for why.',
    }),
  ),
  suggestContinueAsNewReasons: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'SUGGEST_CONTINUE_AS_NEW_REASON_UNSPECIFIED',
          'SUGGEST_CONTINUE_AS_NEW_REASON_HISTORY_SIZE_TOO_LARGE',
          'SUGGEST_CONTINUE_AS_NEW_REASON_TOO_MANY_HISTORY_EVENTS',
          'SUGGEST_CONTINUE_AS_NEW_REASON_TOO_MANY_UPDATES',
        ],
        { default: undefined },
      ),
      {
        description:
          'The reason(s) that suggest_continue_as_new is true, if it is.\n Unset if suggest_continue_as_new is false.',
      },
    ),
  ),
  targetWorkerDeploymentVersionChanged: t.Optional(
    t.Boolean({
      description:
        "True if Workflow's Target Worker Deployment Version is different from its Pinned Version and\n the workflow is Pinned.\n Experimental.",
    }),
  ),
  historySizeBytes: t.Optional(
    t.String({
      description:
        "Total history size in bytes, which the workflow might use to decide when to\n continue-as-new regardless of the suggestion. Note that history event count is\n just the event id of this event, so we don't include it explicitly here.",
    }),
  ),
  workerVersion: t.Optional(WorkerVersionStampSchema),
  buildIdRedirectCounter: t.Optional(
    t.String({
      description:
        'Used by server internally to properly reapply build ID redirects to an execution\n when rebuilding it from events.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
    }),
  ),
})

export const WorkflowTaskCompletedMetadataSchema = t.Object({
  coreUsedFlags: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
      description:
        "Internal flags used by the core SDK. SDKs using flags must comply with the following behavior:\n\n During replay:\n * If a flag is not recognized (value is too high or not defined), it must fail the workflow\n   task.\n * If a flag is recognized, it is stored in a set of used flags for the run. Code checks for\n   that flag during and after this WFT are allowed to assume that the flag is present.\n * If a code check for a flag does not find the flag in the set of used flags, it must take\n   the branch corresponding to the absence of that flag.\n\n During non-replay execution of new WFTs:\n * The SDK is free to use all flags it knows about. It must record any newly-used (IE: not\n   previously recorded) flags when completing the WFT.\n\n SDKs which are too old to even know about this field at all are considered to produce\n undefined behavior if they replay workflows which used this mechanism.\n\n (-- api-linter: core::0141::forbidden-types=disabled\n     aip.dev/not-precedent: These really shouldn't have negative values. --)",
    }),
  ),
  langUsedFlags: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
      description:
        "Flags used by the SDK lang. No attempt is made to distinguish between different SDK languages\n here as processing a workflow with a different language than the one which authored it is\n already undefined behavior. See `core_used_patches` for more.\n\n (-- api-linter: core::0141::forbidden-types=disabled\n     aip.dev/not-precedent: These really shouldn't have negative values. --)",
    }),
  ),
  sdkName: t.Optional(
    t.String({
      description:
        'Name of the SDK that processed the task. This is usually something like "temporal-go" and is\n usually the same as client-name gRPC header. This should only be set if its value changed\n since the last time recorded on the workflow (or be set on the first task).\n\n (-- api-linter: core::0122::name-suffix=disabled\n     aip.dev/not-precedent: We\'re ok with a name suffix here. --)',
    }),
  ),
  sdkVersion: t.Optional(
    t.String({
      description:
        'Version of the SDK that processed the task. This is usually something like "1.20.0" and is\n usually the same as client-version gRPC header. This should only be set if its value changed\n since the last time recorded on the workflow (or be set on the first task).',
    }),
  ),
})

export const MeteringMetadataSchema = t.Object(
  {
    nonfirstLocalActivityExecutionAttempts: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'Count of local activities which have begun an execution attempt during this workflow task,\n and whose first attempt occurred in some previous task. This is used for metering\n purposes, and does not affect workflow state.\n\n (-- api-linter: core::0141::forbidden-types=disabled\n     aip.dev/not-precedent: Negative values make no sense to represent. --)',
      }),
    ),
  },
  { description: 'Metadata relevant for metering purposes' },
)

export const WorkflowTaskCompletedEventAttributesSchema = t.Object({
  scheduledEventId: t.Optional(
    t.String({
      description: 'The id of the `WORKFLOW_TASK_SCHEDULED` event this task corresponds to',
    }),
  ),
  startedEventId: t.Optional(
    t.String({
      description: 'The id of the `WORKFLOW_TASK_STARTED` event this task corresponds to',
    }),
  ),
  identity: t.Optional(t.String({ description: 'Identity of the worker who completed this task' })),
  binaryChecksum: t.Optional(
    t.String({
      description:
        'Binary ID of the worker who completed this task\n Deprecated. Replaced with `deployment_version`.',
    }),
  ),
  workerVersion: t.Optional(WorkerVersionStampSchema),
  sdkMetadata: t.Optional(WorkflowTaskCompletedMetadataSchema),
  meteringMetadata: t.Optional(MeteringMetadataSchema),
  deployment: t.Optional(DeploymentSchema),
  versioningBehavior: t.Optional(
    t.UnionEnum(
      [
        'VERSIONING_BEHAVIOR_UNSPECIFIED',
        'VERSIONING_BEHAVIOR_PINNED',
        'VERSIONING_BEHAVIOR_AUTO_UPGRADE',
      ],
      {
        description:
          "Versioning behavior sent by the worker that completed this task for this particular workflow\n execution. UNSPECIFIED means the task was completed by an unversioned worker. This value\n updates workflow execution's `versioning_info.behavior`.",
        default: undefined,
      },
    ),
  ),
  workerDeploymentVersion: t.Optional(
    t.String({
      description:
        "The Worker Deployment Version that completed this task. Must be set if `versioning_behavior`\n is set. This value updates workflow execution's `versioning_info.version`.\n Deprecated. Replaced with `deployment_version`.",
    }),
  ),
  workerDeploymentName: t.Optional(
    t.String({
      description:
        "The name of Worker Deployment that completed this task. Must be set if `versioning_behavior`\n is set. This value updates workflow execution's `worker_deployment_name`.",
    }),
  ),
  deploymentVersion: t.Optional(WorkerDeploymentVersionSchema),
})

export const WorkflowTaskTimedOutEventAttributesSchema = t.Object({
  scheduledEventId: t.Optional(
    t.String({
      description: 'The id of the `WORKFLOW_TASK_SCHEDULED` event this task corresponds to',
    }),
  ),
  startedEventId: t.Optional(
    t.String({
      description: 'The id of the `WORKFLOW_TASK_STARTED` event this task corresponds to',
    }),
  ),
  timeoutType: t.Optional(
    t.UnionEnum(
      [
        'TIMEOUT_TYPE_UNSPECIFIED',
        'TIMEOUT_TYPE_START_TO_CLOSE',
        'TIMEOUT_TYPE_SCHEDULE_TO_START',
        'TIMEOUT_TYPE_SCHEDULE_TO_CLOSE',
        'TIMEOUT_TYPE_HEARTBEAT',
      ],
      { default: undefined },
    ),
  ),
})

export const WorkflowTaskFailedEventAttributesSchema = t.Object({
  scheduledEventId: t.Optional(
    t.String({
      description: 'The id of the `WORKFLOW_TASK_SCHEDULED` event this task corresponds to',
    }),
  ),
  startedEventId: t.Optional(
    t.String({
      description: 'The id of the `WORKFLOW_TASK_STARTED` event this task corresponds to',
    }),
  ),
  cause: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  failure: t.Optional(FailureSchema),
  identity: t.Optional(
    t.String({
      description:
        "If a worker explicitly failed this task, this field contains the worker's identity.\n When the server generates the failure internally this field is set as 'history-service'.",
    }),
  ),
  baseRunId: t.Optional(
    t.String({ description: 'The original run id of the workflow. For reset workflow.' }),
  ),
  newRunId: t.Optional(
    t.String({ description: 'If the workflow is being reset, the new run id.' }),
  ),
  forkEventVersion: t.Optional(
    t.String({
      description:
        'Version of the event where the history branch was forked. Used by multi-cluster replication\n during resets to identify the correct history branch.',
    }),
  ),
  binaryChecksum: t.Optional(
    t.String({
      description:
        'Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]\n If a worker explicitly failed this task, its binary id',
    }),
  ),
  workerVersion: t.Optional(WorkerVersionStampSchema),
})

export const TimerStartedEventAttributesSchema = t.Object({
  timerId: t.Optional(t.String({ description: 'The worker/user assigned id for this timer' })),
  startToFireTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description:
        'How long until this timer fires\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  workflowTaskCompletedEventId: t.Optional(
    t.String({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
})

export const TimerFiredEventAttributesSchema = t.Object({
  timerId: t.Optional(
    t.String({
      description: 'Will match the `timer_id` from `TIMER_STARTED` event for this timer',
    }),
  ),
  startedEventId: t.Optional(
    t.String({ description: 'The id of the `TIMER_STARTED` event itself' }),
  ),
})

export const TimerCanceledEventAttributesSchema = t.Object({
  timerId: t.Optional(
    t.String({
      description: 'Will match the `timer_id` from `TIMER_STARTED` event for this timer',
    }),
  ),
  startedEventId: t.Optional(
    t.String({ description: 'The id of the `TIMER_STARTED` event itself' }),
  ),
  workflowTaskCompletedEventId: t.Optional(
    t.String({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  identity: t.Optional(t.String({ description: 'The id of the worker who requested this cancel' })),
})

export const MarkerRecordedEventAttributesSchema = t.Object({
  markerName: t.Optional(
    t.String({
      description:
        'Workers use this to identify the "types" of various markers. Ex: Local activity, side effect.',
    }),
  ),
  details: t.Optional(
    t.Record(t.String(), PayloadsSchema, {
      description: 'Serialized information recorded in the marker',
    }),
  ),
  workflowTaskCompletedEventId: t.Optional(
    t.String({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  header: t.Optional(HeaderSchema),
  failure: t.Optional(FailureSchema),
})

export const WorkflowExecutionSignaledEventAttributesSchema = t.Object({
  signalName: t.Optional(t.String({ description: 'The name/type of the signal to fire' })),
  input: t.Optional(PayloadsSchema),
  identity: t.Optional(t.String({ description: 'id of the worker/client who sent this signal' })),
  header: t.Optional(HeaderSchema),
  skipGenerateWorkflowTask: t.Optional(
    t.Boolean({
      description: 'Deprecated. This field is never respected and should always be set to false.',
    }),
  ),
  externalWorkflowExecution: t.Optional(WorkflowExecutionSchema),
  requestId: t.Optional(
    t.String({
      description:
        'The request ID of the Signal request, used by the server to attach this to\n the correct Event ID when generating link.',
    }),
  ),
})

export const WorkflowExecutionTerminatedEventAttributesSchema = t.Object({
  reason: t.Optional(t.String({ description: 'User/client provided reason for termination' })),
  details: t.Optional(PayloadsSchema),
  identity: t.Optional(t.String({ description: 'id of the client who requested termination' })),
})

export const WorkflowExecutionCancelRequestedEventAttributesSchema = t.Object({
  cause: t.Optional(t.String({ description: 'User provided reason for requesting cancellation' })),
  externalInitiatedEventId: t.Optional(
    t.String({
      description:
        'The ID of the `REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED` event in the external\n workflow history when the cancellation was requested by another workflow.',
    }),
  ),
  externalWorkflowExecution: t.Optional(WorkflowExecutionSchema),
  identity: t.Optional(
    t.String({ description: 'id of the worker or client who requested this cancel' }),
  ),
})

export const WorkflowExecutionCanceledEventAttributesSchema = t.Object({
  workflowTaskCompletedEventId: t.Optional(
    t.String({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  details: t.Optional(PayloadsSchema),
})

export const RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema = t.Object({
  workflowTaskCompletedEventId: t.Optional(
    t.String({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  namespace: t.Optional(
    t.String({
      description:
        'The namespace the workflow to be cancelled lives in.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: t.Optional(t.String()),
  workflowExecution: t.Optional(WorkflowExecutionSchema),
  control: t.Optional(t.String({ description: 'Deprecated.' })),
  childWorkflowOnly: t.Optional(
    t.Boolean({
      description:
        'Workers are expected to set this to true if the workflow they are requesting to cancel is\n a child of the workflow which issued the request',
    }),
  ),
  reason: t.Optional(t.String({ description: 'Reason for requesting the cancellation' })),
})

export const RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema = t.Object({
  cause: t.Optional(
    t.UnionEnum(
      [
        'CANCEL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_UNSPECIFIED',
        'CANCEL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_EXTERNAL_WORKFLOW_EXECUTION_NOT_FOUND',
        'CANCEL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_NAMESPACE_NOT_FOUND',
      ],
      { default: undefined },
    ),
  ),
  workflowTaskCompletedEventId: t.Optional(
    t.String({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  namespace: t.Optional(
    t.String({
      description:
        'Namespace of the workflow which failed to cancel.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: t.Optional(t.String()),
  workflowExecution: t.Optional(WorkflowExecutionSchema),
  initiatedEventId: t.Optional(
    t.String({
      description:
        'id of the `REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED` event this failure\n corresponds to',
    }),
  ),
  control: t.Optional(t.String({ description: 'Deprecated.' })),
})

export const WorkflowExecutionContinuedAsNewEventAttributesSchema = t.Object({
  newExecutionRunId: t.Optional(
    t.String({ description: 'The run ID of the new workflow started by this continue-as-new' }),
  ),
  workflowType: t.Optional(WorkflowTypeSchema),
  taskQueue: t.Optional(TaskQueueSchema),
  input: t.Optional(PayloadsSchema),
  workflowRunTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description: 'Timeout of a single workflow run.',
    }),
  ),
  workflowTaskTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description: 'Timeout of a single workflow task.',
    }),
  ),
  workflowTaskCompletedEventId: t.Optional(
    t.String({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  backoffStartInterval: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description:
        'How long the server will wait before scheduling the first workflow task for the new run.\n Used for cron, retry, and other continue-as-new cases that server may enforce some minimal\n delay between new runs for system protection purpose.',
    }),
  ),
  initiator: t.Optional(
    t.UnionEnum(
      [
        'CONTINUE_AS_NEW_INITIATOR_UNSPECIFIED',
        'CONTINUE_AS_NEW_INITIATOR_WORKFLOW',
        'CONTINUE_AS_NEW_INITIATOR_RETRY',
        'CONTINUE_AS_NEW_INITIATOR_CRON_SCHEDULE',
      ],
      { default: undefined },
    ),
  ),
  failure: t.Optional(FailureSchema),
  lastCompletionResult: t.Optional(PayloadsSchema),
  header: t.Optional(HeaderSchema),
  memo: t.Optional(MemoSchema),
  searchAttributes: t.Optional(SearchAttributesSchema),
  inheritBuildId: t.Optional(
    t.Boolean({
      description:
        'If this is set, the new execution inherits the Build ID of the current execution. Otherwise,\n the assignment rules will be used to independently assign a Build ID to the new execution.\n Deprecated. Only considered for versioning v0.2.',
    }),
  ),
  initialVersioningBehavior: t.Optional(
    t.UnionEnum(
      [
        'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_UNSPECIFIED',
        'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_AUTO_UPGRADE',
        'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_USE_RAMPING_VERSION',
      ],
      {
        description:
          'Experimental. Optionally decide the versioning behavior that the first task of the new run should use.\n For example, choose to AutoUpgrade on continue-as-new instead of inheriting the pinned version\n of the previous run.',
        default: undefined,
      },
    ),
  ),
})

export const StartChildWorkflowExecutionInitiatedEventAttributesSchema = t.Object({
  namespace: t.Optional(
    t.String({
      description:
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: t.Optional(t.String()),
  workflowId: t.Optional(t.String()),
  workflowType: t.Optional(WorkflowTypeSchema),
  taskQueue: t.Optional(TaskQueueSchema),
  input: t.Optional(PayloadsSchema),
  workflowExecutionTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description: 'Total workflow execution timeout including retries and continue as new.',
    }),
  ),
  workflowRunTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description: 'Timeout of a single workflow run.',
    }),
  ),
  workflowTaskTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description: 'Timeout of a single workflow task.',
    }),
  ),
  parentClosePolicy: t.Optional(
    t.UnionEnum(
      [
        'PARENT_CLOSE_POLICY_UNSPECIFIED',
        'PARENT_CLOSE_POLICY_TERMINATE',
        'PARENT_CLOSE_POLICY_ABANDON',
        'PARENT_CLOSE_POLICY_REQUEST_CANCEL',
      ],
      { description: 'Default: PARENT_CLOSE_POLICY_TERMINATE.', default: undefined },
    ),
  ),
  control: t.Optional(t.String({ description: 'Deprecated.' })),
  workflowTaskCompletedEventId: t.Optional(
    t.String({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  workflowIdReusePolicy: t.Optional(
    t.UnionEnum(
      [
        'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED',
        'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE',
        'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
        'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE',
        'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING',
      ],
      { description: 'Default: WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.', default: undefined },
    ),
  ),
  retryPolicy: t.Optional(RetryPolicySchema),
  cronSchedule: t.Optional(
    t.String({ description: 'If this child runs on a cron schedule, it will appear here' }),
  ),
  header: t.Optional(HeaderSchema),
  memo: t.Optional(MemoSchema),
  searchAttributes: t.Optional(SearchAttributesSchema),
  inheritBuildId: t.Optional(
    t.Boolean({
      description:
        "If this is set, the child workflow inherits the Build ID of the parent. Otherwise, the assignment\n rules of the child's Task Queue will be used to independently assign a Build ID to it.\n Deprecated. Only considered for versioning v0.2.",
    }),
  ),
  priority: t.Optional(PrioritySchema),
  timeSkippingConfig: t.Optional(TimeSkippingConfigSchema),
  initialSkippedDuration: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description: 'Propagate the duration skipped to the child workflow.',
    }),
  ),
})

export const StartChildWorkflowExecutionFailedEventAttributesSchema = t.Object({
  namespace: t.Optional(
    t.String({
      description:
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: t.Optional(t.String()),
  workflowId: t.Optional(t.String()),
  workflowType: t.Optional(WorkflowTypeSchema),
  cause: t.Optional(
    t.UnionEnum(
      [
        'START_CHILD_WORKFLOW_EXECUTION_FAILED_CAUSE_UNSPECIFIED',
        'START_CHILD_WORKFLOW_EXECUTION_FAILED_CAUSE_WORKFLOW_ALREADY_EXISTS',
        'START_CHILD_WORKFLOW_EXECUTION_FAILED_CAUSE_NAMESPACE_NOT_FOUND',
      ],
      { default: undefined },
    ),
  ),
  control: t.Optional(t.String({ description: 'Deprecated.' })),
  initiatedEventId: t.Optional(
    t.String({
      description:
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
    }),
  ),
  workflowTaskCompletedEventId: t.Optional(
    t.String({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
})

export const SignalExternalWorkflowExecutionInitiatedEventAttributesSchema = t.Object({
  workflowTaskCompletedEventId: t.Optional(
    t.String({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  namespace: t.Optional(
    t.String({
      description:
        'Namespace of the to-be-signalled workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: t.Optional(t.String()),
  workflowExecution: t.Optional(WorkflowExecutionSchema),
  signalName: t.Optional(
    t.String({ description: 'name/type of the signal to fire in the external workflow' }),
  ),
  input: t.Optional(PayloadsSchema),
  control: t.Optional(t.String({ description: 'Deprecated.' })),
  childWorkflowOnly: t.Optional(
    t.Boolean({
      description:
        'Workers are expected to set this to true if the workflow they are requesting to cancel is\n a child of the workflow which issued the request',
    }),
  ),
  header: t.Optional(HeaderSchema),
})

export const SignalExternalWorkflowExecutionFailedEventAttributesSchema = t.Object({
  cause: t.Optional(
    t.UnionEnum(
      [
        'SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_UNSPECIFIED',
        'SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_EXTERNAL_WORKFLOW_EXECUTION_NOT_FOUND',
        'SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_NAMESPACE_NOT_FOUND',
        'SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_SIGNAL_COUNT_LIMIT_EXCEEDED',
      ],
      { default: undefined },
    ),
  ),
  workflowTaskCompletedEventId: t.Optional(
    t.String({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  namespace: t.Optional(
    t.String({
      description:
        'Namespace of the workflow which failed the signal.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: t.Optional(t.String()),
  workflowExecution: t.Optional(WorkflowExecutionSchema),
  initiatedEventId: t.Optional(t.String()),
  control: t.Optional(t.String({ description: 'Deprecated.' })),
})

export const UpsertWorkflowSearchAttributesEventAttributesSchema = t.Object({
  workflowTaskCompletedEventId: t.Optional(
    t.String({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  searchAttributes: t.Optional(SearchAttributesSchema),
})

export const MetaSchema = t.Object(
  {
    updateId: t.Optional(
      t.String({ description: 'An ID with workflow-scoped uniqueness for this Update.' }),
    ),
    identity: t.Optional(
      t.String({ description: 'A string identifying the agent that requested this Update.' }),
    ),
  },
  { description: 'Metadata about a Workflow Update.' },
)

export const InputSchema = t.Object({
  header: t.Optional(HeaderSchema),
  name: t.Optional(
    t.String({ description: 'The name of the Update handler to invoke on the target Workflow.' }),
  ),
  args: t.Optional(PayloadsSchema),
})

export const RequestSchema = t.Object(
  { meta: t.Optional(MetaSchema), input: t.Optional(InputSchema) },
  { description: 'The client request that triggers a Workflow Update.' },
)

export const WorkflowExecutionUpdateAcceptedEventAttributesSchema = t.Object({
  protocolInstanceId: t.Optional(
    t.String({ description: 'The instance ID of the update protocol that generated this event.' }),
  ),
  acceptedRequestMessageId: t.Optional(
    t.String({
      description:
        'The message ID of the original request message that initiated this\n update. Needed so that the worker can recreate and deliver that same\n message as part of replay.',
    }),
  ),
  acceptedRequestSequencingEventId: t.Optional(
    t.String({ description: 'The event ID used to sequence the original request message.' }),
  ),
  acceptedRequest: t.Optional(RequestSchema),
})

export const WorkflowExecutionUpdateRejectedEventAttributesSchema = t.Object({
  protocolInstanceId: t.Optional(
    t.String({ description: 'The instance ID of the update protocol that generated this event.' }),
  ),
  rejectedRequestMessageId: t.Optional(
    t.String({
      description:
        'The message ID of the original request message that initiated this\n update. Needed so that the worker can recreate and deliver that same\n message as part of replay.',
    }),
  ),
  rejectedRequestSequencingEventId: t.Optional(
    t.String({ description: 'The event ID used to sequence the original request message.' }),
  ),
  rejectedRequest: t.Optional(RequestSchema),
  failure: t.Optional(FailureSchema),
})

export const OutcomeSchema = t.Object(
  { success: t.Optional(PayloadsSchema), failure: t.Optional(FailureSchema) },
  { description: 'The outcome of a Workflow Update: success or failure.' },
)

export const WorkflowExecutionUpdateCompletedEventAttributesSchema = t.Object({
  meta: t.Optional(MetaSchema),
  acceptedEventId: t.Optional(
    t.String({ description: 'The event ID indicating the acceptance of this update.' }),
  ),
  outcome: t.Optional(OutcomeSchema),
})

export const WorkflowPropertiesModifiedExternallyEventAttributesSchema = t.Object(
  {
    newTaskQueue: t.Optional(t.String({ description: 'Not used.' })),
    newWorkflowTaskTimeout: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Not used.',
      }),
    ),
    newWorkflowRunTimeout: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Not used.',
      }),
    ),
    newWorkflowExecutionTimeout: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description: 'Not used.',
      }),
    ),
    upsertedMemo: t.Optional(MemoSchema),
  },
  {
    description:
      'Not used anywhere. Use case is replaced by WorkflowExecutionOptionsUpdatedEventAttributes',
  },
)

export const WorkflowPropertiesModifiedEventAttributesSchema = t.Object({
  workflowTaskCompletedEventId: t.Optional(
    t.String({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  upsertedMemo: t.Optional(MemoSchema),
})

export const WorkflowExecutionUpdateAdmittedEventAttributesSchema = t.Object({
  request: t.Optional(RequestSchema),
  origin: t.Optional(
    t.UnionEnum(
      ['UPDATE_ADMITTED_EVENT_ORIGIN_UNSPECIFIED', 'UPDATE_ADMITTED_EVENT_ORIGIN_REAPPLY'],
      {
        description: 'An explanation of why this event was written to history.',
        default: undefined,
      },
    ),
  ),
})

export const NexusOperationScheduledEventAttributesSchema = t.Object(
  {
    endpoint: t.Optional(
      t.String({ description: 'Endpoint name, must exist in the endpoint registry.' }),
    ),
    service: t.Optional(t.String({ description: 'Service name.' })),
    operation: t.Optional(t.String({ description: 'Operation name.' })),
    input: t.Optional(PayloadSchema),
    scheduleToCloseTimeout: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Schedule-to-close timeout for this operation.\n Indicates how long the caller is willing to wait for operation completion.\n Calls are retried internally by the server.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)\n (-- api-linter: core::0142::time-field-names=disabled\n     aip.dev/not-precedent: "timeout" is an acceptable suffix for duration fields in this API. --)',
      }),
    ),
    nexusHeader: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Header to attach to the Nexus request. Note these headers are not the same as Temporal headers on internal\n activities and child workflows, these are transmitted to Nexus operations that may be external and are not\n traditional payloads.',
      }),
    ),
    workflowTaskCompletedEventId: t.Optional(
      t.String({
        description:
          'The `WORKFLOW_TASK_COMPLETED` event that the corresponding ScheduleNexusOperation command was reported with.',
      }),
    ),
    requestId: t.Optional(
      t.String({
        description:
          'A unique ID generated by the history service upon creation of this event.\n The ID will be transmitted with all nexus StartOperation requests and is used as an idempotentency key.',
      }),
    ),
    endpointId: t.Optional(
      t.String({
        description:
          'Endpoint ID as resolved in the endpoint registry at the time this event was generated.\n This is stored on the event and used internally by the server in case the endpoint is renamed from the time the\n event was originally scheduled.',
      }),
    ),
    scheduleToStartTimeout: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Schedule-to-start timeout for this operation.\n See ScheduleNexusOperationCommandAttributes.schedule_to_start_timeout for details.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
    startToCloseTimeout: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'Start-to-close timeout for this operation.\n See ScheduleNexusOperationCommandAttributes.start_to_close_timeout for details.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      }),
    ),
  },
  {
    description:
      'Event marking that an operation was scheduled by a workflow via the ScheduleNexusOperation command.',
  },
)

export const NexusOperationStartedEventAttributesSchema = t.Object(
  {
    scheduledEventId: t.Optional(
      t.String({
        description: 'The ID of the `NEXUS_OPERATION_SCHEDULED` event this task corresponds to.',
      }),
    ),
    operationId: t.Optional(
      t.String({
        description:
          'The operation ID returned by the Nexus handler in the response to the StartOperation request.\n This ID is used when canceling the operation.\n\n Deprecated: Renamed to operation_token.',
      }),
    ),
    requestId: t.Optional(t.String({ description: 'The request ID allocated at schedule time.' })),
    operationToken: t.Optional(
      t.String({
        description:
          'The operation token returned by the Nexus handler in the response to the StartOperation request.\n This token is used when canceling the operation.',
      }),
    ),
  },
  {
    description:
      'Event marking an asynchronous operation was started by the responding Nexus handler.\n If the operation completes synchronously, this event is not generated.\n In rare situations, such as request timeouts, the service may fail to record the actual start time and will fabricate\n this event upon receiving the operation completion via callback.',
  },
)

export const NexusOperationCompletedEventAttributesSchema = t.Object(
  {
    scheduledEventId: t.Optional(
      t.String({
        description:
          'The ID of the `NEXUS_OPERATION_SCHEDULED` event. Uniquely identifies this operation.',
      }),
    ),
    result: t.Optional(PayloadSchema),
    requestId: t.Optional(t.String({ description: 'The request ID allocated at schedule time.' })),
  },
  { description: 'Nexus operation completed successfully.' },
)

export const NexusOperationFailedEventAttributesSchema = t.Object(
  {
    scheduledEventId: t.Optional(
      t.String({
        description:
          'The ID of the `NEXUS_OPERATION_SCHEDULED` event. Uniquely identifies this operation.',
      }),
    ),
    failure: t.Optional(FailureSchema),
    requestId: t.Optional(t.String({ description: 'The request ID allocated at schedule time.' })),
  },
  { description: 'Nexus operation failed.' },
)

export const NexusOperationCanceledEventAttributesSchema = t.Object(
  {
    scheduledEventId: t.Optional(
      t.String({
        description:
          'The ID of the `NEXUS_OPERATION_SCHEDULED` event. Uniquely identifies this operation.',
      }),
    ),
    failure: t.Optional(FailureSchema),
    requestId: t.Optional(t.String({ description: 'The request ID allocated at schedule time.' })),
  },
  {
    description:
      'Nexus operation completed as canceled. May or may not have been due to a cancellation request by the workflow.',
  },
)

export const NexusOperationTimedOutEventAttributesSchema = t.Object(
  {
    scheduledEventId: t.Optional(
      t.String({
        description:
          'The ID of the `NEXUS_OPERATION_SCHEDULED` event. Uniquely identifies this operation.',
      }),
    ),
    failure: t.Optional(FailureSchema),
    requestId: t.Optional(t.String({ description: 'The request ID allocated at schedule time.' })),
  },
  { description: 'Nexus operation timed out.' },
)

export const NexusOperationCancelRequestedEventAttributesSchema = t.Object({
  scheduledEventId: t.Optional(
    t.String({
      description:
        'The id of the `NEXUS_OPERATION_SCHEDULED` event this cancel request corresponds to.',
    }),
  ),
  workflowTaskCompletedEventId: t.Optional(
    t.String({
      description:
        'The `WORKFLOW_TASK_COMPLETED` event that the corresponding RequestCancelNexusOperation command was reported\n with.',
    }),
  ),
})

export const WorkflowExecutionOptionsUpdatedEventAttributesSchema = t.Object({
  versioningOverride: t.Optional(VersioningOverrideSchema),
  unsetVersioningOverride: t.Optional(
    t.Boolean({ description: 'Versioning override removed in this event.' }),
  ),
  attachedRequestId: t.Optional(
    t.String({
      description:
        'Request ID attached to the running workflow execution so that subsequent requests with same\n request ID will be deduped.',
    }),
  ),
  attachedCompletionCallbacks: t.Optional(
    t.Array(CallbackSchema, {
      description: 'Completion callbacks attached to the running workflow execution.',
    }),
  ),
  identity: t.Optional(
    t.String({
      description:
        'Optional. The identity of the client who initiated the request that created this event.',
    }),
  ),
  priority: t.Optional(PrioritySchema),
  timeSkippingConfig: t.Optional(TimeSkippingConfigSchema),
})

export const NexusOperationCancelRequestCompletedEventAttributesSchema = t.Object({
  requestedEventId: t.Optional(
    t.String({ description: 'The ID of the `NEXUS_OPERATION_CANCEL_REQUESTED` event.' }),
  ),
  workflowTaskCompletedEventId: t.Optional(
    t.String({
      description:
        'The `WORKFLOW_TASK_COMPLETED` event that the corresponding RequestCancelNexusOperation command was reported\n with.',
    }),
  ),
  scheduledEventId: t.Optional(
    t.String({
      description:
        'The id of the `NEXUS_OPERATION_SCHEDULED` event this cancel request corresponds to.',
    }),
  ),
})

export const NexusOperationCancelRequestFailedEventAttributesSchema = t.Object({
  requestedEventId: t.Optional(
    t.String({ description: 'The ID of the `NEXUS_OPERATION_CANCEL_REQUESTED` event.' }),
  ),
  workflowTaskCompletedEventId: t.Optional(
    t.String({
      description:
        'The `WORKFLOW_TASK_COMPLETED` event that the corresponding RequestCancelNexusOperation command was reported\n with.',
    }),
  ),
  failure: t.Optional(FailureSchema),
  scheduledEventId: t.Optional(
    t.String({
      description:
        'The id of the `NEXUS_OPERATION_SCHEDULED` event this cancel request corresponds to.',
    }),
  ),
})

export const WorkflowExecutionPausedEventAttributesSchema = t.Object(
  {
    identity: t.Optional(
      t.String({ description: 'The identity of the client who paused the workflow execution.' }),
    ),
    reason: t.Optional(t.String({ description: 'The reason for pausing the workflow execution.' })),
    requestId: t.Optional(
      t.String({
        description: 'The request ID of the request that paused the workflow execution.',
      }),
    ),
  },
  { description: 'Attributes for an event marking that a workflow execution was paused.' },
)

export const WorkflowExecutionUnpausedEventAttributesSchema = t.Object(
  {
    identity: t.Optional(
      t.String({ description: 'The identity of the client who unpaused the workflow execution.' }),
    ),
    reason: t.Optional(
      t.String({ description: 'The reason for unpausing the workflow execution.' }),
    ),
    requestId: t.Optional(
      t.String({
        description: 'The request ID of the request that unpaused the workflow execution.',
      }),
    ),
  },
  { description: 'Attributes for an event marking that a workflow execution was unpaused.' },
)

export const WorkflowExecutionTimeSkippingTransitionedEventAttributesSchema = t.Object(
  {
    targetTime: t.Optional(
      t.Date({ description: 'The virtual time after time skipping was applied.' }),
    ),
    disabledAfterBound: t.Optional(
      t.Boolean({
        description:
          'when true, time skipping was disabled automatically due to a bound being reached.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "after" is used to indicate temporal ordering. --)',
      }),
    ),
    wallClockTime: t.Optional(
      t.Date({
        description:
          'The wall-clock time when the time-skipping state changed event was generated.',
      }),
    ),
  },
  {
    description:
      'Attributes for an event indicating that time skipping state changed for a workflow execution,\n either time was advanced or time skipping was disabled automatically due to a bound being reached.\n The worker_may_ignore field in HistoryEvent should always be set true for this event.',
  },
)

export const HistoryEventSchema = t.Object(
  {
    eventId: t.Optional(
      t.String({ description: 'Monotonically increasing event number, starts at 1.' }),
    ),
    eventTime: t.Optional(t.Date()),
    eventType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    version: t.Optional(
      t.String({
        description:
          'Failover version of the event, used by the server for multi-cluster replication and history\n versioning. SDKs generally ignore this field.',
      }),
    ),
    taskId: t.Optional(
      t.String({
        description:
          'Identifier used by the service to order replication and transfer tasks associated with this\n event. SDKs generally ignore this field.',
      }),
    ),
    workerMayIgnore: t.Optional(
      t.Boolean({
        description:
          "Set to true when the SDK may ignore the event as it does not impact workflow state or\n information in any way that the SDK need be concerned with. If an SDK encounters an event\n type which it does not understand, it must error unless this is true. If it is true, it's\n acceptable for the event type and/or attributes to be uninterpretable.",
      }),
    ),
    userMetadata: t.Optional(UserMetadataSchema),
    links: t.Optional(
      t.Array(LinkSchema, {
        description:
          "Links to related entities, such as the entity that started this event's workflow.",
      }),
    ),
    principal: t.Optional(PrincipalSchema),
    workflowExecutionStartedEventAttributes: t.Optional(
      WorkflowExecutionStartedEventAttributesSchema,
    ),
    workflowExecutionCompletedEventAttributes: t.Optional(
      WorkflowExecutionCompletedEventAttributesSchema,
    ),
    workflowExecutionFailedEventAttributes: t.Optional(
      WorkflowExecutionFailedEventAttributesSchema,
    ),
    workflowExecutionTimedOutEventAttributes: t.Optional(
      WorkflowExecutionTimedOutEventAttributesSchema,
    ),
    workflowTaskScheduledEventAttributes: t.Optional(WorkflowTaskScheduledEventAttributesSchema),
    workflowTaskStartedEventAttributes: t.Optional(WorkflowTaskStartedEventAttributesSchema),
    workflowTaskCompletedEventAttributes: t.Optional(WorkflowTaskCompletedEventAttributesSchema),
    workflowTaskTimedOutEventAttributes: t.Optional(WorkflowTaskTimedOutEventAttributesSchema),
    workflowTaskFailedEventAttributes: t.Optional(WorkflowTaskFailedEventAttributesSchema),
    activityTaskScheduledEventAttributes: t.Optional(ActivityTaskScheduledEventAttributesSchema),
    activityTaskStartedEventAttributes: t.Optional(ActivityTaskStartedEventAttributesSchema),
    activityTaskCompletedEventAttributes: t.Optional(ActivityTaskCompletedEventAttributesSchema),
    activityTaskFailedEventAttributes: t.Optional(ActivityTaskFailedEventAttributesSchema),
    activityTaskTimedOutEventAttributes: t.Optional(ActivityTaskTimedOutEventAttributesSchema),
    timerStartedEventAttributes: t.Optional(TimerStartedEventAttributesSchema),
    timerFiredEventAttributes: t.Optional(TimerFiredEventAttributesSchema),
    activityTaskCancelRequestedEventAttributes: t.Optional(
      ActivityTaskCancelRequestedEventAttributesSchema,
    ),
    activityTaskCanceledEventAttributes: t.Optional(ActivityTaskCanceledEventAttributesSchema),
    timerCanceledEventAttributes: t.Optional(TimerCanceledEventAttributesSchema),
    markerRecordedEventAttributes: t.Optional(MarkerRecordedEventAttributesSchema),
    workflowExecutionSignaledEventAttributes: t.Optional(
      WorkflowExecutionSignaledEventAttributesSchema,
    ),
    workflowExecutionTerminatedEventAttributes: t.Optional(
      WorkflowExecutionTerminatedEventAttributesSchema,
    ),
    workflowExecutionCancelRequestedEventAttributes: t.Optional(
      WorkflowExecutionCancelRequestedEventAttributesSchema,
    ),
    workflowExecutionCanceledEventAttributes: t.Optional(
      WorkflowExecutionCanceledEventAttributesSchema,
    ),
    requestCancelExternalWorkflowExecutionInitiatedEventAttributes: t.Optional(
      RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema,
    ),
    requestCancelExternalWorkflowExecutionFailedEventAttributes: t.Optional(
      RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema,
    ),
    externalWorkflowExecutionCancelRequestedEventAttributes: t.Optional(
      ExternalWorkflowExecutionCancelRequestedEventAttributesSchema,
    ),
    workflowExecutionContinuedAsNewEventAttributes: t.Optional(
      WorkflowExecutionContinuedAsNewEventAttributesSchema,
    ),
    startChildWorkflowExecutionInitiatedEventAttributes: t.Optional(
      StartChildWorkflowExecutionInitiatedEventAttributesSchema,
    ),
    startChildWorkflowExecutionFailedEventAttributes: t.Optional(
      StartChildWorkflowExecutionFailedEventAttributesSchema,
    ),
    childWorkflowExecutionStartedEventAttributes: t.Optional(
      ChildWorkflowExecutionStartedEventAttributesSchema,
    ),
    childWorkflowExecutionCompletedEventAttributes: t.Optional(
      ChildWorkflowExecutionCompletedEventAttributesSchema,
    ),
    childWorkflowExecutionFailedEventAttributes: t.Optional(
      ChildWorkflowExecutionFailedEventAttributesSchema,
    ),
    childWorkflowExecutionCanceledEventAttributes: t.Optional(
      ChildWorkflowExecutionCanceledEventAttributesSchema,
    ),
    childWorkflowExecutionTimedOutEventAttributes: t.Optional(
      ChildWorkflowExecutionTimedOutEventAttributesSchema,
    ),
    childWorkflowExecutionTerminatedEventAttributes: t.Optional(
      ChildWorkflowExecutionTerminatedEventAttributesSchema,
    ),
    signalExternalWorkflowExecutionInitiatedEventAttributes: t.Optional(
      SignalExternalWorkflowExecutionInitiatedEventAttributesSchema,
    ),
    signalExternalWorkflowExecutionFailedEventAttributes: t.Optional(
      SignalExternalWorkflowExecutionFailedEventAttributesSchema,
    ),
    externalWorkflowExecutionSignaledEventAttributes: t.Optional(
      ExternalWorkflowExecutionSignaledEventAttributesSchema,
    ),
    upsertWorkflowSearchAttributesEventAttributes: t.Optional(
      UpsertWorkflowSearchAttributesEventAttributesSchema,
    ),
    workflowExecutionUpdateAcceptedEventAttributes: t.Optional(
      WorkflowExecutionUpdateAcceptedEventAttributesSchema,
    ),
    workflowExecutionUpdateRejectedEventAttributes: t.Optional(
      WorkflowExecutionUpdateRejectedEventAttributesSchema,
    ),
    workflowExecutionUpdateCompletedEventAttributes: t.Optional(
      WorkflowExecutionUpdateCompletedEventAttributesSchema,
    ),
    workflowPropertiesModifiedExternallyEventAttributes: t.Optional(
      WorkflowPropertiesModifiedExternallyEventAttributesSchema,
    ),
    activityPropertiesModifiedExternallyEventAttributes: t.Optional(
      ActivityPropertiesModifiedExternallyEventAttributesSchema,
    ),
    workflowPropertiesModifiedEventAttributes: t.Optional(
      WorkflowPropertiesModifiedEventAttributesSchema,
    ),
    workflowExecutionUpdateAdmittedEventAttributes: t.Optional(
      WorkflowExecutionUpdateAdmittedEventAttributesSchema,
    ),
    nexusOperationScheduledEventAttributes: t.Optional(
      NexusOperationScheduledEventAttributesSchema,
    ),
    nexusOperationStartedEventAttributes: t.Optional(NexusOperationStartedEventAttributesSchema),
    nexusOperationCompletedEventAttributes: t.Optional(
      NexusOperationCompletedEventAttributesSchema,
    ),
    nexusOperationFailedEventAttributes: t.Optional(NexusOperationFailedEventAttributesSchema),
    nexusOperationCanceledEventAttributes: t.Optional(NexusOperationCanceledEventAttributesSchema),
    nexusOperationTimedOutEventAttributes: t.Optional(NexusOperationTimedOutEventAttributesSchema),
    nexusOperationCancelRequestedEventAttributes: t.Optional(
      NexusOperationCancelRequestedEventAttributesSchema,
    ),
    workflowExecutionOptionsUpdatedEventAttributes: t.Optional(
      WorkflowExecutionOptionsUpdatedEventAttributesSchema,
    ),
    nexusOperationCancelRequestCompletedEventAttributes: t.Optional(
      NexusOperationCancelRequestCompletedEventAttributesSchema,
    ),
    nexusOperationCancelRequestFailedEventAttributes: t.Optional(
      NexusOperationCancelRequestFailedEventAttributesSchema,
    ),
    workflowExecutionPausedEventAttributes: t.Optional(
      WorkflowExecutionPausedEventAttributesSchema,
    ),
    workflowExecutionUnpausedEventAttributes: t.Optional(
      WorkflowExecutionUnpausedEventAttributesSchema,
    ),
    workflowExecutionTimeSkippingTransitionedEventAttributes: t.Optional(
      WorkflowExecutionTimeSkippingTransitionedEventAttributesSchema,
    ),
  },
  {
    description:
      'History events are the method by which Temporal SDKs advance (or recreate) workflow state.\n See the `EventType` enum for more info about what each event is for.',
  },
)

export const HistorySchema = t.Object({ events: t.Optional(t.Array(HistoryEventSchema)) })

export const GetWorkflowExecutionHistoryResponseSchema = t.Object({
  history: t.Optional(HistorySchema),
  rawHistory: t.Optional(
    t.Array(DataBlobSchema, {
      description:
        'Raw history is an alternate representation of history that may be returned if configured on\n the frontend. This is not supported by all SDKs. Either this or `history` will be set.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Will be set if there are more history events than were included in this response',
    }),
  ),
  archived: t.Optional(t.Boolean()),
})

export const GetWorkflowExecutionHistoryReverseResponseSchema = t.Object({
  history: t.Optional(HistorySchema),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Will be set if there are more history events than were included in this response',
    }),
  ),
})

export const GoogleProtobufAnySchema = t.Object(
  { '@type': t.Optional(t.String({ description: 'The type of the serialized message.' })) },
  {
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message.',
  },
)

export const ListActivityExecutionsResponseSchema = t.Object({
  executions: t.Optional(t.Array(ActivityExecutionListInfoSchema)),
  nextPageToken: t.Optional(
    t.String({
      description: 'Token to use to fetch the next page. If empty, there is no next page.',
    }),
  ),
})

export const ListArchivedWorkflowExecutionsResponseSchema = t.Object({
  executions: t.Optional(t.Array(WorkflowExecutionInfoSchema)),
  nextPageToken: t.Optional(t.String()),
})

export const ListBatchOperationsResponseSchema = t.Object({
  operationInfo: t.Optional(
    t.Array(BatchOperationInfoSchema, {
      description: 'BatchOperationInfo contains the basic info about batch operation',
    }),
  ),
  nextPageToken: t.Optional(t.String()),
})

export const ListDeploymentsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String()),
    deployments: t.Optional(t.Array(DeploymentListInfoSchema)),
  },
  { description: '[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later' },
)

export const ListNamespacesResponseSchema = t.Object({
  namespaces: t.Optional(t.Array(DescribeNamespaceResponseSchema)),
  nextPageToken: t.Optional(t.String()),
})

export const ListNexusEndpointsResponseSchema = t.Object({
  nextPageToken: t.Optional(t.String({ description: 'Token for getting the next page.' })),
  endpoints: t.Optional(t.Array(EndpointSchema)),
})

export const NexusOperationExecutionListInfoSchema = t.Object(
  {
    operationId: t.Optional(
      t.String({
        description:
          'A unique identifier of this operation within its namespace along with run ID (below).',
      }),
    ),
    runId: t.Optional(t.String({ description: 'The run ID of the standalone Nexus operation.' })),
    endpoint: t.Optional(t.String({ description: 'Endpoint name.' })),
    service: t.Optional(t.String({ description: 'Service name.' })),
    operation: t.Optional(t.String({ description: 'Operation name.' })),
    scheduleTime: t.Optional(
      t.Date({
        description:
          'Time the operation was originally scheduled via a StartNexusOperation request.',
      }),
    ),
    closeTime: t.Optional(
      t.Date({
        description:
          'If the operation is in a terminal status, this field represents the time the operation transitioned to that status.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(
        [
          'NEXUS_OPERATION_EXECUTION_STATUS_UNSPECIFIED',
          'NEXUS_OPERATION_EXECUTION_STATUS_RUNNING',
          'NEXUS_OPERATION_EXECUTION_STATUS_COMPLETED',
          'NEXUS_OPERATION_EXECUTION_STATUS_FAILED',
          'NEXUS_OPERATION_EXECUTION_STATUS_CANCELED',
          'NEXUS_OPERATION_EXECUTION_STATUS_TERMINATED',
          'NEXUS_OPERATION_EXECUTION_STATUS_TIMED_OUT',
        ],
        {
          description:
            'The status is updated once, when the operation is originally scheduled, and again when the operation reaches a terminal status.',
          default: undefined,
        },
      ),
    ),
    searchAttributes: t.Optional(SearchAttributesSchema),
    stateTransitionCount: t.Optional(t.String({ description: 'Updated on terminal status.' })),
    executionDuration: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'The difference between close time and scheduled time.\n This field is only populated if the operation is closed.',
      }),
    ),
  },
  {
    description:
      'Limited Nexus operation information returned in the list response.\n When adding fields here, ensure that it is also present in NexusOperationExecutionInfo (note that it may already be present in\n NexusOperationExecutionInfo but not at the top-level).',
  },
)

export const ListNexusOperationExecutionsResponseSchema = t.Object({
  operations: t.Optional(t.Array(NexusOperationExecutionListInfoSchema)),
  nextPageToken: t.Optional(
    t.String({
      description: 'Token to use to fetch the next page. If empty, there is no next page.',
    }),
  ),
})

export const ListScheduleMatchingTimesResponseSchema = t.Object({
  startTime: t.Optional(t.Array(t.Date())),
})

export const ScheduleListInfoSchema = t.Object(
  {
    spec: t.Optional(ScheduleSpecSchema),
    workflowType: t.Optional(WorkflowTypeSchema),
    notes: t.Optional(t.String({ description: 'From state:' })),
    paused: t.Optional(t.Boolean()),
    recentActions: t.Optional(
      t.Array(ScheduleActionResultSchema, { description: 'From info (maybe fewer entries):' }),
    ),
    futureActionTimes: t.Optional(t.Array(t.Date())),
  },
  {
    description:
      "ScheduleListInfo is an abbreviated set of values from Schedule and ScheduleInfo\n that's returned in ListSchedules.",
  },
)

export const ScheduleListEntrySchema = t.Object(
  {
    scheduleId: t.Optional(t.String()),
    memo: t.Optional(MemoSchema),
    searchAttributes: t.Optional(SearchAttributesSchema),
    info: t.Optional(ScheduleListInfoSchema),
  },
  { description: 'ScheduleListEntry is returned by ListSchedules.' },
)

export const ListSchedulesResponseSchema = t.Object({
  schedules: t.Optional(t.Array(ScheduleListEntrySchema)),
  nextPageToken: t.Optional(t.String()),
})

export const ListSearchAttributesResponseSchema = t.Object({
  customAttributes: t.Optional(
    t.Record(
      t.String(),
      t.UnionEnum(
        [
          'INDEXED_VALUE_TYPE_UNSPECIFIED',
          'INDEXED_VALUE_TYPE_TEXT',
          'INDEXED_VALUE_TYPE_KEYWORD',
          'INDEXED_VALUE_TYPE_INT',
          'INDEXED_VALUE_TYPE_DOUBLE',
          'INDEXED_VALUE_TYPE_BOOL',
          'INDEXED_VALUE_TYPE_DATETIME',
          'INDEXED_VALUE_TYPE_KEYWORD_LIST',
        ],
        { default: undefined },
      ),
      {
        description:
          'Mapping between custom (user-registered) search attribute name to its IndexedValueType.',
      },
    ),
  ),
  systemAttributes: t.Optional(
    t.Record(
      t.String(),
      t.UnionEnum(
        [
          'INDEXED_VALUE_TYPE_UNSPECIFIED',
          'INDEXED_VALUE_TYPE_TEXT',
          'INDEXED_VALUE_TYPE_KEYWORD',
          'INDEXED_VALUE_TYPE_INT',
          'INDEXED_VALUE_TYPE_DOUBLE',
          'INDEXED_VALUE_TYPE_BOOL',
          'INDEXED_VALUE_TYPE_DATETIME',
          'INDEXED_VALUE_TYPE_KEYWORD_LIST',
        ],
        { default: undefined },
      ),
      {
        description:
          'Mapping between system (predefined) search attribute name to its IndexedValueType.',
      },
    ),
  ),
  storageSchema: t.Optional(
    t.Record(t.String(), t.String(), {
      description: 'Mapping from the attribute name to the visibility storage native type.',
    }),
  ),
})

export const ListWorkerDeploymentsResponseWorkerDeploymentSummarySchema = t.Object(
  {
    name: t.Optional(t.String()),
    createTime: t.Optional(t.Date()),
    routingConfig: t.Optional(RoutingConfigSchema),
    latestVersionSummary: t.Optional(WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema),
    currentVersionSummary: t.Optional(WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema),
    rampingVersionSummary: t.Optional(WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema),
  },
  { description: 'A subset of WorkerDeploymentInfo' },
)

export const ListWorkerDeploymentsResponseSchema = t.Object({
  nextPageToken: t.Optional(t.String()),
  workerDeployments: t.Optional(
    t.Array(ListWorkerDeploymentsResponseWorkerDeploymentSummarySchema, {
      description: 'The list of worker deployments.',
    }),
  ),
})

export const WorkerListInfoSchema = t.Object(
  {
    workerInstanceKey: t.Optional(
      t.String({
        description:
          'Worker identifier, should be unique for the namespace.\n It is distinct from worker identity, which is not necessarily namespace-unique.',
      }),
    ),
    workerIdentity: t.Optional(
      t.String({
        description:
          'Worker identity, set by the client, may not be unique.\n Usually host_name+(user group name)+process_id, but can be overwritten by the user.',
      }),
    ),
    taskQueue: t.Optional(
      t.String({ description: 'Task queue this worker is polling for tasks.' }),
    ),
    deploymentVersion: t.Optional(WorkerDeploymentVersionSchema),
    sdkName: t.Optional(t.String()),
    sdkVersion: t.Optional(t.String()),
    status: t.Optional(
      t.UnionEnum(
        [
          'WORKER_STATUS_UNSPECIFIED',
          'WORKER_STATUS_RUNNING',
          'WORKER_STATUS_SHUTTING_DOWN',
          'WORKER_STATUS_SHUTDOWN',
        ],
        { description: 'Worker status. Defined by SDK.', default: undefined },
      ),
    ),
    startTime: t.Optional(
      t.Date({
        description:
          'Worker start time.\n It can be used to determine worker uptime. (current time - start time)',
      }),
    ),
    hostName: t.Optional(t.String({ description: 'Worker host identifier.' })),
    workerGroupingKey: t.Optional(
      t.String({
        description:
          'Worker grouping identifier. A key to group workers that share the same client+namespace+process.\n This will be used to build the worker command nexus task queue name:\n "temporal-sys/worker-commands/{worker_grouping_key}"',
      }),
    ),
    processId: t.Optional(
      t.String({
        description:
          'Worker process identifier. This id only needs to be unique\n within one host (so using e.g. a unix pid would be appropriate).',
      }),
    ),
    plugins: t.Optional(
      t.Array(PluginInfoSchema, { description: 'Plugins currently in use by this SDK.' }),
    ),
    drivers: t.Optional(
      t.Array(StorageDriverInfoSchema, { description: 'Storage drivers in use by this SDK.' }),
    ),
  },
  {
    description:
      'Limited worker information returned in the list response.\n When adding fields here, ensure that it is also added to WorkerInfo (as it carries the full worker information).',
  },
)

export const ListWorkersResponseSchema = t.Object({
  workersInfo: t.Optional(
    t.Array(WorkerInfoSchema, {
      description:
        'Deprecated: Use workers instead. This field returns full WorkerInfo which\n includes expensive runtime metrics. We will stop populating this field in the future.',
    }),
  ),
  workers: t.Optional(
    t.Array(WorkerListInfoSchema, { description: 'Limited worker information.' }),
  ),
  nextPageToken: t.Optional(t.String({ description: 'Next page token' })),
})

export const ListWorkflowExecutionsResponseSchema = t.Object({
  executions: t.Optional(t.Array(WorkflowExecutionInfoSchema)),
  nextPageToken: t.Optional(t.String()),
})

export const ListWorkflowRulesResponseSchema = t.Object({
  rules: t.Optional(t.Array(WorkflowRuleSchema)),
  nextPageToken: t.Optional(t.String()),
})

export const MessageSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'An ID for this specific message.' })),
    protocolInstanceId: t.Optional(
      t.String({
        description:
          'Identifies the specific instance of a protocol to which this message\n belongs.',
      }),
    ),
    eventId: t.Optional(t.String()),
    commandIndex: t.Optional(t.String()),
    body: t.Optional(GoogleProtobufAnySchema),
  },
  {
    description:
      '(-- api-linter: core::0146::any=disabled\n     aip.dev/not-precedent: We want runtime extensibility for the body field --)',
  },
)

export const OnConflictOptionsSchema = t.Object(
  {
    attachRequestId: t.Optional(
      t.Boolean({ description: 'Attaches the request ID to the running execution.' }),
    ),
    attachCompletionCallbacks: t.Optional(
      t.Boolean({ description: 'Attaches the completion callbacks to the running execution.' }),
    ),
    attachLinks: t.Optional(
      t.Boolean({ description: 'Attaches the links to the running execution.' }),
    ),
  },
  {
    description:
      'When starting an execution with a conflict policy that uses an existing execution and there is already an existing\n running execution, OnConflictOptions defines actions to be taken on the existing running execution.',
  },
)

export const PatchScheduleRequestSchema = t.Object({
  namespace: t.Optional(t.String({ description: 'The namespace of the schedule to patch.' })),
  scheduleId: t.Optional(t.String({ description: 'The id of the schedule to patch.' })),
  patch: t.Optional(SchedulePatchSchema),
  identity: t.Optional(
    t.String({ description: 'The identity of the client who initiated this request.' }),
  ),
  requestId: t.Optional(
    t.String({
      description: 'A unique identifier for this update request for idempotence. Typically UUIDv4.',
    }),
  ),
})

export const PatchScheduleResponseSchema = t.Object({})

export const PauseActivityExecutionRequestSchema = t.Object({
  namespace: t.Optional(
    t.String({ description: 'Namespace of the workflow which scheduled this activity.' }),
  ),
  workflowId: t.Optional(
    t.String({
      description:
        'If provided, pause a workflow activity (or activities) for the given workflow ID.\n If empty, targets a standalone activity.',
    }),
  ),
  activityId: t.Optional(t.String({ description: 'The ID of the activity to target.' })),
  runId: t.Optional(t.String({ description: 'Run ID of the workflow or standalone activity.' })),
  identity: t.Optional(
    t.String({ description: 'The identity of the client who initiated this request.' }),
  ),
  reason: t.Optional(t.String({ description: 'Reason to pause the activity.' })),
  resourceId: t.Optional(
    t.String({
      description:
        'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
    }),
  ),
  requestId: t.Optional(t.String({ description: 'Used to de-dupe pause requests.' })),
})

export const PauseActivityExecutionResponseSchema = t.Object({})

export const PauseActivityRequestSchema = t.Object(
  {
    namespace: t.Optional(
      t.String({ description: 'Namespace of the workflow which scheduled this activity.' }),
    ),
    execution: t.Optional(WorkflowExecutionSchema),
    identity: t.Optional(
      t.String({ description: 'The identity of the client who initiated this request.' }),
    ),
    id: t.Optional(t.String({ description: 'Only the activity with this ID will be paused.' })),
    type: t.Optional(
      t.String({
        description:
          'Pause all running activities of this type.\n Note: Experimental - the behavior of pause by activity type might change in a future release.',
      }),
    ),
    reason: t.Optional(t.String({ description: 'Reason to pause the activity.' })),
    requestId: t.Optional(t.String({ description: 'Used to de-dupe pause requests.' })),
  },
  { description: 'Deprecated. Use `PauseActivityExecutionRequest`.' },
)

export const PauseActivityResponseSchema = t.Object(
  {},
  { description: 'Deprecated. Use `PauseActivityExecutionResponse`.' },
)

export const PauseWorkflowExecutionRequestSchema = t.Object(
  {
    namespace: t.Optional(t.String({ description: 'Namespace of the workflow to pause.' })),
    workflowId: t.Optional(
      t.String({ description: 'ID of the workflow execution to be paused. Required.' }),
    ),
    runId: t.Optional(
      t.String({
        description:
          'Run ID of the workflow execution to be paused. Optional. If not provided, the current run of the workflow will be paused.',
      }),
    ),
    identity: t.Optional(
      t.String({ description: 'The identity of the client who initiated this request.' }),
    ),
    reason: t.Optional(t.String({ description: 'Reason to pause the workflow execution.' })),
    requestId: t.Optional(
      t.String({
        description:
          'A unique identifier for this pause request for idempotence. Typically UUIDv4.',
      }),
    ),
  },
  { description: 'Request to pause a workflow execution.' },
)

export const PauseWorkflowExecutionResponseSchema = t.Object(
  {},
  { description: 'Response to a successful PauseWorkflowExecution request.' },
)

export const PayloadExternalPayloadDetailsSchema = t.Object(
  {
    sizeBytes: t.Optional(
      t.String({ description: 'Size in bytes of the externally stored payload' }),
    ),
  },
  { description: 'Describes an externally stored object referenced by this payload.' },
)

export const PollActivityExecutionResponseSchema = t.Object({
  runId: t.Optional(
    t.String({
      description:
        'The run ID of the activity, useful when run_id was not specified in the request.',
    }),
  ),
  outcome: t.Optional(ActivityExecutionOutcomeSchema),
})

export const PollNexusOperationExecutionResponseSchema = t.Object({
  runId: t.Optional(
    t.String({
      description:
        'The run ID of the operation, useful when run_id was not specified in the request.',
    }),
  ),
  waitStage: t.Optional(
    t.UnionEnum(
      [
        'NEXUS_OPERATION_WAIT_STAGE_UNSPECIFIED',
        'NEXUS_OPERATION_WAIT_STAGE_STARTED',
        'NEXUS_OPERATION_WAIT_STAGE_CLOSED',
      ],
      {
        description:
          'The current stage of the operation. May be more advanced than the stage requested in the poll.',
        default: undefined,
      },
    ),
  ),
  operationToken: t.Optional(
    t.String({
      description:
        'Operation token. Only populated for asynchronous operations after a successful StartOperation call.',
    }),
  ),
  result: t.Optional(PayloadSchema),
  failure: t.Optional(FailureSchema),
})

export const WorkflowQuerySchema = t.Object(
  {
    queryType: t.Optional(
      t.String({
        description:
          'The workflow-author-defined identifier of the query. Typically a function name.',
      }),
    ),
    queryArgs: t.Optional(PayloadsSchema),
    header: t.Optional(HeaderSchema),
  },
  { description: 'See https://docs.temporal.io/docs/concepts/queries/' },
)

export const PollerScalingDecisionSchema = t.Object(
  {
    pollRequestDeltaSuggestion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'How many poll requests to suggest should be added or removed, if any. As of now, server only\n scales up or down by 1. However, SDKs should allow for other values (while staying within\n defined min/max).\n\n The SDK is free to ignore this suggestion, EX: making more polls would not make sense because\n all slots are already occupied.',
      }),
    ),
  },
  {
    description:
      'Attached to task responses to give hints to the SDK about how it may adjust its number of\n pollers.',
  },
)

export const PollerGroupInfoSchema = t.Object({
  id: t.Optional(t.String()),
  weight: t.Optional(t.Number({ format: 'float' })),
})

export const PollWorkflowTaskQueueResponseSchema = t.Object({
  taskToken: t.Optional(t.String({ description: 'A unique identifier for this task' })),
  workflowExecution: t.Optional(WorkflowExecutionSchema),
  workflowType: t.Optional(WorkflowTypeSchema),
  previousStartedEventId: t.Optional(
    t.String({
      description:
        'The last workflow task started event which was processed by some worker for this execution.\n Will be zero if no task has ever started.',
    }),
  ),
  startedEventId: t.Optional(
    t.String({
      description:
        'The id of the most recent workflow task started event, which will have been generated as a\n result of this poll request being served. Will be zero if the task\n does not contain any events which would advance history (no new WFT started).\n Currently this can happen for queries.',
    }),
  ),
  attempt: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Starting at 1, the number of attempts to complete this task by any worker.',
    }),
  ),
  backlogCountHint: t.Optional(
    t.String({
      description:
        'A hint that there are more tasks already present in this task queue\n partition. Can be used to prioritize draining a sticky queue.\n\n Specifically, the returned number is the number of tasks remaining in\n the in-memory buffer for this partition, which is currently capped at\n 1000. Because sticky queues only have one partition, this number is\n more useful when draining them. Normal queues, typically having more than one\n partition, will return a number representing only some portion of the\n overall backlog. Subsequent RPCs may not hit the same partition as\n this call.',
    }),
  ),
  history: t.Optional(HistorySchema),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Will be set if there are more history events than were included in this response. Such events\n should be fetched via `GetWorkflowExecutionHistory`.',
    }),
  ),
  query: t.Optional(WorkflowQuerySchema),
  workflowExecutionTaskQueue: t.Optional(TaskQueueSchema),
  scheduledTime: t.Optional(t.Date({ description: 'When this task was scheduled by the server' })),
  startedTime: t.Optional(
    t.Date({
      description:
        'When the current workflow task started event was generated, meaning the current attempt.',
    }),
  ),
  queries: t.Optional(
    t.Record(t.String(), WorkflowQuerySchema, {
      description:
        'Queries that should be executed after applying the history in this task. Responses should be\n attached to `RespondWorkflowTaskCompletedRequest::query_results`',
    }),
  ),
  messages: t.Optional(
    t.Array(MessageSchema, {
      description: 'Protocol messages piggybacking on a WFT as a transport',
    }),
  ),
  pollerScalingDecision: t.Optional(PollerScalingDecisionSchema),
  pollerGroupId: t.Optional(
    t.String({
      description:
        'This poller group ID identifies the owner of the workflow task awaiting for query response.\n Corresponding RespondQueryTaskCompleted should pass this value for proper routing.',
    }),
  ),
  pollerGroupInfos: t.Optional(
    t.Array(PollerGroupInfoSchema, {
      description:
        'The weighted list of poller groups IDs that client should use for future polls to this task\n queue. Client is expected to:\n   1. Maintain minimum number of pollers no less than the number of groups.\n   2. Try to assign the next poll to a group without any pending polls,\n   3. If every group has some pending polls, assign the next poll to a group randomly\n     according to the weights.',
    }),
  ),
})

export const QueryRejectedSchema = t.Object({
  status: t.Optional(
    t.UnionEnum(
      [
        'WORKFLOW_EXECUTION_STATUS_UNSPECIFIED',
        'WORKFLOW_EXECUTION_STATUS_RUNNING',
        'WORKFLOW_EXECUTION_STATUS_COMPLETED',
        'WORKFLOW_EXECUTION_STATUS_FAILED',
        'WORKFLOW_EXECUTION_STATUS_CANCELED',
        'WORKFLOW_EXECUTION_STATUS_TERMINATED',
        'WORKFLOW_EXECUTION_STATUS_CONTINUED_AS_NEW',
        'WORKFLOW_EXECUTION_STATUS_TIMED_OUT',
        'WORKFLOW_EXECUTION_STATUS_PAUSED',
      ],
      { default: undefined },
    ),
  ),
})

export const QueryWorkflowRequestSchema = t.Object({
  namespace: t.Optional(t.String()),
  execution: t.Optional(WorkflowExecutionSchema),
  query: t.Optional(WorkflowQuerySchema),
  queryRejectCondition: t.Optional(
    t.UnionEnum(
      [
        'QUERY_REJECT_CONDITION_UNSPECIFIED',
        'QUERY_REJECT_CONDITION_NONE',
        'QUERY_REJECT_CONDITION_NOT_OPEN',
        'QUERY_REJECT_CONDITION_NOT_COMPLETED_CLEANLY',
      ],
      {
        description:
          'QueryRejectCondition can used to reject the query if workflow state does not satisfy condition.\n Default: QUERY_REJECT_CONDITION_NONE.',
        default: undefined,
      },
    ),
  ),
})

export const QueryWorkflowResponseSchema = t.Object({
  queryResult: t.Optional(PayloadsSchema),
  queryRejected: t.Optional(QueryRejectedSchema),
})

export const RecordActivityTaskHeartbeatByIdRequestSchema = t.Object({
  namespace: t.Optional(
    t.String({ description: 'Namespace of the workflow which scheduled this activity' }),
  ),
  workflowId: t.Optional(
    t.String({
      description:
        'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
    }),
  ),
  runId: t.Optional(
    t.String({
      description:
        'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
    }),
  ),
  activityId: t.Optional(t.String({ description: "Id of the activity we're heartbeating" })),
  details: t.Optional(PayloadsSchema),
  identity: t.Optional(t.String({ description: 'The identity of the worker/client' })),
  resourceId: t.Optional(
    t.String({
      description:
        'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
    }),
  ),
})

export const RecordActivityTaskHeartbeatByIdResponseSchema = t.Object({
  cancelRequested: t.Optional(
    t.Boolean({
      description:
        'Will be set to true if the activity has been asked to cancel itself. The SDK should then\n notify the activity of cancellation if it is still running.',
    }),
  ),
  activityPaused: t.Optional(
    t.Boolean({ description: 'Will be set to true if the activity is paused.' }),
  ),
  activityReset: t.Optional(
    t.Boolean({
      description:
        'Will be set to true if the activity was reset.\n Applies only to the current run.',
    }),
  ),
})

export const RecordActivityTaskHeartbeatRequestSchema = t.Object({
  taskToken: t.Optional(
    t.String({ description: 'The task token as received in `PollActivityTaskQueueResponse`' }),
  ),
  details: t.Optional(PayloadsSchema),
  identity: t.Optional(t.String({ description: 'The identity of the worker/client' })),
  namespace: t.Optional(t.String()),
  resourceId: t.Optional(
    t.String({
      description:
        'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
    }),
  ),
})

export const RecordActivityTaskHeartbeatResponseSchema = t.Object({
  cancelRequested: t.Optional(
    t.Boolean({
      description:
        'Will be set to true if the activity has been asked to cancel itself. The SDK should then\n notify the activity of cancellation if it is still running.',
    }),
  ),
  activityPaused: t.Optional(
    t.Boolean({ description: 'Will be set to true if the activity is paused.' }),
  ),
  activityReset: t.Optional(
    t.Boolean({
      description:
        'Will be set to true if the activity was reset.\n Applies only to the current run.',
    }),
  ),
})

export const RecordWorkerHeartbeatRequestSchema = t.Object({
  namespace: t.Optional(t.String({ description: 'Namespace this worker belongs to.' })),
  identity: t.Optional(
    t.String({ description: 'The identity of the client who initiated this request.' }),
  ),
  workerHeartbeat: t.Optional(t.Array(WorkerHeartbeatSchema)),
  resourceId: t.Optional(
    t.String({ description: 'Resource ID for routing. Contains the worker grouping key.' }),
  ),
})

export const RecordWorkerHeartbeatResponseSchema = t.Object({})

export const RegisterNamespaceRequestSchema = t.Object({
  namespace: t.Optional(t.String()),
  description: t.Optional(t.String()),
  ownerEmail: t.Optional(t.String()),
  workflowExecutionRetentionPeriod: t.Optional(
    t.String({ pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$' }),
  ),
  clusters: t.Optional(t.Array(ClusterReplicationConfigSchema)),
  activeClusterName: t.Optional(t.String()),
  data: t.Optional(
    t.Record(t.String(), t.String(), {
      description: 'A key-value map for any customized purpose.',
    }),
  ),
  securityToken: t.Optional(t.String()),
  isGlobalNamespace: t.Optional(t.Boolean()),
  historyArchivalState: t.Optional(
    t.UnionEnum(
      ['ARCHIVAL_STATE_UNSPECIFIED', 'ARCHIVAL_STATE_DISABLED', 'ARCHIVAL_STATE_ENABLED'],
      {
        description:
          'If unspecified (ARCHIVAL_STATE_UNSPECIFIED) then default server configuration is used.',
        default: undefined,
      },
    ),
  ),
  historyArchivalUri: t.Optional(t.String()),
  visibilityArchivalState: t.Optional(
    t.UnionEnum(
      ['ARCHIVAL_STATE_UNSPECIFIED', 'ARCHIVAL_STATE_DISABLED', 'ARCHIVAL_STATE_ENABLED'],
      {
        description:
          'If unspecified (ARCHIVAL_STATE_UNSPECIFIED) then default server configuration is used.',
        default: undefined,
      },
    ),
  ),
  visibilityArchivalUri: t.Optional(t.String()),
})

export const RegisterNamespaceResponseSchema = t.Object({})

export const RequestCancelActivityExecutionRequestSchema = t.Object({
  namespace: t.Optional(t.String()),
  activityId: t.Optional(t.String()),
  runId: t.Optional(
    t.String({ description: 'Activity run ID, targets the latest run if run_id is empty.' }),
  ),
  identity: t.Optional(t.String({ description: 'The identity of the worker/client.' })),
  requestId: t.Optional(t.String({ description: 'Used to de-dupe cancellation requests.' })),
  reason: t.Optional(
    t.String({
      description:
        'Reason for requesting the cancellation, recorded and available via the PollActivityExecution API.\n Not propagated to a worker if an activity attempt is currently running.',
    }),
  ),
})

export const RequestCancelActivityExecutionResponseSchema = t.Object({})

export const RequestCancelNexusOperationExecutionRequestSchema = t.Object({
  namespace: t.Optional(t.String()),
  operationId: t.Optional(t.String()),
  runId: t.Optional(
    t.String({ description: 'Operation run ID, targets the latest run if empty.' }),
  ),
  identity: t.Optional(
    t.String({ description: 'The identity of the client who initiated this request.' }),
  ),
  requestId: t.Optional(t.String({ description: 'Used to de-dupe cancellation requests.' })),
  reason: t.Optional(
    t.String({
      description:
        'Reason for requesting the cancellation, recorded and available via the DescribeNexusOperationExecution API.',
    }),
  ),
})

export const RequestCancelNexusOperationExecutionResponseSchema = t.Object({})

export const RequestCancelWorkflowExecutionRequestSchema = t.Object({
  namespace: t.Optional(t.String()),
  workflowExecution: t.Optional(WorkflowExecutionSchema),
  identity: t.Optional(t.String({ description: 'The identity of the worker/client' })),
  requestId: t.Optional(t.String({ description: 'Used to de-dupe cancellation requests' })),
  firstExecutionRunId: t.Optional(
    t.String({
      description:
        'If set, this call will error if the most recent (if no run id is set on\n `workflow_execution`), or specified (if it is) workflow execution is not part of the same\n execution chain as this id.',
    }),
  ),
  reason: t.Optional(t.String({ description: 'Reason for requesting the cancellation' })),
  links: t.Optional(
    t.Array(LinkSchema, {
      description: 'Links to be associated with the WorkflowExecutionCanceled event.',
    }),
  ),
})

export const RequestCancelWorkflowExecutionResponseSchema = t.Object({})

export const ResetActivityExecutionRequestSchema = t.Object({
  namespace: t.Optional(
    t.String({ description: 'Namespace of the workflow which scheduled this activity.' }),
  ),
  workflowId: t.Optional(
    t.String({
      description:
        'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
    }),
  ),
  activityId: t.Optional(t.String({ description: 'The ID of the activity to target.' })),
  runId: t.Optional(t.String({ description: 'Run ID of the workflow or standalone activity.' })),
  identity: t.Optional(
    t.String({ description: 'The identity of the client who initiated this request.' }),
  ),
  resetHeartbeat: t.Optional(
    t.Boolean({
      description:
        'Indicates that activity should reset heartbeat details.\n This flag will be applied only to the new instance of the activity.',
    }),
  ),
  keepPaused: t.Optional(
    t.Boolean({ description: 'If activity is paused, it will remain paused after reset' }),
  ),
  jitter: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description:
        'If set, and activity is in backoff, the activity will start at a random time within the specified jitter duration.\n (unless it is paused and keep_paused is set)',
    }),
  ),
  restoreOriginalOptions: t.Optional(
    t.Boolean({
      description:
        'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first schedule event.',
    }),
  ),
  resourceId: t.Optional(
    t.String({
      description:
        'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
    }),
  ),
})

export const ResetActivityExecutionResponseSchema = t.Object({})

export const ResetActivityRequestSchema = t.Object(
  {
    namespace: t.Optional(
      t.String({ description: 'Namespace of the workflow which scheduled this activity.' }),
    ),
    execution: t.Optional(WorkflowExecutionSchema),
    identity: t.Optional(
      t.String({ description: 'The identity of the client who initiated this request.' }),
    ),
    id: t.Optional(t.String({ description: 'Only activity with this ID will be reset.' })),
    type: t.Optional(t.String({ description: 'Reset all running activities with of this type.' })),
    matchAll: t.Optional(t.Boolean({ description: 'Reset all running activities.' })),
    resetHeartbeat: t.Optional(
      t.Boolean({
        description:
          'Indicates that activity should reset heartbeat details.\n This flag will be applied only to the new instance of the activity.',
      }),
    ),
    keepPaused: t.Optional(
      t.Boolean({ description: 'If activity is paused, it will remain paused after reset' }),
    ),
    jitter: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'If set, and activity is in backoff, the activity will start at a random time within the specified jitter duration.\n (unless it is paused and keep_paused is set)',
      }),
    ),
    restoreOriginalOptions: t.Optional(
      t.Boolean({
        description:
          'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first schedule event.',
      }),
    ),
  },
  {
    description:
      'NOTE: keep in sync with temporal.api.batch.v1.BatchOperationResetActivities\n Deprecated. Use `ResetActivityExecutionRequest`.',
  },
)

export const ResetActivityResponseSchema = t.Object(
  {},
  { description: 'Deprecated. Use `ResetActivityExecutionRequest`.' },
)

export const ResetWorkflowExecutionRequestSchema = t.Object({
  namespace: t.Optional(t.String()),
  workflowExecution: t.Optional(WorkflowExecutionSchema),
  reason: t.Optional(t.String()),
  workflowTaskFinishEventId: t.Optional(
    t.String({
      description:
        'The id of a `WORKFLOW_TASK_COMPLETED`,`WORKFLOW_TASK_TIMED_OUT`, `WORKFLOW_TASK_FAILED`, or\n `WORKFLOW_TASK_STARTED` event to reset to.',
    }),
  ),
  requestId: t.Optional(t.String({ description: 'Used to de-dupe reset requests' })),
  resetReapplyType: t.Optional(
    t.UnionEnum(
      [
        'RESET_REAPPLY_TYPE_UNSPECIFIED',
        'RESET_REAPPLY_TYPE_SIGNAL',
        'RESET_REAPPLY_TYPE_NONE',
        'RESET_REAPPLY_TYPE_ALL_ELIGIBLE',
      ],
      {
        description: 'Deprecated. Use `options`.\n Default: RESET_REAPPLY_TYPE_SIGNAL',
        default: undefined,
      },
    ),
  ),
  resetReapplyExcludeTypes: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'RESET_REAPPLY_EXCLUDE_TYPE_UNSPECIFIED',
          'RESET_REAPPLY_EXCLUDE_TYPE_SIGNAL',
          'RESET_REAPPLY_EXCLUDE_TYPE_UPDATE',
          'RESET_REAPPLY_EXCLUDE_TYPE_NEXUS',
          'RESET_REAPPLY_EXCLUDE_TYPE_CANCEL_REQUEST',
        ],
        { default: undefined },
      ),
      { description: 'Event types not to be reapplied' },
    ),
  ),
  postResetOperations: t.Optional(
    t.Array(PostResetOperationSchema, {
      description:
        'Operations to perform after the workflow has been reset. These operations will be applied\n to the *new* run of the workflow execution in the order they are provided.\n All operations are applied to the workflow before the first new workflow task is generated',
    }),
  ),
  identity: t.Optional(t.String({ description: 'The identity of the worker/client' })),
})

export const ResetWorkflowExecutionResponseSchema = t.Object({ runId: t.Optional(t.String()) })

export const RespondActivityTaskCanceledByIdRequestSchema = t.Object({
  namespace: t.Optional(
    t.String({ description: 'Namespace of the workflow which scheduled this activity' }),
  ),
  workflowId: t.Optional(
    t.String({
      description:
        'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
    }),
  ),
  runId: t.Optional(
    t.String({
      description:
        'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
    }),
  ),
  activityId: t.Optional(t.String({ description: 'Id of the activity to confirm is cancelled' })),
  details: t.Optional(PayloadsSchema),
  identity: t.Optional(t.String({ description: 'The identity of the worker/client' })),
  deploymentOptions: t.Optional(WorkerDeploymentOptionsSchema),
  resourceId: t.Optional(
    t.String({
      description:
        'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
    }),
  ),
})

export const RespondActivityTaskCanceledByIdResponseSchema = t.Object({})

export const RespondActivityTaskCanceledRequestSchema = t.Object({
  taskToken: t.Optional(
    t.String({ description: 'The task token as received in `PollActivityTaskQueueResponse`' }),
  ),
  details: t.Optional(PayloadsSchema),
  identity: t.Optional(t.String({ description: 'The identity of the worker/client' })),
  namespace: t.Optional(t.String()),
  resourceId: t.Optional(
    t.String({
      description:
        'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
    }),
  ),
  workerVersion: t.Optional(WorkerVersionStampSchema),
  deployment: t.Optional(DeploymentSchema),
  deploymentOptions: t.Optional(WorkerDeploymentOptionsSchema),
})

export const RespondActivityTaskCanceledResponseSchema = t.Object({})

export const RespondActivityTaskCompletedByIdRequestSchema = t.Object({
  namespace: t.Optional(
    t.String({ description: 'Namespace of the workflow which scheduled this activity' }),
  ),
  workflowId: t.Optional(
    t.String({
      description:
        'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
    }),
  ),
  runId: t.Optional(
    t.String({
      description:
        'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
    }),
  ),
  activityId: t.Optional(t.String({ description: 'Id of the activity to complete' })),
  result: t.Optional(PayloadsSchema),
  identity: t.Optional(t.String({ description: 'The identity of the worker/client' })),
  resourceId: t.Optional(
    t.String({
      description:
        'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
    }),
  ),
})

export const RespondActivityTaskCompletedByIdResponseSchema = t.Object({})

export const RespondActivityTaskCompletedRequestSchema = t.Object({
  taskToken: t.Optional(
    t.String({ description: 'The task token as received in `PollActivityTaskQueueResponse`' }),
  ),
  result: t.Optional(PayloadsSchema),
  identity: t.Optional(t.String({ description: 'The identity of the worker/client' })),
  namespace: t.Optional(t.String()),
  resourceId: t.Optional(
    t.String({
      description:
        'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
    }),
  ),
  workerVersion: t.Optional(WorkerVersionStampSchema),
  deployment: t.Optional(DeploymentSchema),
  deploymentOptions: t.Optional(WorkerDeploymentOptionsSchema),
})

export const RespondActivityTaskCompletedResponseSchema = t.Object({})

export const RespondActivityTaskFailedByIdRequestSchema = t.Object({
  namespace: t.Optional(
    t.String({ description: 'Namespace of the workflow which scheduled this activity' }),
  ),
  workflowId: t.Optional(
    t.String({
      description:
        'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
    }),
  ),
  runId: t.Optional(
    t.String({
      description:
        'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
    }),
  ),
  activityId: t.Optional(t.String({ description: 'Id of the activity to fail' })),
  failure: t.Optional(FailureSchema),
  identity: t.Optional(t.String({ description: 'The identity of the worker/client' })),
  lastHeartbeatDetails: t.Optional(PayloadsSchema),
  resourceId: t.Optional(
    t.String({
      description:
        'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
    }),
  ),
})

export const RespondActivityTaskFailedByIdResponseSchema = t.Object({
  failures: t.Optional(
    t.Array(FailureSchema, {
      description:
        'Server validation failures could include\n last_heartbeat_details payload is too large, request failure is too large',
    }),
  ),
})

export const RespondActivityTaskFailedRequestSchema = t.Object({
  taskToken: t.Optional(
    t.String({ description: 'The task token as received in `PollActivityTaskQueueResponse`' }),
  ),
  failure: t.Optional(FailureSchema),
  identity: t.Optional(t.String({ description: 'The identity of the worker/client' })),
  namespace: t.Optional(t.String()),
  resourceId: t.Optional(
    t.String({
      description:
        'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
    }),
  ),
  lastHeartbeatDetails: t.Optional(PayloadsSchema),
  workerVersion: t.Optional(WorkerVersionStampSchema),
  deployment: t.Optional(DeploymentSchema),
  deploymentOptions: t.Optional(WorkerDeploymentOptionsSchema),
})

export const RespondActivityTaskFailedResponseSchema = t.Object({
  failures: t.Optional(
    t.Array(FailureSchema, {
      description:
        'Server validation failures could include\n last_heartbeat_details payload is too large, request failure is too large',
    }),
  ),
})

export const UpdateDeploymentMetadataSchema = t.Object(
  {
    upsertEntries: t.Optional(t.Record(t.String(), PayloadSchema)),
    removeEntries: t.Optional(
      t.Array(t.String(), { description: 'List of keys to remove from the metadata.' }),
    ),
  },
  {
    description:
      'Used as part of Deployment write APIs to update metadata attached to a deployment.\n Deprecated.',
  },
)

export const SetCurrentDeploymentRequestSchema = t.Object(
  {
    namespace: t.Optional(t.String()),
    deployment: t.Optional(DeploymentSchema),
    identity: t.Optional(
      t.String({ description: 'Optional. The identity of the client who initiated this request.' }),
    ),
    updateMetadata: t.Optional(UpdateDeploymentMetadataSchema),
  },
  { description: '[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later' },
)

export const SetCurrentDeploymentResponseSchema = t.Object(
  {
    currentDeploymentInfo: t.Optional(DeploymentInfoSchema),
    previousDeploymentInfo: t.Optional(DeploymentInfoSchema),
  },
  { description: '[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later' },
)

export const SetWorkerDeploymentCurrentVersionRequestSchema = t.Object(
  {
    namespace: t.Optional(t.String()),
    deploymentName: t.Optional(t.String()),
    version: t.Optional(t.String({ description: 'Deprecated. Use `build_id`.' })),
    buildId: t.Optional(
      t.String({
        description:
          'The build id of the Version that you want to set as Current.\n Pass an empty value to set the Current Version to nil.\n A nil Current Version represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)',
      }),
    ),
    conflictToken: t.Optional(
      t.String({
        description:
          "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
      }),
    ),
    identity: t.Optional(
      t.String({ description: 'Optional. The identity of the client who initiated this request.' }),
    ),
    ignoreMissingTaskQueues: t.Optional(
      t.Boolean({
        description:
          'Optional. By default this request would be rejected if not all the expected Task Queues are\n being polled by the new Version, to protect against accidental removal of Task Queues, or\n worker health issues. Pass `true` here to bypass this protection.\n The set of expected Task Queues is the set of all the Task Queues that were ever poller by\n the existing Current Version of the Deployment, with the following exclusions:\n   - Task Queues that are not used anymore (inferred by having empty backlog and a task\n     add_rate of 0.)\n   - Task Queues that are moved to another Worker Deployment (inferred by the Task Queue\n     having a different Current Version than the Current Version of this deployment.)\n WARNING: Do not set this flag unless you are sure that the missing task queue pollers are not\n needed. If the request is unexpectedly rejected due to missing pollers, then that means the\n pollers have not reached to the server yet. Only set this if you expect those pollers to\n never arrive.',
      }),
    ),
    allowNoPollers: t.Optional(
      t.Boolean({
        description:
          'Optional. By default this request will be rejected if no pollers have been seen for the proposed\n Current Version, in order to protect users from routing tasks to pollers that do not exist, leading\n to possible timeouts. Pass `true` here to bypass this protection.',
      }),
    ),
  },
  { description: 'Set/unset the Current Version of a Worker Deployment.' },
)

export const SetWorkerDeploymentCurrentVersionResponseSchema = t.Object({
  conflictToken: t.Optional(
    t.String({
      description:
        'This value is returned so that it can be optionally passed to APIs\n that write to the Worker Deployment state to ensure that the state\n did not change between this API call and a future write.',
    }),
  ),
  previousVersion: t.Optional(
    t.String({ description: 'Deprecated. Use `previous_deployment_version`.' }),
  ),
  previousDeploymentVersion: t.Optional(WorkerDeploymentVersionSchema),
})

export const SetWorkerDeploymentManagerRequestSchema = t.Object(
  {
    namespace: t.Optional(t.String()),
    deploymentName: t.Optional(t.String()),
    managerIdentity: t.Optional(
      t.String({
        description: 'Arbitrary value for `manager_identity`.\n Empty will unset the field.',
      }),
    ),
    self: t.Optional(t.Boolean({ description: 'True will set `manager_identity` to `identity`.' })),
    conflictToken: t.Optional(
      t.String({
        description:
          "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
      }),
    ),
    identity: t.Optional(
      t.String({ description: 'Required. The identity of the client who initiated this request.' }),
    ),
  },
  { description: 'Update the ManagerIdentity of a Worker Deployment.' },
)

export const SetWorkerDeploymentManagerResponseSchema = t.Object({
  conflictToken: t.Optional(
    t.String({
      description:
        'This value is returned so that it can be optionally passed to APIs\n that write to the Worker Deployment state to ensure that the state\n did not change between this API call and a future write.',
    }),
  ),
  previousManagerIdentity: t.Optional(
    t.String({
      description:
        'What the `manager_identity` field was before this change.\n Deprecated in favor of idempotency of the API. Use `DescribeWorkerDeployment` to get the\n manager identity before calling this API. By passing the `conflict_token` got from the\n `DescribeWorkerDeployment` call to this API you can ensure there is no interfering changes\n between the two calls.',
    }),
  ),
})

export const SetWorkerDeploymentRampingVersionRequestSchema = t.Object(
  {
    namespace: t.Optional(t.String()),
    deploymentName: t.Optional(t.String()),
    version: t.Optional(t.String({ description: 'Deprecated. Use `build_id`.' })),
    buildId: t.Optional(
      t.String({
        description:
          'The build id of the Version that you want to ramp traffic to.\n Pass an empty value to set the Ramping Version to nil.\n A nil Ramping Version represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)',
      }),
    ),
    percentage: t.Optional(
      t.Number({ format: 'float', description: 'Ramp percentage to set. Valid range: [0,100].' }),
    ),
    conflictToken: t.Optional(
      t.String({
        description:
          "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
      }),
    ),
    identity: t.Optional(
      t.String({ description: 'Optional. The identity of the client who initiated this request.' }),
    ),
    ignoreMissingTaskQueues: t.Optional(
      t.Boolean({
        description:
          "Optional. By default this request would be rejected if not all the expected Task Queues are\n being polled by the new Version, to protect against accidental removal of Task Queues, or\n worker health issues. Pass `true` here to bypass this protection.\n The set of expected Task Queues equals to all the Task Queues ever polled from the existing\n Current Version of the Deployment, with the following exclusions:\n   - Task Queues that are not used anymore (inferred by having empty backlog and a task\n     add_rate of 0.)\n   - Task Queues that are moved to another Worker Deployment (inferred by the Task Queue\n     having a different Current Version than the Current Version of this deployment.)\n WARNING: Do not set this flag unless you are sure that the missing task queue poller are not\n needed. If the request is unexpectedly rejected due to missing pollers, then that means the\n pollers have not reached to the server yet. Only set this if you expect those pollers to\n never arrive.\n Note: this check only happens when the ramping version is about to change, not every time\n that the percentage changes. Also note that the check is against the deployment's Current\n Version, not the previous Ramping Version.",
      }),
    ),
    allowNoPollers: t.Optional(
      t.Boolean({
        description:
          'Optional. By default this request will be rejected if no pollers have been seen for the proposed\n Current Version, in order to protect users from routing tasks to pollers that do not exist, leading\n to possible timeouts. Pass `true` here to bypass this protection.',
      }),
    ),
  },
  { description: 'Set/unset the Ramping Version of a Worker Deployment and its ramp percentage.' },
)

export const SetWorkerDeploymentRampingVersionResponseSchema = t.Object({
  conflictToken: t.Optional(
    t.String({
      description:
        'This value is returned so that it can be optionally passed to APIs\n that write to the Worker Deployment state to ensure that the state\n did not change between this API call and a future write.',
    }),
  ),
  previousVersion: t.Optional(
    t.String({ description: 'Deprecated. Use `previous_deployment_version`.' }),
  ),
  previousDeploymentVersion: t.Optional(WorkerDeploymentVersionSchema),
  previousPercentage: t.Optional(
    t.Number({
      format: 'float',
      description:
        'The ramping version percentage before executing this operation.\n Deprecated in favor of idempotency of the API. Use `DescribeWorkerDeployment` to get the\n Ramping version info before calling this API. By passing the `conflict_token` got from the\n `DescribeWorkerDeployment` call to this API you can ensure there is no interfering changes\n between the two calls.',
    }),
  ),
})

export const SignalWithStartWorkflowExecutionRequestSchema = t.Object({
  namespace: t.Optional(t.String()),
  workflowId: t.Optional(t.String()),
  workflowType: t.Optional(WorkflowTypeSchema),
  taskQueue: t.Optional(TaskQueueSchema),
  input: t.Optional(PayloadsSchema),
  workflowExecutionTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description: 'Total workflow execution timeout including retries and continue as new',
    }),
  ),
  workflowRunTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description: 'Timeout of a single workflow run',
    }),
  ),
  workflowTaskTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description: 'Timeout of a single workflow task',
    }),
  ),
  identity: t.Optional(t.String({ description: 'The identity of the worker/client' })),
  requestId: t.Optional(t.String({ description: 'Used to de-dupe signal w/ start requests' })),
  workflowIdReusePolicy: t.Optional(
    t.UnionEnum(
      [
        'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED',
        'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE',
        'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
        'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE',
        'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING',
      ],
      {
        description:
          'Defines whether to allow re-using the workflow id from a previously *closed* workflow.\n The default policy is WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *running* workflow.',
        default: undefined,
      },
    ),
  ),
  workflowIdConflictPolicy: t.Optional(
    t.UnionEnum(
      [
        'WORKFLOW_ID_CONFLICT_POLICY_UNSPECIFIED',
        'WORKFLOW_ID_CONFLICT_POLICY_FAIL',
        'WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING',
        'WORKFLOW_ID_CONFLICT_POLICY_TERMINATE_EXISTING',
      ],
      {
        description:
          'Defines how to resolve a workflow id conflict with a *running* workflow.\n The default policy is WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING.\n Note that WORKFLOW_ID_CONFLICT_POLICY_FAIL is an invalid option.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *closed* workflow.',
        default: undefined,
      },
    ),
  ),
  signalName: t.Optional(
    t.String({
      description: 'The workflow author-defined name of the signal to send to the workflow',
    }),
  ),
  signalInput: t.Optional(PayloadsSchema),
  control: t.Optional(t.String({ description: 'Deprecated.' })),
  retryPolicy: t.Optional(RetryPolicySchema),
  cronSchedule: t.Optional(
    t.String({
      description: 'See https://docs.temporal.io/docs/content/what-is-a-temporal-cron-job/',
    }),
  ),
  memo: t.Optional(MemoSchema),
  searchAttributes: t.Optional(SearchAttributesSchema),
  header: t.Optional(HeaderSchema),
  workflowStartDelay: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description:
        'Time to wait before dispatching the first workflow task. Cannot be used with `cron_schedule`.\n Note that the signal will be delivered with the first workflow task. If the workflow gets\n another SignalWithStartWorkflow before the delay a workflow task will be dispatched immediately\n and the rest of the delay period will be ignored, even if that request also had a delay.\n Signal via SignalWorkflowExecution will not unblock the workflow.',
    }),
  ),
  userMetadata: t.Optional(UserMetadataSchema),
  links: t.Optional(
    t.Array(LinkSchema, {
      description:
        'Links to be associated with the WorkflowExecutionStarted and WorkflowExecutionSignaled events.',
    }),
  ),
  versioningOverride: t.Optional(VersioningOverrideSchema),
  priority: t.Optional(PrioritySchema),
  timeSkippingConfig: t.Optional(TimeSkippingConfigSchema),
})

export const SignalWithStartWorkflowExecutionResponseSchema = t.Object({
  runId: t.Optional(
    t.String({
      description:
        'The run id of the workflow that was started - or just signaled, if it was already running.',
    }),
  ),
  started: t.Optional(t.Boolean({ description: 'If true, a new workflow was started.' })),
  signalLink: t.Optional(LinkSchema),
})

export const SignalWorkflowExecutionRequestSchema = t.Object(
  {
    namespace: t.Optional(t.String()),
    workflowExecution: t.Optional(WorkflowExecutionSchema),
    signalName: t.Optional(
      t.String({
        description: 'The workflow author-defined name of the signal to send to the workflow',
      }),
    ),
    input: t.Optional(PayloadsSchema),
    identity: t.Optional(t.String({ description: 'The identity of the worker/client' })),
    requestId: t.Optional(t.String({ description: 'Used to de-dupe sent signals' })),
    control: t.Optional(t.String({ description: 'Deprecated.' })),
    header: t.Optional(HeaderSchema),
    links: t.Optional(
      t.Array(LinkSchema, {
        description: 'Links to be associated with the WorkflowExecutionSignaled event.',
      }),
    ),
  },
  {
    description:
      'Keep the parameters in sync with:\n   - temporal.api.batch.v1.BatchOperationSignal.\n   - temporal.api.workflow.v1.PostResetOperation.SignalWorkflow.',
  },
)

export const SignalWorkflowExecutionResponseSchema = t.Object({ link: t.Optional(LinkSchema) })

export const StartActivityExecutionRequestSchema = t.Object({
  namespace: t.Optional(t.String()),
  identity: t.Optional(
    t.String({ description: 'The identity of the client who initiated this request' }),
  ),
  requestId: t.Optional(
    t.String({ description: 'A unique identifier for this start request. Typically UUIDv4.' }),
  ),
  activityId: t.Optional(
    t.String({
      description:
        "Identifier for this activity. Required. This identifier should be meaningful in the user's\n own system. It must be unique among activities in the same namespace, subject to the rules\n imposed by id_reuse_policy and id_conflict_policy.",
    }),
  ),
  activityType: t.Optional(ActivityTypeSchema),
  taskQueue: t.Optional(TaskQueueSchema),
  scheduleToCloseTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description:
        'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted. Either this or `start_to_close_timeout` must be specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  scheduleToStartTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description:
        'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout` if not specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  startToCloseTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description:
        'Maximum time an activity is allowed to execute after being picked up by a worker. This\n timeout is always retryable. Either this or `schedule_to_close_timeout` must be\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  heartbeatTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description: 'Maximum permitted time between successful worker heartbeats.',
    }),
  ),
  retryPolicy: t.Optional(RetryPolicySchema),
  input: t.Optional(PayloadsSchema),
  idReusePolicy: t.Optional(
    t.UnionEnum(
      [
        'ACTIVITY_ID_REUSE_POLICY_UNSPECIFIED',
        'ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE',
        'ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
        'ACTIVITY_ID_REUSE_POLICY_REJECT_DUPLICATE',
      ],
      {
        description:
          'Defines whether to allow re-using the activity id from a previously *closed* activity.\n The default policy is ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE.',
        default: undefined,
      },
    ),
  ),
  idConflictPolicy: t.Optional(
    t.UnionEnum(
      [
        'ACTIVITY_ID_CONFLICT_POLICY_UNSPECIFIED',
        'ACTIVITY_ID_CONFLICT_POLICY_FAIL',
        'ACTIVITY_ID_CONFLICT_POLICY_USE_EXISTING',
      ],
      {
        description:
          'Defines how to resolve an activity id conflict with a *running* activity.\n The default policy is ACTIVITY_ID_CONFLICT_POLICY_FAIL.',
        default: undefined,
      },
    ),
  ),
  searchAttributes: t.Optional(SearchAttributesSchema),
  header: t.Optional(HeaderSchema),
  userMetadata: t.Optional(UserMetadataSchema),
  priority: t.Optional(PrioritySchema),
  completionCallbacks: t.Optional(
    t.Array(CallbackSchema, {
      description:
        "Callbacks to be called by the server when this activity reaches a terminal state.\n Callback addresses must be whitelisted in the server's dynamic configuration.",
    }),
  ),
  links: t.Optional(
    t.Array(LinkSchema, {
      description:
        'Links to be associated with the activity. Callbacks may also have associated links;\n links already included with a callback should not be duplicated here.',
    }),
  ),
  onConflictOptions: t.Optional(OnConflictOptionsSchema),
  startDelay: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description:
        'Time to wait before dispatching the first activity task. This delay is not applied to retry attempts.',
    }),
  ),
})

export const StartActivityExecutionResponseSchema = t.Object({
  runId: t.Optional(
    t.String({
      description:
        'The run ID of the activity that was started - or used (via ACTIVITY_ID_CONFLICT_POLICY_USE_EXISTING).',
    }),
  ),
  started: t.Optional(t.Boolean({ description: 'If true, a new activity was started.' })),
  link: t.Optional(LinkSchema),
})

export const StartBatchOperationRequestSchema = t.Object({
  namespace: t.Optional(t.String({ description: 'Namespace that contains the batch operation' })),
  visibilityQuery: t.Optional(
    t.String({
      description:
        'Visibility query defines the the group of workflow to apply the batch operation\n This field and `executions` are mutually exclusive',
    }),
  ),
  jobId: t.Optional(t.String({ description: 'Job ID defines the unique ID for the batch job' })),
  reason: t.Optional(t.String({ description: 'Reason to perform the batch operation' })),
  executions: t.Optional(
    t.Array(WorkflowExecutionSchema, {
      description:
        'Executions to apply the batch operation\n This field and `visibility_query` are mutually exclusive',
    }),
  ),
  maxOperationsPerSecond: t.Optional(
    t.Number({
      format: 'float',
      description:
        "Limit for the number of operations processed per second within this batch.\n Its purpose is to reduce the stress on the system caused by batch operations, which helps to prevent system\n overload and minimize potential delays in executing ongoing tasks for user workers.\n Note that when no explicit limit is provided, the server will operate according to its limit defined by the\n dynamic configuration key `worker.batcherRPS`. This also applies if the value in this field exceeds the\n server's configured limit.",
    }),
  ),
  terminationOperation: t.Optional(BatchOperationTerminationSchema),
  signalOperation: t.Optional(BatchOperationSignalSchema),
  cancellationOperation: t.Optional(BatchOperationCancellationSchema),
  deletionOperation: t.Optional(BatchOperationDeletionSchema),
  resetOperation: t.Optional(BatchOperationResetSchema),
  updateWorkflowOptionsOperation: t.Optional(BatchOperationUpdateWorkflowExecutionOptionsSchema),
  unpauseActivitiesOperation: t.Optional(BatchOperationUnpauseActivitiesSchema),
  resetActivitiesOperation: t.Optional(BatchOperationResetActivitiesSchema),
  updateActivityOptionsOperation: t.Optional(BatchOperationUpdateActivityOptionsSchema),
})

export const StartBatchOperationResponseSchema = t.Object({})

export const StartNexusOperationExecutionRequestSchema = t.Object({
  namespace: t.Optional(t.String()),
  identity: t.Optional(
    t.String({ description: 'The identity of the client who initiated this request.' }),
  ),
  requestId: t.Optional(
    t.String({
      description:
        'A unique identifier for this caller-side start request. Typically UUIDv4.\n StartOperation requests sent to the handler will use a server-generated request ID.',
    }),
  ),
  operationId: t.Optional(
    t.String({
      description:
        'Identifier for this operation. This is a caller-side ID, distinct from any internal\n operation identifiers generated by the handler. Must be unique among operations in the\n same namespace, subject to the rules imposed by id_reuse_policy and id_conflict_policy.',
    }),
  ),
  endpoint: t.Optional(
    t.String({
      description: "Endpoint name, resolved to a URL via the cluster's endpoint registry.",
    }),
  ),
  service: t.Optional(t.String({ description: 'Service name.' })),
  operation: t.Optional(t.String({ description: 'Operation name.' })),
  scheduleToCloseTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description:
        'Schedule-to-close timeout for this operation.\n Indicates how long the caller is willing to wait for operation completion.\n Calls are retried internally by the server.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  scheduleToStartTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description:
        'Schedule-to-start timeout for this operation.\n Indicates how long the caller is willing to wait for the operation to be started (or completed if synchronous)\n by the handler.\n If not set or zero, no schedule-to-start timeout is enforced.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  startToCloseTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description:
        'Start-to-close timeout for this operation.\n Indicates how long the caller is willing to wait for an asynchronous operation to complete after it has been\n started. Synchronous operations ignore this timeout.\n If not set or zero, no start-to-close timeout is enforced.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  input: t.Optional(PayloadSchema),
  idReusePolicy: t.Optional(
    t.UnionEnum(
      [
        'NEXUS_OPERATION_ID_REUSE_POLICY_UNSPECIFIED',
        'NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE',
        'NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
        'NEXUS_OPERATION_ID_REUSE_POLICY_REJECT_DUPLICATE',
      ],
      {
        description:
          'Defines whether to allow re-using the operation id from a previously *closed* operation.\n The default policy is NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE.',
        default: undefined,
      },
    ),
  ),
  idConflictPolicy: t.Optional(
    t.UnionEnum(
      [
        'NEXUS_OPERATION_ID_CONFLICT_POLICY_UNSPECIFIED',
        'NEXUS_OPERATION_ID_CONFLICT_POLICY_FAIL',
        'NEXUS_OPERATION_ID_CONFLICT_POLICY_USE_EXISTING',
      ],
      {
        description:
          'Defines how to resolve an operation id conflict with a *running* operation.\n The default policy is NEXUS_OPERATION_ID_CONFLICT_POLICY_FAIL.',
        default: undefined,
      },
    ),
  ),
  searchAttributes: t.Optional(SearchAttributesSchema),
  nexusHeader: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'Header to attach to the Nexus request.\n Users are responsible for encrypting sensitive data in this header as it is stored in workflow history and\n transmitted to external services as-is.\n This is useful for propagating tracing information.\n Note these headers are not the same as Temporal headers on internal activities and child workflows, these are\n transmitted to Nexus operations that may be external and are not traditional payloads.',
    }),
  ),
  userMetadata: t.Optional(UserMetadataSchema),
})

export const StartNexusOperationExecutionResponseSchema = t.Object({
  runId: t.Optional(
    t.String({
      description:
        'The run ID of the operation that was started - or used (via NEXUS_OPERATION_ID_CONFLICT_POLICY_USE_EXISTING).',
    }),
  ),
  started: t.Optional(t.Boolean({ description: 'If true, a new operation was started.' })),
})

export const StartWorkflowExecutionRequestSchema = t.Object({
  namespace: t.Optional(t.String()),
  workflowId: t.Optional(t.String()),
  workflowType: t.Optional(WorkflowTypeSchema),
  taskQueue: t.Optional(TaskQueueSchema),
  input: t.Optional(PayloadsSchema),
  workflowExecutionTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description: 'Total workflow execution timeout including retries and continue as new.',
    }),
  ),
  workflowRunTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description: 'Timeout of a single workflow run.',
    }),
  ),
  workflowTaskTimeout: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description: 'Timeout of a single workflow task.',
    }),
  ),
  identity: t.Optional(
    t.String({ description: 'The identity of the client who initiated this request' }),
  ),
  requestId: t.Optional(
    t.String({ description: 'A unique identifier for this start request. Typically UUIDv4.' }),
  ),
  workflowIdReusePolicy: t.Optional(
    t.UnionEnum(
      [
        'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED',
        'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE',
        'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
        'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE',
        'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING',
      ],
      {
        description:
          'Defines whether to allow re-using the workflow id from a previously *closed* workflow.\n The default policy is WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.\n\n See `workflow_id_conflict_policy` for handling a workflow id duplication with a *running* workflow.',
        default: undefined,
      },
    ),
  ),
  workflowIdConflictPolicy: t.Optional(
    t.UnionEnum(
      [
        'WORKFLOW_ID_CONFLICT_POLICY_UNSPECIFIED',
        'WORKFLOW_ID_CONFLICT_POLICY_FAIL',
        'WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING',
        'WORKFLOW_ID_CONFLICT_POLICY_TERMINATE_EXISTING',
      ],
      {
        description:
          'Defines how to resolve a workflow id conflict with a *running* workflow.\n The default policy is WORKFLOW_ID_CONFLICT_POLICY_FAIL.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *closed* workflow.',
        default: undefined,
      },
    ),
  ),
  retryPolicy: t.Optional(RetryPolicySchema),
  cronSchedule: t.Optional(
    t.String({
      description: 'See https://docs.temporal.io/docs/content/what-is-a-temporal-cron-job/',
    }),
  ),
  memo: t.Optional(MemoSchema),
  searchAttributes: t.Optional(SearchAttributesSchema),
  header: t.Optional(HeaderSchema),
  requestEagerExecution: t.Optional(
    t.Boolean({
      description:
        'Request to get the first workflow task inline in the response bypassing matching service and worker polling.\n If set to `true` the caller is expected to have a worker available and capable of processing the task.\n The returned task will be marked as started and is expected to be completed by the specified\n `workflow_task_timeout`.',
    }),
  ),
  continuedFailure: t.Optional(FailureSchema),
  lastCompletionResult: t.Optional(PayloadsSchema),
  workflowStartDelay: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description:
        'Time to wait before dispatching the first workflow task. Cannot be used with `cron_schedule`.\n If the workflow gets a signal before the delay, a workflow task will be dispatched and the rest\n of the delay will be ignored.',
    }),
  ),
  completionCallbacks: t.Optional(
    t.Array(CallbackSchema, {
      description:
        "Callbacks to be called by the server when this workflow reaches a terminal state.\n If the workflow continues-as-new, these callbacks will be carried over to the new execution.\n Callback addresses must be whitelisted in the server's dynamic configuration.",
    }),
  ),
  userMetadata: t.Optional(UserMetadataSchema),
  links: t.Optional(
    t.Array(LinkSchema, { description: 'Links to be associated with the workflow.' }),
  ),
  versioningOverride: t.Optional(VersioningOverrideSchema),
  onConflictOptions: t.Optional(OnConflictOptionsSchema),
  priority: t.Optional(PrioritySchema),
  eagerWorkerDeploymentOptions: t.Optional(WorkerDeploymentOptionsSchema),
  timeSkippingConfig: t.Optional(TimeSkippingConfigSchema),
})

export const StartWorkflowExecutionResponseSchema = t.Object({
  runId: t.Optional(
    t.String({
      description:
        'The run id of the workflow that was started - or used (via WorkflowIdConflictPolicy USE_EXISTING).',
    }),
  ),
  started: t.Optional(t.Boolean({ description: 'If true, a new workflow was started.' })),
  status: t.Optional(
    t.UnionEnum(
      [
        'WORKFLOW_EXECUTION_STATUS_UNSPECIFIED',
        'WORKFLOW_EXECUTION_STATUS_RUNNING',
        'WORKFLOW_EXECUTION_STATUS_COMPLETED',
        'WORKFLOW_EXECUTION_STATUS_FAILED',
        'WORKFLOW_EXECUTION_STATUS_CANCELED',
        'WORKFLOW_EXECUTION_STATUS_TERMINATED',
        'WORKFLOW_EXECUTION_STATUS_CONTINUED_AS_NEW',
        'WORKFLOW_EXECUTION_STATUS_TIMED_OUT',
        'WORKFLOW_EXECUTION_STATUS_PAUSED',
      ],
      {
        description:
          'Current execution status of the workflow. Typically remains WORKFLOW_EXECUTION_STATUS_RUNNING\n unless a de-dupe occurs or in specific scenarios handled within the ExecuteMultiOperation (refer to its docs).',
        default: undefined,
      },
    ),
  ),
  eagerWorkflowTask: t.Optional(PollWorkflowTaskQueueResponseSchema),
  link: t.Optional(LinkSchema),
})

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
      }),
    ),
    details: t.Optional(
      t.Array(GoogleProtobufAnySchema, {
        description:
          'A list of messages that carry the error details.  There is a common set of message types for APIs to use.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const StopBatchOperationRequestSchema = t.Object({
  namespace: t.Optional(t.String({ description: 'Namespace that contains the batch operation' })),
  jobId: t.Optional(t.String({ description: 'Batch job id' })),
  reason: t.Optional(t.String({ description: 'Reason to stop a batch operation' })),
  identity: t.Optional(t.String({ description: 'Identity of the operator' })),
})

export const StopBatchOperationResponseSchema = t.Object({})

export const TerminateActivityExecutionRequestSchema = t.Object({
  namespace: t.Optional(t.String()),
  activityId: t.Optional(t.String()),
  runId: t.Optional(
    t.String({ description: 'Activity run ID, targets the latest run if run_id is empty.' }),
  ),
  identity: t.Optional(t.String({ description: 'The identity of the worker/client.' })),
  requestId: t.Optional(t.String({ description: 'Used to de-dupe termination requests.' })),
  reason: t.Optional(
    t.String({
      description:
        "Reason for requesting the termination, recorded in in the activity's result failure outcome.",
    }),
  ),
})

export const TerminateActivityExecutionResponseSchema = t.Object({})

export const TerminateNexusOperationExecutionRequestSchema = t.Object({
  namespace: t.Optional(t.String()),
  operationId: t.Optional(t.String()),
  runId: t.Optional(
    t.String({ description: 'Operation run ID, targets the latest run if empty.' }),
  ),
  identity: t.Optional(
    t.String({ description: 'The identity of the client who initiated this request.' }),
  ),
  requestId: t.Optional(t.String({ description: 'Used to de-dupe termination requests.' })),
  reason: t.Optional(
    t.String({
      description:
        "Reason for requesting the termination, recorded in the operation's result failure outcome.",
    }),
  ),
})

export const TerminateNexusOperationExecutionResponseSchema = t.Object({})

export const TerminateWorkflowExecutionRequestSchema = t.Object({
  namespace: t.Optional(t.String()),
  workflowExecution: t.Optional(WorkflowExecutionSchema),
  reason: t.Optional(t.String()),
  details: t.Optional(PayloadsSchema),
  identity: t.Optional(t.String({ description: 'The identity of the worker/client' })),
  firstExecutionRunId: t.Optional(
    t.String({
      description:
        'If set, this call will error if the most recent (if no run id is set on\n `workflow_execution`), or specified (if it is) workflow execution is not part of the same\n execution chain as this id.',
    }),
  ),
  links: t.Optional(
    t.Array(LinkSchema, {
      description: 'Links to be associated with the WorkflowExecutionTerminated event.',
    }),
  ),
})

export const TerminateWorkflowExecutionResponseSchema = t.Object({})

export const TriggerWorkflowRuleRequestSchema = t.Object({
  namespace: t.Optional(t.String()),
  execution: t.Optional(WorkflowExecutionSchema),
  id: t.Optional(t.String()),
  spec: t.Optional(WorkflowRuleSpecSchema),
  identity: t.Optional(
    t.String({ description: 'The identity of the client who initiated this request' }),
  ),
})

export const TriggerWorkflowRuleResponseSchema = t.Object({
  applied: t.Optional(
    t.Boolean({
      description:
        'True is the rule was applied, based on the rule conditions (predicate/visibility_query).',
    }),
  ),
})

export const UnpauseActivityExecutionRequestSchema = t.Object({
  namespace: t.Optional(
    t.String({ description: 'Namespace of the workflow which scheduled this activity.' }),
  ),
  workflowId: t.Optional(
    t.String({
      description:
        'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
    }),
  ),
  activityId: t.Optional(t.String({ description: 'The ID of the activity to target.' })),
  runId: t.Optional(t.String({ description: 'Run ID of the workflow or standalone activity.' })),
  identity: t.Optional(
    t.String({ description: 'The identity of the client who initiated this request.' }),
  ),
  resetAttempts: t.Optional(
    t.Boolean({ description: 'Providing this flag will also reset the number of attempts.' }),
  ),
  resetHeartbeat: t.Optional(
    t.Boolean({ description: 'Providing this flag will also reset the heartbeat details.' }),
  ),
  reason: t.Optional(t.String({ description: 'Reason to unpause the activity.' })),
  jitter: t.Optional(
    t.String({
      pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
      description:
        'If set, the activity will start at a random time within the specified jitter duration.',
    }),
  ),
  resourceId: t.Optional(
    t.String({
      description:
        'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
    }),
  ),
})

export const UnpauseActivityExecutionResponseSchema = t.Object({})

export const UnpauseActivityRequestSchema = t.Object(
  {
    namespace: t.Optional(
      t.String({ description: 'Namespace of the workflow which scheduled this activity.' }),
    ),
    execution: t.Optional(WorkflowExecutionSchema),
    identity: t.Optional(
      t.String({ description: 'The identity of the client who initiated this request.' }),
    ),
    id: t.Optional(t.String({ description: 'Only the activity with this ID will be unpaused.' })),
    type: t.Optional(
      t.String({ description: 'Unpause all running activities with of this type.' }),
    ),
    unpauseAll: t.Optional(t.Boolean({ description: 'Unpause all running activities.' })),
    resetAttempts: t.Optional(
      t.Boolean({ description: 'Providing this flag will also reset the number of attempts.' }),
    ),
    resetHeartbeat: t.Optional(
      t.Boolean({ description: 'Providing this flag will also reset the heartbeat details.' }),
    ),
    jitter: t.Optional(
      t.String({
        pattern: '^-?(?:0|[1-9][0-9]{0,11})(?:\\.[0-9]{1,9})?s$',
        description:
          'If set, the activity will start at a random time within the specified jitter duration.',
      }),
    ),
  },
  { description: 'Deprecated. Use `UnpauseActivityExecutionRequest`.' },
)

export const UnpauseActivityResponseSchema = t.Object(
  {},
  { description: 'Deprecated. Use `UnpauseActivityExecutionResponse`.' },
)

export const UnpauseWorkflowExecutionRequestSchema = t.Object({
  namespace: t.Optional(t.String({ description: 'Namespace of the workflow to unpause.' })),
  workflowId: t.Optional(
    t.String({ description: 'ID of the workflow execution to be paused. Required.' }),
  ),
  runId: t.Optional(
    t.String({
      description:
        'Run ID of the workflow execution to be paused. Optional. If not provided, the current run of the workflow will be paused.',
    }),
  ),
  identity: t.Optional(
    t.String({ description: 'The identity of the client who initiated this request.' }),
  ),
  reason: t.Optional(t.String({ description: 'Reason to unpause the workflow execution.' })),
  requestId: t.Optional(
    t.String({
      description:
        'A unique identifier for this unpause request for idempotence. Typically UUIDv4.',
    }),
  ),
})

export const UnpauseWorkflowExecutionResponseSchema = t.Object(
  {},
  { description: 'Response to a successful UnpauseWorkflowExecution request.' },
)

export const UpdateActivityExecutionOptionsRequestSchema = t.Object({
  namespace: t.Optional(
    t.String({ description: 'Namespace of the workflow which scheduled this activity' }),
  ),
  workflowId: t.Optional(
    t.String({
      description:
        'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
    }),
  ),
  activityId: t.Optional(t.String({ description: 'The ID of the activity to target.' })),
  runId: t.Optional(t.String({ description: 'Run ID of the workflow or standalone activity.' })),
  identity: t.Optional(
    t.String({ description: 'The identity of the client who initiated this request' }),
  ),
  activityOptions: t.Optional(ActivityOptionsSchema),
  updateMask: t.Optional(
    t.String({ description: 'Controls which fields from `activity_options` will be applied' }),
  ),
  restoreOriginal: t.Optional(
    t.Boolean({
      description:
        'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first schedule event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
    }),
  ),
  resourceId: t.Optional(
    t.String({
      description:
        'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
    }),
  ),
})

export const UpdateActivityExecutionOptionsResponseSchema = t.Object({
  activityOptions: t.Optional(ActivityOptionsSchema),
})

export const UpdateActivityOptionsRequestSchema = t.Object(
  {
    namespace: t.Optional(
      t.String({ description: 'Namespace of the workflow which scheduled this activity' }),
    ),
    execution: t.Optional(WorkflowExecutionSchema),
    identity: t.Optional(
      t.String({ description: 'The identity of the client who initiated this request' }),
    ),
    activityOptions: t.Optional(ActivityOptionsSchema),
    updateMask: t.Optional(
      t.String({ description: 'Controls which fields from `activity_options` will be applied' }),
    ),
    id: t.Optional(t.String({ description: 'Only activity with this ID will be updated.' })),
    type: t.Optional(t.String({ description: 'Update all running activities of this type.' })),
    matchAll: t.Optional(t.Boolean({ description: 'Update all running activities.' })),
    restoreOriginal: t.Optional(
      t.Boolean({
        description:
          'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first schedule event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
      }),
    ),
  },
  {
    description:
      'NOTE: keep in sync with temporal.api.batch.v1.BatchOperationUpdateActivityOptions\n Deprecated. Use `UpdateActivityExecutionOptionsRequest`.',
  },
)

export const UpdateActivityOptionsResponseSchema = t.Object(
  { activityOptions: t.Optional(ActivityOptionsSchema) },
  { description: 'Deprecated. Use `UpdateActivityExecutionOptionsResponse`.' },
)

export const UpdateNamespaceInfoSchema = t.Object({
  description: t.Optional(t.String()),
  ownerEmail: t.Optional(t.String()),
  data: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'A key-value map for any customized purpose.\n If data already exists on the namespace,\n this will merge with the existing key values.',
    }),
  ),
  state: t.Optional(
    t.UnionEnum(
      [
        'NAMESPACE_STATE_UNSPECIFIED',
        'NAMESPACE_STATE_REGISTERED',
        'NAMESPACE_STATE_DEPRECATED',
        'NAMESPACE_STATE_DELETED',
      ],
      {
        description:
          'New namespace state, server will reject if transition is not allowed.\n Allowed transitions are:\n  Registered -> [ Deleted | Deprecated | Handover ]\n  Handover -> [ Registered ]\n Default is NAMESPACE_STATE_UNSPECIFIED which is do not change state.',
        default: undefined,
      },
    ),
  ),
})

export const UpdateNamespaceRequestSchema = t.Object({
  namespace: t.Optional(t.String()),
  updateInfo: t.Optional(UpdateNamespaceInfoSchema),
  config: t.Optional(NamespaceConfigSchema),
  replicationConfig: t.Optional(NamespaceReplicationConfigSchema),
  securityToken: t.Optional(t.String()),
  deleteBadBinary: t.Optional(t.String()),
  promoteNamespace: t.Optional(
    t.Boolean({
      description:
        'promote local namespace to global namespace. Ignored if namespace is already global namespace.',
    }),
  ),
})

export const UpdateNamespaceResponseSchema = t.Object({
  namespaceInfo: t.Optional(NamespaceInfoSchema),
  config: t.Optional(NamespaceConfigSchema),
  replicationConfig: t.Optional(NamespaceReplicationConfigSchema),
  failoverVersion: t.Optional(t.String()),
  isGlobalNamespace: t.Optional(t.Boolean()),
})

export const UpdateNexusEndpointRequestSchema = t.Object({
  id: t.Optional(t.String({ description: 'Server-generated unique endpoint ID.' })),
  version: t.Optional(
    t.String({ description: 'Data version for this endpoint. Must match current version.' }),
  ),
  spec: t.Optional(EndpointSpecSchema),
})

export const UpdateNexusEndpointResponseSchema = t.Object({ endpoint: t.Optional(EndpointSchema) })

export const UpdateRefSchema = t.Object(
  { workflowExecution: t.Optional(WorkflowExecutionSchema), updateId: t.Optional(t.String()) },
  { description: 'The data needed by a client to refer to a previously invoked Workflow Update.' },
)

export const UpdateScheduleRequestSchema = t.Object({
  namespace: t.Optional(t.String({ description: 'The namespace of the schedule to update.' })),
  scheduleId: t.Optional(t.String({ description: 'The id of the schedule to update.' })),
  schedule: t.Optional(ScheduleSchema),
  conflictToken: t.Optional(
    t.String({
      description:
        'This can be the value of conflict_token from a DescribeScheduleResponse,\n which will cause this request to fail if the schedule has been modified\n between the Describe and this Update.\n If missing, the schedule will be updated unconditionally.',
    }),
  ),
  identity: t.Optional(
    t.String({ description: 'The identity of the client who initiated this request.' }),
  ),
  requestId: t.Optional(
    t.String({
      description: 'A unique identifier for this update request for idempotence. Typically UUIDv4.',
    }),
  ),
  searchAttributes: t.Optional(SearchAttributesSchema),
  memo: t.Optional(MemoSchema),
})

export const UpdateScheduleResponseSchema = t.Object({})

export const UpdateTaskQueueConfigRequestRateLimitUpdateSchema = t.Object({
  rateLimit: t.Optional(RateLimitSchema),
  reason: t.Optional(t.String({ description: 'Reason for why the rate limit was set.' })),
})

export const UpdateTaskQueueConfigRequestSchema = t.Object({
  namespace: t.Optional(t.String()),
  identity: t.Optional(t.String()),
  taskQueue: t.Optional(t.String({ description: 'Selects the task queue to update.' })),
  taskQueueType: t.Optional(
    t.UnionEnum(
      [
        'TASK_QUEUE_TYPE_UNSPECIFIED',
        'TASK_QUEUE_TYPE_WORKFLOW',
        'TASK_QUEUE_TYPE_ACTIVITY',
        'TASK_QUEUE_TYPE_NEXUS',
      ],
      { default: undefined },
    ),
  ),
  updateQueueRateLimit: t.Optional(UpdateTaskQueueConfigRequestRateLimitUpdateSchema),
  updateFairnessKeyRateLimitDefault: t.Optional(UpdateTaskQueueConfigRequestRateLimitUpdateSchema),
  setFairnessWeightOverrides: t.Optional(
    t.Record(t.String(), t.Number({ format: 'float' }), {
      description:
        'If set, overrides the fairness weight for each specified fairness key.\n Fairness keys not listed in this map will keep their existing overrides (if any).',
    }),
  ),
  unsetFairnessWeightOverrides: t.Optional(
    t.Array(t.String(), {
      description:
        'If set, removes any existing fairness weight overrides for each specified fairness key.\n Fairness weights for corresponding keys fall back to the values set during task creation (if any),\n or to the default weight of 1.0.',
    }),
  ),
})

export const UpdateTaskQueueConfigResponseSchema = t.Object({
  config: t.Optional(TaskQueueConfigSchema),
})

export const UpdateWorkerConfigRequestSchema = t.Object({
  namespace: t.Optional(t.String({ description: 'Namespace this worker belongs to.' })),
  identity: t.Optional(
    t.String({ description: 'The identity of the client who initiated this request.' }),
  ),
  reason: t.Optional(
    t.String({ description: 'Reason for sending worker command, can be used for audit purpose.' }),
  ),
  workerConfig: t.Optional(WorkerConfigSchema),
  updateMask: t.Optional(
    t.String({ description: 'Controls which fields from `worker_config` will be applied' }),
  ),
  selector: t.Optional(WorkerSelectorSchema),
  resourceId: t.Optional(
    t.String({ description: 'Resource ID for routing. Contains the worker grouping key.' }),
  ),
})

export const UpdateWorkerConfigResponseSchema = t.Object({
  workerConfig: t.Optional(WorkerConfigSchema),
})

export const UpdateWorkerDeploymentVersionComputeConfigRequestSchema = t.Object(
  {
    namespace: t.Optional(t.String()),
    deploymentVersion: t.Optional(WorkerDeploymentVersionSchema),
    computeConfigScalingGroups: t.Optional(
      t.Record(t.String(), ComputeConfigScalingGroupUpdateSchema, {
        description:
          'Optional. Contains the compute config scaling groups to add or update for the Worker\n Deployment.',
      }),
    ),
    removeComputeConfigScalingGroups: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. Contains the compute config scaling groups to remove from the Worker Deployment.',
      }),
    ),
    identity: t.Optional(
      t.String({ description: 'Optional. The identity of the client who initiated this request.' }),
    ),
    requestId: t.Optional(
      t.String({
        description:
          'A unique identifier for this create request for idempotence. Typically UUIDv4.\n If a second request with the same ID is recieved, it is considered a successful no-op.\n Retrying with a different request ID for the same deployment name + build ID is an error.',
      }),
    ),
  },
  { description: 'Used to update the compute config of a Worker Deployment Version.' },
)

export const UpdateWorkerDeploymentVersionComputeConfigResponseSchema = t.Object({})

export const UpdateWorkerDeploymentVersionMetadataRequestSchema = t.Object(
  {
    namespace: t.Optional(t.String()),
    version: t.Optional(t.String({ description: 'Deprecated. Use `deployment_version`.' })),
    deploymentVersion: t.Optional(WorkerDeploymentVersionSchema),
    upsertEntries: t.Optional(t.Record(t.String(), PayloadSchema)),
    removeEntries: t.Optional(
      t.Array(t.String(), { description: 'List of keys to remove from the metadata.' }),
    ),
    identity: t.Optional(
      t.String({ description: 'Optional. The identity of the client who initiated this request.' }),
    ),
  },
  { description: 'Used to update the user-defined metadata of a Worker Deployment Version.' },
)

export const UpdateWorkerDeploymentVersionMetadataResponseSchema = t.Object({
  metadata: t.Optional(VersionMetadataSchema),
})

export const UpdateWorkflowExecutionOptionsRequestSchema = t.Object(
  {
    namespace: t.Optional(t.String({ description: 'The namespace name of the target Workflow.' })),
    workflowExecution: t.Optional(WorkflowExecutionSchema),
    workflowExecutionOptions: t.Optional(WorkflowExecutionOptionsSchema),
    updateMask: t.Optional(
      t.String({
        description:
          'Controls which fields from `workflow_execution_options` will be applied.\n To unset a field, set it to null and use the update mask to indicate that it should be mutated.',
      }),
    ),
    identity: t.Optional(
      t.String({ description: 'Optional. The identity of the client who initiated this request.' }),
    ),
  },
  {
    description:
      'Keep the parameters in sync with:\n   - temporal.api.batch.v1.BatchOperationUpdateWorkflowExecutionOptions.\n   - temporal.api.workflow.v1.PostResetOperation.UpdateWorkflowOptions.',
  },
)

export const UpdateWorkflowExecutionOptionsResponseSchema = t.Object({
  workflowExecutionOptions: t.Optional(WorkflowExecutionOptionsSchema),
})

export const WaitPolicySchema = t.Object(
  {
    lifecycleStage: t.Optional(
      t.UnionEnum(
        [
          'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_UNSPECIFIED',
          'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ADMITTED',
          'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ACCEPTED',
          'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_COMPLETED',
        ],
        {
          description:
            'Indicates the Update lifecycle stage that the Update must reach before\n API call is returned.\n NOTE: This field works together with API call timeout which is limited by\n server timeout (maximum wait time). If server timeout is expired before\n user specified timeout, API call returns even if specified stage is not reached.',
          default: undefined,
        },
      ),
    ),
  },
  { description: "Specifies client's intent to wait for Update results." },
)

export const UpdateWorkflowExecutionRequestSchema = t.Object(
  {
    namespace: t.Optional(t.String({ description: 'The namespace name of the target Workflow.' })),
    workflowExecution: t.Optional(WorkflowExecutionSchema),
    firstExecutionRunId: t.Optional(
      t.String({
        description:
          'If set, this call will error if the most recent (if no Run Id is set on\n `workflow_execution`), or specified (if it is) Workflow Execution is not\n part of the same execution chain as this Id.',
      }),
    ),
    waitPolicy: t.Optional(WaitPolicySchema),
    request: t.Optional(RequestSchema),
  },
  {
    description:
      "(-- api-linter: core::0134=disabled\n     aip.dev/not-precedent: Update RPCs don't follow Google API format. --)",
  },
)

export const UpdateWorkflowExecutionResponseSchema = t.Object({
  updateRef: t.Optional(UpdateRefSchema),
  outcome: t.Optional(OutcomeSchema),
  stage: t.Optional(
    t.UnionEnum(
      [
        'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_UNSPECIFIED',
        'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ADMITTED',
        'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ACCEPTED',
        'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_COMPLETED',
      ],
      {
        description:
          "The most advanced lifecycle stage that the Update is known to have\n reached, where lifecycle stages are ordered\n UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_UNSPECIFIED <\n UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ADMITTED <\n UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ACCEPTED <\n UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_COMPLETED.\n UNSPECIFIED will be returned if and only if the server's maximum wait\n time was reached before the Update reached the stage specified in the\n request WaitPolicy, and before the context deadline expired; clients may\n may then retry the call as needed.",
        default: undefined,
      },
    ),
  ),
})

export const ValidateWorkerDeploymentVersionComputeConfigRequestSchema = t.Object(
  {
    namespace: t.Optional(t.String()),
    deploymentVersion: t.Optional(WorkerDeploymentVersionSchema),
    computeConfigScalingGroups: t.Optional(
      t.Record(t.String(), ComputeConfigScalingGroupUpdateSchema, {
        description:
          'Optional. Contains the compute config scaling groups to add or update for the Worker\n Deployment.',
      }),
    ),
    removeComputeConfigScalingGroups: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. Contains the compute config scaling groups to remove from the Worker Deployment.',
      }),
    ),
    identity: t.Optional(
      t.String({ description: 'Optional. The identity of the client who initiated this request.' }),
    ),
  },
  {
    description:
      'Used to validate the compute config without attaching it to a Worker Deployment Version.',
  },
)

export const ValidateWorkerDeploymentVersionComputeConfigResponseSchema = t.Object({})
