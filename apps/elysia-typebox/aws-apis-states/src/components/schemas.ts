import { t } from 'elysia'

export const ArnSchema = t.String({ minLength: 1, maxLength: 256 })

export const TimestampSchema = t.Date()

export const CreateActivityOutputSchema = t.Object({
  activityArn: t.Intersect([ArnSchema, t.Unknown()]),
  creationDate: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const NameSchema = t.String({ minLength: 1, maxLength: 80 })

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    key: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Tags are key-value pairs that can be associated with Step Functions state machines and activities.</p> <p>An array of key-value pairs. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the <i>Amazon Web Services Billing and Cost Management User Guide</i>, and <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_iam-tags.html">Controlling Access Using IAM Tags</a>.</p> <p>Tags may only contain Unicode letters, digits, white space, or these symbols: <code>_ . : / = + - @</code>.</p>',
  },
)

export const TagListSchema = t.Array(TagSchema)

export const CreateActivityInputSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateActivityInput' },
)

export const ActivityLimitExceededSchema = t.Unknown()

export const InvalidNameSchema = t.Unknown()

export const TooManyTagsSchema = t.Unknown()

export const CreateStateMachineOutputSchema = t.Object({
  stateMachineArn: t.Intersect([ArnSchema, t.Unknown()]),
  creationDate: t.Intersect([TimestampSchema, t.Unknown()]),
  stateMachineVersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const DefinitionSchema = t.String({ minLength: 1, maxLength: 1048576 })

export const StateMachineTypeSchema = t.UnionEnum(['STANDARD', 'EXPRESS'], { default: undefined })

export const LogLevelSchema = t.UnionEnum(['ALL', 'ERROR', 'FATAL', 'OFF'], { default: undefined })

export const IncludeExecutionDataSchema = t.Boolean()

export const CloudWatchLogsLogGroupSchema = t.Object(
  { logGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])) },
  { description: '<p/>' },
)

export const LogDestinationSchema = t.Object(
  { cloudWatchLogsLogGroup: t.Optional(t.Intersect([CloudWatchLogsLogGroupSchema, t.Unknown()])) },
  { description: '<p/>' },
)

export const LogDestinationListSchema = t.Array(LogDestinationSchema)

export const LoggingConfigurationSchema = t.Object(
  {
    level: t.Optional(t.Intersect([LogLevelSchema, t.Unknown()])),
    includeExecutionData: t.Optional(t.Intersect([IncludeExecutionDataSchema, t.Unknown()])),
    destinations: t.Optional(t.Intersect([LogDestinationListSchema, t.Unknown()])),
  },
  {
    description:
      'The <code>LoggingConfiguration</code> data type is used to set CloudWatch Logs options.',
  },
)

export const EnabledSchema = t.Boolean()

export const TracingConfigurationSchema = t.Object(
  { enabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])) },
  {
    description:
      "Selects whether or not the state machine's X-Ray tracing is enabled. Default is <code>false</code> ",
  },
)

export const PublishSchema = t.Boolean()

export const VersionDescriptionSchema = t.String({ maxLength: 256 })

export const CreateStateMachineInputSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    definition: t.Intersect([DefinitionSchema, t.Unknown()]),
    roleArn: t.Intersect([ArnSchema, t.Unknown()]),
    type: t.Optional(t.Intersect([StateMachineTypeSchema, t.Unknown()])),
    loggingConfiguration: t.Optional(t.Intersect([LoggingConfigurationSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    tracingConfiguration: t.Optional(t.Intersect([TracingConfigurationSchema, t.Unknown()])),
    publish: t.Optional(t.Intersect([PublishSchema, t.Unknown()])),
    versionDescription: t.Optional(t.Intersect([VersionDescriptionSchema, t.Unknown()])),
  },
  { title: 'CreateStateMachineInput' },
)

export const InvalidArnSchema = t.Unknown()

export const InvalidDefinitionSchema = t.Unknown()

export const InvalidLoggingConfigurationSchema = t.Unknown()

export const InvalidTracingConfigurationSchema = t.Unknown()

export const StateMachineAlreadyExistsSchema = t.Unknown()

export const StateMachineDeletingSchema = t.Unknown()

export const StateMachineLimitExceededSchema = t.Unknown()

export const StateMachineTypeNotSupportedSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const CreateStateMachineAliasOutputSchema = t.Object({
  stateMachineAliasArn: t.Intersect([ArnSchema, t.Unknown()]),
  creationDate: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const AliasDescriptionSchema = t.String({ maxLength: 256 })

export const CharacterRestrictedNameSchema = t.String({
  pattern: '^(?=.*[a-zA-Z_\\-\\.])[a-zA-Z0-9_\\-\\.]+$',
  minLength: 1,
  maxLength: 80,
})

export const VersionWeightSchema = t.Integer({ minimum: 0, maximum: 100 })

export const RoutingConfigurationListItemSchema = t.Object(
  {
    stateMachineVersionArn: t.Intersect([ArnSchema, t.Unknown()]),
    weight: t.Intersect([VersionWeightSchema, t.Unknown()]),
  },
  {
    description:
      'Contains details about the routing configuration of a state machine alias. In a routing configuration, you define an array of objects that specify up to two state machine versions. You also specify the percentage of traffic to be routed to each version.',
  },
)

export const RoutingConfigurationListSchema = t.Array(RoutingConfigurationListItemSchema, {
  minItems: 1,
  maxItems: 2,
})

export const CreateStateMachineAliasInputSchema = t.Object(
  {
    description: t.Optional(t.Intersect([AliasDescriptionSchema, t.Unknown()])),
    name: t.Intersect([CharacterRestrictedNameSchema, t.Unknown()]),
    routingConfiguration: t.Intersect([RoutingConfigurationListSchema, t.Unknown()]),
  },
  { title: 'CreateStateMachineAliasInput' },
)

export const ResourceNotFoundSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const DeleteActivityOutputSchema = t.Object({})

export const DeleteActivityInputSchema = t.Object(
  { activityArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteActivityInput' },
)

export const DeleteStateMachineOutputSchema = t.Object({})

export const DeleteStateMachineInputSchema = t.Object(
  { stateMachineArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteStateMachineInput' },
)

export const DeleteStateMachineAliasOutputSchema = t.Object({})

export const DeleteStateMachineAliasInputSchema = t.Object(
  { stateMachineAliasArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteStateMachineAliasInput' },
)

export const DeleteStateMachineVersionOutputSchema = t.Object({})

export const LongArnSchema = t.String({ minLength: 1, maxLength: 2000 })

export const DeleteStateMachineVersionInputSchema = t.Object(
  { stateMachineVersionArn: t.Intersect([LongArnSchema, t.Unknown()]) },
  { title: 'DeleteStateMachineVersionInput' },
)

export const DescribeActivityOutputSchema = t.Object({
  activityArn: t.Intersect([ArnSchema, t.Unknown()]),
  name: t.Intersect([NameSchema, t.Unknown()]),
  creationDate: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const DescribeActivityInputSchema = t.Object(
  { activityArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeActivityInput' },
)

export const ActivityDoesNotExistSchema = t.Unknown()

export const ExecutionStatusSchema = t.UnionEnum(
  ['RUNNING', 'SUCCEEDED', 'FAILED', 'TIMED_OUT', 'ABORTED'],
  { default: undefined },
)

export const SensitiveDataSchema = t.String({ maxLength: 262144 })

export const IncludedDetailsSchema = t.Boolean()

export const CloudWatchEventsExecutionDataDetailsSchema = t.Object(
  { included: t.Optional(t.Intersect([IncludedDetailsSchema, t.Unknown()])) },
  { description: 'Provides details about execution input or output.' },
)

export const TraceHeaderSchema = t.String({ pattern: '\\p{ASCII}*', minLength: 0, maxLength: 256 })

export const SensitiveErrorSchema = t.String({ minLength: 0, maxLength: 256 })

export const SensitiveCauseSchema = t.String({ minLength: 0, maxLength: 32768 })

export const DescribeExecutionOutputSchema = t.Object({
  executionArn: t.Intersect([ArnSchema, t.Unknown()]),
  stateMachineArn: t.Intersect([ArnSchema, t.Unknown()]),
  name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  status: t.Intersect([ExecutionStatusSchema, t.Unknown()]),
  startDate: t.Intersect([TimestampSchema, t.Unknown()]),
  stopDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  input: t.Optional(t.Intersect([SensitiveDataSchema, t.Unknown()])),
  inputDetails: t.Optional(CloudWatchEventsExecutionDataDetailsSchema),
  output: t.Optional(t.Intersect([SensitiveDataSchema, t.Unknown()])),
  outputDetails: t.Optional(CloudWatchEventsExecutionDataDetailsSchema),
  traceHeader: t.Optional(t.Intersect([TraceHeaderSchema, t.Unknown()])),
  mapRunArn: t.Optional(t.Intersect([LongArnSchema, t.Unknown()])),
  error: t.Optional(t.Intersect([SensitiveErrorSchema, t.Unknown()])),
  cause: t.Optional(t.Intersect([SensitiveCauseSchema, t.Unknown()])),
  stateMachineVersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  stateMachineAliasArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const DescribeExecutionInputSchema = t.Object(
  { executionArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeExecutionInput' },
)

export const ExecutionDoesNotExistSchema = t.Unknown()

export const MapRunStatusSchema = t.UnionEnum(['RUNNING', 'SUCCEEDED', 'FAILED', 'ABORTED'], {
  default: undefined,
})

export const MaxConcurrencySchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const ToleratedFailurePercentageSchema = t.Number({
  format: 'float',
  minimum: 0,
  maximum: 100,
})

export const ToleratedFailureCountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const UnsignedLongSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const MapRunItemCountsSchema = t.Object(
  {
    pending: t.Intersect([UnsignedLongSchema, t.Unknown()]),
    running: t.Intersect([UnsignedLongSchema, t.Unknown()]),
    succeeded: t.Intersect([UnsignedLongSchema, t.Unknown()]),
    failed: t.Intersect([UnsignedLongSchema, t.Unknown()]),
    timedOut: t.Intersect([UnsignedLongSchema, t.Unknown()]),
    aborted: t.Intersect([UnsignedLongSchema, t.Unknown()]),
    total: t.Intersect([UnsignedLongSchema, t.Unknown()]),
    resultsWritten: t.Intersect([UnsignedLongSchema, t.Unknown()]),
  },
  {
    description:
      'Contains details about items that were processed in all of the child workflow executions that were started by a Map Run.',
  },
)

export const MapRunExecutionCountsSchema = t.Object(
  {
    pending: t.Intersect([UnsignedLongSchema, t.Unknown()]),
    running: t.Intersect([UnsignedLongSchema, t.Unknown()]),
    succeeded: t.Intersect([UnsignedLongSchema, t.Unknown()]),
    failed: t.Intersect([UnsignedLongSchema, t.Unknown()]),
    timedOut: t.Intersect([UnsignedLongSchema, t.Unknown()]),
    aborted: t.Intersect([UnsignedLongSchema, t.Unknown()]),
    total: t.Intersect([UnsignedLongSchema, t.Unknown()]),
    resultsWritten: t.Intersect([UnsignedLongSchema, t.Unknown()]),
  },
  {
    description:
      'Contains details about all of the child workflow executions started by a Map Run.',
  },
)

export const DescribeMapRunOutputSchema = t.Object({
  mapRunArn: t.Intersect([LongArnSchema, t.Unknown()]),
  executionArn: t.Intersect([ArnSchema, t.Unknown()]),
  status: t.Intersect([MapRunStatusSchema, t.Unknown()]),
  startDate: t.Intersect([TimestampSchema, t.Unknown()]),
  stopDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  maxConcurrency: t.Intersect([MaxConcurrencySchema, t.Unknown()]),
  toleratedFailurePercentage: t.Intersect([ToleratedFailurePercentageSchema, t.Unknown()]),
  toleratedFailureCount: t.Intersect([ToleratedFailureCountSchema, t.Unknown()]),
  itemCounts: t.Intersect([MapRunItemCountsSchema, t.Unknown()]),
  executionCounts: t.Intersect([MapRunExecutionCountsSchema, t.Unknown()]),
})

export const DescribeMapRunInputSchema = t.Object(
  { mapRunArn: t.Intersect([LongArnSchema, t.Unknown()]) },
  { title: 'DescribeMapRunInput' },
)

export const StateMachineStatusSchema = t.UnionEnum(['ACTIVE', 'DELETING'], { default: undefined })

export const MapRunLabelSchema = t.String()

export const RevisionIdSchema = t.String()

export const DescribeStateMachineOutputSchema = t.Object({
  stateMachineArn: t.Intersect([ArnSchema, t.Unknown()]),
  name: t.Intersect([NameSchema, t.Unknown()]),
  status: t.Optional(t.Intersect([StateMachineStatusSchema, t.Unknown()])),
  definition: t.Intersect([DefinitionSchema, t.Unknown()]),
  roleArn: t.Intersect([ArnSchema, t.Unknown()]),
  type: t.Intersect([StateMachineTypeSchema, t.Unknown()]),
  creationDate: t.Intersect([TimestampSchema, t.Unknown()]),
  loggingConfiguration: t.Optional(LoggingConfigurationSchema),
  tracingConfiguration: t.Optional(t.Intersect([TracingConfigurationSchema, t.Unknown()])),
  label: t.Optional(t.Intersect([MapRunLabelSchema, t.Unknown()])),
  revisionId: t.Optional(t.Intersect([RevisionIdSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([VersionDescriptionSchema, t.Unknown()])),
})

export const DescribeStateMachineInputSchema = t.Object(
  { stateMachineArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeStateMachineInput' },
)

export const StateMachineDoesNotExistSchema = t.Unknown()

export const DescribeStateMachineAliasOutputSchema = t.Object({
  stateMachineAliasArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([AliasDescriptionSchema, t.Unknown()])),
  routingConfiguration: t.Optional(t.Intersect([RoutingConfigurationListSchema, t.Unknown()])),
  creationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  updateDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const DescribeStateMachineAliasInputSchema = t.Object(
  { stateMachineAliasArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeStateMachineAliasInput' },
)

export const DescribeStateMachineForExecutionOutputSchema = t.Object({
  stateMachineArn: t.Intersect([ArnSchema, t.Unknown()]),
  name: t.Intersect([NameSchema, t.Unknown()]),
  definition: t.Intersect([DefinitionSchema, t.Unknown()]),
  roleArn: t.Intersect([ArnSchema, t.Unknown()]),
  updateDate: t.Intersect([TimestampSchema, t.Unknown()]),
  loggingConfiguration: t.Optional(LoggingConfigurationSchema),
  tracingConfiguration: t.Optional(t.Intersect([TracingConfigurationSchema, t.Unknown()])),
  mapRunArn: t.Optional(t.Intersect([LongArnSchema, t.Unknown()])),
  label: t.Optional(t.Intersect([MapRunLabelSchema, t.Unknown()])),
  revisionId: t.Optional(t.Intersect([RevisionIdSchema, t.Unknown()])),
})

export const DescribeStateMachineForExecutionInputSchema = t.Object(
  { executionArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeStateMachineForExecutionInput' },
)

export const TaskTokenSchema = t.String({ minLength: 1, maxLength: 1024 })

export const SensitiveDataJobInputSchema = t.String({ maxLength: 262144 })

export const GetActivityTaskOutputSchema = t.Object({
  taskToken: t.Optional(t.Intersect([TaskTokenSchema, t.Unknown()])),
  input: t.Optional(t.Intersect([SensitiveDataJobInputSchema, t.Unknown()])),
})

export const GetActivityTaskInputSchema = t.Object(
  {
    activityArn: t.Intersect([ArnSchema, t.Unknown()]),
    workerName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  },
  { title: 'GetActivityTaskInput' },
)

export const ActivityWorkerLimitExceededSchema = t.Unknown()

export const HistoryEventTypeSchema = t.UnionEnum(
  [
    'ActivityFailed',
    'ActivityScheduled',
    'ActivityScheduleFailed',
    'ActivityStarted',
    'ActivitySucceeded',
    'ActivityTimedOut',
    'ChoiceStateEntered',
    'ChoiceStateExited',
    'ExecutionAborted',
    'ExecutionFailed',
    'ExecutionStarted',
    'ExecutionSucceeded',
    'ExecutionTimedOut',
    'FailStateEntered',
    'LambdaFunctionFailed',
    'LambdaFunctionScheduled',
    'LambdaFunctionScheduleFailed',
    'LambdaFunctionStarted',
    'LambdaFunctionStartFailed',
    'LambdaFunctionSucceeded',
    'LambdaFunctionTimedOut',
    'MapIterationAborted',
    'MapIterationFailed',
    'MapIterationStarted',
    'MapIterationSucceeded',
    'MapStateAborted',
    'MapStateEntered',
    'MapStateExited',
    'MapStateFailed',
    'MapStateStarted',
    'MapStateSucceeded',
    'ParallelStateAborted',
    'ParallelStateEntered',
    'ParallelStateExited',
    'ParallelStateFailed',
    'ParallelStateStarted',
    'ParallelStateSucceeded',
    'PassStateEntered',
    'PassStateExited',
    'SucceedStateEntered',
    'SucceedStateExited',
    'TaskFailed',
    'TaskScheduled',
    'TaskStarted',
    'TaskStartFailed',
    'TaskStateAborted',
    'TaskStateEntered',
    'TaskStateExited',
    'TaskSubmitFailed',
    'TaskSubmitted',
    'TaskSucceeded',
    'TaskTimedOut',
    'WaitStateAborted',
    'WaitStateEntered',
    'WaitStateExited',
    'MapRunAborted',
    'MapRunFailed',
    'MapRunStarted',
    'MapRunSucceeded',
  ],
  { default: undefined },
)

export const EventIdSchema = t.Integer({ maximum: 9007199254740991 })

export const ActivityFailedEventDetailsSchema = t.Object(
  {
    error: t.Optional(t.Intersect([SensitiveErrorSchema, t.Unknown()])),
    cause: t.Optional(t.Intersect([SensitiveCauseSchema, t.Unknown()])),
  },
  { description: 'Contains details about an activity that failed during an execution.' },
)

export const ActivityScheduleFailedEventDetailsSchema = t.Object(
  {
    error: t.Optional(t.Intersect([SensitiveErrorSchema, t.Unknown()])),
    cause: t.Optional(t.Intersect([SensitiveCauseSchema, t.Unknown()])),
  },
  {
    description:
      'Contains details about an activity schedule failure that occurred during an execution.',
  },
)

export const TruncatedSchema = t.Boolean()

export const HistoryEventExecutionDataDetailsSchema = t.Object(
  { truncated: t.Optional(t.Intersect([TruncatedSchema, t.Unknown()])) },
  { description: 'Provides details about input or output in an execution history event.' },
)

export const TimeoutInSecondsSchema = t.Integer({ maximum: 9007199254740991 })

export const ActivityScheduledEventDetailsSchema = t.Object(
  {
    resource: t.Intersect([ArnSchema, t.Unknown()]),
    input: t.Optional(t.Intersect([SensitiveDataSchema, t.Unknown()])),
    inputDetails: t.Optional(t.Intersect([HistoryEventExecutionDataDetailsSchema, t.Unknown()])),
    timeoutInSeconds: t.Optional(t.Intersect([TimeoutInSecondsSchema, t.Unknown()])),
    heartbeatInSeconds: t.Optional(t.Intersect([TimeoutInSecondsSchema, t.Unknown()])),
  },
  { description: 'Contains details about an activity scheduled during an execution.' },
)

export const IdentitySchema = t.String({ maxLength: 256 })

export const ActivityStartedEventDetailsSchema = t.Object(
  { workerName: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])) },
  { description: 'Contains details about the start of an activity during an execution.' },
)

export const ActivitySucceededEventDetailsSchema = t.Object(
  {
    output: t.Optional(t.Intersect([SensitiveDataSchema, t.Unknown()])),
    outputDetails: t.Optional(t.Intersect([HistoryEventExecutionDataDetailsSchema, t.Unknown()])),
  },
  {
    description:
      'Contains details about an activity that successfully terminated during an execution.',
  },
)

export const ActivityTimedOutEventDetailsSchema = t.Object(
  {
    error: t.Optional(t.Intersect([SensitiveErrorSchema, t.Unknown()])),
    cause: t.Optional(t.Intersect([SensitiveCauseSchema, t.Unknown()])),
  },
  { description: 'Contains details about an activity timeout that occurred during an execution.' },
)

export const TaskFailedEventDetailsSchema = t.Object(
  {
    resourceType: t.Intersect([NameSchema, t.Unknown()]),
    resource: t.Intersect([NameSchema, t.Unknown()]),
    error: t.Optional(t.Intersect([SensitiveErrorSchema, t.Unknown()])),
    cause: t.Optional(t.Intersect([SensitiveCauseSchema, t.Unknown()])),
  },
  { description: 'Contains details about a task failure event.' },
)

export const ConnectorParametersSchema = t.String({ minLength: 0, maxLength: 262144 })

export const TaskCredentialsSchema = t.Object(
  { roleArn: t.Optional(t.Intersect([LongArnSchema, t.Unknown()])) },
  { description: 'Contains details about the credentials that Step Functions uses for a task.' },
)

export const TaskScheduledEventDetailsSchema = t.Object(
  {
    resourceType: t.Intersect([NameSchema, t.Unknown()]),
    resource: t.Intersect([NameSchema, t.Unknown()]),
    region: t.Intersect([NameSchema, t.Unknown()]),
    parameters: t.Intersect([ConnectorParametersSchema, t.Unknown()]),
    timeoutInSeconds: t.Optional(t.Intersect([TimeoutInSecondsSchema, t.Unknown()])),
    heartbeatInSeconds: t.Optional(t.Intersect([TimeoutInSecondsSchema, t.Unknown()])),
    taskCredentials: t.Optional(t.Intersect([TaskCredentialsSchema, t.Unknown()])),
  },
  { description: 'Contains details about a task scheduled during an execution.' },
)

export const TaskStartFailedEventDetailsSchema = t.Object(
  {
    resourceType: t.Intersect([NameSchema, t.Unknown()]),
    resource: t.Intersect([NameSchema, t.Unknown()]),
    error: t.Optional(t.Intersect([SensitiveErrorSchema, t.Unknown()])),
    cause: t.Optional(t.Intersect([SensitiveCauseSchema, t.Unknown()])),
  },
  { description: 'Contains details about a task that failed to start during an execution.' },
)

export const TaskStartedEventDetailsSchema = t.Object(
  {
    resourceType: t.Intersect([NameSchema, t.Unknown()]),
    resource: t.Intersect([NameSchema, t.Unknown()]),
  },
  { description: 'Contains details about the start of a task during an execution.' },
)

export const TaskSubmitFailedEventDetailsSchema = t.Object(
  {
    resourceType: t.Intersect([NameSchema, t.Unknown()]),
    resource: t.Intersect([NameSchema, t.Unknown()]),
    error: t.Optional(t.Intersect([SensitiveErrorSchema, t.Unknown()])),
    cause: t.Optional(t.Intersect([SensitiveCauseSchema, t.Unknown()])),
  },
  { description: 'Contains details about a task that failed to submit during an execution.' },
)

export const TaskSubmittedEventDetailsSchema = t.Object(
  {
    resourceType: t.Intersect([NameSchema, t.Unknown()]),
    resource: t.Intersect([NameSchema, t.Unknown()]),
    output: t.Optional(t.Intersect([SensitiveDataSchema, t.Unknown()])),
    outputDetails: t.Optional(t.Intersect([HistoryEventExecutionDataDetailsSchema, t.Unknown()])),
  },
  { description: 'Contains details about a task submitted to a resource .' },
)

export const TaskSucceededEventDetailsSchema = t.Object(
  {
    resourceType: t.Intersect([NameSchema, t.Unknown()]),
    resource: t.Intersect([NameSchema, t.Unknown()]),
    output: t.Optional(t.Intersect([SensitiveDataSchema, t.Unknown()])),
    outputDetails: t.Optional(t.Intersect([HistoryEventExecutionDataDetailsSchema, t.Unknown()])),
  },
  { description: 'Contains details about the successful completion of a task state.' },
)

export const TaskTimedOutEventDetailsSchema = t.Object(
  {
    resourceType: t.Intersect([NameSchema, t.Unknown()]),
    resource: t.Intersect([NameSchema, t.Unknown()]),
    error: t.Optional(t.Intersect([SensitiveErrorSchema, t.Unknown()])),
    cause: t.Optional(t.Intersect([SensitiveCauseSchema, t.Unknown()])),
  },
  { description: 'Contains details about a resource timeout that occurred during an execution.' },
)

export const ExecutionFailedEventDetailsSchema = t.Object(
  {
    error: t.Optional(t.Intersect([SensitiveErrorSchema, t.Unknown()])),
    cause: t.Optional(t.Intersect([SensitiveCauseSchema, t.Unknown()])),
  },
  { description: 'Contains details about an execution failure event.' },
)

export const ExecutionStartedEventDetailsSchema = t.Object(
  {
    input: t.Optional(t.Intersect([SensitiveDataSchema, t.Unknown()])),
    inputDetails: t.Optional(t.Intersect([HistoryEventExecutionDataDetailsSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    stateMachineAliasArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    stateMachineVersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { description: 'Contains details about the start of the execution.' },
)

export const ExecutionSucceededEventDetailsSchema = t.Object(
  {
    output: t.Optional(t.Intersect([SensitiveDataSchema, t.Unknown()])),
    outputDetails: t.Optional(t.Intersect([HistoryEventExecutionDataDetailsSchema, t.Unknown()])),
  },
  { description: 'Contains details about the successful termination of the execution.' },
)

export const ExecutionAbortedEventDetailsSchema = t.Object(
  {
    error: t.Optional(t.Intersect([SensitiveErrorSchema, t.Unknown()])),
    cause: t.Optional(t.Intersect([SensitiveCauseSchema, t.Unknown()])),
  },
  { description: 'Contains details about an abort of an execution.' },
)

export const ExecutionTimedOutEventDetailsSchema = t.Object(
  {
    error: t.Optional(t.Intersect([SensitiveErrorSchema, t.Unknown()])),
    cause: t.Optional(t.Intersect([SensitiveCauseSchema, t.Unknown()])),
  },
  {
    description: 'Contains details about the execution timeout that occurred during the execution.',
  },
)

export const UnsignedIntegerSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const MapStateStartedEventDetailsSchema = t.Object(
  { length: t.Optional(t.Intersect([UnsignedIntegerSchema, t.Unknown()])) },
  { description: 'Details about a Map state that was started.' },
)

export const MapIterationEventDetailsSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    index: t.Optional(t.Intersect([UnsignedIntegerSchema, t.Unknown()])),
  },
  { description: 'Contains details about an iteration of a Map state.' },
)

export const LambdaFunctionFailedEventDetailsSchema = t.Object(
  {
    error: t.Optional(t.Intersect([SensitiveErrorSchema, t.Unknown()])),
    cause: t.Optional(t.Intersect([SensitiveCauseSchema, t.Unknown()])),
  },
  { description: 'Contains details about a Lambda function that failed during an execution.' },
)

export const LambdaFunctionScheduleFailedEventDetailsSchema = t.Object(
  {
    error: t.Optional(t.Intersect([SensitiveErrorSchema, t.Unknown()])),
    cause: t.Optional(t.Intersect([SensitiveCauseSchema, t.Unknown()])),
  },
  {
    description:
      'Contains details about a failed Lambda function schedule event that occurred during an execution.',
  },
)

export const LambdaFunctionScheduledEventDetailsSchema = t.Object(
  {
    resource: t.Intersect([ArnSchema, t.Unknown()]),
    input: t.Optional(t.Intersect([SensitiveDataSchema, t.Unknown()])),
    inputDetails: t.Optional(t.Intersect([HistoryEventExecutionDataDetailsSchema, t.Unknown()])),
    timeoutInSeconds: t.Optional(t.Intersect([TimeoutInSecondsSchema, t.Unknown()])),
    taskCredentials: t.Optional(t.Intersect([TaskCredentialsSchema, t.Unknown()])),
  },
  { description: 'Contains details about a Lambda function scheduled during an execution.' },
)

export const LambdaFunctionStartFailedEventDetailsSchema = t.Object(
  {
    error: t.Optional(t.Intersect([SensitiveErrorSchema, t.Unknown()])),
    cause: t.Optional(t.Intersect([SensitiveCauseSchema, t.Unknown()])),
  },
  {
    description:
      'Contains details about a lambda function that failed to start during an execution.',
  },
)

export const LambdaFunctionSucceededEventDetailsSchema = t.Object(
  {
    output: t.Optional(t.Intersect([SensitiveDataSchema, t.Unknown()])),
    outputDetails: t.Optional(t.Intersect([HistoryEventExecutionDataDetailsSchema, t.Unknown()])),
  },
  {
    description:
      'Contains details about a Lambda function that successfully terminated during an execution.',
  },
)

export const LambdaFunctionTimedOutEventDetailsSchema = t.Object(
  {
    error: t.Optional(t.Intersect([SensitiveErrorSchema, t.Unknown()])),
    cause: t.Optional(t.Intersect([SensitiveCauseSchema, t.Unknown()])),
  },
  {
    description:
      'Contains details about a Lambda function timeout that occurred during an execution.',
  },
)

export const StateEnteredEventDetailsSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    input: t.Optional(t.Intersect([SensitiveDataSchema, t.Unknown()])),
    inputDetails: t.Optional(t.Intersect([HistoryEventExecutionDataDetailsSchema, t.Unknown()])),
  },
  { description: 'Contains details about a state entered during an execution.' },
)

export const StateExitedEventDetailsSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    output: t.Optional(t.Intersect([SensitiveDataSchema, t.Unknown()])),
    outputDetails: t.Optional(t.Intersect([HistoryEventExecutionDataDetailsSchema, t.Unknown()])),
  },
  { description: 'Contains details about an exit from a state during an execution.' },
)

export const MapRunStartedEventDetailsSchema = t.Object(
  { mapRunArn: t.Optional(t.Intersect([LongArnSchema, t.Unknown()])) },
  {
    description:
      'Contains details about a Map Run that was started during a state machine execution.',
  },
)

export const MapRunFailedEventDetailsSchema = t.Object(
  {
    error: t.Optional(t.Intersect([SensitiveErrorSchema, t.Unknown()])),
    cause: t.Optional(t.Intersect([SensitiveCauseSchema, t.Unknown()])),
  },
  {
    description:
      'Contains details about a Map Run failure event that occurred during a state machine execution.',
  },
)

export const HistoryEventSchema = t.Object(
  {
    timestamp: t.Intersect([TimestampSchema, t.Unknown()]),
    type: t.Intersect([HistoryEventTypeSchema, t.Unknown()]),
    id: t.Intersect([EventIdSchema, t.Unknown()]),
    previousEventId: t.Optional(t.Intersect([EventIdSchema, t.Unknown()])),
    activityFailedEventDetails: t.Optional(ActivityFailedEventDetailsSchema),
    activityScheduleFailedEventDetails: t.Optional(
      t.Intersect([ActivityScheduleFailedEventDetailsSchema, t.Unknown()]),
    ),
    activityScheduledEventDetails: t.Optional(ActivityScheduledEventDetailsSchema),
    activityStartedEventDetails: t.Optional(ActivityStartedEventDetailsSchema),
    activitySucceededEventDetails: t.Optional(ActivitySucceededEventDetailsSchema),
    activityTimedOutEventDetails: t.Optional(ActivityTimedOutEventDetailsSchema),
    taskFailedEventDetails: t.Optional(t.Intersect([TaskFailedEventDetailsSchema, t.Unknown()])),
    taskScheduledEventDetails: t.Optional(
      t.Intersect([TaskScheduledEventDetailsSchema, t.Unknown()]),
    ),
    taskStartFailedEventDetails: t.Optional(
      t.Intersect([TaskStartFailedEventDetailsSchema, t.Unknown()]),
    ),
    taskStartedEventDetails: t.Optional(t.Intersect([TaskStartedEventDetailsSchema, t.Unknown()])),
    taskSubmitFailedEventDetails: t.Optional(
      t.Intersect([TaskSubmitFailedEventDetailsSchema, t.Unknown()]),
    ),
    taskSubmittedEventDetails: t.Optional(
      t.Intersect([TaskSubmittedEventDetailsSchema, t.Unknown()]),
    ),
    taskSucceededEventDetails: t.Optional(
      t.Intersect([TaskSucceededEventDetailsSchema, t.Unknown()]),
    ),
    taskTimedOutEventDetails: t.Optional(
      t.Intersect([TaskTimedOutEventDetailsSchema, t.Unknown()]),
    ),
    executionFailedEventDetails: t.Optional(ExecutionFailedEventDetailsSchema),
    executionStartedEventDetails: t.Optional(ExecutionStartedEventDetailsSchema),
    executionSucceededEventDetails: t.Optional(ExecutionSucceededEventDetailsSchema),
    executionAbortedEventDetails: t.Optional(ExecutionAbortedEventDetailsSchema),
    executionTimedOutEventDetails: t.Optional(ExecutionTimedOutEventDetailsSchema),
    mapStateStartedEventDetails: t.Optional(
      t.Intersect([MapStateStartedEventDetailsSchema, t.Unknown()]),
    ),
    mapIterationStartedEventDetails: t.Optional(
      t.Intersect([MapIterationEventDetailsSchema, t.Unknown()]),
    ),
    mapIterationSucceededEventDetails: t.Optional(
      t.Intersect([MapIterationEventDetailsSchema, t.Unknown()]),
    ),
    mapIterationFailedEventDetails: t.Optional(
      t.Intersect([MapIterationEventDetailsSchema, t.Unknown()]),
    ),
    mapIterationAbortedEventDetails: t.Optional(
      t.Intersect([MapIterationEventDetailsSchema, t.Unknown()]),
    ),
    lambdaFunctionFailedEventDetails: t.Optional(LambdaFunctionFailedEventDetailsSchema),
    lambdaFunctionScheduleFailedEventDetails: t.Optional(
      LambdaFunctionScheduleFailedEventDetailsSchema,
    ),
    lambdaFunctionScheduledEventDetails: t.Optional(LambdaFunctionScheduledEventDetailsSchema),
    lambdaFunctionStartFailedEventDetails: t.Optional(
      t.Intersect([LambdaFunctionStartFailedEventDetailsSchema, t.Unknown()]),
    ),
    lambdaFunctionSucceededEventDetails: t.Optional(
      t.Intersect([LambdaFunctionSucceededEventDetailsSchema, t.Unknown()]),
    ),
    lambdaFunctionTimedOutEventDetails: t.Optional(LambdaFunctionTimedOutEventDetailsSchema),
    stateEnteredEventDetails: t.Optional(StateEnteredEventDetailsSchema),
    stateExitedEventDetails: t.Optional(StateExitedEventDetailsSchema),
    mapRunStartedEventDetails: t.Optional(
      t.Intersect([MapRunStartedEventDetailsSchema, t.Unknown()]),
    ),
    mapRunFailedEventDetails: t.Optional(
      t.Intersect([MapRunFailedEventDetailsSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains details about the events of an execution.' },
)

export const HistoryEventListSchema = t.Array(HistoryEventSchema, {
  description: 'Contains details about the events that occurred during an execution.',
})

export const PageTokenSchema = t.String({ minLength: 1, maxLength: 1024 })

export const GetExecutionHistoryOutputSchema = t.Object({
  events: t.Intersect([HistoryEventListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const PageSizeSchema = t.Integer({ minimum: 0, maximum: 1000 })

export const ReverseOrderSchema = t.Boolean()

export const IncludeExecutionDataGetExecutionHistorySchema = t.Boolean()

export const GetExecutionHistoryInputSchema = t.Object(
  {
    executionArn: t.Intersect([ArnSchema, t.Unknown()]),
    maxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    reverseOrder: t.Optional(t.Intersect([ReverseOrderSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
    includeExecutionData: t.Optional(
      t.Intersect([IncludeExecutionDataGetExecutionHistorySchema, t.Unknown()]),
    ),
  },
  { title: 'GetExecutionHistoryInput' },
)

export const InvalidTokenSchema = t.Unknown()

export const ActivityListItemSchema = t.Object(
  {
    activityArn: t.Intersect([ArnSchema, t.Unknown()]),
    name: t.Intersect([NameSchema, t.Unknown()]),
    creationDate: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'Contains details about an activity.' },
)

export const ActivityListSchema = t.Array(ActivityListItemSchema)

export const ListActivitiesOutputSchema = t.Object({
  activities: t.Intersect([ActivityListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const ListActivitiesInputSchema = t.Object(
  {
    maxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
  },
  { title: 'ListActivitiesInput' },
)

export const ExecutionListItemSchema = t.Object(
  {
    executionArn: t.Intersect([ArnSchema, t.Unknown()]),
    stateMachineArn: t.Intersect([ArnSchema, t.Unknown()]),
    name: t.Intersect([NameSchema, t.Unknown()]),
    status: t.Intersect([ExecutionStatusSchema, t.Unknown()]),
    startDate: t.Intersect([TimestampSchema, t.Unknown()]),
    stopDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    mapRunArn: t.Optional(t.Intersect([LongArnSchema, t.Unknown()])),
    itemCount: t.Optional(t.Intersect([UnsignedIntegerSchema, t.Unknown()])),
    stateMachineVersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    stateMachineAliasArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { description: 'Contains details about an execution.' },
)

export const ExecutionListSchema = t.Array(ExecutionListItemSchema)

export const ListExecutionsPageTokenSchema = t.String({ minLength: 1, maxLength: 3096 })

export const ListExecutionsOutputSchema = t.Object({
  executions: t.Intersect([ExecutionListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([ListExecutionsPageTokenSchema, t.Unknown()])),
})

export const ListExecutionsInputSchema = t.Object(
  {
    stateMachineArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    statusFilter: t.Optional(t.Intersect([ExecutionStatusSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([ListExecutionsPageTokenSchema, t.Unknown()])),
    mapRunArn: t.Optional(t.Intersect([LongArnSchema, t.Unknown()])),
  },
  { title: 'ListExecutionsInput' },
)

export const MapRunListItemSchema = t.Object(
  {
    executionArn: t.Intersect([ArnSchema, t.Unknown()]),
    mapRunArn: t.Intersect([LongArnSchema, t.Unknown()]),
    stateMachineArn: t.Intersect([ArnSchema, t.Unknown()]),
    startDate: t.Intersect([TimestampSchema, t.Unknown()]),
    stopDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Contains details about a specific Map Run.' },
)

export const MapRunListSchema = t.Array(MapRunListItemSchema)

export const ListMapRunsOutputSchema = t.Object({
  mapRuns: t.Intersect([MapRunListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const ListMapRunsInputSchema = t.Object(
  {
    executionArn: t.Intersect([ArnSchema, t.Unknown()]),
    maxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
  },
  { title: 'ListMapRunsInput' },
)

export const StateMachineAliasListItemSchema = t.Object(
  {
    stateMachineAliasArn: t.Intersect([LongArnSchema, t.Unknown()]),
    creationDate: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'Contains details about a specific state machine alias.' },
)

export const StateMachineAliasListSchema = t.Array(StateMachineAliasListItemSchema)

export const ListStateMachineAliasesOutputSchema = t.Object({
  stateMachineAliases: t.Intersect([StateMachineAliasListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const ListStateMachineAliasesInputSchema = t.Object(
  {
    stateMachineArn: t.Intersect([ArnSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'ListStateMachineAliasesInput' },
)

export const StateMachineVersionListItemSchema = t.Object(
  {
    stateMachineVersionArn: t.Intersect([LongArnSchema, t.Unknown()]),
    creationDate: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'Contains details about a specific state machine version.' },
)

export const StateMachineVersionListSchema = t.Array(StateMachineVersionListItemSchema)

export const ListStateMachineVersionsOutputSchema = t.Object({
  stateMachineVersions: t.Intersect([StateMachineVersionListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const ListStateMachineVersionsInputSchema = t.Object(
  {
    stateMachineArn: t.Intersect([ArnSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'ListStateMachineVersionsInput' },
)

export const StateMachineListItemSchema = t.Object(
  {
    stateMachineArn: t.Intersect([ArnSchema, t.Unknown()]),
    name: t.Intersect([NameSchema, t.Unknown()]),
    type: t.Intersect([StateMachineTypeSchema, t.Unknown()]),
    creationDate: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'Contains details about the state machine.' },
)

export const StateMachineListSchema = t.Array(StateMachineListItemSchema)

export const ListStateMachinesOutputSchema = t.Object({
  stateMachines: StateMachineListSchema,
  nextToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const ListStateMachinesInputSchema = t.Object(
  {
    maxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
  },
  { title: 'ListStateMachinesInput' },
)

export const ListTagsForResourceOutputSchema = t.Object({
  tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const ListTagsForResourceInputSchema = t.Object(
  { resourceArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceInput' },
)

export const PublishStateMachineVersionOutputSchema = t.Object({
  creationDate: t.Intersect([TimestampSchema, t.Unknown()]),
  stateMachineVersionArn: t.Intersect([ArnSchema, t.Unknown()]),
})

export const PublishStateMachineVersionInputSchema = t.Object(
  {
    stateMachineArn: t.Intersect([ArnSchema, t.Unknown()]),
    revisionId: t.Optional(t.Intersect([RevisionIdSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([VersionDescriptionSchema, t.Unknown()])),
  },
  { title: 'PublishStateMachineVersionInput' },
)

export const SendTaskFailureOutputSchema = t.Object({})

export const SendTaskFailureInputSchema = t.Object(
  {
    taskToken: t.Intersect([TaskTokenSchema, t.Unknown()]),
    error: t.Optional(t.Intersect([SensitiveErrorSchema, t.Unknown()])),
    cause: t.Optional(t.Intersect([SensitiveCauseSchema, t.Unknown()])),
  },
  { title: 'SendTaskFailureInput' },
)

export const TaskDoesNotExistSchema = t.Unknown()

export const TaskTimedOutSchema = t.Unknown()

export const SendTaskHeartbeatOutputSchema = t.Object({})

export const SendTaskHeartbeatInputSchema = t.Object(
  { taskToken: t.Intersect([TaskTokenSchema, t.Unknown()]) },
  { title: 'SendTaskHeartbeatInput' },
)

export const SendTaskSuccessOutputSchema = t.Object({})

export const SendTaskSuccessInputSchema = t.Object(
  {
    taskToken: t.Intersect([TaskTokenSchema, t.Unknown()]),
    output: t.Intersect([SensitiveDataSchema, t.Unknown()]),
  },
  { title: 'SendTaskSuccessInput' },
)

export const InvalidOutputSchema = t.Unknown()

export const StartExecutionOutputSchema = t.Object({
  executionArn: t.Intersect([ArnSchema, t.Unknown()]),
  startDate: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const StartExecutionInputSchema = t.Object(
  {
    stateMachineArn: t.Intersect([ArnSchema, t.Unknown()]),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    input: t.Optional(t.Intersect([SensitiveDataSchema, t.Unknown()])),
    traceHeader: t.Optional(t.Intersect([TraceHeaderSchema, t.Unknown()])),
  },
  { title: 'StartExecutionInput' },
)

export const ExecutionLimitExceededSchema = t.Unknown()

export const ExecutionAlreadyExistsSchema = t.Unknown()

export const InvalidExecutionInputSchema = t.Unknown()

export const SyncExecutionStatusSchema = t.UnionEnum(['SUCCEEDED', 'FAILED', 'TIMED_OUT'], {
  default: undefined,
})

export const BilledMemoryUsedSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const BilledDurationSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const BillingDetailsSchema = t.Object(
  {
    billedMemoryUsedInMB: t.Optional(t.Intersect([BilledMemoryUsedSchema, t.Unknown()])),
    billedDurationInMilliseconds: t.Optional(t.Intersect([BilledDurationSchema, t.Unknown()])),
  },
  { description: 'An object that describes workflow billing details.' },
)

export const StartSyncExecutionOutputSchema = t.Object({
  executionArn: t.Intersect([ArnSchema, t.Unknown()]),
  stateMachineArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  startDate: t.Intersect([TimestampSchema, t.Unknown()]),
  stopDate: t.Intersect([TimestampSchema, t.Unknown()]),
  status: t.Intersect([SyncExecutionStatusSchema, t.Unknown()]),
  error: t.Optional(t.Intersect([SensitiveErrorSchema, t.Unknown()])),
  cause: t.Optional(t.Intersect([SensitiveCauseSchema, t.Unknown()])),
  input: t.Optional(t.Intersect([SensitiveDataSchema, t.Unknown()])),
  inputDetails: t.Optional(CloudWatchEventsExecutionDataDetailsSchema),
  output: t.Optional(t.Intersect([SensitiveDataSchema, t.Unknown()])),
  outputDetails: t.Optional(CloudWatchEventsExecutionDataDetailsSchema),
  traceHeader: t.Optional(t.Intersect([TraceHeaderSchema, t.Unknown()])),
  billingDetails: t.Optional(t.Intersect([BillingDetailsSchema, t.Unknown()])),
})

export const StartSyncExecutionInputSchema = t.Object(
  {
    stateMachineArn: t.Intersect([ArnSchema, t.Unknown()]),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    input: t.Optional(t.Intersect([SensitiveDataSchema, t.Unknown()])),
    traceHeader: t.Optional(t.Intersect([TraceHeaderSchema, t.Unknown()])),
  },
  { title: 'StartSyncExecutionInput' },
)

export const StopExecutionOutputSchema = t.Object({
  stopDate: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const StopExecutionInputSchema = t.Object(
  {
    executionArn: t.Intersect([ArnSchema, t.Unknown()]),
    error: t.Optional(t.Intersect([SensitiveErrorSchema, t.Unknown()])),
    cause: t.Optional(t.Intersect([SensitiveCauseSchema, t.Unknown()])),
  },
  { title: 'StopExecutionInput' },
)

export const TagResourceOutputSchema = t.Object({})

export const TagResourceInputSchema = t.Object(
  {
    resourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceInput' },
)

export const UntagResourceOutputSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema)

export const UntagResourceInputSchema = t.Object(
  {
    resourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    tagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceInput' },
)

export const UpdateMapRunOutputSchema = t.Object({})

export const UpdateMapRunInputSchema = t.Object(
  {
    mapRunArn: t.Intersect([LongArnSchema, t.Unknown()]),
    maxConcurrency: t.Optional(t.Intersect([MaxConcurrencySchema, t.Unknown()])),
    toleratedFailurePercentage: t.Optional(
      t.Intersect([ToleratedFailurePercentageSchema, t.Unknown()]),
    ),
    toleratedFailureCount: t.Optional(t.Intersect([ToleratedFailureCountSchema, t.Unknown()])),
  },
  { title: 'UpdateMapRunInput' },
)

export const UpdateStateMachineOutputSchema = t.Object({
  updateDate: t.Intersect([TimestampSchema, t.Unknown()]),
  revisionId: t.Optional(t.Intersect([RevisionIdSchema, t.Unknown()])),
  stateMachineVersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const UpdateStateMachineInputSchema = t.Object(
  {
    stateMachineArn: t.Intersect([ArnSchema, t.Unknown()]),
    definition: t.Optional(t.Intersect([DefinitionSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    loggingConfiguration: t.Optional(t.Intersect([LoggingConfigurationSchema, t.Unknown()])),
    tracingConfiguration: t.Optional(t.Intersect([TracingConfigurationSchema, t.Unknown()])),
    publish: t.Optional(t.Intersect([PublishSchema, t.Unknown()])),
    versionDescription: t.Optional(t.Intersect([VersionDescriptionSchema, t.Unknown()])),
  },
  { title: 'UpdateStateMachineInput' },
)

export const MissingRequiredParameterSchema = t.Unknown()

export const UpdateStateMachineAliasOutputSchema = t.Object({
  updateDate: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const UpdateStateMachineAliasInputSchema = t.Object(
  {
    stateMachineAliasArn: t.Intersect([ArnSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([AliasDescriptionSchema, t.Unknown()])),
    routingConfiguration: t.Optional(t.Intersect([RoutingConfigurationListSchema, t.Unknown()])),
  },
  { title: 'UpdateStateMachineAliasInput' },
)
