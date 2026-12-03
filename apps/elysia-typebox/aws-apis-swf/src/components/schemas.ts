import { t } from 'elysia'

export const CountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const TruncatedSchema = t.Boolean()

export const WorkflowExecutionCountSchema = t.Object(
  {
    count: t.Intersect([CountSchema, t.Unknown()]),
    truncated: t.Optional(t.Intersect([TruncatedSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the count of workflow executions returned from <a>CountOpenWorkflowExecutions</a> or <a>CountClosedWorkflowExecutions</a> ',
  },
)

export const DomainNameSchema = t.String({ minLength: 1, maxLength: 256 })

export const TimestampSchema = t.Date()

export const ExecutionTimeFilterSchema = t.Object(
  {
    oldestDate: t.Intersect([TimestampSchema, t.Unknown()]),
    latestDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Used to filter the workflow executions in visibility APIs by various time-based rules. Each parameter, if specified, defines a rule that must be satisfied by each returned query result. The parameter values are in the <a href="https://en.wikipedia.org/wiki/Unix_time">Unix Time format</a>. For example: <code>"oldestDate": 1325376070.</code> ',
  },
)

export const WorkflowIdSchema = t.String({ minLength: 1, maxLength: 256 })

export const WorkflowExecutionFilterSchema = t.Object(
  { workflowId: t.Intersect([WorkflowIdSchema, t.Unknown()]) },
  {
    description:
      'Used to filter the workflow executions in visibility APIs by their <code>workflowId</code>.',
  },
)

export const NameSchema = t.String({ minLength: 1, maxLength: 256 })

export const VersionOptionalSchema = t.String({ maxLength: 64 })

export const WorkflowTypeFilterSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    version: t.Optional(t.Intersect([VersionOptionalSchema, t.Unknown()])),
  },
  {
    description:
      'Used to filter workflow execution query results by type. Each parameter, if specified, defines a rule that must be satisfied by each returned result.',
  },
)

export const TagSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagFilterSchema = t.Object(
  { tag: t.Intersect([TagSchema, t.Unknown()]) },
  { description: 'Used to filter the workflow executions in visibility APIs based on a tag.' },
)

export const CloseStatusSchema = t.UnionEnum(
  ['COMPLETED', 'FAILED', 'CANCELED', 'TERMINATED', 'CONTINUED_AS_NEW', 'TIMED_OUT'],
  { default: undefined },
)

export const CloseStatusFilterSchema = t.Object(
  { status: t.Intersect([CloseStatusSchema, t.Unknown()]) },
  {
    description:
      'Used to filter the closed workflow executions in visibility APIs by their close status.',
  },
)

export const CountClosedWorkflowExecutionsInputSchema = t.Object(
  {
    domain: t.Intersect([DomainNameSchema, t.Unknown()]),
    startTimeFilter: t.Optional(t.Intersect([ExecutionTimeFilterSchema, t.Unknown()])),
    closeTimeFilter: t.Optional(t.Intersect([ExecutionTimeFilterSchema, t.Unknown()])),
    executionFilter: t.Optional(t.Intersect([WorkflowExecutionFilterSchema, t.Unknown()])),
    typeFilter: t.Optional(t.Intersect([WorkflowTypeFilterSchema, t.Unknown()])),
    tagFilter: t.Optional(t.Intersect([TagFilterSchema, t.Unknown()])),
    closeStatusFilter: t.Optional(t.Intersect([CloseStatusFilterSchema, t.Unknown()])),
  },
  { title: 'CountClosedWorkflowExecutionsInput' },
)

export const UnknownResourceFaultSchema = t.Unknown()

export const OperationNotPermittedFaultSchema = t.Unknown()

export const CountOpenWorkflowExecutionsInputSchema = t.Object(
  {
    domain: t.Intersect([DomainNameSchema, t.Unknown()]),
    startTimeFilter: t.Intersect([ExecutionTimeFilterSchema, t.Unknown()]),
    typeFilter: t.Optional(t.Intersect([WorkflowTypeFilterSchema, t.Unknown()])),
    tagFilter: t.Optional(t.Intersect([TagFilterSchema, t.Unknown()])),
    executionFilter: t.Optional(t.Intersect([WorkflowExecutionFilterSchema, t.Unknown()])),
  },
  { title: 'CountOpenWorkflowExecutionsInput' },
)

export const PendingTaskCountSchema = t.Object(
  {
    count: t.Intersect([CountSchema, t.Unknown()]),
    truncated: t.Optional(t.Intersect([TruncatedSchema, t.Unknown()])),
  },
  { description: 'Contains the count of tasks in a task list.' },
)

export const TaskListSchema = t.Object(
  { name: t.Intersect([NameSchema, t.Unknown()]) },
  { description: 'Represents a task list.' },
)

export const CountPendingActivityTasksInputSchema = t.Object(
  {
    domain: t.Intersect([DomainNameSchema, t.Unknown()]),
    taskList: t.Intersect([TaskListSchema, t.Unknown()]),
  },
  { title: 'CountPendingActivityTasksInput' },
)

export const CountPendingDecisionTasksInputSchema = t.Object(
  {
    domain: t.Intersect([DomainNameSchema, t.Unknown()]),
    taskList: t.Intersect([TaskListSchema, t.Unknown()]),
  },
  { title: 'CountPendingDecisionTasksInput' },
)

export const VersionSchema = t.String({ minLength: 1, maxLength: 64 })

export const ActivityTypeSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    version: t.Intersect([VersionSchema, t.Unknown()]),
  },
  { description: 'Represents an activity type.' },
)

export const DeprecateActivityTypeInputSchema = t.Object(
  {
    domain: t.Intersect([DomainNameSchema, t.Unknown()]),
    activityType: t.Intersect([ActivityTypeSchema, t.Unknown()]),
  },
  { title: 'DeprecateActivityTypeInput' },
)

export const TypeDeprecatedFaultSchema = t.Unknown()

export const DeprecateDomainInputSchema = t.Object(
  { name: t.Intersect([DomainNameSchema, t.Unknown()]) },
  { title: 'DeprecateDomainInput' },
)

export const DomainDeprecatedFaultSchema = t.Unknown()

export const WorkflowTypeSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    version: t.Intersect([VersionSchema, t.Unknown()]),
  },
  { description: 'Represents a workflow type.' },
)

export const DeprecateWorkflowTypeInputSchema = t.Object(
  {
    domain: t.Intersect([DomainNameSchema, t.Unknown()]),
    workflowType: t.Intersect([WorkflowTypeSchema, t.Unknown()]),
  },
  { title: 'DeprecateWorkflowTypeInput' },
)

export const RegistrationStatusSchema = t.UnionEnum(['REGISTERED', 'DEPRECATED'], {
  default: undefined,
})

export const DescriptionSchema = t.String({ maxLength: 1024 })

export const ActivityTypeInfoSchema = t.Object(
  {
    activityType: t.Intersect([ActivityTypeSchema, t.Unknown()]),
    status: t.Intersect([RegistrationStatusSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    creationDate: t.Intersect([TimestampSchema, t.Unknown()]),
    deprecationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Detailed information about an activity type.' },
)

export const DurationInSecondsOptionalSchema = t.String({ maxLength: 8 })

export const TaskPrioritySchema = t.String()

export const ActivityTypeConfigurationSchema = t.Object(
  {
    defaultTaskStartToCloseTimeout: t.Optional(
      t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()]),
    ),
    defaultTaskHeartbeatTimeout: t.Optional(
      t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()]),
    ),
    defaultTaskList: t.Optional(t.Intersect([TaskListSchema, t.Unknown()])),
    defaultTaskPriority: t.Optional(t.Intersect([TaskPrioritySchema, t.Unknown()])),
    defaultTaskScheduleToStartTimeout: t.Optional(
      t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()]),
    ),
    defaultTaskScheduleToCloseTimeout: t.Optional(
      t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()]),
    ),
  },
  { description: 'Configuration settings registered with the activity type.' },
)

export const ActivityTypeDetailSchema = t.Object(
  {
    typeInfo: t.Intersect([ActivityTypeInfoSchema, t.Unknown()]),
    configuration: t.Intersect([ActivityTypeConfigurationSchema, t.Unknown()]),
  },
  { description: 'Detailed information about an activity type.' },
)

export const DescribeActivityTypeInputSchema = t.Object(
  {
    domain: t.Intersect([DomainNameSchema, t.Unknown()]),
    activityType: t.Intersect([ActivityTypeSchema, t.Unknown()]),
  },
  { title: 'DescribeActivityTypeInput' },
)

export const ArnSchema = t.String({ minLength: 1, maxLength: 1600 })

export const DomainInfoSchema = t.Object(
  {
    name: t.Intersect([DomainNameSchema, t.Unknown()]),
    status: t.Intersect([RegistrationStatusSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { description: 'Contains general information about a domain.' },
)

export const DurationInDaysSchema = t.String({ minLength: 1, maxLength: 8 })

export const DomainConfigurationSchema = t.Object(
  { workflowExecutionRetentionPeriodInDays: t.Intersect([DurationInDaysSchema, t.Unknown()]) },
  { description: 'Contains the configuration settings of a domain.' },
)

export const DomainDetailSchema = t.Object(
  {
    domainInfo: t.Intersect([DomainInfoSchema, t.Unknown()]),
    configuration: t.Intersect([DomainConfigurationSchema, t.Unknown()]),
  },
  { description: 'Contains details of a domain.' },
)

export const DescribeDomainInputSchema = t.Object(
  { name: t.Intersect([DomainNameSchema, t.Unknown()]) },
  { title: 'DescribeDomainInput' },
)

export const WorkflowRunIdSchema = t.String({ minLength: 1, maxLength: 64 })

export const WorkflowExecutionSchema = t.Object(
  {
    workflowId: t.Intersect([WorkflowIdSchema, t.Unknown()]),
    runId: t.Intersect([WorkflowRunIdSchema, t.Unknown()]),
  },
  { description: 'Represents a workflow execution.' },
)

export const ExecutionStatusSchema = t.UnionEnum(['OPEN', 'CLOSED'], { default: undefined })

export const TagListSchema = t.Array(TagSchema, { maxItems: 5 })

export const CanceledSchema = t.Boolean()

export const WorkflowExecutionInfoSchema = t.Object(
  {
    execution: t.Intersect([WorkflowExecutionSchema, t.Unknown()]),
    workflowType: t.Intersect([WorkflowTypeSchema, t.Unknown()]),
    startTimestamp: t.Intersect([TimestampSchema, t.Unknown()]),
    closeTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    executionStatus: t.Intersect([ExecutionStatusSchema, t.Unknown()]),
    closeStatus: t.Optional(t.Intersect([CloseStatusSchema, t.Unknown()])),
    parent: t.Optional(t.Intersect([WorkflowExecutionSchema, t.Unknown()])),
    tagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    cancelRequested: t.Optional(t.Intersect([CanceledSchema, t.Unknown()])),
  },
  { description: 'Contains information about a workflow execution.' },
)

export const DurationInSecondsSchema = t.String({ minLength: 1, maxLength: 8 })

export const ChildPolicySchema = t.UnionEnum(['TERMINATE', 'REQUEST_CANCEL', 'ABANDON'], {
  default: undefined,
})

export const WorkflowExecutionConfigurationSchema = t.Object(
  {
    taskStartToCloseTimeout: t.Intersect([DurationInSecondsSchema, t.Unknown()]),
    executionStartToCloseTimeout: t.Intersect([DurationInSecondsSchema, t.Unknown()]),
    taskList: t.Intersect([TaskListSchema, t.Unknown()]),
    taskPriority: t.Optional(t.Intersect([TaskPrioritySchema, t.Unknown()])),
    childPolicy: t.Intersect([ChildPolicySchema, t.Unknown()]),
    lambdaRole: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration settings for a workflow execution including timeout values, tasklist etc. These configuration settings are determined from the defaults specified when registering the workflow type and those specified when starting the workflow execution.',
  },
)

export const OpenDecisionTasksCountSchema = t.Integer({ minimum: 0, maximum: 1 })

export const WorkflowExecutionOpenCountsSchema = t.Object(
  {
    openActivityTasks: t.Intersect([CountSchema, t.Unknown()]),
    openDecisionTasks: t.Intersect([OpenDecisionTasksCountSchema, t.Unknown()]),
    openTimers: t.Intersect([CountSchema, t.Unknown()]),
    openChildWorkflowExecutions: t.Intersect([CountSchema, t.Unknown()]),
    openLambdaFunctions: t.Optional(t.Intersect([CountSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the counts of open tasks, child workflow executions and timers for a workflow execution.',
  },
)

export const DataSchema = t.String({ maxLength: 32768 })

export const WorkflowExecutionDetailSchema = t.Object(
  {
    executionInfo: t.Intersect([WorkflowExecutionInfoSchema, t.Unknown()]),
    executionConfiguration: t.Intersect([WorkflowExecutionConfigurationSchema, t.Unknown()]),
    openCounts: t.Intersect([WorkflowExecutionOpenCountsSchema, t.Unknown()]),
    latestActivityTaskTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    latestExecutionContext: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
  },
  { description: 'Contains details about a workflow execution.' },
)

export const DescribeWorkflowExecutionInputSchema = t.Object(
  {
    domain: t.Intersect([DomainNameSchema, t.Unknown()]),
    execution: t.Intersect([WorkflowExecutionSchema, t.Unknown()]),
  },
  { title: 'DescribeWorkflowExecutionInput' },
)

export const WorkflowTypeInfoSchema = t.Object(
  {
    workflowType: t.Intersect([WorkflowTypeSchema, t.Unknown()]),
    status: t.Intersect([RegistrationStatusSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    creationDate: t.Intersect([TimestampSchema, t.Unknown()]),
    deprecationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Contains information about a workflow type.' },
)

export const WorkflowTypeConfigurationSchema = t.Object(
  {
    defaultTaskStartToCloseTimeout: t.Optional(
      t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()]),
    ),
    defaultExecutionStartToCloseTimeout: t.Optional(
      t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()]),
    ),
    defaultTaskList: t.Optional(t.Intersect([TaskListSchema, t.Unknown()])),
    defaultTaskPriority: t.Optional(t.Intersect([TaskPrioritySchema, t.Unknown()])),
    defaultChildPolicy: t.Optional(t.Intersect([ChildPolicySchema, t.Unknown()])),
    defaultLambdaRole: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { description: 'The configuration settings of a workflow type.' },
)

export const WorkflowTypeDetailSchema = t.Object(
  {
    typeInfo: t.Intersect([WorkflowTypeInfoSchema, t.Unknown()]),
    configuration: t.Intersect([WorkflowTypeConfigurationSchema, t.Unknown()]),
  },
  { description: 'Contains details about a workflow type.' },
)

export const DescribeWorkflowTypeInputSchema = t.Object(
  {
    domain: t.Intersect([DomainNameSchema, t.Unknown()]),
    workflowType: t.Intersect([WorkflowTypeSchema, t.Unknown()]),
  },
  { title: 'DescribeWorkflowTypeInput' },
)

export const EventTypeSchema = t.UnionEnum(
  [
    'WorkflowExecutionStarted',
    'WorkflowExecutionCancelRequested',
    'WorkflowExecutionCompleted',
    'CompleteWorkflowExecutionFailed',
    'WorkflowExecutionFailed',
    'FailWorkflowExecutionFailed',
    'WorkflowExecutionTimedOut',
    'WorkflowExecutionCanceled',
    'CancelWorkflowExecutionFailed',
    'WorkflowExecutionContinuedAsNew',
    'ContinueAsNewWorkflowExecutionFailed',
    'WorkflowExecutionTerminated',
    'DecisionTaskScheduled',
    'DecisionTaskStarted',
    'DecisionTaskCompleted',
    'DecisionTaskTimedOut',
    'ActivityTaskScheduled',
    'ScheduleActivityTaskFailed',
    'ActivityTaskStarted',
    'ActivityTaskCompleted',
    'ActivityTaskFailed',
    'ActivityTaskTimedOut',
    'ActivityTaskCanceled',
    'ActivityTaskCancelRequested',
    'RequestCancelActivityTaskFailed',
    'WorkflowExecutionSignaled',
    'MarkerRecorded',
    'RecordMarkerFailed',
    'TimerStarted',
    'StartTimerFailed',
    'TimerFired',
    'TimerCanceled',
    'CancelTimerFailed',
    'StartChildWorkflowExecutionInitiated',
    'StartChildWorkflowExecutionFailed',
    'ChildWorkflowExecutionStarted',
    'ChildWorkflowExecutionCompleted',
    'ChildWorkflowExecutionFailed',
    'ChildWorkflowExecutionTimedOut',
    'ChildWorkflowExecutionCanceled',
    'ChildWorkflowExecutionTerminated',
    'SignalExternalWorkflowExecutionInitiated',
    'SignalExternalWorkflowExecutionFailed',
    'ExternalWorkflowExecutionSignaled',
    'RequestCancelExternalWorkflowExecutionInitiated',
    'RequestCancelExternalWorkflowExecutionFailed',
    'ExternalWorkflowExecutionCancelRequested',
    'LambdaFunctionScheduled',
    'LambdaFunctionStarted',
    'LambdaFunctionCompleted',
    'LambdaFunctionFailed',
    'LambdaFunctionTimedOut',
    'ScheduleLambdaFunctionFailed',
    'StartLambdaFunctionFailed',
  ],
  { default: undefined },
)

export const EventIdSchema = t.Integer({ maximum: 9007199254740991 })

export const WorkflowRunIdOptionalSchema = t.String({ maxLength: 64 })

export const WorkflowExecutionStartedEventAttributesSchema = t.Object(
  {
    input: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    executionStartToCloseTimeout: t.Optional(
      t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()]),
    ),
    taskStartToCloseTimeout: t.Optional(
      t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()]),
    ),
    childPolicy: t.Intersect([ChildPolicySchema, t.Unknown()]),
    taskList: t.Intersect([TaskListSchema, t.Unknown()]),
    taskPriority: t.Optional(t.Intersect([TaskPrioritySchema, t.Unknown()])),
    workflowType: t.Intersect([WorkflowTypeSchema, t.Unknown()]),
    tagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    continuedExecutionRunId: t.Optional(t.Intersect([WorkflowRunIdOptionalSchema, t.Unknown()])),
    parentWorkflowExecution: t.Optional(t.Intersect([WorkflowExecutionSchema, t.Unknown()])),
    parentInitiatedEventId: t.Optional(t.Intersect([EventIdSchema, t.Unknown()])),
    lambdaRole: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { description: 'Provides details of <code>WorkflowExecutionStarted</code> event.' },
)

export const WorkflowExecutionCompletedEventAttributesSchema = t.Object(
  {
    result: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    decisionTaskCompletedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  { description: 'Provides the details of the <code>WorkflowExecutionCompleted</code> event.' },
)

export const CompleteWorkflowExecutionFailedCauseSchema = t.UnionEnum(
  ['UNHANDLED_DECISION', 'OPERATION_NOT_PERMITTED'],
  { default: undefined },
)

export const CompleteWorkflowExecutionFailedEventAttributesSchema = t.Object(
  {
    cause: t.Intersect([CompleteWorkflowExecutionFailedCauseSchema, t.Unknown()]),
    decisionTaskCompletedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  {
    description: 'Provides the details of the <code>CompleteWorkflowExecutionFailed</code> event.',
  },
)

export const FailureReasonSchema = t.String({ maxLength: 256 })

export const WorkflowExecutionFailedEventAttributesSchema = t.Object(
  {
    reason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    details: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    decisionTaskCompletedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  { description: 'Provides the details of the <code>WorkflowExecutionFailed</code> event.' },
)

export const FailWorkflowExecutionFailedCauseSchema = t.UnionEnum(
  ['UNHANDLED_DECISION', 'OPERATION_NOT_PERMITTED'],
  { default: undefined },
)

export const FailWorkflowExecutionFailedEventAttributesSchema = t.Object(
  {
    cause: t.Intersect([FailWorkflowExecutionFailedCauseSchema, t.Unknown()]),
    decisionTaskCompletedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  { description: 'Provides the details of the <code>FailWorkflowExecutionFailed</code> event.' },
)

export const WorkflowExecutionTimeoutTypeSchema = t.Literal('START_TO_CLOSE')

export const WorkflowExecutionTimedOutEventAttributesSchema = t.Object(
  {
    timeoutType: t.Intersect([WorkflowExecutionTimeoutTypeSchema, t.Unknown()]),
    childPolicy: t.Intersect([ChildPolicySchema, t.Unknown()]),
  },
  { description: 'Provides the details of the <code>WorkflowExecutionTimedOut</code> event.' },
)

export const WorkflowExecutionCanceledEventAttributesSchema = t.Object(
  {
    details: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    decisionTaskCompletedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  { description: 'Provides the details of the <code>WorkflowExecutionCanceled</code> event.' },
)

export const CancelWorkflowExecutionFailedCauseSchema = t.UnionEnum(
  ['UNHANDLED_DECISION', 'OPERATION_NOT_PERMITTED'],
  { default: undefined },
)

export const CancelWorkflowExecutionFailedEventAttributesSchema = t.Object(
  {
    cause: t.Intersect([CancelWorkflowExecutionFailedCauseSchema, t.Unknown()]),
    decisionTaskCompletedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  { description: 'Provides the details of the <code>CancelWorkflowExecutionFailed</code> event.' },
)

export const WorkflowExecutionContinuedAsNewEventAttributesSchema = t.Object(
  {
    input: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    decisionTaskCompletedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    newExecutionRunId: t.Intersect([WorkflowRunIdSchema, t.Unknown()]),
    executionStartToCloseTimeout: t.Optional(
      t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()]),
    ),
    taskList: t.Intersect([TaskListSchema, t.Unknown()]),
    taskPriority: t.Optional(t.Intersect([TaskPrioritySchema, t.Unknown()])),
    taskStartToCloseTimeout: t.Optional(
      t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()]),
    ),
    childPolicy: t.Intersect([ChildPolicySchema, t.Unknown()]),
    tagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    workflowType: t.Intersect([WorkflowTypeSchema, t.Unknown()]),
    lambdaRole: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  {
    description: 'Provides the details of the <code>WorkflowExecutionContinuedAsNew</code> event.',
  },
)

export const ContinueAsNewWorkflowExecutionFailedCauseSchema = t.UnionEnum(
  [
    'UNHANDLED_DECISION',
    'WORKFLOW_TYPE_DEPRECATED',
    'WORKFLOW_TYPE_DOES_NOT_EXIST',
    'DEFAULT_EXECUTION_START_TO_CLOSE_TIMEOUT_UNDEFINED',
    'DEFAULT_TASK_START_TO_CLOSE_TIMEOUT_UNDEFINED',
    'DEFAULT_TASK_LIST_UNDEFINED',
    'DEFAULT_CHILD_POLICY_UNDEFINED',
    'CONTINUE_AS_NEW_WORKFLOW_EXECUTION_RATE_EXCEEDED',
    'OPERATION_NOT_PERMITTED',
  ],
  { default: undefined },
)

export const ContinueAsNewWorkflowExecutionFailedEventAttributesSchema = t.Object(
  {
    cause: t.Intersect([ContinueAsNewWorkflowExecutionFailedCauseSchema, t.Unknown()]),
    decisionTaskCompletedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  {
    description:
      'Provides the details of the <code>ContinueAsNewWorkflowExecutionFailed</code> event.',
  },
)

export const TerminateReasonSchema = t.String({ maxLength: 256 })

export const WorkflowExecutionTerminatedCauseSchema = t.UnionEnum(
  ['CHILD_POLICY_APPLIED', 'EVENT_LIMIT_EXCEEDED', 'OPERATOR_INITIATED'],
  { default: undefined },
)

export const WorkflowExecutionTerminatedEventAttributesSchema = t.Object(
  {
    reason: t.Optional(t.Intersect([TerminateReasonSchema, t.Unknown()])),
    details: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    childPolicy: t.Intersect([ChildPolicySchema, t.Unknown()]),
    cause: t.Optional(t.Intersect([WorkflowExecutionTerminatedCauseSchema, t.Unknown()])),
  },
  { description: 'Provides the details of the <code>WorkflowExecutionTerminated</code> event.' },
)

export const WorkflowExecutionCancelRequestedCauseSchema = t.Literal('CHILD_POLICY_APPLIED')

export const WorkflowExecutionCancelRequestedEventAttributesSchema = t.Object(
  {
    externalWorkflowExecution: t.Optional(t.Intersect([WorkflowExecutionSchema, t.Unknown()])),
    externalInitiatedEventId: t.Optional(t.Intersect([EventIdSchema, t.Unknown()])),
    cause: t.Optional(t.Intersect([WorkflowExecutionCancelRequestedCauseSchema, t.Unknown()])),
  },
  {
    description: 'Provides the details of the <code>WorkflowExecutionCancelRequested</code> event.',
  },
)

export const DecisionTaskScheduledEventAttributesSchema = t.Object(
  {
    taskList: t.Intersect([TaskListSchema, t.Unknown()]),
    taskPriority: t.Optional(t.Intersect([TaskPrioritySchema, t.Unknown()])),
    startToCloseTimeout: t.Optional(t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()])),
  },
  { description: 'Provides details about the <code>DecisionTaskScheduled</code> event.' },
)

export const IdentitySchema = t.String({ maxLength: 256 })

export const DecisionTaskStartedEventAttributesSchema = t.Object(
  {
    identity: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])),
    scheduledEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  { description: 'Provides the details of the <code>DecisionTaskStarted</code> event.' },
)

export const DecisionTaskCompletedEventAttributesSchema = t.Object(
  {
    executionContext: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    scheduledEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    startedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  { description: 'Provides the details of the <code>DecisionTaskCompleted</code> event.' },
)

export const DecisionTaskTimeoutTypeSchema = t.Literal('START_TO_CLOSE')

export const DecisionTaskTimedOutEventAttributesSchema = t.Object(
  {
    timeoutType: t.Intersect([DecisionTaskTimeoutTypeSchema, t.Unknown()]),
    scheduledEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    startedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  { description: 'Provides the details of the <code>DecisionTaskTimedOut</code> event.' },
)

export const ActivityIdSchema = t.String({ minLength: 1, maxLength: 256 })

export const ActivityTaskScheduledEventAttributesSchema = t.Object(
  {
    activityType: t.Intersect([ActivityTypeSchema, t.Unknown()]),
    activityId: t.Intersect([ActivityIdSchema, t.Unknown()]),
    input: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    control: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    scheduleToStartTimeout: t.Optional(t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()])),
    scheduleToCloseTimeout: t.Optional(t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()])),
    startToCloseTimeout: t.Optional(t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()])),
    taskList: t.Intersect([TaskListSchema, t.Unknown()]),
    taskPriority: t.Optional(t.Intersect([TaskPrioritySchema, t.Unknown()])),
    decisionTaskCompletedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    heartbeatTimeout: t.Optional(t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()])),
  },
  { description: 'Provides the details of the <code>ActivityTaskScheduled</code> event.' },
)

export const ActivityTaskStartedEventAttributesSchema = t.Object(
  {
    identity: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])),
    scheduledEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  { description: 'Provides the details of the <code>ActivityTaskStarted</code> event.' },
)

export const ActivityTaskCompletedEventAttributesSchema = t.Object(
  {
    result: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    scheduledEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    startedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  { description: 'Provides the details of the <code>ActivityTaskCompleted</code> event.' },
)

export const ActivityTaskFailedEventAttributesSchema = t.Object(
  {
    reason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    details: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    scheduledEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    startedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  { description: 'Provides the details of the <code>ActivityTaskFailed</code> event.' },
)

export const ActivityTaskTimeoutTypeSchema = t.UnionEnum(
  ['START_TO_CLOSE', 'SCHEDULE_TO_START', 'SCHEDULE_TO_CLOSE', 'HEARTBEAT'],
  { default: undefined },
)

export const LimitedDataSchema = t.String({ maxLength: 2048 })

export const ActivityTaskTimedOutEventAttributesSchema = t.Object(
  {
    timeoutType: t.Intersect([ActivityTaskTimeoutTypeSchema, t.Unknown()]),
    scheduledEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    startedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    details: t.Optional(t.Intersect([LimitedDataSchema, t.Unknown()])),
  },
  { description: 'Provides the details of the <code>ActivityTaskTimedOut</code> event.' },
)

export const ActivityTaskCanceledEventAttributesSchema = t.Object(
  {
    details: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    scheduledEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    startedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    latestCancelRequestedEventId: t.Optional(t.Intersect([EventIdSchema, t.Unknown()])),
  },
  { description: 'Provides the details of the <code>ActivityTaskCanceled</code> event.' },
)

export const ActivityTaskCancelRequestedEventAttributesSchema = t.Object(
  {
    decisionTaskCompletedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    activityId: t.Intersect([ActivityIdSchema, t.Unknown()]),
  },
  { description: 'Provides the details of the <code>ActivityTaskCancelRequested</code> event.' },
)

export const SignalNameSchema = t.String({ minLength: 1, maxLength: 256 })

export const WorkflowExecutionSignaledEventAttributesSchema = t.Object(
  {
    signalName: t.Intersect([SignalNameSchema, t.Unknown()]),
    input: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    externalWorkflowExecution: t.Optional(t.Intersect([WorkflowExecutionSchema, t.Unknown()])),
    externalInitiatedEventId: t.Optional(t.Intersect([EventIdSchema, t.Unknown()])),
  },
  { description: 'Provides the details of the <code>WorkflowExecutionSignaled</code> event.' },
)

export const MarkerNameSchema = t.String({ minLength: 1, maxLength: 256 })

export const MarkerRecordedEventAttributesSchema = t.Object(
  {
    markerName: t.Intersect([MarkerNameSchema, t.Unknown()]),
    details: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    decisionTaskCompletedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  { description: 'Provides the details of the <code>MarkerRecorded</code> event.' },
)

export const RecordMarkerFailedCauseSchema = t.Literal('OPERATION_NOT_PERMITTED')

export const RecordMarkerFailedEventAttributesSchema = t.Object(
  {
    markerName: t.Intersect([MarkerNameSchema, t.Unknown()]),
    cause: t.Intersect([RecordMarkerFailedCauseSchema, t.Unknown()]),
    decisionTaskCompletedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  { description: 'Provides the details of the <code>RecordMarkerFailed</code> event.' },
)

export const TimerIdSchema = t.String({ minLength: 1, maxLength: 256 })

export const TimerStartedEventAttributesSchema = t.Object(
  {
    timerId: t.Intersect([TimerIdSchema, t.Unknown()]),
    control: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    startToFireTimeout: t.Intersect([DurationInSecondsSchema, t.Unknown()]),
    decisionTaskCompletedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  { description: 'Provides the details of the <code>TimerStarted</code> event.' },
)

export const TimerFiredEventAttributesSchema = t.Object(
  {
    timerId: t.Intersect([TimerIdSchema, t.Unknown()]),
    startedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  { description: 'Provides the details of the <code>TimerFired</code> event.' },
)

export const TimerCanceledEventAttributesSchema = t.Object(
  {
    timerId: t.Intersect([TimerIdSchema, t.Unknown()]),
    startedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    decisionTaskCompletedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  { description: ' Provides the details of the <code>TimerCanceled</code> event. ' },
)

export const StartChildWorkflowExecutionInitiatedEventAttributesSchema = t.Object(
  {
    workflowId: t.Intersect([WorkflowIdSchema, t.Unknown()]),
    workflowType: t.Intersect([WorkflowTypeSchema, t.Unknown()]),
    control: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    input: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    executionStartToCloseTimeout: t.Optional(
      t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()]),
    ),
    taskList: t.Intersect([TaskListSchema, t.Unknown()]),
    taskPriority: t.Optional(t.Intersect([TaskPrioritySchema, t.Unknown()])),
    decisionTaskCompletedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    childPolicy: t.Intersect([ChildPolicySchema, t.Unknown()]),
    taskStartToCloseTimeout: t.Optional(
      t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()]),
    ),
    tagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    lambdaRole: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  {
    description:
      'Provides the details of the <code>StartChildWorkflowExecutionInitiated</code> event.',
  },
)

export const ChildWorkflowExecutionStartedEventAttributesSchema = t.Object(
  {
    workflowExecution: t.Intersect([WorkflowExecutionSchema, t.Unknown()]),
    workflowType: t.Intersect([WorkflowTypeSchema, t.Unknown()]),
    initiatedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  { description: 'Provides the details of the <code>ChildWorkflowExecutionStarted</code> event.' },
)

export const ChildWorkflowExecutionCompletedEventAttributesSchema = t.Object(
  {
    workflowExecution: t.Intersect([WorkflowExecutionSchema, t.Unknown()]),
    workflowType: t.Intersect([WorkflowTypeSchema, t.Unknown()]),
    result: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    initiatedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    startedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  {
    description: 'Provides the details of the <code>ChildWorkflowExecutionCompleted</code> event.',
  },
)

export const ChildWorkflowExecutionFailedEventAttributesSchema = t.Object(
  {
    workflowExecution: t.Intersect([WorkflowExecutionSchema, t.Unknown()]),
    workflowType: t.Intersect([WorkflowTypeSchema, t.Unknown()]),
    reason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    details: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    initiatedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    startedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  { description: 'Provides the details of the <code>ChildWorkflowExecutionFailed</code> event.' },
)

export const ChildWorkflowExecutionTimedOutEventAttributesSchema = t.Object(
  {
    workflowExecution: t.Intersect([WorkflowExecutionSchema, t.Unknown()]),
    workflowType: t.Intersect([WorkflowTypeSchema, t.Unknown()]),
    timeoutType: t.Intersect([WorkflowExecutionTimeoutTypeSchema, t.Unknown()]),
    initiatedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    startedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  { description: 'Provides the details of the <code>ChildWorkflowExecutionTimedOut</code> event.' },
)

export const ChildWorkflowExecutionCanceledEventAttributesSchema = t.Object(
  {
    workflowExecution: t.Intersect([WorkflowExecutionSchema, t.Unknown()]),
    workflowType: t.Intersect([WorkflowTypeSchema, t.Unknown()]),
    details: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    initiatedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    startedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  { description: 'Provide details of the <code>ChildWorkflowExecutionCanceled</code> event.' },
)

export const ChildWorkflowExecutionTerminatedEventAttributesSchema = t.Object(
  {
    workflowExecution: t.Intersect([WorkflowExecutionSchema, t.Unknown()]),
    workflowType: t.Intersect([WorkflowTypeSchema, t.Unknown()]),
    initiatedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    startedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  {
    description: 'Provides the details of the <code>ChildWorkflowExecutionTerminated</code> event.',
  },
)

export const SignalExternalWorkflowExecutionInitiatedEventAttributesSchema = t.Object(
  {
    workflowId: t.Intersect([WorkflowIdSchema, t.Unknown()]),
    runId: t.Optional(t.Intersect([WorkflowRunIdOptionalSchema, t.Unknown()])),
    signalName: t.Intersect([SignalNameSchema, t.Unknown()]),
    input: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    decisionTaskCompletedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    control: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
  },
  {
    description:
      'Provides the details of the <code>SignalExternalWorkflowExecutionInitiated</code> event.',
  },
)

export const ExternalWorkflowExecutionSignaledEventAttributesSchema = t.Object(
  {
    workflowExecution: t.Intersect([WorkflowExecutionSchema, t.Unknown()]),
    initiatedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  {
    description:
      'Provides the details of the <code>ExternalWorkflowExecutionSignaled</code> event.',
  },
)

export const SignalExternalWorkflowExecutionFailedCauseSchema = t.UnionEnum(
  [
    'UNKNOWN_EXTERNAL_WORKFLOW_EXECUTION',
    'SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_RATE_EXCEEDED',
    'OPERATION_NOT_PERMITTED',
  ],
  { default: undefined },
)

export const SignalExternalWorkflowExecutionFailedEventAttributesSchema = t.Object(
  {
    workflowId: t.Intersect([WorkflowIdSchema, t.Unknown()]),
    runId: t.Optional(t.Intersect([WorkflowRunIdOptionalSchema, t.Unknown()])),
    cause: t.Intersect([SignalExternalWorkflowExecutionFailedCauseSchema, t.Unknown()]),
    initiatedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    decisionTaskCompletedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    control: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
  },
  {
    description:
      'Provides the details of the <code>SignalExternalWorkflowExecutionFailed</code> event.',
  },
)

export const ExternalWorkflowExecutionCancelRequestedEventAttributesSchema = t.Object(
  {
    workflowExecution: t.Intersect([WorkflowExecutionSchema, t.Unknown()]),
    initiatedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  {
    description:
      'Provides the details of the <code>ExternalWorkflowExecutionCancelRequested</code> event.',
  },
)

export const RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema = t.Object(
  {
    workflowId: t.Intersect([WorkflowIdSchema, t.Unknown()]),
    runId: t.Optional(t.Intersect([WorkflowRunIdOptionalSchema, t.Unknown()])),
    decisionTaskCompletedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    control: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
  },
  {
    description:
      'Provides the details of the <code>RequestCancelExternalWorkflowExecutionInitiated</code> event.',
  },
)

export const RequestCancelExternalWorkflowExecutionFailedCauseSchema = t.UnionEnum(
  [
    'UNKNOWN_EXTERNAL_WORKFLOW_EXECUTION',
    'REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_RATE_EXCEEDED',
    'OPERATION_NOT_PERMITTED',
  ],
  { default: undefined },
)

export const RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema = t.Object(
  {
    workflowId: t.Intersect([WorkflowIdSchema, t.Unknown()]),
    runId: t.Optional(t.Intersect([WorkflowRunIdOptionalSchema, t.Unknown()])),
    cause: t.Intersect([RequestCancelExternalWorkflowExecutionFailedCauseSchema, t.Unknown()]),
    initiatedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    decisionTaskCompletedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    control: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
  },
  {
    description:
      'Provides the details of the <code>RequestCancelExternalWorkflowExecutionFailed</code> event.',
  },
)

export const ScheduleActivityTaskFailedCauseSchema = t.UnionEnum(
  [
    'ACTIVITY_TYPE_DEPRECATED',
    'ACTIVITY_TYPE_DOES_NOT_EXIST',
    'ACTIVITY_ID_ALREADY_IN_USE',
    'OPEN_ACTIVITIES_LIMIT_EXCEEDED',
    'ACTIVITY_CREATION_RATE_EXCEEDED',
    'DEFAULT_SCHEDULE_TO_CLOSE_TIMEOUT_UNDEFINED',
    'DEFAULT_TASK_LIST_UNDEFINED',
    'DEFAULT_SCHEDULE_TO_START_TIMEOUT_UNDEFINED',
    'DEFAULT_START_TO_CLOSE_TIMEOUT_UNDEFINED',
    'DEFAULT_HEARTBEAT_TIMEOUT_UNDEFINED',
    'OPERATION_NOT_PERMITTED',
  ],
  { default: undefined },
)

export const ScheduleActivityTaskFailedEventAttributesSchema = t.Object(
  {
    activityType: t.Intersect([ActivityTypeSchema, t.Unknown()]),
    activityId: t.Intersect([ActivityIdSchema, t.Unknown()]),
    cause: t.Intersect([ScheduleActivityTaskFailedCauseSchema, t.Unknown()]),
    decisionTaskCompletedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  { description: 'Provides the details of the <code>ScheduleActivityTaskFailed</code> event.' },
)

export const RequestCancelActivityTaskFailedCauseSchema = t.UnionEnum(
  ['ACTIVITY_ID_UNKNOWN', 'OPERATION_NOT_PERMITTED'],
  { default: undefined },
)

export const RequestCancelActivityTaskFailedEventAttributesSchema = t.Object(
  {
    activityId: t.Intersect([ActivityIdSchema, t.Unknown()]),
    cause: t.Intersect([RequestCancelActivityTaskFailedCauseSchema, t.Unknown()]),
    decisionTaskCompletedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  {
    description: 'Provides the details of the <code>RequestCancelActivityTaskFailed</code> event.',
  },
)

export const StartTimerFailedCauseSchema = t.UnionEnum(
  [
    'TIMER_ID_ALREADY_IN_USE',
    'OPEN_TIMERS_LIMIT_EXCEEDED',
    'TIMER_CREATION_RATE_EXCEEDED',
    'OPERATION_NOT_PERMITTED',
  ],
  { default: undefined },
)

export const StartTimerFailedEventAttributesSchema = t.Object(
  {
    timerId: t.Intersect([TimerIdSchema, t.Unknown()]),
    cause: t.Intersect([StartTimerFailedCauseSchema, t.Unknown()]),
    decisionTaskCompletedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  { description: 'Provides the details of the <code>StartTimerFailed</code> event.' },
)

export const CancelTimerFailedCauseSchema = t.UnionEnum(
  ['TIMER_ID_UNKNOWN', 'OPERATION_NOT_PERMITTED'],
  { default: undefined },
)

export const CancelTimerFailedEventAttributesSchema = t.Object(
  {
    timerId: t.Intersect([TimerIdSchema, t.Unknown()]),
    cause: t.Intersect([CancelTimerFailedCauseSchema, t.Unknown()]),
    decisionTaskCompletedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  { description: 'Provides the details of the <code>CancelTimerFailed</code> event.' },
)

export const StartChildWorkflowExecutionFailedCauseSchema = t.UnionEnum(
  [
    'WORKFLOW_TYPE_DOES_NOT_EXIST',
    'WORKFLOW_TYPE_DEPRECATED',
    'OPEN_CHILDREN_LIMIT_EXCEEDED',
    'OPEN_WORKFLOWS_LIMIT_EXCEEDED',
    'CHILD_CREATION_RATE_EXCEEDED',
    'WORKFLOW_ALREADY_RUNNING',
    'DEFAULT_EXECUTION_START_TO_CLOSE_TIMEOUT_UNDEFINED',
    'DEFAULT_TASK_LIST_UNDEFINED',
    'DEFAULT_TASK_START_TO_CLOSE_TIMEOUT_UNDEFINED',
    'DEFAULT_CHILD_POLICY_UNDEFINED',
    'OPERATION_NOT_PERMITTED',
  ],
  { default: undefined },
)

export const StartChildWorkflowExecutionFailedEventAttributesSchema = t.Object(
  {
    workflowType: t.Intersect([WorkflowTypeSchema, t.Unknown()]),
    cause: t.Intersect([StartChildWorkflowExecutionFailedCauseSchema, t.Unknown()]),
    workflowId: t.Intersect([WorkflowIdSchema, t.Unknown()]),
    initiatedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    decisionTaskCompletedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    control: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
  },
  {
    description:
      'Provides the details of the <code>StartChildWorkflowExecutionFailed</code> event.',
  },
)

export const FunctionIdSchema = t.String({ minLength: 1, maxLength: 256 })

export const FunctionNameSchema = t.String({ minLength: 1, maxLength: 64 })

export const FunctionInputSchema = t.String({ minLength: 0, maxLength: 32768 })

export const LambdaFunctionScheduledEventAttributesSchema = t.Object(
  {
    id: t.Intersect([FunctionIdSchema, t.Unknown()]),
    name: t.Intersect([FunctionNameSchema, t.Unknown()]),
    control: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    input: t.Optional(t.Intersect([FunctionInputSchema, t.Unknown()])),
    startToCloseTimeout: t.Optional(t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()])),
    decisionTaskCompletedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  {
    description:
      "Provides the details of the <code>LambdaFunctionScheduled</code> event. It isn't set for other event types.",
  },
)

export const LambdaFunctionStartedEventAttributesSchema = t.Object(
  { scheduledEventId: t.Intersect([EventIdSchema, t.Unknown()]) },
  {
    description:
      "Provides the details of the <code>LambdaFunctionStarted</code> event. It isn't set for other event types.",
  },
)

export const LambdaFunctionCompletedEventAttributesSchema = t.Object(
  {
    scheduledEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    startedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    result: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
  },
  {
    description:
      "Provides the details of the <code>LambdaFunctionCompleted</code> event. It isn't set for other event types.",
  },
)

export const LambdaFunctionFailedEventAttributesSchema = t.Object(
  {
    scheduledEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    startedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    reason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    details: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
  },
  {
    description:
      "Provides the details of the <code>LambdaFunctionFailed</code> event. It isn't set for other event types.",
  },
)

export const LambdaFunctionTimeoutTypeSchema = t.Literal('START_TO_CLOSE')

export const LambdaFunctionTimedOutEventAttributesSchema = t.Object(
  {
    scheduledEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    startedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    timeoutType: t.Optional(t.Intersect([LambdaFunctionTimeoutTypeSchema, t.Unknown()])),
  },
  { description: 'Provides details of the <code>LambdaFunctionTimedOut</code> event.' },
)

export const ScheduleLambdaFunctionFailedCauseSchema = t.UnionEnum(
  [
    'ID_ALREADY_IN_USE',
    'OPEN_LAMBDA_FUNCTIONS_LIMIT_EXCEEDED',
    'LAMBDA_FUNCTION_CREATION_RATE_EXCEEDED',
    'LAMBDA_SERVICE_NOT_AVAILABLE_IN_REGION',
  ],
  { default: undefined },
)

export const ScheduleLambdaFunctionFailedEventAttributesSchema = t.Object(
  {
    id: t.Intersect([FunctionIdSchema, t.Unknown()]),
    name: t.Intersect([FunctionNameSchema, t.Unknown()]),
    cause: t.Intersect([ScheduleLambdaFunctionFailedCauseSchema, t.Unknown()]),
    decisionTaskCompletedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
  },
  {
    description:
      "Provides the details of the <code>ScheduleLambdaFunctionFailed</code> event. It isn't set for other event types.",
  },
)

export const StartLambdaFunctionFailedCauseSchema = t.Literal('ASSUME_ROLE_FAILED')

export const CauseMessageSchema = t.String({ maxLength: 1728 })

export const StartLambdaFunctionFailedEventAttributesSchema = t.Object(
  {
    scheduledEventId: t.Optional(t.Intersect([EventIdSchema, t.Unknown()])),
    cause: t.Optional(t.Intersect([StartLambdaFunctionFailedCauseSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([CauseMessageSchema, t.Unknown()])),
  },
  {
    description:
      "Provides the details of the <code>StartLambdaFunctionFailed</code> event. It isn't set for other event types.",
  },
)

export const HistoryEventSchema = t.Object(
  {
    eventTimestamp: t.Intersect([TimestampSchema, t.Unknown()]),
    eventType: t.Intersect([EventTypeSchema, t.Unknown()]),
    eventId: t.Intersect([EventIdSchema, t.Unknown()]),
    workflowExecutionStartedEventAttributes: t.Optional(
      t.Intersect([WorkflowExecutionStartedEventAttributesSchema, t.Unknown()]),
    ),
    workflowExecutionCompletedEventAttributes: t.Optional(
      t.Intersect([WorkflowExecutionCompletedEventAttributesSchema, t.Unknown()]),
    ),
    completeWorkflowExecutionFailedEventAttributes: t.Optional(
      t.Intersect([CompleteWorkflowExecutionFailedEventAttributesSchema, t.Unknown()]),
    ),
    workflowExecutionFailedEventAttributes: t.Optional(
      t.Intersect([WorkflowExecutionFailedEventAttributesSchema, t.Unknown()]),
    ),
    failWorkflowExecutionFailedEventAttributes: t.Optional(
      t.Intersect([FailWorkflowExecutionFailedEventAttributesSchema, t.Unknown()]),
    ),
    workflowExecutionTimedOutEventAttributes: t.Optional(
      t.Intersect([WorkflowExecutionTimedOutEventAttributesSchema, t.Unknown()]),
    ),
    workflowExecutionCanceledEventAttributes: t.Optional(
      t.Intersect([WorkflowExecutionCanceledEventAttributesSchema, t.Unknown()]),
    ),
    cancelWorkflowExecutionFailedEventAttributes: t.Optional(
      t.Intersect([CancelWorkflowExecutionFailedEventAttributesSchema, t.Unknown()]),
    ),
    workflowExecutionContinuedAsNewEventAttributes: t.Optional(
      t.Intersect([WorkflowExecutionContinuedAsNewEventAttributesSchema, t.Unknown()]),
    ),
    continueAsNewWorkflowExecutionFailedEventAttributes: t.Optional(
      t.Intersect([ContinueAsNewWorkflowExecutionFailedEventAttributesSchema, t.Unknown()]),
    ),
    workflowExecutionTerminatedEventAttributes: t.Optional(
      t.Intersect([WorkflowExecutionTerminatedEventAttributesSchema, t.Unknown()]),
    ),
    workflowExecutionCancelRequestedEventAttributes: t.Optional(
      t.Intersect([WorkflowExecutionCancelRequestedEventAttributesSchema, t.Unknown()]),
    ),
    decisionTaskScheduledEventAttributes: t.Optional(
      t.Intersect([DecisionTaskScheduledEventAttributesSchema, t.Unknown()]),
    ),
    decisionTaskStartedEventAttributes: t.Optional(
      t.Intersect([DecisionTaskStartedEventAttributesSchema, t.Unknown()]),
    ),
    decisionTaskCompletedEventAttributes: t.Optional(
      t.Intersect([DecisionTaskCompletedEventAttributesSchema, t.Unknown()]),
    ),
    decisionTaskTimedOutEventAttributes: t.Optional(
      t.Intersect([DecisionTaskTimedOutEventAttributesSchema, t.Unknown()]),
    ),
    activityTaskScheduledEventAttributes: t.Optional(
      t.Intersect([ActivityTaskScheduledEventAttributesSchema, t.Unknown()]),
    ),
    activityTaskStartedEventAttributes: t.Optional(
      t.Intersect([ActivityTaskStartedEventAttributesSchema, t.Unknown()]),
    ),
    activityTaskCompletedEventAttributes: t.Optional(
      t.Intersect([ActivityTaskCompletedEventAttributesSchema, t.Unknown()]),
    ),
    activityTaskFailedEventAttributes: t.Optional(
      t.Intersect([ActivityTaskFailedEventAttributesSchema, t.Unknown()]),
    ),
    activityTaskTimedOutEventAttributes: t.Optional(
      t.Intersect([ActivityTaskTimedOutEventAttributesSchema, t.Unknown()]),
    ),
    activityTaskCanceledEventAttributes: t.Optional(
      t.Intersect([ActivityTaskCanceledEventAttributesSchema, t.Unknown()]),
    ),
    activityTaskCancelRequestedEventAttributes: t.Optional(
      t.Intersect([ActivityTaskCancelRequestedEventAttributesSchema, t.Unknown()]),
    ),
    workflowExecutionSignaledEventAttributes: t.Optional(
      t.Intersect([WorkflowExecutionSignaledEventAttributesSchema, t.Unknown()]),
    ),
    markerRecordedEventAttributes: t.Optional(
      t.Intersect([MarkerRecordedEventAttributesSchema, t.Unknown()]),
    ),
    recordMarkerFailedEventAttributes: t.Optional(
      t.Intersect([RecordMarkerFailedEventAttributesSchema, t.Unknown()]),
    ),
    timerStartedEventAttributes: t.Optional(
      t.Intersect([TimerStartedEventAttributesSchema, t.Unknown()]),
    ),
    timerFiredEventAttributes: t.Optional(
      t.Intersect([TimerFiredEventAttributesSchema, t.Unknown()]),
    ),
    timerCanceledEventAttributes: t.Optional(
      t.Intersect([TimerCanceledEventAttributesSchema, t.Unknown()]),
    ),
    startChildWorkflowExecutionInitiatedEventAttributes: t.Optional(
      t.Intersect([StartChildWorkflowExecutionInitiatedEventAttributesSchema, t.Unknown()]),
    ),
    childWorkflowExecutionStartedEventAttributes: t.Optional(
      t.Intersect([ChildWorkflowExecutionStartedEventAttributesSchema, t.Unknown()]),
    ),
    childWorkflowExecutionCompletedEventAttributes: t.Optional(
      t.Intersect([ChildWorkflowExecutionCompletedEventAttributesSchema, t.Unknown()]),
    ),
    childWorkflowExecutionFailedEventAttributes: t.Optional(
      t.Intersect([ChildWorkflowExecutionFailedEventAttributesSchema, t.Unknown()]),
    ),
    childWorkflowExecutionTimedOutEventAttributes: t.Optional(
      t.Intersect([ChildWorkflowExecutionTimedOutEventAttributesSchema, t.Unknown()]),
    ),
    childWorkflowExecutionCanceledEventAttributes: t.Optional(
      t.Intersect([ChildWorkflowExecutionCanceledEventAttributesSchema, t.Unknown()]),
    ),
    childWorkflowExecutionTerminatedEventAttributes: t.Optional(
      t.Intersect([ChildWorkflowExecutionTerminatedEventAttributesSchema, t.Unknown()]),
    ),
    signalExternalWorkflowExecutionInitiatedEventAttributes: t.Optional(
      t.Intersect([SignalExternalWorkflowExecutionInitiatedEventAttributesSchema, t.Unknown()]),
    ),
    externalWorkflowExecutionSignaledEventAttributes: t.Optional(
      t.Intersect([ExternalWorkflowExecutionSignaledEventAttributesSchema, t.Unknown()]),
    ),
    signalExternalWorkflowExecutionFailedEventAttributes: t.Optional(
      t.Intersect([SignalExternalWorkflowExecutionFailedEventAttributesSchema, t.Unknown()]),
    ),
    externalWorkflowExecutionCancelRequestedEventAttributes: t.Optional(
      t.Intersect([ExternalWorkflowExecutionCancelRequestedEventAttributesSchema, t.Unknown()]),
    ),
    requestCancelExternalWorkflowExecutionInitiatedEventAttributes: t.Optional(
      t.Intersect([
        RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema,
        t.Unknown(),
      ]),
    ),
    requestCancelExternalWorkflowExecutionFailedEventAttributes: t.Optional(
      t.Intersect([RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema, t.Unknown()]),
    ),
    scheduleActivityTaskFailedEventAttributes: t.Optional(
      t.Intersect([ScheduleActivityTaskFailedEventAttributesSchema, t.Unknown()]),
    ),
    requestCancelActivityTaskFailedEventAttributes: t.Optional(
      t.Intersect([RequestCancelActivityTaskFailedEventAttributesSchema, t.Unknown()]),
    ),
    startTimerFailedEventAttributes: t.Optional(
      t.Intersect([StartTimerFailedEventAttributesSchema, t.Unknown()]),
    ),
    cancelTimerFailedEventAttributes: t.Optional(
      t.Intersect([CancelTimerFailedEventAttributesSchema, t.Unknown()]),
    ),
    startChildWorkflowExecutionFailedEventAttributes: t.Optional(
      t.Intersect([StartChildWorkflowExecutionFailedEventAttributesSchema, t.Unknown()]),
    ),
    lambdaFunctionScheduledEventAttributes: t.Optional(
      t.Intersect([LambdaFunctionScheduledEventAttributesSchema, t.Unknown()]),
    ),
    lambdaFunctionStartedEventAttributes: t.Optional(
      t.Intersect([LambdaFunctionStartedEventAttributesSchema, t.Unknown()]),
    ),
    lambdaFunctionCompletedEventAttributes: t.Optional(
      t.Intersect([LambdaFunctionCompletedEventAttributesSchema, t.Unknown()]),
    ),
    lambdaFunctionFailedEventAttributes: t.Optional(
      t.Intersect([LambdaFunctionFailedEventAttributesSchema, t.Unknown()]),
    ),
    lambdaFunctionTimedOutEventAttributes: t.Optional(
      t.Intersect([LambdaFunctionTimedOutEventAttributesSchema, t.Unknown()]),
    ),
    scheduleLambdaFunctionFailedEventAttributes: t.Optional(
      t.Intersect([ScheduleLambdaFunctionFailedEventAttributesSchema, t.Unknown()]),
    ),
    startLambdaFunctionFailedEventAttributes: t.Optional(
      t.Intersect([StartLambdaFunctionFailedEventAttributesSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "<p>Event within a workflow execution. A history event can be one of these types:</p> <ul> <li> <p> <code>ActivityTaskCancelRequested</code> – A <code>RequestCancelActivityTask</code> decision was received by the system.</p> </li> <li> <p> <code>ActivityTaskCanceled</code> – The activity task was successfully canceled.</p> </li> <li> <p> <code>ActivityTaskCompleted</code> – An activity worker successfully completed an activity task by calling <a>RespondActivityTaskCompleted</a>.</p> </li> <li> <p> <code>ActivityTaskFailed</code> – An activity worker failed an activity task by calling <a>RespondActivityTaskFailed</a>.</p> </li> <li> <p> <code>ActivityTaskScheduled</code> – An activity task was scheduled for execution.</p> </li> <li> <p> <code>ActivityTaskStarted</code> – The scheduled activity task was dispatched to a worker.</p> </li> <li> <p> <code>ActivityTaskTimedOut</code> – The activity task timed out.</p> </li> <li> <p> <code>CancelTimerFailed</code> – Failed to process CancelTimer decision. This happens when the decision isn't configured properly, for example no timer exists with the specified timer Id.</p> </li> <li> <p> <code>CancelWorkflowExecutionFailed</code> – A request to cancel a workflow execution failed.</p> </li> <li> <p> <code>ChildWorkflowExecutionCanceled</code> – A child workflow execution, started by this workflow execution, was canceled and closed.</p> </li> <li> <p> <code>ChildWorkflowExecutionCompleted</code> – A child workflow execution, started by this workflow execution, completed successfully and was closed.</p> </li> <li> <p> <code>ChildWorkflowExecutionFailed</code> – A child workflow execution, started by this workflow execution, failed to complete successfully and was closed.</p> </li> <li> <p> <code>ChildWorkflowExecutionStarted</code> – A child workflow execution was successfully started.</p> </li> <li> <p> <code>ChildWorkflowExecutionTerminated</code> – A child workflow execution, started by this workflow execution, was terminated.</p> </li> <li> <p> <code>ChildWorkflowExecutionTimedOut</code> – A child workflow execution, started by this workflow execution, timed out and was closed.</p> </li> <li> <p> <code>CompleteWorkflowExecutionFailed</code> – The workflow execution failed to complete.</p> </li> <li> <p> <code>ContinueAsNewWorkflowExecutionFailed</code> – The workflow execution failed to complete after being continued as a new workflow execution.</p> </li> <li> <p> <code>DecisionTaskCompleted</code> – The decider successfully completed a decision task by calling <a>RespondDecisionTaskCompleted</a>.</p> </li> <li> <p> <code>DecisionTaskScheduled</code> – A decision task was scheduled for the workflow execution.</p> </li> <li> <p> <code>DecisionTaskStarted</code> – The decision task was dispatched to a decider.</p> </li> <li> <p> <code>DecisionTaskTimedOut</code> – The decision task timed out.</p> </li> <li> <p> <code>ExternalWorkflowExecutionCancelRequested</code> – Request to cancel an external workflow execution was successfully delivered to the target execution.</p> </li> <li> <p> <code>ExternalWorkflowExecutionSignaled</code> – A signal, requested by this workflow execution, was successfully delivered to the target external workflow execution.</p> </li> <li> <p> <code>FailWorkflowExecutionFailed</code> – A request to mark a workflow execution as failed, itself failed.</p> </li> <li> <p> <code>MarkerRecorded</code> – A marker was recorded in the workflow history as the result of a <code>RecordMarker</code> decision.</p> </li> <li> <p> <code>RecordMarkerFailed</code> – A <code>RecordMarker</code> decision was returned as failed.</p> </li> <li> <p> <code>RequestCancelActivityTaskFailed</code> – Failed to process RequestCancelActivityTask decision. This happens when the decision isn't configured properly.</p> </li> <li> <p> <code>RequestCancelExternalWorkflowExecutionFailed</code> – Request to cancel an external workflow execution failed.</p> </li> <li> <p> <code>RequestCancelExternalWorkflowExecutionInitiated</code> – A request was made to request the cancellation of an external workflow execution.</p> </li> <li> <p> <code>ScheduleActivityTaskFailed</code> – Failed to process ScheduleActivityTask decision. This happens when the decision isn't configured properly, for example the activity type specified isn't registered.</p> </li> <li> <p> <code>SignalExternalWorkflowExecutionFailed</code> – The request to signal an external workflow execution failed.</p> </li> <li> <p> <code>SignalExternalWorkflowExecutionInitiated</code> – A request to signal an external workflow was made.</p> </li> <li> <p> <code>StartActivityTaskFailed</code> – A scheduled activity task failed to start.</p> </li> <li> <p> <code>StartChildWorkflowExecutionFailed</code> – Failed to process StartChildWorkflowExecution decision. This happens when the decision isn't configured properly, for example the workflow type specified isn't registered.</p> </li> <li> <p> <code>StartChildWorkflowExecutionInitiated</code> – A request was made to start a child workflow execution.</p> </li> <li> <p> <code>StartTimerFailed</code> – Failed to process StartTimer decision. This happens when the decision isn't configured properly, for example a timer already exists with the specified timer Id.</p> </li> <li> <p> <code>TimerCanceled</code> – A timer, previously started for this workflow execution, was successfully canceled.</p> </li> <li> <p> <code>TimerFired</code> – A timer, previously started for this workflow execution, fired.</p> </li> <li> <p> <code>TimerStarted</code> – A timer was started for the workflow execution due to a <code>StartTimer</code> decision.</p> </li> <li> <p> <code>WorkflowExecutionCancelRequested</code> – A request to cancel this workflow execution was made.</p> </li> <li> <p> <code>WorkflowExecutionCanceled</code> – The workflow execution was successfully canceled and closed.</p> </li> <li> <p> <code>WorkflowExecutionCompleted</code> – The workflow execution was closed due to successful completion.</p> </li> <li> <p> <code>WorkflowExecutionContinuedAsNew</code> – The workflow execution was closed and a new execution of the same type was created with the same workflowId.</p> </li> <li> <p> <code>WorkflowExecutionFailed</code> – The workflow execution closed due to a failure.</p> </li> <li> <p> <code>WorkflowExecutionSignaled</code> – An external signal was received for the workflow execution.</p> </li> <li> <p> <code>WorkflowExecutionStarted</code> – The workflow execution was started.</p> </li> <li> <p> <code>WorkflowExecutionTerminated</code> – The workflow execution was terminated.</p> </li> <li> <p> <code>WorkflowExecutionTimedOut</code> – The workflow execution was closed because a time out was exceeded.</p> </li> </ul>",
  },
)

export const HistoryEventListSchema = t.Array(HistoryEventSchema)

export const PageTokenSchema = t.String({ maxLength: 2048 })

export const HistorySchema = t.Object(
  {
    events: t.Intersect([HistoryEventListSchema, t.Unknown()]),
    nextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
  },
  {
    description:
      'Paginated representation of a workflow history for a workflow execution. This is the up to date, complete and authoritative record of the events related to all tasks and events in the life of the workflow execution.',
  },
)

export const PageSizeSchema = t.Integer({ minimum: 0, maximum: 1000 })

export const ReverseOrderSchema = t.Boolean()

export const GetWorkflowExecutionHistoryInputSchema = t.Object(
  {
    domain: t.Intersect([DomainNameSchema, t.Unknown()]),
    execution: t.Intersect([WorkflowExecutionSchema, t.Unknown()]),
    nextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
    maximumPageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    reverseOrder: t.Optional(t.Intersect([ReverseOrderSchema, t.Unknown()])),
  },
  { title: 'GetWorkflowExecutionHistoryInput' },
)

export const ActivityTypeInfoListSchema = t.Array(ActivityTypeInfoSchema)

export const ActivityTypeInfosSchema = t.Object(
  {
    typeInfos: t.Intersect([ActivityTypeInfoListSchema, t.Unknown()]),
    nextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
  },
  { description: 'Contains a paginated list of activity type information structures.' },
)

export const ListActivityTypesInputSchema = t.Object(
  {
    domain: t.Intersect([DomainNameSchema, t.Unknown()]),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    registrationStatus: t.Intersect([RegistrationStatusSchema, t.Unknown()]),
    nextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
    maximumPageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    reverseOrder: t.Optional(t.Intersect([ReverseOrderSchema, t.Unknown()])),
  },
  { title: 'ListActivityTypesInput' },
)

export const WorkflowExecutionInfoListSchema = t.Array(WorkflowExecutionInfoSchema)

export const WorkflowExecutionInfosSchema = t.Object(
  {
    executionInfos: t.Intersect([WorkflowExecutionInfoListSchema, t.Unknown()]),
    nextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
  },
  { description: 'Contains a paginated list of information about workflow executions.' },
)

export const ListClosedWorkflowExecutionsInputSchema = t.Object(
  {
    domain: t.Intersect([DomainNameSchema, t.Unknown()]),
    startTimeFilter: t.Optional(t.Intersect([ExecutionTimeFilterSchema, t.Unknown()])),
    closeTimeFilter: t.Optional(t.Intersect([ExecutionTimeFilterSchema, t.Unknown()])),
    executionFilter: t.Optional(t.Intersect([WorkflowExecutionFilterSchema, t.Unknown()])),
    closeStatusFilter: t.Optional(t.Intersect([CloseStatusFilterSchema, t.Unknown()])),
    typeFilter: t.Optional(t.Intersect([WorkflowTypeFilterSchema, t.Unknown()])),
    tagFilter: t.Optional(t.Intersect([TagFilterSchema, t.Unknown()])),
    nextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
    maximumPageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    reverseOrder: t.Optional(t.Intersect([ReverseOrderSchema, t.Unknown()])),
  },
  { title: 'ListClosedWorkflowExecutionsInput' },
)

export const DomainInfoListSchema = t.Array(DomainInfoSchema)

export const DomainInfosSchema = t.Object(
  {
    domainInfos: t.Intersect([DomainInfoListSchema, t.Unknown()]),
    nextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
  },
  { description: 'Contains a paginated collection of DomainInfo structures.' },
)

export const ListDomainsInputSchema = t.Object(
  {
    nextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
    registrationStatus: t.Intersect([RegistrationStatusSchema, t.Unknown()]),
    maximumPageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    reverseOrder: t.Optional(t.Intersect([ReverseOrderSchema, t.Unknown()])),
  },
  { title: 'ListDomainsInput' },
)

export const ListOpenWorkflowExecutionsInputSchema = t.Object(
  {
    domain: t.Intersect([DomainNameSchema, t.Unknown()]),
    startTimeFilter: t.Intersect([ExecutionTimeFilterSchema, t.Unknown()]),
    typeFilter: t.Optional(t.Intersect([WorkflowTypeFilterSchema, t.Unknown()])),
    tagFilter: t.Optional(t.Intersect([TagFilterSchema, t.Unknown()])),
    nextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
    maximumPageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    reverseOrder: t.Optional(t.Intersect([ReverseOrderSchema, t.Unknown()])),
    executionFilter: t.Optional(t.Intersect([WorkflowExecutionFilterSchema, t.Unknown()])),
  },
  { title: 'ListOpenWorkflowExecutionsInput' },
)

export const ResourceTagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const ResourceTagValueSchema = t.String({ maxLength: 256 })

export const ResourceTagSchema = t.Object(
  {
    key: t.Intersect([ResourceTagKeySchema, t.Unknown()]),
    value: t.Optional(t.Intersect([ResourceTagValueSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Tags are key-value pairs that can be associated with Amazon SWF state machines and activities.</p> <p>Tags may only contain unicode letters, digits, whitespace, or these symbols: <code>_ . : / = + - @</code>.</p>',
  },
)

export const ResourceTagListSchema = t.Array(ResourceTagSchema)

export const ListTagsForResourceOutputSchema = t.Object({
  tags: t.Optional(t.Intersect([ResourceTagListSchema, t.Unknown()])),
})

export const ListTagsForResourceInputSchema = t.Object(
  { resourceArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceInput' },
)

export const LimitExceededFaultSchema = t.Unknown()

export const WorkflowTypeInfoListSchema = t.Array(WorkflowTypeInfoSchema)

export const WorkflowTypeInfosSchema = t.Object(
  {
    typeInfos: t.Intersect([WorkflowTypeInfoListSchema, t.Unknown()]),
    nextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
  },
  { description: 'Contains a paginated list of information structures about workflow types.' },
)

export const ListWorkflowTypesInputSchema = t.Object(
  {
    domain: t.Intersect([DomainNameSchema, t.Unknown()]),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    registrationStatus: t.Intersect([RegistrationStatusSchema, t.Unknown()]),
    nextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
    maximumPageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    reverseOrder: t.Optional(t.Intersect([ReverseOrderSchema, t.Unknown()])),
  },
  { title: 'ListWorkflowTypesInput' },
)

export const TaskTokenSchema = t.String({ minLength: 1, maxLength: 1024 })

export const ActivityTaskSchema = t.Object(
  {
    taskToken: t.Intersect([TaskTokenSchema, t.Unknown()]),
    activityId: t.Intersect([ActivityIdSchema, t.Unknown()]),
    startedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    workflowExecution: t.Intersect([WorkflowExecutionSchema, t.Unknown()]),
    activityType: t.Intersect([ActivityTypeSchema, t.Unknown()]),
    input: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
  },
  { description: 'Unit of work sent to an activity worker.' },
)

export const PollForActivityTaskInputSchema = t.Object(
  {
    domain: t.Intersect([DomainNameSchema, t.Unknown()]),
    taskList: t.Intersect([TaskListSchema, t.Unknown()]),
    identity: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])),
  },
  { title: 'PollForActivityTaskInput' },
)

export const DecisionTaskSchema = t.Object(
  {
    taskToken: t.Intersect([TaskTokenSchema, t.Unknown()]),
    startedEventId: t.Intersect([EventIdSchema, t.Unknown()]),
    workflowExecution: t.Intersect([WorkflowExecutionSchema, t.Unknown()]),
    workflowType: t.Intersect([WorkflowTypeSchema, t.Unknown()]),
    events: t.Intersect([HistoryEventListSchema, t.Unknown()]),
    nextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
    previousStartedEventId: t.Optional(t.Intersect([EventIdSchema, t.Unknown()])),
  },
  {
    description:
      'A structure that represents a decision task. Decision tasks are sent to deciders in order for them to make decisions.',
  },
)

export const PollForDecisionTaskInputSchema = t.Object(
  {
    domain: t.Intersect([DomainNameSchema, t.Unknown()]),
    taskList: t.Intersect([TaskListSchema, t.Unknown()]),
    identity: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])),
    nextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
    maximumPageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    reverseOrder: t.Optional(t.Intersect([ReverseOrderSchema, t.Unknown()])),
  },
  { title: 'PollForDecisionTaskInput' },
)

export const ActivityTaskStatusSchema = t.Object(
  { cancelRequested: t.Intersect([CanceledSchema, t.Unknown()]) },
  { description: 'Status information about an activity task.' },
)

export const RecordActivityTaskHeartbeatInputSchema = t.Object(
  {
    taskToken: t.Intersect([TaskTokenSchema, t.Unknown()]),
    details: t.Optional(t.Intersect([LimitedDataSchema, t.Unknown()])),
  },
  { title: 'RecordActivityTaskHeartbeatInput' },
)

export const RegisterActivityTypeInputSchema = t.Object(
  {
    domain: t.Intersect([DomainNameSchema, t.Unknown()]),
    name: t.Intersect([NameSchema, t.Unknown()]),
    version: t.Intersect([VersionSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    defaultTaskStartToCloseTimeout: t.Optional(
      t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()]),
    ),
    defaultTaskHeartbeatTimeout: t.Optional(
      t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()]),
    ),
    defaultTaskList: t.Optional(t.Intersect([TaskListSchema, t.Unknown()])),
    defaultTaskPriority: t.Optional(t.Intersect([TaskPrioritySchema, t.Unknown()])),
    defaultTaskScheduleToStartTimeout: t.Optional(
      t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()]),
    ),
    defaultTaskScheduleToCloseTimeout: t.Optional(
      t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()]),
    ),
  },
  { title: 'RegisterActivityTypeInput' },
)

export const TypeAlreadyExistsFaultSchema = t.Unknown()

export const RegisterDomainInputSchema = t.Object(
  {
    name: t.Intersect([DomainNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    workflowExecutionRetentionPeriodInDays: t.Intersect([DurationInDaysSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([ResourceTagListSchema, t.Unknown()])),
  },
  { title: 'RegisterDomainInput' },
)

export const DomainAlreadyExistsFaultSchema = t.Unknown()

export const TooManyTagsFaultSchema = t.Unknown()

export const RegisterWorkflowTypeInputSchema = t.Object(
  {
    domain: t.Intersect([DomainNameSchema, t.Unknown()]),
    name: t.Intersect([NameSchema, t.Unknown()]),
    version: t.Intersect([VersionSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    defaultTaskStartToCloseTimeout: t.Optional(
      t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()]),
    ),
    defaultExecutionStartToCloseTimeout: t.Optional(
      t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()]),
    ),
    defaultTaskList: t.Optional(t.Intersect([TaskListSchema, t.Unknown()])),
    defaultTaskPriority: t.Optional(t.Intersect([TaskPrioritySchema, t.Unknown()])),
    defaultChildPolicy: t.Optional(t.Intersect([ChildPolicySchema, t.Unknown()])),
    defaultLambdaRole: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { title: 'RegisterWorkflowTypeInput' },
)

export const RequestCancelWorkflowExecutionInputSchema = t.Object(
  {
    domain: t.Intersect([DomainNameSchema, t.Unknown()]),
    workflowId: t.Intersect([WorkflowIdSchema, t.Unknown()]),
    runId: t.Optional(t.Intersect([WorkflowRunIdOptionalSchema, t.Unknown()])),
  },
  { title: 'RequestCancelWorkflowExecutionInput' },
)

export const RespondActivityTaskCanceledInputSchema = t.Object(
  {
    taskToken: t.Intersect([TaskTokenSchema, t.Unknown()]),
    details: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
  },
  { title: 'RespondActivityTaskCanceledInput' },
)

export const RespondActivityTaskCompletedInputSchema = t.Object(
  {
    taskToken: t.Intersect([TaskTokenSchema, t.Unknown()]),
    result: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
  },
  { title: 'RespondActivityTaskCompletedInput' },
)

export const RespondActivityTaskFailedInputSchema = t.Object(
  {
    taskToken: t.Intersect([TaskTokenSchema, t.Unknown()]),
    reason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    details: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
  },
  { title: 'RespondActivityTaskFailedInput' },
)

export const DecisionTypeSchema = t.UnionEnum(
  [
    'ScheduleActivityTask',
    'RequestCancelActivityTask',
    'CompleteWorkflowExecution',
    'FailWorkflowExecution',
    'CancelWorkflowExecution',
    'ContinueAsNewWorkflowExecution',
    'RecordMarker',
    'StartTimer',
    'CancelTimer',
    'SignalExternalWorkflowExecution',
    'RequestCancelExternalWorkflowExecution',
    'StartChildWorkflowExecution',
    'ScheduleLambdaFunction',
  ],
  { default: undefined },
)

export const ScheduleActivityTaskDecisionAttributesSchema = t.Object(
  {
    activityType: t.Intersect([ActivityTypeSchema, t.Unknown()]),
    activityId: t.Intersect([ActivityIdSchema, t.Unknown()]),
    control: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    input: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    scheduleToCloseTimeout: t.Optional(t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()])),
    taskList: t.Optional(t.Intersect([TaskListSchema, t.Unknown()])),
    taskPriority: t.Optional(t.Intersect([TaskPrioritySchema, t.Unknown()])),
    scheduleToStartTimeout: t.Optional(t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()])),
    startToCloseTimeout: t.Optional(t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()])),
    heartbeatTimeout: t.Optional(t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Provides the details of the <code>ScheduleActivityTask</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>Constrain the following parameters by using a <code>Condition</code> element with the appropriate keys.</p> <ul> <li> <p> <code>activityType.name</code> – String constraint. The key is <code>swf:activityType.name</code>.</p> </li> <li> <p> <code>activityType.version</code> – String constraint. The key is <code>swf:activityType.version</code>.</p> </li> <li> <p> <code>taskList</code> – String constraint. The key is <code>swf:taskList.name</code>.</p> </li> </ul> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  },
)

export const RequestCancelActivityTaskDecisionAttributesSchema = t.Object(
  { activityId: t.Intersect([ActivityIdSchema, t.Unknown()]) },
  {
    description:
      "<p>Provides the details of the <code>RequestCancelActivityTask</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  },
)

export const CompleteWorkflowExecutionDecisionAttributesSchema = t.Object(
  { result: t.Optional(t.Intersect([DataSchema, t.Unknown()])) },
  {
    description:
      "<p>Provides the details of the <code>CompleteWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  },
)

export const FailWorkflowExecutionDecisionAttributesSchema = t.Object(
  {
    reason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    details: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Provides the details of the <code>FailWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  },
)

export const CancelWorkflowExecutionDecisionAttributesSchema = t.Object(
  { details: t.Optional(t.Intersect([DataSchema, t.Unknown()])) },
  {
    description:
      "<p>Provides the details of the <code>CancelWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  },
)

export const ContinueAsNewWorkflowExecutionDecisionAttributesSchema = t.Object(
  {
    input: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    executionStartToCloseTimeout: t.Optional(
      t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()]),
    ),
    taskList: t.Optional(t.Intersect([TaskListSchema, t.Unknown()])),
    taskPriority: t.Optional(t.Intersect([TaskPrioritySchema, t.Unknown()])),
    taskStartToCloseTimeout: t.Optional(
      t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()]),
    ),
    childPolicy: t.Optional(t.Intersect([ChildPolicySchema, t.Unknown()])),
    tagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    workflowTypeVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    lambdaRole: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Provides the details of the <code>ContinueAsNewWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>Constrain the following parameters by using a <code>Condition</code> element with the appropriate keys.</p> <ul> <li> <p> <code>tag</code> – A tag used to identify the workflow execution</p> </li> <li> <p> <code>taskList</code> – String constraint. The key is <code>swf:taskList.name</code>.</p> </li> <li> <p> <code>workflowType.version</code> – String constraint. The key is <code>swf:workflowType.version</code>.</p> </li> </ul> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  },
)

export const RecordMarkerDecisionAttributesSchema = t.Object(
  {
    markerName: t.Intersect([MarkerNameSchema, t.Unknown()]),
    details: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Provides the details of the <code>RecordMarker</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  },
)

export const StartTimerDecisionAttributesSchema = t.Object(
  {
    timerId: t.Intersect([TimerIdSchema, t.Unknown()]),
    control: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    startToFireTimeout: t.Intersect([DurationInSecondsSchema, t.Unknown()]),
  },
  {
    description:
      "<p>Provides the details of the <code>StartTimer</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  },
)

export const CancelTimerDecisionAttributesSchema = t.Object(
  { timerId: t.Intersect([TimerIdSchema, t.Unknown()]) },
  {
    description:
      "<p>Provides the details of the <code>CancelTimer</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  },
)

export const SignalExternalWorkflowExecutionDecisionAttributesSchema = t.Object(
  {
    workflowId: t.Intersect([WorkflowIdSchema, t.Unknown()]),
    runId: t.Optional(t.Intersect([WorkflowRunIdOptionalSchema, t.Unknown()])),
    signalName: t.Intersect([SignalNameSchema, t.Unknown()]),
    input: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    control: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Provides the details of the <code>SignalExternalWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  },
)

export const RequestCancelExternalWorkflowExecutionDecisionAttributesSchema = t.Object(
  {
    workflowId: t.Intersect([WorkflowIdSchema, t.Unknown()]),
    runId: t.Optional(t.Intersect([WorkflowRunIdOptionalSchema, t.Unknown()])),
    control: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Provides the details of the <code>RequestCancelExternalWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  },
)

export const StartChildWorkflowExecutionDecisionAttributesSchema = t.Object(
  {
    workflowType: t.Intersect([WorkflowTypeSchema, t.Unknown()]),
    workflowId: t.Intersect([WorkflowIdSchema, t.Unknown()]),
    control: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    input: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    executionStartToCloseTimeout: t.Optional(
      t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()]),
    ),
    taskList: t.Optional(t.Intersect([TaskListSchema, t.Unknown()])),
    taskPriority: t.Optional(t.Intersect([TaskPrioritySchema, t.Unknown()])),
    taskStartToCloseTimeout: t.Optional(
      t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()]),
    ),
    childPolicy: t.Optional(t.Intersect([ChildPolicySchema, t.Unknown()])),
    tagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    lambdaRole: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Provides the details of the <code>StartChildWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision\'s access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>Constrain the following parameters by using a <code>Condition</code> element with the appropriate keys.</p> <ul> <li> <p> <code>tagList.member.N</code> – The key is "swf:tagList.N" where N is the tag number from 0 to 4, inclusive.</p> </li> <li> <p> <code>taskList</code> – String constraint. The key is <code>swf:taskList.name</code>.</p> </li> <li> <p> <code>workflowType.name</code> – String constraint. The key is <code>swf:workflowType.name</code>.</p> </li> <li> <p> <code>workflowType.version</code> – String constraint. The key is <code>swf:workflowType.version</code>.</p> </li> </ul> </li> </ul> <p>If the caller doesn\'t have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute\'s <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
  },
)

export const ScheduleLambdaFunctionDecisionAttributesSchema = t.Object(
  {
    id: t.Intersect([FunctionIdSchema, t.Unknown()]),
    name: t.Intersect([FunctionNameSchema, t.Unknown()]),
    control: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    input: t.Optional(t.Intersect([FunctionInputSchema, t.Unknown()])),
    startToCloseTimeout: t.Optional(t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()])),
  },
  {
    description:
      'Decision attributes specified in <code>scheduleLambdaFunctionDecisionAttributes</code> within the list of decisions <code>decisions</code> passed to <a>RespondDecisionTaskCompleted</a>.',
  },
)

export const DecisionSchema = t.Object(
  {
    decisionType: t.Intersect([DecisionTypeSchema, t.Unknown()]),
    scheduleActivityTaskDecisionAttributes: t.Optional(
      t.Intersect([ScheduleActivityTaskDecisionAttributesSchema, t.Unknown()]),
    ),
    requestCancelActivityTaskDecisionAttributes: t.Optional(
      t.Intersect([RequestCancelActivityTaskDecisionAttributesSchema, t.Unknown()]),
    ),
    completeWorkflowExecutionDecisionAttributes: t.Optional(
      t.Intersect([CompleteWorkflowExecutionDecisionAttributesSchema, t.Unknown()]),
    ),
    failWorkflowExecutionDecisionAttributes: t.Optional(
      t.Intersect([FailWorkflowExecutionDecisionAttributesSchema, t.Unknown()]),
    ),
    cancelWorkflowExecutionDecisionAttributes: t.Optional(
      t.Intersect([CancelWorkflowExecutionDecisionAttributesSchema, t.Unknown()]),
    ),
    continueAsNewWorkflowExecutionDecisionAttributes: t.Optional(
      t.Intersect([ContinueAsNewWorkflowExecutionDecisionAttributesSchema, t.Unknown()]),
    ),
    recordMarkerDecisionAttributes: t.Optional(
      t.Intersect([RecordMarkerDecisionAttributesSchema, t.Unknown()]),
    ),
    startTimerDecisionAttributes: t.Optional(
      t.Intersect([StartTimerDecisionAttributesSchema, t.Unknown()]),
    ),
    cancelTimerDecisionAttributes: t.Optional(
      t.Intersect([CancelTimerDecisionAttributesSchema, t.Unknown()]),
    ),
    signalExternalWorkflowExecutionDecisionAttributes: t.Optional(
      t.Intersect([SignalExternalWorkflowExecutionDecisionAttributesSchema, t.Unknown()]),
    ),
    requestCancelExternalWorkflowExecutionDecisionAttributes: t.Optional(
      t.Intersect([RequestCancelExternalWorkflowExecutionDecisionAttributesSchema, t.Unknown()]),
    ),
    startChildWorkflowExecutionDecisionAttributes: t.Optional(
      t.Intersect([StartChildWorkflowExecutionDecisionAttributesSchema, t.Unknown()]),
    ),
    scheduleLambdaFunctionDecisionAttributes: t.Optional(
      t.Intersect([ScheduleLambdaFunctionDecisionAttributesSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "<p>Specifies a decision made by the decider. A decision can be one of these types:</p> <ul> <li> <p> <code>CancelTimer</code> – Cancels a previously started timer and records a <code>TimerCanceled</code> event in the history.</p> </li> <li> <p> <code>CancelWorkflowExecution</code> – Closes the workflow execution and records a <code>WorkflowExecutionCanceled</code> event in the history.</p> </li> <li> <p> <code>CompleteWorkflowExecution</code> – Closes the workflow execution and records a <code>WorkflowExecutionCompleted</code> event in the history .</p> </li> <li> <p> <code>ContinueAsNewWorkflowExecution</code> – Closes the workflow execution and starts a new workflow execution of the same type using the same workflow ID and a unique run Id. A <code>WorkflowExecutionContinuedAsNew</code> event is recorded in the history.</p> </li> <li> <p> <code>FailWorkflowExecution</code> – Closes the workflow execution and records a <code>WorkflowExecutionFailed</code> event in the history.</p> </li> <li> <p> <code>RecordMarker</code> – Records a <code>MarkerRecorded</code> event in the history. Markers can be used for adding custom information in the history for instance to let deciders know that they don't need to look at the history beyond the marker event.</p> </li> <li> <p> <code>RequestCancelActivityTask</code> – Attempts to cancel a previously scheduled activity task. If the activity task was scheduled but has not been assigned to a worker, then it is canceled. If the activity task was already assigned to a worker, then the worker is informed that cancellation has been requested in the response to <a>RecordActivityTaskHeartbeat</a>.</p> </li> <li> <p> <code>RequestCancelExternalWorkflowExecution</code> – Requests that a request be made to cancel the specified external workflow execution and records a <code>RequestCancelExternalWorkflowExecutionInitiated</code> event in the history.</p> </li> <li> <p> <code>ScheduleActivityTask</code> – Schedules an activity task.</p> </li> <li> <p> <code>SignalExternalWorkflowExecution</code> – Requests a signal to be delivered to the specified external workflow execution and records a <code>SignalExternalWorkflowExecutionInitiated</code> event in the history.</p> </li> <li> <p> <code>StartChildWorkflowExecution</code> – Requests that a child workflow execution be started and records a <code>StartChildWorkflowExecutionInitiated</code> event in the history. The child workflow execution is a separate workflow execution with its own history.</p> </li> <li> <p> <code>StartTimer</code> – Starts a timer for this workflow execution and records a <code>TimerStarted</code> event in the history. This timer fires after the specified delay and record a <code>TimerFired</code> event.</p> </li> </ul> <p> <b>Access Control</b> </p> <p>If you grant permission to use <code>RespondDecisionTaskCompleted</code>, you can use IAM policies to express permissions for the list of decisions returned by this action as if they were members of the API. Treating decisions as a pseudo API maintains a uniform conceptual model and helps keep policies readable. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> <p> <b>Decision Failure</b> </p> <p>Decisions can fail for several reasons</p> <ul> <li> <p>The ordering of decisions should follow a logical flow. Some decisions might not make sense in the current context of the workflow execution and therefore fails.</p> </li> <li> <p>A limit on your account was reached.</p> </li> <li> <p>The decision lacks sufficient permissions.</p> </li> </ul> <p>One of the following events might be added to the history to indicate an error. The event attribute's <code>cause</code> parameter indicates the cause. If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> <ul> <li> <p> <code>ScheduleActivityTaskFailed</code> – A <code>ScheduleActivityTask</code> decision failed. This could happen if the activity type specified in the decision isn't registered, is in a deprecated state, or the decision isn't properly configured.</p> </li> <li> <p> <code>RequestCancelActivityTaskFailed</code> – A <code>RequestCancelActivityTask</code> decision failed. This could happen if there is no open activity task with the specified activityId.</p> </li> <li> <p> <code>StartTimerFailed</code> – A <code>StartTimer</code> decision failed. This could happen if there is another open timer with the same timerId.</p> </li> <li> <p> <code>CancelTimerFailed</code> – A <code>CancelTimer</code> decision failed. This could happen if there is no open timer with the specified timerId.</p> </li> <li> <p> <code>StartChildWorkflowExecutionFailed</code> – A <code>StartChildWorkflowExecution</code> decision failed. This could happen if the workflow type specified isn't registered, is deprecated, or the decision isn't properly configured.</p> </li> <li> <p> <code>SignalExternalWorkflowExecutionFailed</code> – A <code>SignalExternalWorkflowExecution</code> decision failed. This could happen if the <code>workflowID</code> specified in the decision was incorrect.</p> </li> <li> <p> <code>RequestCancelExternalWorkflowExecutionFailed</code> – A <code>RequestCancelExternalWorkflowExecution</code> decision failed. This could happen if the <code>workflowID</code> specified in the decision was incorrect.</p> </li> <li> <p> <code>CancelWorkflowExecutionFailed</code> – A <code>CancelWorkflowExecution</code> decision failed. This could happen if there is an unhandled decision task pending in the workflow execution.</p> </li> <li> <p> <code>CompleteWorkflowExecutionFailed</code> – A <code>CompleteWorkflowExecution</code> decision failed. This could happen if there is an unhandled decision task pending in the workflow execution.</p> </li> <li> <p> <code>ContinueAsNewWorkflowExecutionFailed</code> – A <code>ContinueAsNewWorkflowExecution</code> decision failed. This could happen if there is an unhandled decision task pending in the workflow execution or the ContinueAsNewWorkflowExecution decision was not configured correctly.</p> </li> <li> <p> <code>FailWorkflowExecutionFailed</code> – A <code>FailWorkflowExecution</code> decision failed. This could happen if there is an unhandled decision task pending in the workflow execution.</p> </li> </ul> <p>The preceding error events might occur due to an error in the decider logic, which might put the workflow execution in an unstable state The cause field in the event structure for the error event indicates the cause of the error.</p> <note> <p>A workflow execution may be closed by the decider by returning one of the following decisions when completing a decision task: <code>CompleteWorkflowExecution</code>, <code>FailWorkflowExecution</code>, <code>CancelWorkflowExecution</code> and <code>ContinueAsNewWorkflowExecution</code>. An <code>UnhandledDecision</code> fault is returned if a workflow closing decision is specified and a signal or activity event had been added to the history while the decision task was being performed by the decider. Unlike the above situations which are logic issues, this fault is always possible because of race conditions in a distributed system. The right action here is to call <a>RespondDecisionTaskCompleted</a> without any decisions. This would result in another decision task with these new events included in the history. The decider should handle the new events and may decide to close the workflow execution.</p> </note> <p> <b>How to Code a Decision</b> </p> <p>You code a decision by first setting the decision type field to one of the above decision values, and then set the corresponding attributes field shown below:</p> <ul> <li> <p> <code> <a>ScheduleActivityTaskDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>RequestCancelActivityTaskDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>CompleteWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>FailWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>CancelWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>ContinueAsNewWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>RecordMarkerDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>StartTimerDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>CancelTimerDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>SignalExternalWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>RequestCancelExternalWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>StartChildWorkflowExecutionDecisionAttributes</a> </code> </p> </li> </ul>",
  },
)

export const DecisionListSchema = t.Array(DecisionSchema)

export const RespondDecisionTaskCompletedInputSchema = t.Object(
  {
    taskToken: t.Intersect([TaskTokenSchema, t.Unknown()]),
    decisions: t.Optional(t.Intersect([DecisionListSchema, t.Unknown()])),
    executionContext: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
  },
  {
    title: 'RespondDecisionTaskCompletedInput',
    description: 'Input data for a TaskCompleted response to a decision task.',
  },
)

export const SignalWorkflowExecutionInputSchema = t.Object(
  {
    domain: t.Intersect([DomainNameSchema, t.Unknown()]),
    workflowId: t.Intersect([WorkflowIdSchema, t.Unknown()]),
    runId: t.Optional(t.Intersect([WorkflowRunIdOptionalSchema, t.Unknown()])),
    signalName: t.Intersect([SignalNameSchema, t.Unknown()]),
    input: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
  },
  { title: 'SignalWorkflowExecutionInput' },
)

export const RunSchema = t.Object(
  { runId: t.Optional(t.Intersect([WorkflowRunIdSchema, t.Unknown()])) },
  { description: 'Specifies the <code>runId</code> of a workflow execution.' },
)

export const StartWorkflowExecutionInputSchema = t.Object(
  {
    domain: t.Intersect([DomainNameSchema, t.Unknown()]),
    workflowId: t.Intersect([WorkflowIdSchema, t.Unknown()]),
    workflowType: t.Intersect([WorkflowTypeSchema, t.Unknown()]),
    taskList: t.Optional(t.Intersect([TaskListSchema, t.Unknown()])),
    taskPriority: t.Optional(t.Intersect([TaskPrioritySchema, t.Unknown()])),
    input: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    executionStartToCloseTimeout: t.Optional(
      t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()]),
    ),
    tagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    taskStartToCloseTimeout: t.Optional(
      t.Intersect([DurationInSecondsOptionalSchema, t.Unknown()]),
    ),
    childPolicy: t.Optional(t.Intersect([ChildPolicySchema, t.Unknown()])),
    lambdaRole: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { title: 'StartWorkflowExecutionInput' },
)

export const WorkflowExecutionAlreadyStartedFaultSchema = t.Unknown()

export const DefaultUndefinedFaultSchema = t.Unknown()

export const TagResourceInputSchema = t.Object(
  {
    resourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    tags: t.Intersect([ResourceTagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceInput' },
)

export const TerminateWorkflowExecutionInputSchema = t.Object(
  {
    domain: t.Intersect([DomainNameSchema, t.Unknown()]),
    workflowId: t.Intersect([WorkflowIdSchema, t.Unknown()]),
    runId: t.Optional(t.Intersect([WorkflowRunIdOptionalSchema, t.Unknown()])),
    reason: t.Optional(t.Intersect([TerminateReasonSchema, t.Unknown()])),
    details: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
    childPolicy: t.Optional(t.Intersect([ChildPolicySchema, t.Unknown()])),
  },
  { title: 'TerminateWorkflowExecutionInput' },
)

export const UndeprecateActivityTypeInputSchema = t.Object(
  {
    domain: t.Intersect([DomainNameSchema, t.Unknown()]),
    activityType: t.Intersect([ActivityTypeSchema, t.Unknown()]),
  },
  { title: 'UndeprecateActivityTypeInput' },
)

export const UndeprecateDomainInputSchema = t.Object(
  { name: t.Intersect([DomainNameSchema, t.Unknown()]) },
  { title: 'UndeprecateDomainInput' },
)

export const UndeprecateWorkflowTypeInputSchema = t.Object(
  {
    domain: t.Intersect([DomainNameSchema, t.Unknown()]),
    workflowType: t.Intersect([WorkflowTypeSchema, t.Unknown()]),
  },
  { title: 'UndeprecateWorkflowTypeInput' },
)

export const ResourceTagKeyListSchema = t.Array(ResourceTagKeySchema)

export const UntagResourceInputSchema = t.Object(
  {
    resourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    tagKeys: t.Intersect([ResourceTagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceInput' },
)
