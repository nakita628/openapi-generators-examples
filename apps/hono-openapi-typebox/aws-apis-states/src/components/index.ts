import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ArnSchema = Type.String({ ref: 'Arn', minLength: 1, maxLength: 256 })

export type Arn = Static<typeof ArnSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const CreateActivityOutputSchema = Type.Object(
  {
    activityArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) that identifies the created activity.',
      }),
    ]),
    creationDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the activity is created.' }),
    ]),
  },
  { ref: 'CreateActivityOutput' },
)

export type CreateActivityOutput = Static<typeof CreateActivityOutputSchema>

export const NameSchema = Type.String({ ref: 'Name', minLength: 1, maxLength: 80 })

export type Name = Static<typeof NameSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    key: Type.Optional(
      Type.Intersect([TagKeySchema, Type.Any({ description: 'The key of a tag.' })]),
    ),
    value: Type.Optional(
      Type.Intersect([TagValueSchema, Type.Any({ description: 'The value of a tag.' })]),
    ),
  },
  {
    ref: 'Tag',
    description:
      '<p>Tags are key-value pairs that can be associated with Step Functions state machines and activities.</p> <p>An array of key-value pairs. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the <i>Amazon Web Services Billing and Cost Management User Guide</i>, and <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_iam-tags.html">Controlling Access Using IAM Tags</a>.</p> <p>Tags may only contain Unicode letters, digits, white space, or these symbols: <code>_ . : / = + - @</code>.</p>',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const CreateActivityInputSchema = Type.Object(
  {
    name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          '<p>The name of the activity to create. This name must be unique for your Amazon Web Services account and region for 90 days. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/limits.html#service-limits-state-machine-executions"> Limits Related to State Machine Executions</a> in the <i>Step Functions Developer Guide</i>.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>The list of tags to add to a resource.</p> <p>An array of key-value pairs. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the <i>Amazon Web Services Billing and Cost Management User Guide</i>, and <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_iam-tags.html">Controlling Access Using IAM Tags</a>.</p> <p>Tags may only contain Unicode letters, digits, white space, or these symbols: <code>_ . : / = + - @</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateActivityInput' },
)

export type CreateActivityInput = Static<typeof CreateActivityInputSchema>

export const ActivityLimitExceededSchema = Type.Any({ ref: 'ActivityLimitExceeded' })

export type ActivityLimitExceeded = Static<typeof ActivityLimitExceededSchema>

export const InvalidNameSchema = Type.Any({ ref: 'InvalidName' })

export type InvalidName = Static<typeof InvalidNameSchema>

export const TooManyTagsSchema = Type.Any({ ref: 'TooManyTags' })

export type TooManyTags = Static<typeof TooManyTagsSchema>

export const CreateStateMachineOutputSchema = Type.Object(
  {
    stateMachineArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) that identifies the created state machine.',
      }),
    ]),
    creationDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the state machine is created.' }),
    ]),
    stateMachineVersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) that identifies the created state machine version. If you do not set the <code>publish</code> parameter to <code>true</code>, this field returns null value.',
        }),
      ]),
    ),
  },
  { ref: 'CreateStateMachineOutput' },
)

export type CreateStateMachineOutput = Static<typeof CreateStateMachineOutputSchema>

export const DefinitionSchema = Type.String({ ref: 'Definition', minLength: 1, maxLength: 1048576 })

export type Definition = Static<typeof DefinitionSchema>

export const StateMachineTypeSchema = Type.Union(
  [Type.Literal('STANDARD'), Type.Literal('EXPRESS')],
  { ref: 'StateMachineType' },
)

export type StateMachineType = Static<typeof StateMachineTypeSchema>

export const LogLevelSchema = Type.Union(
  [Type.Literal('ALL'), Type.Literal('ERROR'), Type.Literal('FATAL'), Type.Literal('OFF')],
  { ref: 'LogLevel' },
)

export type LogLevel = Static<typeof LogLevelSchema>

export const IncludeExecutionDataSchema = Type.Boolean({ ref: 'IncludeExecutionData' })

export type IncludeExecutionData = Static<typeof IncludeExecutionDataSchema>

export const CloudWatchLogsLogGroupSchema = Type.Object(
  {
    logGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN of the the CloudWatch log group to which you want your logs emitted to. The ARN must end with <code>:*</code> ',
        }),
      ]),
    ),
  },
  { ref: 'CloudWatchLogsLogGroup', description: '<p/>' },
)

export type CloudWatchLogsLogGroup = Static<typeof CloudWatchLogsLogGroupSchema>

export const LogDestinationSchema = Type.Object(
  {
    cloudWatchLogsLogGroup: Type.Optional(
      Type.Intersect([
        CloudWatchLogsLogGroupSchema,
        Type.Any({
          description:
            'An object describing a CloudWatch log group. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-logs-loggroup.html">AWS::Logs::LogGroup</a> in the CloudFormation User Guide.',
        }),
      ]),
    ),
  },
  { ref: 'LogDestination', description: '<p/>' },
)

export type LogDestination = Static<typeof LogDestinationSchema>

export const LogDestinationListSchema = Type.Array(LogDestinationSchema, {
  ref: 'LogDestinationList',
})

export type LogDestinationList = Static<typeof LogDestinationListSchema>

export const LoggingConfigurationSchema = Type.Object(
  {
    level: Type.Optional(
      Type.Intersect([
        LogLevelSchema,
        Type.Any({ description: 'Defines which category of execution history events are logged.' }),
      ]),
    ),
    includeExecutionData: Type.Optional(
      Type.Intersect([
        IncludeExecutionDataSchema,
        Type.Any({
          description:
            'Determines whether execution data is included in your log. When set to <code>false</code>, data is excluded.',
        }),
      ]),
    ),
    destinations: Type.Optional(
      Type.Intersect([
        LogDestinationListSchema,
        Type.Any({
          description:
            'An array of objects that describes where your execution history events will be logged. Limited to size 1. Required, if your log level is not set to <code>OFF</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'LoggingConfiguration',
    description:
      'The <code>LoggingConfiguration</code> data type is used to set CloudWatch Logs options.',
  },
)

export type LoggingConfiguration = Static<typeof LoggingConfigurationSchema>

export const EnabledSchema = Type.Boolean({ ref: 'Enabled' })

export type Enabled = Static<typeof EnabledSchema>

export const TracingConfigurationSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({ description: 'When set to <code>true</code>, X-Ray tracing is enabled.' }),
      ]),
    ),
  },
  {
    ref: 'TracingConfiguration',
    description:
      "Selects whether or not the state machine's X-Ray tracing is enabled. Default is <code>false</code> ",
  },
)

export type TracingConfiguration = Static<typeof TracingConfigurationSchema>

export const PublishSchema = Type.Boolean({ ref: 'Publish' })

export type Publish = Static<typeof PublishSchema>

export const VersionDescriptionSchema = Type.String({ ref: 'VersionDescription', maxLength: 256 })

export type VersionDescription = Static<typeof VersionDescriptionSchema>

export const CreateStateMachineInputSchema = Type.Object(
  {
    name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          '<p>The name of the state machine. </p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
      }),
    ]),
    definition: Type.Intersect([
      DefinitionSchema,
      Type.Any({
        description:
          'The Amazon States Language definition of the state machine. See <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-amazon-states-language.html">Amazon States Language</a>.',
      }),
    ]),
    roleArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role to use for this state machine.',
      }),
    ]),
    type: Type.Optional(
      Type.Intersect([
        StateMachineTypeSchema,
        Type.Any({
          description:
            'Determines whether a Standard or Express state machine is created. The default is <code>STANDARD</code>. You cannot update the <code>type</code> of a state machine once it has been created.',
        }),
      ]),
    ),
    loggingConfiguration: Type.Optional(
      Type.Intersect([
        LoggingConfigurationSchema,
        Type.Any({
          description:
            '<p>Defines what execution history events are logged and where they are logged.</p> <note> <p>By default, the <code>level</code> is set to <code>OFF</code>. For more information see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/cloudwatch-log-level.html">Log Levels</a> in the Step Functions User Guide.</p> </note>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>Tags to be added when creating a state machine.</p> <p>An array of key-value pairs. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the <i>Amazon Web Services Billing and Cost Management User Guide</i>, and <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_iam-tags.html">Controlling Access Using IAM Tags</a>.</p> <p>Tags may only contain Unicode letters, digits, white space, or these symbols: <code>_ . : / = + - @</code>.</p>',
        }),
      ]),
    ),
    tracingConfiguration: Type.Optional(
      Type.Intersect([
        TracingConfigurationSchema,
        Type.Any({ description: 'Selects whether X-Ray tracing is enabled.' }),
      ]),
    ),
    publish: Type.Optional(
      Type.Intersect([
        PublishSchema,
        Type.Any({
          description:
            'Set to <code>true</code> to publish the first version of the state machine during creation. The default is <code>false</code>.',
        }),
      ]),
    ),
    versionDescription: Type.Optional(
      Type.Intersect([
        VersionDescriptionSchema,
        Type.Any({
          description:
            'Sets description about the state machine version. You can only set the description if the <code>publish</code> parameter is set to <code>true</code>. Otherwise, if you set <code>versionDescription</code>, but <code>publish</code> to <code>false</code>, this API action throws <code>ValidationException</code>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateStateMachineInput' },
)

export type CreateStateMachineInput = Static<typeof CreateStateMachineInputSchema>

export const InvalidArnSchema = Type.Any({ ref: 'InvalidArn' })

export type InvalidArn = Static<typeof InvalidArnSchema>

export const InvalidDefinitionSchema = Type.Any({ ref: 'InvalidDefinition' })

export type InvalidDefinition = Static<typeof InvalidDefinitionSchema>

export const InvalidLoggingConfigurationSchema = Type.Any({ ref: 'InvalidLoggingConfiguration' })

export type InvalidLoggingConfiguration = Static<typeof InvalidLoggingConfigurationSchema>

export const InvalidTracingConfigurationSchema = Type.Any({ ref: 'InvalidTracingConfiguration' })

export type InvalidTracingConfiguration = Static<typeof InvalidTracingConfigurationSchema>

export const StateMachineAlreadyExistsSchema = Type.Any({ ref: 'StateMachineAlreadyExists' })

export type StateMachineAlreadyExists = Static<typeof StateMachineAlreadyExistsSchema>

export const StateMachineDeletingSchema = Type.Any({ ref: 'StateMachineDeleting' })

export type StateMachineDeleting = Static<typeof StateMachineDeletingSchema>

export const StateMachineLimitExceededSchema = Type.Any({ ref: 'StateMachineLimitExceeded' })

export type StateMachineLimitExceeded = Static<typeof StateMachineLimitExceededSchema>

export const StateMachineTypeNotSupportedSchema = Type.Any({ ref: 'StateMachineTypeNotSupported' })

export type StateMachineTypeNotSupported = Static<typeof StateMachineTypeNotSupportedSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const CreateStateMachineAliasOutputSchema = Type.Object(
  {
    stateMachineAliasArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) that identifies the created state machine alias.',
      }),
    ]),
    creationDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the state machine alias was created.' }),
    ]),
  },
  { ref: 'CreateStateMachineAliasOutput' },
)

export type CreateStateMachineAliasOutput = Static<typeof CreateStateMachineAliasOutputSchema>

export const AliasDescriptionSchema = Type.String({ ref: 'AliasDescription', maxLength: 256 })

export type AliasDescription = Static<typeof AliasDescriptionSchema>

export const CharacterRestrictedNameSchema = Type.String({
  ref: 'CharacterRestrictedName',
  pattern: '^(?=.*[a-zA-Z_\\-\\.])[a-zA-Z0-9_\\-\\.]+$',
  minLength: 1,
  maxLength: 80,
})

export type CharacterRestrictedName = Static<typeof CharacterRestrictedNameSchema>

export const VersionWeightSchema = Type.Integer({ ref: 'VersionWeight', minimum: 0, maximum: 100 })

export type VersionWeight = Static<typeof VersionWeightSchema>

export const RoutingConfigurationListItemSchema = Type.Object(
  {
    stateMachineVersionArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) that identifies one or two state machine versions defined in the routing configuration.</p> <p>If you specify the ARN of a second version, it must belong to the same state machine as the first version.</p>',
      }),
    ]),
    weight: Type.Intersect([
      VersionWeightSchema,
      Type.Any({
        description:
          'The percentage of traffic you want to route to the second state machine version. The sum of the weights in the routing configuration must be equal to 100.',
      }),
    ]),
  },
  {
    ref: 'RoutingConfigurationListItem',
    description:
      'Contains details about the routing configuration of a state machine alias. In a routing configuration, you define an array of objects that specify up to two state machine versions. You also specify the percentage of traffic to be routed to each version.',
  },
)

export type RoutingConfigurationListItem = Static<typeof RoutingConfigurationListItemSchema>

export const RoutingConfigurationListSchema = Type.Array(RoutingConfigurationListItemSchema, {
  ref: 'RoutingConfigurationList',
  minItems: 1,
  maxItems: 2,
})

export type RoutingConfigurationList = Static<typeof RoutingConfigurationListSchema>

export const CreateStateMachineAliasInputSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        AliasDescriptionSchema,
        Type.Any({ description: 'A description for the state machine alias.' }),
      ]),
    ),
    name: Type.Intersect([
      CharacterRestrictedNameSchema,
      Type.Any({
        description:
          "<p>The name of the state machine alias.</p> <p>To avoid conflict with version ARNs, don't use an integer in the name of the alias.</p>",
      }),
    ]),
    routingConfiguration: Type.Intersect([
      RoutingConfigurationListSchema,
      Type.Any({
        description:
          'The routing configuration of a state machine alias. The routing configuration shifts execution traffic between two state machine versions. <code>routingConfiguration</code> contains an array of <code>RoutingConfig</code> objects that specify up to two state machine versions. Step Functions then randomly choses which version to run an execution with based on the weight assigned to each <code>RoutingConfig</code>.',
      }),
    ]),
  },
  { ref: 'CreateStateMachineAliasInput' },
)

export type CreateStateMachineAliasInput = Static<typeof CreateStateMachineAliasInputSchema>

export const ResourceNotFoundSchema = Type.Any({ ref: 'ResourceNotFound' })

export type ResourceNotFound = Static<typeof ResourceNotFoundSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const DeleteActivityOutputSchema = Type.Object({}, { ref: 'DeleteActivityOutput' })

export type DeleteActivityOutput = Static<typeof DeleteActivityOutputSchema>

export const DeleteActivityInputSchema = Type.Object(
  {
    activityArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the activity to delete.' }),
    ]),
  },
  { ref: 'DeleteActivityInput' },
)

export type DeleteActivityInput = Static<typeof DeleteActivityInputSchema>

export const DeleteStateMachineOutputSchema = Type.Object({}, { ref: 'DeleteStateMachineOutput' })

export type DeleteStateMachineOutput = Static<typeof DeleteStateMachineOutputSchema>

export const DeleteStateMachineInputSchema = Type.Object(
  {
    stateMachineArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the state machine to delete.' }),
    ]),
  },
  { ref: 'DeleteStateMachineInput' },
)

export type DeleteStateMachineInput = Static<typeof DeleteStateMachineInputSchema>

export const DeleteStateMachineAliasOutputSchema = Type.Object(
  {},
  { ref: 'DeleteStateMachineAliasOutput' },
)

export type DeleteStateMachineAliasOutput = Static<typeof DeleteStateMachineAliasOutputSchema>

export const DeleteStateMachineAliasInputSchema = Type.Object(
  {
    stateMachineAliasArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the state machine alias to delete.',
      }),
    ]),
  },
  { ref: 'DeleteStateMachineAliasInput' },
)

export type DeleteStateMachineAliasInput = Static<typeof DeleteStateMachineAliasInputSchema>

export const DeleteStateMachineVersionOutputSchema = Type.Object(
  {},
  { ref: 'DeleteStateMachineVersionOutput' },
)

export type DeleteStateMachineVersionOutput = Static<typeof DeleteStateMachineVersionOutputSchema>

export const LongArnSchema = Type.String({ ref: 'LongArn', minLength: 1, maxLength: 2000 })

export type LongArn = Static<typeof LongArnSchema>

export const DeleteStateMachineVersionInputSchema = Type.Object(
  {
    stateMachineVersionArn: Type.Intersect([
      LongArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the state machine version to delete.',
      }),
    ]),
  },
  { ref: 'DeleteStateMachineVersionInput' },
)

export type DeleteStateMachineVersionInput = Static<typeof DeleteStateMachineVersionInputSchema>

export const DescribeActivityOutputSchema = Type.Object(
  {
    activityArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) that identifies the activity.' }),
    ]),
    name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          '<p>The name of the activity.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
      }),
    ]),
    creationDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the activity is created.' }),
    ]),
  },
  { ref: 'DescribeActivityOutput' },
)

export type DescribeActivityOutput = Static<typeof DescribeActivityOutputSchema>

export const DescribeActivityInputSchema = Type.Object(
  {
    activityArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the activity to describe.' }),
    ]),
  },
  { ref: 'DescribeActivityInput' },
)

export type DescribeActivityInput = Static<typeof DescribeActivityInputSchema>

export const ActivityDoesNotExistSchema = Type.Any({ ref: 'ActivityDoesNotExist' })

export type ActivityDoesNotExist = Static<typeof ActivityDoesNotExistSchema>

export const ExecutionStatusSchema = Type.Union(
  [
    Type.Literal('RUNNING'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
    Type.Literal('TIMED_OUT'),
    Type.Literal('ABORTED'),
  ],
  { ref: 'ExecutionStatus' },
)

export type ExecutionStatus = Static<typeof ExecutionStatusSchema>

export const SensitiveDataSchema = Type.String({ ref: 'SensitiveData', maxLength: 262144 })

export type SensitiveData = Static<typeof SensitiveDataSchema>

export const IncludedDetailsSchema = Type.Boolean({ ref: 'includedDetails' })

export type IncludedDetails = Static<typeof IncludedDetailsSchema>

export const CloudWatchEventsExecutionDataDetailsSchema = Type.Object(
  {
    included: Type.Optional(
      Type.Intersect([
        IncludedDetailsSchema,
        Type.Any({
          description:
            'Indicates whether input or output was included in the response. Always <code>true</code> for API calls. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CloudWatchEventsExecutionDataDetails',
    description: 'Provides details about execution input or output.',
  },
)

export type CloudWatchEventsExecutionDataDetails = Static<
  typeof CloudWatchEventsExecutionDataDetailsSchema
>

export const TraceHeaderSchema = Type.String({
  ref: 'TraceHeader',
  pattern: '\\p{ASCII}*',
  minLength: 0,
  maxLength: 256,
})

export type TraceHeader = Static<typeof TraceHeaderSchema>

export const SensitiveErrorSchema = Type.String({
  ref: 'SensitiveError',
  minLength: 0,
  maxLength: 256,
})

export type SensitiveError = Static<typeof SensitiveErrorSchema>

export const SensitiveCauseSchema = Type.String({
  ref: 'SensitiveCause',
  minLength: 0,
  maxLength: 32768,
})

export type SensitiveCause = Static<typeof SensitiveCauseSchema>

export const DescribeExecutionOutputSchema = Type.Object(
  {
    executionArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) that identifies the execution.' }),
    ]),
    stateMachineArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the executed stated machine.' }),
    ]),
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            '<p>The name of the execution.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
        }),
      ]),
    ),
    status: Type.Intersect([
      ExecutionStatusSchema,
      Type.Any({ description: 'The current status of the execution.' }),
    ]),
    startDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the execution is started.' }),
    ]),
    stopDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'If the execution ended, the date the execution stopped.' }),
      ]),
    ),
    input: Type.Optional(
      Type.Intersect([
        SensitiveDataSchema,
        Type.Any({
          description:
            'The string that contains the JSON input data of the execution. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
        }),
      ]),
    ),
    inputDetails: Type.Optional(CloudWatchEventsExecutionDataDetailsSchema),
    output: Type.Optional(
      Type.Intersect([
        SensitiveDataSchema,
        Type.Any({
          description:
            '<p>The JSON output data of the execution. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.</p> <note> <p>This field is set only if the execution succeeds. If the execution fails, this field is null.</p> </note>',
        }),
      ]),
    ),
    outputDetails: Type.Optional(CloudWatchEventsExecutionDataDetailsSchema),
    traceHeader: Type.Optional(
      Type.Intersect([
        TraceHeaderSchema,
        Type.Any({ description: 'The X-Ray trace header that was passed to the execution.' }),
      ]),
    ),
    mapRunArn: Type.Optional(
      Type.Intersect([
        LongArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) that identifies a Map Run, which dispatched this execution.',
        }),
      ]),
    ),
    error: Type.Optional(
      Type.Intersect([
        SensitiveErrorSchema,
        Type.Any({ description: 'The error string if the state machine execution failed.' }),
      ]),
    ),
    cause: Type.Optional(
      Type.Intersect([
        SensitiveCauseSchema,
        Type.Any({ description: 'The cause string if the state machine execution failed.' }),
      ]),
    ),
    stateMachineVersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the state machine version associated with the execution. The version ARN is a combination of state machine ARN and the version number separated by a colon (:). For example, <code>stateMachineARN:1</code>.</p> <p>If you start an execution from a <code>StartExecution</code> request without specifying a state machine version or alias ARN, Step Functions returns a null value.</p>',
        }),
      ]),
    ),
    stateMachineAliasArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the state machine alias associated with the execution. The alias ARN is a combination of state machine ARN and the alias name separated by a colon (:). For example, <code>stateMachineARN:PROD</code>.</p> <p>If you start an execution from a <code>StartExecution</code> request with a state machine version ARN, this field will be null.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeExecutionOutput' },
)

export type DescribeExecutionOutput = Static<typeof DescribeExecutionOutputSchema>

export const DescribeExecutionInputSchema = Type.Object(
  {
    executionArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the execution to describe.' }),
    ]),
  },
  { ref: 'DescribeExecutionInput' },
)

export type DescribeExecutionInput = Static<typeof DescribeExecutionInputSchema>

export const ExecutionDoesNotExistSchema = Type.Any({ ref: 'ExecutionDoesNotExist' })

export type ExecutionDoesNotExist = Static<typeof ExecutionDoesNotExistSchema>

export const MapRunStatusSchema = Type.Union(
  [
    Type.Literal('RUNNING'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
    Type.Literal('ABORTED'),
  ],
  { ref: 'MapRunStatus' },
)

export type MapRunStatus = Static<typeof MapRunStatusSchema>

export const MaxConcurrencySchema = Type.Integer({ ref: 'MaxConcurrency', minimum: 0 })

export type MaxConcurrency = Static<typeof MaxConcurrencySchema>

export const ToleratedFailurePercentageSchema = Type.Number({
  ref: 'ToleratedFailurePercentage',
  minimum: 0,
  maximum: 100,
})

export type ToleratedFailurePercentage = Static<typeof ToleratedFailurePercentageSchema>

export const ToleratedFailureCountSchema = Type.Integer({
  ref: 'ToleratedFailureCount',
  minimum: 0,
})

export type ToleratedFailureCount = Static<typeof ToleratedFailureCountSchema>

export const UnsignedLongSchema = Type.Integer({ ref: 'UnsignedLong', minimum: 0 })

export type UnsignedLong = Static<typeof UnsignedLongSchema>

export const MapRunItemCountsSchema = Type.Object(
  {
    pending: Type.Intersect([
      UnsignedLongSchema,
      Type.Any({
        description:
          "The total number of items to process in child workflow executions that haven't started running yet.",
      }),
    ]),
    running: Type.Intersect([
      UnsignedLongSchema,
      Type.Any({
        description:
          'The total number of items being processed in child workflow executions that are currently in-progress.',
      }),
    ]),
    succeeded: Type.Intersect([
      UnsignedLongSchema,
      Type.Any({
        description:
          'The total number of items processed in child workflow executions that have completed successfully.',
      }),
    ]),
    failed: Type.Intersect([
      UnsignedLongSchema,
      Type.Any({
        description:
          'The total number of items processed in child workflow executions that have failed.',
      }),
    ]),
    timedOut: Type.Intersect([
      UnsignedLongSchema,
      Type.Any({
        description:
          'The total number of items processed in child workflow executions that have timed out.',
      }),
    ]),
    aborted: Type.Intersect([
      UnsignedLongSchema,
      Type.Any({
        description:
          'The total number of items processed in child workflow executions that were either stopped by the user or by Step Functions, because the Map Run failed.',
      }),
    ]),
    total: Type.Intersect([
      UnsignedLongSchema,
      Type.Any({
        description:
          'The total number of items processed in all the child workflow executions started by a Map Run.',
      }),
    ]),
    resultsWritten: Type.Intersect([
      UnsignedLongSchema,
      Type.Any({
        description:
          'Returns the count of items whose results were written by <code>ResultWriter</code>. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/input-output-resultwriter.html">ResultWriter</a> in the <i>Step Functions Developer Guide</i>.',
      }),
    ]),
  },
  {
    ref: 'MapRunItemCounts',
    description:
      'Contains details about items that were processed in all of the child workflow executions that were started by a Map Run.',
  },
)

export type MapRunItemCounts = Static<typeof MapRunItemCountsSchema>

export const MapRunExecutionCountsSchema = Type.Object(
  {
    pending: Type.Intersect([
      UnsignedLongSchema,
      Type.Any({
        description:
          "The total number of child workflow executions that were started by a Map Run, but haven't started executing yet. ",
      }),
    ]),
    running: Type.Intersect([
      UnsignedLongSchema,
      Type.Any({
        description:
          'The total number of child workflow executions that were started by a Map Run and are currently in-progress.',
      }),
    ]),
    succeeded: Type.Intersect([
      UnsignedLongSchema,
      Type.Any({
        description:
          'The total number of child workflow executions that were started by a Map Run and have completed successfully.',
      }),
    ]),
    failed: Type.Intersect([
      UnsignedLongSchema,
      Type.Any({
        description:
          'The total number of child workflow executions that were started by a Map Run, but have failed.',
      }),
    ]),
    timedOut: Type.Intersect([
      UnsignedLongSchema,
      Type.Any({
        description:
          'The total number of child workflow executions that were started by a Map Run and have timed out.',
      }),
    ]),
    aborted: Type.Intersect([
      UnsignedLongSchema,
      Type.Any({
        description:
          'The total number of child workflow executions that were started by a Map Run and were running, but were either stopped by the user or by Step Functions because the Map Run failed. ',
      }),
    ]),
    total: Type.Intersect([
      UnsignedLongSchema,
      Type.Any({
        description:
          'The total number of child workflow executions that were started by a Map Run.',
      }),
    ]),
    resultsWritten: Type.Intersect([
      UnsignedLongSchema,
      Type.Any({
        description:
          'Returns the count of child workflow executions whose results were written by <code>ResultWriter</code>. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/input-output-resultwriter.html">ResultWriter</a> in the <i>Step Functions Developer Guide</i>.',
      }),
    ]),
  },
  {
    ref: 'MapRunExecutionCounts',
    description:
      'Contains details about all of the child workflow executions started by a Map Run.',
  },
)

export type MapRunExecutionCounts = Static<typeof MapRunExecutionCountsSchema>

export const DescribeMapRunOutputSchema = Type.Object(
  {
    mapRunArn: Type.Intersect([
      LongArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) that identifies a Map Run.' }),
    ]),
    executionArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) that identifies the execution in which the Map Run was started.',
      }),
    ]),
    status: Type.Intersect([
      MapRunStatusSchema,
      Type.Any({ description: 'The current status of the Map Run.' }),
    ]),
    startDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date when the Map Run was started.' }),
    ]),
    stopDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date when the Map Run was stopped.' }),
      ]),
    ),
    maxConcurrency: Type.Intersect([
      MaxConcurrencySchema,
      Type.Any({
        description:
          'The maximum number of child workflow executions configured to run in parallel for the Map Run at the same time.',
      }),
    ]),
    toleratedFailurePercentage: Type.Intersect([
      ToleratedFailurePercentageSchema,
      Type.Any({
        description:
          'The maximum percentage of failed child workflow executions before the Map Run fails.',
      }),
    ]),
    toleratedFailureCount: Type.Intersect([
      ToleratedFailureCountSchema,
      Type.Any({
        description:
          'The maximum number of failed child workflow executions before the Map Run fails.',
      }),
    ]),
    itemCounts: Type.Intersect([
      MapRunItemCountsSchema,
      Type.Any({
        description:
          'A JSON object that contains information about the total number of items, and the item count for each processing status, such as <code>pending</code> and <code>failed</code>.',
      }),
    ]),
    executionCounts: Type.Intersect([
      MapRunExecutionCountsSchema,
      Type.Any({
        description:
          'A JSON object that contains information about the total number of child workflow executions for the Map Run, and the count of child workflow executions for each status, such as <code>failed</code> and <code>succeeded</code>.',
      }),
    ]),
  },
  { ref: 'DescribeMapRunOutput' },
)

export type DescribeMapRunOutput = Static<typeof DescribeMapRunOutputSchema>

export const DescribeMapRunInputSchema = Type.Object(
  {
    mapRunArn: Type.Intersect([
      LongArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) that identifies a Map Run.' }),
    ]),
  },
  { ref: 'DescribeMapRunInput' },
)

export type DescribeMapRunInput = Static<typeof DescribeMapRunInputSchema>

export const StateMachineStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('DELETING')],
  { ref: 'StateMachineStatus' },
)

export type StateMachineStatus = Static<typeof StateMachineStatusSchema>

export const MapRunLabelSchema = Type.String({ ref: 'MapRunLabel' })

export type MapRunLabel = Static<typeof MapRunLabelSchema>

export const RevisionIdSchema = Type.String({ ref: 'RevisionId' })

export type RevisionId = Static<typeof RevisionIdSchema>

export const DescribeStateMachineOutputSchema = Type.Object(
  {
    stateMachineArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) that identifies the state machine.</p> <p>If you specified a state machine version ARN in your request, the API returns the version ARN. The version ARN is a combination of state machine ARN and the version number separated by a colon (:). For example, <code>stateMachineARN:1</code>.</p>',
      }),
    ]),
    name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          '<p>The name of the state machine.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
      }),
    ]),
    status: Type.Optional(
      Type.Intersect([
        StateMachineStatusSchema,
        Type.Any({ description: 'The current status of the state machine.' }),
      ]),
    ),
    definition: Type.Intersect([
      DefinitionSchema,
      Type.Any({
        description:
          'The Amazon States Language definition of the state machine. See <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-amazon-states-language.html">Amazon States Language</a>.',
      }),
    ]),
    roleArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role used when creating this state machine. (The IAM role maintains security by granting Step Functions access to Amazon Web Services resources.)',
      }),
    ]),
    type: Type.Intersect([
      StateMachineTypeSchema,
      Type.Any({
        description:
          'The <code>type</code> of the state machine (<code>STANDARD</code> or <code>EXPRESS</code>).',
      }),
    ]),
    creationDate: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          '<p>The date the state machine is created.</p> <p>For a state machine version, <code>creationDate</code> is the date the version was created.</p>',
      }),
    ]),
    loggingConfiguration: Type.Optional(LoggingConfigurationSchema),
    tracingConfiguration: Type.Optional(
      Type.Intersect([
        TracingConfigurationSchema,
        Type.Any({ description: 'Selects whether X-Ray tracing is enabled.' }),
      ]),
    ),
    label: Type.Optional(
      Type.Intersect([
        MapRunLabelSchema,
        Type.Any({
          description:
            'A user-defined or an auto-generated string that identifies a <code>Map</code> state. This parameter is present only if the <code>stateMachineArn</code> specified in input is a qualified state machine ARN.',
        }),
      ]),
    ),
    revisionId: Type.Optional(
      Type.Intersect([
        RevisionIdSchema,
        Type.Any({
          description:
            '<p>The revision identifier for the state machine.</p> <p>Use the <code>revisionId</code> parameter to compare between versions of a state machine configuration used for executions without performing a diff of the properties, such as <code>definition</code> and <code>roleArn</code>.</p>',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        VersionDescriptionSchema,
        Type.Any({ description: 'The description of the state machine version.' }),
      ]),
    ),
  },
  { ref: 'DescribeStateMachineOutput' },
)

export type DescribeStateMachineOutput = Static<typeof DescribeStateMachineOutputSchema>

export const DescribeStateMachineInputSchema = Type.Object(
  {
    stateMachineArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the state machine for which you want the information.</p> <p>If you specify a state machine version ARN, this API returns details about that version. The version ARN is a combination of state machine ARN and the version number separated by a colon (:). For example, <code>stateMachineARN:1</code>.</p>',
      }),
    ]),
  },
  { ref: 'DescribeStateMachineInput' },
)

export type DescribeStateMachineInput = Static<typeof DescribeStateMachineInputSchema>

export const StateMachineDoesNotExistSchema = Type.Any({ ref: 'StateMachineDoesNotExist' })

export type StateMachineDoesNotExist = Static<typeof StateMachineDoesNotExistSchema>

export const DescribeStateMachineAliasOutputSchema = Type.Object(
  {
    stateMachineAliasArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the state machine alias.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the state machine alias.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        AliasDescriptionSchema,
        Type.Any({ description: 'A description of the alias.' }),
      ]),
    ),
    routingConfiguration: Type.Optional(
      Type.Intersect([
        RoutingConfigurationListSchema,
        Type.Any({ description: 'The routing configuration of the alias.' }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date the state machine alias was created.' }),
      ]),
    ),
    updateDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The date the state machine alias was last updated.</p> <p>For a newly created state machine, this is the same as the creation date.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeStateMachineAliasOutput' },
)

export type DescribeStateMachineAliasOutput = Static<typeof DescribeStateMachineAliasOutputSchema>

export const DescribeStateMachineAliasInputSchema = Type.Object(
  {
    stateMachineAliasArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the state machine alias.' }),
    ]),
  },
  { ref: 'DescribeStateMachineAliasInput' },
)

export type DescribeStateMachineAliasInput = Static<typeof DescribeStateMachineAliasInputSchema>

export const DescribeStateMachineForExecutionOutputSchema = Type.Object(
  {
    stateMachineArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the state machine associated with the execution.',
      }),
    ]),
    name: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the state machine associated with the execution.' }),
    ]),
    definition: Type.Intersect([
      DefinitionSchema,
      Type.Any({
        description:
          'The Amazon States Language definition of the state machine. See <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-amazon-states-language.html">Amazon States Language</a>.',
      }),
    ]),
    roleArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role of the State Machine for the execution. ',
      }),
    ]),
    updateDate: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The date and time the state machine associated with an execution was updated. For a newly created state machine, this is the creation date.',
      }),
    ]),
    loggingConfiguration: Type.Optional(LoggingConfigurationSchema),
    tracingConfiguration: Type.Optional(
      Type.Intersect([
        TracingConfigurationSchema,
        Type.Any({ description: 'Selects whether X-Ray tracing is enabled.' }),
      ]),
    ),
    mapRunArn: Type.Optional(
      Type.Intersect([
        LongArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Map Run that started the child workflow execution. This field is returned only if the <code>executionArn</code> is a child workflow execution that was started by a Distributed Map state.',
        }),
      ]),
    ),
    label: Type.Optional(
      Type.Intersect([
        MapRunLabelSchema,
        Type.Any({
          description:
            'A user-defined or an auto-generated string that identifies a <code>Map</code> state. This ﬁeld is returned only if the <code>executionArn</code> is a child workflow execution that was started by a Distributed Map state.',
        }),
      ]),
    ),
    revisionId: Type.Optional(
      Type.Intersect([
        RevisionIdSchema,
        Type.Any({
          description:
            '<p>The revision identifier for the state machine. The first revision ID when you create the state machine is null.</p> <p>Use the state machine <code>revisionId</code> parameter to compare the revision of a state machine with the configuration of the state machine used for executions without performing a diff of the properties, such as <code>definition</code> and <code>roleArn</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeStateMachineForExecutionOutput' },
)

export type DescribeStateMachineForExecutionOutput = Static<
  typeof DescribeStateMachineForExecutionOutputSchema
>

export const DescribeStateMachineForExecutionInputSchema = Type.Object(
  {
    executionArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the execution you want state machine information for.',
      }),
    ]),
  },
  { ref: 'DescribeStateMachineForExecutionInput' },
)

export type DescribeStateMachineForExecutionInput = Static<
  typeof DescribeStateMachineForExecutionInputSchema
>

export const TaskTokenSchema = Type.String({ ref: 'TaskToken', minLength: 1, maxLength: 1024 })

export type TaskToken = Static<typeof TaskTokenSchema>

export const SensitiveDataJobInputSchema = Type.String({
  ref: 'SensitiveDataJobInput',
  maxLength: 262144,
})

export type SensitiveDataJobInput = Static<typeof SensitiveDataJobInputSchema>

export const GetActivityTaskOutputSchema = Type.Object(
  {
    taskToken: Type.Optional(
      Type.Intersect([
        TaskTokenSchema,
        Type.Any({
          description:
            'A token that identifies the scheduled task. This token must be copied and included in subsequent calls to <a>SendTaskHeartbeat</a>, <a>SendTaskSuccess</a> or <a>SendTaskFailure</a> in order to report the progress or completion of the task.',
        }),
      ]),
    ),
    input: Type.Optional(
      Type.Intersect([
        SensitiveDataJobInputSchema,
        Type.Any({
          description:
            'The string that contains the JSON input data for the task. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
        }),
      ]),
    ),
  },
  { ref: 'GetActivityTaskOutput' },
)

export type GetActivityTaskOutput = Static<typeof GetActivityTaskOutputSchema>

export const GetActivityTaskInputSchema = Type.Object(
  {
    activityArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the activity to retrieve tasks from (assigned when you create the task using <a>CreateActivity</a>.)',
      }),
    ]),
    workerName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            'You can provide an arbitrary name in order to identify the worker that the task is assigned to. This name is used when it is logged in the execution history.',
        }),
      ]),
    ),
  },
  { ref: 'GetActivityTaskInput' },
)

export type GetActivityTaskInput = Static<typeof GetActivityTaskInputSchema>

export const ActivityWorkerLimitExceededSchema = Type.Any({ ref: 'ActivityWorkerLimitExceeded' })

export type ActivityWorkerLimitExceeded = Static<typeof ActivityWorkerLimitExceededSchema>

export const HistoryEventTypeSchema = Type.Union(
  [
    Type.Literal('ActivityFailed'),
    Type.Literal('ActivityScheduled'),
    Type.Literal('ActivityScheduleFailed'),
    Type.Literal('ActivityStarted'),
    Type.Literal('ActivitySucceeded'),
    Type.Literal('ActivityTimedOut'),
    Type.Literal('ChoiceStateEntered'),
    Type.Literal('ChoiceStateExited'),
    Type.Literal('ExecutionAborted'),
    Type.Literal('ExecutionFailed'),
    Type.Literal('ExecutionStarted'),
    Type.Literal('ExecutionSucceeded'),
    Type.Literal('ExecutionTimedOut'),
    Type.Literal('FailStateEntered'),
    Type.Literal('LambdaFunctionFailed'),
    Type.Literal('LambdaFunctionScheduled'),
    Type.Literal('LambdaFunctionScheduleFailed'),
    Type.Literal('LambdaFunctionStarted'),
    Type.Literal('LambdaFunctionStartFailed'),
    Type.Literal('LambdaFunctionSucceeded'),
    Type.Literal('LambdaFunctionTimedOut'),
    Type.Literal('MapIterationAborted'),
    Type.Literal('MapIterationFailed'),
    Type.Literal('MapIterationStarted'),
    Type.Literal('MapIterationSucceeded'),
    Type.Literal('MapStateAborted'),
    Type.Literal('MapStateEntered'),
    Type.Literal('MapStateExited'),
    Type.Literal('MapStateFailed'),
    Type.Literal('MapStateStarted'),
    Type.Literal('MapStateSucceeded'),
    Type.Literal('ParallelStateAborted'),
    Type.Literal('ParallelStateEntered'),
    Type.Literal('ParallelStateExited'),
    Type.Literal('ParallelStateFailed'),
    Type.Literal('ParallelStateStarted'),
    Type.Literal('ParallelStateSucceeded'),
    Type.Literal('PassStateEntered'),
    Type.Literal('PassStateExited'),
    Type.Literal('SucceedStateEntered'),
    Type.Literal('SucceedStateExited'),
    Type.Literal('TaskFailed'),
    Type.Literal('TaskScheduled'),
    Type.Literal('TaskStarted'),
    Type.Literal('TaskStartFailed'),
    Type.Literal('TaskStateAborted'),
    Type.Literal('TaskStateEntered'),
    Type.Literal('TaskStateExited'),
    Type.Literal('TaskSubmitFailed'),
    Type.Literal('TaskSubmitted'),
    Type.Literal('TaskSucceeded'),
    Type.Literal('TaskTimedOut'),
    Type.Literal('WaitStateAborted'),
    Type.Literal('WaitStateEntered'),
    Type.Literal('WaitStateExited'),
    Type.Literal('MapRunAborted'),
    Type.Literal('MapRunFailed'),
    Type.Literal('MapRunStarted'),
    Type.Literal('MapRunSucceeded'),
  ],
  { ref: 'HistoryEventType' },
)

export type HistoryEventType = Static<typeof HistoryEventTypeSchema>

export const EventIdSchema = Type.Integer({ ref: 'EventId' })

export type EventId = Static<typeof EventIdSchema>

export const ActivityFailedEventDetailsSchema = Type.Object(
  {
    error: Type.Optional(
      Type.Intersect([
        SensitiveErrorSchema,
        Type.Any({ description: 'The error code of the failure.' }),
      ]),
    ),
    cause: Type.Optional(
      Type.Intersect([
        SensitiveCauseSchema,
        Type.Any({ description: 'A more detailed explanation of the cause of the failure.' }),
      ]),
    ),
  },
  {
    ref: 'ActivityFailedEventDetails',
    description: 'Contains details about an activity that failed during an execution.',
  },
)

export type ActivityFailedEventDetails = Static<typeof ActivityFailedEventDetailsSchema>

export const ActivityScheduleFailedEventDetailsSchema = Type.Object(
  {
    error: Type.Optional(
      Type.Intersect([
        SensitiveErrorSchema,
        Type.Any({ description: 'The error code of the failure.' }),
      ]),
    ),
    cause: Type.Optional(
      Type.Intersect([
        SensitiveCauseSchema,
        Type.Any({ description: 'A more detailed explanation of the cause of the failure.' }),
      ]),
    ),
  },
  {
    ref: 'ActivityScheduleFailedEventDetails',
    description:
      'Contains details about an activity schedule failure that occurred during an execution.',
  },
)

export type ActivityScheduleFailedEventDetails = Static<
  typeof ActivityScheduleFailedEventDetailsSchema
>

export const TruncatedSchema = Type.Boolean({ ref: 'truncated' })

export type Truncated = Static<typeof TruncatedSchema>

export const HistoryEventExecutionDataDetailsSchema = Type.Object(
  {
    truncated: Type.Optional(
      Type.Intersect([
        TruncatedSchema,
        Type.Any({
          description:
            'Indicates whether input or output was truncated in the response. Always <code>false</code> for API calls.',
        }),
      ]),
    ),
  },
  {
    ref: 'HistoryEventExecutionDataDetails',
    description: 'Provides details about input or output in an execution history event.',
  },
)

export type HistoryEventExecutionDataDetails = Static<typeof HistoryEventExecutionDataDetailsSchema>

export const TimeoutInSecondsSchema = Type.Integer({ ref: 'TimeoutInSeconds' })

export type TimeoutInSeconds = Static<typeof TimeoutInSecondsSchema>

export const ActivityScheduledEventDetailsSchema = Type.Object(
  {
    resource: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the scheduled activity.' }),
    ]),
    input: Type.Optional(
      Type.Intersect([
        SensitiveDataSchema,
        Type.Any({
          description:
            'The JSON data input to the activity task. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
        }),
      ]),
    ),
    inputDetails: Type.Optional(
      Type.Intersect([
        HistoryEventExecutionDataDetailsSchema,
        Type.Any({
          description: 'Contains details about the input for an execution history event.',
        }),
      ]),
    ),
    timeoutInSeconds: Type.Optional(
      Type.Intersect([
        TimeoutInSecondsSchema,
        Type.Any({ description: 'The maximum allowed duration of the activity task.' }),
      ]),
    ),
    heartbeatInSeconds: Type.Optional(
      Type.Intersect([
        TimeoutInSecondsSchema,
        Type.Any({
          description: 'The maximum allowed duration between two heartbeats for the activity task.',
        }),
      ]),
    ),
  },
  {
    ref: 'ActivityScheduledEventDetails',
    description: 'Contains details about an activity scheduled during an execution.',
  },
)

export type ActivityScheduledEventDetails = Static<typeof ActivityScheduledEventDetailsSchema>

export const IdentitySchema = Type.String({ ref: 'Identity', maxLength: 256 })

export type Identity = Static<typeof IdentitySchema>

export const ActivityStartedEventDetailsSchema = Type.Object(
  {
    workerName: Type.Optional(
      Type.Intersect([
        IdentitySchema,
        Type.Any({
          description:
            'The name of the worker that the task is assigned to. These names are provided by the workers when calling <a>GetActivityTask</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ActivityStartedEventDetails',
    description: 'Contains details about the start of an activity during an execution.',
  },
)

export type ActivityStartedEventDetails = Static<typeof ActivityStartedEventDetailsSchema>

export const ActivitySucceededEventDetailsSchema = Type.Object(
  {
    output: Type.Optional(
      Type.Intersect([
        SensitiveDataSchema,
        Type.Any({
          description:
            'The JSON data output by the activity task. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
        }),
      ]),
    ),
    outputDetails: Type.Optional(
      Type.Intersect([
        HistoryEventExecutionDataDetailsSchema,
        Type.Any({
          description: 'Contains details about the output of an execution history event.',
        }),
      ]),
    ),
  },
  {
    ref: 'ActivitySucceededEventDetails',
    description:
      'Contains details about an activity that successfully terminated during an execution.',
  },
)

export type ActivitySucceededEventDetails = Static<typeof ActivitySucceededEventDetailsSchema>

export const ActivityTimedOutEventDetailsSchema = Type.Object(
  {
    error: Type.Optional(
      Type.Intersect([
        SensitiveErrorSchema,
        Type.Any({ description: 'The error code of the failure.' }),
      ]),
    ),
    cause: Type.Optional(
      Type.Intersect([
        SensitiveCauseSchema,
        Type.Any({ description: 'A more detailed explanation of the cause of the timeout.' }),
      ]),
    ),
  },
  {
    ref: 'ActivityTimedOutEventDetails',
    description: 'Contains details about an activity timeout that occurred during an execution.',
  },
)

export type ActivityTimedOutEventDetails = Static<typeof ActivityTimedOutEventDetailsSchema>

export const TaskFailedEventDetailsSchema = Type.Object(
  {
    resourceType: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The service name of the resource in a task state.' }),
    ]),
    resource: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The action of the resource called by a task state.' }),
    ]),
    error: Type.Optional(
      Type.Intersect([
        SensitiveErrorSchema,
        Type.Any({ description: 'The error code of the failure.' }),
      ]),
    ),
    cause: Type.Optional(
      Type.Intersect([
        SensitiveCauseSchema,
        Type.Any({ description: 'A more detailed explanation of the cause of the failure.' }),
      ]),
    ),
  },
  { ref: 'TaskFailedEventDetails', description: 'Contains details about a task failure event.' },
)

export type TaskFailedEventDetails = Static<typeof TaskFailedEventDetailsSchema>

export const ConnectorParametersSchema = Type.String({
  ref: 'ConnectorParameters',
  minLength: 0,
  maxLength: 262144,
})

export type ConnectorParameters = Static<typeof ConnectorParametersSchema>

export const TaskCredentialsSchema = Type.Object(
  {
    roleArn: Type.Optional(
      Type.Intersect([
        LongArnSchema,
        Type.Any({
          description:
            'The ARN of an IAM role that Step Functions assumes for the task. The role can allow cross-account access to resources.',
        }),
      ]),
    ),
  },
  {
    ref: 'TaskCredentials',
    description: 'Contains details about the credentials that Step Functions uses for a task.',
  },
)

export type TaskCredentials = Static<typeof TaskCredentialsSchema>

export const TaskScheduledEventDetailsSchema = Type.Object(
  {
    resourceType: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The service name of the resource in a task state.' }),
    ]),
    resource: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The action of the resource called by a task state.' }),
    ]),
    region: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The region of the scheduled task' }),
    ]),
    parameters: Type.Intersect([
      ConnectorParametersSchema,
      Type.Any({
        description:
          'The JSON data passed to the resource referenced in a task state. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
      }),
    ]),
    timeoutInSeconds: Type.Optional(
      Type.Intersect([
        TimeoutInSecondsSchema,
        Type.Any({ description: 'The maximum allowed duration of the task.' }),
      ]),
    ),
    heartbeatInSeconds: Type.Optional(
      Type.Intersect([
        TimeoutInSecondsSchema,
        Type.Any({
          description: 'The maximum allowed duration between two heartbeats for the task.',
        }),
      ]),
    ),
    taskCredentials: Type.Optional(
      Type.Intersect([
        TaskCredentialsSchema,
        Type.Any({ description: 'The credentials that Step Functions uses for the task.' }),
      ]),
    ),
  },
  {
    ref: 'TaskScheduledEventDetails',
    description: 'Contains details about a task scheduled during an execution.',
  },
)

export type TaskScheduledEventDetails = Static<typeof TaskScheduledEventDetailsSchema>

export const TaskStartFailedEventDetailsSchema = Type.Object(
  {
    resourceType: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The service name of the resource in a task state.' }),
    ]),
    resource: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The action of the resource called by a task state.' }),
    ]),
    error: Type.Optional(
      Type.Intersect([
        SensitiveErrorSchema,
        Type.Any({ description: 'The error code of the failure.' }),
      ]),
    ),
    cause: Type.Optional(
      Type.Intersect([
        SensitiveCauseSchema,
        Type.Any({ description: 'A more detailed explanation of the cause of the failure.' }),
      ]),
    ),
  },
  {
    ref: 'TaskStartFailedEventDetails',
    description: 'Contains details about a task that failed to start during an execution.',
  },
)

export type TaskStartFailedEventDetails = Static<typeof TaskStartFailedEventDetailsSchema>

export const TaskStartedEventDetailsSchema = Type.Object(
  {
    resourceType: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The service name of the resource in a task state.' }),
    ]),
    resource: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The action of the resource called by a task state.' }),
    ]),
  },
  {
    ref: 'TaskStartedEventDetails',
    description: 'Contains details about the start of a task during an execution.',
  },
)

export type TaskStartedEventDetails = Static<typeof TaskStartedEventDetailsSchema>

export const TaskSubmitFailedEventDetailsSchema = Type.Object(
  {
    resourceType: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The service name of the resource in a task state.' }),
    ]),
    resource: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The action of the resource called by a task state.' }),
    ]),
    error: Type.Optional(
      Type.Intersect([
        SensitiveErrorSchema,
        Type.Any({ description: 'The error code of the failure.' }),
      ]),
    ),
    cause: Type.Optional(
      Type.Intersect([
        SensitiveCauseSchema,
        Type.Any({ description: 'A more detailed explanation of the cause of the failure.' }),
      ]),
    ),
  },
  {
    ref: 'TaskSubmitFailedEventDetails',
    description: 'Contains details about a task that failed to submit during an execution.',
  },
)

export type TaskSubmitFailedEventDetails = Static<typeof TaskSubmitFailedEventDetailsSchema>

export const TaskSubmittedEventDetailsSchema = Type.Object(
  {
    resourceType: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The service name of the resource in a task state.' }),
    ]),
    resource: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The action of the resource called by a task state.' }),
    ]),
    output: Type.Optional(
      Type.Intersect([
        SensitiveDataSchema,
        Type.Any({
          description:
            'The response from a resource when a task has started. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
        }),
      ]),
    ),
    outputDetails: Type.Optional(
      Type.Intersect([
        HistoryEventExecutionDataDetailsSchema,
        Type.Any({
          description: 'Contains details about the output of an execution history event.',
        }),
      ]),
    ),
  },
  {
    ref: 'TaskSubmittedEventDetails',
    description: 'Contains details about a task submitted to a resource .',
  },
)

export type TaskSubmittedEventDetails = Static<typeof TaskSubmittedEventDetailsSchema>

export const TaskSucceededEventDetailsSchema = Type.Object(
  {
    resourceType: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The service name of the resource in a task state.' }),
    ]),
    resource: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The action of the resource called by a task state.' }),
    ]),
    output: Type.Optional(
      Type.Intersect([
        SensitiveDataSchema,
        Type.Any({
          description:
            'The full JSON response from a resource when a task has succeeded. This response becomes the output of the related task. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
        }),
      ]),
    ),
    outputDetails: Type.Optional(
      Type.Intersect([
        HistoryEventExecutionDataDetailsSchema,
        Type.Any({
          description: 'Contains details about the output of an execution history event.',
        }),
      ]),
    ),
  },
  {
    ref: 'TaskSucceededEventDetails',
    description: 'Contains details about the successful completion of a task state.',
  },
)

export type TaskSucceededEventDetails = Static<typeof TaskSucceededEventDetailsSchema>

export const TaskTimedOutEventDetailsSchema = Type.Object(
  {
    resourceType: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The service name of the resource in a task state.' }),
    ]),
    resource: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The action of the resource called by a task state.' }),
    ]),
    error: Type.Optional(
      Type.Intersect([
        SensitiveErrorSchema,
        Type.Any({ description: 'The error code of the failure.' }),
      ]),
    ),
    cause: Type.Optional(
      Type.Intersect([
        SensitiveCauseSchema,
        Type.Any({ description: 'A more detailed explanation of the cause of the failure.' }),
      ]),
    ),
  },
  {
    ref: 'TaskTimedOutEventDetails',
    description: 'Contains details about a resource timeout that occurred during an execution.',
  },
)

export type TaskTimedOutEventDetails = Static<typeof TaskTimedOutEventDetailsSchema>

export const ExecutionFailedEventDetailsSchema = Type.Object(
  {
    error: Type.Optional(
      Type.Intersect([
        SensitiveErrorSchema,
        Type.Any({ description: 'The error code of the failure.' }),
      ]),
    ),
    cause: Type.Optional(
      Type.Intersect([
        SensitiveCauseSchema,
        Type.Any({ description: 'A more detailed explanation of the cause of the failure.' }),
      ]),
    ),
  },
  {
    ref: 'ExecutionFailedEventDetails',
    description: 'Contains details about an execution failure event.',
  },
)

export type ExecutionFailedEventDetails = Static<typeof ExecutionFailedEventDetailsSchema>

export const ExecutionStartedEventDetailsSchema = Type.Object(
  {
    input: Type.Optional(
      Type.Intersect([
        SensitiveDataSchema,
        Type.Any({
          description:
            'The JSON data input to the execution. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
        }),
      ]),
    ),
    inputDetails: Type.Optional(
      Type.Intersect([
        HistoryEventExecutionDataDetailsSchema,
        Type.Any({
          description: 'Contains details about the input for an execution history event.',
        }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role used for executing Lambda tasks.',
        }),
      ]),
    ),
    stateMachineAliasArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) that identifies a state machine alias used for starting the state machine execution.',
        }),
      ]),
    ),
    stateMachineVersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) that identifies a state machine version used for starting the state machine execution.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExecutionStartedEventDetails',
    description: 'Contains details about the start of the execution.',
  },
)

export type ExecutionStartedEventDetails = Static<typeof ExecutionStartedEventDetailsSchema>

export const ExecutionSucceededEventDetailsSchema = Type.Object(
  {
    output: Type.Optional(
      Type.Intersect([
        SensitiveDataSchema,
        Type.Any({
          description:
            'The JSON data output by the execution. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
        }),
      ]),
    ),
    outputDetails: Type.Optional(
      Type.Intersect([
        HistoryEventExecutionDataDetailsSchema,
        Type.Any({
          description: 'Contains details about the output of an execution history event.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExecutionSucceededEventDetails',
    description: 'Contains details about the successful termination of the execution.',
  },
)

export type ExecutionSucceededEventDetails = Static<typeof ExecutionSucceededEventDetailsSchema>

export const ExecutionAbortedEventDetailsSchema = Type.Object(
  {
    error: Type.Optional(
      Type.Intersect([
        SensitiveErrorSchema,
        Type.Any({ description: 'The error code of the failure.' }),
      ]),
    ),
    cause: Type.Optional(
      Type.Intersect([
        SensitiveCauseSchema,
        Type.Any({ description: 'A more detailed explanation of the cause of the failure.' }),
      ]),
    ),
  },
  {
    ref: 'ExecutionAbortedEventDetails',
    description: 'Contains details about an abort of an execution.',
  },
)

export type ExecutionAbortedEventDetails = Static<typeof ExecutionAbortedEventDetailsSchema>

export const ExecutionTimedOutEventDetailsSchema = Type.Object(
  {
    error: Type.Optional(
      Type.Intersect([
        SensitiveErrorSchema,
        Type.Any({ description: 'The error code of the failure.' }),
      ]),
    ),
    cause: Type.Optional(
      Type.Intersect([
        SensitiveCauseSchema,
        Type.Any({ description: 'A more detailed explanation of the cause of the timeout.' }),
      ]),
    ),
  },
  {
    ref: 'ExecutionTimedOutEventDetails',
    description: 'Contains details about the execution timeout that occurred during the execution.',
  },
)

export type ExecutionTimedOutEventDetails = Static<typeof ExecutionTimedOutEventDetailsSchema>

export const UnsignedIntegerSchema = Type.Integer({ ref: 'UnsignedInteger', minimum: 0 })

export type UnsignedInteger = Static<typeof UnsignedIntegerSchema>

export const MapStateStartedEventDetailsSchema = Type.Object(
  {
    length: Type.Optional(
      Type.Intersect([
        UnsignedIntegerSchema,
        Type.Any({ description: 'The size of the array for Map state iterations.' }),
      ]),
    ),
  },
  {
    ref: 'MapStateStartedEventDetails',
    description: 'Details about a Map state that was started.',
  },
)

export type MapStateStartedEventDetails = Static<typeof MapStateStartedEventDetailsSchema>

export const MapIterationEventDetailsSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the iteration’s parent Map state.' }),
      ]),
    ),
    index: Type.Optional(
      Type.Intersect([
        UnsignedIntegerSchema,
        Type.Any({ description: 'The index of the array belonging to the Map state iteration.' }),
      ]),
    ),
  },
  {
    ref: 'MapIterationEventDetails',
    description: 'Contains details about an iteration of a Map state.',
  },
)

export type MapIterationEventDetails = Static<typeof MapIterationEventDetailsSchema>

export const LambdaFunctionFailedEventDetailsSchema = Type.Object(
  {
    error: Type.Optional(
      Type.Intersect([
        SensitiveErrorSchema,
        Type.Any({ description: 'The error code of the failure.' }),
      ]),
    ),
    cause: Type.Optional(
      Type.Intersect([
        SensitiveCauseSchema,
        Type.Any({ description: 'A more detailed explanation of the cause of the failure.' }),
      ]),
    ),
  },
  {
    ref: 'LambdaFunctionFailedEventDetails',
    description: 'Contains details about a Lambda function that failed during an execution.',
  },
)

export type LambdaFunctionFailedEventDetails = Static<typeof LambdaFunctionFailedEventDetailsSchema>

export const LambdaFunctionScheduleFailedEventDetailsSchema = Type.Object(
  {
    error: Type.Optional(
      Type.Intersect([
        SensitiveErrorSchema,
        Type.Any({ description: 'The error code of the failure.' }),
      ]),
    ),
    cause: Type.Optional(
      Type.Intersect([
        SensitiveCauseSchema,
        Type.Any({ description: 'A more detailed explanation of the cause of the failure.' }),
      ]),
    ),
  },
  {
    ref: 'LambdaFunctionScheduleFailedEventDetails',
    description:
      'Contains details about a failed Lambda function schedule event that occurred during an execution.',
  },
)

export type LambdaFunctionScheduleFailedEventDetails = Static<
  typeof LambdaFunctionScheduleFailedEventDetailsSchema
>

export const LambdaFunctionScheduledEventDetailsSchema = Type.Object(
  {
    resource: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the scheduled Lambda function.' }),
    ]),
    input: Type.Optional(
      Type.Intersect([
        SensitiveDataSchema,
        Type.Any({
          description:
            'The JSON data input to the Lambda function. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
        }),
      ]),
    ),
    inputDetails: Type.Optional(
      Type.Intersect([
        HistoryEventExecutionDataDetailsSchema,
        Type.Any({ description: 'Contains details about input for an execution history event.' }),
      ]),
    ),
    timeoutInSeconds: Type.Optional(
      Type.Intersect([
        TimeoutInSecondsSchema,
        Type.Any({ description: 'The maximum allowed duration of the Lambda function.' }),
      ]),
    ),
    taskCredentials: Type.Optional(
      Type.Intersect([
        TaskCredentialsSchema,
        Type.Any({ description: 'The credentials that Step Functions uses for the task.' }),
      ]),
    ),
  },
  {
    ref: 'LambdaFunctionScheduledEventDetails',
    description: 'Contains details about a Lambda function scheduled during an execution.',
  },
)

export type LambdaFunctionScheduledEventDetails = Static<
  typeof LambdaFunctionScheduledEventDetailsSchema
>

export const LambdaFunctionStartFailedEventDetailsSchema = Type.Object(
  {
    error: Type.Optional(
      Type.Intersect([
        SensitiveErrorSchema,
        Type.Any({ description: 'The error code of the failure.' }),
      ]),
    ),
    cause: Type.Optional(
      Type.Intersect([
        SensitiveCauseSchema,
        Type.Any({ description: 'A more detailed explanation of the cause of the failure.' }),
      ]),
    ),
  },
  {
    ref: 'LambdaFunctionStartFailedEventDetails',
    description:
      'Contains details about a lambda function that failed to start during an execution.',
  },
)

export type LambdaFunctionStartFailedEventDetails = Static<
  typeof LambdaFunctionStartFailedEventDetailsSchema
>

export const LambdaFunctionSucceededEventDetailsSchema = Type.Object(
  {
    output: Type.Optional(
      Type.Intersect([
        SensitiveDataSchema,
        Type.Any({
          description:
            'The JSON data output by the Lambda function. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
        }),
      ]),
    ),
    outputDetails: Type.Optional(
      Type.Intersect([
        HistoryEventExecutionDataDetailsSchema,
        Type.Any({
          description: 'Contains details about the output of an execution history event.',
        }),
      ]),
    ),
  },
  {
    ref: 'LambdaFunctionSucceededEventDetails',
    description:
      'Contains details about a Lambda function that successfully terminated during an execution.',
  },
)

export type LambdaFunctionSucceededEventDetails = Static<
  typeof LambdaFunctionSucceededEventDetailsSchema
>

export const LambdaFunctionTimedOutEventDetailsSchema = Type.Object(
  {
    error: Type.Optional(
      Type.Intersect([
        SensitiveErrorSchema,
        Type.Any({ description: 'The error code of the failure.' }),
      ]),
    ),
    cause: Type.Optional(
      Type.Intersect([
        SensitiveCauseSchema,
        Type.Any({ description: 'A more detailed explanation of the cause of the timeout.' }),
      ]),
    ),
  },
  {
    ref: 'LambdaFunctionTimedOutEventDetails',
    description:
      'Contains details about a Lambda function timeout that occurred during an execution.',
  },
)

export type LambdaFunctionTimedOutEventDetails = Static<
  typeof LambdaFunctionTimedOutEventDetailsSchema
>

export const StateEnteredEventDetailsSchema = Type.Object(
  {
    name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the state.' })]),
    input: Type.Optional(
      Type.Intersect([
        SensitiveDataSchema,
        Type.Any({
          description:
            'The string that contains the JSON input data for the state. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
        }),
      ]),
    ),
    inputDetails: Type.Optional(
      Type.Intersect([
        HistoryEventExecutionDataDetailsSchema,
        Type.Any({
          description: 'Contains details about the input for an execution history event.',
        }),
      ]),
    ),
  },
  {
    ref: 'StateEnteredEventDetails',
    description: 'Contains details about a state entered during an execution.',
  },
)

export type StateEnteredEventDetails = Static<typeof StateEnteredEventDetailsSchema>

export const StateExitedEventDetailsSchema = Type.Object(
  {
    name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          '<p>The name of the state.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
      }),
    ]),
    output: Type.Optional(
      Type.Intersect([
        SensitiveDataSchema,
        Type.Any({
          description:
            'The JSON output data of the state. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
        }),
      ]),
    ),
    outputDetails: Type.Optional(
      Type.Intersect([
        HistoryEventExecutionDataDetailsSchema,
        Type.Any({
          description: 'Contains details about the output of an execution history event.',
        }),
      ]),
    ),
  },
  {
    ref: 'StateExitedEventDetails',
    description: 'Contains details about an exit from a state during an execution.',
  },
)

export type StateExitedEventDetails = Static<typeof StateExitedEventDetailsSchema>

export const MapRunStartedEventDetailsSchema = Type.Object(
  {
    mapRunArn: Type.Optional(
      Type.Intersect([
        LongArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of a Map Run that was started.' }),
      ]),
    ),
  },
  {
    ref: 'MapRunStartedEventDetails',
    description:
      'Contains details about a Map Run that was started during a state machine execution.',
  },
)

export type MapRunStartedEventDetails = Static<typeof MapRunStartedEventDetailsSchema>

export const MapRunFailedEventDetailsSchema = Type.Object(
  {
    error: Type.Optional(
      Type.Intersect([
        SensitiveErrorSchema,
        Type.Any({ description: 'The error code of the Map Run failure.' }),
      ]),
    ),
    cause: Type.Optional(
      Type.Intersect([
        SensitiveCauseSchema,
        Type.Any({ description: 'A more detailed explanation of the cause of the failure.' }),
      ]),
    ),
  },
  {
    ref: 'MapRunFailedEventDetails',
    description:
      'Contains details about a Map Run failure event that occurred during a state machine execution.',
  },
)

export type MapRunFailedEventDetails = Static<typeof MapRunFailedEventDetailsSchema>

export const HistoryEventSchema = Type.Object(
  {
    timestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date and time the event occurred.' }),
    ]),
    type: Type.Intersect([
      HistoryEventTypeSchema,
      Type.Any({ description: 'The type of the event.' }),
    ]),
    id: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description: 'The id of the event. Events are numbered sequentially, starting at one.',
      }),
    ]),
    previousEventId: Type.Optional(
      Type.Intersect([EventIdSchema, Type.Any({ description: 'The id of the previous event.' })]),
    ),
    activityFailedEventDetails: Type.Optional(ActivityFailedEventDetailsSchema),
    activityScheduleFailedEventDetails: Type.Optional(
      Type.Intersect([
        ActivityScheduleFailedEventDetailsSchema,
        Type.Any({
          description:
            'Contains details about an activity schedule event that failed during an execution.',
        }),
      ]),
    ),
    activityScheduledEventDetails: Type.Optional(ActivityScheduledEventDetailsSchema),
    activityStartedEventDetails: Type.Optional(ActivityStartedEventDetailsSchema),
    activitySucceededEventDetails: Type.Optional(ActivitySucceededEventDetailsSchema),
    activityTimedOutEventDetails: Type.Optional(ActivityTimedOutEventDetailsSchema),
    taskFailedEventDetails: Type.Optional(
      Type.Intersect([
        TaskFailedEventDetailsSchema,
        Type.Any({ description: 'Contains details about the failure of a task.' }),
      ]),
    ),
    taskScheduledEventDetails: Type.Optional(
      Type.Intersect([
        TaskScheduledEventDetailsSchema,
        Type.Any({ description: 'Contains details about a task that was scheduled.' }),
      ]),
    ),
    taskStartFailedEventDetails: Type.Optional(
      Type.Intersect([
        TaskStartFailedEventDetailsSchema,
        Type.Any({ description: 'Contains details about a task that failed to start.' }),
      ]),
    ),
    taskStartedEventDetails: Type.Optional(
      Type.Intersect([
        TaskStartedEventDetailsSchema,
        Type.Any({ description: 'Contains details about a task that was started.' }),
      ]),
    ),
    taskSubmitFailedEventDetails: Type.Optional(
      Type.Intersect([
        TaskSubmitFailedEventDetailsSchema,
        Type.Any({ description: 'Contains details about a task that where the submit failed.' }),
      ]),
    ),
    taskSubmittedEventDetails: Type.Optional(
      Type.Intersect([
        TaskSubmittedEventDetailsSchema,
        Type.Any({ description: 'Contains details about a submitted task.' }),
      ]),
    ),
    taskSucceededEventDetails: Type.Optional(
      Type.Intersect([
        TaskSucceededEventDetailsSchema,
        Type.Any({ description: 'Contains details about a task that succeeded.' }),
      ]),
    ),
    taskTimedOutEventDetails: Type.Optional(
      Type.Intersect([
        TaskTimedOutEventDetailsSchema,
        Type.Any({ description: 'Contains details about a task that timed out.' }),
      ]),
    ),
    executionFailedEventDetails: Type.Optional(ExecutionFailedEventDetailsSchema),
    executionStartedEventDetails: Type.Optional(ExecutionStartedEventDetailsSchema),
    executionSucceededEventDetails: Type.Optional(ExecutionSucceededEventDetailsSchema),
    executionAbortedEventDetails: Type.Optional(ExecutionAbortedEventDetailsSchema),
    executionTimedOutEventDetails: Type.Optional(ExecutionTimedOutEventDetailsSchema),
    mapStateStartedEventDetails: Type.Optional(
      Type.Intersect([
        MapStateStartedEventDetailsSchema,
        Type.Any({ description: 'Contains details about Map state that was started.' }),
      ]),
    ),
    mapIterationStartedEventDetails: Type.Optional(
      Type.Intersect([
        MapIterationEventDetailsSchema,
        Type.Any({
          description: 'Contains details about an iteration of a Map state that was started.',
        }),
      ]),
    ),
    mapIterationSucceededEventDetails: Type.Optional(
      Type.Intersect([
        MapIterationEventDetailsSchema,
        Type.Any({
          description: 'Contains details about an iteration of a Map state that succeeded.',
        }),
      ]),
    ),
    mapIterationFailedEventDetails: Type.Optional(
      Type.Intersect([
        MapIterationEventDetailsSchema,
        Type.Any({
          description: 'Contains details about an iteration of a Map state that failed.',
        }),
      ]),
    ),
    mapIterationAbortedEventDetails: Type.Optional(
      Type.Intersect([
        MapIterationEventDetailsSchema,
        Type.Any({
          description: 'Contains details about an iteration of a Map state that was aborted.',
        }),
      ]),
    ),
    lambdaFunctionFailedEventDetails: Type.Optional(LambdaFunctionFailedEventDetailsSchema),
    lambdaFunctionScheduleFailedEventDetails: Type.Optional(
      LambdaFunctionScheduleFailedEventDetailsSchema,
    ),
    lambdaFunctionScheduledEventDetails: Type.Optional(LambdaFunctionScheduledEventDetailsSchema),
    lambdaFunctionStartFailedEventDetails: Type.Optional(
      Type.Intersect([
        LambdaFunctionStartFailedEventDetailsSchema,
        Type.Any({
          description:
            'Contains details about a lambda function that failed to start during an execution.',
        }),
      ]),
    ),
    lambdaFunctionSucceededEventDetails: Type.Optional(
      Type.Intersect([
        LambdaFunctionSucceededEventDetailsSchema,
        Type.Any({
          description:
            'Contains details about a Lambda function that terminated successfully during an execution.',
        }),
      ]),
    ),
    lambdaFunctionTimedOutEventDetails: Type.Optional(LambdaFunctionTimedOutEventDetailsSchema),
    stateEnteredEventDetails: Type.Optional(StateEnteredEventDetailsSchema),
    stateExitedEventDetails: Type.Optional(StateExitedEventDetailsSchema),
    mapRunStartedEventDetails: Type.Optional(
      Type.Intersect([
        MapRunStartedEventDetailsSchema,
        Type.Any({
          description:
            'Contains details, such as <code>mapRunArn</code>, and the start date and time of a Map Run. <code>mapRunArn</code> is the Amazon Resource Name (ARN) of the Map Run that was started.',
        }),
      ]),
    ),
    mapRunFailedEventDetails: Type.Optional(
      Type.Intersect([
        MapRunFailedEventDetailsSchema,
        Type.Any({ description: 'Contains error and cause details about a Map Run that failed.' }),
      ]),
    ),
  },
  { ref: 'HistoryEvent', description: 'Contains details about the events of an execution.' },
)

export type HistoryEvent = Static<typeof HistoryEventSchema>

export const HistoryEventListSchema = Type.Array(HistoryEventSchema, {
  ref: 'HistoryEventList',
  description: 'Contains details about the events that occurred during an execution.',
})

export type HistoryEventList = Static<typeof HistoryEventListSchema>

export const PageTokenSchema = Type.String({ ref: 'PageToken', minLength: 1, maxLength: 1024 })

export type PageToken = Static<typeof PageTokenSchema>

export const GetExecutionHistoryOutputSchema = Type.Object(
  {
    events: Type.Intersect([
      HistoryEventListSchema,
      Type.Any({ description: 'The list of events that occurred in the execution.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
      ]),
    ),
  },
  { ref: 'GetExecutionHistoryOutput' },
)

export type GetExecutionHistoryOutput = Static<typeof GetExecutionHistoryOutputSchema>

export const PageSizeSchema = Type.Integer({ ref: 'PageSize', minimum: 0, maximum: 1000 })

export type PageSize = Static<typeof PageSizeSchema>

export const ReverseOrderSchema = Type.Boolean({ ref: 'ReverseOrder' })

export type ReverseOrder = Static<typeof ReverseOrderSchema>

export const IncludeExecutionDataGetExecutionHistorySchema = Type.Boolean({
  ref: 'IncludeExecutionDataGetExecutionHistory',
})

export type IncludeExecutionDataGetExecutionHistory = Static<
  typeof IncludeExecutionDataGetExecutionHistorySchema
>

export const GetExecutionHistoryInputSchema = Type.Object(
  {
    executionArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the execution.' }),
    ]),
    maxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description:
            '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
        }),
      ]),
    ),
    reverseOrder: Type.Optional(
      Type.Intersect([
        ReverseOrderSchema,
        Type.Any({
          description: 'Lists events in descending order of their <code>timeStamp</code>.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
      ]),
    ),
    includeExecutionData: Type.Optional(
      Type.Intersect([
        IncludeExecutionDataGetExecutionHistorySchema,
        Type.Any({
          description:
            'You can select whether execution data (input or output of a history event) is returned. The default is <code>true</code>.',
        }),
      ]),
    ),
  },
  { ref: 'GetExecutionHistoryInput' },
)

export type GetExecutionHistoryInput = Static<typeof GetExecutionHistoryInputSchema>

export const InvalidTokenSchema = Type.Any({ ref: 'InvalidToken' })

export type InvalidToken = Static<typeof InvalidTokenSchema>

export const ActivityListItemSchema = Type.Object(
  {
    activityArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) that identifies the activity.' }),
    ]),
    name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          '<p>The name of the activity.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
      }),
    ]),
    creationDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the activity is created.' }),
    ]),
  },
  { ref: 'ActivityListItem', description: 'Contains details about an activity.' },
)

export type ActivityListItem = Static<typeof ActivityListItemSchema>

export const ActivityListSchema = Type.Array(ActivityListItemSchema, { ref: 'ActivityList' })

export type ActivityList = Static<typeof ActivityListSchema>

export const ListActivitiesOutputSchema = Type.Object(
  {
    activities: Type.Intersect([
      ActivityListSchema,
      Type.Any({ description: 'The list of activities.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
      ]),
    ),
  },
  { ref: 'ListActivitiesOutput' },
)

export type ListActivitiesOutput = Static<typeof ListActivitiesOutputSchema>

export const ListActivitiesInputSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description:
            '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
      ]),
    ),
  },
  { ref: 'ListActivitiesInput' },
)

export type ListActivitiesInput = Static<typeof ListActivitiesInputSchema>

export const ExecutionListItemSchema = Type.Object(
  {
    executionArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) that identifies the execution.' }),
    ]),
    stateMachineArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the state machine that ran the execution.',
      }),
    ]),
    name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          '<p>The name of the execution.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
      }),
    ]),
    status: Type.Intersect([
      ExecutionStatusSchema,
      Type.Any({ description: 'The current status of the execution.' }),
    ]),
    startDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the execution started.' }),
    ]),
    stopDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'If the execution already ended, the date the execution stopped.',
        }),
      ]),
    ),
    mapRunArn: Type.Optional(
      Type.Intersect([
        LongArnSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of a Map Run. This field is returned only if <code>mapRunArn</code> was specified in the <code>ListExecutions</code> API action. If <code>stateMachineArn</code> was specified in <code>ListExecutions</code>, the <code>mapRunArn</code> isn't returned.",
        }),
      ]),
    ),
    itemCount: Type.Optional(
      Type.Intersect([
        UnsignedIntegerSchema,
        Type.Any({
          description:
            "The total number of items processed in a child workflow execution. This field is returned only if <code>mapRunArn</code> was specified in the <code>ListExecutions</code> API action. If <code>stateMachineArn</code> was specified in <code>ListExecutions</code>, the <code>itemCount</code> field isn't returned.",
        }),
      ]),
    ),
    stateMachineVersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the state machine version associated with the execution.</p> <p>If the state machine execution was started with an unqualified ARN, it returns null.</p> <p>If the execution was started using a <code>stateMachineAliasArn</code>, both the <code>stateMachineAliasArn</code> and <code>stateMachineVersionArn</code> parameters contain the respective values.</p>',
        }),
      ]),
    ),
    stateMachineAliasArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the state machine alias used to start an execution.</p> <p>If the state machine execution was started with an unqualified ARN or a version ARN, it returns null.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ExecutionListItem', description: 'Contains details about an execution.' },
)

export type ExecutionListItem = Static<typeof ExecutionListItemSchema>

export const ExecutionListSchema = Type.Array(ExecutionListItemSchema, { ref: 'ExecutionList' })

export type ExecutionList = Static<typeof ExecutionListSchema>

export const ListExecutionsPageTokenSchema = Type.String({
  ref: 'ListExecutionsPageToken',
  minLength: 1,
  maxLength: 3096,
})

export type ListExecutionsPageToken = Static<typeof ListExecutionsPageTokenSchema>

export const ListExecutionsOutputSchema = Type.Object(
  {
    executions: Type.Intersect([
      ExecutionListSchema,
      Type.Any({ description: 'The list of matching executions.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        ListExecutionsPageTokenSchema,
        Type.Any({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
      ]),
    ),
  },
  { ref: 'ListExecutionsOutput' },
)

export type ListExecutionsOutput = Static<typeof ListExecutionsOutputSchema>

export const ListExecutionsInputSchema = Type.Object(
  {
    stateMachineArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the state machine whose executions is listed.</p> <p>You can specify either a <code>mapRunArn</code> or a <code>stateMachineArn</code>, but not both.</p> <p>You can also return a list of executions associated with a specific <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">alias</a> or <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">version</a>, by specifying an alias ARN or a version ARN in the <code>stateMachineArn</code> parameter.</p>',
        }),
      ]),
    ),
    statusFilter: Type.Optional(
      Type.Intersect([
        ExecutionStatusSchema,
        Type.Any({
          description:
            'If specified, only list the executions whose current execution status matches the given filter.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description:
            '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        ListExecutionsPageTokenSchema,
        Type.Any({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
      ]),
    ),
    mapRunArn: Type.Optional(
      Type.Intersect([
        LongArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the Map Run that started the child workflow executions. If the <code>mapRunArn</code> field is specified, a list of all of the child workflow executions started by a Map Run is returned. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-examine-map-run.html">Examining Map Run</a> in the <i>Step Functions Developer Guide</i>.</p> <p>You can specify either a <code>mapRunArn</code> or a <code>stateMachineArn</code>, but not both.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListExecutionsInput' },
)

export type ListExecutionsInput = Static<typeof ListExecutionsInputSchema>

export const MapRunListItemSchema = Type.Object(
  {
    executionArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The <code>executionArn</code> of the execution from which the Map Run was started.',
      }),
    ]),
    mapRunArn: Type.Intersect([
      LongArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the Map Run.' }),
    ]),
    stateMachineArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the executed state machine.' }),
    ]),
    startDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date on which the Map Run started.' }),
    ]),
    stopDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date on which the Map Run stopped.' }),
      ]),
    ),
  },
  { ref: 'MapRunListItem', description: 'Contains details about a specific Map Run.' },
)

export type MapRunListItem = Static<typeof MapRunListItemSchema>

export const MapRunListSchema = Type.Array(MapRunListItemSchema, { ref: 'MapRunList' })

export type MapRunList = Static<typeof MapRunListSchema>

export const ListMapRunsOutputSchema = Type.Object(
  {
    mapRuns: Type.Intersect([
      MapRunListSchema,
      Type.Any({
        description:
          'An array that lists information related to a Map Run, such as the Amazon Resource Name (ARN) of the Map Run and the ARN of the state machine that started the Map Run.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
      ]),
    ),
  },
  { ref: 'ListMapRunsOutput' },
)

export type ListMapRunsOutput = Static<typeof ListMapRunsOutputSchema>

export const ListMapRunsInputSchema = Type.Object(
  {
    executionArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the execution for which the Map Runs must be listed.',
      }),
    ]),
    maxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description:
            '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
      ]),
    ),
  },
  { ref: 'ListMapRunsInput' },
)

export type ListMapRunsInput = Static<typeof ListMapRunsInputSchema>

export const StateMachineAliasListItemSchema = Type.Object(
  {
    stateMachineAliasArn: Type.Intersect([
      LongArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) that identifies a state machine alias. The alias ARN is a combination of state machine ARN and the alias name separated by a colon (:). For example, <code>stateMachineARN:PROD</code>.',
      }),
    ]),
    creationDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The creation date of a state machine alias.' }),
    ]),
  },
  {
    ref: 'StateMachineAliasListItem',
    description: 'Contains details about a specific state machine alias.',
  },
)

export type StateMachineAliasListItem = Static<typeof StateMachineAliasListItemSchema>

export const StateMachineAliasListSchema = Type.Array(StateMachineAliasListItemSchema, {
  ref: 'StateMachineAliasList',
})

export type StateMachineAliasList = Static<typeof StateMachineAliasListSchema>

export const ListStateMachineAliasesOutputSchema = Type.Object(
  {
    stateMachineAliases: Type.Intersect([
      StateMachineAliasListSchema,
      Type.Any({ description: 'Aliases for the state machine.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
      ]),
    ),
  },
  { ref: 'ListStateMachineAliasesOutput' },
)

export type ListStateMachineAliasesOutput = Static<typeof ListStateMachineAliasesOutputSchema>

export const ListStateMachineAliasesInputSchema = Type.Object(
  {
    stateMachineArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the state machine for which you want to list aliases.</p> <p>If you specify a state machine version ARN, this API returns a list of aliases for that version.</p>',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description:
            '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListStateMachineAliasesInput' },
)

export type ListStateMachineAliasesInput = Static<typeof ListStateMachineAliasesInputSchema>

export const StateMachineVersionListItemSchema = Type.Object(
  {
    stateMachineVersionArn: Type.Intersect([
      LongArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) that identifies a state machine version. The version ARN is a combination of state machine ARN and the version number separated by a colon (:). For example, <code>stateMachineARN:1</code>.',
      }),
    ]),
    creationDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The creation date of a state machine version.' }),
    ]),
  },
  {
    ref: 'StateMachineVersionListItem',
    description: 'Contains details about a specific state machine version.',
  },
)

export type StateMachineVersionListItem = Static<typeof StateMachineVersionListItemSchema>

export const StateMachineVersionListSchema = Type.Array(StateMachineVersionListItemSchema, {
  ref: 'StateMachineVersionList',
})

export type StateMachineVersionList = Static<typeof StateMachineVersionListSchema>

export const ListStateMachineVersionsOutputSchema = Type.Object(
  {
    stateMachineVersions: Type.Intersect([
      StateMachineVersionListSchema,
      Type.Any({ description: 'Versions for the state machine.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
      ]),
    ),
  },
  { ref: 'ListStateMachineVersionsOutput' },
)

export type ListStateMachineVersionsOutput = Static<typeof ListStateMachineVersionsOutputSchema>

export const ListStateMachineVersionsInputSchema = Type.Object(
  {
    stateMachineArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the state machine.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description:
            '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListStateMachineVersionsInput' },
)

export type ListStateMachineVersionsInput = Static<typeof ListStateMachineVersionsInputSchema>

export const StateMachineListItemSchema = Type.Object(
  {
    stateMachineArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) that identifies the state machine.',
      }),
    ]),
    name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          '<p>The name of the state machine.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
      }),
    ]),
    type: Type.Intersect([StateMachineTypeSchema, Type.Any({ description: '<p/>' })]),
    creationDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the state machine is created.' }),
    ]),
  },
  { ref: 'StateMachineListItem', description: 'Contains details about the state machine.' },
)

export type StateMachineListItem = Static<typeof StateMachineListItemSchema>

export const StateMachineListSchema = Type.Array(StateMachineListItemSchema, {
  ref: 'StateMachineList',
})

export type StateMachineList = Static<typeof StateMachineListSchema>

export const ListStateMachinesOutputSchema = Type.Object(
  {
    stateMachines: StateMachineListSchema,
    nextToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
      ]),
    ),
  },
  { ref: 'ListStateMachinesOutput' },
)

export type ListStateMachinesOutput = Static<typeof ListStateMachinesOutputSchema>

export const ListStateMachinesInputSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description:
            '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
      ]),
    ),
  },
  { ref: 'ListStateMachinesInput' },
)

export type ListStateMachinesInput = Static<typeof ListStateMachinesInputSchema>

export const ListTagsForResourceOutputSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'An array of tags associated with the resource.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceOutput' },
)

export type ListTagsForResourceOutput = Static<typeof ListTagsForResourceOutputSchema>

export const ListTagsForResourceInputSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) for the Step Functions state machine or activity.',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceInput' },
)

export type ListTagsForResourceInput = Static<typeof ListTagsForResourceInputSchema>

export const PublishStateMachineVersionOutputSchema = Type.Object(
  {
    creationDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the version was created.' }),
    ]),
    stateMachineVersionArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) (ARN) that identifies the state machine version.',
      }),
    ]),
  },
  { ref: 'PublishStateMachineVersionOutput' },
)

export type PublishStateMachineVersionOutput = Static<typeof PublishStateMachineVersionOutputSchema>

export const PublishStateMachineVersionInputSchema = Type.Object(
  {
    stateMachineArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the state machine.' }),
    ]),
    revisionId: Type.Optional(
      Type.Intersect([
        RevisionIdSchema,
        Type.Any({
          description:
            "<p>Only publish the state machine version if the current state machine's revision ID matches the specified ID.</p> <p>Use this option to avoid publishing a version if the state machine changed since you last updated it. If the specified revision ID doesn't match the state machine's current revision ID, the API returns <code>ConflictException</code>.</p> <note> <p>To specify an initial revision ID for a state machine with no revision ID assigned, specify the string <code>INITIAL</code> for the <code>revisionId</code> parameter. For example, you can specify a <code>revisionID</code> of <code>INITIAL</code> when you create a state machine using the <a>CreateStateMachine</a> API action.</p> </note>",
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        VersionDescriptionSchema,
        Type.Any({ description: 'An optional description of the state machine version.' }),
      ]),
    ),
  },
  { ref: 'PublishStateMachineVersionInput' },
)

export type PublishStateMachineVersionInput = Static<typeof PublishStateMachineVersionInputSchema>

export const SendTaskFailureOutputSchema = Type.Object({}, { ref: 'SendTaskFailureOutput' })

export type SendTaskFailureOutput = Static<typeof SendTaskFailureOutputSchema>

export const SendTaskFailureInputSchema = Type.Object(
  {
    taskToken: Type.Intersect([
      TaskTokenSchema,
      Type.Any({
        description:
          'The token that represents this task. Task tokens are generated by Step Functions when tasks are assigned to a worker, or in the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/input-output-contextobject.html">context object</a> when a workflow enters a task state. See <a>GetActivityTaskOutput$taskToken</a>.',
      }),
    ]),
    error: Type.Optional(
      Type.Intersect([
        SensitiveErrorSchema,
        Type.Any({ description: 'The error code of the failure.' }),
      ]),
    ),
    cause: Type.Optional(
      Type.Intersect([
        SensitiveCauseSchema,
        Type.Any({ description: 'A more detailed explanation of the cause of the failure.' }),
      ]),
    ),
  },
  { ref: 'SendTaskFailureInput' },
)

export type SendTaskFailureInput = Static<typeof SendTaskFailureInputSchema>

export const TaskDoesNotExistSchema = Type.Any({ ref: 'TaskDoesNotExist' })

export type TaskDoesNotExist = Static<typeof TaskDoesNotExistSchema>

export const TaskTimedOutSchema = Type.Any({ ref: 'TaskTimedOut' })

export type TaskTimedOut = Static<typeof TaskTimedOutSchema>

export const SendTaskHeartbeatOutputSchema = Type.Object({}, { ref: 'SendTaskHeartbeatOutput' })

export type SendTaskHeartbeatOutput = Static<typeof SendTaskHeartbeatOutputSchema>

export const SendTaskHeartbeatInputSchema = Type.Object(
  {
    taskToken: Type.Intersect([
      TaskTokenSchema,
      Type.Any({
        description:
          'The token that represents this task. Task tokens are generated by Step Functions when tasks are assigned to a worker, or in the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/input-output-contextobject.html">context object</a> when a workflow enters a task state. See <a>GetActivityTaskOutput$taskToken</a>.',
      }),
    ]),
  },
  { ref: 'SendTaskHeartbeatInput' },
)

export type SendTaskHeartbeatInput = Static<typeof SendTaskHeartbeatInputSchema>

export const SendTaskSuccessOutputSchema = Type.Object({}, { ref: 'SendTaskSuccessOutput' })

export type SendTaskSuccessOutput = Static<typeof SendTaskSuccessOutputSchema>

export const SendTaskSuccessInputSchema = Type.Object(
  {
    taskToken: Type.Intersect([
      TaskTokenSchema,
      Type.Any({
        description:
          'The token that represents this task. Task tokens are generated by Step Functions when tasks are assigned to a worker, or in the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/input-output-contextobject.html">context object</a> when a workflow enters a task state. See <a>GetActivityTaskOutput$taskToken</a>.',
      }),
    ]),
    output: Type.Intersect([
      SensitiveDataSchema,
      Type.Any({
        description:
          'The JSON output of the task. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
      }),
    ]),
  },
  { ref: 'SendTaskSuccessInput' },
)

export type SendTaskSuccessInput = Static<typeof SendTaskSuccessInputSchema>

export const InvalidOutputSchema = Type.Any({ ref: 'InvalidOutput' })

export type InvalidOutput = Static<typeof InvalidOutputSchema>

export const StartExecutionOutputSchema = Type.Object(
  {
    executionArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) that identifies the execution.' }),
    ]),
    startDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the execution is started.' }),
    ]),
  },
  { ref: 'StartExecutionOutput' },
)

export type StartExecutionOutput = Static<typeof StartExecutionOutputSchema>

export const StartExecutionInputSchema = Type.Object(
  {
    stateMachineArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          "<p>The Amazon Resource Name (ARN) of the state machine to execute.</p> <p>The <code>stateMachineArn</code> parameter accepts one of the following inputs:</p> <ul> <li> <p> <b>An unqualified state machine ARN</b> – Refers to a state machine ARN that isn't qualified with a version or alias ARN. The following is an example of an unqualified state machine ARN.</p> <p> <code>arn:&lt;partition&gt;:states:&lt;region&gt;:&lt;account-id&gt;:stateMachine:&lt;myStateMachine&gt;</code> </p> <p>Step Functions doesn't associate state machine executions that you start with an unqualified ARN with a version. This is true even if that version uses the same revision that the execution used.</p> </li> <li> <p> <b>A state machine version ARN</b> – Refers to a version ARN, which is a combination of state machine ARN and the version number separated by a colon (:). The following is an example of the ARN for version 10. </p> <p> <code>arn:&lt;partition&gt;:states:&lt;region&gt;:&lt;account-id&gt;:stateMachine:&lt;myStateMachine&gt;:10</code> </p> <p>Step Functions doesn't associate executions that you start with a version ARN with any aliases that point to that version.</p> </li> <li> <p> <b>A state machine alias ARN</b> – Refers to an alias ARN, which is a combination of state machine ARN and the alias name separated by a colon (:). The following is an example of the ARN for an alias named <code>PROD</code>.</p> <p> <code>arn:&lt;partition&gt;:states:&lt;region&gt;:&lt;account-id&gt;:stateMachine:&lt;myStateMachine:PROD&gt;</code> </p> <p>Step Functions associates executions that you start with an alias ARN with that alias and the state machine version used for that execution.</p> </li> </ul>",
      }),
    ]),
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            '<p>Optional name of the execution. This name must be unique for your Amazon Web Services account, Region, and state machine for 90 days. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/limits.html#service-limits-state-machine-executions"> Limits Related to State Machine Executions</a> in the <i>Step Functions Developer Guide</i>.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
        }),
      ]),
    ),
    input: Type.Optional(
      Type.Intersect([
        SensitiveDataSchema,
        Type.Any({
          description:
            '<p>The string that contains the JSON input data for the execution, for example:</p> <p> <code>"input": "{\\"first_name\\" : \\"test\\"}"</code> </p> <note> <p>If you don\'t include any JSON input data, you still must include the two braces, for example: <code>"input": "{}"</code> </p> </note> <p>Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.</p>',
        }),
      ]),
    ),
    traceHeader: Type.Optional(
      Type.Intersect([
        TraceHeaderSchema,
        Type.Any({
          description:
            'Passes the X-Ray trace header. The trace header can also be passed in the request payload.',
        }),
      ]),
    ),
  },
  { ref: 'StartExecutionInput' },
)

export type StartExecutionInput = Static<typeof StartExecutionInputSchema>

export const ExecutionLimitExceededSchema = Type.Any({ ref: 'ExecutionLimitExceeded' })

export type ExecutionLimitExceeded = Static<typeof ExecutionLimitExceededSchema>

export const ExecutionAlreadyExistsSchema = Type.Any({ ref: 'ExecutionAlreadyExists' })

export type ExecutionAlreadyExists = Static<typeof ExecutionAlreadyExistsSchema>

export const InvalidExecutionInputSchema = Type.Any({ ref: 'InvalidExecutionInput' })

export type InvalidExecutionInput = Static<typeof InvalidExecutionInputSchema>

export const SyncExecutionStatusSchema = Type.Union(
  [Type.Literal('SUCCEEDED'), Type.Literal('FAILED'), Type.Literal('TIMED_OUT')],
  { ref: 'SyncExecutionStatus' },
)

export type SyncExecutionStatus = Static<typeof SyncExecutionStatusSchema>

export const BilledMemoryUsedSchema = Type.Integer({ ref: 'BilledMemoryUsed', minimum: 0 })

export type BilledMemoryUsed = Static<typeof BilledMemoryUsedSchema>

export const BilledDurationSchema = Type.Integer({ ref: 'BilledDuration', minimum: 0 })

export type BilledDuration = Static<typeof BilledDurationSchema>

export const BillingDetailsSchema = Type.Object(
  {
    billedMemoryUsedInMB: Type.Optional(
      Type.Intersect([
        BilledMemoryUsedSchema,
        Type.Any({ description: 'Billed memory consumption of your workflow, in MB.' }),
      ]),
    ),
    billedDurationInMilliseconds: Type.Optional(
      Type.Intersect([
        BilledDurationSchema,
        Type.Any({ description: 'Billed duration of your workflow, in milliseconds.' }),
      ]),
    ),
  },
  { ref: 'BillingDetails', description: 'An object that describes workflow billing details.' },
)

export type BillingDetails = Static<typeof BillingDetailsSchema>

export const StartSyncExecutionOutputSchema = Type.Object(
  {
    executionArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) that identifies the execution.' }),
    ]),
    stateMachineArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) that identifies the state machine.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the execution.' })]),
    ),
    startDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the execution is started.' }),
    ]),
    stopDate: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'If the execution has already ended, the date the execution stopped.',
      }),
    ]),
    status: Type.Intersect([
      SyncExecutionStatusSchema,
      Type.Any({ description: 'The current status of the execution.' }),
    ]),
    error: Type.Optional(
      Type.Intersect([
        SensitiveErrorSchema,
        Type.Any({ description: 'The error code of the failure.' }),
      ]),
    ),
    cause: Type.Optional(
      Type.Intersect([
        SensitiveCauseSchema,
        Type.Any({ description: 'A more detailed explanation of the cause of the failure.' }),
      ]),
    ),
    input: Type.Optional(
      Type.Intersect([
        SensitiveDataSchema,
        Type.Any({
          description:
            'The string that contains the JSON input data of the execution. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
        }),
      ]),
    ),
    inputDetails: Type.Optional(CloudWatchEventsExecutionDataDetailsSchema),
    output: Type.Optional(
      Type.Intersect([
        SensitiveDataSchema,
        Type.Any({
          description:
            '<p>The JSON output data of the execution. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.</p> <note> <p>This field is set only if the execution succeeds. If the execution fails, this field is null.</p> </note>',
        }),
      ]),
    ),
    outputDetails: Type.Optional(CloudWatchEventsExecutionDataDetailsSchema),
    traceHeader: Type.Optional(
      Type.Intersect([
        TraceHeaderSchema,
        Type.Any({ description: 'The X-Ray trace header that was passed to the execution.' }),
      ]),
    ),
    billingDetails: Type.Optional(
      Type.Intersect([
        BillingDetailsSchema,
        Type.Any({
          description:
            'An object that describes workflow billing details, including billed duration and memory use.',
        }),
      ]),
    ),
  },
  { ref: 'StartSyncExecutionOutput' },
)

export type StartSyncExecutionOutput = Static<typeof StartSyncExecutionOutputSchema>

export const StartSyncExecutionInputSchema = Type.Object(
  {
    stateMachineArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the state machine to execute.' }),
    ]),
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the execution.' })]),
    ),
    input: Type.Optional(
      Type.Intersect([
        SensitiveDataSchema,
        Type.Any({
          description:
            '<p>The string that contains the JSON input data for the execution, for example:</p> <p> <code>"input": "{\\"first_name\\" : \\"test\\"}"</code> </p> <note> <p>If you don\'t include any JSON input data, you still must include the two braces, for example: <code>"input": "{}"</code> </p> </note> <p>Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.</p>',
        }),
      ]),
    ),
    traceHeader: Type.Optional(
      Type.Intersect([
        TraceHeaderSchema,
        Type.Any({
          description:
            'Passes the X-Ray trace header. The trace header can also be passed in the request payload.',
        }),
      ]),
    ),
  },
  { ref: 'StartSyncExecutionInput' },
)

export type StartSyncExecutionInput = Static<typeof StartSyncExecutionInputSchema>

export const StopExecutionOutputSchema = Type.Object(
  {
    stopDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the execution is stopped.' }),
    ]),
  },
  { ref: 'StopExecutionOutput' },
)

export type StopExecutionOutput = Static<typeof StopExecutionOutputSchema>

export const StopExecutionInputSchema = Type.Object(
  {
    executionArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the execution to stop.' }),
    ]),
    error: Type.Optional(
      Type.Intersect([
        SensitiveErrorSchema,
        Type.Any({ description: 'The error code of the failure.' }),
      ]),
    ),
    cause: Type.Optional(
      Type.Intersect([
        SensitiveCauseSchema,
        Type.Any({ description: 'A more detailed explanation of the cause of the failure.' }),
      ]),
    ),
  },
  { ref: 'StopExecutionInput' },
)

export type StopExecutionInput = Static<typeof StopExecutionInputSchema>

export const TagResourceOutputSchema = Type.Object({}, { ref: 'TagResourceOutput' })

export type TagResourceOutput = Static<typeof TagResourceOutputSchema>

export const TagResourceInputSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) for the Step Functions state machine or activity.',
      }),
    ]),
    tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          '<p>The list of tags to add to a resource.</p> <p>Tags may only contain Unicode letters, digits, white space, or these symbols: <code>_ . : / = + - @</code>.</p>',
      }),
    ]),
  },
  { ref: 'TagResourceInput' },
)

export type TagResourceInput = Static<typeof TagResourceInputSchema>

export const UntagResourceOutputSchema = Type.Object({}, { ref: 'UntagResourceOutput' })

export type UntagResourceOutput = Static<typeof UntagResourceOutputSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceInputSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) for the Step Functions state machine or activity.',
      }),
    ]),
    tagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'The list of tags to remove from the resource.' }),
    ]),
  },
  { ref: 'UntagResourceInput' },
)

export type UntagResourceInput = Static<typeof UntagResourceInputSchema>

export const UpdateMapRunOutputSchema = Type.Object({}, { ref: 'UpdateMapRunOutput' })

export type UpdateMapRunOutput = Static<typeof UpdateMapRunOutputSchema>

export const UpdateMapRunInputSchema = Type.Object(
  {
    mapRunArn: Type.Intersect([
      LongArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of a Map Run.' }),
    ]),
    maxConcurrency: Type.Optional(
      Type.Intersect([
        MaxConcurrencySchema,
        Type.Any({
          description:
            'The maximum number of child workflow executions that can be specified to run in parallel for the Map Run at the same time.',
        }),
      ]),
    ),
    toleratedFailurePercentage: Type.Optional(
      Type.Intersect([
        ToleratedFailurePercentageSchema,
        Type.Any({
          description: 'The maximum percentage of failed items before the Map Run fails.',
        }),
      ]),
    ),
    toleratedFailureCount: Type.Optional(
      Type.Intersect([
        ToleratedFailureCountSchema,
        Type.Any({ description: 'The maximum number of failed items before the Map Run fails.' }),
      ]),
    ),
  },
  { ref: 'UpdateMapRunInput' },
)

export type UpdateMapRunInput = Static<typeof UpdateMapRunInputSchema>

export const UpdateStateMachineOutputSchema = Type.Object(
  {
    updateDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date and time the state machine was updated.' }),
    ]),
    revisionId: Type.Optional(
      Type.Intersect([
        RevisionIdSchema,
        Type.Any({ description: 'The revision identifier for the updated state machine.' }),
      ]),
    ),
    stateMachineVersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            "<p>The Amazon Resource Name (ARN) of the published state machine version.</p> <p>If the <code>publish</code> parameter isn't set to <code>true</code>, this field returns null.</p>",
        }),
      ]),
    ),
  },
  { ref: 'UpdateStateMachineOutput' },
)

export type UpdateStateMachineOutput = Static<typeof UpdateStateMachineOutputSchema>

export const UpdateStateMachineInputSchema = Type.Object(
  {
    stateMachineArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the state machine.' }),
    ]),
    definition: Type.Optional(
      Type.Intersect([
        DefinitionSchema,
        Type.Any({
          description:
            'The Amazon States Language definition of the state machine. See <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-amazon-states-language.html">Amazon States Language</a>.',
        }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the IAM role of the state machine.',
        }),
      ]),
    ),
    loggingConfiguration: Type.Optional(
      Type.Intersect([
        LoggingConfigurationSchema,
        Type.Any({
          description:
            'Use the <code>LoggingConfiguration</code> data type to set CloudWatch Logs options.',
        }),
      ]),
    ),
    tracingConfiguration: Type.Optional(
      Type.Intersect([
        TracingConfigurationSchema,
        Type.Any({ description: 'Selects whether X-Ray tracing is enabled.' }),
      ]),
    ),
    publish: Type.Optional(
      Type.Intersect([
        PublishSchema,
        Type.Any({
          description:
            'Specifies whether the state machine version is published. The default is <code>false</code>. To publish a version after updating the state machine, set <code>publish</code> to <code>true</code>.',
        }),
      ]),
    ),
    versionDescription: Type.Optional(
      Type.Intersect([
        VersionDescriptionSchema,
        Type.Any({
          description:
            "<p>An optional description of the state machine version to publish.</p> <p>You can only specify the <code>versionDescription</code> parameter if you've set <code>publish</code> to <code>true</code>.</p>",
        }),
      ]),
    ),
  },
  { ref: 'UpdateStateMachineInput' },
)

export type UpdateStateMachineInput = Static<typeof UpdateStateMachineInputSchema>

export const MissingRequiredParameterSchema = Type.Any({ ref: 'MissingRequiredParameter' })

export type MissingRequiredParameter = Static<typeof MissingRequiredParameterSchema>

export const UpdateStateMachineAliasOutputSchema = Type.Object(
  {
    updateDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date and time the state machine alias was updated.' }),
    ]),
  },
  { ref: 'UpdateStateMachineAliasOutput' },
)

export type UpdateStateMachineAliasOutput = Static<typeof UpdateStateMachineAliasOutputSchema>

export const UpdateStateMachineAliasInputSchema = Type.Object(
  {
    stateMachineAliasArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the state machine alias.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        AliasDescriptionSchema,
        Type.Any({ description: 'A description of the state machine alias.' }),
      ]),
    ),
    routingConfiguration: Type.Optional(
      Type.Intersect([
        RoutingConfigurationListSchema,
        Type.Any({
          description:
            '<p>The routing configuration of the state machine alias.</p> <p>An array of <code>RoutingConfig</code> objects that specifies up to two state machine versions that the alias starts executions for.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateStateMachineAliasInput' },
)

export type UpdateStateMachineAliasInput = Static<typeof UpdateStateMachineAliasInputSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
