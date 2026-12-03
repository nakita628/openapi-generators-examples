import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ArnSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type Arn = v.InferOutput<typeof ArnSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const CreateActivityOutputSchema = v.object({
  activityArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) that identifies the created activity.'),
    ),
  ]),
  creationDate: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The date the activity is created.')),
  ]),
})

export type CreateActivityOutput = v.InferOutput<typeof CreateActivityOutputSchema>

export const NameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(80))

export type Name = v.InferOutput<typeof NameSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The key of a tag.'))]),
      value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The value of a tag.'))]),
    }),
  ),
  v.description(
    '<p>Tags are key-value pairs that can be associated with Step Functions state machines and activities.</p> <p>An array of key-value pairs. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the <i>Amazon Web Services Billing and Cost Management User Guide</i>, and <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_iam-tags.html">Controlling Access Using IAM Tags</a>.</p> <p>Tags may only contain Unicode letters, digits, white space, or these symbols: <code>_ . : / = + - @</code>.</p>',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.array(TagSchema)

export type TagList = v.InferOutput<typeof TagListSchema>

export const CreateActivityInputSchema = v.object({
  name: v.intersect([
    NameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the activity to create. This name must be unique for your Amazon Web Services account and region for 90 days. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/limits.html#service-limits-state-machine-executions"> Limits Related to State Machine Executions</a> in the <i>Step Functions Developer Guide</i>.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The list of tags to add to a resource.</p> <p>An array of key-value pairs. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the <i>Amazon Web Services Billing and Cost Management User Guide</i>, and <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_iam-tags.html">Controlling Access Using IAM Tags</a>.</p> <p>Tags may only contain Unicode letters, digits, white space, or these symbols: <code>_ . : / = + - @</code>.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateActivityInput = v.InferOutput<typeof CreateActivityInputSchema>

export const ActivityLimitExceededSchema = v.any()

export type ActivityLimitExceeded = v.InferOutput<typeof ActivityLimitExceededSchema>

export const InvalidNameSchema = v.any()

export type InvalidName = v.InferOutput<typeof InvalidNameSchema>

export const TooManyTagsSchema = v.any()

export type TooManyTags = v.InferOutput<typeof TooManyTagsSchema>

export const CreateStateMachineOutputSchema = v.object({
  stateMachineArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) that identifies the created state machine.'),
    ),
  ]),
  creationDate: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The date the state machine is created.')),
  ]),
  stateMachineVersionArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) that identifies the created state machine version. If you do not set the <code>publish</code> parameter to <code>true</code>, this field returns null value.',
        ),
      ),
    ]),
  ),
})

export type CreateStateMachineOutput = v.InferOutput<typeof CreateStateMachineOutputSchema>

export const DefinitionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1048576))

export type Definition = v.InferOutput<typeof DefinitionSchema>

export const StateMachineTypeSchema = v.picklist(['STANDARD', 'EXPRESS'])

export type StateMachineType = v.InferOutput<typeof StateMachineTypeSchema>

export const LogLevelSchema = v.picklist(['ALL', 'ERROR', 'FATAL', 'OFF'])

export type LogLevel = v.InferOutput<typeof LogLevelSchema>

export const IncludeExecutionDataSchema = v.boolean()

export type IncludeExecutionData = v.InferOutput<typeof IncludeExecutionDataSchema>

export const CloudWatchLogsLogGroupSchema = v.pipe(
  v.partial(
    v.object({
      logGroupArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the the CloudWatch log group to which you want your logs emitted to. The ARN must end with <code>:*</code> ',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type CloudWatchLogsLogGroup = v.InferOutput<typeof CloudWatchLogsLogGroupSchema>

export const LogDestinationSchema = v.pipe(
  v.partial(
    v.object({
      cloudWatchLogsLogGroup: v.intersect([
        CloudWatchLogsLogGroupSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object describing a CloudWatch log group. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-logs-loggroup.html">AWS::Logs::LogGroup</a> in the CloudFormation User Guide.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type LogDestination = v.InferOutput<typeof LogDestinationSchema>

export const LogDestinationListSchema = v.array(LogDestinationSchema)

export type LogDestinationList = v.InferOutput<typeof LogDestinationListSchema>

export const LoggingConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      level: v.intersect([
        LogLevelSchema,
        v.pipe(
          v.any(),
          v.description('Defines which category of execution history events are logged.'),
        ),
      ]),
      includeExecutionData: v.intersect([
        IncludeExecutionDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines whether execution data is included in your log. When set to <code>false</code>, data is excluded.',
          ),
        ),
      ]),
      destinations: v.intersect([
        LogDestinationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects that describes where your execution history events will be logged. Limited to size 1. Required, if your log level is not set to <code>OFF</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The <code>LoggingConfiguration</code> data type is used to set CloudWatch Logs options.',
  ),
)

export type LoggingConfiguration = v.InferOutput<typeof LoggingConfigurationSchema>

export const EnabledSchema = v.boolean()

export type Enabled = v.InferOutput<typeof EnabledSchema>

export const TracingConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.intersect([
        EnabledSchema,
        v.pipe(v.any(), v.description('When set to <code>true</code>, X-Ray tracing is enabled.')),
      ]),
    }),
  ),
  v.description(
    "Selects whether or not the state machine's X-Ray tracing is enabled. Default is <code>false</code> ",
  ),
)

export type TracingConfiguration = v.InferOutput<typeof TracingConfigurationSchema>

export const PublishSchema = v.boolean()

export type Publish = v.InferOutput<typeof PublishSchema>

export const VersionDescriptionSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type VersionDescription = v.InferOutput<typeof VersionDescriptionSchema>

export const CreateStateMachineInputSchema = v.object({
  name: v.intersect([
    NameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the state machine. </p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
      ),
    ),
  ]),
  definition: v.intersect([
    DefinitionSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon States Language definition of the state machine. See <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-amazon-states-language.html">Amazon States Language</a>.',
      ),
    ),
  ]),
  roleArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role to use for this state machine.',
      ),
    ),
  ]),
  type: v.optional(
    v.intersect([
      StateMachineTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Determines whether a Standard or Express state machine is created. The default is <code>STANDARD</code>. You cannot update the <code>type</code> of a state machine once it has been created.',
        ),
      ),
    ]),
  ),
  loggingConfiguration: v.optional(
    v.intersect([
      LoggingConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Defines what execution history events are logged and where they are logged.</p> <note> <p>By default, the <code>level</code> is set to <code>OFF</code>. For more information see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/cloudwatch-log-level.html">Log Levels</a> in the Step Functions User Guide.</p> </note>',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Tags to be added when creating a state machine.</p> <p>An array of key-value pairs. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the <i>Amazon Web Services Billing and Cost Management User Guide</i>, and <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_iam-tags.html">Controlling Access Using IAM Tags</a>.</p> <p>Tags may only contain Unicode letters, digits, white space, or these symbols: <code>_ . : / = + - @</code>.</p>',
        ),
      ),
    ]),
  ),
  tracingConfiguration: v.optional(
    v.intersect([
      TracingConfigurationSchema,
      v.pipe(v.any(), v.description('Selects whether X-Ray tracing is enabled.')),
    ]),
  ),
  publish: v.optional(
    v.intersect([
      PublishSchema,
      v.pipe(
        v.any(),
        v.description(
          'Set to <code>true</code> to publish the first version of the state machine during creation. The default is <code>false</code>.',
        ),
      ),
    ]),
  ),
  versionDescription: v.optional(
    v.intersect([
      VersionDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Sets description about the state machine version. You can only set the description if the <code>publish</code> parameter is set to <code>true</code>. Otherwise, if you set <code>versionDescription</code>, but <code>publish</code> to <code>false</code>, this API action throws <code>ValidationException</code>.',
        ),
      ),
    ]),
  ),
})

export type CreateStateMachineInput = v.InferOutput<typeof CreateStateMachineInputSchema>

export const InvalidArnSchema = v.any()

export type InvalidArn = v.InferOutput<typeof InvalidArnSchema>

export const InvalidDefinitionSchema = v.any()

export type InvalidDefinition = v.InferOutput<typeof InvalidDefinitionSchema>

export const InvalidLoggingConfigurationSchema = v.any()

export type InvalidLoggingConfiguration = v.InferOutput<typeof InvalidLoggingConfigurationSchema>

export const InvalidTracingConfigurationSchema = v.any()

export type InvalidTracingConfiguration = v.InferOutput<typeof InvalidTracingConfigurationSchema>

export const StateMachineAlreadyExistsSchema = v.any()

export type StateMachineAlreadyExists = v.InferOutput<typeof StateMachineAlreadyExistsSchema>

export const StateMachineDeletingSchema = v.any()

export type StateMachineDeleting = v.InferOutput<typeof StateMachineDeletingSchema>

export const StateMachineLimitExceededSchema = v.any()

export type StateMachineLimitExceeded = v.InferOutput<typeof StateMachineLimitExceededSchema>

export const StateMachineTypeNotSupportedSchema = v.any()

export type StateMachineTypeNotSupported = v.InferOutput<typeof StateMachineTypeNotSupportedSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const CreateStateMachineAliasOutputSchema = v.object({
  stateMachineAliasArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) that identifies the created state machine alias.',
      ),
    ),
  ]),
  creationDate: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The date the state machine alias was created.')),
  ]),
})

export type CreateStateMachineAliasOutput = v.InferOutput<
  typeof CreateStateMachineAliasOutputSchema
>

export const AliasDescriptionSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type AliasDescription = v.InferOutput<typeof AliasDescriptionSchema>

export const CharacterRestrictedNameSchema = v.pipe(
  v.string(),
  v.regex(/^(?=.*[a-zA-Z_\-\.])[a-zA-Z0-9_\-\.]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(80),
)

export type CharacterRestrictedName = v.InferOutput<typeof CharacterRestrictedNameSchema>

export const VersionWeightSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))

export type VersionWeight = v.InferOutput<typeof VersionWeightSchema>

export const RoutingConfigurationListItemSchema = v.pipe(
  v.object({
    stateMachineVersionArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) that identifies one or two state machine versions defined in the routing configuration.</p> <p>If you specify the ARN of a second version, it must belong to the same state machine as the first version.</p>',
        ),
      ),
    ]),
    weight: v.intersect([
      VersionWeightSchema,
      v.pipe(
        v.any(),
        v.description(
          'The percentage of traffic you want to route to the second state machine version. The sum of the weights in the routing configuration must be equal to 100.',
        ),
      ),
    ]),
  }),
  v.description(
    'Contains details about the routing configuration of a state machine alias. In a routing configuration, you define an array of objects that specify up to two state machine versions. You also specify the percentage of traffic to be routed to each version.',
  ),
)

export type RoutingConfigurationListItem = v.InferOutput<typeof RoutingConfigurationListItemSchema>

export const RoutingConfigurationListSchema = v.pipe(
  v.array(RoutingConfigurationListItemSchema),
  v.minLength(1),
  v.maxLength(2),
)

export type RoutingConfigurationList = v.InferOutput<typeof RoutingConfigurationListSchema>

export const CreateStateMachineAliasInputSchema = v.object({
  description: v.optional(
    v.intersect([
      AliasDescriptionSchema,
      v.pipe(v.any(), v.description('A description for the state machine alias.')),
    ]),
  ),
  name: v.intersect([
    CharacterRestrictedNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The name of the state machine alias.</p> <p>To avoid conflict with version ARNs, don't use an integer in the name of the alias.</p>",
      ),
    ),
  ]),
  routingConfiguration: v.intersect([
    RoutingConfigurationListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The routing configuration of a state machine alias. The routing configuration shifts execution traffic between two state machine versions. <code>routingConfiguration</code> contains an array of <code>RoutingConfig</code> objects that specify up to two state machine versions. Step Functions then randomly choses which version to run an execution with based on the weight assigned to each <code>RoutingConfig</code>.',
      ),
    ),
  ]),
})

export type CreateStateMachineAliasInput = v.InferOutput<typeof CreateStateMachineAliasInputSchema>

export const ResourceNotFoundSchema = v.any()

export type ResourceNotFound = v.InferOutput<typeof ResourceNotFoundSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const DeleteActivityOutputSchema = v.partial(v.object({}))

export type DeleteActivityOutput = v.InferOutput<typeof DeleteActivityOutputSchema>

export const DeleteActivityInputSchema = v.object({
  activityArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the activity to delete.')),
  ]),
})

export type DeleteActivityInput = v.InferOutput<typeof DeleteActivityInputSchema>

export const DeleteStateMachineOutputSchema = v.partial(v.object({}))

export type DeleteStateMachineOutput = v.InferOutput<typeof DeleteStateMachineOutputSchema>

export const DeleteStateMachineInputSchema = v.object({
  stateMachineArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the state machine to delete.'),
    ),
  ]),
})

export type DeleteStateMachineInput = v.InferOutput<typeof DeleteStateMachineInputSchema>

export const DeleteStateMachineAliasOutputSchema = v.partial(v.object({}))

export type DeleteStateMachineAliasOutput = v.InferOutput<
  typeof DeleteStateMachineAliasOutputSchema
>

export const DeleteStateMachineAliasInputSchema = v.object({
  stateMachineAliasArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the state machine alias to delete.'),
    ),
  ]),
})

export type DeleteStateMachineAliasInput = v.InferOutput<typeof DeleteStateMachineAliasInputSchema>

export const DeleteStateMachineVersionOutputSchema = v.partial(v.object({}))

export type DeleteStateMachineVersionOutput = v.InferOutput<
  typeof DeleteStateMachineVersionOutputSchema
>

export const LongArnSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000))

export type LongArn = v.InferOutput<typeof LongArnSchema>

export const DeleteStateMachineVersionInputSchema = v.object({
  stateMachineVersionArn: v.intersect([
    LongArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the state machine version to delete.'),
    ),
  ]),
})

export type DeleteStateMachineVersionInput = v.InferOutput<
  typeof DeleteStateMachineVersionInputSchema
>

export const DescribeActivityOutputSchema = v.object({
  activityArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) that identifies the activity.')),
  ]),
  name: v.intersect([
    NameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the activity.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
      ),
    ),
  ]),
  creationDate: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The date the activity is created.')),
  ]),
})

export type DescribeActivityOutput = v.InferOutput<typeof DescribeActivityOutputSchema>

export const DescribeActivityInputSchema = v.object({
  activityArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the activity to describe.')),
  ]),
})

export type DescribeActivityInput = v.InferOutput<typeof DescribeActivityInputSchema>

export const ActivityDoesNotExistSchema = v.any()

export type ActivityDoesNotExist = v.InferOutput<typeof ActivityDoesNotExistSchema>

export const ExecutionStatusSchema = v.picklist([
  'RUNNING',
  'SUCCEEDED',
  'FAILED',
  'TIMED_OUT',
  'ABORTED',
])

export type ExecutionStatus = v.InferOutput<typeof ExecutionStatusSchema>

export const SensitiveDataSchema = v.pipe(v.string(), v.maxCodePoints(262144))

export type SensitiveData = v.InferOutput<typeof SensitiveDataSchema>

export const IncludedDetailsSchema = v.boolean()

export type IncludedDetails = v.InferOutput<typeof IncludedDetailsSchema>

export const CloudWatchEventsExecutionDataDetailsSchema = v.pipe(
  v.partial(
    v.object({
      included: v.intersect([
        IncludedDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether input or output was included in the response. Always <code>true</code> for API calls. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides details about execution input or output.'),
)

export type CloudWatchEventsExecutionDataDetails = v.InferOutput<
  typeof CloudWatchEventsExecutionDataDetailsSchema
>

export const TraceHeaderSchema = v.pipe(
  v.string(),
  v.regex(/\p{ASCII}*/u),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TraceHeader = v.InferOutput<typeof TraceHeaderSchema>

export const SensitiveErrorSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type SensitiveError = v.InferOutput<typeof SensitiveErrorSchema>

export const SensitiveCauseSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(32768))

export type SensitiveCause = v.InferOutput<typeof SensitiveCauseSchema>

export const DescribeExecutionOutputSchema = v.object({
  executionArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) that identifies the execution.')),
  ]),
  stateMachineArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the executed stated machine.'),
    ),
  ]),
  name: v.optional(
    v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the execution.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
        ),
      ),
    ]),
  ),
  status: v.intersect([
    ExecutionStatusSchema,
    v.pipe(v.any(), v.description('The current status of the execution.')),
  ]),
  startDate: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The date the execution is started.')),
  ]),
  stopDate: v.optional(
    v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('If the execution ended, the date the execution stopped.')),
    ]),
  ),
  input: v.optional(
    v.intersect([
      SensitiveDataSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string that contains the JSON input data of the execution. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
        ),
      ),
    ]),
  ),
  inputDetails: v.optional(CloudWatchEventsExecutionDataDetailsSchema),
  output: v.optional(
    v.intersect([
      SensitiveDataSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The JSON output data of the execution. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.</p> <note> <p>This field is set only if the execution succeeds. If the execution fails, this field is null.</p> </note>',
        ),
      ),
    ]),
  ),
  outputDetails: v.optional(CloudWatchEventsExecutionDataDetailsSchema),
  traceHeader: v.optional(
    v.intersect([
      TraceHeaderSchema,
      v.pipe(v.any(), v.description('The X-Ray trace header that was passed to the execution.')),
    ]),
  ),
  mapRunArn: v.optional(
    v.intersect([
      LongArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) that identifies a Map Run, which dispatched this execution.',
        ),
      ),
    ]),
  ),
  error: v.optional(
    v.intersect([
      SensitiveErrorSchema,
      v.pipe(v.any(), v.description('The error string if the state machine execution failed.')),
    ]),
  ),
  cause: v.optional(
    v.intersect([
      SensitiveCauseSchema,
      v.pipe(v.any(), v.description('The cause string if the state machine execution failed.')),
    ]),
  ),
  stateMachineVersionArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the state machine version associated with the execution. The version ARN is a combination of state machine ARN and the version number separated by a colon (:). For example, <code>stateMachineARN:1</code>.</p> <p>If you start an execution from a <code>StartExecution</code> request without specifying a state machine version or alias ARN, Step Functions returns a null value.</p>',
        ),
      ),
    ]),
  ),
  stateMachineAliasArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the state machine alias associated with the execution. The alias ARN is a combination of state machine ARN and the alias name separated by a colon (:). For example, <code>stateMachineARN:PROD</code>.</p> <p>If you start an execution from a <code>StartExecution</code> request with a state machine version ARN, this field will be null.</p>',
        ),
      ),
    ]),
  ),
})

export type DescribeExecutionOutput = v.InferOutput<typeof DescribeExecutionOutputSchema>

export const DescribeExecutionInputSchema = v.object({
  executionArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the execution to describe.')),
  ]),
})

export type DescribeExecutionInput = v.InferOutput<typeof DescribeExecutionInputSchema>

export const ExecutionDoesNotExistSchema = v.any()

export type ExecutionDoesNotExist = v.InferOutput<typeof ExecutionDoesNotExistSchema>

export const MapRunStatusSchema = v.picklist(['RUNNING', 'SUCCEEDED', 'FAILED', 'ABORTED'])

export type MapRunStatus = v.InferOutput<typeof MapRunStatusSchema>

export const MaxConcurrencySchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type MaxConcurrency = v.InferOutput<typeof MaxConcurrencySchema>

export const ToleratedFailurePercentageSchema = v.pipe(
  v.number(),
  v.minValue(-3.4028234663852886e38),
  v.maxValue(3.4028234663852886e38),
  v.minValue(0),
  v.maxValue(100),
)

export type ToleratedFailurePercentage = v.InferOutput<typeof ToleratedFailurePercentageSchema>

export const ToleratedFailureCountSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type ToleratedFailureCount = v.InferOutput<typeof ToleratedFailureCountSchema>

export const UnsignedLongSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type UnsignedLong = v.InferOutput<typeof UnsignedLongSchema>

export const MapRunItemCountsSchema = v.pipe(
  v.object({
    pending: v.intersect([
      UnsignedLongSchema,
      v.pipe(
        v.any(),
        v.description(
          "The total number of items to process in child workflow executions that haven't started running yet.",
        ),
      ),
    ]),
    running: v.intersect([
      UnsignedLongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of items being processed in child workflow executions that are currently in-progress.',
        ),
      ),
    ]),
    succeeded: v.intersect([
      UnsignedLongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of items processed in child workflow executions that have completed successfully.',
        ),
      ),
    ]),
    failed: v.intersect([
      UnsignedLongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of items processed in child workflow executions that have failed.',
        ),
      ),
    ]),
    timedOut: v.intersect([
      UnsignedLongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of items processed in child workflow executions that have timed out.',
        ),
      ),
    ]),
    aborted: v.intersect([
      UnsignedLongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of items processed in child workflow executions that were either stopped by the user or by Step Functions, because the Map Run failed.',
        ),
      ),
    ]),
    total: v.intersect([
      UnsignedLongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of items processed in all the child workflow executions started by a Map Run.',
        ),
      ),
    ]),
    resultsWritten: v.intersect([
      UnsignedLongSchema,
      v.pipe(
        v.any(),
        v.description(
          'Returns the count of items whose results were written by <code>ResultWriter</code>. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/input-output-resultwriter.html">ResultWriter</a> in the <i>Step Functions Developer Guide</i>.',
        ),
      ),
    ]),
  }),
  v.description(
    'Contains details about items that were processed in all of the child workflow executions that were started by a Map Run.',
  ),
)

export type MapRunItemCounts = v.InferOutput<typeof MapRunItemCountsSchema>

export const MapRunExecutionCountsSchema = v.pipe(
  v.object({
    pending: v.intersect([
      UnsignedLongSchema,
      v.pipe(
        v.any(),
        v.description(
          "The total number of child workflow executions that were started by a Map Run, but haven't started executing yet. ",
        ),
      ),
    ]),
    running: v.intersect([
      UnsignedLongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of child workflow executions that were started by a Map Run and are currently in-progress.',
        ),
      ),
    ]),
    succeeded: v.intersect([
      UnsignedLongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of child workflow executions that were started by a Map Run and have completed successfully.',
        ),
      ),
    ]),
    failed: v.intersect([
      UnsignedLongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of child workflow executions that were started by a Map Run, but have failed.',
        ),
      ),
    ]),
    timedOut: v.intersect([
      UnsignedLongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of child workflow executions that were started by a Map Run and have timed out.',
        ),
      ),
    ]),
    aborted: v.intersect([
      UnsignedLongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of child workflow executions that were started by a Map Run and were running, but were either stopped by the user or by Step Functions because the Map Run failed. ',
        ),
      ),
    ]),
    total: v.intersect([
      UnsignedLongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of child workflow executions that were started by a Map Run.',
        ),
      ),
    ]),
    resultsWritten: v.intersect([
      UnsignedLongSchema,
      v.pipe(
        v.any(),
        v.description(
          'Returns the count of child workflow executions whose results were written by <code>ResultWriter</code>. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/input-output-resultwriter.html">ResultWriter</a> in the <i>Step Functions Developer Guide</i>.',
        ),
      ),
    ]),
  }),
  v.description(
    'Contains details about all of the child workflow executions started by a Map Run.',
  ),
)

export type MapRunExecutionCounts = v.InferOutput<typeof MapRunExecutionCountsSchema>

export const DescribeMapRunOutputSchema = v.object({
  mapRunArn: v.intersect([
    LongArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) that identifies a Map Run.')),
  ]),
  executionArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) that identifies the execution in which the Map Run was started.',
      ),
    ),
  ]),
  status: v.intersect([
    MapRunStatusSchema,
    v.pipe(v.any(), v.description('The current status of the Map Run.')),
  ]),
  startDate: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The date when the Map Run was started.')),
  ]),
  stopDate: v.optional(
    v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date when the Map Run was stopped.')),
    ]),
  ),
  maxConcurrency: v.intersect([
    MaxConcurrencySchema,
    v.pipe(
      v.any(),
      v.description(
        'The maximum number of child workflow executions configured to run in parallel for the Map Run at the same time.',
      ),
    ),
  ]),
  toleratedFailurePercentage: v.intersect([
    ToleratedFailurePercentageSchema,
    v.pipe(
      v.any(),
      v.description(
        'The maximum percentage of failed child workflow executions before the Map Run fails.',
      ),
    ),
  ]),
  toleratedFailureCount: v.intersect([
    ToleratedFailureCountSchema,
    v.pipe(
      v.any(),
      v.description(
        'The maximum number of failed child workflow executions before the Map Run fails.',
      ),
    ),
  ]),
  itemCounts: v.intersect([
    MapRunItemCountsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A JSON object that contains information about the total number of items, and the item count for each processing status, such as <code>pending</code> and <code>failed</code>.',
      ),
    ),
  ]),
  executionCounts: v.intersect([
    MapRunExecutionCountsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A JSON object that contains information about the total number of child workflow executions for the Map Run, and the count of child workflow executions for each status, such as <code>failed</code> and <code>succeeded</code>.',
      ),
    ),
  ]),
})

export type DescribeMapRunOutput = v.InferOutput<typeof DescribeMapRunOutputSchema>

export const DescribeMapRunInputSchema = v.object({
  mapRunArn: v.intersect([
    LongArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) that identifies a Map Run.')),
  ]),
})

export type DescribeMapRunInput = v.InferOutput<typeof DescribeMapRunInputSchema>

export const StateMachineStatusSchema = v.picklist(['ACTIVE', 'DELETING'])

export type StateMachineStatus = v.InferOutput<typeof StateMachineStatusSchema>

export const MapRunLabelSchema = v.string()

export type MapRunLabel = v.InferOutput<typeof MapRunLabelSchema>

export const RevisionIdSchema = v.string()

export type RevisionId = v.InferOutput<typeof RevisionIdSchema>

export const DescribeStateMachineOutputSchema = v.object({
  stateMachineArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) that identifies the state machine.</p> <p>If you specified a state machine version ARN in your request, the API returns the version ARN. The version ARN is a combination of state machine ARN and the version number separated by a colon (:). For example, <code>stateMachineARN:1</code>.</p>',
      ),
    ),
  ]),
  name: v.intersect([
    NameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the state machine.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
      ),
    ),
  ]),
  status: v.optional(
    v.intersect([
      StateMachineStatusSchema,
      v.pipe(v.any(), v.description('The current status of the state machine.')),
    ]),
  ),
  definition: v.intersect([
    DefinitionSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon States Language definition of the state machine. See <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-amazon-states-language.html">Amazon States Language</a>.',
      ),
    ),
  ]),
  roleArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role used when creating this state machine. (The IAM role maintains security by granting Step Functions access to Amazon Web Services resources.)',
      ),
    ),
  ]),
  type: v.intersect([
    StateMachineTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The <code>type</code> of the state machine (<code>STANDARD</code> or <code>EXPRESS</code>).',
      ),
    ),
  ]),
  creationDate: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The date the state machine is created.</p> <p>For a state machine version, <code>creationDate</code> is the date the version was created.</p>',
      ),
    ),
  ]),
  loggingConfiguration: v.optional(LoggingConfigurationSchema),
  tracingConfiguration: v.optional(
    v.intersect([
      TracingConfigurationSchema,
      v.pipe(v.any(), v.description('Selects whether X-Ray tracing is enabled.')),
    ]),
  ),
  label: v.optional(
    v.intersect([
      MapRunLabelSchema,
      v.pipe(
        v.any(),
        v.description(
          'A user-defined or an auto-generated string that identifies a <code>Map</code> state. This parameter is present only if the <code>stateMachineArn</code> specified in input is a qualified state machine ARN.',
        ),
      ),
    ]),
  ),
  revisionId: v.optional(
    v.intersect([
      RevisionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The revision identifier for the state machine.</p> <p>Use the <code>revisionId</code> parameter to compare between versions of a state machine configuration used for executions without performing a diff of the properties, such as <code>definition</code> and <code>roleArn</code>.</p>',
        ),
      ),
    ]),
  ),
  description: v.optional(
    v.intersect([
      VersionDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the state machine version.')),
    ]),
  ),
})

export type DescribeStateMachineOutput = v.InferOutput<typeof DescribeStateMachineOutputSchema>

export const DescribeStateMachineInputSchema = v.object({
  stateMachineArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the state machine for which you want the information.</p> <p>If you specify a state machine version ARN, this API returns details about that version. The version ARN is a combination of state machine ARN and the version number separated by a colon (:). For example, <code>stateMachineARN:1</code>.</p>',
      ),
    ),
  ]),
})

export type DescribeStateMachineInput = v.InferOutput<typeof DescribeStateMachineInputSchema>

export const StateMachineDoesNotExistSchema = v.any()

export type StateMachineDoesNotExist = v.InferOutput<typeof StateMachineDoesNotExistSchema>

export const DescribeStateMachineAliasOutputSchema = v.partial(
  v.object({
    stateMachineAliasArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the state machine alias.')),
    ]),
    name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the state machine alias.')),
    ]),
    description: v.intersect([
      AliasDescriptionSchema,
      v.pipe(v.any(), v.description('A description of the alias.')),
    ]),
    routingConfiguration: v.intersect([
      RoutingConfigurationListSchema,
      v.pipe(v.any(), v.description('The routing configuration of the alias.')),
    ]),
    creationDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date the state machine alias was created.')),
    ]),
    updateDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The date the state machine alias was last updated.</p> <p>For a newly created state machine, this is the same as the creation date.</p>',
        ),
      ),
    ]),
  }),
)

export type DescribeStateMachineAliasOutput = v.InferOutput<
  typeof DescribeStateMachineAliasOutputSchema
>

export const DescribeStateMachineAliasInputSchema = v.object({
  stateMachineAliasArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the state machine alias.')),
  ]),
})

export type DescribeStateMachineAliasInput = v.InferOutput<
  typeof DescribeStateMachineAliasInputSchema
>

export const DescribeStateMachineForExecutionOutputSchema = v.object({
  stateMachineArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the state machine associated with the execution.',
      ),
    ),
  ]),
  name: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('The name of the state machine associated with the execution.')),
  ]),
  definition: v.intersect([
    DefinitionSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon States Language definition of the state machine. See <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-amazon-states-language.html">Amazon States Language</a>.',
      ),
    ),
  ]),
  roleArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role of the State Machine for the execution. ',
      ),
    ),
  ]),
  updateDate: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The date and time the state machine associated with an execution was updated. For a newly created state machine, this is the creation date.',
      ),
    ),
  ]),
  loggingConfiguration: v.optional(LoggingConfigurationSchema),
  tracingConfiguration: v.optional(
    v.intersect([
      TracingConfigurationSchema,
      v.pipe(v.any(), v.description('Selects whether X-Ray tracing is enabled.')),
    ]),
  ),
  mapRunArn: v.optional(
    v.intersect([
      LongArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Map Run that started the child workflow execution. This field is returned only if the <code>executionArn</code> is a child workflow execution that was started by a Distributed Map state.',
        ),
      ),
    ]),
  ),
  label: v.optional(
    v.intersect([
      MapRunLabelSchema,
      v.pipe(
        v.any(),
        v.description(
          'A user-defined or an auto-generated string that identifies a <code>Map</code> state. This ﬁeld is returned only if the <code>executionArn</code> is a child workflow execution that was started by a Distributed Map state.',
        ),
      ),
    ]),
  ),
  revisionId: v.optional(
    v.intersect([
      RevisionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The revision identifier for the state machine. The first revision ID when you create the state machine is null.</p> <p>Use the state machine <code>revisionId</code> parameter to compare the revision of a state machine with the configuration of the state machine used for executions without performing a diff of the properties, such as <code>definition</code> and <code>roleArn</code>.</p>',
        ),
      ),
    ]),
  ),
})

export type DescribeStateMachineForExecutionOutput = v.InferOutput<
  typeof DescribeStateMachineForExecutionOutputSchema
>

export const DescribeStateMachineForExecutionInputSchema = v.object({
  executionArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the execution you want state machine information for.',
      ),
    ),
  ]),
})

export type DescribeStateMachineForExecutionInput = v.InferOutput<
  typeof DescribeStateMachineForExecutionInputSchema
>

export const TaskTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type TaskToken = v.InferOutput<typeof TaskTokenSchema>

export const SensitiveDataJobInputSchema = v.pipe(v.string(), v.maxCodePoints(262144))

export type SensitiveDataJobInput = v.InferOutput<typeof SensitiveDataJobInputSchema>

export const GetActivityTaskOutputSchema = v.partial(
  v.object({
    taskToken: v.intersect([
      TaskTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that identifies the scheduled task. This token must be copied and included in subsequent calls to <a>SendTaskHeartbeat</a>, <a>SendTaskSuccess</a> or <a>SendTaskFailure</a> in order to report the progress or completion of the task.',
        ),
      ),
    ]),
    input: v.intersect([
      SensitiveDataJobInputSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string that contains the JSON input data for the task. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
        ),
      ),
    ]),
  }),
)

export type GetActivityTaskOutput = v.InferOutput<typeof GetActivityTaskOutputSchema>

export const GetActivityTaskInputSchema = v.object({
  activityArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the activity to retrieve tasks from (assigned when you create the task using <a>CreateActivity</a>.)',
      ),
    ),
  ]),
  workerName: v.optional(
    v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can provide an arbitrary name in order to identify the worker that the task is assigned to. This name is used when it is logged in the execution history.',
        ),
      ),
    ]),
  ),
})

export type GetActivityTaskInput = v.InferOutput<typeof GetActivityTaskInputSchema>

export const ActivityWorkerLimitExceededSchema = v.any()

export type ActivityWorkerLimitExceeded = v.InferOutput<typeof ActivityWorkerLimitExceededSchema>

export const HistoryEventTypeSchema = v.picklist([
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
])

export type HistoryEventType = v.InferOutput<typeof HistoryEventTypeSchema>

export const EventIdSchema = v.pipe(v.number(), v.integer())

export type EventId = v.InferOutput<typeof EventIdSchema>

export const ActivityFailedEventDetailsSchema = v.pipe(
  v.partial(
    v.object({
      error: v.intersect([
        SensitiveErrorSchema,
        v.pipe(v.any(), v.description('The error code of the failure.')),
      ]),
      cause: v.intersect([
        SensitiveCauseSchema,
        v.pipe(v.any(), v.description('A more detailed explanation of the cause of the failure.')),
      ]),
    }),
  ),
  v.description('Contains details about an activity that failed during an execution.'),
)

export type ActivityFailedEventDetails = v.InferOutput<typeof ActivityFailedEventDetailsSchema>

export const ActivityScheduleFailedEventDetailsSchema = v.pipe(
  v.partial(
    v.object({
      error: v.intersect([
        SensitiveErrorSchema,
        v.pipe(v.any(), v.description('The error code of the failure.')),
      ]),
      cause: v.intersect([
        SensitiveCauseSchema,
        v.pipe(v.any(), v.description('A more detailed explanation of the cause of the failure.')),
      ]),
    }),
  ),
  v.description(
    'Contains details about an activity schedule failure that occurred during an execution.',
  ),
)

export type ActivityScheduleFailedEventDetails = v.InferOutput<
  typeof ActivityScheduleFailedEventDetailsSchema
>

export const TruncatedSchema = v.boolean()

export type Truncated = v.InferOutput<typeof TruncatedSchema>

export const HistoryEventExecutionDataDetailsSchema = v.pipe(
  v.partial(
    v.object({
      truncated: v.intersect([
        TruncatedSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether input or output was truncated in the response. Always <code>false</code> for API calls.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides details about input or output in an execution history event.'),
)

export type HistoryEventExecutionDataDetails = v.InferOutput<
  typeof HistoryEventExecutionDataDetailsSchema
>

export const TimeoutInSecondsSchema = v.pipe(v.number(), v.integer())

export type TimeoutInSeconds = v.InferOutput<typeof TimeoutInSecondsSchema>

export const ActivityScheduledEventDetailsSchema = v.pipe(
  v.object({
    resource: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the scheduled activity.')),
    ]),
    input: v.optional(
      v.intersect([
        SensitiveDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The JSON data input to the activity task. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
          ),
        ),
      ]),
    ),
    inputDetails: v.optional(
      v.intersect([
        HistoryEventExecutionDataDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Contains details about the input for an execution history event.'),
        ),
      ]),
    ),
    timeoutInSeconds: v.optional(
      v.intersect([
        TimeoutInSecondsSchema,
        v.pipe(v.any(), v.description('The maximum allowed duration of the activity task.')),
      ]),
    ),
    heartbeatInSeconds: v.optional(
      v.intersect([
        TimeoutInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum allowed duration between two heartbeats for the activity task.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains details about an activity scheduled during an execution.'),
)

export type ActivityScheduledEventDetails = v.InferOutput<
  typeof ActivityScheduledEventDetailsSchema
>

export const IdentitySchema = v.pipe(v.string(), v.maxCodePoints(256))

export type Identity = v.InferOutput<typeof IdentitySchema>

export const ActivityStartedEventDetailsSchema = v.pipe(
  v.partial(
    v.object({
      workerName: v.intersect([
        IdentitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the worker that the task is assigned to. These names are provided by the workers when calling <a>GetActivityTask</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains details about the start of an activity during an execution.'),
)

export type ActivityStartedEventDetails = v.InferOutput<typeof ActivityStartedEventDetailsSchema>

export const ActivitySucceededEventDetailsSchema = v.pipe(
  v.partial(
    v.object({
      output: v.intersect([
        SensitiveDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The JSON data output by the activity task. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
          ),
        ),
      ]),
      outputDetails: v.intersect([
        HistoryEventExecutionDataDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Contains details about the output of an execution history event.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains details about an activity that successfully terminated during an execution.',
  ),
)

export type ActivitySucceededEventDetails = v.InferOutput<
  typeof ActivitySucceededEventDetailsSchema
>

export const ActivityTimedOutEventDetailsSchema = v.pipe(
  v.partial(
    v.object({
      error: v.intersect([
        SensitiveErrorSchema,
        v.pipe(v.any(), v.description('The error code of the failure.')),
      ]),
      cause: v.intersect([
        SensitiveCauseSchema,
        v.pipe(v.any(), v.description('A more detailed explanation of the cause of the timeout.')),
      ]),
    }),
  ),
  v.description('Contains details about an activity timeout that occurred during an execution.'),
)

export type ActivityTimedOutEventDetails = v.InferOutput<typeof ActivityTimedOutEventDetailsSchema>

export const TaskFailedEventDetailsSchema = v.pipe(
  v.object({
    resourceType: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The service name of the resource in a task state.')),
    ]),
    resource: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The action of the resource called by a task state.')),
    ]),
    error: v.optional(
      v.intersect([
        SensitiveErrorSchema,
        v.pipe(v.any(), v.description('The error code of the failure.')),
      ]),
    ),
    cause: v.optional(
      v.intersect([
        SensitiveCauseSchema,
        v.pipe(v.any(), v.description('A more detailed explanation of the cause of the failure.')),
      ]),
    ),
  }),
  v.description('Contains details about a task failure event.'),
)

export type TaskFailedEventDetails = v.InferOutput<typeof TaskFailedEventDetailsSchema>

export const ConnectorParametersSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(262144),
)

export type ConnectorParameters = v.InferOutput<typeof ConnectorParametersSchema>

export const TaskCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      roleArn: v.intersect([
        LongArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of an IAM role that Step Functions assumes for the task. The role can allow cross-account access to resources.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains details about the credentials that Step Functions uses for a task.'),
)

export type TaskCredentials = v.InferOutput<typeof TaskCredentialsSchema>

export const TaskScheduledEventDetailsSchema = v.pipe(
  v.object({
    resourceType: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The service name of the resource in a task state.')),
    ]),
    resource: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The action of the resource called by a task state.')),
    ]),
    region: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The region of the scheduled task')),
    ]),
    parameters: v.intersect([
      ConnectorParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          'The JSON data passed to the resource referenced in a task state. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
        ),
      ),
    ]),
    timeoutInSeconds: v.optional(
      v.intersect([
        TimeoutInSecondsSchema,
        v.pipe(v.any(), v.description('The maximum allowed duration of the task.')),
      ]),
    ),
    heartbeatInSeconds: v.optional(
      v.intersect([
        TimeoutInSecondsSchema,
        v.pipe(
          v.any(),
          v.description('The maximum allowed duration between two heartbeats for the task.'),
        ),
      ]),
    ),
    taskCredentials: v.optional(
      v.intersect([
        TaskCredentialsSchema,
        v.pipe(v.any(), v.description('The credentials that Step Functions uses for the task.')),
      ]),
    ),
  }),
  v.description('Contains details about a task scheduled during an execution.'),
)

export type TaskScheduledEventDetails = v.InferOutput<typeof TaskScheduledEventDetailsSchema>

export const TaskStartFailedEventDetailsSchema = v.pipe(
  v.object({
    resourceType: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The service name of the resource in a task state.')),
    ]),
    resource: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The action of the resource called by a task state.')),
    ]),
    error: v.optional(
      v.intersect([
        SensitiveErrorSchema,
        v.pipe(v.any(), v.description('The error code of the failure.')),
      ]),
    ),
    cause: v.optional(
      v.intersect([
        SensitiveCauseSchema,
        v.pipe(v.any(), v.description('A more detailed explanation of the cause of the failure.')),
      ]),
    ),
  }),
  v.description('Contains details about a task that failed to start during an execution.'),
)

export type TaskStartFailedEventDetails = v.InferOutput<typeof TaskStartFailedEventDetailsSchema>

export const TaskStartedEventDetailsSchema = v.pipe(
  v.object({
    resourceType: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The service name of the resource in a task state.')),
    ]),
    resource: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The action of the resource called by a task state.')),
    ]),
  }),
  v.description('Contains details about the start of a task during an execution.'),
)

export type TaskStartedEventDetails = v.InferOutput<typeof TaskStartedEventDetailsSchema>

export const TaskSubmitFailedEventDetailsSchema = v.pipe(
  v.object({
    resourceType: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The service name of the resource in a task state.')),
    ]),
    resource: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The action of the resource called by a task state.')),
    ]),
    error: v.optional(
      v.intersect([
        SensitiveErrorSchema,
        v.pipe(v.any(), v.description('The error code of the failure.')),
      ]),
    ),
    cause: v.optional(
      v.intersect([
        SensitiveCauseSchema,
        v.pipe(v.any(), v.description('A more detailed explanation of the cause of the failure.')),
      ]),
    ),
  }),
  v.description('Contains details about a task that failed to submit during an execution.'),
)

export type TaskSubmitFailedEventDetails = v.InferOutput<typeof TaskSubmitFailedEventDetailsSchema>

export const TaskSubmittedEventDetailsSchema = v.pipe(
  v.object({
    resourceType: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The service name of the resource in a task state.')),
    ]),
    resource: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The action of the resource called by a task state.')),
    ]),
    output: v.optional(
      v.intersect([
        SensitiveDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The response from a resource when a task has started. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
          ),
        ),
      ]),
    ),
    outputDetails: v.optional(
      v.intersect([
        HistoryEventExecutionDataDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Contains details about the output of an execution history event.'),
        ),
      ]),
    ),
  }),
  v.description('Contains details about a task submitted to a resource .'),
)

export type TaskSubmittedEventDetails = v.InferOutput<typeof TaskSubmittedEventDetailsSchema>

export const TaskSucceededEventDetailsSchema = v.pipe(
  v.object({
    resourceType: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The service name of the resource in a task state.')),
    ]),
    resource: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The action of the resource called by a task state.')),
    ]),
    output: v.optional(
      v.intersect([
        SensitiveDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full JSON response from a resource when a task has succeeded. This response becomes the output of the related task. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
          ),
        ),
      ]),
    ),
    outputDetails: v.optional(
      v.intersect([
        HistoryEventExecutionDataDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Contains details about the output of an execution history event.'),
        ),
      ]),
    ),
  }),
  v.description('Contains details about the successful completion of a task state.'),
)

export type TaskSucceededEventDetails = v.InferOutput<typeof TaskSucceededEventDetailsSchema>

export const TaskTimedOutEventDetailsSchema = v.pipe(
  v.object({
    resourceType: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The service name of the resource in a task state.')),
    ]),
    resource: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The action of the resource called by a task state.')),
    ]),
    error: v.optional(
      v.intersect([
        SensitiveErrorSchema,
        v.pipe(v.any(), v.description('The error code of the failure.')),
      ]),
    ),
    cause: v.optional(
      v.intersect([
        SensitiveCauseSchema,
        v.pipe(v.any(), v.description('A more detailed explanation of the cause of the failure.')),
      ]),
    ),
  }),
  v.description('Contains details about a resource timeout that occurred during an execution.'),
)

export type TaskTimedOutEventDetails = v.InferOutput<typeof TaskTimedOutEventDetailsSchema>

export const ExecutionFailedEventDetailsSchema = v.pipe(
  v.partial(
    v.object({
      error: v.intersect([
        SensitiveErrorSchema,
        v.pipe(v.any(), v.description('The error code of the failure.')),
      ]),
      cause: v.intersect([
        SensitiveCauseSchema,
        v.pipe(v.any(), v.description('A more detailed explanation of the cause of the failure.')),
      ]),
    }),
  ),
  v.description('Contains details about an execution failure event.'),
)

export type ExecutionFailedEventDetails = v.InferOutput<typeof ExecutionFailedEventDetailsSchema>

export const ExecutionStartedEventDetailsSchema = v.pipe(
  v.partial(
    v.object({
      input: v.intersect([
        SensitiveDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The JSON data input to the execution. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
          ),
        ),
      ]),
      inputDetails: v.intersect([
        HistoryEventExecutionDataDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Contains details about the input for an execution history event.'),
        ),
      ]),
      roleArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role used for executing Lambda tasks.',
          ),
        ),
      ]),
      stateMachineAliasArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) that identifies a state machine alias used for starting the state machine execution.',
          ),
        ),
      ]),
      stateMachineVersionArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) that identifies a state machine version used for starting the state machine execution.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains details about the start of the execution.'),
)

export type ExecutionStartedEventDetails = v.InferOutput<typeof ExecutionStartedEventDetailsSchema>

export const ExecutionSucceededEventDetailsSchema = v.pipe(
  v.partial(
    v.object({
      output: v.intersect([
        SensitiveDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The JSON data output by the execution. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
          ),
        ),
      ]),
      outputDetails: v.intersect([
        HistoryEventExecutionDataDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Contains details about the output of an execution history event.'),
        ),
      ]),
    }),
  ),
  v.description('Contains details about the successful termination of the execution.'),
)

export type ExecutionSucceededEventDetails = v.InferOutput<
  typeof ExecutionSucceededEventDetailsSchema
>

export const ExecutionAbortedEventDetailsSchema = v.pipe(
  v.partial(
    v.object({
      error: v.intersect([
        SensitiveErrorSchema,
        v.pipe(v.any(), v.description('The error code of the failure.')),
      ]),
      cause: v.intersect([
        SensitiveCauseSchema,
        v.pipe(v.any(), v.description('A more detailed explanation of the cause of the failure.')),
      ]),
    }),
  ),
  v.description('Contains details about an abort of an execution.'),
)

export type ExecutionAbortedEventDetails = v.InferOutput<typeof ExecutionAbortedEventDetailsSchema>

export const ExecutionTimedOutEventDetailsSchema = v.pipe(
  v.partial(
    v.object({
      error: v.intersect([
        SensitiveErrorSchema,
        v.pipe(v.any(), v.description('The error code of the failure.')),
      ]),
      cause: v.intersect([
        SensitiveCauseSchema,
        v.pipe(v.any(), v.description('A more detailed explanation of the cause of the timeout.')),
      ]),
    }),
  ),
  v.description('Contains details about the execution timeout that occurred during the execution.'),
)

export type ExecutionTimedOutEventDetails = v.InferOutput<
  typeof ExecutionTimedOutEventDetailsSchema
>

export const UnsignedIntegerSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type UnsignedInteger = v.InferOutput<typeof UnsignedIntegerSchema>

export const MapStateStartedEventDetailsSchema = v.pipe(
  v.partial(
    v.object({
      length: v.intersect([
        UnsignedIntegerSchema,
        v.pipe(v.any(), v.description('The size of the array for Map state iterations.')),
      ]),
    }),
  ),
  v.description('Details about a Map state that was started.'),
)

export type MapStateStartedEventDetails = v.InferOutput<typeof MapStateStartedEventDetailsSchema>

export const MapIterationEventDetailsSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the iteration’s parent Map state.')),
      ]),
      index: v.intersect([
        UnsignedIntegerSchema,
        v.pipe(
          v.any(),
          v.description('The index of the array belonging to the Map state iteration.'),
        ),
      ]),
    }),
  ),
  v.description('Contains details about an iteration of a Map state.'),
)

export type MapIterationEventDetails = v.InferOutput<typeof MapIterationEventDetailsSchema>

export const LambdaFunctionFailedEventDetailsSchema = v.pipe(
  v.partial(
    v.object({
      error: v.intersect([
        SensitiveErrorSchema,
        v.pipe(v.any(), v.description('The error code of the failure.')),
      ]),
      cause: v.intersect([
        SensitiveCauseSchema,
        v.pipe(v.any(), v.description('A more detailed explanation of the cause of the failure.')),
      ]),
    }),
  ),
  v.description('Contains details about a Lambda function that failed during an execution.'),
)

export type LambdaFunctionFailedEventDetails = v.InferOutput<
  typeof LambdaFunctionFailedEventDetailsSchema
>

export const LambdaFunctionScheduleFailedEventDetailsSchema = v.pipe(
  v.partial(
    v.object({
      error: v.intersect([
        SensitiveErrorSchema,
        v.pipe(v.any(), v.description('The error code of the failure.')),
      ]),
      cause: v.intersect([
        SensitiveCauseSchema,
        v.pipe(v.any(), v.description('A more detailed explanation of the cause of the failure.')),
      ]),
    }),
  ),
  v.description(
    'Contains details about a failed Lambda function schedule event that occurred during an execution.',
  ),
)

export type LambdaFunctionScheduleFailedEventDetails = v.InferOutput<
  typeof LambdaFunctionScheduleFailedEventDetailsSchema
>

export const LambdaFunctionScheduledEventDetailsSchema = v.pipe(
  v.object({
    resource: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the scheduled Lambda function.'),
      ),
    ]),
    input: v.optional(
      v.intersect([
        SensitiveDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The JSON data input to the Lambda function. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
          ),
        ),
      ]),
    ),
    inputDetails: v.optional(
      v.intersect([
        HistoryEventExecutionDataDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Contains details about input for an execution history event.'),
        ),
      ]),
    ),
    timeoutInSeconds: v.optional(
      v.intersect([
        TimeoutInSecondsSchema,
        v.pipe(v.any(), v.description('The maximum allowed duration of the Lambda function.')),
      ]),
    ),
    taskCredentials: v.optional(
      v.intersect([
        TaskCredentialsSchema,
        v.pipe(v.any(), v.description('The credentials that Step Functions uses for the task.')),
      ]),
    ),
  }),
  v.description('Contains details about a Lambda function scheduled during an execution.'),
)

export type LambdaFunctionScheduledEventDetails = v.InferOutput<
  typeof LambdaFunctionScheduledEventDetailsSchema
>

export const LambdaFunctionStartFailedEventDetailsSchema = v.pipe(
  v.partial(
    v.object({
      error: v.intersect([
        SensitiveErrorSchema,
        v.pipe(v.any(), v.description('The error code of the failure.')),
      ]),
      cause: v.intersect([
        SensitiveCauseSchema,
        v.pipe(v.any(), v.description('A more detailed explanation of the cause of the failure.')),
      ]),
    }),
  ),
  v.description(
    'Contains details about a lambda function that failed to start during an execution.',
  ),
)

export type LambdaFunctionStartFailedEventDetails = v.InferOutput<
  typeof LambdaFunctionStartFailedEventDetailsSchema
>

export const LambdaFunctionSucceededEventDetailsSchema = v.pipe(
  v.partial(
    v.object({
      output: v.intersect([
        SensitiveDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The JSON data output by the Lambda function. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
          ),
        ),
      ]),
      outputDetails: v.intersect([
        HistoryEventExecutionDataDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Contains details about the output of an execution history event.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains details about a Lambda function that successfully terminated during an execution.',
  ),
)

export type LambdaFunctionSucceededEventDetails = v.InferOutput<
  typeof LambdaFunctionSucceededEventDetailsSchema
>

export const LambdaFunctionTimedOutEventDetailsSchema = v.pipe(
  v.partial(
    v.object({
      error: v.intersect([
        SensitiveErrorSchema,
        v.pipe(v.any(), v.description('The error code of the failure.')),
      ]),
      cause: v.intersect([
        SensitiveCauseSchema,
        v.pipe(v.any(), v.description('A more detailed explanation of the cause of the timeout.')),
      ]),
    }),
  ),
  v.description(
    'Contains details about a Lambda function timeout that occurred during an execution.',
  ),
)

export type LambdaFunctionTimedOutEventDetails = v.InferOutput<
  typeof LambdaFunctionTimedOutEventDetailsSchema
>

export const StateEnteredEventDetailsSchema = v.pipe(
  v.object({
    name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the state.'))]),
    input: v.optional(
      v.intersect([
        SensitiveDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The string that contains the JSON input data for the state. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
          ),
        ),
      ]),
    ),
    inputDetails: v.optional(
      v.intersect([
        HistoryEventExecutionDataDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Contains details about the input for an execution history event.'),
        ),
      ]),
    ),
  }),
  v.description('Contains details about a state entered during an execution.'),
)

export type StateEnteredEventDetails = v.InferOutput<typeof StateEnteredEventDetailsSchema>

export const StateExitedEventDetailsSchema = v.pipe(
  v.object({
    name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the state.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
        ),
      ),
    ]),
    output: v.optional(
      v.intersect([
        SensitiveDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The JSON output data of the state. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
          ),
        ),
      ]),
    ),
    outputDetails: v.optional(
      v.intersect([
        HistoryEventExecutionDataDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Contains details about the output of an execution history event.'),
        ),
      ]),
    ),
  }),
  v.description('Contains details about an exit from a state during an execution.'),
)

export type StateExitedEventDetails = v.InferOutput<typeof StateExitedEventDetailsSchema>

export const MapRunStartedEventDetailsSchema = v.pipe(
  v.partial(
    v.object({
      mapRunArn: v.intersect([
        LongArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of a Map Run that was started.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains details about a Map Run that was started during a state machine execution.',
  ),
)

export type MapRunStartedEventDetails = v.InferOutput<typeof MapRunStartedEventDetailsSchema>

export const MapRunFailedEventDetailsSchema = v.pipe(
  v.partial(
    v.object({
      error: v.intersect([
        SensitiveErrorSchema,
        v.pipe(v.any(), v.description('The error code of the Map Run failure.')),
      ]),
      cause: v.intersect([
        SensitiveCauseSchema,
        v.pipe(v.any(), v.description('A more detailed explanation of the cause of the failure.')),
      ]),
    }),
  ),
  v.description(
    'Contains details about a Map Run failure event that occurred during a state machine execution.',
  ),
)

export type MapRunFailedEventDetails = v.InferOutput<typeof MapRunFailedEventDetailsSchema>

export const HistoryEventSchema = v.pipe(
  v.object({
    timestamp: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date and time the event occurred.')),
    ]),
    type: v.intersect([
      HistoryEventTypeSchema,
      v.pipe(v.any(), v.description('The type of the event.')),
    ]),
    id: v.intersect([
      EventIdSchema,
      v.pipe(
        v.any(),
        v.description('The id of the event. Events are numbered sequentially, starting at one.'),
      ),
    ]),
    previousEventId: v.optional(
      v.intersect([EventIdSchema, v.pipe(v.any(), v.description('The id of the previous event.'))]),
    ),
    activityFailedEventDetails: v.optional(ActivityFailedEventDetailsSchema),
    activityScheduleFailedEventDetails: v.optional(
      v.intersect([
        ActivityScheduleFailedEventDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains details about an activity schedule event that failed during an execution.',
          ),
        ),
      ]),
    ),
    activityScheduledEventDetails: v.optional(ActivityScheduledEventDetailsSchema),
    activityStartedEventDetails: v.optional(ActivityStartedEventDetailsSchema),
    activitySucceededEventDetails: v.optional(ActivitySucceededEventDetailsSchema),
    activityTimedOutEventDetails: v.optional(ActivityTimedOutEventDetailsSchema),
    taskFailedEventDetails: v.optional(
      v.intersect([
        TaskFailedEventDetailsSchema,
        v.pipe(v.any(), v.description('Contains details about the failure of a task.')),
      ]),
    ),
    taskScheduledEventDetails: v.optional(
      v.intersect([
        TaskScheduledEventDetailsSchema,
        v.pipe(v.any(), v.description('Contains details about a task that was scheduled.')),
      ]),
    ),
    taskStartFailedEventDetails: v.optional(
      v.intersect([
        TaskStartFailedEventDetailsSchema,
        v.pipe(v.any(), v.description('Contains details about a task that failed to start.')),
      ]),
    ),
    taskStartedEventDetails: v.optional(
      v.intersect([
        TaskStartedEventDetailsSchema,
        v.pipe(v.any(), v.description('Contains details about a task that was started.')),
      ]),
    ),
    taskSubmitFailedEventDetails: v.optional(
      v.intersect([
        TaskSubmitFailedEventDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Contains details about a task that where the submit failed.'),
        ),
      ]),
    ),
    taskSubmittedEventDetails: v.optional(
      v.intersect([
        TaskSubmittedEventDetailsSchema,
        v.pipe(v.any(), v.description('Contains details about a submitted task.')),
      ]),
    ),
    taskSucceededEventDetails: v.optional(
      v.intersect([
        TaskSucceededEventDetailsSchema,
        v.pipe(v.any(), v.description('Contains details about a task that succeeded.')),
      ]),
    ),
    taskTimedOutEventDetails: v.optional(
      v.intersect([
        TaskTimedOutEventDetailsSchema,
        v.pipe(v.any(), v.description('Contains details about a task that timed out.')),
      ]),
    ),
    executionFailedEventDetails: v.optional(ExecutionFailedEventDetailsSchema),
    executionStartedEventDetails: v.optional(ExecutionStartedEventDetailsSchema),
    executionSucceededEventDetails: v.optional(ExecutionSucceededEventDetailsSchema),
    executionAbortedEventDetails: v.optional(ExecutionAbortedEventDetailsSchema),
    executionTimedOutEventDetails: v.optional(ExecutionTimedOutEventDetailsSchema),
    mapStateStartedEventDetails: v.optional(
      v.intersect([
        MapStateStartedEventDetailsSchema,
        v.pipe(v.any(), v.description('Contains details about Map state that was started.')),
      ]),
    ),
    mapIterationStartedEventDetails: v.optional(
      v.intersect([
        MapIterationEventDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Contains details about an iteration of a Map state that was started.'),
        ),
      ]),
    ),
    mapIterationSucceededEventDetails: v.optional(
      v.intersect([
        MapIterationEventDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Contains details about an iteration of a Map state that succeeded.'),
        ),
      ]),
    ),
    mapIterationFailedEventDetails: v.optional(
      v.intersect([
        MapIterationEventDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Contains details about an iteration of a Map state that failed.'),
        ),
      ]),
    ),
    mapIterationAbortedEventDetails: v.optional(
      v.intersect([
        MapIterationEventDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Contains details about an iteration of a Map state that was aborted.'),
        ),
      ]),
    ),
    lambdaFunctionFailedEventDetails: v.optional(LambdaFunctionFailedEventDetailsSchema),
    lambdaFunctionScheduleFailedEventDetails: v.optional(
      LambdaFunctionScheduleFailedEventDetailsSchema,
    ),
    lambdaFunctionScheduledEventDetails: v.optional(LambdaFunctionScheduledEventDetailsSchema),
    lambdaFunctionStartFailedEventDetails: v.optional(
      v.intersect([
        LambdaFunctionStartFailedEventDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains details about a lambda function that failed to start during an execution.',
          ),
        ),
      ]),
    ),
    lambdaFunctionSucceededEventDetails: v.optional(
      v.intersect([
        LambdaFunctionSucceededEventDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains details about a Lambda function that terminated successfully during an execution.',
          ),
        ),
      ]),
    ),
    lambdaFunctionTimedOutEventDetails: v.optional(LambdaFunctionTimedOutEventDetailsSchema),
    stateEnteredEventDetails: v.optional(StateEnteredEventDetailsSchema),
    stateExitedEventDetails: v.optional(StateExitedEventDetailsSchema),
    mapRunStartedEventDetails: v.optional(
      v.intersect([
        MapRunStartedEventDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains details, such as <code>mapRunArn</code>, and the start date and time of a Map Run. <code>mapRunArn</code> is the Amazon Resource Name (ARN) of the Map Run that was started.',
          ),
        ),
      ]),
    ),
    mapRunFailedEventDetails: v.optional(
      v.intersect([
        MapRunFailedEventDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Contains error and cause details about a Map Run that failed.'),
        ),
      ]),
    ),
  }),
  v.description('Contains details about the events of an execution.'),
)

export type HistoryEvent = v.InferOutput<typeof HistoryEventSchema>

export const HistoryEventListSchema = v.pipe(
  v.array(HistoryEventSchema),
  v.description('Contains details about the events that occurred during an execution.'),
)

export type HistoryEventList = v.InferOutput<typeof HistoryEventListSchema>

export const PageTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type PageToken = v.InferOutput<typeof PageTokenSchema>

export const GetExecutionHistoryOutputSchema = v.object({
  events: v.intersect([
    HistoryEventListSchema,
    v.pipe(v.any(), v.description('The list of events that occurred in the execution.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      PageTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        ),
      ),
    ]),
  ),
})

export type GetExecutionHistoryOutput = v.InferOutput<typeof GetExecutionHistoryOutputSchema>

export const PageSizeSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000))

export type PageSize = v.InferOutput<typeof PageSizeSchema>

export const ReverseOrderSchema = v.boolean()

export type ReverseOrder = v.InferOutput<typeof ReverseOrderSchema>

export const IncludeExecutionDataGetExecutionHistorySchema = v.boolean()

export type IncludeExecutionDataGetExecutionHistory = v.InferOutput<
  typeof IncludeExecutionDataGetExecutionHistorySchema
>

export const GetExecutionHistoryInputSchema = v.object({
  executionArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the execution.')),
  ]),
  maxResults: v.optional(
    v.intersect([
      PageSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
        ),
      ),
    ]),
  ),
  reverseOrder: v.optional(
    v.intersect([
      ReverseOrderSchema,
      v.pipe(
        v.any(),
        v.description('Lists events in descending order of their <code>timeStamp</code>.'),
      ),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      PageTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        ),
      ),
    ]),
  ),
  includeExecutionData: v.optional(
    v.intersect([
      IncludeExecutionDataGetExecutionHistorySchema,
      v.pipe(
        v.any(),
        v.description(
          'You can select whether execution data (input or output of a history event) is returned. The default is <code>true</code>.',
        ),
      ),
    ]),
  ),
})

export type GetExecutionHistoryInput = v.InferOutput<typeof GetExecutionHistoryInputSchema>

export const InvalidTokenSchema = v.any()

export type InvalidToken = v.InferOutput<typeof InvalidTokenSchema>

export const ActivityListItemSchema = v.pipe(
  v.object({
    activityArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) that identifies the activity.'),
      ),
    ]),
    name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the activity.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
        ),
      ),
    ]),
    creationDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date the activity is created.')),
    ]),
  }),
  v.description('Contains details about an activity.'),
)

export type ActivityListItem = v.InferOutput<typeof ActivityListItemSchema>

export const ActivityListSchema = v.array(ActivityListItemSchema)

export type ActivityList = v.InferOutput<typeof ActivityListSchema>

export const ListActivitiesOutputSchema = v.object({
  activities: v.intersect([
    ActivityListSchema,
    v.pipe(v.any(), v.description('The list of activities.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      PageTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        ),
      ),
    ]),
  ),
})

export type ListActivitiesOutput = v.InferOutput<typeof ListActivitiesOutputSchema>

export const ListActivitiesInputSchema = v.partial(
  v.object({
    maxResults: v.intersect([
      PageSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
        ),
      ),
    ]),
    nextToken: v.intersect([
      PageTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        ),
      ),
    ]),
  }),
)

export type ListActivitiesInput = v.InferOutput<typeof ListActivitiesInputSchema>

export const ExecutionListItemSchema = v.pipe(
  v.object({
    executionArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) that identifies the execution.'),
      ),
    ]),
    stateMachineArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the state machine that ran the execution.',
        ),
      ),
    ]),
    name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the execution.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
        ),
      ),
    ]),
    status: v.intersect([
      ExecutionStatusSchema,
      v.pipe(v.any(), v.description('The current status of the execution.')),
    ]),
    startDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date the execution started.')),
    ]),
    stopDate: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('If the execution already ended, the date the execution stopped.'),
        ),
      ]),
    ),
    mapRunArn: v.optional(
      v.intersect([
        LongArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Resource Name (ARN) of a Map Run. This field is returned only if <code>mapRunArn</code> was specified in the <code>ListExecutions</code> API action. If <code>stateMachineArn</code> was specified in <code>ListExecutions</code>, the <code>mapRunArn</code> isn't returned.",
          ),
        ),
      ]),
    ),
    itemCount: v.optional(
      v.intersect([
        UnsignedIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of items processed in a child workflow execution. This field is returned only if <code>mapRunArn</code> was specified in the <code>ListExecutions</code> API action. If <code>stateMachineArn</code> was specified in <code>ListExecutions</code>, the <code>itemCount</code> field isn't returned.",
          ),
        ),
      ]),
    ),
    stateMachineVersionArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the state machine version associated with the execution.</p> <p>If the state machine execution was started with an unqualified ARN, it returns null.</p> <p>If the execution was started using a <code>stateMachineAliasArn</code>, both the <code>stateMachineAliasArn</code> and <code>stateMachineVersionArn</code> parameters contain the respective values.</p>',
          ),
        ),
      ]),
    ),
    stateMachineAliasArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the state machine alias used to start an execution.</p> <p>If the state machine execution was started with an unqualified ARN or a version ARN, it returns null.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains details about an execution.'),
)

export type ExecutionListItem = v.InferOutput<typeof ExecutionListItemSchema>

export const ExecutionListSchema = v.array(ExecutionListItemSchema)

export type ExecutionList = v.InferOutput<typeof ExecutionListSchema>

export const ListExecutionsPageTokenSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(3096),
)

export type ListExecutionsPageToken = v.InferOutput<typeof ListExecutionsPageTokenSchema>

export const ListExecutionsOutputSchema = v.object({
  executions: v.intersect([
    ExecutionListSchema,
    v.pipe(v.any(), v.description('The list of matching executions.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      ListExecutionsPageTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        ),
      ),
    ]),
  ),
})

export type ListExecutionsOutput = v.InferOutput<typeof ListExecutionsOutputSchema>

export const ListExecutionsInputSchema = v.partial(
  v.object({
    stateMachineArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the state machine whose executions is listed.</p> <p>You can specify either a <code>mapRunArn</code> or a <code>stateMachineArn</code>, but not both.</p> <p>You can also return a list of executions associated with a specific <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">alias</a> or <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">version</a>, by specifying an alias ARN or a version ARN in the <code>stateMachineArn</code> parameter.</p>',
        ),
      ),
    ]),
    statusFilter: v.intersect([
      ExecutionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'If specified, only list the executions whose current execution status matches the given filter.',
        ),
      ),
    ]),
    maxResults: v.intersect([
      PageSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
        ),
      ),
    ]),
    nextToken: v.intersect([
      ListExecutionsPageTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        ),
      ),
    ]),
    mapRunArn: v.intersect([
      LongArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the Map Run that started the child workflow executions. If the <code>mapRunArn</code> field is specified, a list of all of the child workflow executions started by a Map Run is returned. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-examine-map-run.html">Examining Map Run</a> in the <i>Step Functions Developer Guide</i>.</p> <p>You can specify either a <code>mapRunArn</code> or a <code>stateMachineArn</code>, but not both.</p>',
        ),
      ),
    ]),
  }),
)

export type ListExecutionsInput = v.InferOutput<typeof ListExecutionsInputSchema>

export const MapRunListItemSchema = v.pipe(
  v.object({
    executionArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>executionArn</code> of the execution from which the Map Run was started.',
        ),
      ),
    ]),
    mapRunArn: v.intersect([
      LongArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the Map Run.')),
    ]),
    stateMachineArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the executed state machine.'),
      ),
    ]),
    startDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date on which the Map Run started.')),
    ]),
    stopDate: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date on which the Map Run stopped.')),
      ]),
    ),
  }),
  v.description('Contains details about a specific Map Run.'),
)

export type MapRunListItem = v.InferOutput<typeof MapRunListItemSchema>

export const MapRunListSchema = v.array(MapRunListItemSchema)

export type MapRunList = v.InferOutput<typeof MapRunListSchema>

export const ListMapRunsOutputSchema = v.object({
  mapRuns: v.intersect([
    MapRunListSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array that lists information related to a Map Run, such as the Amazon Resource Name (ARN) of the Map Run and the ARN of the state machine that started the Map Run.',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      PageTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        ),
      ),
    ]),
  ),
})

export type ListMapRunsOutput = v.InferOutput<typeof ListMapRunsOutputSchema>

export const ListMapRunsInputSchema = v.object({
  executionArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the execution for which the Map Runs must be listed.',
      ),
    ),
  ]),
  maxResults: v.optional(
    v.intersect([
      PageSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
        ),
      ),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      PageTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        ),
      ),
    ]),
  ),
})

export type ListMapRunsInput = v.InferOutput<typeof ListMapRunsInputSchema>

export const StateMachineAliasListItemSchema = v.pipe(
  v.object({
    stateMachineAliasArn: v.intersect([
      LongArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) that identifies a state machine alias. The alias ARN is a combination of state machine ARN and the alias name separated by a colon (:). For example, <code>stateMachineARN:PROD</code>.',
        ),
      ),
    ]),
    creationDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The creation date of a state machine alias.')),
    ]),
  }),
  v.description('Contains details about a specific state machine alias.'),
)

export type StateMachineAliasListItem = v.InferOutput<typeof StateMachineAliasListItemSchema>

export const StateMachineAliasListSchema = v.array(StateMachineAliasListItemSchema)

export type StateMachineAliasList = v.InferOutput<typeof StateMachineAliasListSchema>

export const ListStateMachineAliasesOutputSchema = v.object({
  stateMachineAliases: v.intersect([
    StateMachineAliasListSchema,
    v.pipe(v.any(), v.description('Aliases for the state machine.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      PageTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        ),
      ),
    ]),
  ),
})

export type ListStateMachineAliasesOutput = v.InferOutput<
  typeof ListStateMachineAliasesOutputSchema
>

export const ListStateMachineAliasesInputSchema = v.object({
  stateMachineArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the state machine for which you want to list aliases.</p> <p>If you specify a state machine version ARN, this API returns a list of aliases for that version.</p>',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      PageTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      PageSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
        ),
      ),
    ]),
  ),
})

export type ListStateMachineAliasesInput = v.InferOutput<typeof ListStateMachineAliasesInputSchema>

export const StateMachineVersionListItemSchema = v.pipe(
  v.object({
    stateMachineVersionArn: v.intersect([
      LongArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) that identifies a state machine version. The version ARN is a combination of state machine ARN and the version number separated by a colon (:). For example, <code>stateMachineARN:1</code>.',
        ),
      ),
    ]),
    creationDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The creation date of a state machine version.')),
    ]),
  }),
  v.description('Contains details about a specific state machine version.'),
)

export type StateMachineVersionListItem = v.InferOutput<typeof StateMachineVersionListItemSchema>

export const StateMachineVersionListSchema = v.array(StateMachineVersionListItemSchema)

export type StateMachineVersionList = v.InferOutput<typeof StateMachineVersionListSchema>

export const ListStateMachineVersionsOutputSchema = v.object({
  stateMachineVersions: v.intersect([
    StateMachineVersionListSchema,
    v.pipe(v.any(), v.description('Versions for the state machine.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      PageTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        ),
      ),
    ]),
  ),
})

export type ListStateMachineVersionsOutput = v.InferOutput<
  typeof ListStateMachineVersionsOutputSchema
>

export const ListStateMachineVersionsInputSchema = v.object({
  stateMachineArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the state machine.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      PageTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      PageSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
        ),
      ),
    ]),
  ),
})

export type ListStateMachineVersionsInput = v.InferOutput<
  typeof ListStateMachineVersionsInputSchema
>

export const StateMachineListItemSchema = v.pipe(
  v.object({
    stateMachineArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) that identifies the state machine.'),
      ),
    ]),
    name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the state machine.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
        ),
      ),
    ]),
    type: v.intersect([StateMachineTypeSchema, v.pipe(v.any(), v.description('<p/>'))]),
    creationDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date the state machine is created.')),
    ]),
  }),
  v.description('Contains details about the state machine.'),
)

export type StateMachineListItem = v.InferOutput<typeof StateMachineListItemSchema>

export const StateMachineListSchema = v.array(StateMachineListItemSchema)

export type StateMachineList = v.InferOutput<typeof StateMachineListSchema>

export const ListStateMachinesOutputSchema = v.object({
  stateMachines: StateMachineListSchema,
  nextToken: v.optional(
    v.intersect([
      PageTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        ),
      ),
    ]),
  ),
})

export type ListStateMachinesOutput = v.InferOutput<typeof ListStateMachinesOutputSchema>

export const ListStateMachinesInputSchema = v.partial(
  v.object({
    maxResults: v.intersect([
      PageSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
        ),
      ),
    ]),
    nextToken: v.intersect([
      PageTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        ),
      ),
    ]),
  }),
)

export type ListStateMachinesInput = v.InferOutput<typeof ListStateMachinesInputSchema>

export const ListTagsForResourceOutputSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('An array of tags associated with the resource.')),
    ]),
  }),
)

export type ListTagsForResourceOutput = v.InferOutput<typeof ListTagsForResourceOutputSchema>

export const ListTagsForResourceInputSchema = v.object({
  resourceArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) for the Step Functions state machine or activity.',
      ),
    ),
  ]),
})

export type ListTagsForResourceInput = v.InferOutput<typeof ListTagsForResourceInputSchema>

export const PublishStateMachineVersionOutputSchema = v.object({
  creationDate: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The date the version was created.')),
  ]),
  stateMachineVersionArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) (ARN) that identifies the state machine version.',
      ),
    ),
  ]),
})

export type PublishStateMachineVersionOutput = v.InferOutput<
  typeof PublishStateMachineVersionOutputSchema
>

export const PublishStateMachineVersionInputSchema = v.object({
  stateMachineArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the state machine.')),
  ]),
  revisionId: v.optional(
    v.intersect([
      RevisionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Only publish the state machine version if the current state machine's revision ID matches the specified ID.</p> <p>Use this option to avoid publishing a version if the state machine changed since you last updated it. If the specified revision ID doesn't match the state machine's current revision ID, the API returns <code>ConflictException</code>.</p> <note> <p>To specify an initial revision ID for a state machine with no revision ID assigned, specify the string <code>INITIAL</code> for the <code>revisionId</code> parameter. For example, you can specify a <code>revisionID</code> of <code>INITIAL</code> when you create a state machine using the <a>CreateStateMachine</a> API action.</p> </note>",
        ),
      ),
    ]),
  ),
  description: v.optional(
    v.intersect([
      VersionDescriptionSchema,
      v.pipe(v.any(), v.description('An optional description of the state machine version.')),
    ]),
  ),
})

export type PublishStateMachineVersionInput = v.InferOutput<
  typeof PublishStateMachineVersionInputSchema
>

export const SendTaskFailureOutputSchema = v.partial(v.object({}))

export type SendTaskFailureOutput = v.InferOutput<typeof SendTaskFailureOutputSchema>

export const SendTaskFailureInputSchema = v.object({
  taskToken: v.intersect([
    TaskTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'The token that represents this task. Task tokens are generated by Step Functions when tasks are assigned to a worker, or in the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/input-output-contextobject.html">context object</a> when a workflow enters a task state. See <a>GetActivityTaskOutput$taskToken</a>.',
      ),
    ),
  ]),
  error: v.optional(
    v.intersect([
      SensitiveErrorSchema,
      v.pipe(v.any(), v.description('The error code of the failure.')),
    ]),
  ),
  cause: v.optional(
    v.intersect([
      SensitiveCauseSchema,
      v.pipe(v.any(), v.description('A more detailed explanation of the cause of the failure.')),
    ]),
  ),
})

export type SendTaskFailureInput = v.InferOutput<typeof SendTaskFailureInputSchema>

export const TaskDoesNotExistSchema = v.any()

export type TaskDoesNotExist = v.InferOutput<typeof TaskDoesNotExistSchema>

export const TaskTimedOutSchema = v.any()

export type TaskTimedOut = v.InferOutput<typeof TaskTimedOutSchema>

export const SendTaskHeartbeatOutputSchema = v.partial(v.object({}))

export type SendTaskHeartbeatOutput = v.InferOutput<typeof SendTaskHeartbeatOutputSchema>

export const SendTaskHeartbeatInputSchema = v.object({
  taskToken: v.intersect([
    TaskTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'The token that represents this task. Task tokens are generated by Step Functions when tasks are assigned to a worker, or in the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/input-output-contextobject.html">context object</a> when a workflow enters a task state. See <a>GetActivityTaskOutput$taskToken</a>.',
      ),
    ),
  ]),
})

export type SendTaskHeartbeatInput = v.InferOutput<typeof SendTaskHeartbeatInputSchema>

export const SendTaskSuccessOutputSchema = v.partial(v.object({}))

export type SendTaskSuccessOutput = v.InferOutput<typeof SendTaskSuccessOutputSchema>

export const SendTaskSuccessInputSchema = v.object({
  taskToken: v.intersect([
    TaskTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'The token that represents this task. Task tokens are generated by Step Functions when tasks are assigned to a worker, or in the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/input-output-contextobject.html">context object</a> when a workflow enters a task state. See <a>GetActivityTaskOutput$taskToken</a>.',
      ),
    ),
  ]),
  output: v.intersect([
    SensitiveDataSchema,
    v.pipe(
      v.any(),
      v.description(
        'The JSON output of the task. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
      ),
    ),
  ]),
})

export type SendTaskSuccessInput = v.InferOutput<typeof SendTaskSuccessInputSchema>

export const InvalidOutputSchema = v.any()

export type InvalidOutput = v.InferOutput<typeof InvalidOutputSchema>

export const StartExecutionOutputSchema = v.object({
  executionArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) that identifies the execution.')),
  ]),
  startDate: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The date the execution is started.')),
  ]),
})

export type StartExecutionOutput = v.InferOutput<typeof StartExecutionOutputSchema>

export const StartExecutionInputSchema = v.object({
  stateMachineArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The Amazon Resource Name (ARN) of the state machine to execute.</p> <p>The <code>stateMachineArn</code> parameter accepts one of the following inputs:</p> <ul> <li> <p> <b>An unqualified state machine ARN</b> – Refers to a state machine ARN that isn't qualified with a version or alias ARN. The following is an example of an unqualified state machine ARN.</p> <p> <code>arn:&lt;partition&gt;:states:&lt;region&gt;:&lt;account-id&gt;:stateMachine:&lt;myStateMachine&gt;</code> </p> <p>Step Functions doesn't associate state machine executions that you start with an unqualified ARN with a version. This is true even if that version uses the same revision that the execution used.</p> </li> <li> <p> <b>A state machine version ARN</b> – Refers to a version ARN, which is a combination of state machine ARN and the version number separated by a colon (:). The following is an example of the ARN for version 10. </p> <p> <code>arn:&lt;partition&gt;:states:&lt;region&gt;:&lt;account-id&gt;:stateMachine:&lt;myStateMachine&gt;:10</code> </p> <p>Step Functions doesn't associate executions that you start with a version ARN with any aliases that point to that version.</p> </li> <li> <p> <b>A state machine alias ARN</b> – Refers to an alias ARN, which is a combination of state machine ARN and the alias name separated by a colon (:). The following is an example of the ARN for an alias named <code>PROD</code>.</p> <p> <code>arn:&lt;partition&gt;:states:&lt;region&gt;:&lt;account-id&gt;:stateMachine:&lt;myStateMachine:PROD&gt;</code> </p> <p>Step Functions associates executions that you start with an alias ARN with that alias and the state machine version used for that execution.</p> </li> </ul>",
      ),
    ),
  ]),
  name: v.optional(
    v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Optional name of the execution. This name must be unique for your Amazon Web Services account, Region, and state machine for 90 days. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/limits.html#service-limits-state-machine-executions"> Limits Related to State Machine Executions</a> in the <i>Step Functions Developer Guide</i>.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
        ),
      ),
    ]),
  ),
  input: v.optional(
    v.intersect([
      SensitiveDataSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The string that contains the JSON input data for the execution, for example:</p> <p> <code>"input": "{\\"first_name\\" : \\"test\\"}"</code> </p> <note> <p>If you don\'t include any JSON input data, you still must include the two braces, for example: <code>"input": "{}"</code> </p> </note> <p>Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.</p>',
        ),
      ),
    ]),
  ),
  traceHeader: v.optional(
    v.intersect([
      TraceHeaderSchema,
      v.pipe(
        v.any(),
        v.description(
          'Passes the X-Ray trace header. The trace header can also be passed in the request payload.',
        ),
      ),
    ]),
  ),
})

export type StartExecutionInput = v.InferOutput<typeof StartExecutionInputSchema>

export const ExecutionLimitExceededSchema = v.any()

export type ExecutionLimitExceeded = v.InferOutput<typeof ExecutionLimitExceededSchema>

export const ExecutionAlreadyExistsSchema = v.any()

export type ExecutionAlreadyExists = v.InferOutput<typeof ExecutionAlreadyExistsSchema>

export const InvalidExecutionInputSchema = v.any()

export type InvalidExecutionInput = v.InferOutput<typeof InvalidExecutionInputSchema>

export const SyncExecutionStatusSchema = v.picklist(['SUCCEEDED', 'FAILED', 'TIMED_OUT'])

export type SyncExecutionStatus = v.InferOutput<typeof SyncExecutionStatusSchema>

export const BilledMemoryUsedSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type BilledMemoryUsed = v.InferOutput<typeof BilledMemoryUsedSchema>

export const BilledDurationSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type BilledDuration = v.InferOutput<typeof BilledDurationSchema>

export const BillingDetailsSchema = v.pipe(
  v.partial(
    v.object({
      billedMemoryUsedInMB: v.intersect([
        BilledMemoryUsedSchema,
        v.pipe(v.any(), v.description('Billed memory consumption of your workflow, in MB.')),
      ]),
      billedDurationInMilliseconds: v.intersect([
        BilledDurationSchema,
        v.pipe(v.any(), v.description('Billed duration of your workflow, in milliseconds.')),
      ]),
    }),
  ),
  v.description('An object that describes workflow billing details.'),
)

export type BillingDetails = v.InferOutput<typeof BillingDetailsSchema>

export const StartSyncExecutionOutputSchema = v.object({
  executionArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) that identifies the execution.')),
  ]),
  stateMachineArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) that identifies the state machine.'),
      ),
    ]),
  ),
  name: v.optional(
    v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the execution.'))]),
  ),
  startDate: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The date the execution is started.')),
  ]),
  stopDate: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description('If the execution has already ended, the date the execution stopped.'),
    ),
  ]),
  status: v.intersect([
    SyncExecutionStatusSchema,
    v.pipe(v.any(), v.description('The current status of the execution.')),
  ]),
  error: v.optional(
    v.intersect([
      SensitiveErrorSchema,
      v.pipe(v.any(), v.description('The error code of the failure.')),
    ]),
  ),
  cause: v.optional(
    v.intersect([
      SensitiveCauseSchema,
      v.pipe(v.any(), v.description('A more detailed explanation of the cause of the failure.')),
    ]),
  ),
  input: v.optional(
    v.intersect([
      SensitiveDataSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string that contains the JSON input data of the execution. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
        ),
      ),
    ]),
  ),
  inputDetails: v.optional(CloudWatchEventsExecutionDataDetailsSchema),
  output: v.optional(
    v.intersect([
      SensitiveDataSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The JSON output data of the execution. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.</p> <note> <p>This field is set only if the execution succeeds. If the execution fails, this field is null.</p> </note>',
        ),
      ),
    ]),
  ),
  outputDetails: v.optional(CloudWatchEventsExecutionDataDetailsSchema),
  traceHeader: v.optional(
    v.intersect([
      TraceHeaderSchema,
      v.pipe(v.any(), v.description('The X-Ray trace header that was passed to the execution.')),
    ]),
  ),
  billingDetails: v.optional(
    v.intersect([
      BillingDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that describes workflow billing details, including billed duration and memory use.',
        ),
      ),
    ]),
  ),
})

export type StartSyncExecutionOutput = v.InferOutput<typeof StartSyncExecutionOutputSchema>

export const StartSyncExecutionInputSchema = v.object({
  stateMachineArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the state machine to execute.'),
    ),
  ]),
  name: v.optional(
    v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the execution.'))]),
  ),
  input: v.optional(
    v.intersect([
      SensitiveDataSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The string that contains the JSON input data for the execution, for example:</p> <p> <code>"input": "{\\"first_name\\" : \\"test\\"}"</code> </p> <note> <p>If you don\'t include any JSON input data, you still must include the two braces, for example: <code>"input": "{}"</code> </p> </note> <p>Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.</p>',
        ),
      ),
    ]),
  ),
  traceHeader: v.optional(
    v.intersect([
      TraceHeaderSchema,
      v.pipe(
        v.any(),
        v.description(
          'Passes the X-Ray trace header. The trace header can also be passed in the request payload.',
        ),
      ),
    ]),
  ),
})

export type StartSyncExecutionInput = v.InferOutput<typeof StartSyncExecutionInputSchema>

export const StopExecutionOutputSchema = v.object({
  stopDate: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The date the execution is stopped.')),
  ]),
})

export type StopExecutionOutput = v.InferOutput<typeof StopExecutionOutputSchema>

export const StopExecutionInputSchema = v.object({
  executionArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the execution to stop.')),
  ]),
  error: v.optional(
    v.intersect([
      SensitiveErrorSchema,
      v.pipe(v.any(), v.description('The error code of the failure.')),
    ]),
  ),
  cause: v.optional(
    v.intersect([
      SensitiveCauseSchema,
      v.pipe(v.any(), v.description('A more detailed explanation of the cause of the failure.')),
    ]),
  ),
})

export type StopExecutionInput = v.InferOutput<typeof StopExecutionInputSchema>

export const TagResourceOutputSchema = v.partial(v.object({}))

export type TagResourceOutput = v.InferOutput<typeof TagResourceOutputSchema>

export const TagResourceInputSchema = v.object({
  resourceArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) for the Step Functions state machine or activity.',
      ),
    ),
  ]),
  tags: v.intersect([
    TagListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The list of tags to add to a resource.</p> <p>Tags may only contain Unicode letters, digits, white space, or these symbols: <code>_ . : / = + - @</code>.</p>',
      ),
    ),
  ]),
})

export type TagResourceInput = v.InferOutput<typeof TagResourceInputSchema>

export const UntagResourceOutputSchema = v.partial(v.object({}))

export type UntagResourceOutput = v.InferOutput<typeof UntagResourceOutputSchema>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceInputSchema = v.object({
  resourceArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) for the Step Functions state machine or activity.',
      ),
    ),
  ]),
  tagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(v.any(), v.description('The list of tags to remove from the resource.')),
  ]),
})

export type UntagResourceInput = v.InferOutput<typeof UntagResourceInputSchema>

export const UpdateMapRunOutputSchema = v.partial(v.object({}))

export type UpdateMapRunOutput = v.InferOutput<typeof UpdateMapRunOutputSchema>

export const UpdateMapRunInputSchema = v.object({
  mapRunArn: v.intersect([
    LongArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of a Map Run.')),
  ]),
  maxConcurrency: v.optional(
    v.intersect([
      MaxConcurrencySchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of child workflow executions that can be specified to run in parallel for the Map Run at the same time.',
        ),
      ),
    ]),
  ),
  toleratedFailurePercentage: v.optional(
    v.intersect([
      ToleratedFailurePercentageSchema,
      v.pipe(
        v.any(),
        v.description('The maximum percentage of failed items before the Map Run fails.'),
      ),
    ]),
  ),
  toleratedFailureCount: v.optional(
    v.intersect([
      ToleratedFailureCountSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of failed items before the Map Run fails.'),
      ),
    ]),
  ),
})

export type UpdateMapRunInput = v.InferOutput<typeof UpdateMapRunInputSchema>

export const UpdateStateMachineOutputSchema = v.object({
  updateDate: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The date and time the state machine was updated.')),
  ]),
  revisionId: v.optional(
    v.intersect([
      RevisionIdSchema,
      v.pipe(v.any(), v.description('The revision identifier for the updated state machine.')),
    ]),
  ),
  stateMachineVersionArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The Amazon Resource Name (ARN) of the published state machine version.</p> <p>If the <code>publish</code> parameter isn't set to <code>true</code>, this field returns null.</p>",
        ),
      ),
    ]),
  ),
})

export type UpdateStateMachineOutput = v.InferOutput<typeof UpdateStateMachineOutputSchema>

export const UpdateStateMachineInputSchema = v.object({
  stateMachineArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the state machine.')),
  ]),
  definition: v.optional(
    v.intersect([
      DefinitionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon States Language definition of the state machine. See <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-amazon-states-language.html">Amazon States Language</a>.',
        ),
      ),
    ]),
  ),
  roleArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the IAM role of the state machine.'),
      ),
    ]),
  ),
  loggingConfiguration: v.optional(
    v.intersect([
      LoggingConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use the <code>LoggingConfiguration</code> data type to set CloudWatch Logs options.',
        ),
      ),
    ]),
  ),
  tracingConfiguration: v.optional(
    v.intersect([
      TracingConfigurationSchema,
      v.pipe(v.any(), v.description('Selects whether X-Ray tracing is enabled.')),
    ]),
  ),
  publish: v.optional(
    v.intersect([
      PublishSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether the state machine version is published. The default is <code>false</code>. To publish a version after updating the state machine, set <code>publish</code> to <code>true</code>.',
        ),
      ),
    ]),
  ),
  versionDescription: v.optional(
    v.intersect([
      VersionDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>An optional description of the state machine version to publish.</p> <p>You can only specify the <code>versionDescription</code> parameter if you've set <code>publish</code> to <code>true</code>.</p>",
        ),
      ),
    ]),
  ),
})

export type UpdateStateMachineInput = v.InferOutput<typeof UpdateStateMachineInputSchema>

export const MissingRequiredParameterSchema = v.any()

export type MissingRequiredParameter = v.InferOutput<typeof MissingRequiredParameterSchema>

export const UpdateStateMachineAliasOutputSchema = v.object({
  updateDate: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The date and time the state machine alias was updated.')),
  ]),
})

export type UpdateStateMachineAliasOutput = v.InferOutput<
  typeof UpdateStateMachineAliasOutputSchema
>

export const UpdateStateMachineAliasInputSchema = v.object({
  stateMachineAliasArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the state machine alias.')),
  ]),
  description: v.optional(
    v.intersect([
      AliasDescriptionSchema,
      v.pipe(v.any(), v.description('A description of the state machine alias.')),
    ]),
  ),
  routingConfiguration: v.optional(
    v.intersect([
      RoutingConfigurationListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The routing configuration of the state machine alias.</p> <p>An array of <code>RoutingConfig</code> objects that specifies up to two state machine versions that the alias starts executions for.</p>',
        ),
      ),
    ]),
  ),
})

export type UpdateStateMachineAliasInput = v.InferOutput<typeof UpdateStateMachineAliasInputSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSStepFunctionsCreateActivityHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.CreateActivity'),
  }),
  json: CreateActivityInputSchema,
  response: CreateActivityOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsCreateStateMachineHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.CreateStateMachine'),
  }),
  json: CreateStateMachineInputSchema,
  response: CreateStateMachineOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsCreateStateMachineAliasHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.CreateStateMachineAlias'),
  }),
  json: CreateStateMachineAliasInputSchema,
  response: CreateStateMachineAliasOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsDeleteActivityHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.DeleteActivity'),
  }),
  json: DeleteActivityInputSchema,
  response: DeleteActivityOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsDeleteStateMachineHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.DeleteStateMachine'),
  }),
  json: DeleteStateMachineInputSchema,
  response: DeleteStateMachineOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsDeleteStateMachineAliasHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.DeleteStateMachineAlias'),
  }),
  json: DeleteStateMachineAliasInputSchema,
  response: DeleteStateMachineAliasOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsDeleteStateMachineVersionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.DeleteStateMachineVersion'),
  }),
  json: DeleteStateMachineVersionInputSchema,
  response: DeleteStateMachineVersionOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsDescribeActivityHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.DescribeActivity'),
  }),
  json: DescribeActivityInputSchema,
  response: DescribeActivityOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsDescribeExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.DescribeExecution'),
  }),
  json: DescribeExecutionInputSchema,
  response: DescribeExecutionOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsDescribeMapRunHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.DescribeMapRun'),
  }),
  json: DescribeMapRunInputSchema,
  response: DescribeMapRunOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsDescribeStateMachineHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.DescribeStateMachine'),
  }),
  json: DescribeStateMachineInputSchema,
  response: DescribeStateMachineOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsDescribeStateMachineAliasHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.DescribeStateMachineAlias'),
  }),
  json: DescribeStateMachineAliasInputSchema,
  response: DescribeStateMachineAliasOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsDescribeStateMachineForExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.DescribeStateMachineForExecution'),
  }),
  json: DescribeStateMachineForExecutionInputSchema,
  response: DescribeStateMachineForExecutionOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsGetActivityTaskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.GetActivityTask'),
  }),
  json: GetActivityTaskInputSchema,
  response: GetActivityTaskOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsGetExecutionHistoryHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.GetExecutionHistory'),
  }),
  json: GetExecutionHistoryInputSchema,
  response: GetExecutionHistoryOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsListActivitiesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.ListActivities'),
  }),
  json: ListActivitiesInputSchema,
  response: ListActivitiesOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsListExecutionsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.ListExecutions'),
  }),
  json: ListExecutionsInputSchema,
  response: ListExecutionsOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsListMapRunsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.ListMapRuns'),
  }),
  json: ListMapRunsInputSchema,
  response: ListMapRunsOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsListStateMachineAliasesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.ListStateMachineAliases'),
  }),
  json: ListStateMachineAliasesInputSchema,
  response: ListStateMachineAliasesOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsListStateMachineVersionsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.ListStateMachineVersions'),
  }),
  json: ListStateMachineVersionsInputSchema,
  response: ListStateMachineVersionsOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsListStateMachinesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.ListStateMachines'),
  }),
  json: ListStateMachinesInputSchema,
  response: ListStateMachinesOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsListTagsForResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.ListTagsForResource'),
  }),
  json: ListTagsForResourceInputSchema,
  response: ListTagsForResourceOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsPublishStateMachineVersionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.PublishStateMachineVersion'),
  }),
  json: PublishStateMachineVersionInputSchema,
  response: PublishStateMachineVersionOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsSendTaskFailureHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.SendTaskFailure'),
  }),
  json: SendTaskFailureInputSchema,
  response: SendTaskFailureOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsSendTaskHeartbeatHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.SendTaskHeartbeat'),
  }),
  json: SendTaskHeartbeatInputSchema,
  response: SendTaskHeartbeatOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsSendTaskSuccessHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.SendTaskSuccess'),
  }),
  json: SendTaskSuccessInputSchema,
  response: SendTaskSuccessOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsStartExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.StartExecution'),
  }),
  json: StartExecutionInputSchema,
  response: StartExecutionOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsStartSyncExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.StartSyncExecution'),
  }),
  json: StartSyncExecutionInputSchema,
  response: StartSyncExecutionOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsStopExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.StopExecution'),
  }),
  json: StopExecutionInputSchema,
  response: StopExecutionOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsTagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.TagResource'),
  }),
  json: TagResourceInputSchema,
  response: TagResourceOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsUntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.UntagResource'),
  }),
  json: UntagResourceInputSchema,
  response: UntagResourceOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsUpdateMapRunHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.UpdateMapRun'),
  }),
  json: UpdateMapRunInputSchema,
  response: UpdateMapRunOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsUpdateStateMachineHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.UpdateStateMachine'),
  }),
  json: UpdateStateMachineInputSchema,
  response: UpdateStateMachineOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsUpdateStateMachineAliasHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSStepFunctions.UpdateStateMachineAlias'),
  }),
  json: UpdateStateMachineAliasInputSchema,
  response: UpdateStateMachineAliasOutputSchema,
})
