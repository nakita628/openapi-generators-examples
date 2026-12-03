import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Arn = typeof ArnSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const CreateActivityOutputSchema = type({
  activityArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the created activity.',
    ),
  ),
  creationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the activity is created.'),
  ),
})

export type CreateActivityOutput = typeof CreateActivityOutputSchema.infer

export const NameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))

export type Name = typeof NameSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  'key?': type(TagKeySchema).and(type('unknown').describe('The key of a tag.')),
  'value?': type(TagValueSchema).and(type('unknown').describe('The value of a tag.')),
}).describe(
  '<p>Tags are key-value pairs that can be associated with Step Functions state machines and activities.</p> <p>An array of key-value pairs. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the <i>Amazon Web Services Billing and Cost Management User Guide</i>, and <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_iam-tags.html">Controlling Access Using IAM Tags</a>.</p> <p>Tags may only contain Unicode letters, digits, white space, or these symbols: <code>_ . : / = + - @</code>.</p>',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(TagSchema).array()

export type TagList = typeof TagListSchema.infer

export const CreateActivityInputSchema = type({
  name: type(NameSchema).and(
    type('unknown').describe(
      '<p>The name of the activity to create. This name must be unique for your Amazon Web Services account and region for 90 days. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/limits.html#service-limits-state-machine-executions"> Limits Related to State Machine Executions</a> in the <i>Step Functions Developer Guide</i>.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>The list of tags to add to a resource.</p> <p>An array of key-value pairs. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the <i>Amazon Web Services Billing and Cost Management User Guide</i>, and <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_iam-tags.html">Controlling Access Using IAM Tags</a>.</p> <p>Tags may only contain Unicode letters, digits, white space, or these symbols: <code>_ . : / = + - @</code>.</p>',
    ),
  ),
})

export type CreateActivityInput = typeof CreateActivityInputSchema.infer

export const ActivityLimitExceededSchema = type('unknown')

export type ActivityLimitExceeded = typeof ActivityLimitExceededSchema.infer

export const InvalidNameSchema = type('unknown')

export type InvalidName = typeof InvalidNameSchema.infer

export const TooManyTagsSchema = type('unknown')

export type TooManyTags = typeof TooManyTagsSchema.infer

export const CreateStateMachineOutputSchema = type({
  stateMachineArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the created state machine.',
    ),
  ),
  creationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the state machine is created.'),
  ),
  'stateMachineVersionArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the created state machine version. If you do not set the <code>publish</code> parameter to <code>true</code>, this field returns null value.',
    ),
  ),
})

export type CreateStateMachineOutput = typeof CreateStateMachineOutputSchema.infer

export const DefinitionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'))

export type Definition = typeof DefinitionSchema.infer

export const StateMachineTypeSchema = type("'STANDARD' | 'EXPRESS'")

export type StateMachineType = typeof StateMachineTypeSchema.infer

export const LogLevelSchema = type("'ALL' | 'ERROR' | 'FATAL' | 'OFF'")

export type LogLevel = typeof LogLevelSchema.infer

export const IncludeExecutionDataSchema = type('boolean')

export type IncludeExecutionData = typeof IncludeExecutionDataSchema.infer

export const CloudWatchLogsLogGroupSchema = type({
  'logGroupArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the the CloudWatch log group to which you want your logs emitted to. The ARN must end with <code>:*</code> ',
    ),
  ),
}).describe('<p/>')

export type CloudWatchLogsLogGroup = typeof CloudWatchLogsLogGroupSchema.infer

export const LogDestinationSchema = type({
  'cloudWatchLogsLogGroup?': type(CloudWatchLogsLogGroupSchema).and(
    type('unknown').describe(
      'An object describing a CloudWatch log group. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-logs-loggroup.html">AWS::Logs::LogGroup</a> in the CloudFormation User Guide.',
    ),
  ),
}).describe('<p/>')

export type LogDestination = typeof LogDestinationSchema.infer

export const LogDestinationListSchema = type(LogDestinationSchema).array()

export type LogDestinationList = typeof LogDestinationListSchema.infer

export const LoggingConfigurationSchema = type({
  'level?': type(LogLevelSchema).and(
    type('unknown').describe('Defines which category of execution history events are logged.'),
  ),
  'includeExecutionData?': type(IncludeExecutionDataSchema).and(
    type('unknown').describe(
      'Determines whether execution data is included in your log. When set to <code>false</code>, data is excluded.',
    ),
  ),
  'destinations?': type(LogDestinationListSchema).and(
    type('unknown').describe(
      'An array of objects that describes where your execution history events will be logged. Limited to size 1. Required, if your log level is not set to <code>OFF</code>.',
    ),
  ),
}).describe(
  'The <code>LoggingConfiguration</code> data type is used to set CloudWatch Logs options.',
)

export type LoggingConfiguration = typeof LoggingConfigurationSchema.infer

export const EnabledSchema = type('boolean')

export type Enabled = typeof EnabledSchema.infer

export const TracingConfigurationSchema = type({
  'enabled?': type(EnabledSchema).and(
    type('unknown').describe('When set to <code>true</code>, X-Ray tracing is enabled.'),
  ),
}).describe(
  "Selects whether or not the state machine's X-Ray tracing is enabled. Default is <code>false</code> ",
)

export type TracingConfiguration = typeof TracingConfigurationSchema.infer

export const PublishSchema = type('boolean')

export type Publish = typeof PublishSchema.infer

export const VersionDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type VersionDescription = typeof VersionDescriptionSchema.infer

export const CreateStateMachineInputSchema = type({
  name: type(NameSchema).and(
    type('unknown').describe(
      '<p>The name of the state machine. </p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
    ),
  ),
  definition: type(DefinitionSchema).and(
    type('unknown').describe(
      'The Amazon States Language definition of the state machine. See <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-amazon-states-language.html">Amazon States Language</a>.',
    ),
  ),
  roleArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role to use for this state machine.',
    ),
  ),
  'type?': type(StateMachineTypeSchema).and(
    type('unknown').describe(
      'Determines whether a Standard or Express state machine is created. The default is <code>STANDARD</code>. You cannot update the <code>type</code> of a state machine once it has been created.',
    ),
  ),
  'loggingConfiguration?': type(LoggingConfigurationSchema).and(
    type('unknown').describe(
      '<p>Defines what execution history events are logged and where they are logged.</p> <note> <p>By default, the <code>level</code> is set to <code>OFF</code>. For more information see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/cloudwatch-log-level.html">Log Levels</a> in the Step Functions User Guide.</p> </note>',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>Tags to be added when creating a state machine.</p> <p>An array of key-value pairs. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the <i>Amazon Web Services Billing and Cost Management User Guide</i>, and <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_iam-tags.html">Controlling Access Using IAM Tags</a>.</p> <p>Tags may only contain Unicode letters, digits, white space, or these symbols: <code>_ . : / = + - @</code>.</p>',
    ),
  ),
  'tracingConfiguration?': type(TracingConfigurationSchema).and(
    type('unknown').describe('Selects whether X-Ray tracing is enabled.'),
  ),
  'publish?': type(PublishSchema).and(
    type('unknown').describe(
      'Set to <code>true</code> to publish the first version of the state machine during creation. The default is <code>false</code>.',
    ),
  ),
  'versionDescription?': type(VersionDescriptionSchema).and(
    type('unknown').describe(
      'Sets description about the state machine version. You can only set the description if the <code>publish</code> parameter is set to <code>true</code>. Otherwise, if you set <code>versionDescription</code>, but <code>publish</code> to <code>false</code>, this API action throws <code>ValidationException</code>.',
    ),
  ),
})

export type CreateStateMachineInput = typeof CreateStateMachineInputSchema.infer

export const InvalidArnSchema = type('unknown')

export type InvalidArn = typeof InvalidArnSchema.infer

export const InvalidDefinitionSchema = type('unknown')

export type InvalidDefinition = typeof InvalidDefinitionSchema.infer

export const InvalidLoggingConfigurationSchema = type('unknown')

export type InvalidLoggingConfiguration = typeof InvalidLoggingConfigurationSchema.infer

export const InvalidTracingConfigurationSchema = type('unknown')

export type InvalidTracingConfiguration = typeof InvalidTracingConfigurationSchema.infer

export const StateMachineAlreadyExistsSchema = type('unknown')

export type StateMachineAlreadyExists = typeof StateMachineAlreadyExistsSchema.infer

export const StateMachineDeletingSchema = type('unknown')

export type StateMachineDeleting = typeof StateMachineDeletingSchema.infer

export const StateMachineLimitExceededSchema = type('unknown')

export type StateMachineLimitExceeded = typeof StateMachineLimitExceededSchema.infer

export const StateMachineTypeNotSupportedSchema = type('unknown')

export type StateMachineTypeNotSupported = typeof StateMachineTypeNotSupportedSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const CreateStateMachineAliasOutputSchema = type({
  stateMachineAliasArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the created state machine alias.',
    ),
  ),
  creationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the state machine alias was created.'),
  ),
})

export type CreateStateMachineAliasOutput = typeof CreateStateMachineAliasOutputSchema.infer

export const AliasDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type AliasDescription = typeof AliasDescriptionSchema.infer

export const CharacterRestrictedNameSchema = type('string')
  .and(/^(?=.*[a-zA-Z_\-\.])[a-zA-Z0-9_\-\.]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))

export type CharacterRestrictedName = typeof CharacterRestrictedNameSchema.infer

export const VersionWeightSchema = type('number.integer >= 0 & number.integer <= 100')

export type VersionWeight = typeof VersionWeightSchema.infer

export const RoutingConfigurationListItemSchema = type({
  stateMachineVersionArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) that identifies one or two state machine versions defined in the routing configuration.</p> <p>If you specify the ARN of a second version, it must belong to the same state machine as the first version.</p>',
    ),
  ),
  weight: type(VersionWeightSchema).and(
    type('unknown').describe(
      'The percentage of traffic you want to route to the second state machine version. The sum of the weights in the routing configuration must be equal to 100.',
    ),
  ),
}).describe(
  'Contains details about the routing configuration of a state machine alias. In a routing configuration, you define an array of objects that specify up to two state machine versions. You also specify the percentage of traffic to be routed to each version.',
)

export type RoutingConfigurationListItem = typeof RoutingConfigurationListItemSchema.infer

export const RoutingConfigurationListSchema = type(
  type(RoutingConfigurationListItemSchema).array(),
).and(type('1 <= unknown[] <= 2'))

export type RoutingConfigurationList = typeof RoutingConfigurationListSchema.infer

export const CreateStateMachineAliasInputSchema = type({
  'description?': type(AliasDescriptionSchema).and(
    type('unknown').describe('A description for the state machine alias.'),
  ),
  name: type(CharacterRestrictedNameSchema).and(
    type('unknown').describe(
      "<p>The name of the state machine alias.</p> <p>To avoid conflict with version ARNs, don't use an integer in the name of the alias.</p>",
    ),
  ),
  routingConfiguration: type(RoutingConfigurationListSchema).and(
    type('unknown').describe(
      'The routing configuration of a state machine alias. The routing configuration shifts execution traffic between two state machine versions. <code>routingConfiguration</code> contains an array of <code>RoutingConfig</code> objects that specify up to two state machine versions. Step Functions then randomly choses which version to run an execution with based on the weight assigned to each <code>RoutingConfig</code>.',
    ),
  ),
})

export type CreateStateMachineAliasInput = typeof CreateStateMachineAliasInputSchema.infer

export const ResourceNotFoundSchema = type('unknown')

export type ResourceNotFound = typeof ResourceNotFoundSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const DeleteActivityOutputSchema = type({})

export type DeleteActivityOutput = typeof DeleteActivityOutputSchema.infer

export const DeleteActivityInputSchema = type({
  activityArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the activity to delete.'),
  ),
})

export type DeleteActivityInput = typeof DeleteActivityInputSchema.infer

export const DeleteStateMachineOutputSchema = type({})

export type DeleteStateMachineOutput = typeof DeleteStateMachineOutputSchema.infer

export const DeleteStateMachineInputSchema = type({
  stateMachineArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the state machine to delete.'),
  ),
})

export type DeleteStateMachineInput = typeof DeleteStateMachineInputSchema.infer

export const DeleteStateMachineAliasOutputSchema = type({})

export type DeleteStateMachineAliasOutput = typeof DeleteStateMachineAliasOutputSchema.infer

export const DeleteStateMachineAliasInputSchema = type({
  stateMachineAliasArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the state machine alias to delete.',
    ),
  ),
})

export type DeleteStateMachineAliasInput = typeof DeleteStateMachineAliasInputSchema.infer

export const DeleteStateMachineVersionOutputSchema = type({})

export type DeleteStateMachineVersionOutput = typeof DeleteStateMachineVersionOutputSchema.infer

export const LongArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))

export type LongArn = typeof LongArnSchema.infer

export const DeleteStateMachineVersionInputSchema = type({
  stateMachineVersionArn: type(LongArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the state machine version to delete.',
    ),
  ),
})

export type DeleteStateMachineVersionInput = typeof DeleteStateMachineVersionInputSchema.infer

export const DescribeActivityOutputSchema = type({
  activityArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) that identifies the activity.'),
  ),
  name: type(NameSchema).and(
    type('unknown').describe(
      '<p>The name of the activity.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
    ),
  ),
  creationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the activity is created.'),
  ),
})

export type DescribeActivityOutput = typeof DescribeActivityOutputSchema.infer

export const DescribeActivityInputSchema = type({
  activityArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the activity to describe.'),
  ),
})

export type DescribeActivityInput = typeof DescribeActivityInputSchema.infer

export const ActivityDoesNotExistSchema = type('unknown')

export type ActivityDoesNotExist = typeof ActivityDoesNotExistSchema.infer

export const ExecutionStatusSchema = type(
  "'RUNNING' | 'SUCCEEDED' | 'FAILED' | 'TIMED_OUT' | 'ABORTED'",
)

export type ExecutionStatus = typeof ExecutionStatusSchema.infer

export const SensitiveDataSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'),
)

export type SensitiveData = typeof SensitiveDataSchema.infer

export const IncludedDetailsSchema = type('boolean')

export type IncludedDetails = typeof IncludedDetailsSchema.infer

export const CloudWatchEventsExecutionDataDetailsSchema = type({
  'included?': type(IncludedDetailsSchema).and(
    type('unknown').describe(
      'Indicates whether input or output was included in the response. Always <code>true</code> for API calls. ',
    ),
  ),
}).describe('Provides details about execution input or output.')

export type CloudWatchEventsExecutionDataDetails =
  typeof CloudWatchEventsExecutionDataDetailsSchema.infer

export const TraceHeaderSchema = type('string')
  .and(/\p{ASCII}*/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TraceHeader = typeof TraceHeaderSchema.infer

export const SensitiveErrorSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type SensitiveError = typeof SensitiveErrorSchema.infer

export const SensitiveCauseSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'))

export type SensitiveCause = typeof SensitiveCauseSchema.infer

export const DescribeExecutionOutputSchema = type({
  executionArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) that identifies the execution.'),
  ),
  stateMachineArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the executed stated machine.'),
  ),
  'name?': type(NameSchema).and(
    type('unknown').describe(
      '<p>The name of the execution.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
    ),
  ),
  status: type(ExecutionStatusSchema).and(
    type('unknown').describe('The current status of the execution.'),
  ),
  startDate: type(TimestampSchema).and(
    type('unknown').describe('The date the execution is started.'),
  ),
  'stopDate?': type(TimestampSchema).and(
    type('unknown').describe('If the execution ended, the date the execution stopped.'),
  ),
  'input?': type(SensitiveDataSchema).and(
    type('unknown').describe(
      'The string that contains the JSON input data of the execution. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
    ),
  ),
  'inputDetails?': CloudWatchEventsExecutionDataDetailsSchema,
  'output?': type(SensitiveDataSchema).and(
    type('unknown').describe(
      '<p>The JSON output data of the execution. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.</p> <note> <p>This field is set only if the execution succeeds. If the execution fails, this field is null.</p> </note>',
    ),
  ),
  'outputDetails?': CloudWatchEventsExecutionDataDetailsSchema,
  'traceHeader?': type(TraceHeaderSchema).and(
    type('unknown').describe('The X-Ray trace header that was passed to the execution.'),
  ),
  'mapRunArn?': type(LongArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies a Map Run, which dispatched this execution.',
    ),
  ),
  'error?': type(SensitiveErrorSchema).and(
    type('unknown').describe('The error string if the state machine execution failed.'),
  ),
  'cause?': type(SensitiveCauseSchema).and(
    type('unknown').describe('The cause string if the state machine execution failed.'),
  ),
  'stateMachineVersionArn?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the state machine version associated with the execution. The version ARN is a combination of state machine ARN and the version number separated by a colon (:). For example, <code>stateMachineARN:1</code>.</p> <p>If you start an execution from a <code>StartExecution</code> request without specifying a state machine version or alias ARN, Step Functions returns a null value.</p>',
    ),
  ),
  'stateMachineAliasArn?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the state machine alias associated with the execution. The alias ARN is a combination of state machine ARN and the alias name separated by a colon (:). For example, <code>stateMachineARN:PROD</code>.</p> <p>If you start an execution from a <code>StartExecution</code> request with a state machine version ARN, this field will be null.</p>',
    ),
  ),
})

export type DescribeExecutionOutput = typeof DescribeExecutionOutputSchema.infer

export const DescribeExecutionInputSchema = type({
  executionArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the execution to describe.'),
  ),
})

export type DescribeExecutionInput = typeof DescribeExecutionInputSchema.infer

export const ExecutionDoesNotExistSchema = type('unknown')

export type ExecutionDoesNotExist = typeof ExecutionDoesNotExistSchema.infer

export const MapRunStatusSchema = type("'RUNNING' | 'SUCCEEDED' | 'FAILED' | 'ABORTED'")

export type MapRunStatus = typeof MapRunStatusSchema.infer

export const MaxConcurrencySchema = type('number.integer >= 0')

export type MaxConcurrency = typeof MaxConcurrencySchema.infer

export const ToleratedFailurePercentageSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .atLeast(0)
  .atMost(100)

export type ToleratedFailurePercentage = typeof ToleratedFailurePercentageSchema.infer

export const ToleratedFailureCountSchema = type('number.integer >= 0')

export type ToleratedFailureCount = typeof ToleratedFailureCountSchema.infer

export const UnsignedLongSchema = type('number.integer >= 0')

export type UnsignedLong = typeof UnsignedLongSchema.infer

export const MapRunItemCountsSchema = type({
  pending: type(UnsignedLongSchema).and(
    type('unknown').describe(
      "The total number of items to process in child workflow executions that haven't started running yet.",
    ),
  ),
  running: type(UnsignedLongSchema).and(
    type('unknown').describe(
      'The total number of items being processed in child workflow executions that are currently in-progress.',
    ),
  ),
  succeeded: type(UnsignedLongSchema).and(
    type('unknown').describe(
      'The total number of items processed in child workflow executions that have completed successfully.',
    ),
  ),
  failed: type(UnsignedLongSchema).and(
    type('unknown').describe(
      'The total number of items processed in child workflow executions that have failed.',
    ),
  ),
  timedOut: type(UnsignedLongSchema).and(
    type('unknown').describe(
      'The total number of items processed in child workflow executions that have timed out.',
    ),
  ),
  aborted: type(UnsignedLongSchema).and(
    type('unknown').describe(
      'The total number of items processed in child workflow executions that were either stopped by the user or by Step Functions, because the Map Run failed.',
    ),
  ),
  total: type(UnsignedLongSchema).and(
    type('unknown').describe(
      'The total number of items processed in all the child workflow executions started by a Map Run.',
    ),
  ),
  resultsWritten: type(UnsignedLongSchema).and(
    type('unknown').describe(
      'Returns the count of items whose results were written by <code>ResultWriter</code>. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/input-output-resultwriter.html">ResultWriter</a> in the <i>Step Functions Developer Guide</i>.',
    ),
  ),
}).describe(
  'Contains details about items that were processed in all of the child workflow executions that were started by a Map Run.',
)

export type MapRunItemCounts = typeof MapRunItemCountsSchema.infer

export const MapRunExecutionCountsSchema = type({
  pending: type(UnsignedLongSchema).and(
    type('unknown').describe(
      "The total number of child workflow executions that were started by a Map Run, but haven't started executing yet. ",
    ),
  ),
  running: type(UnsignedLongSchema).and(
    type('unknown').describe(
      'The total number of child workflow executions that were started by a Map Run and are currently in-progress.',
    ),
  ),
  succeeded: type(UnsignedLongSchema).and(
    type('unknown').describe(
      'The total number of child workflow executions that were started by a Map Run and have completed successfully.',
    ),
  ),
  failed: type(UnsignedLongSchema).and(
    type('unknown').describe(
      'The total number of child workflow executions that were started by a Map Run, but have failed.',
    ),
  ),
  timedOut: type(UnsignedLongSchema).and(
    type('unknown').describe(
      'The total number of child workflow executions that were started by a Map Run and have timed out.',
    ),
  ),
  aborted: type(UnsignedLongSchema).and(
    type('unknown').describe(
      'The total number of child workflow executions that were started by a Map Run and were running, but were either stopped by the user or by Step Functions because the Map Run failed. ',
    ),
  ),
  total: type(UnsignedLongSchema).and(
    type('unknown').describe(
      'The total number of child workflow executions that were started by a Map Run.',
    ),
  ),
  resultsWritten: type(UnsignedLongSchema).and(
    type('unknown').describe(
      'Returns the count of child workflow executions whose results were written by <code>ResultWriter</code>. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/input-output-resultwriter.html">ResultWriter</a> in the <i>Step Functions Developer Guide</i>.',
    ),
  ),
}).describe('Contains details about all of the child workflow executions started by a Map Run.')

export type MapRunExecutionCounts = typeof MapRunExecutionCountsSchema.infer

export const DescribeMapRunOutputSchema = type({
  mapRunArn: type(LongArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) that identifies a Map Run.'),
  ),
  executionArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the execution in which the Map Run was started.',
    ),
  ),
  status: type(MapRunStatusSchema).and(
    type('unknown').describe('The current status of the Map Run.'),
  ),
  startDate: type(TimestampSchema).and(
    type('unknown').describe('The date when the Map Run was started.'),
  ),
  'stopDate?': type(TimestampSchema).and(
    type('unknown').describe('The date when the Map Run was stopped.'),
  ),
  maxConcurrency: type(MaxConcurrencySchema).and(
    type('unknown').describe(
      'The maximum number of child workflow executions configured to run in parallel for the Map Run at the same time.',
    ),
  ),
  toleratedFailurePercentage: type(ToleratedFailurePercentageSchema).and(
    type('unknown').describe(
      'The maximum percentage of failed child workflow executions before the Map Run fails.',
    ),
  ),
  toleratedFailureCount: type(ToleratedFailureCountSchema).and(
    type('unknown').describe(
      'The maximum number of failed child workflow executions before the Map Run fails.',
    ),
  ),
  itemCounts: type(MapRunItemCountsSchema).and(
    type('unknown').describe(
      'A JSON object that contains information about the total number of items, and the item count for each processing status, such as <code>pending</code> and <code>failed</code>.',
    ),
  ),
  executionCounts: type(MapRunExecutionCountsSchema).and(
    type('unknown').describe(
      'A JSON object that contains information about the total number of child workflow executions for the Map Run, and the count of child workflow executions for each status, such as <code>failed</code> and <code>succeeded</code>.',
    ),
  ),
})

export type DescribeMapRunOutput = typeof DescribeMapRunOutputSchema.infer

export const DescribeMapRunInputSchema = type({
  mapRunArn: type(LongArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) that identifies a Map Run.'),
  ),
})

export type DescribeMapRunInput = typeof DescribeMapRunInputSchema.infer

export const StateMachineStatusSchema = type("'ACTIVE' | 'DELETING'")

export type StateMachineStatus = typeof StateMachineStatusSchema.infer

export const MapRunLabelSchema = type('string')

export type MapRunLabel = typeof MapRunLabelSchema.infer

export const RevisionIdSchema = type('string')

export type RevisionId = typeof RevisionIdSchema.infer

export const DescribeStateMachineOutputSchema = type({
  stateMachineArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) that identifies the state machine.</p> <p>If you specified a state machine version ARN in your request, the API returns the version ARN. The version ARN is a combination of state machine ARN and the version number separated by a colon (:). For example, <code>stateMachineARN:1</code>.</p>',
    ),
  ),
  name: type(NameSchema).and(
    type('unknown').describe(
      '<p>The name of the state machine.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
    ),
  ),
  'status?': type(StateMachineStatusSchema).and(
    type('unknown').describe('The current status of the state machine.'),
  ),
  definition: type(DefinitionSchema).and(
    type('unknown').describe(
      'The Amazon States Language definition of the state machine. See <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-amazon-states-language.html">Amazon States Language</a>.',
    ),
  ),
  roleArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role used when creating this state machine. (The IAM role maintains security by granting Step Functions access to Amazon Web Services resources.)',
    ),
  ),
  type: type(StateMachineTypeSchema).and(
    type('unknown').describe(
      'The <code>type</code> of the state machine (<code>STANDARD</code> or <code>EXPRESS</code>).',
    ),
  ),
  creationDate: type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The date the state machine is created.</p> <p>For a state machine version, <code>creationDate</code> is the date the version was created.</p>',
    ),
  ),
  'loggingConfiguration?': LoggingConfigurationSchema,
  'tracingConfiguration?': type(TracingConfigurationSchema).and(
    type('unknown').describe('Selects whether X-Ray tracing is enabled.'),
  ),
  'label?': type(MapRunLabelSchema).and(
    type('unknown').describe(
      'A user-defined or an auto-generated string that identifies a <code>Map</code> state. This parameter is present only if the <code>stateMachineArn</code> specified in input is a qualified state machine ARN.',
    ),
  ),
  'revisionId?': type(RevisionIdSchema).and(
    type('unknown').describe(
      '<p>The revision identifier for the state machine.</p> <p>Use the <code>revisionId</code> parameter to compare between versions of a state machine configuration used for executions without performing a diff of the properties, such as <code>definition</code> and <code>roleArn</code>.</p>',
    ),
  ),
  'description?': type(VersionDescriptionSchema).and(
    type('unknown').describe('The description of the state machine version.'),
  ),
})

export type DescribeStateMachineOutput = typeof DescribeStateMachineOutputSchema.infer

export const DescribeStateMachineInputSchema = type({
  stateMachineArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the state machine for which you want the information.</p> <p>If you specify a state machine version ARN, this API returns details about that version. The version ARN is a combination of state machine ARN and the version number separated by a colon (:). For example, <code>stateMachineARN:1</code>.</p>',
    ),
  ),
})

export type DescribeStateMachineInput = typeof DescribeStateMachineInputSchema.infer

export const StateMachineDoesNotExistSchema = type('unknown')

export type StateMachineDoesNotExist = typeof StateMachineDoesNotExistSchema.infer

export const DescribeStateMachineAliasOutputSchema = type({
  'stateMachineAliasArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the state machine alias.'),
  ),
  'name?': type(NameSchema).and(type('unknown').describe('The name of the state machine alias.')),
  'description?': type(AliasDescriptionSchema).and(
    type('unknown').describe('A description of the alias.'),
  ),
  'routingConfiguration?': type(RoutingConfigurationListSchema).and(
    type('unknown').describe('The routing configuration of the alias.'),
  ),
  'creationDate?': type(TimestampSchema).and(
    type('unknown').describe('The date the state machine alias was created.'),
  ),
  'updateDate?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The date the state machine alias was last updated.</p> <p>For a newly created state machine, this is the same as the creation date.</p>',
    ),
  ),
})

export type DescribeStateMachineAliasOutput = typeof DescribeStateMachineAliasOutputSchema.infer

export const DescribeStateMachineAliasInputSchema = type({
  stateMachineAliasArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the state machine alias.'),
  ),
})

export type DescribeStateMachineAliasInput = typeof DescribeStateMachineAliasInputSchema.infer

export const DescribeStateMachineForExecutionOutputSchema = type({
  stateMachineArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the state machine associated with the execution.',
    ),
  ),
  name: type(NameSchema).and(
    type('unknown').describe('The name of the state machine associated with the execution.'),
  ),
  definition: type(DefinitionSchema).and(
    type('unknown').describe(
      'The Amazon States Language definition of the state machine. See <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-amazon-states-language.html">Amazon States Language</a>.',
    ),
  ),
  roleArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role of the State Machine for the execution. ',
    ),
  ),
  updateDate: type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time the state machine associated with an execution was updated. For a newly created state machine, this is the creation date.',
    ),
  ),
  'loggingConfiguration?': LoggingConfigurationSchema,
  'tracingConfiguration?': type(TracingConfigurationSchema).and(
    type('unknown').describe('Selects whether X-Ray tracing is enabled.'),
  ),
  'mapRunArn?': type(LongArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Map Run that started the child workflow execution. This field is returned only if the <code>executionArn</code> is a child workflow execution that was started by a Distributed Map state.',
    ),
  ),
  'label?': type(MapRunLabelSchema).and(
    type('unknown').describe(
      'A user-defined or an auto-generated string that identifies a <code>Map</code> state. This ﬁeld is returned only if the <code>executionArn</code> is a child workflow execution that was started by a Distributed Map state.',
    ),
  ),
  'revisionId?': type(RevisionIdSchema).and(
    type('unknown').describe(
      '<p>The revision identifier for the state machine. The first revision ID when you create the state machine is null.</p> <p>Use the state machine <code>revisionId</code> parameter to compare the revision of a state machine with the configuration of the state machine used for executions without performing a diff of the properties, such as <code>definition</code> and <code>roleArn</code>.</p>',
    ),
  ),
})

export type DescribeStateMachineForExecutionOutput =
  typeof DescribeStateMachineForExecutionOutputSchema.infer

export const DescribeStateMachineForExecutionInputSchema = type({
  executionArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the execution you want state machine information for.',
    ),
  ),
})

export type DescribeStateMachineForExecutionInput =
  typeof DescribeStateMachineForExecutionInputSchema.infer

export const TaskTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type TaskToken = typeof TaskTokenSchema.infer

export const SensitiveDataJobInputSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'),
)

export type SensitiveDataJobInput = typeof SensitiveDataJobInputSchema.infer

export const GetActivityTaskOutputSchema = type({
  'taskToken?': type(TaskTokenSchema).and(
    type('unknown').describe(
      'A token that identifies the scheduled task. This token must be copied and included in subsequent calls to <a>SendTaskHeartbeat</a>, <a>SendTaskSuccess</a> or <a>SendTaskFailure</a> in order to report the progress or completion of the task.',
    ),
  ),
  'input?': type(SensitiveDataJobInputSchema).and(
    type('unknown').describe(
      'The string that contains the JSON input data for the task. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
    ),
  ),
})

export type GetActivityTaskOutput = typeof GetActivityTaskOutputSchema.infer

export const GetActivityTaskInputSchema = type({
  activityArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the activity to retrieve tasks from (assigned when you create the task using <a>CreateActivity</a>.)',
    ),
  ),
  'workerName?': type(NameSchema).and(
    type('unknown').describe(
      'You can provide an arbitrary name in order to identify the worker that the task is assigned to. This name is used when it is logged in the execution history.',
    ),
  ),
})

export type GetActivityTaskInput = typeof GetActivityTaskInputSchema.infer

export const ActivityWorkerLimitExceededSchema = type('unknown')

export type ActivityWorkerLimitExceeded = typeof ActivityWorkerLimitExceededSchema.infer

export const HistoryEventTypeSchema = type.enumerated(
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
)

export type HistoryEventType = typeof HistoryEventTypeSchema.infer

export const EventIdSchema = type('number.integer')

export type EventId = typeof EventIdSchema.infer

export const ActivityFailedEventDetailsSchema = type({
  'error?': type(SensitiveErrorSchema).and(
    type('unknown').describe('The error code of the failure.'),
  ),
  'cause?': type(SensitiveCauseSchema).and(
    type('unknown').describe('A more detailed explanation of the cause of the failure.'),
  ),
}).describe('Contains details about an activity that failed during an execution.')

export type ActivityFailedEventDetails = typeof ActivityFailedEventDetailsSchema.infer

export const ActivityScheduleFailedEventDetailsSchema = type({
  'error?': type(SensitiveErrorSchema).and(
    type('unknown').describe('The error code of the failure.'),
  ),
  'cause?': type(SensitiveCauseSchema).and(
    type('unknown').describe('A more detailed explanation of the cause of the failure.'),
  ),
}).describe(
  'Contains details about an activity schedule failure that occurred during an execution.',
)

export type ActivityScheduleFailedEventDetails =
  typeof ActivityScheduleFailedEventDetailsSchema.infer

export const TruncatedSchema = type('boolean')

export type Truncated = typeof TruncatedSchema.infer

export const HistoryEventExecutionDataDetailsSchema = type({
  'truncated?': type(TruncatedSchema).and(
    type('unknown').describe(
      'Indicates whether input or output was truncated in the response. Always <code>false</code> for API calls.',
    ),
  ),
}).describe('Provides details about input or output in an execution history event.')

export type HistoryEventExecutionDataDetails = typeof HistoryEventExecutionDataDetailsSchema.infer

export const TimeoutInSecondsSchema = type('number.integer')

export type TimeoutInSeconds = typeof TimeoutInSecondsSchema.infer

export const ActivityScheduledEventDetailsSchema = type({
  resource: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the scheduled activity.'),
  ),
  'input?': type(SensitiveDataSchema).and(
    type('unknown').describe(
      'The JSON data input to the activity task. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
    ),
  ),
  'inputDetails?': type(HistoryEventExecutionDataDetailsSchema).and(
    type('unknown').describe('Contains details about the input for an execution history event.'),
  ),
  'timeoutInSeconds?': type(TimeoutInSecondsSchema).and(
    type('unknown').describe('The maximum allowed duration of the activity task.'),
  ),
  'heartbeatInSeconds?': type(TimeoutInSecondsSchema).and(
    type('unknown').describe(
      'The maximum allowed duration between two heartbeats for the activity task.',
    ),
  ),
}).describe('Contains details about an activity scheduled during an execution.')

export type ActivityScheduledEventDetails = typeof ActivityScheduledEventDetailsSchema.infer

export const IdentitySchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type Identity = typeof IdentitySchema.infer

export const ActivityStartedEventDetailsSchema = type({
  'workerName?': type(IdentitySchema).and(
    type('unknown').describe(
      'The name of the worker that the task is assigned to. These names are provided by the workers when calling <a>GetActivityTask</a>.',
    ),
  ),
}).describe('Contains details about the start of an activity during an execution.')

export type ActivityStartedEventDetails = typeof ActivityStartedEventDetailsSchema.infer

export const ActivitySucceededEventDetailsSchema = type({
  'output?': type(SensitiveDataSchema).and(
    type('unknown').describe(
      'The JSON data output by the activity task. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
    ),
  ),
  'outputDetails?': type(HistoryEventExecutionDataDetailsSchema).and(
    type('unknown').describe('Contains details about the output of an execution history event.'),
  ),
}).describe('Contains details about an activity that successfully terminated during an execution.')

export type ActivitySucceededEventDetails = typeof ActivitySucceededEventDetailsSchema.infer

export const ActivityTimedOutEventDetailsSchema = type({
  'error?': type(SensitiveErrorSchema).and(
    type('unknown').describe('The error code of the failure.'),
  ),
  'cause?': type(SensitiveCauseSchema).and(
    type('unknown').describe('A more detailed explanation of the cause of the timeout.'),
  ),
}).describe('Contains details about an activity timeout that occurred during an execution.')

export type ActivityTimedOutEventDetails = typeof ActivityTimedOutEventDetailsSchema.infer

export const TaskFailedEventDetailsSchema = type({
  resourceType: type(NameSchema).and(
    type('unknown').describe('The service name of the resource in a task state.'),
  ),
  resource: type(NameSchema).and(
    type('unknown').describe('The action of the resource called by a task state.'),
  ),
  'error?': type(SensitiveErrorSchema).and(
    type('unknown').describe('The error code of the failure.'),
  ),
  'cause?': type(SensitiveCauseSchema).and(
    type('unknown').describe('A more detailed explanation of the cause of the failure.'),
  ),
}).describe('Contains details about a task failure event.')

export type TaskFailedEventDetails = typeof TaskFailedEventDetailsSchema.infer

export const ConnectorParametersSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'))

export type ConnectorParameters = typeof ConnectorParametersSchema.infer

export const TaskCredentialsSchema = type({
  'roleArn?': type(LongArnSchema).and(
    type('unknown').describe(
      'The ARN of an IAM role that Step Functions assumes for the task. The role can allow cross-account access to resources.',
    ),
  ),
}).describe('Contains details about the credentials that Step Functions uses for a task.')

export type TaskCredentials = typeof TaskCredentialsSchema.infer

export const TaskScheduledEventDetailsSchema = type({
  resourceType: type(NameSchema).and(
    type('unknown').describe('The service name of the resource in a task state.'),
  ),
  resource: type(NameSchema).and(
    type('unknown').describe('The action of the resource called by a task state.'),
  ),
  region: type(NameSchema).and(type('unknown').describe('The region of the scheduled task')),
  parameters: type(ConnectorParametersSchema).and(
    type('unknown').describe(
      'The JSON data passed to the resource referenced in a task state. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
    ),
  ),
  'timeoutInSeconds?': type(TimeoutInSecondsSchema).and(
    type('unknown').describe('The maximum allowed duration of the task.'),
  ),
  'heartbeatInSeconds?': type(TimeoutInSecondsSchema).and(
    type('unknown').describe('The maximum allowed duration between two heartbeats for the task.'),
  ),
  'taskCredentials?': type(TaskCredentialsSchema).and(
    type('unknown').describe('The credentials that Step Functions uses for the task.'),
  ),
}).describe('Contains details about a task scheduled during an execution.')

export type TaskScheduledEventDetails = typeof TaskScheduledEventDetailsSchema.infer

export const TaskStartFailedEventDetailsSchema = type({
  resourceType: type(NameSchema).and(
    type('unknown').describe('The service name of the resource in a task state.'),
  ),
  resource: type(NameSchema).and(
    type('unknown').describe('The action of the resource called by a task state.'),
  ),
  'error?': type(SensitiveErrorSchema).and(
    type('unknown').describe('The error code of the failure.'),
  ),
  'cause?': type(SensitiveCauseSchema).and(
    type('unknown').describe('A more detailed explanation of the cause of the failure.'),
  ),
}).describe('Contains details about a task that failed to start during an execution.')

export type TaskStartFailedEventDetails = typeof TaskStartFailedEventDetailsSchema.infer

export const TaskStartedEventDetailsSchema = type({
  resourceType: type(NameSchema).and(
    type('unknown').describe('The service name of the resource in a task state.'),
  ),
  resource: type(NameSchema).and(
    type('unknown').describe('The action of the resource called by a task state.'),
  ),
}).describe('Contains details about the start of a task during an execution.')

export type TaskStartedEventDetails = typeof TaskStartedEventDetailsSchema.infer

export const TaskSubmitFailedEventDetailsSchema = type({
  resourceType: type(NameSchema).and(
    type('unknown').describe('The service name of the resource in a task state.'),
  ),
  resource: type(NameSchema).and(
    type('unknown').describe('The action of the resource called by a task state.'),
  ),
  'error?': type(SensitiveErrorSchema).and(
    type('unknown').describe('The error code of the failure.'),
  ),
  'cause?': type(SensitiveCauseSchema).and(
    type('unknown').describe('A more detailed explanation of the cause of the failure.'),
  ),
}).describe('Contains details about a task that failed to submit during an execution.')

export type TaskSubmitFailedEventDetails = typeof TaskSubmitFailedEventDetailsSchema.infer

export const TaskSubmittedEventDetailsSchema = type({
  resourceType: type(NameSchema).and(
    type('unknown').describe('The service name of the resource in a task state.'),
  ),
  resource: type(NameSchema).and(
    type('unknown').describe('The action of the resource called by a task state.'),
  ),
  'output?': type(SensitiveDataSchema).and(
    type('unknown').describe(
      'The response from a resource when a task has started. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
    ),
  ),
  'outputDetails?': type(HistoryEventExecutionDataDetailsSchema).and(
    type('unknown').describe('Contains details about the output of an execution history event.'),
  ),
}).describe('Contains details about a task submitted to a resource .')

export type TaskSubmittedEventDetails = typeof TaskSubmittedEventDetailsSchema.infer

export const TaskSucceededEventDetailsSchema = type({
  resourceType: type(NameSchema).and(
    type('unknown').describe('The service name of the resource in a task state.'),
  ),
  resource: type(NameSchema).and(
    type('unknown').describe('The action of the resource called by a task state.'),
  ),
  'output?': type(SensitiveDataSchema).and(
    type('unknown').describe(
      'The full JSON response from a resource when a task has succeeded. This response becomes the output of the related task. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
    ),
  ),
  'outputDetails?': type(HistoryEventExecutionDataDetailsSchema).and(
    type('unknown').describe('Contains details about the output of an execution history event.'),
  ),
}).describe('Contains details about the successful completion of a task state.')

export type TaskSucceededEventDetails = typeof TaskSucceededEventDetailsSchema.infer

export const TaskTimedOutEventDetailsSchema = type({
  resourceType: type(NameSchema).and(
    type('unknown').describe('The service name of the resource in a task state.'),
  ),
  resource: type(NameSchema).and(
    type('unknown').describe('The action of the resource called by a task state.'),
  ),
  'error?': type(SensitiveErrorSchema).and(
    type('unknown').describe('The error code of the failure.'),
  ),
  'cause?': type(SensitiveCauseSchema).and(
    type('unknown').describe('A more detailed explanation of the cause of the failure.'),
  ),
}).describe('Contains details about a resource timeout that occurred during an execution.')

export type TaskTimedOutEventDetails = typeof TaskTimedOutEventDetailsSchema.infer

export const ExecutionFailedEventDetailsSchema = type({
  'error?': type(SensitiveErrorSchema).and(
    type('unknown').describe('The error code of the failure.'),
  ),
  'cause?': type(SensitiveCauseSchema).and(
    type('unknown').describe('A more detailed explanation of the cause of the failure.'),
  ),
}).describe('Contains details about an execution failure event.')

export type ExecutionFailedEventDetails = typeof ExecutionFailedEventDetailsSchema.infer

export const ExecutionStartedEventDetailsSchema = type({
  'input?': type(SensitiveDataSchema).and(
    type('unknown').describe(
      'The JSON data input to the execution. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
    ),
  ),
  'inputDetails?': type(HistoryEventExecutionDataDetailsSchema).and(
    type('unknown').describe('Contains details about the input for an execution history event.'),
  ),
  'roleArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role used for executing Lambda tasks.',
    ),
  ),
  'stateMachineAliasArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies a state machine alias used for starting the state machine execution.',
    ),
  ),
  'stateMachineVersionArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies a state machine version used for starting the state machine execution.',
    ),
  ),
}).describe('Contains details about the start of the execution.')

export type ExecutionStartedEventDetails = typeof ExecutionStartedEventDetailsSchema.infer

export const ExecutionSucceededEventDetailsSchema = type({
  'output?': type(SensitiveDataSchema).and(
    type('unknown').describe(
      'The JSON data output by the execution. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
    ),
  ),
  'outputDetails?': type(HistoryEventExecutionDataDetailsSchema).and(
    type('unknown').describe('Contains details about the output of an execution history event.'),
  ),
}).describe('Contains details about the successful termination of the execution.')

export type ExecutionSucceededEventDetails = typeof ExecutionSucceededEventDetailsSchema.infer

export const ExecutionAbortedEventDetailsSchema = type({
  'error?': type(SensitiveErrorSchema).and(
    type('unknown').describe('The error code of the failure.'),
  ),
  'cause?': type(SensitiveCauseSchema).and(
    type('unknown').describe('A more detailed explanation of the cause of the failure.'),
  ),
}).describe('Contains details about an abort of an execution.')

export type ExecutionAbortedEventDetails = typeof ExecutionAbortedEventDetailsSchema.infer

export const ExecutionTimedOutEventDetailsSchema = type({
  'error?': type(SensitiveErrorSchema).and(
    type('unknown').describe('The error code of the failure.'),
  ),
  'cause?': type(SensitiveCauseSchema).and(
    type('unknown').describe('A more detailed explanation of the cause of the timeout.'),
  ),
}).describe('Contains details about the execution timeout that occurred during the execution.')

export type ExecutionTimedOutEventDetails = typeof ExecutionTimedOutEventDetailsSchema.infer

export const UnsignedIntegerSchema = type('number.integer >= 0')

export type UnsignedInteger = typeof UnsignedIntegerSchema.infer

export const MapStateStartedEventDetailsSchema = type({
  'length?': type(UnsignedIntegerSchema).and(
    type('unknown').describe('The size of the array for Map state iterations.'),
  ),
}).describe('Details about a Map state that was started.')

export type MapStateStartedEventDetails = typeof MapStateStartedEventDetailsSchema.infer

export const MapIterationEventDetailsSchema = type({
  'name?': type(NameSchema).and(
    type('unknown').describe('The name of the iteration’s parent Map state.'),
  ),
  'index?': type(UnsignedIntegerSchema).and(
    type('unknown').describe('The index of the array belonging to the Map state iteration.'),
  ),
}).describe('Contains details about an iteration of a Map state.')

export type MapIterationEventDetails = typeof MapIterationEventDetailsSchema.infer

export const LambdaFunctionFailedEventDetailsSchema = type({
  'error?': type(SensitiveErrorSchema).and(
    type('unknown').describe('The error code of the failure.'),
  ),
  'cause?': type(SensitiveCauseSchema).and(
    type('unknown').describe('A more detailed explanation of the cause of the failure.'),
  ),
}).describe('Contains details about a Lambda function that failed during an execution.')

export type LambdaFunctionFailedEventDetails = typeof LambdaFunctionFailedEventDetailsSchema.infer

export const LambdaFunctionScheduleFailedEventDetailsSchema = type({
  'error?': type(SensitiveErrorSchema).and(
    type('unknown').describe('The error code of the failure.'),
  ),
  'cause?': type(SensitiveCauseSchema).and(
    type('unknown').describe('A more detailed explanation of the cause of the failure.'),
  ),
}).describe(
  'Contains details about a failed Lambda function schedule event that occurred during an execution.',
)

export type LambdaFunctionScheduleFailedEventDetails =
  typeof LambdaFunctionScheduleFailedEventDetailsSchema.infer

export const LambdaFunctionScheduledEventDetailsSchema = type({
  resource: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the scheduled Lambda function.'),
  ),
  'input?': type(SensitiveDataSchema).and(
    type('unknown').describe(
      'The JSON data input to the Lambda function. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
    ),
  ),
  'inputDetails?': type(HistoryEventExecutionDataDetailsSchema).and(
    type('unknown').describe('Contains details about input for an execution history event.'),
  ),
  'timeoutInSeconds?': type(TimeoutInSecondsSchema).and(
    type('unknown').describe('The maximum allowed duration of the Lambda function.'),
  ),
  'taskCredentials?': type(TaskCredentialsSchema).and(
    type('unknown').describe('The credentials that Step Functions uses for the task.'),
  ),
}).describe('Contains details about a Lambda function scheduled during an execution.')

export type LambdaFunctionScheduledEventDetails =
  typeof LambdaFunctionScheduledEventDetailsSchema.infer

export const LambdaFunctionStartFailedEventDetailsSchema = type({
  'error?': type(SensitiveErrorSchema).and(
    type('unknown').describe('The error code of the failure.'),
  ),
  'cause?': type(SensitiveCauseSchema).and(
    type('unknown').describe('A more detailed explanation of the cause of the failure.'),
  ),
}).describe('Contains details about a lambda function that failed to start during an execution.')

export type LambdaFunctionStartFailedEventDetails =
  typeof LambdaFunctionStartFailedEventDetailsSchema.infer

export const LambdaFunctionSucceededEventDetailsSchema = type({
  'output?': type(SensitiveDataSchema).and(
    type('unknown').describe(
      'The JSON data output by the Lambda function. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
    ),
  ),
  'outputDetails?': type(HistoryEventExecutionDataDetailsSchema).and(
    type('unknown').describe('Contains details about the output of an execution history event.'),
  ),
}).describe(
  'Contains details about a Lambda function that successfully terminated during an execution.',
)

export type LambdaFunctionSucceededEventDetails =
  typeof LambdaFunctionSucceededEventDetailsSchema.infer

export const LambdaFunctionTimedOutEventDetailsSchema = type({
  'error?': type(SensitiveErrorSchema).and(
    type('unknown').describe('The error code of the failure.'),
  ),
  'cause?': type(SensitiveCauseSchema).and(
    type('unknown').describe('A more detailed explanation of the cause of the timeout.'),
  ),
}).describe('Contains details about a Lambda function timeout that occurred during an execution.')

export type LambdaFunctionTimedOutEventDetails =
  typeof LambdaFunctionTimedOutEventDetailsSchema.infer

export const StateEnteredEventDetailsSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name of the state.')),
  'input?': type(SensitiveDataSchema).and(
    type('unknown').describe(
      'The string that contains the JSON input data for the state. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
    ),
  ),
  'inputDetails?': type(HistoryEventExecutionDataDetailsSchema).and(
    type('unknown').describe('Contains details about the input for an execution history event.'),
  ),
}).describe('Contains details about a state entered during an execution.')

export type StateEnteredEventDetails = typeof StateEnteredEventDetailsSchema.infer

export const StateExitedEventDetailsSchema = type({
  name: type(NameSchema).and(
    type('unknown').describe(
      '<p>The name of the state.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
    ),
  ),
  'output?': type(SensitiveDataSchema).and(
    type('unknown').describe(
      'The JSON output data of the state. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
    ),
  ),
  'outputDetails?': type(HistoryEventExecutionDataDetailsSchema).and(
    type('unknown').describe('Contains details about the output of an execution history event.'),
  ),
}).describe('Contains details about an exit from a state during an execution.')

export type StateExitedEventDetails = typeof StateExitedEventDetailsSchema.infer

export const MapRunStartedEventDetailsSchema = type({
  'mapRunArn?': type(LongArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of a Map Run that was started.'),
  ),
}).describe('Contains details about a Map Run that was started during a state machine execution.')

export type MapRunStartedEventDetails = typeof MapRunStartedEventDetailsSchema.infer

export const MapRunFailedEventDetailsSchema = type({
  'error?': type(SensitiveErrorSchema).and(
    type('unknown').describe('The error code of the Map Run failure.'),
  ),
  'cause?': type(SensitiveCauseSchema).and(
    type('unknown').describe('A more detailed explanation of the cause of the failure.'),
  ),
}).describe(
  'Contains details about a Map Run failure event that occurred during a state machine execution.',
)

export type MapRunFailedEventDetails = typeof MapRunFailedEventDetailsSchema.infer

export const HistoryEventSchema = type({
  timestamp: type(TimestampSchema).and(
    type('unknown').describe('The date and time the event occurred.'),
  ),
  type: type(HistoryEventTypeSchema).and(type('unknown').describe('The type of the event.')),
  id: type(EventIdSchema).and(
    type('unknown').describe(
      'The id of the event. Events are numbered sequentially, starting at one.',
    ),
  ),
  'previousEventId?': type(EventIdSchema).and(
    type('unknown').describe('The id of the previous event.'),
  ),
  'activityFailedEventDetails?': ActivityFailedEventDetailsSchema,
  'activityScheduleFailedEventDetails?': type(ActivityScheduleFailedEventDetailsSchema).and(
    type('unknown').describe(
      'Contains details about an activity schedule event that failed during an execution.',
    ),
  ),
  'activityScheduledEventDetails?': ActivityScheduledEventDetailsSchema,
  'activityStartedEventDetails?': ActivityStartedEventDetailsSchema,
  'activitySucceededEventDetails?': ActivitySucceededEventDetailsSchema,
  'activityTimedOutEventDetails?': ActivityTimedOutEventDetailsSchema,
  'taskFailedEventDetails?': type(TaskFailedEventDetailsSchema).and(
    type('unknown').describe('Contains details about the failure of a task.'),
  ),
  'taskScheduledEventDetails?': type(TaskScheduledEventDetailsSchema).and(
    type('unknown').describe('Contains details about a task that was scheduled.'),
  ),
  'taskStartFailedEventDetails?': type(TaskStartFailedEventDetailsSchema).and(
    type('unknown').describe('Contains details about a task that failed to start.'),
  ),
  'taskStartedEventDetails?': type(TaskStartedEventDetailsSchema).and(
    type('unknown').describe('Contains details about a task that was started.'),
  ),
  'taskSubmitFailedEventDetails?': type(TaskSubmitFailedEventDetailsSchema).and(
    type('unknown').describe('Contains details about a task that where the submit failed.'),
  ),
  'taskSubmittedEventDetails?': type(TaskSubmittedEventDetailsSchema).and(
    type('unknown').describe('Contains details about a submitted task.'),
  ),
  'taskSucceededEventDetails?': type(TaskSucceededEventDetailsSchema).and(
    type('unknown').describe('Contains details about a task that succeeded.'),
  ),
  'taskTimedOutEventDetails?': type(TaskTimedOutEventDetailsSchema).and(
    type('unknown').describe('Contains details about a task that timed out.'),
  ),
  'executionFailedEventDetails?': ExecutionFailedEventDetailsSchema,
  'executionStartedEventDetails?': ExecutionStartedEventDetailsSchema,
  'executionSucceededEventDetails?': ExecutionSucceededEventDetailsSchema,
  'executionAbortedEventDetails?': ExecutionAbortedEventDetailsSchema,
  'executionTimedOutEventDetails?': ExecutionTimedOutEventDetailsSchema,
  'mapStateStartedEventDetails?': type(MapStateStartedEventDetailsSchema).and(
    type('unknown').describe('Contains details about Map state that was started.'),
  ),
  'mapIterationStartedEventDetails?': type(MapIterationEventDetailsSchema).and(
    type('unknown').describe(
      'Contains details about an iteration of a Map state that was started.',
    ),
  ),
  'mapIterationSucceededEventDetails?': type(MapIterationEventDetailsSchema).and(
    type('unknown').describe('Contains details about an iteration of a Map state that succeeded.'),
  ),
  'mapIterationFailedEventDetails?': type(MapIterationEventDetailsSchema).and(
    type('unknown').describe('Contains details about an iteration of a Map state that failed.'),
  ),
  'mapIterationAbortedEventDetails?': type(MapIterationEventDetailsSchema).and(
    type('unknown').describe(
      'Contains details about an iteration of a Map state that was aborted.',
    ),
  ),
  'lambdaFunctionFailedEventDetails?': LambdaFunctionFailedEventDetailsSchema,
  'lambdaFunctionScheduleFailedEventDetails?': LambdaFunctionScheduleFailedEventDetailsSchema,
  'lambdaFunctionScheduledEventDetails?': LambdaFunctionScheduledEventDetailsSchema,
  'lambdaFunctionStartFailedEventDetails?': type(LambdaFunctionStartFailedEventDetailsSchema).and(
    type('unknown').describe(
      'Contains details about a lambda function that failed to start during an execution.',
    ),
  ),
  'lambdaFunctionSucceededEventDetails?': type(LambdaFunctionSucceededEventDetailsSchema).and(
    type('unknown').describe(
      'Contains details about a Lambda function that terminated successfully during an execution.',
    ),
  ),
  'lambdaFunctionTimedOutEventDetails?': LambdaFunctionTimedOutEventDetailsSchema,
  'stateEnteredEventDetails?': StateEnteredEventDetailsSchema,
  'stateExitedEventDetails?': StateExitedEventDetailsSchema,
  'mapRunStartedEventDetails?': type(MapRunStartedEventDetailsSchema).and(
    type('unknown').describe(
      'Contains details, such as <code>mapRunArn</code>, and the start date and time of a Map Run. <code>mapRunArn</code> is the Amazon Resource Name (ARN) of the Map Run that was started.',
    ),
  ),
  'mapRunFailedEventDetails?': type(MapRunFailedEventDetailsSchema).and(
    type('unknown').describe('Contains error and cause details about a Map Run that failed.'),
  ),
}).describe('Contains details about the events of an execution.')

export type HistoryEvent = typeof HistoryEventSchema.infer

export const HistoryEventListSchema = type(HistoryEventSchema)
  .array()
  .describe('Contains details about the events that occurred during an execution.')

export type HistoryEventList = typeof HistoryEventListSchema.infer

export const PageTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type PageToken = typeof PageTokenSchema.infer

export const GetExecutionHistoryOutputSchema = type({
  events: type(HistoryEventListSchema).and(
    type('unknown').describe('The list of events that occurred in the execution.'),
  ),
  'nextToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
    ),
  ),
})

export type GetExecutionHistoryOutput = typeof GetExecutionHistoryOutputSchema.infer

export const PageSizeSchema = type('number.integer >= 0 & number.integer <= 1000')

export type PageSize = typeof PageSizeSchema.infer

export const ReverseOrderSchema = type('boolean')

export type ReverseOrder = typeof ReverseOrderSchema.infer

export const IncludeExecutionDataGetExecutionHistorySchema = type('boolean')

export type IncludeExecutionDataGetExecutionHistory =
  typeof IncludeExecutionDataGetExecutionHistorySchema.infer

export const GetExecutionHistoryInputSchema = type({
  executionArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the execution.'),
  ),
  'maxResults?': type(PageSizeSchema).and(
    type('unknown').describe(
      '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
    ),
  ),
  'reverseOrder?': type(ReverseOrderSchema).and(
    type('unknown').describe('Lists events in descending order of their <code>timeStamp</code>.'),
  ),
  'nextToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
    ),
  ),
  'includeExecutionData?': type(IncludeExecutionDataGetExecutionHistorySchema).and(
    type('unknown').describe(
      'You can select whether execution data (input or output of a history event) is returned. The default is <code>true</code>.',
    ),
  ),
})

export type GetExecutionHistoryInput = typeof GetExecutionHistoryInputSchema.infer

export const InvalidTokenSchema = type('unknown')

export type InvalidToken = typeof InvalidTokenSchema.infer

export const ActivityListItemSchema = type({
  activityArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) that identifies the activity.'),
  ),
  name: type(NameSchema).and(
    type('unknown').describe(
      '<p>The name of the activity.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
    ),
  ),
  creationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the activity is created.'),
  ),
}).describe('Contains details about an activity.')

export type ActivityListItem = typeof ActivityListItemSchema.infer

export const ActivityListSchema = type(ActivityListItemSchema).array()

export type ActivityList = typeof ActivityListSchema.infer

export const ListActivitiesOutputSchema = type({
  activities: type(ActivityListSchema).and(type('unknown').describe('The list of activities.')),
  'nextToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
    ),
  ),
})

export type ListActivitiesOutput = typeof ListActivitiesOutputSchema.infer

export const ListActivitiesInputSchema = type({
  'maxResults?': type(PageSizeSchema).and(
    type('unknown').describe(
      '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
    ),
  ),
  'nextToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
    ),
  ),
})

export type ListActivitiesInput = typeof ListActivitiesInputSchema.infer

export const ExecutionListItemSchema = type({
  executionArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) that identifies the execution.'),
  ),
  stateMachineArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the state machine that ran the execution.',
    ),
  ),
  name: type(NameSchema).and(
    type('unknown').describe(
      '<p>The name of the execution.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
    ),
  ),
  status: type(ExecutionStatusSchema).and(
    type('unknown').describe('The current status of the execution.'),
  ),
  startDate: type(TimestampSchema).and(type('unknown').describe('The date the execution started.')),
  'stopDate?': type(TimestampSchema).and(
    type('unknown').describe('If the execution already ended, the date the execution stopped.'),
  ),
  'mapRunArn?': type(LongArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of a Map Run. This field is returned only if <code>mapRunArn</code> was specified in the <code>ListExecutions</code> API action. If <code>stateMachineArn</code> was specified in <code>ListExecutions</code>, the <code>mapRunArn</code> isn't returned.",
    ),
  ),
  'itemCount?': type(UnsignedIntegerSchema).and(
    type('unknown').describe(
      "The total number of items processed in a child workflow execution. This field is returned only if <code>mapRunArn</code> was specified in the <code>ListExecutions</code> API action. If <code>stateMachineArn</code> was specified in <code>ListExecutions</code>, the <code>itemCount</code> field isn't returned.",
    ),
  ),
  'stateMachineVersionArn?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the state machine version associated with the execution.</p> <p>If the state machine execution was started with an unqualified ARN, it returns null.</p> <p>If the execution was started using a <code>stateMachineAliasArn</code>, both the <code>stateMachineAliasArn</code> and <code>stateMachineVersionArn</code> parameters contain the respective values.</p>',
    ),
  ),
  'stateMachineAliasArn?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the state machine alias used to start an execution.</p> <p>If the state machine execution was started with an unqualified ARN or a version ARN, it returns null.</p>',
    ),
  ),
}).describe('Contains details about an execution.')

export type ExecutionListItem = typeof ExecutionListItemSchema.infer

export const ExecutionListSchema = type(ExecutionListItemSchema).array()

export type ExecutionList = typeof ExecutionListSchema.infer

export const ListExecutionsPageTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 3096 || ctx.mustBe('at most 3096 characters'))

export type ListExecutionsPageToken = typeof ListExecutionsPageTokenSchema.infer

export const ListExecutionsOutputSchema = type({
  executions: type(ExecutionListSchema).and(
    type('unknown').describe('The list of matching executions.'),
  ),
  'nextToken?': type(ListExecutionsPageTokenSchema).and(
    type('unknown').describe(
      'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
    ),
  ),
})

export type ListExecutionsOutput = typeof ListExecutionsOutputSchema.infer

export const ListExecutionsInputSchema = type({
  'stateMachineArn?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the state machine whose executions is listed.</p> <p>You can specify either a <code>mapRunArn</code> or a <code>stateMachineArn</code>, but not both.</p> <p>You can also return a list of executions associated with a specific <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">alias</a> or <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">version</a>, by specifying an alias ARN or a version ARN in the <code>stateMachineArn</code> parameter.</p>',
    ),
  ),
  'statusFilter?': type(ExecutionStatusSchema).and(
    type('unknown').describe(
      'If specified, only list the executions whose current execution status matches the given filter.',
    ),
  ),
  'maxResults?': type(PageSizeSchema).and(
    type('unknown').describe(
      '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
    ),
  ),
  'nextToken?': type(ListExecutionsPageTokenSchema).and(
    type('unknown').describe(
      'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
    ),
  ),
  'mapRunArn?': type(LongArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the Map Run that started the child workflow executions. If the <code>mapRunArn</code> field is specified, a list of all of the child workflow executions started by a Map Run is returned. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-examine-map-run.html">Examining Map Run</a> in the <i>Step Functions Developer Guide</i>.</p> <p>You can specify either a <code>mapRunArn</code> or a <code>stateMachineArn</code>, but not both.</p>',
    ),
  ),
})

export type ListExecutionsInput = typeof ListExecutionsInputSchema.infer

export const MapRunListItemSchema = type({
  executionArn: type(ArnSchema).and(
    type('unknown').describe(
      'The <code>executionArn</code> of the execution from which the Map Run was started.',
    ),
  ),
  mapRunArn: type(LongArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Map Run.'),
  ),
  stateMachineArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the executed state machine.'),
  ),
  startDate: type(TimestampSchema).and(
    type('unknown').describe('The date on which the Map Run started.'),
  ),
  'stopDate?': type(TimestampSchema).and(
    type('unknown').describe('The date on which the Map Run stopped.'),
  ),
}).describe('Contains details about a specific Map Run.')

export type MapRunListItem = typeof MapRunListItemSchema.infer

export const MapRunListSchema = type(MapRunListItemSchema).array()

export type MapRunList = typeof MapRunListSchema.infer

export const ListMapRunsOutputSchema = type({
  mapRuns: type(MapRunListSchema).and(
    type('unknown').describe(
      'An array that lists information related to a Map Run, such as the Amazon Resource Name (ARN) of the Map Run and the ARN of the state machine that started the Map Run.',
    ),
  ),
  'nextToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
    ),
  ),
})

export type ListMapRunsOutput = typeof ListMapRunsOutputSchema.infer

export const ListMapRunsInputSchema = type({
  executionArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the execution for which the Map Runs must be listed.',
    ),
  ),
  'maxResults?': type(PageSizeSchema).and(
    type('unknown').describe(
      '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
    ),
  ),
  'nextToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
    ),
  ),
})

export type ListMapRunsInput = typeof ListMapRunsInputSchema.infer

export const StateMachineAliasListItemSchema = type({
  stateMachineAliasArn: type(LongArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies a state machine alias. The alias ARN is a combination of state machine ARN and the alias name separated by a colon (:). For example, <code>stateMachineARN:PROD</code>.',
    ),
  ),
  creationDate: type(TimestampSchema).and(
    type('unknown').describe('The creation date of a state machine alias.'),
  ),
}).describe('Contains details about a specific state machine alias.')

export type StateMachineAliasListItem = typeof StateMachineAliasListItemSchema.infer

export const StateMachineAliasListSchema = type(StateMachineAliasListItemSchema).array()

export type StateMachineAliasList = typeof StateMachineAliasListSchema.infer

export const ListStateMachineAliasesOutputSchema = type({
  stateMachineAliases: type(StateMachineAliasListSchema).and(
    type('unknown').describe('Aliases for the state machine.'),
  ),
  'nextToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
    ),
  ),
})

export type ListStateMachineAliasesOutput = typeof ListStateMachineAliasesOutputSchema.infer

export const ListStateMachineAliasesInputSchema = type({
  stateMachineArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the state machine for which you want to list aliases.</p> <p>If you specify a state machine version ARN, this API returns a list of aliases for that version.</p>',
    ),
  ),
  'nextToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
    ),
  ),
  'maxResults?': type(PageSizeSchema).and(
    type('unknown').describe(
      '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
    ),
  ),
})

export type ListStateMachineAliasesInput = typeof ListStateMachineAliasesInputSchema.infer

export const StateMachineVersionListItemSchema = type({
  stateMachineVersionArn: type(LongArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies a state machine version. The version ARN is a combination of state machine ARN and the version number separated by a colon (:). For example, <code>stateMachineARN:1</code>.',
    ),
  ),
  creationDate: type(TimestampSchema).and(
    type('unknown').describe('The creation date of a state machine version.'),
  ),
}).describe('Contains details about a specific state machine version.')

export type StateMachineVersionListItem = typeof StateMachineVersionListItemSchema.infer

export const StateMachineVersionListSchema = type(StateMachineVersionListItemSchema).array()

export type StateMachineVersionList = typeof StateMachineVersionListSchema.infer

export const ListStateMachineVersionsOutputSchema = type({
  stateMachineVersions: type(StateMachineVersionListSchema).and(
    type('unknown').describe('Versions for the state machine.'),
  ),
  'nextToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
    ),
  ),
})

export type ListStateMachineVersionsOutput = typeof ListStateMachineVersionsOutputSchema.infer

export const ListStateMachineVersionsInputSchema = type({
  stateMachineArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the state machine.'),
  ),
  'nextToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
    ),
  ),
  'maxResults?': type(PageSizeSchema).and(
    type('unknown').describe(
      '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
    ),
  ),
})

export type ListStateMachineVersionsInput = typeof ListStateMachineVersionsInputSchema.infer

export const StateMachineListItemSchema = type({
  stateMachineArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) that identifies the state machine.'),
  ),
  name: type(NameSchema).and(
    type('unknown').describe(
      '<p>The name of the state machine.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
    ),
  ),
  type: type(StateMachineTypeSchema).and(type('unknown').describe('<p/>')),
  creationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the state machine is created.'),
  ),
}).describe('Contains details about the state machine.')

export type StateMachineListItem = typeof StateMachineListItemSchema.infer

export const StateMachineListSchema = type(StateMachineListItemSchema).array()

export type StateMachineList = typeof StateMachineListSchema.infer

export const ListStateMachinesOutputSchema = type({
  stateMachines: StateMachineListSchema,
  'nextToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
    ),
  ),
})

export type ListStateMachinesOutput = typeof ListStateMachinesOutputSchema.infer

export const ListStateMachinesInputSchema = type({
  'maxResults?': type(PageSizeSchema).and(
    type('unknown').describe(
      '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
    ),
  ),
  'nextToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
    ),
  ),
})

export type ListStateMachinesInput = typeof ListStateMachinesInputSchema.infer

export const ListTagsForResourceOutputSchema = type({
  'tags?': type(TagListSchema).and(
    type('unknown').describe('An array of tags associated with the resource.'),
  ),
})

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutputSchema.infer

export const ListTagsForResourceInputSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the Step Functions state machine or activity.',
    ),
  ),
})

export type ListTagsForResourceInput = typeof ListTagsForResourceInputSchema.infer

export const PublishStateMachineVersionOutputSchema = type({
  creationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the version was created.'),
  ),
  stateMachineVersionArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) (ARN) that identifies the state machine version.',
    ),
  ),
})

export type PublishStateMachineVersionOutput = typeof PublishStateMachineVersionOutputSchema.infer

export const PublishStateMachineVersionInputSchema = type({
  stateMachineArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the state machine.'),
  ),
  'revisionId?': type(RevisionIdSchema).and(
    type('unknown').describe(
      "<p>Only publish the state machine version if the current state machine's revision ID matches the specified ID.</p> <p>Use this option to avoid publishing a version if the state machine changed since you last updated it. If the specified revision ID doesn't match the state machine's current revision ID, the API returns <code>ConflictException</code>.</p> <note> <p>To specify an initial revision ID for a state machine with no revision ID assigned, specify the string <code>INITIAL</code> for the <code>revisionId</code> parameter. For example, you can specify a <code>revisionID</code> of <code>INITIAL</code> when you create a state machine using the <a>CreateStateMachine</a> API action.</p> </note>",
    ),
  ),
  'description?': type(VersionDescriptionSchema).and(
    type('unknown').describe('An optional description of the state machine version.'),
  ),
})

export type PublishStateMachineVersionInput = typeof PublishStateMachineVersionInputSchema.infer

export const SendTaskFailureOutputSchema = type({})

export type SendTaskFailureOutput = typeof SendTaskFailureOutputSchema.infer

export const SendTaskFailureInputSchema = type({
  taskToken: type(TaskTokenSchema).and(
    type('unknown').describe(
      'The token that represents this task. Task tokens are generated by Step Functions when tasks are assigned to a worker, or in the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/input-output-contextobject.html">context object</a> when a workflow enters a task state. See <a>GetActivityTaskOutput$taskToken</a>.',
    ),
  ),
  'error?': type(SensitiveErrorSchema).and(
    type('unknown').describe('The error code of the failure.'),
  ),
  'cause?': type(SensitiveCauseSchema).and(
    type('unknown').describe('A more detailed explanation of the cause of the failure.'),
  ),
})

export type SendTaskFailureInput = typeof SendTaskFailureInputSchema.infer

export const TaskDoesNotExistSchema = type('unknown')

export type TaskDoesNotExist = typeof TaskDoesNotExistSchema.infer

export const TaskTimedOutSchema = type('unknown')

export type TaskTimedOut = typeof TaskTimedOutSchema.infer

export const SendTaskHeartbeatOutputSchema = type({})

export type SendTaskHeartbeatOutput = typeof SendTaskHeartbeatOutputSchema.infer

export const SendTaskHeartbeatInputSchema = type({
  taskToken: type(TaskTokenSchema).and(
    type('unknown').describe(
      'The token that represents this task. Task tokens are generated by Step Functions when tasks are assigned to a worker, or in the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/input-output-contextobject.html">context object</a> when a workflow enters a task state. See <a>GetActivityTaskOutput$taskToken</a>.',
    ),
  ),
})

export type SendTaskHeartbeatInput = typeof SendTaskHeartbeatInputSchema.infer

export const SendTaskSuccessOutputSchema = type({})

export type SendTaskSuccessOutput = typeof SendTaskSuccessOutputSchema.infer

export const SendTaskSuccessInputSchema = type({
  taskToken: type(TaskTokenSchema).and(
    type('unknown').describe(
      'The token that represents this task. Task tokens are generated by Step Functions when tasks are assigned to a worker, or in the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/input-output-contextobject.html">context object</a> when a workflow enters a task state. See <a>GetActivityTaskOutput$taskToken</a>.',
    ),
  ),
  output: type(SensitiveDataSchema).and(
    type('unknown').describe(
      'The JSON output of the task. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
    ),
  ),
})

export type SendTaskSuccessInput = typeof SendTaskSuccessInputSchema.infer

export const InvalidOutputSchema = type('unknown')

export type InvalidOutput = typeof InvalidOutputSchema.infer

export const StartExecutionOutputSchema = type({
  executionArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) that identifies the execution.'),
  ),
  startDate: type(TimestampSchema).and(
    type('unknown').describe('The date the execution is started.'),
  ),
})

export type StartExecutionOutput = typeof StartExecutionOutputSchema.infer

export const StartExecutionInputSchema = type({
  stateMachineArn: type(ArnSchema).and(
    type('unknown').describe(
      "<p>The Amazon Resource Name (ARN) of the state machine to execute.</p> <p>The <code>stateMachineArn</code> parameter accepts one of the following inputs:</p> <ul> <li> <p> <b>An unqualified state machine ARN</b> – Refers to a state machine ARN that isn't qualified with a version or alias ARN. The following is an example of an unqualified state machine ARN.</p> <p> <code>arn:&lt;partition&gt;:states:&lt;region&gt;:&lt;account-id&gt;:stateMachine:&lt;myStateMachine&gt;</code> </p> <p>Step Functions doesn't associate state machine executions that you start with an unqualified ARN with a version. This is true even if that version uses the same revision that the execution used.</p> </li> <li> <p> <b>A state machine version ARN</b> – Refers to a version ARN, which is a combination of state machine ARN and the version number separated by a colon (:). The following is an example of the ARN for version 10. </p> <p> <code>arn:&lt;partition&gt;:states:&lt;region&gt;:&lt;account-id&gt;:stateMachine:&lt;myStateMachine&gt;:10</code> </p> <p>Step Functions doesn't associate executions that you start with a version ARN with any aliases that point to that version.</p> </li> <li> <p> <b>A state machine alias ARN</b> – Refers to an alias ARN, which is a combination of state machine ARN and the alias name separated by a colon (:). The following is an example of the ARN for an alias named <code>PROD</code>.</p> <p> <code>arn:&lt;partition&gt;:states:&lt;region&gt;:&lt;account-id&gt;:stateMachine:&lt;myStateMachine:PROD&gt;</code> </p> <p>Step Functions associates executions that you start with an alias ARN with that alias and the state machine version used for that execution.</p> </li> </ul>",
    ),
  ),
  'name?': type(NameSchema).and(
    type('unknown').describe(
      '<p>Optional name of the execution. This name must be unique for your Amazon Web Services account, Region, and state machine for 90 days. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/limits.html#service-limits-state-machine-executions"> Limits Related to State Machine Executions</a> in the <i>Step Functions Developer Guide</i>.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
    ),
  ),
  'input?': type(SensitiveDataSchema).and(
    type('unknown').describe(
      '<p>The string that contains the JSON input data for the execution, for example:</p> <p> <code>"input": "{\\"first_name\\" : \\"test\\"}"</code> </p> <note> <p>If you don\'t include any JSON input data, you still must include the two braces, for example: <code>"input": "{}"</code> </p> </note> <p>Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.</p>',
    ),
  ),
  'traceHeader?': type(TraceHeaderSchema).and(
    type('unknown').describe(
      'Passes the X-Ray trace header. The trace header can also be passed in the request payload.',
    ),
  ),
})

export type StartExecutionInput = typeof StartExecutionInputSchema.infer

export const ExecutionLimitExceededSchema = type('unknown')

export type ExecutionLimitExceeded = typeof ExecutionLimitExceededSchema.infer

export const ExecutionAlreadyExistsSchema = type('unknown')

export type ExecutionAlreadyExists = typeof ExecutionAlreadyExistsSchema.infer

export const InvalidExecutionInputSchema = type('unknown')

export type InvalidExecutionInput = typeof InvalidExecutionInputSchema.infer

export const SyncExecutionStatusSchema = type("'SUCCEEDED' | 'FAILED' | 'TIMED_OUT'")

export type SyncExecutionStatus = typeof SyncExecutionStatusSchema.infer

export const BilledMemoryUsedSchema = type('number.integer >= 0')

export type BilledMemoryUsed = typeof BilledMemoryUsedSchema.infer

export const BilledDurationSchema = type('number.integer >= 0')

export type BilledDuration = typeof BilledDurationSchema.infer

export const BillingDetailsSchema = type({
  'billedMemoryUsedInMB?': type(BilledMemoryUsedSchema).and(
    type('unknown').describe('Billed memory consumption of your workflow, in MB.'),
  ),
  'billedDurationInMilliseconds?': type(BilledDurationSchema).and(
    type('unknown').describe('Billed duration of your workflow, in milliseconds.'),
  ),
}).describe('An object that describes workflow billing details.')

export type BillingDetails = typeof BillingDetailsSchema.infer

export const StartSyncExecutionOutputSchema = type({
  executionArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) that identifies the execution.'),
  ),
  'stateMachineArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) that identifies the state machine.'),
  ),
  'name?': type(NameSchema).and(type('unknown').describe('The name of the execution.')),
  startDate: type(TimestampSchema).and(
    type('unknown').describe('The date the execution is started.'),
  ),
  stopDate: type(TimestampSchema).and(
    type('unknown').describe('If the execution has already ended, the date the execution stopped.'),
  ),
  status: type(SyncExecutionStatusSchema).and(
    type('unknown').describe('The current status of the execution.'),
  ),
  'error?': type(SensitiveErrorSchema).and(
    type('unknown').describe('The error code of the failure.'),
  ),
  'cause?': type(SensitiveCauseSchema).and(
    type('unknown').describe('A more detailed explanation of the cause of the failure.'),
  ),
  'input?': type(SensitiveDataSchema).and(
    type('unknown').describe(
      'The string that contains the JSON input data of the execution. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
    ),
  ),
  'inputDetails?': CloudWatchEventsExecutionDataDetailsSchema,
  'output?': type(SensitiveDataSchema).and(
    type('unknown').describe(
      '<p>The JSON output data of the execution. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.</p> <note> <p>This field is set only if the execution succeeds. If the execution fails, this field is null.</p> </note>',
    ),
  ),
  'outputDetails?': CloudWatchEventsExecutionDataDetailsSchema,
  'traceHeader?': type(TraceHeaderSchema).and(
    type('unknown').describe('The X-Ray trace header that was passed to the execution.'),
  ),
  'billingDetails?': type(BillingDetailsSchema).and(
    type('unknown').describe(
      'An object that describes workflow billing details, including billed duration and memory use.',
    ),
  ),
})

export type StartSyncExecutionOutput = typeof StartSyncExecutionOutputSchema.infer

export const StartSyncExecutionInputSchema = type({
  stateMachineArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the state machine to execute.'),
  ),
  'name?': type(NameSchema).and(type('unknown').describe('The name of the execution.')),
  'input?': type(SensitiveDataSchema).and(
    type('unknown').describe(
      '<p>The string that contains the JSON input data for the execution, for example:</p> <p> <code>"input": "{\\"first_name\\" : \\"test\\"}"</code> </p> <note> <p>If you don\'t include any JSON input data, you still must include the two braces, for example: <code>"input": "{}"</code> </p> </note> <p>Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.</p>',
    ),
  ),
  'traceHeader?': type(TraceHeaderSchema).and(
    type('unknown').describe(
      'Passes the X-Ray trace header. The trace header can also be passed in the request payload.',
    ),
  ),
})

export type StartSyncExecutionInput = typeof StartSyncExecutionInputSchema.infer

export const StopExecutionOutputSchema = type({
  stopDate: type(TimestampSchema).and(
    type('unknown').describe('The date the execution is stopped.'),
  ),
})

export type StopExecutionOutput = typeof StopExecutionOutputSchema.infer

export const StopExecutionInputSchema = type({
  executionArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the execution to stop.'),
  ),
  'error?': type(SensitiveErrorSchema).and(
    type('unknown').describe('The error code of the failure.'),
  ),
  'cause?': type(SensitiveCauseSchema).and(
    type('unknown').describe('A more detailed explanation of the cause of the failure.'),
  ),
})

export type StopExecutionInput = typeof StopExecutionInputSchema.infer

export const TagResourceOutputSchema = type({})

export type TagResourceOutput = typeof TagResourceOutputSchema.infer

export const TagResourceInputSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the Step Functions state machine or activity.',
    ),
  ),
  tags: type(TagListSchema).and(
    type('unknown').describe(
      '<p>The list of tags to add to a resource.</p> <p>Tags may only contain Unicode letters, digits, white space, or these symbols: <code>_ . : / = + - @</code>.</p>',
    ),
  ),
})

export type TagResourceInput = typeof TagResourceInputSchema.infer

export const UntagResourceOutputSchema = type({})

export type UntagResourceOutput = typeof UntagResourceOutputSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array()

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceInputSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the Step Functions state machine or activity.',
    ),
  ),
  tagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('The list of tags to remove from the resource.'),
  ),
})

export type UntagResourceInput = typeof UntagResourceInputSchema.infer

export const UpdateMapRunOutputSchema = type({})

export type UpdateMapRunOutput = typeof UpdateMapRunOutputSchema.infer

export const UpdateMapRunInputSchema = type({
  mapRunArn: type(LongArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of a Map Run.'),
  ),
  'maxConcurrency?': type(MaxConcurrencySchema).and(
    type('unknown').describe(
      'The maximum number of child workflow executions that can be specified to run in parallel for the Map Run at the same time.',
    ),
  ),
  'toleratedFailurePercentage?': type(ToleratedFailurePercentageSchema).and(
    type('unknown').describe('The maximum percentage of failed items before the Map Run fails.'),
  ),
  'toleratedFailureCount?': type(ToleratedFailureCountSchema).and(
    type('unknown').describe('The maximum number of failed items before the Map Run fails.'),
  ),
})

export type UpdateMapRunInput = typeof UpdateMapRunInputSchema.infer

export const UpdateStateMachineOutputSchema = type({
  updateDate: type(TimestampSchema).and(
    type('unknown').describe('The date and time the state machine was updated.'),
  ),
  'revisionId?': type(RevisionIdSchema).and(
    type('unknown').describe('The revision identifier for the updated state machine.'),
  ),
  'stateMachineVersionArn?': type(ArnSchema).and(
    type('unknown').describe(
      "<p>The Amazon Resource Name (ARN) of the published state machine version.</p> <p>If the <code>publish</code> parameter isn't set to <code>true</code>, this field returns null.</p>",
    ),
  ),
})

export type UpdateStateMachineOutput = typeof UpdateStateMachineOutputSchema.infer

export const UpdateStateMachineInputSchema = type({
  stateMachineArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the state machine.'),
  ),
  'definition?': type(DefinitionSchema).and(
    type('unknown').describe(
      'The Amazon States Language definition of the state machine. See <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-amazon-states-language.html">Amazon States Language</a>.',
    ),
  ),
  'roleArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role of the state machine.',
    ),
  ),
  'loggingConfiguration?': type(LoggingConfigurationSchema).and(
    type('unknown').describe(
      'Use the <code>LoggingConfiguration</code> data type to set CloudWatch Logs options.',
    ),
  ),
  'tracingConfiguration?': type(TracingConfigurationSchema).and(
    type('unknown').describe('Selects whether X-Ray tracing is enabled.'),
  ),
  'publish?': type(PublishSchema).and(
    type('unknown').describe(
      'Specifies whether the state machine version is published. The default is <code>false</code>. To publish a version after updating the state machine, set <code>publish</code> to <code>true</code>.',
    ),
  ),
  'versionDescription?': type(VersionDescriptionSchema).and(
    type('unknown').describe(
      "<p>An optional description of the state machine version to publish.</p> <p>You can only specify the <code>versionDescription</code> parameter if you've set <code>publish</code> to <code>true</code>.</p>",
    ),
  ),
})

export type UpdateStateMachineInput = typeof UpdateStateMachineInputSchema.infer

export const MissingRequiredParameterSchema = type('unknown')

export type MissingRequiredParameter = typeof MissingRequiredParameterSchema.infer

export const UpdateStateMachineAliasOutputSchema = type({
  updateDate: type(TimestampSchema).and(
    type('unknown').describe('The date and time the state machine alias was updated.'),
  ),
})

export type UpdateStateMachineAliasOutput = typeof UpdateStateMachineAliasOutputSchema.infer

export const UpdateStateMachineAliasInputSchema = type({
  stateMachineAliasArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the state machine alias.'),
  ),
  'description?': type(AliasDescriptionSchema).and(
    type('unknown').describe('A description of the state machine alias.'),
  ),
  'routingConfiguration?': type(RoutingConfigurationListSchema).and(
    type('unknown').describe(
      '<p>The routing configuration of the state machine alias.</p> <p>An array of <code>RoutingConfig</code> objects that specifies up to two state machine versions that the alias starts executions for.</p>',
    ),
  ),
})

export type UpdateStateMachineAliasInput = typeof UpdateStateMachineAliasInputSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSStepFunctionsCreateActivityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.CreateActivity'",
    })['~standard'],
  },
  json: { '~standard': CreateActivityInputSchema['~standard'] },
  response: { '~standard': CreateActivityOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsCreateStateMachineHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.CreateStateMachine'",
    })['~standard'],
  },
  json: { '~standard': CreateStateMachineInputSchema['~standard'] },
  response: { '~standard': CreateStateMachineOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsCreateStateMachineAliasHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.CreateStateMachineAlias'",
    })['~standard'],
  },
  json: { '~standard': CreateStateMachineAliasInputSchema['~standard'] },
  response: { '~standard': CreateStateMachineAliasOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsDeleteActivityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.DeleteActivity'",
    })['~standard'],
  },
  json: { '~standard': DeleteActivityInputSchema['~standard'] },
  response: { '~standard': DeleteActivityOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsDeleteStateMachineHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.DeleteStateMachine'",
    })['~standard'],
  },
  json: { '~standard': DeleteStateMachineInputSchema['~standard'] },
  response: { '~standard': DeleteStateMachineOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsDeleteStateMachineAliasHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.DeleteStateMachineAlias'",
    })['~standard'],
  },
  json: { '~standard': DeleteStateMachineAliasInputSchema['~standard'] },
  response: { '~standard': DeleteStateMachineAliasOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsDeleteStateMachineVersionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.DeleteStateMachineVersion'",
    })['~standard'],
  },
  json: { '~standard': DeleteStateMachineVersionInputSchema['~standard'] },
  response: { '~standard': DeleteStateMachineVersionOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsDescribeActivityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.DescribeActivity'",
    })['~standard'],
  },
  json: { '~standard': DescribeActivityInputSchema['~standard'] },
  response: { '~standard': DescribeActivityOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsDescribeExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.DescribeExecution'",
    })['~standard'],
  },
  json: { '~standard': DescribeExecutionInputSchema['~standard'] },
  response: { '~standard': DescribeExecutionOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsDescribeMapRunHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.DescribeMapRun'",
    })['~standard'],
  },
  json: { '~standard': DescribeMapRunInputSchema['~standard'] },
  response: { '~standard': DescribeMapRunOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsDescribeStateMachineHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.DescribeStateMachine'",
    })['~standard'],
  },
  json: { '~standard': DescribeStateMachineInputSchema['~standard'] },
  response: { '~standard': DescribeStateMachineOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsDescribeStateMachineAliasHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.DescribeStateMachineAlias'",
    })['~standard'],
  },
  json: { '~standard': DescribeStateMachineAliasInputSchema['~standard'] },
  response: { '~standard': DescribeStateMachineAliasOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsDescribeStateMachineForExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.DescribeStateMachineForExecution'",
    })['~standard'],
  },
  json: { '~standard': DescribeStateMachineForExecutionInputSchema['~standard'] },
  response: { '~standard': DescribeStateMachineForExecutionOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsGetActivityTaskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.GetActivityTask'",
    })['~standard'],
  },
  json: { '~standard': GetActivityTaskInputSchema['~standard'] },
  response: { '~standard': GetActivityTaskOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsGetExecutionHistoryHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.GetExecutionHistory'",
    })['~standard'],
  },
  json: { '~standard': GetExecutionHistoryInputSchema['~standard'] },
  response: { '~standard': GetExecutionHistoryOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsListActivitiesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.ListActivities'",
    })['~standard'],
  },
  json: { '~standard': ListActivitiesInputSchema['~standard'] },
  response: { '~standard': ListActivitiesOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsListExecutionsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.ListExecutions'",
    })['~standard'],
  },
  json: { '~standard': ListExecutionsInputSchema['~standard'] },
  response: { '~standard': ListExecutionsOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsListMapRunsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.ListMapRuns'",
    })['~standard'],
  },
  json: { '~standard': ListMapRunsInputSchema['~standard'] },
  response: { '~standard': ListMapRunsOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsListStateMachineAliasesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.ListStateMachineAliases'",
    })['~standard'],
  },
  json: { '~standard': ListStateMachineAliasesInputSchema['~standard'] },
  response: { '~standard': ListStateMachineAliasesOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsListStateMachineVersionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.ListStateMachineVersions'",
    })['~standard'],
  },
  json: { '~standard': ListStateMachineVersionsInputSchema['~standard'] },
  response: { '~standard': ListStateMachineVersionsOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsListStateMachinesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.ListStateMachines'",
    })['~standard'],
  },
  json: { '~standard': ListStateMachinesInputSchema['~standard'] },
  response: { '~standard': ListStateMachinesOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceInputSchema['~standard'] },
  response: { '~standard': ListTagsForResourceOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsPublishStateMachineVersionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.PublishStateMachineVersion'",
    })['~standard'],
  },
  json: { '~standard': PublishStateMachineVersionInputSchema['~standard'] },
  response: { '~standard': PublishStateMachineVersionOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsSendTaskFailureHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.SendTaskFailure'",
    })['~standard'],
  },
  json: { '~standard': SendTaskFailureInputSchema['~standard'] },
  response: { '~standard': SendTaskFailureOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsSendTaskHeartbeatHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.SendTaskHeartbeat'",
    })['~standard'],
  },
  json: { '~standard': SendTaskHeartbeatInputSchema['~standard'] },
  response: { '~standard': SendTaskHeartbeatOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsSendTaskSuccessHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.SendTaskSuccess'",
    })['~standard'],
  },
  json: { '~standard': SendTaskSuccessInputSchema['~standard'] },
  response: { '~standard': SendTaskSuccessOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsStartExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.StartExecution'",
    })['~standard'],
  },
  json: { '~standard': StartExecutionInputSchema['~standard'] },
  response: { '~standard': StartExecutionOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsStartSyncExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.StartSyncExecution'",
    })['~standard'],
  },
  json: { '~standard': StartSyncExecutionInputSchema['~standard'] },
  response: { '~standard': StartSyncExecutionOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsStopExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.StopExecution'",
    })['~standard'],
  },
  json: { '~standard': StopExecutionInputSchema['~standard'] },
  response: { '~standard': StopExecutionOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceInputSchema['~standard'] },
  response: { '~standard': TagResourceOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceInputSchema['~standard'] },
  response: { '~standard': UntagResourceOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsUpdateMapRunHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.UpdateMapRun'",
    })['~standard'],
  },
  json: { '~standard': UpdateMapRunInputSchema['~standard'] },
  response: { '~standard': UpdateMapRunOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsUpdateStateMachineHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.UpdateStateMachine'",
    })['~standard'],
  },
  json: { '~standard': UpdateStateMachineInputSchema['~standard'] },
  response: { '~standard': UpdateStateMachineOutputSchema['~standard'] },
})

export const postXAmzTargetAWSStepFunctionsUpdateStateMachineAliasHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.UpdateStateMachineAlias'",
    })['~standard'],
  },
  json: { '~standard': UpdateStateMachineAliasInputSchema['~standard'] },
  response: { '~standard': UpdateStateMachineAliasOutputSchema['~standard'] },
})
