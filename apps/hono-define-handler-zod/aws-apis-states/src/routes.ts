import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ArnSchema = z.string().min(1).max(256)

export type Arn = z.infer<typeof ArnSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const CreateActivityOutputSchema = z.object({
  activityArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) that identifies the created activity.',
      }),
  ),
  creationDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date the activity is created.' }),
  ),
})

export type CreateActivityOutput = z.infer<typeof CreateActivityOutputSchema>

export const NameSchema = z.string().min(1).max(80)

export type Name = z.infer<typeof NameSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    key: z
      .intersection(TagKeySchema, z.any().meta({ description: 'The key of a tag.' }))
      .exactOptional(),
    value: z
      .intersection(TagValueSchema, z.any().meta({ description: 'The value of a tag.' }))
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Tags are key-value pairs that can be associated with Step Functions state machines and activities.</p> <p>An array of key-value pairs. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the <i>Amazon Web Services Billing and Cost Management User Guide</i>, and <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_iam-tags.html">Controlling Access Using IAM Tags</a>.</p> <p>Tags may only contain Unicode letters, digits, white space, or these symbols: <code>_ . : / = + - @</code>.</p>',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema)

export type TagList = z.infer<typeof TagListSchema>

export const CreateActivityInputSchema = z.object({
  name: z.intersection(
    NameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the activity to create. This name must be unique for your Amazon Web Services account and region for 90 days. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/limits.html#service-limits-state-machine-executions"> Limits Related to State Machine Executions</a> in the <i>Step Functions Developer Guide</i>.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
      }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The list of tags to add to a resource.</p> <p>An array of key-value pairs. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the <i>Amazon Web Services Billing and Cost Management User Guide</i>, and <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_iam-tags.html">Controlling Access Using IAM Tags</a>.</p> <p>Tags may only contain Unicode letters, digits, white space, or these symbols: <code>_ . : / = + - @</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateActivityInput = z.infer<typeof CreateActivityInputSchema>

export const ActivityLimitExceededSchema = z.any()

export type ActivityLimitExceeded = z.infer<typeof ActivityLimitExceededSchema>

export const InvalidNameSchema = z.any()

export type InvalidName = z.infer<typeof InvalidNameSchema>

export const TooManyTagsSchema = z.any()

export type TooManyTags = z.infer<typeof TooManyTagsSchema>

export const CreateStateMachineOutputSchema = z.object({
  stateMachineArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) that identifies the created state machine.',
      }),
  ),
  creationDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date the state machine is created.' }),
  ),
  stateMachineVersionArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) that identifies the created state machine version. If you do not set the <code>publish</code> parameter to <code>true</code>, this field returns null value.',
        }),
    )
    .exactOptional(),
})

export type CreateStateMachineOutput = z.infer<typeof CreateStateMachineOutputSchema>

export const DefinitionSchema = z.string().min(1).max(1048576)

export type Definition = z.infer<typeof DefinitionSchema>

export const StateMachineTypeSchema = z.enum(['STANDARD', 'EXPRESS'])

export type StateMachineType = z.infer<typeof StateMachineTypeSchema>

export const LogLevelSchema = z.enum(['ALL', 'ERROR', 'FATAL', 'OFF'])

export type LogLevel = z.infer<typeof LogLevelSchema>

export const IncludeExecutionDataSchema = z.boolean()

export type IncludeExecutionData = z.infer<typeof IncludeExecutionDataSchema>

export const CloudWatchLogsLogGroupSchema = z
  .object({
    logGroupArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the the CloudWatch log group to which you want your logs emitted to. The ARN must end with <code>:*</code> ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type CloudWatchLogsLogGroup = z.infer<typeof CloudWatchLogsLogGroupSchema>

export const LogDestinationSchema = z
  .object({
    cloudWatchLogsLogGroup: z
      .intersection(
        CloudWatchLogsLogGroupSchema,
        z
          .any()
          .meta({
            description:
              'An object describing a CloudWatch log group. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-logs-loggroup.html">AWS::Logs::LogGroup</a> in the CloudFormation User Guide.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type LogDestination = z.infer<typeof LogDestinationSchema>

export const LogDestinationListSchema = z.array(LogDestinationSchema)

export type LogDestinationList = z.infer<typeof LogDestinationListSchema>

export const LoggingConfigurationSchema = z
  .object({
    level: z
      .intersection(
        LogLevelSchema,
        z
          .any()
          .meta({ description: 'Defines which category of execution history events are logged.' }),
      )
      .exactOptional(),
    includeExecutionData: z
      .intersection(
        IncludeExecutionDataSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether execution data is included in your log. When set to <code>false</code>, data is excluded.',
          }),
      )
      .exactOptional(),
    destinations: z
      .intersection(
        LogDestinationListSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects that describes where your execution history events will be logged. Limited to size 1. Required, if your log level is not set to <code>OFF</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The <code>LoggingConfiguration</code> data type is used to set CloudWatch Logs options.',
  })

export type LoggingConfiguration = z.infer<typeof LoggingConfigurationSchema>

export const EnabledSchema = z.boolean()

export type Enabled = z.infer<typeof EnabledSchema>

export const TracingConfigurationSchema = z
  .object({
    enabled: z
      .intersection(
        EnabledSchema,
        z.any().meta({ description: 'When set to <code>true</code>, X-Ray tracing is enabled.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Selects whether or not the state machine's X-Ray tracing is enabled. Default is <code>false</code> ",
  })

export type TracingConfiguration = z.infer<typeof TracingConfigurationSchema>

export const PublishSchema = z.boolean()

export type Publish = z.infer<typeof PublishSchema>

export const VersionDescriptionSchema = z.string().max(256)

export type VersionDescription = z.infer<typeof VersionDescriptionSchema>

export const CreateStateMachineInputSchema = z.object({
  name: z.intersection(
    NameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the state machine. </p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
      }),
  ),
  definition: z.intersection(
    DefinitionSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon States Language definition of the state machine. See <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-amazon-states-language.html">Amazon States Language</a>.',
      }),
  ),
  roleArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM role to use for this state machine.',
      }),
  ),
  type: z
    .intersection(
      StateMachineTypeSchema,
      z
        .any()
        .meta({
          description:
            'Determines whether a Standard or Express state machine is created. The default is <code>STANDARD</code>. You cannot update the <code>type</code> of a state machine once it has been created.',
        }),
    )
    .exactOptional(),
  loggingConfiguration: z
    .intersection(
      LoggingConfigurationSchema,
      z
        .any()
        .meta({
          description:
            '<p>Defines what execution history events are logged and where they are logged.</p> <note> <p>By default, the <code>level</code> is set to <code>OFF</code>. For more information see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/cloudwatch-log-level.html">Log Levels</a> in the Step Functions User Guide.</p> </note>',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Tags to be added when creating a state machine.</p> <p>An array of key-value pairs. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the <i>Amazon Web Services Billing and Cost Management User Guide</i>, and <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_iam-tags.html">Controlling Access Using IAM Tags</a>.</p> <p>Tags may only contain Unicode letters, digits, white space, or these symbols: <code>_ . : / = + - @</code>.</p>',
        }),
    )
    .exactOptional(),
  tracingConfiguration: z
    .intersection(
      TracingConfigurationSchema,
      z.any().meta({ description: 'Selects whether X-Ray tracing is enabled.' }),
    )
    .exactOptional(),
  publish: z
    .intersection(
      PublishSchema,
      z
        .any()
        .meta({
          description:
            'Set to <code>true</code> to publish the first version of the state machine during creation. The default is <code>false</code>.',
        }),
    )
    .exactOptional(),
  versionDescription: z
    .intersection(
      VersionDescriptionSchema,
      z
        .any()
        .meta({
          description:
            'Sets description about the state machine version. You can only set the description if the <code>publish</code> parameter is set to <code>true</code>. Otherwise, if you set <code>versionDescription</code>, but <code>publish</code> to <code>false</code>, this API action throws <code>ValidationException</code>.',
        }),
    )
    .exactOptional(),
})

export type CreateStateMachineInput = z.infer<typeof CreateStateMachineInputSchema>

export const InvalidArnSchema = z.any()

export type InvalidArn = z.infer<typeof InvalidArnSchema>

export const InvalidDefinitionSchema = z.any()

export type InvalidDefinition = z.infer<typeof InvalidDefinitionSchema>

export const InvalidLoggingConfigurationSchema = z.any()

export type InvalidLoggingConfiguration = z.infer<typeof InvalidLoggingConfigurationSchema>

export const InvalidTracingConfigurationSchema = z.any()

export type InvalidTracingConfiguration = z.infer<typeof InvalidTracingConfigurationSchema>

export const StateMachineAlreadyExistsSchema = z.any()

export type StateMachineAlreadyExists = z.infer<typeof StateMachineAlreadyExistsSchema>

export const StateMachineDeletingSchema = z.any()

export type StateMachineDeleting = z.infer<typeof StateMachineDeletingSchema>

export const StateMachineLimitExceededSchema = z.any()

export type StateMachineLimitExceeded = z.infer<typeof StateMachineLimitExceededSchema>

export const StateMachineTypeNotSupportedSchema = z.any()

export type StateMachineTypeNotSupported = z.infer<typeof StateMachineTypeNotSupportedSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const CreateStateMachineAliasOutputSchema = z.object({
  stateMachineAliasArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) that identifies the created state machine alias.',
      }),
  ),
  creationDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date the state machine alias was created.' }),
  ),
})

export type CreateStateMachineAliasOutput = z.infer<typeof CreateStateMachineAliasOutputSchema>

export const AliasDescriptionSchema = z.string().max(256)

export type AliasDescription = z.infer<typeof AliasDescriptionSchema>

export const CharacterRestrictedNameSchema = z
  .string()
  .regex(/^(?=.*[a-zA-Z_\-\.])[a-zA-Z0-9_\-\.]+$/)
  .min(1)
  .max(80)

export type CharacterRestrictedName = z.infer<typeof CharacterRestrictedNameSchema>

export const VersionWeightSchema = z.int().min(0).max(100)

export type VersionWeight = z.infer<typeof VersionWeightSchema>

export const RoutingConfigurationListItemSchema = z
  .object({
    stateMachineVersionArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) that identifies one or two state machine versions defined in the routing configuration.</p> <p>If you specify the ARN of a second version, it must belong to the same state machine as the first version.</p>',
        }),
    ),
    weight: z.intersection(
      VersionWeightSchema,
      z
        .any()
        .meta({
          description:
            'The percentage of traffic you want to route to the second state machine version. The sum of the weights in the routing configuration must be equal to 100.',
        }),
    ),
  })
  .meta({
    description:
      'Contains details about the routing configuration of a state machine alias. In a routing configuration, you define an array of objects that specify up to two state machine versions. You also specify the percentage of traffic to be routed to each version.',
  })

export type RoutingConfigurationListItem = z.infer<typeof RoutingConfigurationListItemSchema>

export const RoutingConfigurationListSchema = z
  .array(RoutingConfigurationListItemSchema)
  .min(1)
  .max(2)

export type RoutingConfigurationList = z.infer<typeof RoutingConfigurationListSchema>

export const CreateStateMachineAliasInputSchema = z.object({
  description: z
    .intersection(
      AliasDescriptionSchema,
      z.any().meta({ description: 'A description for the state machine alias.' }),
    )
    .exactOptional(),
  name: z.intersection(
    CharacterRestrictedNameSchema,
    z
      .any()
      .meta({
        description:
          "<p>The name of the state machine alias.</p> <p>To avoid conflict with version ARNs, don't use an integer in the name of the alias.</p>",
      }),
  ),
  routingConfiguration: z.intersection(
    RoutingConfigurationListSchema,
    z
      .any()
      .meta({
        description:
          'The routing configuration of a state machine alias. The routing configuration shifts execution traffic between two state machine versions. <code>routingConfiguration</code> contains an array of <code>RoutingConfig</code> objects that specify up to two state machine versions. Step Functions then randomly choses which version to run an execution with based on the weight assigned to each <code>RoutingConfig</code>.',
      }),
  ),
})

export type CreateStateMachineAliasInput = z.infer<typeof CreateStateMachineAliasInputSchema>

export const ResourceNotFoundSchema = z.any()

export type ResourceNotFound = z.infer<typeof ResourceNotFoundSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const DeleteActivityOutputSchema = z.object({})

export type DeleteActivityOutput = z.infer<typeof DeleteActivityOutputSchema>

export const DeleteActivityInputSchema = z.object({
  activityArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the activity to delete.' }),
  ),
})

export type DeleteActivityInput = z.infer<typeof DeleteActivityInputSchema>

export const DeleteStateMachineOutputSchema = z.object({})

export type DeleteStateMachineOutput = z.infer<typeof DeleteStateMachineOutputSchema>

export const DeleteStateMachineInputSchema = z.object({
  stateMachineArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the state machine to delete.' }),
  ),
})

export type DeleteStateMachineInput = z.infer<typeof DeleteStateMachineInputSchema>

export const DeleteStateMachineAliasOutputSchema = z.object({})

export type DeleteStateMachineAliasOutput = z.infer<typeof DeleteStateMachineAliasOutputSchema>

export const DeleteStateMachineAliasInputSchema = z.object({
  stateMachineAliasArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the state machine alias to delete.',
      }),
  ),
})

export type DeleteStateMachineAliasInput = z.infer<typeof DeleteStateMachineAliasInputSchema>

export const DeleteStateMachineVersionOutputSchema = z.object({})

export type DeleteStateMachineVersionOutput = z.infer<typeof DeleteStateMachineVersionOutputSchema>

export const LongArnSchema = z.string().min(1).max(2000)

export type LongArn = z.infer<typeof LongArnSchema>

export const DeleteStateMachineVersionInputSchema = z.object({
  stateMachineVersionArn: z.intersection(
    LongArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the state machine version to delete.',
      }),
  ),
})

export type DeleteStateMachineVersionInput = z.infer<typeof DeleteStateMachineVersionInputSchema>

export const DescribeActivityOutputSchema = z.object({
  activityArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) that identifies the activity.' }),
  ),
  name: z.intersection(
    NameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the activity.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
      }),
  ),
  creationDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date the activity is created.' }),
  ),
})

export type DescribeActivityOutput = z.infer<typeof DescribeActivityOutputSchema>

export const DescribeActivityInputSchema = z.object({
  activityArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the activity to describe.' }),
  ),
})

export type DescribeActivityInput = z.infer<typeof DescribeActivityInputSchema>

export const ActivityDoesNotExistSchema = z.any()

export type ActivityDoesNotExist = z.infer<typeof ActivityDoesNotExistSchema>

export const ExecutionStatusSchema = z.enum([
  'RUNNING',
  'SUCCEEDED',
  'FAILED',
  'TIMED_OUT',
  'ABORTED',
])

export type ExecutionStatus = z.infer<typeof ExecutionStatusSchema>

export const SensitiveDataSchema = z.string().max(262144)

export type SensitiveData = z.infer<typeof SensitiveDataSchema>

export const IncludedDetailsSchema = z.boolean()

export type IncludedDetails = z.infer<typeof IncludedDetailsSchema>

export const CloudWatchEventsExecutionDataDetailsSchema = z
  .object({
    included: z
      .intersection(
        IncludedDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether input or output was included in the response. Always <code>true</code> for API calls. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides details about execution input or output.' })

export type CloudWatchEventsExecutionDataDetails = z.infer<
  typeof CloudWatchEventsExecutionDataDetailsSchema
>

export const TraceHeaderSchema = z
  .string()
  .regex(/\p{ASCII}*/u)
  .min(0)
  .max(256)

export type TraceHeader = z.infer<typeof TraceHeaderSchema>

export const SensitiveErrorSchema = z.string().min(0).max(256)

export type SensitiveError = z.infer<typeof SensitiveErrorSchema>

export const SensitiveCauseSchema = z.string().min(0).max(32768)

export type SensitiveCause = z.infer<typeof SensitiveCauseSchema>

export const DescribeExecutionOutputSchema = z.object({
  executionArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) that identifies the execution.' }),
  ),
  stateMachineArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the executed stated machine.' }),
  ),
  name: z
    .intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the execution.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
        }),
    )
    .exactOptional(),
  status: z.intersection(
    ExecutionStatusSchema,
    z.any().meta({ description: 'The current status of the execution.' }),
  ),
  startDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date the execution is started.' }),
  ),
  stopDate: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'If the execution ended, the date the execution stopped.' }),
    )
    .exactOptional(),
  input: z
    .intersection(
      SensitiveDataSchema,
      z
        .any()
        .meta({
          description:
            'The string that contains the JSON input data of the execution. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
        }),
    )
    .exactOptional(),
  inputDetails: CloudWatchEventsExecutionDataDetailsSchema.exactOptional(),
  output: z
    .intersection(
      SensitiveDataSchema,
      z
        .any()
        .meta({
          description:
            '<p>The JSON output data of the execution. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.</p> <note> <p>This field is set only if the execution succeeds. If the execution fails, this field is null.</p> </note>',
        }),
    )
    .exactOptional(),
  outputDetails: CloudWatchEventsExecutionDataDetailsSchema.exactOptional(),
  traceHeader: z
    .intersection(
      TraceHeaderSchema,
      z.any().meta({ description: 'The X-Ray trace header that was passed to the execution.' }),
    )
    .exactOptional(),
  mapRunArn: z
    .intersection(
      LongArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) that identifies a Map Run, which dispatched this execution.',
        }),
    )
    .exactOptional(),
  error: z
    .intersection(
      SensitiveErrorSchema,
      z.any().meta({ description: 'The error string if the state machine execution failed.' }),
    )
    .exactOptional(),
  cause: z
    .intersection(
      SensitiveCauseSchema,
      z.any().meta({ description: 'The cause string if the state machine execution failed.' }),
    )
    .exactOptional(),
  stateMachineVersionArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the state machine version associated with the execution. The version ARN is a combination of state machine ARN and the version number separated by a colon (:). For example, <code>stateMachineARN:1</code>.</p> <p>If you start an execution from a <code>StartExecution</code> request without specifying a state machine version or alias ARN, Step Functions returns a null value.</p>',
        }),
    )
    .exactOptional(),
  stateMachineAliasArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the state machine alias associated with the execution. The alias ARN is a combination of state machine ARN and the alias name separated by a colon (:). For example, <code>stateMachineARN:PROD</code>.</p> <p>If you start an execution from a <code>StartExecution</code> request with a state machine version ARN, this field will be null.</p>',
        }),
    )
    .exactOptional(),
})

export type DescribeExecutionOutput = z.infer<typeof DescribeExecutionOutputSchema>

export const DescribeExecutionInputSchema = z.object({
  executionArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the execution to describe.' }),
  ),
})

export type DescribeExecutionInput = z.infer<typeof DescribeExecutionInputSchema>

export const ExecutionDoesNotExistSchema = z.any()

export type ExecutionDoesNotExist = z.infer<typeof ExecutionDoesNotExistSchema>

export const MapRunStatusSchema = z.enum(['RUNNING', 'SUCCEEDED', 'FAILED', 'ABORTED'])

export type MapRunStatus = z.infer<typeof MapRunStatusSchema>

export const MaxConcurrencySchema = z.int().min(0)

export type MaxConcurrency = z.infer<typeof MaxConcurrencySchema>

export const ToleratedFailurePercentageSchema = z.float32().min(0).max(100)

export type ToleratedFailurePercentage = z.infer<typeof ToleratedFailurePercentageSchema>

export const ToleratedFailureCountSchema = z.int().min(0)

export type ToleratedFailureCount = z.infer<typeof ToleratedFailureCountSchema>

export const UnsignedLongSchema = z.int().min(0)

export type UnsignedLong = z.infer<typeof UnsignedLongSchema>

export const MapRunItemCountsSchema = z
  .object({
    pending: z.intersection(
      UnsignedLongSchema,
      z
        .any()
        .meta({
          description:
            "The total number of items to process in child workflow executions that haven't started running yet.",
        }),
    ),
    running: z.intersection(
      UnsignedLongSchema,
      z
        .any()
        .meta({
          description:
            'The total number of items being processed in child workflow executions that are currently in-progress.',
        }),
    ),
    succeeded: z.intersection(
      UnsignedLongSchema,
      z
        .any()
        .meta({
          description:
            'The total number of items processed in child workflow executions that have completed successfully.',
        }),
    ),
    failed: z.intersection(
      UnsignedLongSchema,
      z
        .any()
        .meta({
          description:
            'The total number of items processed in child workflow executions that have failed.',
        }),
    ),
    timedOut: z.intersection(
      UnsignedLongSchema,
      z
        .any()
        .meta({
          description:
            'The total number of items processed in child workflow executions that have timed out.',
        }),
    ),
    aborted: z.intersection(
      UnsignedLongSchema,
      z
        .any()
        .meta({
          description:
            'The total number of items processed in child workflow executions that were either stopped by the user or by Step Functions, because the Map Run failed.',
        }),
    ),
    total: z.intersection(
      UnsignedLongSchema,
      z
        .any()
        .meta({
          description:
            'The total number of items processed in all the child workflow executions started by a Map Run.',
        }),
    ),
    resultsWritten: z.intersection(
      UnsignedLongSchema,
      z
        .any()
        .meta({
          description:
            'Returns the count of items whose results were written by <code>ResultWriter</code>. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/input-output-resultwriter.html">ResultWriter</a> in the <i>Step Functions Developer Guide</i>.',
        }),
    ),
  })
  .meta({
    description:
      'Contains details about items that were processed in all of the child workflow executions that were started by a Map Run.',
  })

export type MapRunItemCounts = z.infer<typeof MapRunItemCountsSchema>

export const MapRunExecutionCountsSchema = z
  .object({
    pending: z.intersection(
      UnsignedLongSchema,
      z
        .any()
        .meta({
          description:
            "The total number of child workflow executions that were started by a Map Run, but haven't started executing yet. ",
        }),
    ),
    running: z.intersection(
      UnsignedLongSchema,
      z
        .any()
        .meta({
          description:
            'The total number of child workflow executions that were started by a Map Run and are currently in-progress.',
        }),
    ),
    succeeded: z.intersection(
      UnsignedLongSchema,
      z
        .any()
        .meta({
          description:
            'The total number of child workflow executions that were started by a Map Run and have completed successfully.',
        }),
    ),
    failed: z.intersection(
      UnsignedLongSchema,
      z
        .any()
        .meta({
          description:
            'The total number of child workflow executions that were started by a Map Run, but have failed.',
        }),
    ),
    timedOut: z.intersection(
      UnsignedLongSchema,
      z
        .any()
        .meta({
          description:
            'The total number of child workflow executions that were started by a Map Run and have timed out.',
        }),
    ),
    aborted: z.intersection(
      UnsignedLongSchema,
      z
        .any()
        .meta({
          description:
            'The total number of child workflow executions that were started by a Map Run and were running, but were either stopped by the user or by Step Functions because the Map Run failed. ',
        }),
    ),
    total: z.intersection(
      UnsignedLongSchema,
      z
        .any()
        .meta({
          description:
            'The total number of child workflow executions that were started by a Map Run.',
        }),
    ),
    resultsWritten: z.intersection(
      UnsignedLongSchema,
      z
        .any()
        .meta({
          description:
            'Returns the count of child workflow executions whose results were written by <code>ResultWriter</code>. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/input-output-resultwriter.html">ResultWriter</a> in the <i>Step Functions Developer Guide</i>.',
        }),
    ),
  })
  .meta({
    description:
      'Contains details about all of the child workflow executions started by a Map Run.',
  })

export type MapRunExecutionCounts = z.infer<typeof MapRunExecutionCountsSchema>

export const DescribeMapRunOutputSchema = z.object({
  mapRunArn: z.intersection(
    LongArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) that identifies a Map Run.' }),
  ),
  executionArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) that identifies the execution in which the Map Run was started.',
      }),
  ),
  status: z.intersection(
    MapRunStatusSchema,
    z.any().meta({ description: 'The current status of the Map Run.' }),
  ),
  startDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date when the Map Run was started.' }),
  ),
  stopDate: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date when the Map Run was stopped.' }),
    )
    .exactOptional(),
  maxConcurrency: z.intersection(
    MaxConcurrencySchema,
    z
      .any()
      .meta({
        description:
          'The maximum number of child workflow executions configured to run in parallel for the Map Run at the same time.',
      }),
  ),
  toleratedFailurePercentage: z.intersection(
    ToleratedFailurePercentageSchema,
    z
      .any()
      .meta({
        description:
          'The maximum percentage of failed child workflow executions before the Map Run fails.',
      }),
  ),
  toleratedFailureCount: z.intersection(
    ToleratedFailureCountSchema,
    z
      .any()
      .meta({
        description:
          'The maximum number of failed child workflow executions before the Map Run fails.',
      }),
  ),
  itemCounts: z.intersection(
    MapRunItemCountsSchema,
    z
      .any()
      .meta({
        description:
          'A JSON object that contains information about the total number of items, and the item count for each processing status, such as <code>pending</code> and <code>failed</code>.',
      }),
  ),
  executionCounts: z.intersection(
    MapRunExecutionCountsSchema,
    z
      .any()
      .meta({
        description:
          'A JSON object that contains information about the total number of child workflow executions for the Map Run, and the count of child workflow executions for each status, such as <code>failed</code> and <code>succeeded</code>.',
      }),
  ),
})

export type DescribeMapRunOutput = z.infer<typeof DescribeMapRunOutputSchema>

export const DescribeMapRunInputSchema = z.object({
  mapRunArn: z.intersection(
    LongArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) that identifies a Map Run.' }),
  ),
})

export type DescribeMapRunInput = z.infer<typeof DescribeMapRunInputSchema>

export const StateMachineStatusSchema = z.enum(['ACTIVE', 'DELETING'])

export type StateMachineStatus = z.infer<typeof StateMachineStatusSchema>

export const MapRunLabelSchema = z.string()

export type MapRunLabel = z.infer<typeof MapRunLabelSchema>

export const RevisionIdSchema = z.string()

export type RevisionId = z.infer<typeof RevisionIdSchema>

export const DescribeStateMachineOutputSchema = z.object({
  stateMachineArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) that identifies the state machine.</p> <p>If you specified a state machine version ARN in your request, the API returns the version ARN. The version ARN is a combination of state machine ARN and the version number separated by a colon (:). For example, <code>stateMachineARN:1</code>.</p>',
      }),
  ),
  name: z.intersection(
    NameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the state machine.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
      }),
  ),
  status: z
    .intersection(
      StateMachineStatusSchema,
      z.any().meta({ description: 'The current status of the state machine.' }),
    )
    .exactOptional(),
  definition: z.intersection(
    DefinitionSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon States Language definition of the state machine. See <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-amazon-states-language.html">Amazon States Language</a>.',
      }),
  ),
  roleArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM role used when creating this state machine. (The IAM role maintains security by granting Step Functions access to Amazon Web Services resources.)',
      }),
  ),
  type: z.intersection(
    StateMachineTypeSchema,
    z
      .any()
      .meta({
        description:
          'The <code>type</code> of the state machine (<code>STANDARD</code> or <code>EXPRESS</code>).',
      }),
  ),
  creationDate: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          '<p>The date the state machine is created.</p> <p>For a state machine version, <code>creationDate</code> is the date the version was created.</p>',
      }),
  ),
  loggingConfiguration: LoggingConfigurationSchema.exactOptional(),
  tracingConfiguration: z
    .intersection(
      TracingConfigurationSchema,
      z.any().meta({ description: 'Selects whether X-Ray tracing is enabled.' }),
    )
    .exactOptional(),
  label: z
    .intersection(
      MapRunLabelSchema,
      z
        .any()
        .meta({
          description:
            'A user-defined or an auto-generated string that identifies a <code>Map</code> state. This parameter is present only if the <code>stateMachineArn</code> specified in input is a qualified state machine ARN.',
        }),
    )
    .exactOptional(),
  revisionId: z
    .intersection(
      RevisionIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The revision identifier for the state machine.</p> <p>Use the <code>revisionId</code> parameter to compare between versions of a state machine configuration used for executions without performing a diff of the properties, such as <code>definition</code> and <code>roleArn</code>.</p>',
        }),
    )
    .exactOptional(),
  description: z
    .intersection(
      VersionDescriptionSchema,
      z.any().meta({ description: 'The description of the state machine version.' }),
    )
    .exactOptional(),
})

export type DescribeStateMachineOutput = z.infer<typeof DescribeStateMachineOutputSchema>

export const DescribeStateMachineInputSchema = z.object({
  stateMachineArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the state machine for which you want the information.</p> <p>If you specify a state machine version ARN, this API returns details about that version. The version ARN is a combination of state machine ARN and the version number separated by a colon (:). For example, <code>stateMachineARN:1</code>.</p>',
      }),
  ),
})

export type DescribeStateMachineInput = z.infer<typeof DescribeStateMachineInputSchema>

export const StateMachineDoesNotExistSchema = z.any()

export type StateMachineDoesNotExist = z.infer<typeof StateMachineDoesNotExistSchema>

export const DescribeStateMachineAliasOutputSchema = z.object({
  stateMachineAliasArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the state machine alias.' }),
    )
    .exactOptional(),
  name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the state machine alias.' }))
    .exactOptional(),
  description: z
    .intersection(
      AliasDescriptionSchema,
      z.any().meta({ description: 'A description of the alias.' }),
    )
    .exactOptional(),
  routingConfiguration: z
    .intersection(
      RoutingConfigurationListSchema,
      z.any().meta({ description: 'The routing configuration of the alias.' }),
    )
    .exactOptional(),
  creationDate: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date the state machine alias was created.' }),
    )
    .exactOptional(),
  updateDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>The date the state machine alias was last updated.</p> <p>For a newly created state machine, this is the same as the creation date.</p>',
        }),
    )
    .exactOptional(),
})

export type DescribeStateMachineAliasOutput = z.infer<typeof DescribeStateMachineAliasOutputSchema>

export const DescribeStateMachineAliasInputSchema = z.object({
  stateMachineAliasArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the state machine alias.' }),
  ),
})

export type DescribeStateMachineAliasInput = z.infer<typeof DescribeStateMachineAliasInputSchema>

export const DescribeStateMachineForExecutionOutputSchema = z.object({
  stateMachineArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the state machine associated with the execution.',
      }),
  ),
  name: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The name of the state machine associated with the execution.' }),
  ),
  definition: z.intersection(
    DefinitionSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon States Language definition of the state machine. See <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-amazon-states-language.html">Amazon States Language</a>.',
      }),
  ),
  roleArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM role of the State Machine for the execution. ',
      }),
  ),
  updateDate: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The date and time the state machine associated with an execution was updated. For a newly created state machine, this is the creation date.',
      }),
  ),
  loggingConfiguration: LoggingConfigurationSchema.exactOptional(),
  tracingConfiguration: z
    .intersection(
      TracingConfigurationSchema,
      z.any().meta({ description: 'Selects whether X-Ray tracing is enabled.' }),
    )
    .exactOptional(),
  mapRunArn: z
    .intersection(
      LongArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Map Run that started the child workflow execution. This field is returned only if the <code>executionArn</code> is a child workflow execution that was started by a Distributed Map state.',
        }),
    )
    .exactOptional(),
  label: z
    .intersection(
      MapRunLabelSchema,
      z
        .any()
        .meta({
          description:
            'A user-defined or an auto-generated string that identifies a <code>Map</code> state. This ﬁeld is returned only if the <code>executionArn</code> is a child workflow execution that was started by a Distributed Map state.',
        }),
    )
    .exactOptional(),
  revisionId: z
    .intersection(
      RevisionIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The revision identifier for the state machine. The first revision ID when you create the state machine is null.</p> <p>Use the state machine <code>revisionId</code> parameter to compare the revision of a state machine with the configuration of the state machine used for executions without performing a diff of the properties, such as <code>definition</code> and <code>roleArn</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type DescribeStateMachineForExecutionOutput = z.infer<
  typeof DescribeStateMachineForExecutionOutputSchema
>

export const DescribeStateMachineForExecutionInputSchema = z.object({
  executionArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the execution you want state machine information for.',
      }),
  ),
})

export type DescribeStateMachineForExecutionInput = z.infer<
  typeof DescribeStateMachineForExecutionInputSchema
>

export const TaskTokenSchema = z.string().min(1).max(1024)

export type TaskToken = z.infer<typeof TaskTokenSchema>

export const SensitiveDataJobInputSchema = z.string().max(262144)

export type SensitiveDataJobInput = z.infer<typeof SensitiveDataJobInputSchema>

export const GetActivityTaskOutputSchema = z.object({
  taskToken: z
    .intersection(
      TaskTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that identifies the scheduled task. This token must be copied and included in subsequent calls to <a>SendTaskHeartbeat</a>, <a>SendTaskSuccess</a> or <a>SendTaskFailure</a> in order to report the progress or completion of the task.',
        }),
    )
    .exactOptional(),
  input: z
    .intersection(
      SensitiveDataJobInputSchema,
      z
        .any()
        .meta({
          description:
            'The string that contains the JSON input data for the task. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
        }),
    )
    .exactOptional(),
})

export type GetActivityTaskOutput = z.infer<typeof GetActivityTaskOutputSchema>

export const GetActivityTaskInputSchema = z.object({
  activityArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the activity to retrieve tasks from (assigned when you create the task using <a>CreateActivity</a>.)',
      }),
  ),
  workerName: z
    .intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'You can provide an arbitrary name in order to identify the worker that the task is assigned to. This name is used when it is logged in the execution history.',
        }),
    )
    .exactOptional(),
})

export type GetActivityTaskInput = z.infer<typeof GetActivityTaskInputSchema>

export const ActivityWorkerLimitExceededSchema = z.any()

export type ActivityWorkerLimitExceeded = z.infer<typeof ActivityWorkerLimitExceededSchema>

export const HistoryEventTypeSchema = z.enum([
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

export type HistoryEventType = z.infer<typeof HistoryEventTypeSchema>

export const EventIdSchema = z.int()

export type EventId = z.infer<typeof EventIdSchema>

export const ActivityFailedEventDetailsSchema = z
  .object({
    error: z
      .intersection(
        SensitiveErrorSchema,
        z.any().meta({ description: 'The error code of the failure.' }),
      )
      .exactOptional(),
    cause: z
      .intersection(
        SensitiveCauseSchema,
        z.any().meta({ description: 'A more detailed explanation of the cause of the failure.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about an activity that failed during an execution.' })

export type ActivityFailedEventDetails = z.infer<typeof ActivityFailedEventDetailsSchema>

export const ActivityScheduleFailedEventDetailsSchema = z
  .object({
    error: z
      .intersection(
        SensitiveErrorSchema,
        z.any().meta({ description: 'The error code of the failure.' }),
      )
      .exactOptional(),
    cause: z
      .intersection(
        SensitiveCauseSchema,
        z.any().meta({ description: 'A more detailed explanation of the cause of the failure.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains details about an activity schedule failure that occurred during an execution.',
  })

export type ActivityScheduleFailedEventDetails = z.infer<
  typeof ActivityScheduleFailedEventDetailsSchema
>

export const TruncatedSchema = z.boolean()

export type Truncated = z.infer<typeof TruncatedSchema>

export const HistoryEventExecutionDataDetailsSchema = z
  .object({
    truncated: z
      .intersection(
        TruncatedSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether input or output was truncated in the response. Always <code>false</code> for API calls.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides details about input or output in an execution history event.' })

export type HistoryEventExecutionDataDetails = z.infer<
  typeof HistoryEventExecutionDataDetailsSchema
>

export const TimeoutInSecondsSchema = z.int()

export type TimeoutInSeconds = z.infer<typeof TimeoutInSecondsSchema>

export const ActivityScheduledEventDetailsSchema = z
  .object({
    resource: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the scheduled activity.' }),
    ),
    input: z
      .intersection(
        SensitiveDataSchema,
        z
          .any()
          .meta({
            description:
              'The JSON data input to the activity task. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
          }),
      )
      .exactOptional(),
    inputDetails: z
      .intersection(
        HistoryEventExecutionDataDetailsSchema,
        z
          .any()
          .meta({
            description: 'Contains details about the input for an execution history event.',
          }),
      )
      .exactOptional(),
    timeoutInSeconds: z
      .intersection(
        TimeoutInSecondsSchema,
        z.any().meta({ description: 'The maximum allowed duration of the activity task.' }),
      )
      .exactOptional(),
    heartbeatInSeconds: z
      .intersection(
        TimeoutInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum allowed duration between two heartbeats for the activity task.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about an activity scheduled during an execution.' })

export type ActivityScheduledEventDetails = z.infer<typeof ActivityScheduledEventDetailsSchema>

export const IdentitySchema = z.string().max(256)

export type Identity = z.infer<typeof IdentitySchema>

export const ActivityStartedEventDetailsSchema = z
  .object({
    workerName: z
      .intersection(
        IdentitySchema,
        z
          .any()
          .meta({
            description:
              'The name of the worker that the task is assigned to. These names are provided by the workers when calling <a>GetActivityTask</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about the start of an activity during an execution.' })

export type ActivityStartedEventDetails = z.infer<typeof ActivityStartedEventDetailsSchema>

export const ActivitySucceededEventDetailsSchema = z
  .object({
    output: z
      .intersection(
        SensitiveDataSchema,
        z
          .any()
          .meta({
            description:
              'The JSON data output by the activity task. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
          }),
      )
      .exactOptional(),
    outputDetails: z
      .intersection(
        HistoryEventExecutionDataDetailsSchema,
        z
          .any()
          .meta({
            description: 'Contains details about the output of an execution history event.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains details about an activity that successfully terminated during an execution.',
  })

export type ActivitySucceededEventDetails = z.infer<typeof ActivitySucceededEventDetailsSchema>

export const ActivityTimedOutEventDetailsSchema = z
  .object({
    error: z
      .intersection(
        SensitiveErrorSchema,
        z.any().meta({ description: 'The error code of the failure.' }),
      )
      .exactOptional(),
    cause: z
      .intersection(
        SensitiveCauseSchema,
        z.any().meta({ description: 'A more detailed explanation of the cause of the timeout.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains details about an activity timeout that occurred during an execution.',
  })

export type ActivityTimedOutEventDetails = z.infer<typeof ActivityTimedOutEventDetailsSchema>

export const TaskFailedEventDetailsSchema = z
  .object({
    resourceType: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The service name of the resource in a task state.' }),
    ),
    resource: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The action of the resource called by a task state.' }),
    ),
    error: z
      .intersection(
        SensitiveErrorSchema,
        z.any().meta({ description: 'The error code of the failure.' }),
      )
      .exactOptional(),
    cause: z
      .intersection(
        SensitiveCauseSchema,
        z.any().meta({ description: 'A more detailed explanation of the cause of the failure.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about a task failure event.' })

export type TaskFailedEventDetails = z.infer<typeof TaskFailedEventDetailsSchema>

export const ConnectorParametersSchema = z.string().min(0).max(262144)

export type ConnectorParameters = z.infer<typeof ConnectorParametersSchema>

export const TaskCredentialsSchema = z
  .object({
    roleArn: z
      .intersection(
        LongArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of an IAM role that Step Functions assumes for the task. The role can allow cross-account access to resources.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains details about the credentials that Step Functions uses for a task.',
  })

export type TaskCredentials = z.infer<typeof TaskCredentialsSchema>

export const TaskScheduledEventDetailsSchema = z
  .object({
    resourceType: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The service name of the resource in a task state.' }),
    ),
    resource: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The action of the resource called by a task state.' }),
    ),
    region: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The region of the scheduled task' }),
    ),
    parameters: z.intersection(
      ConnectorParametersSchema,
      z
        .any()
        .meta({
          description:
            'The JSON data passed to the resource referenced in a task state. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
        }),
    ),
    timeoutInSeconds: z
      .intersection(
        TimeoutInSecondsSchema,
        z.any().meta({ description: 'The maximum allowed duration of the task.' }),
      )
      .exactOptional(),
    heartbeatInSeconds: z
      .intersection(
        TimeoutInSecondsSchema,
        z
          .any()
          .meta({
            description: 'The maximum allowed duration between two heartbeats for the task.',
          }),
      )
      .exactOptional(),
    taskCredentials: z
      .intersection(
        TaskCredentialsSchema,
        z.any().meta({ description: 'The credentials that Step Functions uses for the task.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about a task scheduled during an execution.' })

export type TaskScheduledEventDetails = z.infer<typeof TaskScheduledEventDetailsSchema>

export const TaskStartFailedEventDetailsSchema = z
  .object({
    resourceType: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The service name of the resource in a task state.' }),
    ),
    resource: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The action of the resource called by a task state.' }),
    ),
    error: z
      .intersection(
        SensitiveErrorSchema,
        z.any().meta({ description: 'The error code of the failure.' }),
      )
      .exactOptional(),
    cause: z
      .intersection(
        SensitiveCauseSchema,
        z.any().meta({ description: 'A more detailed explanation of the cause of the failure.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about a task that failed to start during an execution.' })

export type TaskStartFailedEventDetails = z.infer<typeof TaskStartFailedEventDetailsSchema>

export const TaskStartedEventDetailsSchema = z
  .object({
    resourceType: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The service name of the resource in a task state.' }),
    ),
    resource: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The action of the resource called by a task state.' }),
    ),
  })
  .meta({ description: 'Contains details about the start of a task during an execution.' })

export type TaskStartedEventDetails = z.infer<typeof TaskStartedEventDetailsSchema>

export const TaskSubmitFailedEventDetailsSchema = z
  .object({
    resourceType: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The service name of the resource in a task state.' }),
    ),
    resource: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The action of the resource called by a task state.' }),
    ),
    error: z
      .intersection(
        SensitiveErrorSchema,
        z.any().meta({ description: 'The error code of the failure.' }),
      )
      .exactOptional(),
    cause: z
      .intersection(
        SensitiveCauseSchema,
        z.any().meta({ description: 'A more detailed explanation of the cause of the failure.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about a task that failed to submit during an execution.' })

export type TaskSubmitFailedEventDetails = z.infer<typeof TaskSubmitFailedEventDetailsSchema>

export const TaskSubmittedEventDetailsSchema = z
  .object({
    resourceType: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The service name of the resource in a task state.' }),
    ),
    resource: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The action of the resource called by a task state.' }),
    ),
    output: z
      .intersection(
        SensitiveDataSchema,
        z
          .any()
          .meta({
            description:
              'The response from a resource when a task has started. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
          }),
      )
      .exactOptional(),
    outputDetails: z
      .intersection(
        HistoryEventExecutionDataDetailsSchema,
        z
          .any()
          .meta({
            description: 'Contains details about the output of an execution history event.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about a task submitted to a resource .' })

export type TaskSubmittedEventDetails = z.infer<typeof TaskSubmittedEventDetailsSchema>

export const TaskSucceededEventDetailsSchema = z
  .object({
    resourceType: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The service name of the resource in a task state.' }),
    ),
    resource: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The action of the resource called by a task state.' }),
    ),
    output: z
      .intersection(
        SensitiveDataSchema,
        z
          .any()
          .meta({
            description:
              'The full JSON response from a resource when a task has succeeded. This response becomes the output of the related task. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
          }),
      )
      .exactOptional(),
    outputDetails: z
      .intersection(
        HistoryEventExecutionDataDetailsSchema,
        z
          .any()
          .meta({
            description: 'Contains details about the output of an execution history event.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about the successful completion of a task state.' })

export type TaskSucceededEventDetails = z.infer<typeof TaskSucceededEventDetailsSchema>

export const TaskTimedOutEventDetailsSchema = z
  .object({
    resourceType: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The service name of the resource in a task state.' }),
    ),
    resource: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The action of the resource called by a task state.' }),
    ),
    error: z
      .intersection(
        SensitiveErrorSchema,
        z.any().meta({ description: 'The error code of the failure.' }),
      )
      .exactOptional(),
    cause: z
      .intersection(
        SensitiveCauseSchema,
        z.any().meta({ description: 'A more detailed explanation of the cause of the failure.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains details about a resource timeout that occurred during an execution.',
  })

export type TaskTimedOutEventDetails = z.infer<typeof TaskTimedOutEventDetailsSchema>

export const ExecutionFailedEventDetailsSchema = z
  .object({
    error: z
      .intersection(
        SensitiveErrorSchema,
        z.any().meta({ description: 'The error code of the failure.' }),
      )
      .exactOptional(),
    cause: z
      .intersection(
        SensitiveCauseSchema,
        z.any().meta({ description: 'A more detailed explanation of the cause of the failure.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about an execution failure event.' })

export type ExecutionFailedEventDetails = z.infer<typeof ExecutionFailedEventDetailsSchema>

export const ExecutionStartedEventDetailsSchema = z
  .object({
    input: z
      .intersection(
        SensitiveDataSchema,
        z
          .any()
          .meta({
            description:
              'The JSON data input to the execution. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
          }),
      )
      .exactOptional(),
    inputDetails: z
      .intersection(
        HistoryEventExecutionDataDetailsSchema,
        z
          .any()
          .meta({
            description: 'Contains details about the input for an execution history event.',
          }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role used for executing Lambda tasks.',
          }),
      )
      .exactOptional(),
    stateMachineAliasArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) that identifies a state machine alias used for starting the state machine execution.',
          }),
      )
      .exactOptional(),
    stateMachineVersionArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) that identifies a state machine version used for starting the state machine execution.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about the start of the execution.' })

export type ExecutionStartedEventDetails = z.infer<typeof ExecutionStartedEventDetailsSchema>

export const ExecutionSucceededEventDetailsSchema = z
  .object({
    output: z
      .intersection(
        SensitiveDataSchema,
        z
          .any()
          .meta({
            description:
              'The JSON data output by the execution. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
          }),
      )
      .exactOptional(),
    outputDetails: z
      .intersection(
        HistoryEventExecutionDataDetailsSchema,
        z
          .any()
          .meta({
            description: 'Contains details about the output of an execution history event.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about the successful termination of the execution.' })

export type ExecutionSucceededEventDetails = z.infer<typeof ExecutionSucceededEventDetailsSchema>

export const ExecutionAbortedEventDetailsSchema = z
  .object({
    error: z
      .intersection(
        SensitiveErrorSchema,
        z.any().meta({ description: 'The error code of the failure.' }),
      )
      .exactOptional(),
    cause: z
      .intersection(
        SensitiveCauseSchema,
        z.any().meta({ description: 'A more detailed explanation of the cause of the failure.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about an abort of an execution.' })

export type ExecutionAbortedEventDetails = z.infer<typeof ExecutionAbortedEventDetailsSchema>

export const ExecutionTimedOutEventDetailsSchema = z
  .object({
    error: z
      .intersection(
        SensitiveErrorSchema,
        z.any().meta({ description: 'The error code of the failure.' }),
      )
      .exactOptional(),
    cause: z
      .intersection(
        SensitiveCauseSchema,
        z.any().meta({ description: 'A more detailed explanation of the cause of the timeout.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains details about the execution timeout that occurred during the execution.',
  })

export type ExecutionTimedOutEventDetails = z.infer<typeof ExecutionTimedOutEventDetailsSchema>

export const UnsignedIntegerSchema = z.int().min(0)

export type UnsignedInteger = z.infer<typeof UnsignedIntegerSchema>

export const MapStateStartedEventDetailsSchema = z
  .object({
    length: z
      .intersection(
        UnsignedIntegerSchema,
        z.any().meta({ description: 'The size of the array for Map state iterations.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about a Map state that was started.' })

export type MapStateStartedEventDetails = z.infer<typeof MapStateStartedEventDetailsSchema>

export const MapIterationEventDetailsSchema = z
  .object({
    name: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'The name of the iteration’s parent Map state.' }),
      )
      .exactOptional(),
    index: z
      .intersection(
        UnsignedIntegerSchema,
        z
          .any()
          .meta({ description: 'The index of the array belonging to the Map state iteration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about an iteration of a Map state.' })

export type MapIterationEventDetails = z.infer<typeof MapIterationEventDetailsSchema>

export const LambdaFunctionFailedEventDetailsSchema = z
  .object({
    error: z
      .intersection(
        SensitiveErrorSchema,
        z.any().meta({ description: 'The error code of the failure.' }),
      )
      .exactOptional(),
    cause: z
      .intersection(
        SensitiveCauseSchema,
        z.any().meta({ description: 'A more detailed explanation of the cause of the failure.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains details about a Lambda function that failed during an execution.',
  })

export type LambdaFunctionFailedEventDetails = z.infer<
  typeof LambdaFunctionFailedEventDetailsSchema
>

export const LambdaFunctionScheduleFailedEventDetailsSchema = z
  .object({
    error: z
      .intersection(
        SensitiveErrorSchema,
        z.any().meta({ description: 'The error code of the failure.' }),
      )
      .exactOptional(),
    cause: z
      .intersection(
        SensitiveCauseSchema,
        z.any().meta({ description: 'A more detailed explanation of the cause of the failure.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains details about a failed Lambda function schedule event that occurred during an execution.',
  })

export type LambdaFunctionScheduleFailedEventDetails = z.infer<
  typeof LambdaFunctionScheduleFailedEventDetailsSchema
>

export const LambdaFunctionScheduledEventDetailsSchema = z
  .object({
    resource: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the scheduled Lambda function.' }),
    ),
    input: z
      .intersection(
        SensitiveDataSchema,
        z
          .any()
          .meta({
            description:
              'The JSON data input to the Lambda function. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
          }),
      )
      .exactOptional(),
    inputDetails: z
      .intersection(
        HistoryEventExecutionDataDetailsSchema,
        z
          .any()
          .meta({ description: 'Contains details about input for an execution history event.' }),
      )
      .exactOptional(),
    timeoutInSeconds: z
      .intersection(
        TimeoutInSecondsSchema,
        z.any().meta({ description: 'The maximum allowed duration of the Lambda function.' }),
      )
      .exactOptional(),
    taskCredentials: z
      .intersection(
        TaskCredentialsSchema,
        z.any().meta({ description: 'The credentials that Step Functions uses for the task.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about a Lambda function scheduled during an execution.' })

export type LambdaFunctionScheduledEventDetails = z.infer<
  typeof LambdaFunctionScheduledEventDetailsSchema
>

export const LambdaFunctionStartFailedEventDetailsSchema = z
  .object({
    error: z
      .intersection(
        SensitiveErrorSchema,
        z.any().meta({ description: 'The error code of the failure.' }),
      )
      .exactOptional(),
    cause: z
      .intersection(
        SensitiveCauseSchema,
        z.any().meta({ description: 'A more detailed explanation of the cause of the failure.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains details about a lambda function that failed to start during an execution.',
  })

export type LambdaFunctionStartFailedEventDetails = z.infer<
  typeof LambdaFunctionStartFailedEventDetailsSchema
>

export const LambdaFunctionSucceededEventDetailsSchema = z
  .object({
    output: z
      .intersection(
        SensitiveDataSchema,
        z
          .any()
          .meta({
            description:
              'The JSON data output by the Lambda function. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
          }),
      )
      .exactOptional(),
    outputDetails: z
      .intersection(
        HistoryEventExecutionDataDetailsSchema,
        z
          .any()
          .meta({
            description: 'Contains details about the output of an execution history event.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains details about a Lambda function that successfully terminated during an execution.',
  })

export type LambdaFunctionSucceededEventDetails = z.infer<
  typeof LambdaFunctionSucceededEventDetailsSchema
>

export const LambdaFunctionTimedOutEventDetailsSchema = z
  .object({
    error: z
      .intersection(
        SensitiveErrorSchema,
        z.any().meta({ description: 'The error code of the failure.' }),
      )
      .exactOptional(),
    cause: z
      .intersection(
        SensitiveCauseSchema,
        z.any().meta({ description: 'A more detailed explanation of the cause of the timeout.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains details about a Lambda function timeout that occurred during an execution.',
  })

export type LambdaFunctionTimedOutEventDetails = z.infer<
  typeof LambdaFunctionTimedOutEventDetailsSchema
>

export const StateEnteredEventDetailsSchema = z
  .object({
    name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the state.' })),
    input: z
      .intersection(
        SensitiveDataSchema,
        z
          .any()
          .meta({
            description:
              'The string that contains the JSON input data for the state. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
          }),
      )
      .exactOptional(),
    inputDetails: z
      .intersection(
        HistoryEventExecutionDataDetailsSchema,
        z
          .any()
          .meta({
            description: 'Contains details about the input for an execution history event.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about a state entered during an execution.' })

export type StateEnteredEventDetails = z.infer<typeof StateEnteredEventDetailsSchema>

export const StateExitedEventDetailsSchema = z
  .object({
    name: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the state.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
        }),
    ),
    output: z
      .intersection(
        SensitiveDataSchema,
        z
          .any()
          .meta({
            description:
              'The JSON output data of the state. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
          }),
      )
      .exactOptional(),
    outputDetails: z
      .intersection(
        HistoryEventExecutionDataDetailsSchema,
        z
          .any()
          .meta({
            description: 'Contains details about the output of an execution history event.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about an exit from a state during an execution.' })

export type StateExitedEventDetails = z.infer<typeof StateExitedEventDetailsSchema>

export const MapRunStartedEventDetailsSchema = z
  .object({
    mapRunArn: z
      .intersection(
        LongArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of a Map Run that was started.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains details about a Map Run that was started during a state machine execution.',
  })

export type MapRunStartedEventDetails = z.infer<typeof MapRunStartedEventDetailsSchema>

export const MapRunFailedEventDetailsSchema = z
  .object({
    error: z
      .intersection(
        SensitiveErrorSchema,
        z.any().meta({ description: 'The error code of the Map Run failure.' }),
      )
      .exactOptional(),
    cause: z
      .intersection(
        SensitiveCauseSchema,
        z.any().meta({ description: 'A more detailed explanation of the cause of the failure.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains details about a Map Run failure event that occurred during a state machine execution.',
  })

export type MapRunFailedEventDetails = z.infer<typeof MapRunFailedEventDetailsSchema>

export const HistoryEventSchema = z
  .object({
    timestamp: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time the event occurred.' }),
    ),
    type: z.intersection(
      HistoryEventTypeSchema,
      z.any().meta({ description: 'The type of the event.' }),
    ),
    id: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description: 'The id of the event. Events are numbered sequentially, starting at one.',
        }),
    ),
    previousEventId: z
      .intersection(EventIdSchema, z.any().meta({ description: 'The id of the previous event.' }))
      .exactOptional(),
    activityFailedEventDetails: ActivityFailedEventDetailsSchema.exactOptional(),
    activityScheduleFailedEventDetails: z
      .intersection(
        ActivityScheduleFailedEventDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Contains details about an activity schedule event that failed during an execution.',
          }),
      )
      .exactOptional(),
    activityScheduledEventDetails: ActivityScheduledEventDetailsSchema.exactOptional(),
    activityStartedEventDetails: ActivityStartedEventDetailsSchema.exactOptional(),
    activitySucceededEventDetails: ActivitySucceededEventDetailsSchema.exactOptional(),
    activityTimedOutEventDetails: ActivityTimedOutEventDetailsSchema.exactOptional(),
    taskFailedEventDetails: z
      .intersection(
        TaskFailedEventDetailsSchema,
        z.any().meta({ description: 'Contains details about the failure of a task.' }),
      )
      .exactOptional(),
    taskScheduledEventDetails: z
      .intersection(
        TaskScheduledEventDetailsSchema,
        z.any().meta({ description: 'Contains details about a task that was scheduled.' }),
      )
      .exactOptional(),
    taskStartFailedEventDetails: z
      .intersection(
        TaskStartFailedEventDetailsSchema,
        z.any().meta({ description: 'Contains details about a task that failed to start.' }),
      )
      .exactOptional(),
    taskStartedEventDetails: z
      .intersection(
        TaskStartedEventDetailsSchema,
        z.any().meta({ description: 'Contains details about a task that was started.' }),
      )
      .exactOptional(),
    taskSubmitFailedEventDetails: z
      .intersection(
        TaskSubmitFailedEventDetailsSchema,
        z
          .any()
          .meta({ description: 'Contains details about a task that where the submit failed.' }),
      )
      .exactOptional(),
    taskSubmittedEventDetails: z
      .intersection(
        TaskSubmittedEventDetailsSchema,
        z.any().meta({ description: 'Contains details about a submitted task.' }),
      )
      .exactOptional(),
    taskSucceededEventDetails: z
      .intersection(
        TaskSucceededEventDetailsSchema,
        z.any().meta({ description: 'Contains details about a task that succeeded.' }),
      )
      .exactOptional(),
    taskTimedOutEventDetails: z
      .intersection(
        TaskTimedOutEventDetailsSchema,
        z.any().meta({ description: 'Contains details about a task that timed out.' }),
      )
      .exactOptional(),
    executionFailedEventDetails: ExecutionFailedEventDetailsSchema.exactOptional(),
    executionStartedEventDetails: ExecutionStartedEventDetailsSchema.exactOptional(),
    executionSucceededEventDetails: ExecutionSucceededEventDetailsSchema.exactOptional(),
    executionAbortedEventDetails: ExecutionAbortedEventDetailsSchema.exactOptional(),
    executionTimedOutEventDetails: ExecutionTimedOutEventDetailsSchema.exactOptional(),
    mapStateStartedEventDetails: z
      .intersection(
        MapStateStartedEventDetailsSchema,
        z.any().meta({ description: 'Contains details about Map state that was started.' }),
      )
      .exactOptional(),
    mapIterationStartedEventDetails: z
      .intersection(
        MapIterationEventDetailsSchema,
        z
          .any()
          .meta({
            description: 'Contains details about an iteration of a Map state that was started.',
          }),
      )
      .exactOptional(),
    mapIterationSucceededEventDetails: z
      .intersection(
        MapIterationEventDetailsSchema,
        z
          .any()
          .meta({
            description: 'Contains details about an iteration of a Map state that succeeded.',
          }),
      )
      .exactOptional(),
    mapIterationFailedEventDetails: z
      .intersection(
        MapIterationEventDetailsSchema,
        z
          .any()
          .meta({ description: 'Contains details about an iteration of a Map state that failed.' }),
      )
      .exactOptional(),
    mapIterationAbortedEventDetails: z
      .intersection(
        MapIterationEventDetailsSchema,
        z
          .any()
          .meta({
            description: 'Contains details about an iteration of a Map state that was aborted.',
          }),
      )
      .exactOptional(),
    lambdaFunctionFailedEventDetails: LambdaFunctionFailedEventDetailsSchema.exactOptional(),
    lambdaFunctionScheduleFailedEventDetails:
      LambdaFunctionScheduleFailedEventDetailsSchema.exactOptional(),
    lambdaFunctionScheduledEventDetails: LambdaFunctionScheduledEventDetailsSchema.exactOptional(),
    lambdaFunctionStartFailedEventDetails: z
      .intersection(
        LambdaFunctionStartFailedEventDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Contains details about a lambda function that failed to start during an execution.',
          }),
      )
      .exactOptional(),
    lambdaFunctionSucceededEventDetails: z
      .intersection(
        LambdaFunctionSucceededEventDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Contains details about a Lambda function that terminated successfully during an execution.',
          }),
      )
      .exactOptional(),
    lambdaFunctionTimedOutEventDetails: LambdaFunctionTimedOutEventDetailsSchema.exactOptional(),
    stateEnteredEventDetails: StateEnteredEventDetailsSchema.exactOptional(),
    stateExitedEventDetails: StateExitedEventDetailsSchema.exactOptional(),
    mapRunStartedEventDetails: z
      .intersection(
        MapRunStartedEventDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Contains details, such as <code>mapRunArn</code>, and the start date and time of a Map Run. <code>mapRunArn</code> is the Amazon Resource Name (ARN) of the Map Run that was started.',
          }),
      )
      .exactOptional(),
    mapRunFailedEventDetails: z
      .intersection(
        MapRunFailedEventDetailsSchema,
        z
          .any()
          .meta({ description: 'Contains error and cause details about a Map Run that failed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about the events of an execution.' })

export type HistoryEvent = z.infer<typeof HistoryEventSchema>

export const HistoryEventListSchema = z
  .array(HistoryEventSchema)
  .meta({ description: 'Contains details about the events that occurred during an execution.' })

export type HistoryEventList = z.infer<typeof HistoryEventListSchema>

export const PageTokenSchema = z.string().min(1).max(1024)

export type PageToken = z.infer<typeof PageTokenSchema>

export const GetExecutionHistoryOutputSchema = z.object({
  events: z.intersection(
    HistoryEventListSchema,
    z.any().meta({ description: 'The list of events that occurred in the execution.' }),
  ),
  nextToken: z
    .intersection(
      PageTokenSchema,
      z
        .any()
        .meta({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
    )
    .exactOptional(),
})

export type GetExecutionHistoryOutput = z.infer<typeof GetExecutionHistoryOutputSchema>

export const PageSizeSchema = z.int().min(0).max(1000)

export type PageSize = z.infer<typeof PageSizeSchema>

export const ReverseOrderSchema = z.boolean()

export type ReverseOrder = z.infer<typeof ReverseOrderSchema>

export const IncludeExecutionDataGetExecutionHistorySchema = z.boolean()

export type IncludeExecutionDataGetExecutionHistory = z.infer<
  typeof IncludeExecutionDataGetExecutionHistorySchema
>

export const GetExecutionHistoryInputSchema = z.object({
  executionArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the execution.' }),
  ),
  maxResults: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
        }),
    )
    .exactOptional(),
  reverseOrder: z
    .intersection(
      ReverseOrderSchema,
      z
        .any()
        .meta({ description: 'Lists events in descending order of their <code>timeStamp</code>.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PageTokenSchema,
      z
        .any()
        .meta({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
    )
    .exactOptional(),
  includeExecutionData: z
    .intersection(
      IncludeExecutionDataGetExecutionHistorySchema,
      z
        .any()
        .meta({
          description:
            'You can select whether execution data (input or output of a history event) is returned. The default is <code>true</code>.',
        }),
    )
    .exactOptional(),
})

export type GetExecutionHistoryInput = z.infer<typeof GetExecutionHistoryInputSchema>

export const InvalidTokenSchema = z.any()

export type InvalidToken = z.infer<typeof InvalidTokenSchema>

export const ActivityListItemSchema = z
  .object({
    activityArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) that identifies the activity.' }),
    ),
    name: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the activity.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
        }),
    ),
    creationDate: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date the activity is created.' }),
    ),
  })
  .meta({ description: 'Contains details about an activity.' })

export type ActivityListItem = z.infer<typeof ActivityListItemSchema>

export const ActivityListSchema = z.array(ActivityListItemSchema)

export type ActivityList = z.infer<typeof ActivityListSchema>

export const ListActivitiesOutputSchema = z.object({
  activities: z.intersection(
    ActivityListSchema,
    z.any().meta({ description: 'The list of activities.' }),
  ),
  nextToken: z
    .intersection(
      PageTokenSchema,
      z
        .any()
        .meta({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
    )
    .exactOptional(),
})

export type ListActivitiesOutput = z.infer<typeof ListActivitiesOutputSchema>

export const ListActivitiesInputSchema = z.object({
  maxResults: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PageTokenSchema,
      z
        .any()
        .meta({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
    )
    .exactOptional(),
})

export type ListActivitiesInput = z.infer<typeof ListActivitiesInputSchema>

export const ExecutionListItemSchema = z
  .object({
    executionArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) that identifies the execution.' }),
    ),
    stateMachineArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the state machine that ran the execution.',
        }),
    ),
    name: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the execution.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
        }),
    ),
    status: z.intersection(
      ExecutionStatusSchema,
      z.any().meta({ description: 'The current status of the execution.' }),
    ),
    startDate: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date the execution started.' }),
    ),
    stopDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'If the execution already ended, the date the execution stopped.' }),
      )
      .exactOptional(),
    mapRunArn: z
      .intersection(
        LongArnSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Resource Name (ARN) of a Map Run. This field is returned only if <code>mapRunArn</code> was specified in the <code>ListExecutions</code> API action. If <code>stateMachineArn</code> was specified in <code>ListExecutions</code>, the <code>mapRunArn</code> isn't returned.",
          }),
      )
      .exactOptional(),
    itemCount: z
      .intersection(
        UnsignedIntegerSchema,
        z
          .any()
          .meta({
            description:
              "The total number of items processed in a child workflow execution. This field is returned only if <code>mapRunArn</code> was specified in the <code>ListExecutions</code> API action. If <code>stateMachineArn</code> was specified in <code>ListExecutions</code>, the <code>itemCount</code> field isn't returned.",
          }),
      )
      .exactOptional(),
    stateMachineVersionArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the state machine version associated with the execution.</p> <p>If the state machine execution was started with an unqualified ARN, it returns null.</p> <p>If the execution was started using a <code>stateMachineAliasArn</code>, both the <code>stateMachineAliasArn</code> and <code>stateMachineVersionArn</code> parameters contain the respective values.</p>',
          }),
      )
      .exactOptional(),
    stateMachineAliasArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the state machine alias used to start an execution.</p> <p>If the state machine execution was started with an unqualified ARN or a version ARN, it returns null.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about an execution.' })

export type ExecutionListItem = z.infer<typeof ExecutionListItemSchema>

export const ExecutionListSchema = z.array(ExecutionListItemSchema)

export type ExecutionList = z.infer<typeof ExecutionListSchema>

export const ListExecutionsPageTokenSchema = z.string().min(1).max(3096)

export type ListExecutionsPageToken = z.infer<typeof ListExecutionsPageTokenSchema>

export const ListExecutionsOutputSchema = z.object({
  executions: z.intersection(
    ExecutionListSchema,
    z.any().meta({ description: 'The list of matching executions.' }),
  ),
  nextToken: z
    .intersection(
      ListExecutionsPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
    )
    .exactOptional(),
})

export type ListExecutionsOutput = z.infer<typeof ListExecutionsOutputSchema>

export const ListExecutionsInputSchema = z.object({
  stateMachineArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the state machine whose executions is listed.</p> <p>You can specify either a <code>mapRunArn</code> or a <code>stateMachineArn</code>, but not both.</p> <p>You can also return a list of executions associated with a specific <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">alias</a> or <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">version</a>, by specifying an alias ARN or a version ARN in the <code>stateMachineArn</code> parameter.</p>',
        }),
    )
    .exactOptional(),
  statusFilter: z
    .intersection(
      ExecutionStatusSchema,
      z
        .any()
        .meta({
          description:
            'If specified, only list the executions whose current execution status matches the given filter.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      ListExecutionsPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
    )
    .exactOptional(),
  mapRunArn: z
    .intersection(
      LongArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the Map Run that started the child workflow executions. If the <code>mapRunArn</code> field is specified, a list of all of the child workflow executions started by a Map Run is returned. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-examine-map-run.html">Examining Map Run</a> in the <i>Step Functions Developer Guide</i>.</p> <p>You can specify either a <code>mapRunArn</code> or a <code>stateMachineArn</code>, but not both.</p>',
        }),
    )
    .exactOptional(),
})

export type ListExecutionsInput = z.infer<typeof ListExecutionsInputSchema>

export const MapRunListItemSchema = z
  .object({
    executionArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The <code>executionArn</code> of the execution from which the Map Run was started.',
        }),
    ),
    mapRunArn: z.intersection(
      LongArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Map Run.' }),
    ),
    stateMachineArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the executed state machine.' }),
    ),
    startDate: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date on which the Map Run started.' }),
    ),
    stopDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date on which the Map Run stopped.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about a specific Map Run.' })

export type MapRunListItem = z.infer<typeof MapRunListItemSchema>

export const MapRunListSchema = z.array(MapRunListItemSchema)

export type MapRunList = z.infer<typeof MapRunListSchema>

export const ListMapRunsOutputSchema = z.object({
  mapRuns: z.intersection(
    MapRunListSchema,
    z
      .any()
      .meta({
        description:
          'An array that lists information related to a Map Run, such as the Amazon Resource Name (ARN) of the Map Run and the ARN of the state machine that started the Map Run.',
      }),
  ),
  nextToken: z
    .intersection(
      PageTokenSchema,
      z
        .any()
        .meta({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
    )
    .exactOptional(),
})

export type ListMapRunsOutput = z.infer<typeof ListMapRunsOutputSchema>

export const ListMapRunsInputSchema = z.object({
  executionArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the execution for which the Map Runs must be listed.',
      }),
  ),
  maxResults: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PageTokenSchema,
      z
        .any()
        .meta({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
    )
    .exactOptional(),
})

export type ListMapRunsInput = z.infer<typeof ListMapRunsInputSchema>

export const StateMachineAliasListItemSchema = z
  .object({
    stateMachineAliasArn: z.intersection(
      LongArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) that identifies a state machine alias. The alias ARN is a combination of state machine ARN and the alias name separated by a colon (:). For example, <code>stateMachineARN:PROD</code>.',
        }),
    ),
    creationDate: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The creation date of a state machine alias.' }),
    ),
  })
  .meta({ description: 'Contains details about a specific state machine alias.' })

export type StateMachineAliasListItem = z.infer<typeof StateMachineAliasListItemSchema>

export const StateMachineAliasListSchema = z.array(StateMachineAliasListItemSchema)

export type StateMachineAliasList = z.infer<typeof StateMachineAliasListSchema>

export const ListStateMachineAliasesOutputSchema = z.object({
  stateMachineAliases: z.intersection(
    StateMachineAliasListSchema,
    z.any().meta({ description: 'Aliases for the state machine.' }),
  ),
  nextToken: z
    .intersection(
      PageTokenSchema,
      z
        .any()
        .meta({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
    )
    .exactOptional(),
})

export type ListStateMachineAliasesOutput = z.infer<typeof ListStateMachineAliasesOutputSchema>

export const ListStateMachineAliasesInputSchema = z.object({
  stateMachineArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the state machine for which you want to list aliases.</p> <p>If you specify a state machine version ARN, this API returns a list of aliases for that version.</p>',
      }),
  ),
  nextToken: z
    .intersection(
      PageTokenSchema,
      z
        .any()
        .meta({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
        }),
    )
    .exactOptional(),
})

export type ListStateMachineAliasesInput = z.infer<typeof ListStateMachineAliasesInputSchema>

export const StateMachineVersionListItemSchema = z
  .object({
    stateMachineVersionArn: z.intersection(
      LongArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) that identifies a state machine version. The version ARN is a combination of state machine ARN and the version number separated by a colon (:). For example, <code>stateMachineARN:1</code>.',
        }),
    ),
    creationDate: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The creation date of a state machine version.' }),
    ),
  })
  .meta({ description: 'Contains details about a specific state machine version.' })

export type StateMachineVersionListItem = z.infer<typeof StateMachineVersionListItemSchema>

export const StateMachineVersionListSchema = z.array(StateMachineVersionListItemSchema)

export type StateMachineVersionList = z.infer<typeof StateMachineVersionListSchema>

export const ListStateMachineVersionsOutputSchema = z.object({
  stateMachineVersions: z.intersection(
    StateMachineVersionListSchema,
    z.any().meta({ description: 'Versions for the state machine.' }),
  ),
  nextToken: z
    .intersection(
      PageTokenSchema,
      z
        .any()
        .meta({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
    )
    .exactOptional(),
})

export type ListStateMachineVersionsOutput = z.infer<typeof ListStateMachineVersionsOutputSchema>

export const ListStateMachineVersionsInputSchema = z.object({
  stateMachineArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the state machine.' }),
  ),
  nextToken: z
    .intersection(
      PageTokenSchema,
      z
        .any()
        .meta({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
        }),
    )
    .exactOptional(),
})

export type ListStateMachineVersionsInput = z.infer<typeof ListStateMachineVersionsInputSchema>

export const StateMachineListItemSchema = z
  .object({
    stateMachineArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) that identifies the state machine.' }),
    ),
    name: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the state machine.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
        }),
    ),
    type: z.intersection(StateMachineTypeSchema, z.any().meta({ description: '<p/>' })),
    creationDate: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date the state machine is created.' }),
    ),
  })
  .meta({ description: 'Contains details about the state machine.' })

export type StateMachineListItem = z.infer<typeof StateMachineListItemSchema>

export const StateMachineListSchema = z.array(StateMachineListItemSchema)

export type StateMachineList = z.infer<typeof StateMachineListSchema>

export const ListStateMachinesOutputSchema = z.object({
  stateMachines: StateMachineListSchema,
  nextToken: z
    .intersection(
      PageTokenSchema,
      z
        .any()
        .meta({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
    )
    .exactOptional(),
})

export type ListStateMachinesOutput = z.infer<typeof ListStateMachinesOutputSchema>

export const ListStateMachinesInputSchema = z.object({
  maxResults: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of results that are returned per call. You can use <code>nextToken</code> to obtain further pages of results. The default is 100 and the maximum allowed page size is 1000. A value of 0 uses the default.</p> <p>This is only an upper limit. The actual number of results returned per call might be fewer than the specified maximum.</p>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PageTokenSchema,
      z
        .any()
        .meta({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.',
        }),
    )
    .exactOptional(),
})

export type ListStateMachinesInput = z.infer<typeof ListStateMachinesInputSchema>

export const ListTagsForResourceOutputSchema = z.object({
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'An array of tags associated with the resource.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceOutput = z.infer<typeof ListTagsForResourceOutputSchema>

export const ListTagsForResourceInputSchema = z.object({
  resourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) for the Step Functions state machine or activity.',
      }),
  ),
})

export type ListTagsForResourceInput = z.infer<typeof ListTagsForResourceInputSchema>

export const PublishStateMachineVersionOutputSchema = z.object({
  creationDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date the version was created.' }),
  ),
  stateMachineVersionArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) (ARN) that identifies the state machine version.',
      }),
  ),
})

export type PublishStateMachineVersionOutput = z.infer<
  typeof PublishStateMachineVersionOutputSchema
>

export const PublishStateMachineVersionInputSchema = z.object({
  stateMachineArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the state machine.' }),
  ),
  revisionId: z
    .intersection(
      RevisionIdSchema,
      z
        .any()
        .meta({
          description:
            "<p>Only publish the state machine version if the current state machine's revision ID matches the specified ID.</p> <p>Use this option to avoid publishing a version if the state machine changed since you last updated it. If the specified revision ID doesn't match the state machine's current revision ID, the API returns <code>ConflictException</code>.</p> <note> <p>To specify an initial revision ID for a state machine with no revision ID assigned, specify the string <code>INITIAL</code> for the <code>revisionId</code> parameter. For example, you can specify a <code>revisionID</code> of <code>INITIAL</code> when you create a state machine using the <a>CreateStateMachine</a> API action.</p> </note>",
        }),
    )
    .exactOptional(),
  description: z
    .intersection(
      VersionDescriptionSchema,
      z.any().meta({ description: 'An optional description of the state machine version.' }),
    )
    .exactOptional(),
})

export type PublishStateMachineVersionInput = z.infer<typeof PublishStateMachineVersionInputSchema>

export const SendTaskFailureOutputSchema = z.object({})

export type SendTaskFailureOutput = z.infer<typeof SendTaskFailureOutputSchema>

export const SendTaskFailureInputSchema = z.object({
  taskToken: z.intersection(
    TaskTokenSchema,
    z
      .any()
      .meta({
        description:
          'The token that represents this task. Task tokens are generated by Step Functions when tasks are assigned to a worker, or in the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/input-output-contextobject.html">context object</a> when a workflow enters a task state. See <a>GetActivityTaskOutput$taskToken</a>.',
      }),
  ),
  error: z
    .intersection(
      SensitiveErrorSchema,
      z.any().meta({ description: 'The error code of the failure.' }),
    )
    .exactOptional(),
  cause: z
    .intersection(
      SensitiveCauseSchema,
      z.any().meta({ description: 'A more detailed explanation of the cause of the failure.' }),
    )
    .exactOptional(),
})

export type SendTaskFailureInput = z.infer<typeof SendTaskFailureInputSchema>

export const TaskDoesNotExistSchema = z.any()

export type TaskDoesNotExist = z.infer<typeof TaskDoesNotExistSchema>

export const TaskTimedOutSchema = z.any()

export type TaskTimedOut = z.infer<typeof TaskTimedOutSchema>

export const SendTaskHeartbeatOutputSchema = z.object({})

export type SendTaskHeartbeatOutput = z.infer<typeof SendTaskHeartbeatOutputSchema>

export const SendTaskHeartbeatInputSchema = z.object({
  taskToken: z.intersection(
    TaskTokenSchema,
    z
      .any()
      .meta({
        description:
          'The token that represents this task. Task tokens are generated by Step Functions when tasks are assigned to a worker, or in the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/input-output-contextobject.html">context object</a> when a workflow enters a task state. See <a>GetActivityTaskOutput$taskToken</a>.',
      }),
  ),
})

export type SendTaskHeartbeatInput = z.infer<typeof SendTaskHeartbeatInputSchema>

export const SendTaskSuccessOutputSchema = z.object({})

export type SendTaskSuccessOutput = z.infer<typeof SendTaskSuccessOutputSchema>

export const SendTaskSuccessInputSchema = z.object({
  taskToken: z.intersection(
    TaskTokenSchema,
    z
      .any()
      .meta({
        description:
          'The token that represents this task. Task tokens are generated by Step Functions when tasks are assigned to a worker, or in the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/input-output-contextobject.html">context object</a> when a workflow enters a task state. See <a>GetActivityTaskOutput$taskToken</a>.',
      }),
  ),
  output: z.intersection(
    SensitiveDataSchema,
    z
      .any()
      .meta({
        description:
          'The JSON output of the task. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
      }),
  ),
})

export type SendTaskSuccessInput = z.infer<typeof SendTaskSuccessInputSchema>

export const InvalidOutputSchema = z.any()

export type InvalidOutput = z.infer<typeof InvalidOutputSchema>

export const StartExecutionOutputSchema = z.object({
  executionArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) that identifies the execution.' }),
  ),
  startDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date the execution is started.' }),
  ),
})

export type StartExecutionOutput = z.infer<typeof StartExecutionOutputSchema>

export const StartExecutionInputSchema = z.object({
  stateMachineArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          "<p>The Amazon Resource Name (ARN) of the state machine to execute.</p> <p>The <code>stateMachineArn</code> parameter accepts one of the following inputs:</p> <ul> <li> <p> <b>An unqualified state machine ARN</b> – Refers to a state machine ARN that isn't qualified with a version or alias ARN. The following is an example of an unqualified state machine ARN.</p> <p> <code>arn:&lt;partition&gt;:states:&lt;region&gt;:&lt;account-id&gt;:stateMachine:&lt;myStateMachine&gt;</code> </p> <p>Step Functions doesn't associate state machine executions that you start with an unqualified ARN with a version. This is true even if that version uses the same revision that the execution used.</p> </li> <li> <p> <b>A state machine version ARN</b> – Refers to a version ARN, which is a combination of state machine ARN and the version number separated by a colon (:). The following is an example of the ARN for version 10. </p> <p> <code>arn:&lt;partition&gt;:states:&lt;region&gt;:&lt;account-id&gt;:stateMachine:&lt;myStateMachine&gt;:10</code> </p> <p>Step Functions doesn't associate executions that you start with a version ARN with any aliases that point to that version.</p> </li> <li> <p> <b>A state machine alias ARN</b> – Refers to an alias ARN, which is a combination of state machine ARN and the alias name separated by a colon (:). The following is an example of the ARN for an alias named <code>PROD</code>.</p> <p> <code>arn:&lt;partition&gt;:states:&lt;region&gt;:&lt;account-id&gt;:stateMachine:&lt;myStateMachine:PROD&gt;</code> </p> <p>Step Functions associates executions that you start with an alias ARN with that alias and the state machine version used for that execution.</p> </li> </ul>",
      }),
  ),
  name: z
    .intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            '<p>Optional name of the execution. This name must be unique for your Amazon Web Services account, Region, and state machine for 90 days. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/limits.html#service-limits-state-machine-executions"> Limits Related to State Machine Executions</a> in the <i>Step Functions Developer Guide</i>.</p> <p>A name must <i>not</i> contain:</p> <ul> <li> <p>white space</p> </li> <li> <p>brackets <code>&lt; &gt; { } [ ]</code> </p> </li> <li> <p>wildcard characters <code>? *</code> </p> </li> <li> <p>special characters <code>" # % \\ ^ | ~ ` $ &amp; , ; : /</code> </p> </li> <li> <p>control characters (<code>U+0000-001F</code>, <code>U+007F-009F</code>)</p> </li> </ul> <p>To enable logging with CloudWatch Logs, the name should only contain 0-9, A-Z, a-z, - and _.</p>',
        }),
    )
    .exactOptional(),
  input: z
    .intersection(
      SensitiveDataSchema,
      z
        .any()
        .meta({
          description:
            '<p>The string that contains the JSON input data for the execution, for example:</p> <p> <code>"input": "{\\"first_name\\" : \\"test\\"}"</code> </p> <note> <p>If you don\'t include any JSON input data, you still must include the two braces, for example: <code>"input": "{}"</code> </p> </note> <p>Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.</p>',
        }),
    )
    .exactOptional(),
  traceHeader: z
    .intersection(
      TraceHeaderSchema,
      z
        .any()
        .meta({
          description:
            'Passes the X-Ray trace header. The trace header can also be passed in the request payload.',
        }),
    )
    .exactOptional(),
})

export type StartExecutionInput = z.infer<typeof StartExecutionInputSchema>

export const ExecutionLimitExceededSchema = z.any()

export type ExecutionLimitExceeded = z.infer<typeof ExecutionLimitExceededSchema>

export const ExecutionAlreadyExistsSchema = z.any()

export type ExecutionAlreadyExists = z.infer<typeof ExecutionAlreadyExistsSchema>

export const InvalidExecutionInputSchema = z.any()

export type InvalidExecutionInput = z.infer<typeof InvalidExecutionInputSchema>

export const SyncExecutionStatusSchema = z.enum(['SUCCEEDED', 'FAILED', 'TIMED_OUT'])

export type SyncExecutionStatus = z.infer<typeof SyncExecutionStatusSchema>

export const BilledMemoryUsedSchema = z.int().min(0)

export type BilledMemoryUsed = z.infer<typeof BilledMemoryUsedSchema>

export const BilledDurationSchema = z.int().min(0)

export type BilledDuration = z.infer<typeof BilledDurationSchema>

export const BillingDetailsSchema = z
  .object({
    billedMemoryUsedInMB: z
      .intersection(
        BilledMemoryUsedSchema,
        z.any().meta({ description: 'Billed memory consumption of your workflow, in MB.' }),
      )
      .exactOptional(),
    billedDurationInMilliseconds: z
      .intersection(
        BilledDurationSchema,
        z.any().meta({ description: 'Billed duration of your workflow, in milliseconds.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that describes workflow billing details.' })

export type BillingDetails = z.infer<typeof BillingDetailsSchema>

export const StartSyncExecutionOutputSchema = z.object({
  executionArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) that identifies the execution.' }),
  ),
  stateMachineArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) that identifies the state machine.' }),
    )
    .exactOptional(),
  name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the execution.' }))
    .exactOptional(),
  startDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date the execution is started.' }),
  ),
  stopDate: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({ description: 'If the execution has already ended, the date the execution stopped.' }),
  ),
  status: z.intersection(
    SyncExecutionStatusSchema,
    z.any().meta({ description: 'The current status of the execution.' }),
  ),
  error: z
    .intersection(
      SensitiveErrorSchema,
      z.any().meta({ description: 'The error code of the failure.' }),
    )
    .exactOptional(),
  cause: z
    .intersection(
      SensitiveCauseSchema,
      z.any().meta({ description: 'A more detailed explanation of the cause of the failure.' }),
    )
    .exactOptional(),
  input: z
    .intersection(
      SensitiveDataSchema,
      z
        .any()
        .meta({
          description:
            'The string that contains the JSON input data of the execution. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.',
        }),
    )
    .exactOptional(),
  inputDetails: CloudWatchEventsExecutionDataDetailsSchema.exactOptional(),
  output: z
    .intersection(
      SensitiveDataSchema,
      z
        .any()
        .meta({
          description:
            '<p>The JSON output data of the execution. Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.</p> <note> <p>This field is set only if the execution succeeds. If the execution fails, this field is null.</p> </note>',
        }),
    )
    .exactOptional(),
  outputDetails: CloudWatchEventsExecutionDataDetailsSchema.exactOptional(),
  traceHeader: z
    .intersection(
      TraceHeaderSchema,
      z.any().meta({ description: 'The X-Ray trace header that was passed to the execution.' }),
    )
    .exactOptional(),
  billingDetails: z
    .intersection(
      BillingDetailsSchema,
      z
        .any()
        .meta({
          description:
            'An object that describes workflow billing details, including billed duration and memory use.',
        }),
    )
    .exactOptional(),
})

export type StartSyncExecutionOutput = z.infer<typeof StartSyncExecutionOutputSchema>

export const StartSyncExecutionInputSchema = z.object({
  stateMachineArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) of the state machine to execute.' }),
  ),
  name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the execution.' }))
    .exactOptional(),
  input: z
    .intersection(
      SensitiveDataSchema,
      z
        .any()
        .meta({
          description:
            '<p>The string that contains the JSON input data for the execution, for example:</p> <p> <code>"input": "{\\"first_name\\" : \\"test\\"}"</code> </p> <note> <p>If you don\'t include any JSON input data, you still must include the two braces, for example: <code>"input": "{}"</code> </p> </note> <p>Length constraints apply to the payload size, and are expressed as bytes in UTF-8 encoding.</p>',
        }),
    )
    .exactOptional(),
  traceHeader: z
    .intersection(
      TraceHeaderSchema,
      z
        .any()
        .meta({
          description:
            'Passes the X-Ray trace header. The trace header can also be passed in the request payload.',
        }),
    )
    .exactOptional(),
})

export type StartSyncExecutionInput = z.infer<typeof StartSyncExecutionInputSchema>

export const StopExecutionOutputSchema = z.object({
  stopDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date the execution is stopped.' }),
  ),
})

export type StopExecutionOutput = z.infer<typeof StopExecutionOutputSchema>

export const StopExecutionInputSchema = z.object({
  executionArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the execution to stop.' }),
  ),
  error: z
    .intersection(
      SensitiveErrorSchema,
      z.any().meta({ description: 'The error code of the failure.' }),
    )
    .exactOptional(),
  cause: z
    .intersection(
      SensitiveCauseSchema,
      z.any().meta({ description: 'A more detailed explanation of the cause of the failure.' }),
    )
    .exactOptional(),
})

export type StopExecutionInput = z.infer<typeof StopExecutionInputSchema>

export const TagResourceOutputSchema = z.object({})

export type TagResourceOutput = z.infer<typeof TagResourceOutputSchema>

export const TagResourceInputSchema = z.object({
  resourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) for the Step Functions state machine or activity.',
      }),
  ),
  tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description:
          '<p>The list of tags to add to a resource.</p> <p>Tags may only contain Unicode letters, digits, white space, or these symbols: <code>_ . : / = + - @</code>.</p>',
      }),
  ),
})

export type TagResourceInput = z.infer<typeof TagResourceInputSchema>

export const UntagResourceOutputSchema = z.object({})

export type UntagResourceOutput = z.infer<typeof UntagResourceOutputSchema>

export const TagKeyListSchema = z.array(TagKeySchema)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceInputSchema = z.object({
  resourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) for the Step Functions state machine or activity.',
      }),
  ),
  tagKeys: z.intersection(
    TagKeyListSchema,
    z.any().meta({ description: 'The list of tags to remove from the resource.' }),
  ),
})

export type UntagResourceInput = z.infer<typeof UntagResourceInputSchema>

export const UpdateMapRunOutputSchema = z.object({})

export type UpdateMapRunOutput = z.infer<typeof UpdateMapRunOutputSchema>

export const UpdateMapRunInputSchema = z.object({
  mapRunArn: z.intersection(
    LongArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of a Map Run.' }),
  ),
  maxConcurrency: z
    .intersection(
      MaxConcurrencySchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of child workflow executions that can be specified to run in parallel for the Map Run at the same time.',
        }),
    )
    .exactOptional(),
  toleratedFailurePercentage: z
    .intersection(
      ToleratedFailurePercentageSchema,
      z
        .any()
        .meta({ description: 'The maximum percentage of failed items before the Map Run fails.' }),
    )
    .exactOptional(),
  toleratedFailureCount: z
    .intersection(
      ToleratedFailureCountSchema,
      z.any().meta({ description: 'The maximum number of failed items before the Map Run fails.' }),
    )
    .exactOptional(),
})

export type UpdateMapRunInput = z.infer<typeof UpdateMapRunInputSchema>

export const UpdateStateMachineOutputSchema = z.object({
  updateDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date and time the state machine was updated.' }),
  ),
  revisionId: z
    .intersection(
      RevisionIdSchema,
      z.any().meta({ description: 'The revision identifier for the updated state machine.' }),
    )
    .exactOptional(),
  stateMachineVersionArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            "<p>The Amazon Resource Name (ARN) of the published state machine version.</p> <p>If the <code>publish</code> parameter isn't set to <code>true</code>, this field returns null.</p>",
        }),
    )
    .exactOptional(),
})

export type UpdateStateMachineOutput = z.infer<typeof UpdateStateMachineOutputSchema>

export const UpdateStateMachineInputSchema = z.object({
  stateMachineArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the state machine.' }),
  ),
  definition: z
    .intersection(
      DefinitionSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon States Language definition of the state machine. See <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-amazon-states-language.html">Amazon States Language</a>.',
        }),
    )
    .exactOptional(),
  roleArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the IAM role of the state machine.',
        }),
    )
    .exactOptional(),
  loggingConfiguration: z
    .intersection(
      LoggingConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Use the <code>LoggingConfiguration</code> data type to set CloudWatch Logs options.',
        }),
    )
    .exactOptional(),
  tracingConfiguration: z
    .intersection(
      TracingConfigurationSchema,
      z.any().meta({ description: 'Selects whether X-Ray tracing is enabled.' }),
    )
    .exactOptional(),
  publish: z
    .intersection(
      PublishSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether the state machine version is published. The default is <code>false</code>. To publish a version after updating the state machine, set <code>publish</code> to <code>true</code>.',
        }),
    )
    .exactOptional(),
  versionDescription: z
    .intersection(
      VersionDescriptionSchema,
      z
        .any()
        .meta({
          description:
            "<p>An optional description of the state machine version to publish.</p> <p>You can only specify the <code>versionDescription</code> parameter if you've set <code>publish</code> to <code>true</code>.</p>",
        }),
    )
    .exactOptional(),
})

export type UpdateStateMachineInput = z.infer<typeof UpdateStateMachineInputSchema>

export const MissingRequiredParameterSchema = z.any()

export type MissingRequiredParameter = z.infer<typeof MissingRequiredParameterSchema>

export const UpdateStateMachineAliasOutputSchema = z.object({
  updateDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date and time the state machine alias was updated.' }),
  ),
})

export type UpdateStateMachineAliasOutput = z.infer<typeof UpdateStateMachineAliasOutputSchema>

export const UpdateStateMachineAliasInputSchema = z.object({
  stateMachineAliasArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the state machine alias.' }),
  ),
  description: z
    .intersection(
      AliasDescriptionSchema,
      z.any().meta({ description: 'A description of the state machine alias.' }),
    )
    .exactOptional(),
  routingConfiguration: z
    .intersection(
      RoutingConfigurationListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The routing configuration of the state machine alias.</p> <p>An array of <code>RoutingConfig</code> objects that specifies up to two state machine versions that the alias starts executions for.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateStateMachineAliasInput = z.infer<typeof UpdateStateMachineAliasInputSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSStepFunctionsCreateActivityHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.CreateActivity'),
  }),
  json: CreateActivityInputSchema,
  response: CreateActivityOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsCreateStateMachineHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.CreateStateMachine'),
  }),
  json: CreateStateMachineInputSchema,
  response: CreateStateMachineOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsCreateStateMachineAliasHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.CreateStateMachineAlias'),
  }),
  json: CreateStateMachineAliasInputSchema,
  response: CreateStateMachineAliasOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsDeleteActivityHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.DeleteActivity'),
  }),
  json: DeleteActivityInputSchema,
  response: DeleteActivityOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsDeleteStateMachineHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.DeleteStateMachine'),
  }),
  json: DeleteStateMachineInputSchema,
  response: DeleteStateMachineOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsDeleteStateMachineAliasHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.DeleteStateMachineAlias'),
  }),
  json: DeleteStateMachineAliasInputSchema,
  response: DeleteStateMachineAliasOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsDeleteStateMachineVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.DeleteStateMachineVersion'),
  }),
  json: DeleteStateMachineVersionInputSchema,
  response: DeleteStateMachineVersionOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsDescribeActivityHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.DescribeActivity'),
  }),
  json: DescribeActivityInputSchema,
  response: DescribeActivityOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsDescribeExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.DescribeExecution'),
  }),
  json: DescribeExecutionInputSchema,
  response: DescribeExecutionOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsDescribeMapRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.DescribeMapRun'),
  }),
  json: DescribeMapRunInputSchema,
  response: DescribeMapRunOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsDescribeStateMachineHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.DescribeStateMachine'),
  }),
  json: DescribeStateMachineInputSchema,
  response: DescribeStateMachineOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsDescribeStateMachineAliasHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.DescribeStateMachineAlias'),
  }),
  json: DescribeStateMachineAliasInputSchema,
  response: DescribeStateMachineAliasOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsDescribeStateMachineForExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.DescribeStateMachineForExecution'),
  }),
  json: DescribeStateMachineForExecutionInputSchema,
  response: DescribeStateMachineForExecutionOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsGetActivityTaskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.GetActivityTask'),
  }),
  json: GetActivityTaskInputSchema,
  response: GetActivityTaskOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsGetExecutionHistoryHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.GetExecutionHistory'),
  }),
  json: GetExecutionHistoryInputSchema,
  response: GetExecutionHistoryOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsListActivitiesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.ListActivities'),
  }),
  json: ListActivitiesInputSchema,
  response: ListActivitiesOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsListExecutionsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.ListExecutions'),
  }),
  json: ListExecutionsInputSchema,
  response: ListExecutionsOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsListMapRunsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.ListMapRuns'),
  }),
  json: ListMapRunsInputSchema,
  response: ListMapRunsOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsListStateMachineAliasesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.ListStateMachineAliases'),
  }),
  json: ListStateMachineAliasesInputSchema,
  response: ListStateMachineAliasesOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsListStateMachineVersionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.ListStateMachineVersions'),
  }),
  json: ListStateMachineVersionsInputSchema,
  response: ListStateMachineVersionsOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsListStateMachinesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.ListStateMachines'),
  }),
  json: ListStateMachinesInputSchema,
  response: ListStateMachinesOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.ListTagsForResource'),
  }),
  json: ListTagsForResourceInputSchema,
  response: ListTagsForResourceOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsPublishStateMachineVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.PublishStateMachineVersion'),
  }),
  json: PublishStateMachineVersionInputSchema,
  response: PublishStateMachineVersionOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsSendTaskFailureHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.SendTaskFailure'),
  }),
  json: SendTaskFailureInputSchema,
  response: SendTaskFailureOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsSendTaskHeartbeatHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.SendTaskHeartbeat'),
  }),
  json: SendTaskHeartbeatInputSchema,
  response: SendTaskHeartbeatOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsSendTaskSuccessHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.SendTaskSuccess'),
  }),
  json: SendTaskSuccessInputSchema,
  response: SendTaskSuccessOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsStartExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.StartExecution'),
  }),
  json: StartExecutionInputSchema,
  response: StartExecutionOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsStartSyncExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.StartSyncExecution'),
  }),
  json: StartSyncExecutionInputSchema,
  response: StartSyncExecutionOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsStopExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.StopExecution'),
  }),
  json: StopExecutionInputSchema,
  response: StopExecutionOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.TagResource'),
  }),
  json: TagResourceInputSchema,
  response: TagResourceOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsUntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.UntagResource'),
  }),
  json: UntagResourceInputSchema,
  response: UntagResourceOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsUpdateMapRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.UpdateMapRun'),
  }),
  json: UpdateMapRunInputSchema,
  response: UpdateMapRunOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsUpdateStateMachineHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.UpdateStateMachine'),
  }),
  json: UpdateStateMachineInputSchema,
  response: UpdateStateMachineOutputSchema,
})

export const postXAmzTargetAWSStepFunctionsUpdateStateMachineAliasHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSStepFunctions.UpdateStateMachineAlias'),
  }),
  json: UpdateStateMachineAliasInputSchema,
  response: UpdateStateMachineAliasOutputSchema,
})
