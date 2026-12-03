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

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const CapacityProviderStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('INACTIVE')],
  { ref: 'CapacityProviderStatus' },
)

export type CapacityProviderStatus = Static<typeof CapacityProviderStatusSchema>

export const ManagedScalingStatusSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'ManagedScalingStatus' },
)

export type ManagedScalingStatus = Static<typeof ManagedScalingStatusSchema>

export const ManagedScalingTargetCapacitySchema = Type.Integer({
  ref: 'ManagedScalingTargetCapacity',
  minimum: 1,
  maximum: 100,
})

export type ManagedScalingTargetCapacity = Static<typeof ManagedScalingTargetCapacitySchema>

export const ManagedScalingStepSizeSchema = Type.Integer({
  ref: 'ManagedScalingStepSize',
  minimum: 1,
  maximum: 10000,
})

export type ManagedScalingStepSize = Static<typeof ManagedScalingStepSizeSchema>

export const ManagedScalingInstanceWarmupPeriodSchema = Type.Integer({
  ref: 'ManagedScalingInstanceWarmupPeriod',
  minimum: 0,
  maximum: 10000,
})

export type ManagedScalingInstanceWarmupPeriod = Static<
  typeof ManagedScalingInstanceWarmupPeriodSchema
>

export const ManagedScalingSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        ManagedScalingStatusSchema,
        Type.Any({
          description: 'Determines whether to use managed scaling for the capacity provider.',
        }),
      ]),
    ),
    targetCapacity: Type.Optional(
      Type.Intersect([
        ManagedScalingTargetCapacitySchema,
        Type.Any({
          description:
            'The target capacity utilization as a percentage for the capacity provider. The specified value must be greater than <code>0</code> and less than or equal to <code>100</code>. For example, if you want the capacity provider to maintain 10% spare capacity, then that means the utilization is 90%, so use a <code>targetCapacity</code> of <code>90</code>. The default value of <code>100</code> percent results in the Amazon EC2 instances in your Auto Scaling group being completely used.',
        }),
      ]),
    ),
    minimumScalingStepSize: Type.Optional(
      Type.Intersect([
        ManagedScalingStepSizeSchema,
        Type.Any({
          description:
            '<p>The minimum number of Amazon EC2 instances that Amazon ECS will scale out at one time. The scale in process is not affected by this parameter If this parameter is omitted, the default value of <code>1</code> is used.</p> <p>When additional capacity is required, Amazon ECS will scale up the minimum scaling step size even if the actual demand is less than the minimum scaling step size.</p> <p>If you use a capacity provider with an Auto Scaling group configured with more than one Amazon EC2 instance type or Availability Zone, Amazon ECS will scale up by the exact minimum scaling step size value and will ignore both the maximum scaling step size as well as the capacity demand.</p>',
        }),
      ]),
    ),
    maximumScalingStepSize: Type.Optional(
      Type.Intersect([
        ManagedScalingStepSizeSchema,
        Type.Any({
          description:
            'The maximum number of Amazon EC2 instances that Amazon ECS will scale out at one time. The scale in process is not affected by this parameter. If this parameter is omitted, the default value of <code>10000</code> is used.',
        }),
      ]),
    ),
    instanceWarmupPeriod: Type.Optional(
      Type.Intersect([
        ManagedScalingInstanceWarmupPeriodSchema,
        Type.Any({
          description:
            'The period of time, in seconds, after a newly launched Amazon EC2 instance can contribute to CloudWatch metrics for Auto Scaling group. If this parameter is omitted, the default value of <code>300</code> seconds is used.',
        }),
      ]),
    ),
  },
  {
    ref: 'ManagedScaling',
    description:
      '<p>The managed scaling settings for the Auto Scaling group capacity provider.</p> <p>When managed scaling is turned on, Amazon ECS manages the scale-in and scale-out actions of the Auto Scaling group. Amazon ECS manages a target tracking scaling policy using an Amazon ECS managed CloudWatch metric with the specified <code>targetCapacity</code> value as the target value for the metric. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/asg-capacity-providers.html#asg-capacity-providers-managed-scaling">Using managed scaling</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>If managed scaling is off, the user must manage the scaling of the Auto Scaling group.</p>',
  },
)

export type ManagedScaling = Static<typeof ManagedScalingSchema>

export const ManagedTerminationProtectionSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'ManagedTerminationProtection' },
)

export type ManagedTerminationProtection = Static<typeof ManagedTerminationProtectionSchema>

export const AutoScalingGroupProviderSchema = Type.Object(
  {
    autoScalingGroupArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) that identifies the Auto Scaling group, or the Auto Scaling group name.',
      }),
    ]),
    managedScaling: Type.Optional(
      Type.Intersect([
        ManagedScalingSchema,
        Type.Any({
          description: 'he managed scaling settings for the Auto Scaling group capacity provider.',
        }),
      ]),
    ),
    managedTerminationProtection: Type.Optional(
      Type.Intersect([
        ManagedTerminationProtectionSchema,
        Type.Any({
          description:
            '<p>The managed termination protection setting to use for the Auto Scaling group capacity provider. This determines whether the Auto Scaling group has managed termination protection. The default is off.</p> <important> <p>When using managed termination protection, managed scaling must also be used otherwise managed termination protection doesn\'t work.</p> </important> <p>When managed termination protection is on, Amazon ECS prevents the Amazon EC2 instances in an Auto Scaling group that contain tasks from being terminated during a scale-in action. The Auto Scaling group and each instance in the Auto Scaling group must have instance protection from scale-in actions on as well. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-instance-termination.html#instance-protection">Instance Protection</a> in the <i>Auto Scaling User Guide</i>.</p> <p>When managed termination protection is off, your Amazon EC2 instances aren\'t protected from termination when the Auto Scaling group scales in.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'AutoScalingGroupProvider',
    description: 'The details of the Auto Scaling group for the capacity provider.',
  },
)

export type AutoScalingGroupProvider = Static<typeof AutoScalingGroupProviderSchema>

export const CapacityProviderUpdateStatusSchema = Type.Union(
  [
    Type.Literal('DELETE_IN_PROGRESS'),
    Type.Literal('DELETE_COMPLETE'),
    Type.Literal('DELETE_FAILED'),
    Type.Literal('UPDATE_IN_PROGRESS'),
    Type.Literal('UPDATE_COMPLETE'),
    Type.Literal('UPDATE_FAILED'),
  ],
  { ref: 'CapacityProviderUpdateStatus' },
)

export type CapacityProviderUpdateStatus = Static<typeof CapacityProviderUpdateStatusSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    key: Type.Optional(
      Type.Intersect([
        TagKeySchema,
        Type.Any({
          description:
            'One part of a key-value pair that make up a tag. A <code>key</code> is a general label that acts like a category for more specific tag values.',
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({
          description:
            'The optional part of a key-value pair that make up a tag. A <code>value</code> acts as a descriptor within a tag category (key).',
        }),
      ]),
    ),
  },
  {
    ref: 'Tag',
    description:
      '<p>The metadata that you apply to a resource to help you categorize and organize them. Each tag consists of a key and an optional value. You define them.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagsSchema = Type.Array(TagSchema, { ref: 'Tags', minItems: 0, maxItems: 50 })

export type Tags = Static<typeof TagsSchema>

export const CapacityProviderSchema = Type.Object(
  {
    capacityProviderArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) that identifies the capacity provider.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the capacity provider.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        CapacityProviderStatusSchema,
        Type.Any({
          description:
            'The current status of the capacity provider. Only capacity providers in an <code>ACTIVE</code> state can be used in a cluster. When a capacity provider is successfully deleted, it has an <code>INACTIVE</code> status.',
        }),
      ]),
    ),
    autoScalingGroupProvider: Type.Optional(
      Type.Intersect([
        AutoScalingGroupProviderSchema,
        Type.Any({ description: 'The Auto Scaling group settings for the capacity provider.' }),
      ]),
    ),
    updateStatus: Type.Optional(
      Type.Intersect([
        CapacityProviderUpdateStatusSchema,
        Type.Any({
          description:
            "<p>The update status of the capacity provider. The following are the possible states that is returned.</p> <dl> <dt>DELETE_IN_PROGRESS</dt> <dd> <p>The capacity provider is in the process of being deleted.</p> </dd> <dt>DELETE_COMPLETE</dt> <dd> <p>The capacity provider was successfully deleted and has an <code>INACTIVE</code> status.</p> </dd> <dt>DELETE_FAILED</dt> <dd> <p>The capacity provider can't be deleted. The update status reason provides further details about why the delete failed.</p> </dd> </dl>",
        }),
      ]),
    ),
    updateStatusReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The update status reason. This provides further details about the update status for the capacity provider.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>The metadata that you apply to the capacity provider to help you categorize and organize it. Each tag consists of a key and an optional value. You define both.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CapacityProvider', description: 'The details for a capacity provider.' },
)

export type CapacityProvider = Static<typeof CapacityProviderSchema>

export const CreateCapacityProviderResponseSchema = Type.Object(
  {
    capacityProvider: Type.Optional(
      Type.Intersect([
        CapacityProviderSchema,
        Type.Any({ description: 'The full description of the new capacity provider.' }),
      ]),
    ),
  },
  { ref: 'CreateCapacityProviderResponse' },
)

export type CreateCapacityProviderResponse = Static<typeof CreateCapacityProviderResponseSchema>

export const CreateCapacityProviderRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the capacity provider. Up to 255 characters are allowed. They include letters (both upper and lowercase letters), numbers, underscores (_), and hyphens (-). The name can\'t be prefixed with "<code>aws</code>", "<code>ecs</code>", or "<code>fargate</code>".',
      }),
    ]),
    autoScalingGroupProvider: Type.Intersect([
      AutoScalingGroupProviderSchema,
      Type.Any({ description: 'The details of the Auto Scaling group for the capacity provider.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>The metadata that you apply to the capacity provider to categorize and organize them more conveniently. Each tag consists of a key and an optional value. You define both of them.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreateCapacityProviderRequest' },
)

export type CreateCapacityProviderRequest = Static<typeof CreateCapacityProviderRequestSchema>

export const ServerExceptionSchema = Type.Any({ ref: 'ServerException' })

export type ServerException = Static<typeof ServerExceptionSchema>

export const ClientExceptionSchema = Type.Any({ ref: 'ClientException' })

export type ClientException = Static<typeof ClientExceptionSchema>

export const InvalidParameterExceptionSchema = Type.Any({ ref: 'InvalidParameterException' })

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const UpdateInProgressExceptionSchema = Type.Any({ ref: 'UpdateInProgressException' })

export type UpdateInProgressException = Static<typeof UpdateInProgressExceptionSchema>

export const ExecuteCommandLoggingSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('DEFAULT'), Type.Literal('OVERRIDE')],
  { ref: 'ExecuteCommandLogging' },
)

export type ExecuteCommandLogging = Static<typeof ExecuteCommandLoggingSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const ExecuteCommandLogConfigurationSchema = Type.Object(
  {
    cloudWatchLogGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the CloudWatch log group to send logs to.</p> <note> <p>The CloudWatch log group must already be created.</p> </note>',
        }),
      ]),
    ),
    cloudWatchEncryptionEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Determines whether to use encryption on the CloudWatch logs. If not specified, encryption will be off.',
        }),
      ]),
    ),
    s3BucketName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the S3 bucket to send logs to.</p> <note> <p>The S3 bucket must already be created.</p> </note>',
        }),
      ]),
    ),
    s3EncryptionEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Determines whether to use encryption on the S3 logs. If not specified, encryption is not used.',
        }),
      ]),
    ),
    s3KeyPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'An optional folder in the S3 bucket to place logs in.' }),
      ]),
    ),
  },
  {
    ref: 'ExecuteCommandLogConfiguration',
    description:
      'The log configuration for the results of the execute command actions. The logs can be sent to CloudWatch Logs or an Amazon S3 bucket.',
  },
)

export type ExecuteCommandLogConfiguration = Static<typeof ExecuteCommandLogConfigurationSchema>

export const ExecuteCommandConfigurationSchema = Type.Object(
  {
    kmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specify an Key Management Service key ID to encrypt the data between the local client and the container.',
        }),
      ]),
    ),
    logging: Type.Optional(
      Type.Intersect([
        ExecuteCommandLoggingSchema,
        Type.Any({
          description:
            "<p>The log setting to use for redirecting logs for your execute command results. The following log settings are available.</p> <ul> <li> <p> <code>NONE</code>: The execute command session is not logged.</p> </li> <li> <p> <code>DEFAULT</code>: The <code>awslogs</code> configuration in the task definition is used. If no logging parameter is specified, it defaults to this value. If no <code>awslogs</code> log driver is configured in the task definition, the output won't be logged.</p> </li> <li> <p> <code>OVERRIDE</code>: Specify the logging details as a part of <code>logConfiguration</code>. If the <code>OVERRIDE</code> logging option is specified, the <code>logConfiguration</code> is required.</p> </li> </ul>",
        }),
      ]),
    ),
    logConfiguration: Type.Optional(
      Type.Intersect([
        ExecuteCommandLogConfigurationSchema,
        Type.Any({
          description:
            'The log configuration for the results of the execute command actions. The logs can be sent to CloudWatch Logs or an Amazon S3 bucket. When <code>logging=OVERRIDE</code> is specified, a <code>logConfiguration</code> must be provided.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExecuteCommandConfiguration',
    description: 'The details of the execute command configuration.',
  },
)

export type ExecuteCommandConfiguration = Static<typeof ExecuteCommandConfigurationSchema>

export const ClusterConfigurationSchema = Type.Object(
  {
    executeCommandConfiguration: Type.Optional(
      Type.Intersect([
        ExecuteCommandConfigurationSchema,
        Type.Any({ description: 'The details of the execute command configuration.' }),
      ]),
    ),
  },
  {
    ref: 'ClusterConfiguration',
    description: 'The execute command configuration for the cluster.',
  },
)

export type ClusterConfiguration = Static<typeof ClusterConfigurationSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const KeyValuePairSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the key-value pair. For environment variables, this is the name of the environment variable.',
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The value of the key-value pair. For environment variables, this is the value of the environment variable.',
        }),
      ]),
    ),
  },
  { ref: 'KeyValuePair', description: 'A key-value pair object.' },
)

export type KeyValuePair = Static<typeof KeyValuePairSchema>

export const StatisticsSchema = Type.Array(KeyValuePairSchema, { ref: 'Statistics' })

export type Statistics = Static<typeof StatisticsSchema>

export const ClusterSettingNameSchema = Type.Literal('containerInsights', {
  ref: 'ClusterSettingName',
})

export type ClusterSettingName = Static<typeof ClusterSettingNameSchema>

export const ClusterSettingSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ClusterSettingNameSchema,
        Type.Any({
          description:
            'The name of the cluster setting. The value is <code>containerInsights</code> .',
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The value to set for the cluster setting. The supported values are <code>enabled</code> and <code>disabled</code>. </p> <p>If you set <code>name</code> to <code>containerInsights</code> and <code>value</code> to <code>enabled</code>, CloudWatch Container Insights will be on for the cluster, otherwise it will be off unless the <code>containerInsights</code> account setting is turned on. If a cluster value is specified, it will override the <code>containerInsights</code> value set with <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_PutAccountSetting.html">PutAccountSetting</a> or <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_PutAccountSettingDefault.html">PutAccountSettingDefault</a>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ClusterSetting',
    description:
      'The settings to use when creating a cluster. This parameter is used to turn on CloudWatch Container Insights for a cluster.',
  },
)

export type ClusterSetting = Static<typeof ClusterSettingSchema>

export const ClusterSettingsSchema = Type.Array(ClusterSettingSchema, { ref: 'ClusterSettings' })

export type ClusterSettings = Static<typeof ClusterSettingsSchema>

export const StringListSchema = Type.Array(StringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const CapacityProviderStrategyItemWeightSchema = Type.Integer({
  ref: 'CapacityProviderStrategyItemWeight',
  minimum: 0,
  maximum: 1000,
})

export type CapacityProviderStrategyItemWeight = Static<
  typeof CapacityProviderStrategyItemWeightSchema
>

export const CapacityProviderStrategyItemBaseSchema = Type.Integer({
  ref: 'CapacityProviderStrategyItemBase',
  minimum: 0,
  maximum: 100000,
})

export type CapacityProviderStrategyItemBase = Static<typeof CapacityProviderStrategyItemBaseSchema>

export const CapacityProviderStrategyItemSchema = Type.Object(
  {
    capacityProvider: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The short name of the capacity provider.' }),
    ]),
    weight: Type.Optional(
      Type.Intersect([
        CapacityProviderStrategyItemWeightSchema,
        Type.Any({
          description:
            "<p>The <i>weight</i> value designates the relative percentage of the total number of tasks launched that should use the specified capacity provider. The <code>weight</code> value is taken into consideration after the <code>base</code> value, if defined, is satisfied.</p> <p>If no <code>weight</code> value is specified, the default value of <code>0</code> is used. When multiple capacity providers are specified within a capacity provider strategy, at least one of the capacity providers must have a weight value greater than zero and any capacity providers with a weight of <code>0</code> can't be used to place tasks. If you specify multiple capacity providers in a strategy that all have a weight of <code>0</code>, any <code>RunTask</code> or <code>CreateService</code> actions using the capacity provider strategy will fail.</p> <p>An example scenario for using weights is defining a strategy that contains two capacity providers and both have a weight of <code>1</code>, then when the <code>base</code> is satisfied, the tasks will be split evenly across the two capacity providers. Using that same logic, if you specify a weight of <code>1</code> for <i>capacityProviderA</i> and a weight of <code>4</code> for <i>capacityProviderB</i>, then for every one task that's run using <i>capacityProviderA</i>, four tasks would use <i>capacityProviderB</i>.</p>",
        }),
      ]),
    ),
    base: Type.Optional(
      Type.Intersect([
        CapacityProviderStrategyItemBaseSchema,
        Type.Any({
          description:
            'The <i>base</i> value designates how many tasks, at a minimum, to run on the specified capacity provider. Only one capacity provider in a capacity provider strategy can have a <i>base</i> defined. If no value is specified, the default value of <code>0</code> is used.',
        }),
      ]),
    ),
  },
  {
    ref: 'CapacityProviderStrategyItem',
    description:
      '<p>The details of a capacity provider strategy. A capacity provider strategy can be set when using the <a>RunTask</a> or <a>CreateCluster</a> APIs or as the default capacity provider strategy for a cluster with the <a>CreateCluster</a> API.</p> <p>Only capacity providers that are already associated with a cluster and have an <code>ACTIVE</code> or <code>UPDATING</code> status can be used in a capacity provider strategy. The <a>PutClusterCapacityProviders</a> API is used to associate a capacity provider with a cluster.</p> <p>If specifying a capacity provider that uses an Auto Scaling group, the capacity provider must already be created. New Auto Scaling group capacity providers can be created with the <a>CreateCapacityProvider</a> API operation.</p> <p>To use a Fargate capacity provider, specify either the <code>FARGATE</code> or <code>FARGATE_SPOT</code> capacity providers. The Fargate capacity providers are available to all accounts and only need to be associated with a cluster to be used in a capacity provider strategy.</p> <p>A capacity provider strategy may contain a maximum of 6 capacity providers.</p>',
  },
)

export type CapacityProviderStrategyItem = Static<typeof CapacityProviderStrategyItemSchema>

export const CapacityProviderStrategySchema = Type.Array(CapacityProviderStrategyItemSchema, {
  ref: 'CapacityProviderStrategy',
})

export type CapacityProviderStrategy = Static<typeof CapacityProviderStrategySchema>

export const AttachmentDetailsSchema = Type.Array(KeyValuePairSchema, { ref: 'AttachmentDetails' })

export type AttachmentDetails = Static<typeof AttachmentDetailsSchema>

export const AttachmentSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the attachment.' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The type of the attachment, such as <code>ElasticNetworkInterface</code>.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The status of the attachment. Valid values are <code>PRECREATED</code>, <code>CREATED</code>, <code>ATTACHING</code>, <code>ATTACHED</code>, <code>DETACHING</code>, <code>DETACHED</code>, <code>DELETED</code>, and <code>FAILED</code>.',
        }),
      ]),
    ),
    details: Type.Optional(
      Type.Intersect([
        AttachmentDetailsSchema,
        Type.Any({
          description:
            'Details of the attachment. For elastic network interfaces, this includes the network interface ID, the MAC address, the subnet ID, and the private IPv4 address.',
        }),
      ]),
    ),
  },
  {
    ref: 'Attachment',
    description: 'An object representing a container instance or task attachment.',
  },
)

export type Attachment = Static<typeof AttachmentSchema>

export const AttachmentsSchema = Type.Array(AttachmentSchema, { ref: 'Attachments' })

export type Attachments = Static<typeof AttachmentsSchema>

export const ClusterServiceConnectDefaultsSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The namespace name or full Amazon Resource Name (ARN) of the Cloud Map namespace. When you create a service and don't specify a Service Connect configuration, this namespace is used.",
        }),
      ]),
    ),
  },
  {
    ref: 'ClusterServiceConnectDefaults',
    description:
      '<p>Use this parameter to set a default Service Connect namespace. After you set a default Service Connect namespace, any new services with Service Connect turned on that are created in the cluster are added as client services in the namespace. This setting only applies to new services that set the <code>enabled</code> parameter to <code>true</code> in the <code>ServiceConnectConfiguration</code>. You can set the namespace of each service individually in the <code>ServiceConnectConfiguration</code> to override this default parameter.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
  },
)

export type ClusterServiceConnectDefaults = Static<typeof ClusterServiceConnectDefaultsSchema>

export const ClusterSchema = Type.Object(
  {
    clusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) that identifies the cluster. For more information about the ARN format, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-account-settings.html#ecs-resource-ids">Amazon Resource Name (ARN)</a> in the <i>Amazon ECS Developer Guide</i>.',
        }),
      ]),
    ),
    clusterName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A user-generated string that you use to identify your cluster.' }),
      ]),
    ),
    configuration: Type.Optional(
      Type.Intersect([
        ClusterConfigurationSchema,
        Type.Any({ description: 'The execute command configuration for the cluster.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The status of the cluster. The following are the possible states that are returned.</p> <dl> <dt>ACTIVE</dt> <dd> <p>The cluster is ready to accept tasks and if applicable you can register container instances with the cluster.</p> </dd> <dt>PROVISIONING</dt> <dd> <p>The cluster has capacity providers that are associated with it and the resources needed for the capacity provider are being created.</p> </dd> <dt>DEPROVISIONING</dt> <dd> <p>The cluster has capacity providers that are associated with it and the resources needed for the capacity provider are being deleted.</p> </dd> <dt>FAILED</dt> <dd> <p>The cluster has capacity providers that are associated with it and the resources needed for the capacity provider have failed to create.</p> </dd> <dt>INACTIVE</dt> <dd> <p>The cluster has been deleted. Clusters with an <code>INACTIVE</code> status may remain discoverable in your account for a period of time. However, this behavior is subject to change in the future. We don't recommend that you rely on <code>INACTIVE</code> clusters persisting.</p> </dd> </dl>",
        }),
      ]),
    ),
    registeredContainerInstancesCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of container instances registered into the cluster. This includes container instances in both <code>ACTIVE</code> and <code>DRAINING</code> status.',
        }),
      ]),
    ),
    runningTasksCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of tasks in the cluster that are in the <code>RUNNING</code> state.',
        }),
      ]),
    ),
    pendingTasksCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of tasks in the cluster that are in the <code>PENDING</code> state.',
        }),
      ]),
    ),
    activeServicesCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of services that are running on the cluster in an <code>ACTIVE</code> state. You can view these services with <a>ListServices</a>.',
        }),
      ]),
    ),
    statistics: Type.Optional(
      Type.Intersect([
        StatisticsSchema,
        Type.Any({
          description:
            '<p>Additional information about your clusters that are separated by launch type. They include the following:</p> <ul> <li> <p>runningEC2TasksCount</p> </li> <li> <p>RunningFargateTasksCount</p> </li> <li> <p>pendingEC2TasksCount</p> </li> <li> <p>pendingFargateTasksCount</p> </li> <li> <p>activeEC2ServiceCount</p> </li> <li> <p>activeFargateServiceCount</p> </li> <li> <p>drainingEC2ServiceCount</p> </li> <li> <p>drainingFargateServiceCount</p> </li> </ul>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>The metadata that you apply to the cluster to help you categorize and organize them. Each tag consists of a key and an optional value. You define both.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
        }),
      ]),
    ),
    settings: Type.Optional(
      Type.Intersect([
        ClusterSettingsSchema,
        Type.Any({
          description:
            'The settings for the cluster. This parameter indicates whether CloudWatch Container Insights is on or off for a cluster.',
        }),
      ]),
    ),
    capacityProviders: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'The capacity providers associated with the cluster.' }),
      ]),
    ),
    defaultCapacityProviderStrategy: Type.Optional(
      Type.Intersect([
        CapacityProviderStrategySchema,
        Type.Any({
          description:
            'The default capacity provider strategy for the cluster. When services or tasks are run in the cluster with no launch type or capacity provider strategy specified, the default capacity provider strategy is used.',
        }),
      ]),
    ),
    attachments: Type.Optional(
      Type.Intersect([
        AttachmentsSchema,
        Type.Any({
          description:
            'The resources attached to a cluster. When using a capacity provider with a cluster, the capacity provider and associated resources are returned as cluster attachments.',
        }),
      ]),
    ),
    attachmentsStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The status of the capacity providers associated with the cluster. The following are the states that are returned.</p> <dl> <dt>UPDATE_IN_PROGRESS</dt> <dd> <p>The available capacity providers for the cluster are updating.</p> </dd> <dt>UPDATE_COMPLETE</dt> <dd> <p>The capacity providers have successfully updated.</p> </dd> <dt>UPDATE_FAILED</dt> <dd> <p>The capacity provider updates failed.</p> </dd> </dl>',
        }),
      ]),
    ),
    serviceConnectDefaults: Type.Optional(
      Type.Intersect([
        ClusterServiceConnectDefaultsSchema,
        Type.Any({
          description:
            '<p>Use this parameter to set a default Service Connect namespace. After you set a default Service Connect namespace, any new services with Service Connect turned on that are created in the cluster are added as client services in the namespace. This setting only applies to new services that set the <code>enabled</code> parameter to <code>true</code> in the <code>ServiceConnectConfiguration</code>. You can set the namespace of each service individually in the <code>ServiceConnectConfiguration</code> to override this default parameter.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Cluster',
    description:
      'A regional grouping of one or more container instances where you can run task requests. Each account receives a default cluster the first time you use the Amazon ECS service, but you may also create other clusters. Clusters may contain more than one instance type simultaneously.',
  },
)

export type Cluster = Static<typeof ClusterSchema>

export const CreateClusterResponseSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([
        ClusterSchema,
        Type.Any({ description: 'The full description of your new cluster.' }),
      ]),
    ),
  },
  {
    ref: 'CreateClusterResponse',
    examples: [
      {
        cluster: {
          activeServicesCount: 0,
          clusterArn: 'arn:aws:ecs:us-east-1:012345678910:cluster/my_cluster',
          clusterName: 'my_cluster',
          pendingTasksCount: 0,
          registeredContainerInstancesCount: 0,
          runningTasksCount: 0,
          status: 'ACTIVE',
        },
      },
    ],
  },
)

export type CreateClusterResponse = Static<typeof CreateClusterResponseSchema>

export const ClusterServiceConnectDefaultsRequestSchema = Type.Object(
  {
    namespace: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The namespace name or full Amazon Resource Name (ARN) of the Cloud Map namespace that\'s used when you create a service and don\'t specify a Service Connect configuration. The namespace name can include up to 1024 characters. The name is case-sensitive. The name can\'t include hyphens (-), tilde (~), greater than (&gt;), less than (&lt;), or slash (/).</p> <p>If you enter an existing namespace name or ARN, then that namespace will be used. Any namespace type is supported. The namespace must be in this account and this Amazon Web Services Region.</p> <p>If you enter a new name, a Cloud Map namespace will be created. Amazon ECS creates a Cloud Map namespace with the "API calls" method of instance discovery only. This instance discovery method is the "HTTP" namespace type in the Command Line Interface. Other types of instance discovery aren\'t used by Service Connect.</p> <p>If you update the service with an empty string <code>""</code> for the namespace name, the cluster configuration for Service Connect is removed. Note that the namespace will remain in Cloud Map and must be deleted separately.</p> <p>For more information about Cloud Map, see <a href="https://docs.aws.amazon.com/cloud-map/latest/dg/working-with-services.html">Working with Services</a> in the <i>Cloud Map Developer Guide</i>.</p>',
      }),
    ]),
  },
  {
    ref: 'ClusterServiceConnectDefaultsRequest',
    description:
      '<p>Use this parameter to set a default Service Connect namespace. After you set a default Service Connect namespace, any new services with Service Connect turned on that are created in the cluster are added as client services in the namespace. This setting only applies to new services that set the <code>enabled</code> parameter to <code>true</code> in the <code>ServiceConnectConfiguration</code>. You can set the namespace of each service individually in the <code>ServiceConnectConfiguration</code> to override this default parameter.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
  },
)

export type ClusterServiceConnectDefaultsRequest = Static<
  typeof ClusterServiceConnectDefaultsRequestSchema
>

export const CreateClusterRequestSchema = Type.Object(
  {
    clusterName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The name of your cluster. If you don't specify a name for your cluster, you create a cluster that's named <code>default</code>. Up to 255 letters (uppercase and lowercase), numbers, underscores, and hyphens are allowed. ",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>The metadata that you apply to the cluster to help you categorize and organize them. Each tag consists of a key and an optional value. You define both.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
        }),
      ]),
    ),
    settings: Type.Optional(
      Type.Intersect([
        ClusterSettingsSchema,
        Type.Any({
          description:
            'The setting to use when creating a cluster. This parameter is used to turn on CloudWatch Container Insights for a cluster. If this value is specified, it overrides the <code>containerInsights</code> value set with <a>PutAccountSetting</a> or <a>PutAccountSettingDefault</a>.',
        }),
      ]),
    ),
    configuration: Type.Optional(
      Type.Intersect([
        ClusterConfigurationSchema,
        Type.Any({
          description: 'The <code>execute</code> command configuration for the cluster.',
        }),
      ]),
    ),
    capacityProviders: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>The short name of one or more capacity providers to associate with the cluster. A capacity provider must be associated with a cluster before it can be included as part of the default capacity provider strategy of the cluster or used in a capacity provider strategy when calling the <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_CreateService.html">CreateService</a> or <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_RunTask.html">RunTask</a> actions.</p> <p>If specifying a capacity provider that uses an Auto Scaling group, the capacity provider must be created but not associated with another cluster. New Auto Scaling group capacity providers can be created with the <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_CreateCapacityProvider.html">CreateCapacityProvider</a> API operation.</p> <p>To use a Fargate capacity provider, specify either the <code>FARGATE</code> or <code>FARGATE_SPOT</code> capacity providers. The Fargate capacity providers are available to all accounts and only need to be associated with a cluster to be used.</p> <p>The <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_PutCapacityProvider.html">PutCapacityProvider</a> API operation is used to update the list of available capacity providers for a cluster after the cluster is created.</p>',
        }),
      ]),
    ),
    defaultCapacityProviderStrategy: Type.Optional(
      Type.Intersect([
        CapacityProviderStrategySchema,
        Type.Any({
          description:
            '<p>The capacity provider strategy to set as the default for the cluster. After a default capacity provider strategy is set for a cluster, when you call the <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_CreateService.html">CreateService</a> or <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_RunTask.html">RunTask</a> APIs with no capacity provider strategy or launch type specified, the default capacity provider strategy for the cluster is used.</p> <p>If a default capacity provider strategy isn\'t defined for a cluster when it was created, it can be defined later with the <a>PutClusterCapacityProviders</a> API operation.</p>',
        }),
      ]),
    ),
    serviceConnectDefaults: Type.Optional(
      Type.Intersect([
        ClusterServiceConnectDefaultsRequestSchema,
        Type.Any({
          description:
            '<p>Use this parameter to set a default Service Connect namespace. After you set a default Service Connect namespace, any new services with Service Connect turned on that are created in the cluster are added as client services in the namespace. This setting only applies to new services that set the <code>enabled</code> parameter to <code>true</code> in the <code>ServiceConnectConfiguration</code>. You can set the namespace of each service individually in the <code>ServiceConnectConfiguration</code> to override this default parameter.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateClusterRequest' },
)

export type CreateClusterRequest = Static<typeof CreateClusterRequestSchema>

export const NamespaceNotFoundExceptionSchema = Type.Any({ ref: 'NamespaceNotFoundException' })

export type NamespaceNotFoundException = Static<typeof NamespaceNotFoundExceptionSchema>

export const BoxedIntegerSchema = Type.Integer({ ref: 'BoxedInteger' })

export type BoxedInteger = Static<typeof BoxedIntegerSchema>

export const LoadBalancerSchema = Type.Object(
  {
    targetGroupArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The full Amazon Resource Name (ARN) of the Elastic Load Balancing target group or groups associated with a service or task set.</p> <p>A target group ARN is only specified when using an Application Load Balancer or Network Load Balancer. </p> <p>For services using the <code>ECS</code> deployment controller, you can specify one or multiple target groups. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/register-multiple-targetgroups.html">Registering multiple target groups with a service</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>For services using the <code>CODE_DEPLOY</code> deployment controller, you\'re required to define two target groups for the load balancer. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-bluegreen.html">Blue/green deployment with CodeDeploy</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <important> <p>If your service\'s task definition uses the <code>awsvpc</code> network mode, you must choose <code>ip</code> as the target type, not <code>instance</code>. Do this when creating your target groups because tasks that use the <code>awsvpc</code> network mode are associated with an elastic network interface, not an Amazon EC2 instance. This network mode is required for the Fargate launch type.</p> </important>',
        }),
      ]),
    ),
    loadBalancerName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the load balancer to associate with the Amazon ECS service or task set.</p> <p>If you are using an Application Load Balancer or a Network Load Balancer the load balancer name parameter should be omitted.</p>',
        }),
      ]),
    ),
    containerName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the container (as it appears in a container definition) to associate with the load balancer.',
        }),
      ]),
    ),
    containerPort: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            "The port on the container to associate with the load balancer. This port must correspond to a <code>containerPort</code> in the task definition the tasks in the service are using. For tasks that use the EC2 launch type, the container instance they're launched on must allow ingress traffic on the <code>hostPort</code> of the port mapping.",
        }),
      ]),
    ),
  },
  {
    ref: 'LoadBalancer',
    description:
      '<p>The load balancer configuration to use with a service or task set.</p> <p>When you add, update, or remove a load balancer configuration, Amazon ECS starts a new deployment with the updated Elastic Load Balancing configuration. This causes tasks to register to and deregister from load balancers.</p> <p>We recommend that you verify this on a test environment before you update the Elastic Load Balancing configuration. </p> <p>A service-linked role is required for services that use multiple target groups. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using-service-linked-roles.html">Using service-linked roles</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
  },
)

export type LoadBalancer = Static<typeof LoadBalancerSchema>

export const LoadBalancersSchema = Type.Array(LoadBalancerSchema, { ref: 'LoadBalancers' })

export type LoadBalancers = Static<typeof LoadBalancersSchema>

export const ServiceRegistrySchema = Type.Object(
  {
    registryArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the service registry. The currently supported service registry is Cloud Map. For more information, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_CreateService.html">CreateService</a>.',
        }),
      ]),
    ),
    port: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            'The port value used if your service discovery service specified an SRV record. This field might be used if both the <code>awsvpc</code> network mode and SRV records are used.',
        }),
      ]),
    ),
    containerName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The container name value to be used for your service discovery service. It's already specified in the task definition. If the task definition that your service task specifies uses the <code>bridge</code> or <code>host</code> network mode, you must specify a <code>containerName</code> and <code>containerPort</code> combination from the task definition. If the task definition that your service task specifies uses the <code>awsvpc</code> network mode and a type SRV DNS record is used, you must specify either a <code>containerName</code> and <code>containerPort</code> combination or a <code>port</code> value. However, you can't specify both.",
        }),
      ]),
    ),
    containerPort: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            "The port value to be used for your service discovery service. It's already specified in the task definition. If the task definition your service task specifies uses the <code>bridge</code> or <code>host</code> network mode, you must specify a <code>containerName</code> and <code>containerPort</code> combination from the task definition. If the task definition your service task specifies uses the <code>awsvpc</code> network mode and a type SRV DNS record is used, you must specify either a <code>containerName</code> and <code>containerPort</code> combination or a <code>port</code> value. However, you can't specify both.",
        }),
      ]),
    ),
  },
  {
    ref: 'ServiceRegistry',
    description:
      '<p>The details for the service registry.</p> <p>Each service may be associated with one service registry. Multiple service registries for each service are not supported.</p> <p>When you add, update, or remove the service registries configuration, Amazon ECS starts a new deployment. New tasks are registered and deregistered to the updated service registry configuration.</p>',
  },
)

export type ServiceRegistry = Static<typeof ServiceRegistrySchema>

export const ServiceRegistriesSchema = Type.Array(ServiceRegistrySchema, {
  ref: 'ServiceRegistries',
})

export type ServiceRegistries = Static<typeof ServiceRegistriesSchema>

export const LaunchTypeSchema = Type.Union(
  [Type.Literal('EC2'), Type.Literal('FARGATE'), Type.Literal('EXTERNAL')],
  { ref: 'LaunchType' },
)

export type LaunchType = Static<typeof LaunchTypeSchema>

export const DeploymentCircuitBreakerSchema = Type.Object(
  {
    enable: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Determines whether to use the deployment circuit breaker logic for the service.',
      }),
    ]),
    rollback: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Determines whether to configure Amazon ECS to roll back the service if a service deployment fails. If rollback is on, when a service deployment fails, the service is rolled back to the last deployment that completed successfully.',
      }),
    ]),
  },
  {
    ref: 'DeploymentCircuitBreaker',
    description:
      '<note> <p>The deployment circuit breaker can only be used for services using the rolling update (<code>ECS</code>) deployment type.</p> </note> <p>The <b>deployment circuit breaker</b> determines whether a service deployment will fail if the service can\'t reach a steady state. If it is turned on, a service deployment will transition to a failed state and stop launching new tasks. You can also configure Amazon ECS to roll back your service to the last completed deployment after a failure. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html">Rolling update</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>For more information about API failure reasons, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/api_failures_messages.html">API failure reasons</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
  },
)

export type DeploymentCircuitBreaker = Static<typeof DeploymentCircuitBreakerSchema>

export const DeploymentAlarmsSchema = Type.Object(
  {
    alarmNames: Type.Intersect([
      StringListSchema,
      Type.Any({
        description: 'One or more CloudWatch alarm names. Use a "," to separate the alarms.',
      }),
    ]),
    enable: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Determines whether to use the CloudWatch alarm option in the service deployment process.',
      }),
    ]),
    rollback: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Determines whether to configure Amazon ECS to roll back the service if a service deployment fails. If rollback is used, when a service deployment fails, the service is rolled back to the last deployment that completed successfully.',
      }),
    ]),
  },
  {
    ref: 'DeploymentAlarms',
    description:
      '<p>One of the methods which provide a way for you to quickly identify when a deployment has failed, and then to optionally roll back the failure to the last working deployment.</p> <p>When the alarms are generated, Amazon ECS sets the service deployment to failed. Set the rollback parameter to have Amazon ECS to roll back your service to the last completed deployment after a failure.</p> <p>You can only use the <code>DeploymentAlarms</code> method to detect failures when the <code>DeploymentController</code> is set to <code>ECS</code> (rolling update).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html">Rolling update</a> in the <i> <i>Amazon Elastic Container Service Developer Guide</i> </i>.</p>',
  },
)

export type DeploymentAlarms = Static<typeof DeploymentAlarmsSchema>

export const DeploymentConfigurationSchema = Type.Object(
  {
    deploymentCircuitBreaker: Type.Optional(
      Type.Intersect([
        DeploymentCircuitBreakerSchema,
        Type.Any({
          description:
            '<note> <p>The deployment circuit breaker can only be used for services using the rolling update (<code>ECS</code>) deployment type.</p> </note> <p>The <b>deployment circuit breaker</b> determines whether a service deployment will fail if the service can\'t reach a steady state. If you use the deployment circuit breaker, a service deployment will transition to a failed state and stop launching new tasks. If you use the rollback option, when a service deployment fails, the service is rolled back to the last deployment that completed successfully. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html">Rolling update</a> in the <i>Amazon Elastic Container Service Developer Guide</i> </p>',
        }),
      ]),
    ),
    maximumPercent: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            "<p>If a service is using the rolling update (<code>ECS</code>) deployment type, the <code>maximumPercent</code> parameter represents an upper limit on the number of your service's tasks that are allowed in the <code>RUNNING</code> or <code>PENDING</code> state during a deployment, as a percentage of the <code>desiredCount</code> (rounded down to the nearest integer). This parameter enables you to define the deployment batch size. For example, if your service is using the <code>REPLICA</code> service scheduler and has a <code>desiredCount</code> of four tasks and a <code>maximumPercent</code> value of 200%, the scheduler may start four new tasks before stopping the four older tasks (provided that the cluster resources required to do this are available). The default <code>maximumPercent</code> value for a service using the <code>REPLICA</code> service scheduler is 200%.</p> <p>If a service is using either the blue/green (<code>CODE_DEPLOY</code>) or <code>EXTERNAL</code> deployment types and tasks that use the EC2 launch type, the <b>maximum percent</b> value is set to the default value and is used to define the upper limit on the number of the tasks in the service that remain in the <code>RUNNING</code> state while the container instances are in the <code>DRAINING</code> state. If the tasks in the service use the Fargate launch type, the maximum percent value is not used, although it is returned when describing your service.</p>",
        }),
      ]),
    ),
    minimumHealthyPercent: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            "<p>If a service is using the rolling update (<code>ECS</code>) deployment type, the <code>minimumHealthyPercent</code> represents a lower limit on the number of your service's tasks that must remain in the <code>RUNNING</code> state during a deployment, as a percentage of the <code>desiredCount</code> (rounded up to the nearest integer). This parameter enables you to deploy without using additional cluster capacity. For example, if your service has a <code>desiredCount</code> of four tasks and a <code>minimumHealthyPercent</code> of 50%, the service scheduler may stop two existing tasks to free up cluster capacity before starting two new tasks. </p> <p>For services that <i>do not</i> use a load balancer, the following should be noted:</p> <ul> <li> <p>A service is considered healthy if all essential containers within the tasks in the service pass their health checks.</p> </li> <li> <p>If a task has no essential containers with a health check defined, the service scheduler will wait for 40 seconds after a task reaches a <code>RUNNING</code> state before the task is counted towards the minimum healthy percent total.</p> </li> <li> <p>If a task has one or more essential containers with a health check defined, the service scheduler will wait for the task to reach a healthy status before counting it towards the minimum healthy percent total. A task is considered healthy when all essential containers within the task have passed their health checks. The amount of time the service scheduler can wait for is determined by the container health check settings. </p> </li> </ul> <p>For services are that <i>do</i> use a load balancer, the following should be noted:</p> <ul> <li> <p>If a task has no essential containers with a health check defined, the service scheduler will wait for the load balancer target group health check to return a healthy status before counting the task towards the minimum healthy percent total.</p> </li> <li> <p>If a task has an essential container with a health check defined, the service scheduler will wait for both the task to reach a healthy status and the load balancer target group health check to return a healthy status before counting the task towards the minimum healthy percent total.</p> </li> </ul> <p>If a service is using either the blue/green (<code>CODE_DEPLOY</code>) or <code>EXTERNAL</code> deployment types and is running tasks that use the EC2 launch type, the <b>minimum healthy percent</b> value is set to the default value and is used to define the lower limit on the number of the tasks in the service that remain in the <code>RUNNING</code> state while the container instances are in the <code>DRAINING</code> state. If a service is using either the blue/green (<code>CODE_DEPLOY</code>) or <code>EXTERNAL</code> deployment types and is running tasks that use the Fargate launch type, the minimum healthy percent value is not used, although it is returned when describing your service.</p>",
        }),
      ]),
    ),
    alarms: Type.Optional(
      Type.Intersect([
        DeploymentAlarmsSchema,
        Type.Any({ description: 'Information about the CloudWatch alarms.' }),
      ]),
    ),
  },
  {
    ref: 'DeploymentConfiguration',
    description:
      'Optional deployment parameters that control how many tasks run during a deployment and the ordering of stopping and starting tasks.',
  },
)

export type DeploymentConfiguration = Static<typeof DeploymentConfigurationSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const AssignPublicIpSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'AssignPublicIp' },
)

export type AssignPublicIp = Static<typeof AssignPublicIpSchema>

export const AwsVpcConfigurationSchema = Type.Object(
  {
    subnets: Type.Intersect([
      StringListSchema,
      Type.Any({
        description:
          "<p>The IDs of the subnets associated with the task or service. There's a limit of 16 subnets that can be specified per <code>AwsVpcConfiguration</code>.</p> <note> <p>All specified subnets must be from the same VPC.</p> </note>",
      }),
    ]),
    securityGroups: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            "<p>The IDs of the security groups associated with the task or service. If you don't specify a security group, the default security group for the VPC is used. There's a limit of 5 security groups that can be specified per <code>AwsVpcConfiguration</code>.</p> <note> <p>All specified security groups must be from the same VPC.</p> </note>",
        }),
      ]),
    ),
    assignPublicIp: Type.Optional(
      Type.Intersect([
        AssignPublicIpSchema,
        Type.Any({
          description:
            "Whether the task's elastic network interface receives a public IP address. The default value is <code>DISABLED</code>.",
        }),
      ]),
    ),
  },
  {
    ref: 'AwsVpcConfiguration',
    description: 'An object representing the networking details for a task or service.',
  },
)

export type AwsVpcConfiguration = Static<typeof AwsVpcConfigurationSchema>

export const NetworkConfigurationSchema = Type.Object(
  {
    awsvpcConfiguration: Type.Optional(
      Type.Intersect([
        AwsVpcConfigurationSchema,
        Type.Any({
          description:
            '<p>The VPC subnets and security groups that are associated with a task.</p> <note> <p>All specified subnets and security groups must be from the same VPC.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'NetworkConfiguration', description: 'The network configuration for a task or service.' },
)

export type NetworkConfiguration = Static<typeof NetworkConfigurationSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const ScaleUnitSchema = Type.Literal('PERCENT', { ref: 'ScaleUnit' })

export type ScaleUnit = Static<typeof ScaleUnitSchema>

export const ScaleSchema = Type.Object(
  {
    value: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            "The value, specified as a percent total of a service's <code>desiredCount</code>, to scale the task set. Accepted values are numbers between 0 and 100.",
        }),
      ]),
    ),
    unit: Type.Optional(
      Type.Intersect([
        ScaleUnitSchema,
        Type.Any({ description: 'The unit of measure for the scale value.' }),
      ]),
    ),
  },
  {
    ref: 'Scale',
    description:
      'A floating-point percentage of the desired number of tasks to place and keep running in the task set.',
  },
)

export type Scale = Static<typeof ScaleSchema>

export const StabilityStatusSchema = Type.Union(
  [Type.Literal('STEADY_STATE'), Type.Literal('STABILIZING')],
  { ref: 'StabilityStatus' },
)

export type StabilityStatus = Static<typeof StabilityStatusSchema>

export const TaskSetSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the task set.' })]),
    ),
    taskSetArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the task set.' }),
      ]),
    ),
    serviceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the service the task set exists in.',
        }),
      ]),
    ),
    clusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the cluster that the service that hosts the task set exists in.',
        }),
      ]),
    ),
    startedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The tag specified when a task set is started. If an CodeDeploy deployment created the task set, the <code>startedBy</code> parameter is <code>CODE_DEPLOY</code>. If an external deployment created the task set, the <code>startedBy</code> field isn't used.",
        }),
      ]),
    ),
    externalId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The external ID associated with the task set.</p> <p>If an CodeDeploy deployment created a task set, the <code>externalId</code> parameter contains the CodeDeploy deployment ID.</p> <p>If a task set is created for an external deployment and is associated with a service discovery registry, the <code>externalId</code> parameter contains the <code>ECS_TASK_SET_EXTERNAL_ID</code> Cloud Map attribute.</p>',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The status of the task set. The following describes each state.</p> <dl> <dt>PRIMARY</dt> <dd> <p>The task set is serving production traffic.</p> </dd> <dt>ACTIVE</dt> <dd> <p>The task set isn't serving production traffic.</p> </dd> <dt>DRAINING</dt> <dd> <p>The tasks in the task set are being stopped, and their corresponding targets are being deregistered from their target group.</p> </dd> </dl>",
        }),
      ]),
    ),
    taskDefinition: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The task definition that the task set is using.' }),
      ]),
    ),
    computedDesiredCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The computed desired count for the task set. This is calculated by multiplying the service's <code>desiredCount</code> by the task set's <code>scale</code> percentage. The result is always rounded up. For example, if the computed desired count is 1.2, it rounds up to 2 tasks.",
        }),
      ]),
    ),
    pendingCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The number of tasks in the task set that are in the <code>PENDING</code> status during a deployment. A task in the <code>PENDING</code> state is preparing to enter the <code>RUNNING</code> state. A task set enters the <code>PENDING</code> status when it launches for the first time or when it's restarted after being in the <code>STOPPED</code> state.",
        }),
      ]),
    ),
    runningCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of tasks in the task set that are in the <code>RUNNING</code> status during a deployment. A task in the <code>RUNNING</code> state is running and ready for use.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The Unix timestamp for the time when the task set was created.' }),
      ]),
    ),
    updatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The Unix timestamp for the time when the task set was last updated.',
        }),
      ]),
    ),
    launchType: Type.Optional(
      Type.Intersect([
        LaunchTypeSchema,
        Type.Any({
          description:
            'The launch type the tasks in the task set are using. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html">Amazon ECS launch types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    capacityProviderStrategy: Type.Optional(
      Type.Intersect([
        CapacityProviderStrategySchema,
        Type.Any({
          description: 'The capacity provider strategy that are associated with the task set.',
        }),
      ]),
    ),
    platformVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Fargate platform version where the tasks in the task set are running. A platform version is only specified for tasks run on Fargate. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate platform versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    platformFamily: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The operating system that your tasks in the set are running on. A platform family is specified only for tasks that use the Fargate launch type. </p> <p> All tasks in the set must have the same value.</p>',
        }),
      ]),
    ),
    networkConfiguration: Type.Optional(
      Type.Intersect([
        NetworkConfigurationSchema,
        Type.Any({ description: 'The network configuration for the task set.' }),
      ]),
    ),
    loadBalancers: Type.Optional(
      Type.Intersect([
        LoadBalancersSchema,
        Type.Any({ description: 'Details on a load balancer that are used with a task set.' }),
      ]),
    ),
    serviceRegistries: Type.Optional(
      Type.Intersect([
        ServiceRegistriesSchema,
        Type.Any({
          description:
            'The details for the service discovery registries to assign to this task set. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-discovery.html">Service discovery</a>.',
        }),
      ]),
    ),
    scale: Type.Optional(
      Type.Intersect([
        ScaleSchema,
        Type.Any({
          description:
            'A floating-point percentage of your desired number of tasks to place and keep running in the task set.',
        }),
      ]),
    ),
    stabilityStatus: Type.Optional(
      Type.Intersect([
        StabilityStatusSchema,
        Type.Any({
          description:
            "<p>The stability status. This indicates whether the task set has reached a steady state. If the following conditions are met, the task set are in <code>STEADY_STATE</code>:</p> <ul> <li> <p>The task <code>runningCount</code> is equal to the <code>computedDesiredCount</code>.</p> </li> <li> <p>The <code>pendingCount</code> is <code>0</code>.</p> </li> <li> <p>There are no tasks that are running on container instances in the <code>DRAINING</code> status.</p> </li> <li> <p>All tasks are reporting a healthy status from the load balancers, service discovery, and container health checks.</p> </li> </ul> <p>If any of those conditions aren't met, the stability status returns <code>STABILIZING</code>.</p>",
        }),
      ]),
    ),
    stabilityStatusAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The Unix timestamp for the time when the task set stability status was retrieved.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>The metadata that you apply to the task set to help you categorize and organize them. Each tag consists of a key and an optional value. You define both.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'TaskSet',
    description:
      'Information about a set of Amazon ECS tasks in either an CodeDeploy or an <code>EXTERNAL</code> deployment. An Amazon ECS task set includes details such as the desired number of tasks, how many tasks are running, and whether the task set serves production traffic.',
  },
)

export type TaskSet = Static<typeof TaskSetSchema>

export const TaskSetsSchema = Type.Array(TaskSetSchema, { ref: 'TaskSets' })

export type TaskSets = Static<typeof TaskSetsSchema>

export const DeploymentRolloutStateSchema = Type.Union(
  [Type.Literal('COMPLETED'), Type.Literal('FAILED'), Type.Literal('IN_PROGRESS')],
  { ref: 'DeploymentRolloutState' },
)

export type DeploymentRolloutState = Static<typeof DeploymentRolloutStateSchema>

export const PortNumberSchema = Type.Integer({ ref: 'PortNumber', minimum: 0, maximum: 65535 })

export type PortNumber = Static<typeof PortNumberSchema>

export const ServiceConnectClientAliasSchema = Type.Object(
  {
    port: Type.Intersect([
      PortNumberSchema,
      Type.Any({
        description:
          '<p>The listening port number for the Service Connect proxy. This port is available inside of all of the tasks within the same namespace.</p> <p>To avoid changing your applications in client Amazon ECS services, set this to the same port that the client application uses by default. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
      }),
    ]),
    dnsName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The <code>dnsName</code> is the name that you use in the applications of client tasks to connect to this service. The name must be a valid DNS name but doesn't need to be fully-qualified. The name can include up to 127 characters. The name can include lowercase letters, numbers, underscores (_), hyphens (-), and periods (.). The name can't start with a hyphen.</p> <p>If this parameter isn't specified, the default value of <code>discoveryName.namespace</code> is used. If the <code>discoveryName</code> isn't specified, the port mapping name from the task definition is used in <code>portName.namespace</code>.</p> <p>To avoid changing your applications in client Amazon ECS services, set this to the same name that the client application uses by default. For example, a few common names are <code>database</code>, <code>db</code>, or the lowercase name of a database, such as <code>mysql</code> or <code>redis</code>. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html\">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'ServiceConnectClientAlias',
    description:
      '<p>Each alias ("endpoint") is a fully-qualified name and port number that other tasks ("clients") can use to connect to this service.</p> <p>Each name and port mapping must be unique within the namespace.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
  },
)

export type ServiceConnectClientAlias = Static<typeof ServiceConnectClientAliasSchema>

export const ServiceConnectClientAliasListSchema = Type.Array(ServiceConnectClientAliasSchema, {
  ref: 'ServiceConnectClientAliasList',
})

export type ServiceConnectClientAliasList = Static<typeof ServiceConnectClientAliasListSchema>

export const ServiceConnectServiceSchema = Type.Object(
  {
    portName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The <code>portName</code> must match the name of one of the <code>portMappings</code> from all the containers in the task definition of this Amazon ECS service.',
      }),
    ]),
    discoveryName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The <code>discoveryName</code> is the name of the new Cloud Map service that Amazon ECS creates for this Amazon ECS service. This must be unique within the Cloud Map namespace. The name can contain up to 64 characters. The name can include lowercase letters, numbers, underscores (_), and hyphens (-). The name can't start with a hyphen.</p> <p>If the <code>discoveryName</code> isn't specified, the port mapping name from the task definition is used in <code>portName.namespace</code>.</p>",
        }),
      ]),
    ),
    clientAliases: Type.Optional(
      Type.Intersect([
        ServiceConnectClientAliasListSchema,
        Type.Any({
          description:
            '<p>The list of client aliases for this Service Connect service. You use these to assign names that can be used by client applications. The maximum number of client aliases that you can have in this list is 1.</p> <p>Each alias ("endpoint") is a fully-qualified name and port number that other Amazon ECS tasks ("clients") can use to connect to this service.</p> <p>Each name and port mapping must be unique within the namespace.</p> <p>For each <code>ServiceConnectService</code>, you must provide at least one <code>clientAlias</code> with one <code>port</code>.</p>',
        }),
      ]),
    ),
    ingressPortOverride: Type.Optional(
      Type.Intersect([
        PortNumberSchema,
        Type.Any({
          description:
            '<p>The port number for the Service Connect proxy to listen on.</p> <p>Use the value of this field to bypass the proxy for traffic on the port number specified in the named <code>portMapping</code> in the task definition of this application, and then use it in your VPC security groups to allow traffic into the proxy for this Amazon ECS service.</p> <p>In <code>awsvpc</code> mode and Fargate, the default value is the container port number. The container port number is in the <code>portMapping</code> in the task definition. In bridge mode, the default value is the ephemeral port of the Service Connect proxy.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ServiceConnectService',
    description:
      'The Service Connect service object configuration. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
  },
)

export type ServiceConnectService = Static<typeof ServiceConnectServiceSchema>

export const ServiceConnectServiceListSchema = Type.Array(ServiceConnectServiceSchema, {
  ref: 'ServiceConnectServiceList',
})

export type ServiceConnectServiceList = Static<typeof ServiceConnectServiceListSchema>

export const LogDriverSchema = Type.Union(
  [
    Type.Literal('json-file'),
    Type.Literal('syslog'),
    Type.Literal('journald'),
    Type.Literal('gelf'),
    Type.Literal('fluentd'),
    Type.Literal('awslogs'),
    Type.Literal('splunk'),
    Type.Literal('awsfirelens'),
  ],
  { ref: 'LogDriver' },
)

export type LogDriver = Static<typeof LogDriverSchema>

export const LogConfigurationOptionsMapSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'LogConfigurationOptionsMap',
})

export type LogConfigurationOptionsMap = Static<typeof LogConfigurationOptionsMapSchema>

export const SecretSchema = Type.Object(
  {
    name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the secret.' })]),
    valueFrom: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The secret to expose to the container. The supported values are either the full ARN of the Secrets Manager secret or the full ARN of the parameter in the SSM Parameter Store.</p> <p>For information about the require Identity and Access Management permissions, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/specifying-sensitive-data-secrets.html#secrets-iam">Required IAM permissions for Amazon ECS secrets</a> (for Secrets Manager) or <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/specifying-sensitive-data-parameters.html">Required IAM permissions for Amazon ECS secrets</a> (for Systems Manager Parameter store) in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <note> <p>If the SSM Parameter Store parameter exists in the same Region as the task you\'re launching, then you can use either the full ARN or name of the parameter. If the parameter exists in a different Region, then the full ARN must be specified.</p> </note>',
      }),
    ]),
  },
  {
    ref: 'Secret',
    description:
      '<p>An object representing the secret to expose to your container. Secrets can be exposed to a container in the following ways:</p> <ul> <li> <p>To inject sensitive data into your containers as environment variables, use the <code>secrets</code> container definition parameter.</p> </li> <li> <p>To reference sensitive information in the log configuration of a container, use the <code>secretOptions</code> container definition parameter.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/specifying-sensitive-data.html">Specifying sensitive data</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
  },
)

export type Secret = Static<typeof SecretSchema>

export const SecretListSchema = Type.Array(SecretSchema, { ref: 'SecretList' })

export type SecretList = Static<typeof SecretListSchema>

export const LogConfigurationSchema = Type.Object(
  {
    logDriver: Type.Intersect([
      LogDriverSchema,
      Type.Any({
        description:
          '<p>The log driver to use for the container.</p> <p>For tasks on Fargate, the supported log drivers are <code>awslogs</code>, <code>splunk</code>, and <code>awsfirelens</code>.</p> <p>For tasks hosted on Amazon EC2 instances, the supported log drivers are <code>awslogs</code>, <code>fluentd</code>, <code>gelf</code>, <code>json-file</code>, <code>journald</code>, <code>logentries</code>,<code>syslog</code>, <code>splunk</code>, and <code>awsfirelens</code>.</p> <p>For more information about using the <code>awslogs</code> log driver, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_awslogs.html">Using the awslogs log driver</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>For more information about using the <code>awsfirelens</code> log driver, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_firelens.html">Custom log routing</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <note> <p>If you have a custom driver that isn\'t listed, you can fork the Amazon ECS container agent project that\'s <a href="https://github.com/aws/amazon-ecs-agent">available on GitHub</a> and customize it to work with that driver. We encourage you to submit pull requests for changes that you would like to have included. However, we don\'t currently provide support for running modified copies of this software.</p> </note>',
      }),
    ]),
    options: Type.Optional(
      Type.Intersect([
        LogConfigurationOptionsMapSchema,
        Type.Any({
          description:
            "The configuration options to send to the log driver. This parameter requires version 1.19 of the Docker Remote API or greater on your container instance. To check the Docker Remote API version on your container instance, log in to your container instance and run the following command: <code>sudo docker version --format '{{.Server.APIVersion}}'</code> ",
        }),
      ]),
    ),
    secretOptions: Type.Optional(
      Type.Intersect([
        SecretListSchema,
        Type.Any({
          description:
            'The secrets to pass to the log configuration. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/specifying-sensitive-data.html">Specifying sensitive data</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'LogConfiguration',
    description:
      '<p>The log configuration for the container. This parameter maps to <code>LogConfig</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--log-driver</code> option to <a href="https://docs.docker.com/engine/reference/commandline/run/"> <code>docker run</code> </a>.</p> <p>By default, containers use the same logging driver that the Docker daemon uses. However, the container might use a different logging driver than the Docker daemon by specifying a log driver configuration in the container definition. For more information about the options for different supported log drivers, see <a href="https://docs.docker.com/engine/admin/logging/overview/">Configure logging drivers</a> in the Docker documentation.</p> <p>Understand the following when specifying a log configuration for your containers.</p> <ul> <li> <p>Amazon ECS currently supports a subset of the logging drivers available to the Docker daemon. Additional log drivers may be available in future releases of the Amazon ECS container agent.</p> <p>For tasks on Fargate, the supported log drivers are <code>awslogs</code>, <code>splunk</code>, and <code>awsfirelens</code>.</p> <p>For tasks hosted on Amazon EC2 instances, the supported log drivers are <code>awslogs</code>, <code>fluentd</code>, <code>gelf</code>, <code>json-file</code>, <code>journald</code>, <code>logentries</code>,<code>syslog</code>, <code>splunk</code>, and <code>awsfirelens</code>.</p> </li> <li> <p>This parameter requires version 1.18 of the Docker Remote API or greater on your container instance.</p> </li> <li> <p>For tasks that are hosted on Amazon EC2 instances, the Amazon ECS container agent must register the available logging drivers with the <code>ECS_AVAILABLE_LOGGING_DRIVERS</code> environment variable before containers placed on that instance can use these log configuration options. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-config.html">Amazon ECS container agent configuration</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> </li> <li> <p>For tasks that are on Fargate, because you don\'t have access to the underlying infrastructure your tasks are hosted on, any additional software needed must be installed outside of the task. For example, the Fluentd output aggregators or a remote host running Logstash to send Gelf logs to.</p> </li> </ul>',
  },
)

export type LogConfiguration = Static<typeof LogConfigurationSchema>

export const ServiceConnectConfigurationSchema = Type.Object(
  {
    enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Specifies whether to use Service Connect with this service.' }),
    ]),
    namespace: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The namespace name or full Amazon Resource Name (ARN) of the Cloud Map namespace for use with Service Connect. The namespace must be in the same Amazon Web Services Region as the Amazon ECS service and cluster. The type of namespace doesn\'t affect Service Connect. For more information about Cloud Map, see <a href="https://docs.aws.amazon.com/cloud-map/latest/dg/working-with-services.html">Working with Services</a> in the <i>Cloud Map Developer Guide</i>.',
        }),
      ]),
    ),
    services: Type.Optional(
      Type.Intersect([
        ServiceConnectServiceListSchema,
        Type.Any({
          description:
            '<p>The list of Service Connect service objects. These are names and aliases (also known as endpoints) that are used by other Amazon ECS services to connect to this service. </p> <p>This field is not required for a "client" Amazon ECS service that\'s a member of a namespace only to connect to other services within the namespace. An example of this would be a frontend application that accepts incoming requests from either a load balancer that\'s attached to the service or by other means.</p> <p>An object selects a port from the task definition, assigns a name for the Cloud Map service, and a list of aliases (endpoints) and ports for client applications to refer to this service.</p>',
        }),
      ]),
    ),
    logConfiguration: Type.Optional(LogConfigurationSchema),
  },
  {
    ref: 'ServiceConnectConfiguration',
    description:
      '<p>The Service Connect configuration of your Amazon ECS service. The configuration for this service to discover and connect to services, and be discovered by, and connected from, other services within a namespace.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
  },
)

export type ServiceConnectConfiguration = Static<typeof ServiceConnectConfigurationSchema>

export const ServiceConnectServiceResourceSchema = Type.Object(
  {
    discoveryName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The discovery name of this Service Connect resource.</p> <p>The <code>discoveryName</code> is the name of the new Cloud Map service that Amazon ECS creates for this Amazon ECS service. This must be unique within the Cloud Map namespace. The name can contain up to 64 characters. The name can include lowercase letters, numbers, underscores (_), and hyphens (-). The name can't start with a hyphen.</p> <p>If the <code>discoveryName</code> isn't specified, the port mapping name from the task definition is used in <code>portName.namespace</code>.</p>",
        }),
      ]),
    ),
    discoveryArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) for the namespace in Cloud Map that matches the discovery name for this Service Connect resource. You can use this ARN in other integrations with Cloud Map. However, Service Connect can't ensure connectivity outside of Amazon ECS.",
        }),
      ]),
    ),
  },
  {
    ref: 'ServiceConnectServiceResource',
    description:
      "<p>The Service Connect resource. Each configuration maps a discovery name to a Cloud Map service name. The data is stored in Cloud Map as part of the Service Connect configuration for each discovery name of this Amazon ECS service.</p> <p>A task can resolve the <code>dnsName</code> for each of the <code>clientAliases</code> of a service. However a task can't resolve the discovery names. If you want to connect to a service, refer to the <code>ServiceConnectConfiguration</code> of that service for the list of <code>clientAliases</code> that you can use.</p>",
  },
)

export type ServiceConnectServiceResource = Static<typeof ServiceConnectServiceResourceSchema>

export const ServiceConnectServiceResourceListSchema = Type.Array(
  ServiceConnectServiceResourceSchema,
  { ref: 'ServiceConnectServiceResourceList' },
)

export type ServiceConnectServiceResourceList = Static<
  typeof ServiceConnectServiceResourceListSchema
>

export const DeploymentSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the deployment.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The status of the deployment. The following describes each state.</p> <dl> <dt>PRIMARY</dt> <dd> <p>The most recent deployment of a service.</p> </dd> <dt>ACTIVE</dt> <dd> <p>A service deployment that still has running tasks, but are in the process of being replaced with a new <code>PRIMARY</code> deployment.</p> </dd> <dt>INACTIVE</dt> <dd> <p>A deployment that has been completely replaced.</p> </dd> </dl>',
        }),
      ]),
    ),
    taskDefinition: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The most recent task definition that was specified for the tasks in the service to use.',
        }),
      ]),
    ),
    desiredCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The most recent desired count of tasks that was specified for the service to deploy or maintain.',
        }),
      ]),
    ),
    pendingCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of tasks in the deployment that are in the <code>PENDING</code> status.',
        }),
      ]),
    ),
    runningCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of tasks in the deployment that are in the <code>RUNNING</code> status.',
        }),
      ]),
    ),
    failedTasks: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "<p>The number of consecutively failed tasks in the deployment. A task is considered a failure if the service scheduler can't launch the task, the task doesn't transition to a <code>RUNNING</code> state, or if it fails any of its defined health checks and is stopped.</p> <note> <p>Once a service deployment has one or more successfully running tasks, the failed task count resets to zero and stops being evaluated.</p> </note>",
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The Unix timestamp for the time when the service deployment was created.',
        }),
      ]),
    ),
    updatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The Unix timestamp for the time when the service deployment was last updated.',
        }),
      ]),
    ),
    capacityProviderStrategy: Type.Optional(
      Type.Intersect([
        CapacityProviderStrategySchema,
        Type.Any({ description: 'The capacity provider strategy that the deployment is using.' }),
      ]),
    ),
    launchType: Type.Optional(
      Type.Intersect([
        LaunchTypeSchema,
        Type.Any({
          description:
            'The launch type the tasks in the service are using. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html">Amazon ECS Launch Types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    platformVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The platform version that your tasks in the service run on. A platform version is only specified for tasks using the Fargate launch type. If one isn\'t specified, the <code>LATEST</code> platform version is used. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate Platform Versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    platformFamily: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The operating system that your tasks in the service, or tasks are running on. A platform family is specified only for tasks using the Fargate launch type. </p> <p> All tasks that run as part of this service must use the same <code>platformFamily</code> value as the service, for example, <code> LINUX.</code>.</p>',
        }),
      ]),
    ),
    networkConfiguration: Type.Optional(
      Type.Intersect([
        NetworkConfigurationSchema,
        Type.Any({
          description:
            'The VPC subnet and security group configuration for tasks that receive their own elastic network interface by using the <code>awsvpc</code> networking mode.',
        }),
      ]),
    ),
    rolloutState: Type.Optional(
      Type.Intersect([
        DeploymentRolloutStateSchema,
        Type.Any({
          description:
            "<note> <p>The <code>rolloutState</code> of a service is only returned for services that use the rolling update (<code>ECS</code>) deployment type that aren't behind a Classic Load Balancer.</p> </note> <p>The rollout state of the deployment. When a service deployment is started, it begins in an <code>IN_PROGRESS</code> state. When the service reaches a steady state, the deployment transitions to a <code>COMPLETED</code> state. If the service fails to reach a steady state and circuit breaker is turned on, the deployment transitions to a <code>FAILED</code> state. A deployment in <code>FAILED</code> state doesn't launch any new tasks. For more information, see <a>DeploymentCircuitBreaker</a>.</p>",
        }),
      ]),
    ),
    rolloutStateReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A description of the rollout state of a deployment.' }),
      ]),
    ),
    serviceConnectConfiguration: Type.Optional(
      Type.Intersect([
        ServiceConnectConfigurationSchema,
        Type.Any({
          description:
            '<p>The details of the Service Connect configuration that\'s used by this deployment. Compare the configuration between multiple deployments when troubleshooting issues with new deployments.</p> <p>The configuration for this service to discover and connect to services, and be discovered by, and connected from, other services within a namespace.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
        }),
      ]),
    ),
    serviceConnectResources: Type.Optional(
      Type.Intersect([
        ServiceConnectServiceResourceListSchema,
        Type.Any({
          description:
            'The list of Service Connect resources that are associated with this deployment. Each list entry maps a discovery name to a Cloud Map service name.',
        }),
      ]),
    ),
  },
  {
    ref: 'Deployment',
    description:
      'The details of an Amazon ECS service deployment. This is used only when a service uses the <code>ECS</code> deployment controller type.',
  },
)

export type Deployment = Static<typeof DeploymentSchema>

export const DeploymentsSchema = Type.Array(DeploymentSchema, { ref: 'Deployments' })

export type Deployments = Static<typeof DeploymentsSchema>

export const ServiceEventSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID string for the event.' })]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The Unix timestamp for the time when the event was triggered.' }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The event message.' })]),
    ),
  },
  {
    ref: 'ServiceEvent',
    description: "The details for an event that's associated with a service.",
  },
)

export type ServiceEvent = Static<typeof ServiceEventSchema>

export const ServiceEventsSchema = Type.Array(ServiceEventSchema, { ref: 'ServiceEvents' })

export type ServiceEvents = Static<typeof ServiceEventsSchema>

export const PlacementConstraintTypeSchema = Type.Union(
  [Type.Literal('distinctInstance'), Type.Literal('memberOf')],
  { ref: 'PlacementConstraintType' },
)

export type PlacementConstraintType = Static<typeof PlacementConstraintTypeSchema>

export const PlacementConstraintSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Intersect([
        PlacementConstraintTypeSchema,
        Type.Any({
          description:
            'The type of constraint. Use <code>distinctInstance</code> to ensure that each task in a particular group is running on a different container instance. Use <code>memberOf</code> to restrict the selection to a group of valid candidates.',
        }),
      ]),
    ),
    expression: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A cluster query language expression to apply to the constraint. The expression can have a maximum length of 2000 characters. You can\'t specify an expression if the constraint type is <code>distinctInstance</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-query-language.html">Cluster query language</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'PlacementConstraint',
    description:
      '<p>An object representing a constraint on task placement. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html">Task placement constraints</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <note> <p>If you\'re using the Fargate launch type, task placement constraints aren\'t supported.</p> </note>',
  },
)

export type PlacementConstraint = Static<typeof PlacementConstraintSchema>

export const PlacementConstraintsSchema = Type.Array(PlacementConstraintSchema, {
  ref: 'PlacementConstraints',
})

export type PlacementConstraints = Static<typeof PlacementConstraintsSchema>

export const PlacementStrategyTypeSchema = Type.Union(
  [Type.Literal('random'), Type.Literal('spread'), Type.Literal('binpack')],
  { ref: 'PlacementStrategyType' },
)

export type PlacementStrategyType = Static<typeof PlacementStrategyTypeSchema>

export const PlacementStrategySchema = Type.Object(
  {
    type: Type.Optional(
      Type.Intersect([
        PlacementStrategyTypeSchema,
        Type.Any({
          description:
            "The type of placement strategy. The <code>random</code> placement strategy randomly places tasks on available candidates. The <code>spread</code> placement strategy spreads placement across available candidates evenly based on the <code>field</code> parameter. The <code>binpack</code> strategy places tasks on available candidates that have the least available amount of the resource that's specified with the <code>field</code> parameter. For example, if you binpack on memory, a task is placed on the instance with the least amount of remaining memory but still enough to run the task.",
        }),
      ]),
    ),
    field: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The field to apply the placement strategy against. For the <code>spread</code> placement strategy, valid values are <code>instanceId</code> (or <code>host</code>, which has the same effect), or any platform or custom attribute that's applied to a container instance, such as <code>attribute:ecs.availability-zone</code>. For the <code>binpack</code> placement strategy, valid values are <code>cpu</code> and <code>memory</code>. For the <code>random</code> placement strategy, this field is not used.",
        }),
      ]),
    ),
  },
  {
    ref: 'PlacementStrategy',
    description:
      'The task placement strategy for a task or service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-strategies.html">Task placement strategies</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
  },
)

export type PlacementStrategy = Static<typeof PlacementStrategySchema>

export const PlacementStrategiesSchema = Type.Array(PlacementStrategySchema, {
  ref: 'PlacementStrategies',
})

export type PlacementStrategies = Static<typeof PlacementStrategiesSchema>

export const SchedulingStrategySchema = Type.Union(
  [Type.Literal('REPLICA'), Type.Literal('DAEMON')],
  { ref: 'SchedulingStrategy' },
)

export type SchedulingStrategy = Static<typeof SchedulingStrategySchema>

export const DeploymentControllerTypeSchema = Type.Union(
  [Type.Literal('ECS'), Type.Literal('CODE_DEPLOY'), Type.Literal('EXTERNAL')],
  { ref: 'DeploymentControllerType' },
)

export type DeploymentControllerType = Static<typeof DeploymentControllerTypeSchema>

export const DeploymentControllerSchema = Type.Object(
  {
    type: Type.Intersect([
      DeploymentControllerTypeSchema,
      Type.Any({
        description:
          '<p>The deployment controller type to use.</p> <p>There are three deployment controller types available:</p> <dl> <dt>ECS</dt> <dd> <p>The rolling update (<code>ECS</code>) deployment type involves replacing the current running version of the container with the latest version. The number of containers Amazon ECS adds or removes from the service during a rolling update is controlled by adjusting the minimum and maximum number of healthy tasks allowed during a service deployment, as specified in the <a>DeploymentConfiguration</a>.</p> </dd> <dt>CODE_DEPLOY</dt> <dd> <p>The blue/green (<code>CODE_DEPLOY</code>) deployment type uses the blue/green deployment model powered by CodeDeploy, which allows you to verify a new deployment of a service before sending production traffic to it.</p> </dd> <dt>EXTERNAL</dt> <dd> <p>The external (<code>EXTERNAL</code>) deployment type enables you to use any third-party deployment controller for full control over the deployment process for an Amazon ECS service.</p> </dd> </dl>',
      }),
    ]),
  },
  {
    ref: 'DeploymentController',
    description:
      'The deployment controller to use for the service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html">Amazon ECS deployment types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
  },
)

export type DeploymentController = Static<typeof DeploymentControllerSchema>

export const PropagateTagsSchema = Type.Union(
  [Type.Literal('TASK_DEFINITION'), Type.Literal('SERVICE'), Type.Literal('NONE')],
  { ref: 'PropagateTags' },
)

export type PropagateTags = Static<typeof PropagateTagsSchema>

export const ServiceSchema = Type.Object(
  {
    serviceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN that identifies the service. For more information about the ARN format, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-account-settings.html#ecs-resource-ids">Amazon Resource Name (ARN)</a> in the <i>Amazon ECS Developer Guide</i>.',
        }),
      ]),
    ),
    serviceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of your service. Up to 255 letters (uppercase and lowercase), numbers, underscores, and hyphens are allowed. Service names must be unique within a cluster. However, you can have similarly named services in multiple clusters within a Region or across multiple Regions.',
        }),
      ]),
    ),
    clusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the cluster that hosts the service.',
        }),
      ]),
    ),
    loadBalancers: Type.Optional(
      Type.Intersect([
        LoadBalancersSchema,
        Type.Any({
          description:
            'A list of Elastic Load Balancing load balancer objects. It contains the load balancer name, the container name, and the container port to access from the load balancer. The container name is as it appears in a container definition.',
        }),
      ]),
    ),
    serviceRegistries: Type.Optional(
      Type.Intersect([
        ServiceRegistriesSchema,
        Type.Any({
          description:
            'The details for the service discovery registries to assign to this service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-discovery.html">Service Discovery</a>.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The status of the service. The valid values are <code>ACTIVE</code>, <code>DRAINING</code>, or <code>INACTIVE</code>.',
        }),
      ]),
    ),
    desiredCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The desired number of instantiations of the task definition to keep running on the service. This value is specified when the service is created with <a>CreateService</a>, and it can be modified with <a>UpdateService</a>.',
        }),
      ]),
    ),
    runningCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of tasks in the cluster that are in the <code>RUNNING</code> state.',
        }),
      ]),
    ),
    pendingCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of tasks in the cluster that are in the <code>PENDING</code> state.',
        }),
      ]),
    ),
    launchType: Type.Optional(
      Type.Intersect([
        LaunchTypeSchema,
        Type.Any({
          description:
            'The launch type the service is using. When using the DescribeServices API, this field is omitted if the service was created using a capacity provider strategy.',
        }),
      ]),
    ),
    capacityProviderStrategy: Type.Optional(
      Type.Intersect([
        CapacityProviderStrategySchema,
        Type.Any({
          description:
            'The capacity provider strategy the service uses. When using the DescribeServices API, this field is omitted if the service was created using a launch type.',
        }),
      ]),
    ),
    platformVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The platform version to run your service on. A platform version is only specified for tasks that are hosted on Fargate. If one isn\'t specified, the <code>LATEST</code> platform version is used. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate Platform Versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    platformFamily: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The operating system that your tasks in the service run on. A platform family is specified only for tasks using the Fargate launch type. </p> <p> All tasks that run as part of this service must use the same <code>platformFamily</code> value as the service (for example, <code>LINUX</code>).</p>',
        }),
      ]),
    ),
    taskDefinition: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The task definition to use for tasks in the service. This value is specified when the service is created with <a>CreateService</a>, and it can be modified with <a>UpdateService</a>.',
        }),
      ]),
    ),
    deploymentConfiguration: Type.Optional(
      Type.Intersect([
        DeploymentConfigurationSchema,
        Type.Any({
          description:
            'Optional deployment parameters that control how many tasks run during the deployment and the ordering of stopping and starting tasks.',
        }),
      ]),
    ),
    taskSets: Type.Optional(
      Type.Intersect([
        TaskSetsSchema,
        Type.Any({
          description:
            'Information about a set of Amazon ECS tasks in either an CodeDeploy or an <code>EXTERNAL</code> deployment. An Amazon ECS task set includes details such as the desired number of tasks, how many tasks are running, and whether the task set serves production traffic.',
        }),
      ]),
    ),
    deployments: Type.Optional(
      Type.Intersect([
        DeploymentsSchema,
        Type.Any({ description: 'The current state of deployments for the service.' }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The ARN of the IAM role that's associated with the service. It allows the Amazon ECS container agent to register container instances with an Elastic Load Balancing load balancer.",
        }),
      ]),
    ),
    events: Type.Optional(
      Type.Intersect([
        ServiceEventsSchema,
        Type.Any({
          description:
            'The event stream for your service. A maximum of 100 of the latest events are displayed.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The Unix timestamp for the time when the service was created.' }),
      ]),
    ),
    placementConstraints: Type.Optional(
      Type.Intersect([
        PlacementConstraintsSchema,
        Type.Any({ description: 'The placement constraints for the tasks in the service.' }),
      ]),
    ),
    placementStrategy: Type.Optional(
      Type.Intersect([
        PlacementStrategiesSchema,
        Type.Any({
          description:
            'The placement strategy that determines how tasks for the service are placed.',
        }),
      ]),
    ),
    networkConfiguration: Type.Optional(
      Type.Intersect([
        NetworkConfigurationSchema,
        Type.Any({
          description:
            'The VPC subnet and security group configuration for tasks that receive their own elastic network interface by using the <code>awsvpc</code> networking mode.',
        }),
      ]),
    ),
    healthCheckGracePeriodSeconds: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            'The period of time, in seconds, that the Amazon ECS service scheduler ignores unhealthy Elastic Load Balancing target health checks after a task has first started.',
        }),
      ]),
    ),
    schedulingStrategy: Type.Optional(
      Type.Intersect([
        SchedulingStrategySchema,
        Type.Any({
          description:
            '<p>The scheduling strategy to use for the service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_services.html">Services</a>.</p> <p>There are two service scheduler strategies available.</p> <ul> <li> <p> <code>REPLICA</code>-The replica scheduling strategy places and maintains the desired number of tasks across your cluster. By default, the service scheduler spreads tasks across Availability Zones. You can use task placement strategies and constraints to customize task placement decisions.</p> </li> <li> <p> <code>DAEMON</code>-The daemon scheduling strategy deploys exactly one task on each active container instance. This task meets all of the task placement constraints that you specify in your cluster. The service scheduler also evaluates the task placement constraints for running tasks. It stop tasks that don\'t meet the placement constraints.</p> <note> <p>Fargate tasks don\'t support the <code>DAEMON</code> scheduling strategy.</p> </note> </li> </ul>',
        }),
      ]),
    ),
    deploymentController: Type.Optional(
      Type.Intersect([
        DeploymentControllerSchema,
        Type.Any({ description: 'The deployment controller type the service is using. ' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>The metadata that you apply to the service to help you categorize and organize them. Each tag consists of a key and an optional value. You define bot the key and value.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
        }),
      ]),
    ),
    createdBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The principal that created the service.' }),
      ]),
    ),
    enableECSManagedTags: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Determines whether to use Amazon ECS managed tags for the tasks in the service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-using-tags.html">Tagging Your Amazon ECS Resources</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    propagateTags: Type.Optional(
      Type.Intersect([
        PropagateTagsSchema,
        Type.Any({
          description:
            "Determines whether to propagate the tags from the task definition or the service to the task. If no value is specified, the tags aren't propagated.",
        }),
      ]),
    ),
    enableExecuteCommand: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Determines whether the execute command functionality is turned on for the service. If <code>true</code>, the execute command functionality is turned on for all containers in tasks as part of the service.',
        }),
      ]),
    ),
  },
  { ref: 'Service', description: 'Details on a service within a cluster.' },
)

export type Service = Static<typeof ServiceSchema>

export const CreateServiceResponseSchema = Type.Object(
  {
    service: Type.Optional(
      Type.Intersect([
        ServiceSchema,
        Type.Any({
          description:
            '<p>The full description of your service following the create call.</p> <p>A service will return either a <code>capacityProviderStrategy</code> or <code>launchType</code> parameter, but not both, depending where one was specified when it was created.</p> <p>If a service is using the <code>ECS</code> deployment controller, the <code>deploymentController</code> and <code>taskSets</code> parameters will not be returned.</p> <p>if the service uses the <code>CODE_DEPLOY</code> deployment controller, the <code>deploymentController</code>, <code>taskSets</code> and <code>deployments</code> parameters will be returned, however the <code>deployments</code> parameter will be an empty list.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateServiceResponse',
    examples: [
      {
        service: {
          clusterArn: 'arn:aws:ecs:us-east-1:012345678910:cluster/default',
          createdAt: '2016-08-29T16:02:54.884Z',
          deploymentConfiguration: { maximumPercent: 200, minimumHealthyPercent: 100 },
          deployments: [
            {
              createdAt: '2016-08-29T16:02:54.884Z',
              desiredCount: 10,
              id: 'ecs-svc/9223370564343000923',
              pendingCount: 0,
              runningCount: 0,
              status: 'PRIMARY',
              taskDefinition:
                'arn:aws:ecs:us-east-1:012345678910:task-definition/console-sample-app-static:6',
              updatedAt: '2016-08-29T16:02:54.884Z',
            },
          ],
          desiredCount: 10,
          events: [],
          loadBalancers: [
            {
              containerName: 'simple-app',
              containerPort: 80,
              loadBalancerName: 'EC2Contai-EcsElast-15DCDAURT3ZO2',
            },
          ],
          pendingCount: 0,
          roleArn: 'arn:aws:iam::012345678910:role/ecsServiceRole',
          runningCount: 0,
          serviceArn: 'arn:aws:ecs:us-east-1:012345678910:service/ecs-simple-service-elb',
          serviceName: 'ecs-simple-service-elb',
          status: 'ACTIVE',
          taskDefinition:
            'arn:aws:ecs:us-east-1:012345678910:task-definition/console-sample-app-static:6',
        },
      },
    ],
  },
)

export type CreateServiceResponse = Static<typeof CreateServiceResponseSchema>

export const CreateServiceRequestSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The short name or full Amazon Resource Name (ARN) of the cluster that you run your service on. If you do not specify a cluster, the default cluster is assumed.',
        }),
      ]),
    ),
    serviceName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of your service. Up to 255 letters (uppercase and lowercase), numbers, underscores, and hyphens are allowed. Service names must be unique within a cluster, but you can have similarly named services in multiple clusters within a Region or across multiple Regions.',
      }),
    ]),
    taskDefinition: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The <code>family</code> and <code>revision</code> (<code>family:revision</code>) or full ARN of the task definition to run in your service. If a <code>revision</code> isn\'t specified, the latest <code>ACTIVE</code> revision is used.</p> <p>A task definition must be specified if the service uses either the <code>ECS</code> or <code>CODE_DEPLOY</code> deployment controllers.</p> <p>For more information about deployment types, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html">Amazon ECS deployment types</a>.</p>',
        }),
      ]),
    ),
    loadBalancers: Type.Optional(
      Type.Intersect([
        LoadBalancersSchema,
        Type.Any({
          description:
            '<p>A load balancer object representing the load balancers to use with your service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-load-balancing.html">Service load balancing</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>If the service uses the rolling update (<code>ECS</code>) deployment controller and using either an Application Load Balancer or Network Load Balancer, you must specify one or more target group ARNs to attach to the service. The service-linked role is required for services that use multiple target groups. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using-service-linked-roles.html">Using service-linked roles for Amazon ECS</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>If the service uses the <code>CODE_DEPLOY</code> deployment controller, the service is required to use either an Application Load Balancer or Network Load Balancer. When creating an CodeDeploy deployment group, you specify two target groups (referred to as a <code>targetGroupPair</code>). During a deployment, CodeDeploy determines which task set in your service has the status <code>PRIMARY</code>, and it associates one target group with it. Then, it also associates the other target group with the replacement task set. The load balancer can also have up to two listeners: a required listener for production traffic and an optional listener that you can use to perform validation tests with Lambda functions before routing production traffic to it.</p> <p>If you use the <code>CODE_DEPLOY</code> deployment controller, these values can be changed when updating the service.</p> <p>For Application Load Balancers and Network Load Balancers, this object must contain the load balancer target group ARN, the container name, and the container port to access from the load balancer. The container name must be as it appears in a container definition. The load balancer name parameter must be omitted. When a task from this service is placed on a container instance, the container instance and port combination is registered as a target in the target group that\'s specified here.</p> <p>For Classic Load Balancers, this object must contain the load balancer name, the container name , and the container port to access from the load balancer. The container name must be as it appears in a container definition. The target group ARN parameter must be omitted. When a task from this service is placed on a container instance, the container instance is registered with the load balancer that\'s specified here.</p> <p>Services with tasks that use the <code>awsvpc</code> network mode (for example, those with the Fargate launch type) only support Application Load Balancers and Network Load Balancers. Classic Load Balancers aren\'t supported. Also, when you create any target groups for these services, you must choose <code>ip</code> as the target type, not <code>instance</code>. This is because tasks that use the <code>awsvpc</code> network mode are associated with an elastic network interface, not an Amazon EC2 instance.</p>',
        }),
      ]),
    ),
    serviceRegistries: Type.Optional(
      Type.Intersect([
        ServiceRegistriesSchema,
        Type.Any({
          description:
            '<p>The details of the service discovery registry to associate with this service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-discovery.html">Service discovery</a>.</p> <note> <p>Each service may be associated with one service registry. Multiple service registries for each service isn\'t supported.</p> </note>',
        }),
      ]),
    ),
    desiredCount: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            "<p>The number of instantiations of the specified task definition to place and keep running in your service.</p> <p>This is required if <code>schedulingStrategy</code> is <code>REPLICA</code> or isn't specified. If <code>schedulingStrategy</code> is <code>DAEMON</code> then this isn't required.</p>",
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An identifier that you provide to ensure the idempotency of the request. It must be unique and is case sensitive. Up to 32 ASCII characters are allowed.',
        }),
      ]),
    ),
    launchType: Type.Optional(
      Type.Intersect([
        LaunchTypeSchema,
        Type.Any({
          description:
            '<p>The infrastructure that you run your service on. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html">Amazon ECS launch types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>The <code>FARGATE</code> launch type runs your tasks on Fargate On-Demand infrastructure.</p> <note> <p>Fargate Spot infrastructure is available for use but a capacity provider strategy must be used. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/userguide/fargate-capacity-providers.html">Fargate capacity providers</a> in the <i>Amazon ECS User Guide for Fargate</i>.</p> </note> <p>The <code>EC2</code> launch type runs your tasks on Amazon EC2 instances registered to your cluster.</p> <p>The <code>EXTERNAL</code> launch type runs your tasks on your on-premises server or virtual machine (VM) capacity registered to your cluster.</p> <p>A service can use either a launch type or a capacity provider strategy. If a <code>launchType</code> is specified, the <code>capacityProviderStrategy</code> parameter must be omitted.</p>',
        }),
      ]),
    ),
    capacityProviderStrategy: Type.Optional(
      Type.Intersect([
        CapacityProviderStrategySchema,
        Type.Any({
          description:
            '<p>The capacity provider strategy to use for the service.</p> <p>If a <code>capacityProviderStrategy</code> is specified, the <code>launchType</code> parameter must be omitted. If no <code>capacityProviderStrategy</code> or <code>launchType</code> is specified, the <code>defaultCapacityProviderStrategy</code> for the cluster is used.</p> <p>A capacity provider strategy may contain a maximum of 6 capacity providers.</p>',
        }),
      ]),
    ),
    platformVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The platform version that your tasks in the service are running on. A platform version is specified only for tasks using the Fargate launch type. If one isn\'t specified, the <code>LATEST</code> platform version is used. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate platform versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    role: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name or full Amazon Resource Name (ARN) of the IAM role that allows Amazon ECS to make calls to your load balancer on your behalf. This parameter is only permitted if you are using a load balancer with your service and your task definition doesn\'t use the <code>awsvpc</code> network mode. If you specify the <code>role</code> parameter, you must also specify a load balancer object with the <code>loadBalancers</code> parameter.</p> <important> <p>If your account has already created the Amazon ECS service-linked role, that role is used for your service unless you specify a role here. The service-linked role is required if your task definition uses the <code>awsvpc</code> network mode or if the service is configured to use service discovery, an external deployment controller, multiple target groups, or Elastic Inference accelerators in which case you don\'t specify a role here. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using-service-linked-roles.html">Using service-linked roles for Amazon ECS</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> </important> <p>If your specified role has a path other than <code>/</code>, then you must either specify the full role ARN (this is recommended) or prefix the role name with the path. For example, if a role with the name <code>bar</code> has a path of <code>/foo/</code> then you would specify <code>/foo/bar</code> as the role name. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-friendly-names">Friendly names and paths</a> in the <i>IAM User Guide</i>.</p>',
        }),
      ]),
    ),
    deploymentConfiguration: Type.Optional(
      Type.Intersect([
        DeploymentConfigurationSchema,
        Type.Any({
          description:
            'Optional deployment parameters that control how many tasks run during the deployment and the ordering of stopping and starting tasks.',
        }),
      ]),
    ),
    placementConstraints: Type.Optional(
      Type.Intersect([
        PlacementConstraintsSchema,
        Type.Any({
          description:
            'An array of placement constraint objects to use for tasks in your service. You can specify a maximum of 10 constraints for each task. This limit includes constraints in the task definition and those specified at runtime.',
        }),
      ]),
    ),
    placementStrategy: Type.Optional(
      Type.Intersect([
        PlacementStrategiesSchema,
        Type.Any({
          description:
            'The placement strategy objects to use for tasks in your service. You can specify a maximum of 5 strategy rules for each service.',
        }),
      ]),
    ),
    networkConfiguration: Type.Optional(
      Type.Intersect([
        NetworkConfigurationSchema,
        Type.Any({
          description:
            'The network configuration for the service. This parameter is required for task definitions that use the <code>awsvpc</code> network mode to receive their own elastic network interface, and it isn\'t supported for other network modes. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-networking.html">Task networking</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    healthCheckGracePeriodSeconds: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            '<p>The period of time, in seconds, that the Amazon ECS service scheduler ignores unhealthy Elastic Load Balancing target health checks after a task has first started. This is only used when your service is configured to use a load balancer. If your service has a load balancer defined and you don\'t specify a health check grace period value, the default value of <code>0</code> is used.</p> <p>If you do not use an Elastic Load Balancing, we recommend that you use the <code>startPeriod</code> in the task definition health check parameters. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_HealthCheck.html">Health check</a>.</p> <p>If your service\'s tasks take a while to start and respond to Elastic Load Balancing health checks, you can specify a health check grace period of up to 2,147,483,647 seconds (about 69 years). During that time, the Amazon ECS service scheduler ignores health check status. This grace period can prevent the service scheduler from marking tasks as unhealthy and stopping them before they have time to come up.</p>',
        }),
      ]),
    ),
    schedulingStrategy: Type.Optional(
      Type.Intersect([
        SchedulingStrategySchema,
        Type.Any({
          description:
            "<p>The scheduling strategy to use for the service. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_services.html\">Services</a>.</p> <p>There are two service scheduler strategies available:</p> <ul> <li> <p> <code>REPLICA</code>-The replica scheduling strategy places and maintains the desired number of tasks across your cluster. By default, the service scheduler spreads tasks across Availability Zones. You can use task placement strategies and constraints to customize task placement decisions. This scheduler strategy is required if the service uses the <code>CODE_DEPLOY</code> or <code>EXTERNAL</code> deployment controller types.</p> </li> <li> <p> <code>DAEMON</code>-The daemon scheduling strategy deploys exactly one task on each active container instance that meets all of the task placement constraints that you specify in your cluster. The service scheduler also evaluates the task placement constraints for running tasks and will stop tasks that don't meet the placement constraints. When you're using this strategy, you don't need to specify a desired number of tasks, a task placement strategy, or use Service Auto Scaling policies.</p> <note> <p>Tasks using the Fargate launch type or the <code>CODE_DEPLOY</code> or <code>EXTERNAL</code> deployment controller types don't support the <code>DAEMON</code> scheduling strategy.</p> </note> </li> </ul>",
        }),
      ]),
    ),
    deploymentController: Type.Optional(
      Type.Intersect([
        DeploymentControllerSchema,
        Type.Any({
          description:
            'The deployment controller to use for the service. If no deployment controller is specified, the default value of <code>ECS</code> is used.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>The metadata that you apply to the service to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define. When a service is deleted, the tags are deleted as well.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
        }),
      ]),
    ),
    enableECSManagedTags: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Specifies whether to turn on Amazon ECS managed tags for the tasks within the service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-using-tags.html">Tagging your Amazon ECS resources</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>When you use Amazon ECS managed tags, you need to set the <code>propagateTags</code> request parameter.</p>',
        }),
      ]),
    ),
    propagateTags: Type.Optional(
      Type.Intersect([
        PropagateTagsSchema,
        Type.Any({
          description:
            '<p>Specifies whether to propagate the tags from the task definition to the task. If no value is specified, the tags aren\'t propagated. Tags can only be propagated to the task during task creation. To add tags to a task after task creation, use the <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_TagResource.html">TagResource</a> API action.</p> <p>The default is <code>NONE</code>.</p>',
        }),
      ]),
    ),
    enableExecuteCommand: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Determines whether the execute command functionality is turned on for the service. If <code>true</code>, this enables execute command functionality on all containers in the service tasks.',
        }),
      ]),
    ),
    serviceConnectConfiguration: Type.Optional(
      Type.Intersect([
        ServiceConnectConfigurationSchema,
        Type.Any({
          description:
            '<p>The configuration for this service to discover and connect to services, and be discovered by, and connected from, other services within a namespace.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateServiceRequest' },
)

export type CreateServiceRequest = Static<typeof CreateServiceRequestSchema>

export const ClusterNotFoundExceptionSchema = Type.Any({ ref: 'ClusterNotFoundException' })

export type ClusterNotFoundException = Static<typeof ClusterNotFoundExceptionSchema>

export const UnsupportedFeatureExceptionSchema = Type.Any({ ref: 'UnsupportedFeatureException' })

export type UnsupportedFeatureException = Static<typeof UnsupportedFeatureExceptionSchema>

export const PlatformUnknownExceptionSchema = Type.Any({ ref: 'PlatformUnknownException' })

export type PlatformUnknownException = Static<typeof PlatformUnknownExceptionSchema>

export const PlatformTaskDefinitionIncompatibilityExceptionSchema = Type.Any({
  ref: 'PlatformTaskDefinitionIncompatibilityException',
})

export type PlatformTaskDefinitionIncompatibilityException = Static<
  typeof PlatformTaskDefinitionIncompatibilityExceptionSchema
>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const CreateTaskSetResponseSchema = Type.Object(
  {
    taskSet: Type.Optional(
      Type.Intersect([
        TaskSetSchema,
        Type.Any({
          description:
            'Information about a set of Amazon ECS tasks in either an CodeDeploy or an <code>EXTERNAL</code> deployment. A task set includes details such as the desired number of tasks, how many tasks are running, and whether the task set serves production traffic.',
        }),
      ]),
    ),
  },
  { ref: 'CreateTaskSetResponse' },
)

export type CreateTaskSetResponse = Static<typeof CreateTaskSetResponseSchema>

export const CreateTaskSetRequestSchema = Type.Object(
  {
    service: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The short name or full Amazon Resource Name (ARN) of the service to create the task set in.',
      }),
    ]),
    cluster: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service to create the task set in.',
      }),
    ]),
    externalId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional non-unique tag that identifies this task set in external systems. If the task set is associated with a service discovery registry, the tasks in this task set will have the <code>ECS_TASK_SET_EXTERNAL_ID</code> Cloud Map attribute set to the provided value.',
        }),
      ]),
    ),
    taskDefinition: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The task definition for the tasks in the task set to use. If a revision isn't specified, the latest <code>ACTIVE</code> revision is used.",
      }),
    ]),
    networkConfiguration: Type.Optional(
      Type.Intersect([
        NetworkConfigurationSchema,
        Type.Any({
          description: 'An object representing the network configuration for a task set.',
        }),
      ]),
    ),
    loadBalancers: Type.Optional(
      Type.Intersect([
        LoadBalancersSchema,
        Type.Any({
          description:
            'A load balancer object representing the load balancer to use with the task set. The supported load balancer types are either an Application Load Balancer or a Network Load Balancer.',
        }),
      ]),
    ),
    serviceRegistries: Type.Optional(
      Type.Intersect([
        ServiceRegistriesSchema,
        Type.Any({
          description:
            'The details of the service discovery registries to assign to this task set. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-discovery.html">Service discovery</a>.',
        }),
      ]),
    ),
    launchType: Type.Optional(
      Type.Intersect([
        LaunchTypeSchema,
        Type.Any({
          description:
            '<p>The launch type that new tasks in the task set uses. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html">Amazon ECS launch types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>If a <code>launchType</code> is specified, the <code>capacityProviderStrategy</code> parameter must be omitted.</p>',
        }),
      ]),
    ),
    capacityProviderStrategy: Type.Optional(
      Type.Intersect([
        CapacityProviderStrategySchema,
        Type.Any({
          description:
            '<p>The capacity provider strategy to use for the task set.</p> <p>A capacity provider strategy consists of one or more capacity providers along with the <code>base</code> and <code>weight</code> to assign to them. A capacity provider must be associated with the cluster to be used in a capacity provider strategy. The <a>PutClusterCapacityProviders</a> API is used to associate a capacity provider with a cluster. Only capacity providers with an <code>ACTIVE</code> or <code>UPDATING</code> status can be used.</p> <p>If a <code>capacityProviderStrategy</code> is specified, the <code>launchType</code> parameter must be omitted. If no <code>capacityProviderStrategy</code> or <code>launchType</code> is specified, the <code>defaultCapacityProviderStrategy</code> for the cluster is used.</p> <p>If specifying a capacity provider that uses an Auto Scaling group, the capacity provider must already be created. New capacity providers can be created with the <a>CreateCapacityProvider</a> API operation.</p> <p>To use a Fargate capacity provider, specify either the <code>FARGATE</code> or <code>FARGATE_SPOT</code> capacity providers. The Fargate capacity providers are available to all accounts and only need to be associated with a cluster to be used.</p> <p>The <a>PutClusterCapacityProviders</a> API operation is used to update the list of available capacity providers for a cluster after the cluster is created.</p>',
        }),
      ]),
    ),
    platformVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The platform version that the tasks in the task set uses. A platform version is specified only for tasks using the Fargate launch type. If one isn't specified, the <code>LATEST</code> platform version is used.",
        }),
      ]),
    ),
    scale: Type.Optional(
      Type.Intersect([
        ScaleSchema,
        Type.Any({
          description:
            'A floating-point percentage of the desired number of tasks to place and keep running in the task set.',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The identifier that you provide to ensure the idempotency of the request. It's case sensitive and must be unique. It can be up to 32 ASCII characters are allowed.",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>The metadata that you apply to the task set to help you categorize and organize them. Each tag consists of a key and an optional value. You define both. When a service is deleted, the tags are deleted.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreateTaskSetRequest' },
)

export type CreateTaskSetRequest = Static<typeof CreateTaskSetRequestSchema>

export const ServiceNotFoundExceptionSchema = Type.Any({ ref: 'ServiceNotFoundException' })

export type ServiceNotFoundException = Static<typeof ServiceNotFoundExceptionSchema>

export const ServiceNotActiveExceptionSchema = Type.Any({ ref: 'ServiceNotActiveException' })

export type ServiceNotActiveException = Static<typeof ServiceNotActiveExceptionSchema>

export const SettingNameSchema = Type.Union(
  [
    Type.Literal('serviceLongArnFormat'),
    Type.Literal('taskLongArnFormat'),
    Type.Literal('containerInstanceLongArnFormat'),
    Type.Literal('awsvpcTrunking'),
    Type.Literal('containerInsights'),
    Type.Literal('fargateFIPSMode'),
    Type.Literal('tagResourceAuthorization'),
  ],
  { ref: 'SettingName' },
)

export type SettingName = Static<typeof SettingNameSchema>

export const SettingSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        SettingNameSchema,
        Type.Any({ description: 'The Amazon ECS resource name.' }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Determines whether the account setting is on or off for the specified resource.',
        }),
      ]),
    ),
    principalArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN of the principal. It can be a user, role, or the root user. If this field is omitted, the authenticated user is assumed.',
        }),
      ]),
    ),
  },
  { ref: 'Setting', description: 'The current account setting for a resource.' },
)

export type Setting = Static<typeof SettingSchema>

export const DeleteAccountSettingResponseSchema = Type.Object(
  {
    setting: Type.Optional(
      Type.Intersect([
        SettingSchema,
        Type.Any({ description: 'The account setting for the specified principal ARN.' }),
      ]),
    ),
  },
  {
    ref: 'DeleteAccountSettingResponse',
    examples: [
      {
        setting: {
          name: 'containerInstanceLongArnFormat',
          value: 'enabled',
          principalArn: 'arn:aws:iam::<aws_account_id>:user/principalName',
        },
      },
    ],
  },
)

export type DeleteAccountSettingResponse = Static<typeof DeleteAccountSettingResponseSchema>

export const DeleteAccountSettingRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      SettingNameSchema,
      Type.Any({
        description:
          'The resource name to disable the account setting for. If <code>serviceLongArnFormat</code> is specified, the ARN for your Amazon ECS services is affected. If <code>taskLongArnFormat</code> is specified, the ARN and resource ID for your Amazon ECS tasks is affected. If <code>containerInstanceLongArnFormat</code> is specified, the ARN and resource ID for your Amazon ECS container instances is affected. If <code>awsvpcTrunking</code> is specified, the ENI limit for your Amazon ECS container instances is affected.',
      }),
    ]),
    principalArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the principal. It can be an user, role, or the root user. If you specify the root user, it disables the account setting for all users, roles, and the root user of the account unless a user or role explicitly overrides these settings. If this field is omitted, the setting is changed only for the authenticated user.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteAccountSettingRequest' },
)

export type DeleteAccountSettingRequest = Static<typeof DeleteAccountSettingRequestSchema>

export const TargetTypeSchema = Type.Literal('container-instance', { ref: 'TargetType' })

export type TargetType = Static<typeof TargetTypeSchema>

export const AttributeSchema = Type.Object(
  {
    name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the attribute. The <code>name</code> must contain between 1 and 128 characters. The name may contain letters (uppercase and lowercase), numbers, hyphens (-), underscores (_), forward slashes (/), back slashes (\\), or periods (.).',
      }),
    ]),
    value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The value of the attribute. The <code>value</code> must contain between 1 and 128 characters. It can contain letters (uppercase and lowercase), numbers, hyphens (-), underscores (_), periods (.), at signs (@), forward slashes (/), back slashes (\\), colons (:), or spaces. The value can't start or end with a space.",
        }),
      ]),
    ),
    targetType: Type.Optional(
      Type.Intersect([
        TargetTypeSchema,
        Type.Any({
          description:
            'The type of the target to attach the attribute with. This parameter is required if you use the short form ID for a resource instead of the full ARN.',
        }),
      ]),
    ),
    targetId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ID of the target. You can specify the short form ID for a resource or the full Amazon Resource Name (ARN).',
        }),
      ]),
    ),
  },
  {
    ref: 'Attribute',
    description:
      'An attribute is a name-value pair that\'s associated with an Amazon ECS object. Use attributes to extend the Amazon ECS data model by adding custom metadata to your resources. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html#attributes">Attributes</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
  },
)

export type Attribute = Static<typeof AttributeSchema>

export const AttributesSchema = Type.Array(AttributeSchema, { ref: 'Attributes' })

export type Attributes = Static<typeof AttributesSchema>

export const DeleteAttributesResponseSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Intersect([
        AttributesSchema,
        Type.Any({
          description:
            'A list of attribute objects that were successfully deleted from your resource.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteAttributesResponse' },
)

export type DeleteAttributesResponse = Static<typeof DeleteAttributesResponseSchema>

export const DeleteAttributesRequestSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The short name or full Amazon Resource Name (ARN) of the cluster that contains the resource to delete attributes. If you do not specify a cluster, the default cluster is assumed.',
        }),
      ]),
    ),
    attributes: Type.Intersect([
      AttributesSchema,
      Type.Any({
        description:
          "The attributes to delete from your resource. You can specify up to 10 attributes for each request. For custom attributes, specify the attribute name and target ID, but don't specify the value. If you specify the target ID using the short form, you must also specify the target type.",
      }),
    ]),
  },
  { ref: 'DeleteAttributesRequest' },
)

export type DeleteAttributesRequest = Static<typeof DeleteAttributesRequestSchema>

export const TargetNotFoundExceptionSchema = Type.Any({ ref: 'TargetNotFoundException' })

export type TargetNotFoundException = Static<typeof TargetNotFoundExceptionSchema>

export const DeleteCapacityProviderResponseSchema = Type.Object(
  {
    capacityProvider: Type.Optional(
      Type.Intersect([
        CapacityProviderSchema,
        Type.Any({ description: 'The details of the capacity provider.' }),
      ]),
    ),
  },
  { ref: 'DeleteCapacityProviderResponse' },
)

export type DeleteCapacityProviderResponse = Static<typeof DeleteCapacityProviderResponseSchema>

export const DeleteCapacityProviderRequestSchema = Type.Object(
  {
    capacityProvider: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The short name or full Amazon Resource Name (ARN) of the capacity provider to delete.',
      }),
    ]),
  },
  { ref: 'DeleteCapacityProviderRequest' },
)

export type DeleteCapacityProviderRequest = Static<typeof DeleteCapacityProviderRequestSchema>

export const DeleteClusterResponseSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([
        ClusterSchema,
        Type.Any({ description: 'The full description of the deleted cluster.' }),
      ]),
    ),
  },
  {
    ref: 'DeleteClusterResponse',
    examples: [
      {
        cluster: {
          activeServicesCount: 0,
          clusterArn: 'arn:aws:ecs:us-east-1:012345678910:cluster/my_cluster',
          clusterName: 'my_cluster',
          pendingTasksCount: 0,
          registeredContainerInstancesCount: 0,
          runningTasksCount: 0,
          status: 'INACTIVE',
        },
      },
    ],
  },
)

export type DeleteClusterResponse = Static<typeof DeleteClusterResponseSchema>

export const DeleteClusterRequestSchema = Type.Object(
  {
    cluster: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The short name or full Amazon Resource Name (ARN) of the cluster to delete.',
      }),
    ]),
  },
  { ref: 'DeleteClusterRequest' },
)

export type DeleteClusterRequest = Static<typeof DeleteClusterRequestSchema>

export const ClusterContainsContainerInstancesExceptionSchema = Type.Any({
  ref: 'ClusterContainsContainerInstancesException',
})

export type ClusterContainsContainerInstancesException = Static<
  typeof ClusterContainsContainerInstancesExceptionSchema
>

export const ClusterContainsServicesExceptionSchema = Type.Any({
  ref: 'ClusterContainsServicesException',
})

export type ClusterContainsServicesException = Static<typeof ClusterContainsServicesExceptionSchema>

export const ClusterContainsTasksExceptionSchema = Type.Any({
  ref: 'ClusterContainsTasksException',
})

export type ClusterContainsTasksException = Static<typeof ClusterContainsTasksExceptionSchema>

export const DeleteServiceResponseSchema = Type.Object(
  {
    service: Type.Optional(
      Type.Intersect([
        ServiceSchema,
        Type.Any({ description: 'The full description of the deleted service.' }),
      ]),
    ),
  },
  { ref: 'DeleteServiceResponse', examples: [{}] },
)

export type DeleteServiceResponse = Static<typeof DeleteServiceResponseSchema>

export const BoxedBooleanSchema = Type.Boolean({ ref: 'BoxedBoolean' })

export type BoxedBoolean = Static<typeof BoxedBooleanSchema>

export const DeleteServiceRequestSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service to delete. If you do not specify a cluster, the default cluster is assumed.',
        }),
      ]),
    ),
    service: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the service to delete.' }),
    ]),
    force: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            "If <code>true</code>, allows you to delete a service even if it wasn't scaled down to zero tasks. It's only necessary to use this if the service uses the <code>REPLICA</code> scheduling strategy.",
        }),
      ]),
    ),
  },
  { ref: 'DeleteServiceRequest' },
)

export type DeleteServiceRequest = Static<typeof DeleteServiceRequestSchema>

export const RepositoryCredentialsSchema = Type.Object(
  {
    credentialsParameter: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>The Amazon Resource Name (ARN) of the secret containing the private repository credentials.</p> <note> <p>When you use the Amazon ECS API, CLI, or Amazon Web Services SDK, if the secret exists in the same Region as the task that you're launching then you can use either the full ARN or the name of the secret. When you use the Amazon Web Services Management Console, you must specify the full ARN of the secret.</p> </note>",
      }),
    ]),
  },
  {
    ref: 'RepositoryCredentials',
    description: 'The repository credentials for private registry authentication.',
  },
)

export type RepositoryCredentials = Static<typeof RepositoryCredentialsSchema>

export const TransportProtocolSchema = Type.Union([Type.Literal('tcp'), Type.Literal('udp')], {
  ref: 'TransportProtocol',
})

export type TransportProtocol = Static<typeof TransportProtocolSchema>

export const ApplicationProtocolSchema = Type.Union(
  [Type.Literal('http'), Type.Literal('http2'), Type.Literal('grpc')],
  { ref: 'ApplicationProtocol' },
)

export type ApplicationProtocol = Static<typeof ApplicationProtocolSchema>

export const PortMappingSchema = Type.Object(
  {
    containerPort: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            "<p>The port number on the container that's bound to the user-specified or automatically assigned host port.</p> <p>If you use containers in a task with the <code>awsvpc</code> or <code>host</code> network mode, specify the exposed ports using <code>containerPort</code>.</p> <p>If you use containers in a task with the <code>bridge</code> network mode and you specify a container port and not a host port, your container automatically receives a host port in the ephemeral port range. For more information, see <code>hostPort</code>. Port mappings that are automatically assigned in this way do not count toward the 100 reserved ports limit of a container instance.</p>",
        }),
      ]),
    ),
    hostPort: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            '<p>The port number on the container instance to reserve for your container.</p> <p>If you specify a <code>containerPortRange</code>, leave this field empty and the value of the <code>hostPort</code> is set as follows:</p> <ul> <li> <p>For containers in a task with the <code>awsvpc</code> network mode, the <code>hostPort</code> is set to the same value as the <code>containerPort</code>. This is a static mapping strategy.</p> </li> <li> <p>For containers in a task with the <code>bridge</code> network mode, the Amazon ECS agent finds open ports on the host and automatically binds them to the container ports. This is a dynamic mapping strategy.</p> </li> </ul> <p>If you use containers in a task with the <code>awsvpc</code> or <code>host</code> network mode, the <code>hostPort</code> can either be left blank or set to the same value as the <code>containerPort</code>.</p> <p>If you use containers in a task with the <code>bridge</code> network mode, you can specify a non-reserved host port for your container port mapping, or you can omit the <code>hostPort</code> (or set it to <code>0</code>) while specifying a <code>containerPort</code> and your container automatically receives a port in the ephemeral port range for your container instance operating system and Docker version.</p> <p>The default ephemeral port range for Docker version 1.6.0 and later is listed on the instance under <code>/proc/sys/net/ipv4/ip_local_port_range</code>. If this kernel parameter is unavailable, the default ephemeral port range from 49153 through 65535 (Linux) or 49152 through 65535 (Windows) is used. Do not attempt to specify a host port in the ephemeral port range as these are reserved for automatic assignment. In general, ports below 32768 are outside of the ephemeral port range.</p> <p>The default reserved ports are 22 for SSH, the Docker ports 2375 and 2376, and the Amazon ECS container agent ports 51678-51680. Any host port that was previously specified in a running task is also reserved while the task is running. That is, after a task stops, the host port is released. The current reserved ports are displayed in the <code>remainingResources</code> of <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_DescribeContainerInstances.html">DescribeContainerInstances</a> output. A container instance can have up to 100 reserved ports at a time. This number includes the default reserved ports. Automatically assigned ports aren\'t included in the 100 reserved ports quota.</p>',
        }),
      ]),
    ),
    protocol: Type.Optional(
      Type.Intersect([
        TransportProtocolSchema,
        Type.Any({
          description:
            'The protocol used for the port mapping. Valid values are <code>tcp</code> and <code>udp</code>. The default is <code>tcp</code>.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name that\'s used for the port mapping. This parameter only applies to Service Connect. This parameter is the name that you use in the <code>serviceConnectConfiguration</code> of a service. The name can include up to 64 characters. The characters can include lowercase letters, numbers, underscores (_), and hyphens (-). The name can\'t start with a hyphen.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
        }),
      ]),
    ),
    appProtocol: Type.Optional(
      Type.Intersect([
        ApplicationProtocolSchema,
        Type.Any({
          description:
            "<p>The application protocol that's used for the port mapping. This parameter only applies to Service Connect. We recommend that you set this parameter to be consistent with the protocol that your application uses. If you set this parameter, Amazon ECS adds protocol-specific connection handling to the Service Connect proxy. If you set this parameter, Amazon ECS adds protocol-specific telemetry in the Amazon ECS console and CloudWatch.</p> <p>If you don't set a value for this parameter, then TCP is used. However, Amazon ECS doesn't add protocol-specific telemetry for TCP.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html\">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>",
        }),
      ]),
    ),
    containerPortRange: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The port number range on the container that\'s bound to the dynamically mapped host port range. </p> <p>The following rules apply when you specify a <code>containerPortRange</code>:</p> <ul> <li> <p>You must use either the <code>bridge</code> network mode or the <code>awsvpc</code> network mode.</p> </li> <li> <p>This parameter is available for both the EC2 and Fargate launch types.</p> </li> <li> <p>This parameter is available for both the Linux and Windows operating systems.</p> </li> <li> <p>The container instance must have at least version 1.67.0 of the container agent and at least version 1.67.0-1 of the <code>ecs-init</code> package </p> </li> <li> <p>You can specify a maximum of 100 port ranges per container.</p> </li> <li> <p>You do not specify a <code>hostPortRange</code>. The value of the <code>hostPortRange</code> is set as follows:</p> <ul> <li> <p>For containers in a task with the <code>awsvpc</code> network mode, the <code>hostPort</code> is set to the same value as the <code>containerPort</code>. This is a static mapping strategy.</p> </li> <li> <p>For containers in a task with the <code>bridge</code> network mode, the Amazon ECS agent finds open host ports from the default ephemeral range and passes it to docker to bind them to the container ports.</p> </li> </ul> </li> <li> <p>The <code>containerPortRange</code> valid values are between 1 and 65535.</p> </li> <li> <p>A port can only be included in one port mapping per container.</p> </li> <li> <p>You cannot specify overlapping port ranges.</p> </li> <li> <p>The first port in the range must be less than last port in the range.</p> </li> <li> <p>Docker recommends that you turn off the docker-proxy in the Docker daemon config file when you have a large number of ports.</p> <p>For more information, see <a href="https://github.com/moby/moby/issues/11185"> Issue #11185</a> on the Github website.</p> <p>For information about how to turn off the docker-proxy in the Docker daemon config file, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/bootstrap_container_instance.html#bootstrap_docker_daemon">Docker daemon</a> in the <i>Amazon ECS Developer Guide</i>.</p> </li> </ul> <p>You can call <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_DescribeTasks.html"> <code>DescribeTasks</code> </a> to view the <code>hostPortRange</code> which are the host ports that are bound to the container ports.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'PortMapping',
    description:
      '<p>Port mappings allow containers to access ports on the host container instance to send or receive traffic. Port mappings are specified as part of the container definition.</p> <p>If you use containers in a task with the <code>awsvpc</code> or <code>host</code> network mode, specify the exposed ports using <code>containerPort</code>. The <code>hostPort</code> can be left blank or it must be the same value as the <code>containerPort</code>.</p> <p>Most fields of this parameter (<code>containerPort</code>, <code>hostPort</code>, <code>protocol</code>) maps to <code>PortBindings</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--publish</code> option to <a href="https://docs.docker.com/engine/reference/commandline/run/"> <code>docker run</code> </a>. If the network mode of a task definition is set to <code>host</code>, host ports must either be undefined or match the container port in the port mapping.</p> <note> <p>You can\'t expose the same container port for multiple protocols. If you attempt this, an error is returned.</p> </note> <p>After a task reaches the <code>RUNNING</code> status, manual and automatic host and container port assignments are visible in the <code>networkBindings</code> section of <a>DescribeTasks</a> API responses.</p>',
  },
)

export type PortMapping = Static<typeof PortMappingSchema>

export const PortMappingListSchema = Type.Array(PortMappingSchema, { ref: 'PortMappingList' })

export type PortMappingList = Static<typeof PortMappingListSchema>

export const EnvironmentVariablesSchema = Type.Array(KeyValuePairSchema, {
  ref: 'EnvironmentVariables',
})

export type EnvironmentVariables = Static<typeof EnvironmentVariablesSchema>

export const EnvironmentFileTypeSchema = Type.Literal('s3', { ref: 'EnvironmentFileType' })

export type EnvironmentFileType = Static<typeof EnvironmentFileTypeSchema>

export const EnvironmentFileSchema = Type.Object(
  {
    value: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon S3 object containing the environment variable file.',
      }),
    ]),
    type: Type.Intersect([
      EnvironmentFileTypeSchema,
      Type.Any({
        description: 'The file type to use. The only supported value is <code>s3</code>.',
      }),
    ]),
  },
  {
    ref: 'EnvironmentFile',
    description:
      '<p>A list of files containing the environment variables to pass to a container. You can specify up to ten environment files. The file must have a <code>.env</code> file extension. Each line in an environment file should contain an environment variable in <code>VARIABLE=VALUE</code> format. Lines beginning with <code>#</code> are treated as comments and are ignored. For more information about the environment variable file syntax, see <a href="https://docs.docker.com/compose/env-file/">Declare default environment variables in file</a>.</p> <p>If there are environment variables specified using the <code>environment</code> parameter in a container definition, they take precedence over the variables contained within an environment file. If multiple environment files are specified that contain the same variable, they\'re processed from the top down. We recommend that you use unique variable names. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/taskdef-envfiles.html">Specifying environment variables</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>You must use the following platforms for the Fargate launch type:</p> <ul> <li> <p>Linux platform version <code>1.4.0</code> or later.</p> </li> <li> <p>Windows platform version <code>1.0.0</code> or later.</p> </li> </ul>',
  },
)

export type EnvironmentFile = Static<typeof EnvironmentFileSchema>

export const EnvironmentFilesSchema = Type.Array(EnvironmentFileSchema, { ref: 'EnvironmentFiles' })

export type EnvironmentFiles = Static<typeof EnvironmentFilesSchema>

export const MountPointSchema = Type.Object(
  {
    sourceVolume: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the volume to mount. Must be a volume name referenced in the <code>name</code> parameter of task definition <code>volume</code>.',
        }),
      ]),
    ),
    containerPath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The path on the container to mount the host volume at.' }),
      ]),
    ),
    readOnly: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'If this value is <code>true</code>, the container has read-only access to the volume. If this value is <code>false</code>, then the container can write to the volume. The default value is <code>false</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'MountPoint',
    description: "The details for a volume mount point that's used in a container definition.",
  },
)

export type MountPoint = Static<typeof MountPointSchema>

export const MountPointListSchema = Type.Array(MountPointSchema, { ref: 'MountPointList' })

export type MountPointList = Static<typeof MountPointListSchema>

export const VolumeFromSchema = Type.Object(
  {
    sourceContainer: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of another container within the same task definition to mount volumes from.',
        }),
      ]),
    ),
    readOnly: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'If this value is <code>true</code>, the container has read-only access to the volume. If this value is <code>false</code>, then the container can write to the volume. The default value is <code>false</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'VolumeFrom',
    description: 'Details on a data volume from another container in the same task definition.',
  },
)

export type VolumeFrom = Static<typeof VolumeFromSchema>

export const VolumeFromListSchema = Type.Array(VolumeFromSchema, { ref: 'VolumeFromList' })

export type VolumeFromList = Static<typeof VolumeFromListSchema>

export const KernelCapabilitiesSchema = Type.Object(
  {
    add: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>The Linux capabilities for the container that have been added to the default configuration provided by Docker. This parameter maps to <code>CapAdd</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--cap-add</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>Tasks launched on Fargate only support adding the <code>SYS_PTRACE</code> kernel capability.</p> </note> <p>Valid values: <code>"ALL" | "AUDIT_CONTROL" | "AUDIT_WRITE" | "BLOCK_SUSPEND" | "CHOWN" | "DAC_OVERRIDE" | "DAC_READ_SEARCH" | "FOWNER" | "FSETID" | "IPC_LOCK" | "IPC_OWNER" | "KILL" | "LEASE" | "LINUX_IMMUTABLE" | "MAC_ADMIN" | "MAC_OVERRIDE" | "MKNOD" | "NET_ADMIN" | "NET_BIND_SERVICE" | "NET_BROADCAST" | "NET_RAW" | "SETFCAP" | "SETGID" | "SETPCAP" | "SETUID" | "SYS_ADMIN" | "SYS_BOOT" | "SYS_CHROOT" | "SYS_MODULE" | "SYS_NICE" | "SYS_PACCT" | "SYS_PTRACE" | "SYS_RAWIO" | "SYS_RESOURCE" | "SYS_TIME" | "SYS_TTY_CONFIG" | "SYSLOG" | "WAKE_ALARM"</code> </p>',
        }),
      ]),
    ),
    drop: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>The Linux capabilities for the container that have been removed from the default configuration provided by Docker. This parameter maps to <code>CapDrop</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--cap-drop</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <p>Valid values: <code>"ALL" | "AUDIT_CONTROL" | "AUDIT_WRITE" | "BLOCK_SUSPEND" | "CHOWN" | "DAC_OVERRIDE" | "DAC_READ_SEARCH" | "FOWNER" | "FSETID" | "IPC_LOCK" | "IPC_OWNER" | "KILL" | "LEASE" | "LINUX_IMMUTABLE" | "MAC_ADMIN" | "MAC_OVERRIDE" | "MKNOD" | "NET_ADMIN" | "NET_BIND_SERVICE" | "NET_BROADCAST" | "NET_RAW" | "SETFCAP" | "SETGID" | "SETPCAP" | "SETUID" | "SYS_ADMIN" | "SYS_BOOT" | "SYS_CHROOT" | "SYS_MODULE" | "SYS_NICE" | "SYS_PACCT" | "SYS_PTRACE" | "SYS_RAWIO" | "SYS_RESOURCE" | "SYS_TIME" | "SYS_TTY_CONFIG" | "SYSLOG" | "WAKE_ALARM"</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'KernelCapabilities',
    description:
      'The Linux capabilities for the container that are added to or dropped from the default configuration provided by Docker. For more information about the default capabilities and the non-default available capabilities, see <a href="https://docs.docker.com/engine/reference/run/#runtime-privilege-and-linux-capabilities">Runtime privilege and Linux capabilities</a> in the <i>Docker run reference</i>. For more detailed information about these Linux capabilities, see the <a href="http://man7.org/linux/man-pages/man7/capabilities.7.html">capabilities(7)</a> Linux manual page.',
  },
)

export type KernelCapabilities = Static<typeof KernelCapabilitiesSchema>

export const DeviceCgroupPermissionSchema = Type.Union(
  [Type.Literal('read'), Type.Literal('write'), Type.Literal('mknod')],
  { ref: 'DeviceCgroupPermission' },
)

export type DeviceCgroupPermission = Static<typeof DeviceCgroupPermissionSchema>

export const DeviceCgroupPermissionsSchema = Type.Array(DeviceCgroupPermissionSchema, {
  ref: 'DeviceCgroupPermissions',
})

export type DeviceCgroupPermissions = Static<typeof DeviceCgroupPermissionsSchema>

export const DeviceSchema = Type.Object(
  {
    hostPath: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The path for the device on the host container instance.' }),
    ]),
    containerPath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The path inside the container at which to expose the host device.',
        }),
      ]),
    ),
    permissions: Type.Optional(
      Type.Intersect([
        DeviceCgroupPermissionsSchema,
        Type.Any({
          description:
            'The explicit permissions to provide to the container for the device. By default, the container has permissions for <code>read</code>, <code>write</code>, and <code>mknod</code> for the device.',
        }),
      ]),
    ),
  },
  { ref: 'Device', description: 'An object representing a container instance host device.' },
)

export type Device = Static<typeof DeviceSchema>

export const DevicesListSchema = Type.Array(DeviceSchema, { ref: 'DevicesList' })

export type DevicesList = Static<typeof DevicesListSchema>

export const TmpfsSchema = Type.Object(
  {
    containerPath: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The absolute file path where the tmpfs volume is to be mounted.' }),
    ]),
    size: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The maximum size (in MiB) of the tmpfs volume.' }),
    ]),
    mountOptions: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>The list of tmpfs volume mount options.</p> <p>Valid values: <code>"defaults" | "ro" | "rw" | "suid" | "nosuid" | "dev" | "nodev" | "exec" | "noexec" | "sync" | "async" | "dirsync" | "remount" | "mand" | "nomand" | "atime" | "noatime" | "diratime" | "nodiratime" | "bind" | "rbind" | "unbindable" | "runbindable" | "private" | "rprivate" | "shared" | "rshared" | "slave" | "rslave" | "relatime" | "norelatime" | "strictatime" | "nostrictatime" | "mode" | "uid" | "gid" | "nr_inodes" | "nr_blocks" | "mpol"</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'Tmpfs', description: 'The container path, mount options, and size of the tmpfs mount.' },
)

export type Tmpfs = Static<typeof TmpfsSchema>

export const TmpfsListSchema = Type.Array(TmpfsSchema, { ref: 'TmpfsList' })

export type TmpfsList = Static<typeof TmpfsListSchema>

export const LinuxParametersSchema = Type.Object(
  {
    capabilities: Type.Optional(
      Type.Intersect([
        KernelCapabilitiesSchema,
        Type.Any({
          description:
            '<p>The Linux capabilities for the container that are added to or dropped from the default configuration provided by Docker.</p> <note> <p>For tasks that use the Fargate launch type, <code>capabilities</code> is supported for all platform versions but the <code>add</code> parameter is only supported if using platform version 1.4.0 or later.</p> </note>',
        }),
      ]),
    ),
    devices: Type.Optional(
      Type.Intersect([
        DevicesListSchema,
        Type.Any({
          description:
            '<p>Any host devices to expose to the container. This parameter maps to <code>Devices</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--device</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>If you\'re using tasks that use the Fargate launch type, the <code>devices</code> parameter isn\'t supported.</p> </note>',
        }),
      ]),
    ),
    initProcessEnabled: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'Run an <code>init</code> process inside the container that forwards signals and reaps processes. This parameter maps to the <code>--init</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>. This parameter requires version 1.25 of the Docker Remote API or greater on your container instance. To check the Docker Remote API version on your container instance, log in to your container instance and run the following command: <code>sudo docker version --format \'{{.Server.APIVersion}}\'</code> ',
        }),
      ]),
    ),
    sharedMemorySize: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            '<p>The value for the size (in MiB) of the <code>/dev/shm</code> volume. This parameter maps to the <code>--shm-size</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>If you are using tasks that use the Fargate launch type, the <code>sharedMemorySize</code> parameter is not supported.</p> </note>',
        }),
      ]),
    ),
    tmpfs: Type.Optional(
      Type.Intersect([
        TmpfsListSchema,
        Type.Any({
          description:
            '<p>The container path, mount options, and size (in MiB) of the tmpfs mount. This parameter maps to the <code>--tmpfs</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>If you\'re using tasks that use the Fargate launch type, the <code>tmpfs</code> parameter isn\'t supported.</p> </note>',
        }),
      ]),
    ),
    maxSwap: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            "<p>The total amount of swap memory (in MiB) a container can use. This parameter will be translated to the <code>--memory-swap</code> option to <a href=\"https://docs.docker.com/engine/reference/run/#security-configuration\">docker run</a> where the value would be the sum of the container memory plus the <code>maxSwap</code> value.</p> <p>If a <code>maxSwap</code> value of <code>0</code> is specified, the container will not use swap. Accepted values are <code>0</code> or any positive integer. If the <code>maxSwap</code> parameter is omitted, the container will use the swap configuration for the container instance it is running on. A <code>maxSwap</code> value must be set for the <code>swappiness</code> parameter to be used.</p> <note> <p>If you're using tasks that use the Fargate launch type, the <code>maxSwap</code> parameter isn't supported.</p> <p>If you're using tasks on Amazon Linux 2023 the <code>swappiness</code> parameter isn't supported.</p> </note>",
        }),
      ]),
    ),
    swappiness: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            "<p>This allows you to tune a container's memory swappiness behavior. A <code>swappiness</code> value of <code>0</code> will cause swapping to not happen unless absolutely necessary. A <code>swappiness</code> value of <code>100</code> will cause pages to be swapped very aggressively. Accepted values are whole numbers between <code>0</code> and <code>100</code>. If the <code>swappiness</code> parameter is not specified, a default value of <code>60</code> is used. If a value is not specified for <code>maxSwap</code> then this parameter is ignored. This parameter maps to the <code>--memory-swappiness</code> option to <a href=\"https://docs.docker.com/engine/reference/run/#security-configuration\">docker run</a>.</p> <note> <p>If you're using tasks that use the Fargate launch type, the <code>swappiness</code> parameter isn't supported.</p> <p>If you're using tasks on Amazon Linux 2023 the <code>swappiness</code> parameter isn't supported.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'LinuxParameters',
    description:
      'The Linux-specific options that are applied to the container, such as Linux <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_KernelCapabilities.html">KernelCapabilities</a>.',
  },
)

export type LinuxParameters = Static<typeof LinuxParametersSchema>

export const ContainerConditionSchema = Type.Union(
  [
    Type.Literal('START'),
    Type.Literal('COMPLETE'),
    Type.Literal('SUCCESS'),
    Type.Literal('HEALTHY'),
  ],
  { ref: 'ContainerCondition' },
)

export type ContainerCondition = Static<typeof ContainerConditionSchema>

export const ContainerDependencySchema = Type.Object(
  {
    containerName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of a container.' }),
    ]),
    condition: Type.Intersect([
      ContainerConditionSchema,
      Type.Any({
        description:
          "<p>The dependency condition of the container. The following are the available conditions and their behavior:</p> <ul> <li> <p> <code>START</code> - This condition emulates the behavior of links and volumes today. It validates that a dependent container is started before permitting other containers to start.</p> </li> <li> <p> <code>COMPLETE</code> - This condition validates that a dependent container runs to completion (exits) before permitting other containers to start. This can be useful for nonessential containers that run a script and then exit. This condition can't be set on an essential container.</p> </li> <li> <p> <code>SUCCESS</code> - This condition is the same as <code>COMPLETE</code>, but it also requires that the container exits with a <code>zero</code> status. This condition can't be set on an essential container.</p> </li> <li> <p> <code>HEALTHY</code> - This condition validates that the dependent container passes its Docker health check before permitting other containers to start. This requires that the dependent container has health checks configured. This condition is confirmed only at task startup.</p> </li> </ul>",
      }),
    ]),
  },
  {
    ref: 'ContainerDependency',
    description:
      '<p>The dependencies defined for container startup and shutdown. A container can contain multiple dependencies. When a dependency is defined for container startup, for container shutdown it is reversed.</p> <p>Your Amazon ECS container instances require at least version 1.26.0 of the container agent to use container dependencies. However, we recommend using the latest container agent version. For information about checking your agent version and updating to the latest version, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-update.html">Updating the Amazon ECS Container Agent</a> in the <i>Amazon Elastic Container Service Developer Guide</i>. If you\'re using an Amazon ECS-optimized Linux AMI, your instance needs at least version 1.26.0-1 of the <code>ecs-init</code> package. If your container instances are launched from version <code>20190301</code> or later, then they contain the required versions of the container agent and <code>ecs-init</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html">Amazon ECS-optimized Linux AMI</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <note> <p>For tasks that use the Fargate launch type, the task or service requires the following platforms:</p> <ul> <li> <p>Linux platform version <code>1.3.0</code> or later.</p> </li> <li> <p>Windows platform version <code>1.0.0</code> or later.</p> </li> </ul> </note>',
  },
)

export type ContainerDependency = Static<typeof ContainerDependencySchema>

export const ContainerDependenciesSchema = Type.Array(ContainerDependencySchema, {
  ref: 'ContainerDependencies',
})

export type ContainerDependencies = Static<typeof ContainerDependenciesSchema>

export const HostEntrySchema = Type.Object(
  {
    hostname: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The hostname to use in the <code>/etc/hosts</code> entry.' }),
    ]),
    ipAddress: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The IP address to use in the <code>/etc/hosts</code> entry.' }),
    ]),
  },
  {
    ref: 'HostEntry',
    description:
      'Hostnames and IP address entries that are added to the <code>/etc/hosts</code> file of a container via the <code>extraHosts</code> parameter of its <a>ContainerDefinition</a>. ',
  },
)

export type HostEntry = Static<typeof HostEntrySchema>

export const HostEntryListSchema = Type.Array(HostEntrySchema, { ref: 'HostEntryList' })

export type HostEntryList = Static<typeof HostEntryListSchema>

export const DockerLabelsMapSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'DockerLabelsMap',
})

export type DockerLabelsMap = Static<typeof DockerLabelsMapSchema>

export const UlimitNameSchema = Type.Union(
  [
    Type.Literal('core'),
    Type.Literal('cpu'),
    Type.Literal('data'),
    Type.Literal('fsize'),
    Type.Literal('locks'),
    Type.Literal('memlock'),
    Type.Literal('msgqueue'),
    Type.Literal('nice'),
    Type.Literal('nofile'),
    Type.Literal('nproc'),
    Type.Literal('rss'),
    Type.Literal('rtprio'),
    Type.Literal('rttime'),
    Type.Literal('sigpending'),
    Type.Literal('stack'),
  ],
  { ref: 'UlimitName' },
)

export type UlimitName = Static<typeof UlimitNameSchema>

export const UlimitSchema = Type.Object(
  {
    name: Type.Intersect([
      UlimitNameSchema,
      Type.Any({ description: 'The <code>type</code> of the <code>ulimit</code>.' }),
    ]),
    softLimit: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The soft limit for the <code>ulimit</code> type.' }),
    ]),
    hardLimit: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The hard limit for the <code>ulimit</code> type.' }),
    ]),
  },
  {
    ref: 'Ulimit',
    description:
      '<p>The <code>ulimit</code> settings to pass to the container.</p> <p>Amazon ECS tasks hosted on Fargate use the default resource limit values set by the operating system with the exception of the <code>nofile</code> resource limit parameter which Fargate overrides. The <code>nofile</code> resource limit sets a restriction on the number of open files that a container can use. The default <code>nofile</code> soft limit is <code>1024</code> and the default hard limit is <code>4096</code>.</p> <p>You can specify the <code>ulimit</code> settings for a container in a task definition.</p>',
  },
)

export type Ulimit = Static<typeof UlimitSchema>

export const UlimitListSchema = Type.Array(UlimitSchema, { ref: 'UlimitList' })

export type UlimitList = Static<typeof UlimitListSchema>

export const HealthCheckSchema = Type.Object(
  {
    command: Type.Intersect([
      StringListSchema,
      Type.Any({
        description:
          '<p>A string array representing the command that the container runs to determine if it is healthy. The string array must start with <code>CMD</code> to run the command arguments directly, or <code>CMD-SHELL</code> to run the command with the container\'s default shell. </p> <p> When you use the Amazon Web Services Management Console JSON panel, the Command Line Interface, or the APIs, enclose the list of commands in double quotes and brackets.</p> <p> <code>[ "CMD-SHELL", "curl -f http://localhost/ || exit 1" ]</code> </p> <p>You don\'t include the double quotes and brackets when you use the Amazon Web Services Management Console.</p> <p> <code> CMD-SHELL, curl -f http://localhost/ || exit 1</code> </p> <p>An exit code of 0 indicates success, and non-zero exit code indicates failure. For more information, see <code>HealthCheck</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a>.</p>',
      }),
    ]),
    interval: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            'The time period in seconds between each health check execution. You may specify between 5 and 300 seconds. The default value is 30 seconds.',
        }),
      ]),
    ),
    timeout: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            'The time period in seconds to wait for a health check to succeed before it is considered a failure. You may specify between 2 and 60 seconds. The default value is 5.',
        }),
      ]),
    ),
    retries: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            'The number of times to retry a failed health check before the container is considered unhealthy. You may specify between 1 and 10 retries. The default value is 3.',
        }),
      ]),
    ),
    startPeriod: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            '<p>The optional grace period to provide containers time to bootstrap before failed health checks count towards the maximum number of retries. You can specify between 0 and 300 seconds. By default, the <code>startPeriod</code> is off.</p> <note> <p>If a health check succeeds within the <code>startPeriod</code>, then the container is considered healthy and any subsequent failures count toward the maximum number of retries.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'HealthCheck',
    description:
      '<p>An object representing a container health check. Health check parameters that are specified in a container definition override any Docker health checks that exist in the container image (such as those specified in a parent image or from the image\'s Dockerfile). This configuration maps to the <code>HEALTHCHECK</code> parameter of <a href="https://docs.docker.com/engine/reference/run/">docker run</a>.</p> <note> <p>The Amazon ECS container agent only monitors and reports on the health checks specified in the task definition. Amazon ECS does not monitor Docker health checks that are embedded in a container image and not specified in the container definition. Health check parameters that are specified in a container definition override any Docker health checks that exist in the container image.</p> </note> <p>You can view the health status of both individual containers and a task with the DescribeTasks API operation or when viewing the task details in the console.</p> <p>The health check is designed to make sure that your containers survive agent restarts, upgrades, or temporary unavailability.</p> <p>The following describes the possible <code>healthStatus</code> values for a container:</p> <ul> <li> <p> <code>HEALTHY</code>-The container health check has passed successfully.</p> </li> <li> <p> <code>UNHEALTHY</code>-The container health check has failed.</p> </li> <li> <p> <code>UNKNOWN</code>-The container health check is being evaluated or there\'s no container health check defined.</p> </li> </ul> <p>The following describes the possible <code>healthStatus</code> values for a task. The container health check status of non-essential containers don\'t have an effect on the health status of a task.</p> <ul> <li> <p> <code>HEALTHY</code>-All essential containers within the task have passed their health checks.</p> </li> <li> <p> <code>UNHEALTHY</code>-One or more essential containers have failed their health check.</p> </li> <li> <p> <code>UNKNOWN</code>-The essential containers within the task are still having their health checks evaluated, there are only nonessential containers with health checks defined, or there are no container health checks defined.</p> </li> </ul> <p>If a task is run manually, and not as part of a service, the task will continue its lifecycle regardless of its health status. For tasks that are part of a service, if the task reports as unhealthy then the task will be stopped and the service scheduler will replace it.</p> <p>The following are notes about container health check support:</p> <ul> <li> <p>When the Amazon ECS agent cannot connect to the Amazon ECS service, the service reports the container as <code>UNHEALTHY</code>. </p> </li> <li> <p>The health check statuses are the "last heard from" response from the Amazon ECS agent. There are no assumptions made about the status of the container health checks.</p> </li> <li> <p>Container health checks require version 1.17.0 or greater of the Amazon ECS container agent. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-update.html">Updating the Amazon ECS container agent</a>.</p> </li> <li> <p>Container health checks are supported for Fargate tasks if you\'re using platform version <code>1.1.0</code> or greater. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate platform versions</a>.</p> </li> <li> <p>Container health checks aren\'t supported for tasks that are part of a service that\'s configured to use a Classic Load Balancer.</p> </li> </ul>',
  },
)

export type HealthCheck = Static<typeof HealthCheckSchema>

export const SystemControlSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The namespaced kernel parameter to set a <code>value</code> for.',
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The value for the namespaced kernel parameter that's specified in <code>namespace</code>.",
        }),
      ]),
    ),
  },
  {
    ref: 'SystemControl',
    description:
      '<p>A list of namespaced kernel parameters to set in the container. This parameter maps to <code>Sysctls</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--sysctl</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <p>We don\'t recommend that you specify network-related <code>systemControls</code> parameters for multiple containers in a single task. This task also uses either the <code>awsvpc</code> or <code>host</code> network mode. It does it for the following reasons.</p> <ul> <li> <p>For tasks that use the <code>awsvpc</code> network mode, if you set <code>systemControls</code> for any container, it applies to all containers in the task. If you set different <code>systemControls</code> for multiple containers in a single task, the container that\'s started last determines which <code>systemControls</code> take effect.</p> </li> <li> <p>For tasks that use the <code>host</code> network mode, the <code>systemControls</code> parameter applies to the container instance\'s kernel parameter and that of all containers of any tasks running on that container instance.</p> </li> </ul>',
  },
)

export type SystemControl = Static<typeof SystemControlSchema>

export const SystemControlsSchema = Type.Array(SystemControlSchema, { ref: 'SystemControls' })

export type SystemControls = Static<typeof SystemControlsSchema>

export const ResourceTypeSchema = Type.Union(
  [Type.Literal('GPU'), Type.Literal('InferenceAccelerator')],
  { ref: 'ResourceType' },
)

export type ResourceType = Static<typeof ResourceTypeSchema>

export const ResourceRequirementSchema = Type.Object(
  {
    value: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The value for the specified resource type.</p> <p>If the <code>GPU</code> type is used, the value is the number of physical <code>GPUs</code> the Amazon ECS container agent reserves for the container. The number of GPUs that\'s reserved for all containers in a task can\'t exceed the number of available GPUs on the container instance that the task is launched on.</p> <p>If the <code>InferenceAccelerator</code> type is used, the <code>value</code> matches the <code>deviceName</code> for an <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_InferenceAccelerator.html">InferenceAccelerator</a> specified in a task definition.</p>',
      }),
    ]),
    type: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({
        description:
          'The type of resource to assign to a container. The supported values are <code>GPU</code> or <code>InferenceAccelerator</code>.',
      }),
    ]),
  },
  {
    ref: 'ResourceRequirement',
    description:
      'The type and amount of a resource to assign to a container. The supported resource types are GPUs and Elastic Inference accelerators. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-gpu.html">Working with GPUs on Amazon ECS</a> or <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-inference.html">Working with Amazon Elastic Inference on Amazon ECS</a> in the <i>Amazon Elastic Container Service Developer Guide</i> ',
  },
)

export type ResourceRequirement = Static<typeof ResourceRequirementSchema>

export const ResourceRequirementsSchema = Type.Array(ResourceRequirementSchema, {
  ref: 'ResourceRequirements',
})

export type ResourceRequirements = Static<typeof ResourceRequirementsSchema>

export const FirelensConfigurationTypeSchema = Type.Union(
  [Type.Literal('fluentd'), Type.Literal('fluentbit')],
  { ref: 'FirelensConfigurationType' },
)

export type FirelensConfigurationType = Static<typeof FirelensConfigurationTypeSchema>

export const FirelensConfigurationOptionsMapSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'FirelensConfigurationOptionsMap',
})

export type FirelensConfigurationOptionsMap = Static<typeof FirelensConfigurationOptionsMapSchema>

export const FirelensConfigurationSchema = Type.Object(
  {
    type: Type.Intersect([
      FirelensConfigurationTypeSchema,
      Type.Any({
        description:
          'The log router to use. The valid values are <code>fluentd</code> or <code>fluentbit</code>.',
      }),
    ]),
    options: Type.Optional(
      Type.Intersect([
        FirelensConfigurationOptionsMapSchema,
        Type.Any({
          description:
            '<p>The options to use when configuring the log router. This field is optional and can be used to specify a custom configuration file or to add additional metadata, such as the task, task definition, cluster, and container instance details to the log event. If specified, the syntax to use is <code>"options":{"enable-ecs-log-metadata":"true|false","config-file-type:"s3|file","config-file-value":"arn:aws:s3:::mybucket/fluent.conf|filepath"}</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_firelens.html#firelens-taskdef">Creating a task definition that uses a FireLens configuration</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <note> <p>Tasks hosted on Fargate only support the <code>file</code> configuration file type.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'FirelensConfiguration',
    description:
      'The FireLens configuration for the container. This is used to specify and configure a log router for container logs. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_firelens.html">Custom log routing</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
  },
)

export type FirelensConfiguration = Static<typeof FirelensConfigurationSchema>

export const ContainerDefinitionSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of a container. If you\'re linking multiple containers together in a task definition, the <code>name</code> of one container can be entered in the <code>links</code> of another container to connect the containers. Up to 255 letters (uppercase and lowercase), numbers, underscores, and hyphens are allowed. This parameter maps to <code>name</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--name</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>. ',
        }),
      ]),
    ),
    image: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The image used to start a container. This string is passed directly to the Docker daemon. By default, images in the Docker Hub registry are available. Other repositories are specified with either <code> <i>repository-url</i>/<i>image</i>:<i>tag</i> </code> or <code> <i>repository-url</i>/<i>image</i>@<i>digest</i> </code>. Up to 255 letters (uppercase and lowercase), numbers, hyphens, underscores, colons, periods, forward slashes, and number signs are allowed. This parameter maps to <code>Image</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>IMAGE</code> parameter of <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <ul> <li> <p>When a new task starts, the Amazon ECS container agent pulls the latest version of the specified image and tag for the container to use. However, subsequent updates to a repository image aren\'t propagated to already running tasks.</p> </li> <li> <p>Images in Amazon ECR repositories can be specified by either using the full <code>registry/repository:tag</code> or <code>registry/repository@digest</code>. For example, <code>012345678910.dkr.ecr.&lt;region-name&gt;.amazonaws.com/&lt;repository-name&gt;:latest</code> or <code>012345678910.dkr.ecr.&lt;region-name&gt;.amazonaws.com/&lt;repository-name&gt;@sha256:94afd1f2e64d908bc90dbca0035a5b567EXAMPLE</code>. </p> </li> <li> <p>Images in official repositories on Docker Hub use a single name (for example, <code>ubuntu</code> or <code>mongo</code>).</p> </li> <li> <p>Images in other repositories on Docker Hub are qualified with an organization name (for example, <code>amazon/amazon-ecs-agent</code>).</p> </li> <li> <p>Images in other online repositories are qualified further by a domain name (for example, <code>quay.io/assemblyline/ubuntu</code>).</p> </li> </ul>',
        }),
      ]),
    ),
    repositoryCredentials: Type.Optional(
      Type.Intersect([
        RepositoryCredentialsSchema,
        Type.Any({ description: 'The private repository authentication credentials to use.' }),
      ]),
    ),
    cpu: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The number of <code>cpu</code> units reserved for the container. This parameter maps to <code>CpuShares</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--cpu-shares</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <p>This field is optional for tasks using the Fargate launch type, and the only requirement is that the total amount of CPU reserved for all containers within a task be lower than the task-level <code>cpu</code> value.</p> <note> <p>You can determine the number of CPU units that are available per EC2 instance type by multiplying the vCPUs listed for that instance type on the <a href="http://aws.amazon.com/ec2/instance-types/">Amazon EC2 Instances</a> detail page by 1,024.</p> </note> <p>Linux containers share unallocated CPU units with other containers on the container instance with the same ratio as their allocated amount. For example, if you run a single-container task on a single-core instance type with 512 CPU units specified for that container, and that\'s the only task running on the container instance, that container could use the full 1,024 CPU unit share at any given time. However, if you launched another copy of the same task on that container instance, each task is guaranteed a minimum of 512 CPU units when needed. Moreover, each container could float to higher CPU usage if the other container was not using it. If both tasks were 100% active all of the time, they would be limited to 512 CPU units.</p> <p>On Linux container instances, the Docker daemon on the container instance uses the CPU value to calculate the relative CPU share ratios for running containers. For more information, see <a href="https://docs.docker.com/engine/reference/run/#cpu-share-constraint">CPU share constraint</a> in the Docker documentation. The minimum valid CPU share value that the Linux kernel allows is 2. However, the CPU parameter isn\'t required, and you can use CPU values below 2 in your container definitions. For CPU values below 2 (including null), the behavior varies based on your Amazon ECS container agent version:</p> <ul> <li> <p> <b>Agent versions less than or equal to 1.1.0:</b> Null and zero CPU values are passed to Docker as 0, which Docker then converts to 1,024 CPU shares. CPU values of 1 are passed to Docker as 1, which the Linux kernel converts to two CPU shares.</p> </li> <li> <p> <b>Agent versions greater than or equal to 1.2.0:</b> Null, zero, and CPU values of 1 are passed to Docker as 2.</p> </li> </ul> <p>On Windows container instances, the CPU limit is enforced as an absolute limit, or a quota. Windows containers only have access to the specified amount of CPU that\'s described in the task definition. A null or zero CPU value is passed to Docker as <code>0</code>, which Windows interprets as 1% of one CPU.</p>',
        }),
      ]),
    ),
    memory: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            '<p>The amount (in MiB) of memory to present to the container. If your container attempts to exceed the memory specified here, the container is killed. The total amount of memory reserved for all containers within a task must be lower than the task <code>memory</code> value, if one is specified. This parameter maps to <code>Memory</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--memory</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <p>If using the Fargate launch type, this parameter is optional.</p> <p>If using the EC2 launch type, you must specify either a task-level memory value or a container-level memory value. If you specify both a container-level <code>memory</code> and <code>memoryReservation</code> value, <code>memory</code> must be greater than <code>memoryReservation</code>. If you specify <code>memoryReservation</code>, then that value is subtracted from the available memory resources for the container instance where the container is placed. Otherwise, the value of <code>memory</code> is used.</p> <p>The Docker 20.10.0 or later daemon reserves a minimum of 6 MiB of memory for a container. So, don\'t specify less than 6 MiB of memory for your containers. </p> <p>The Docker 19.03.13-ce or earlier daemon reserves a minimum of 4 MiB of memory for a container. So, don\'t specify less than 4 MiB of memory for your containers.</p>',
        }),
      ]),
    ),
    memoryReservation: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            '<p>The soft limit (in MiB) of memory to reserve for the container. When system memory is under heavy contention, Docker attempts to keep the container memory to this soft limit. However, your container can consume more memory when it needs to, up to either the hard limit specified with the <code>memory</code> parameter (if applicable), or all of the available memory on the container instance, whichever comes first. This parameter maps to <code>MemoryReservation</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--memory-reservation</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <p>If a task-level memory value is not specified, you must specify a non-zero integer for one or both of <code>memory</code> or <code>memoryReservation</code> in a container definition. If you specify both, <code>memory</code> must be greater than <code>memoryReservation</code>. If you specify <code>memoryReservation</code>, then that value is subtracted from the available memory resources for the container instance where the container is placed. Otherwise, the value of <code>memory</code> is used.</p> <p>For example, if your container normally uses 128 MiB of memory, but occasionally bursts to 256 MiB of memory for short periods of time, you can set a <code>memoryReservation</code> of 128 MiB, and a <code>memory</code> hard limit of 300 MiB. This configuration would allow the container to only reserve 128 MiB of memory from the remaining resources on the container instance, but also allow the container to consume more memory resources when needed.</p> <p>The Docker 20.10.0 or later daemon reserves a minimum of 6 MiB of memory for a container. So, don\'t specify less than 6 MiB of memory for your containers. </p> <p>The Docker 19.03.13-ce or earlier daemon reserves a minimum of 4 MiB of memory for a container. So, don\'t specify less than 4 MiB of memory for your containers.</p>',
        }),
      ]),
    ),
    links: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>The <code>links</code> parameter allows containers to communicate with each other without the need for port mappings. This parameter is only supported if the network mode of a task definition is <code>bridge</code>. The <code>name:internalName</code> construct is analogous to <code>name:alias</code> in Docker links. Up to 255 letters (uppercase and lowercase), numbers, underscores, and hyphens are allowed. For more information about linking Docker containers, go to <a href="https://docs.docker.com/network/links/">Legacy container links</a> in the Docker documentation. This parameter maps to <code>Links</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--link</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>This parameter is not supported for Windows containers.</p> </note> <important> <p>Containers that are collocated on a single container instance may be able to communicate with each other without requiring links or host port mappings. Network isolation is achieved on the container instance using security groups and VPC settings.</p> </important>',
        }),
      ]),
    ),
    portMappings: Type.Optional(
      Type.Intersect([
        PortMappingListSchema,
        Type.Any({
          description:
            '<p>The list of port mappings for the container. Port mappings allow containers to access ports on the host container instance to send or receive traffic.</p> <p>For task definitions that use the <code>awsvpc</code> network mode, only specify the <code>containerPort</code>. The <code>hostPort</code> can be left blank or it must be the same value as the <code>containerPort</code>.</p> <p>Port mappings on Windows use the <code>NetNAT</code> gateway address rather than <code>localhost</code>. There\'s no loopback for port mappings on Windows, so you can\'t access a container\'s mapped port from the host itself. </p> <p>This parameter maps to <code>PortBindings</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--publish</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>. If the network mode of a task definition is set to <code>none</code>, then you can\'t specify port mappings. If the network mode of a task definition is set to <code>host</code>, then host ports must either be undefined or they must match the container port in the port mapping.</p> <note> <p>After a task reaches the <code>RUNNING</code> status, manual and automatic host and container port assignments are visible in the <b>Network Bindings</b> section of a container description for a selected task in the Amazon ECS console. The assignments are also visible in the <code>networkBindings</code> section <a>DescribeTasks</a> responses.</p> </note>',
        }),
      ]),
    ),
    essential: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            '<p>If the <code>essential</code> parameter of a container is marked as <code>true</code>, and that container fails or stops for any reason, all other containers that are part of the task are stopped. If the <code>essential</code> parameter of a container is marked as <code>false</code>, its failure doesn\'t affect the rest of the containers in a task. If this parameter is omitted, a container is assumed to be essential.</p> <p>All tasks must have at least one essential container. If you have an application that\'s composed of multiple containers, group containers that are used for a common purpose into components, and separate the different components into multiple task definitions. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/application_architecture.html">Application Architecture</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
        }),
      ]),
    ),
    entryPoint: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<important> <p>Early versions of the Amazon ECS container agent don\'t properly handle <code>entryPoint</code> parameters. If you have problems using <code>entryPoint</code>, update your container agent or enter your commands and arguments as <code>command</code> array items instead.</p> </important> <p>The entry point that\'s passed to the container. This parameter maps to <code>Entrypoint</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--entrypoint</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>. For more information, see <a href="https://docs.docker.com/engine/reference/builder/#entrypoint">https://docs.docker.com/engine/reference/builder/#entrypoint</a>.</p>',
        }),
      ]),
    ),
    command: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'The command that\'s passed to the container. This parameter maps to <code>Cmd</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>COMMAND</code> parameter to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>. For more information, see <a href="https://docs.docker.com/engine/reference/builder/#cmd">https://docs.docker.com/engine/reference/builder/#cmd</a>. If there are multiple arguments, each argument is a separated string in the array.',
        }),
      ]),
    ),
    environment: Type.Optional(
      Type.Intersect([
        EnvironmentVariablesSchema,
        Type.Any({
          description:
            '<p>The environment variables to pass to a container. This parameter maps to <code>Env</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--env</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <important> <p>We don\'t recommend that you use plaintext environment variables for sensitive information, such as credential data.</p> </important>',
        }),
      ]),
    ),
    environmentFiles: Type.Optional(
      Type.Intersect([
        EnvironmentFilesSchema,
        Type.Any({
          description:
            '<p>A list of files containing the environment variables to pass to a container. This parameter maps to the <code>--env-file</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <p>You can specify up to ten environment files. The file must have a <code>.env</code> file extension. Each line in an environment file contains an environment variable in <code>VARIABLE=VALUE</code> format. Lines beginning with <code>#</code> are treated as comments and are ignored. For more information about the environment variable file syntax, see <a href="https://docs.docker.com/compose/env-file/">Declare default environment variables in file</a>.</p> <p>If there are environment variables specified using the <code>environment</code> parameter in a container definition, they take precedence over the variables contained within an environment file. If multiple environment files are specified that contain the same variable, they\'re processed from the top down. We recommend that you use unique variable names. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/taskdef-envfiles.html">Specifying Environment Variables</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
        }),
      ]),
    ),
    mountPoints: Type.Optional(
      Type.Intersect([
        MountPointListSchema,
        Type.Any({
          description:
            '<p>The mount points for data volumes in your container.</p> <p>This parameter maps to <code>Volumes</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--volume</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <p>Windows containers can mount whole directories on the same drive as <code>$env:ProgramData</code>. Windows containers can\'t mount directories on a different drive, and mount point can\'t be across drives.</p>',
        }),
      ]),
    ),
    volumesFrom: Type.Optional(
      Type.Intersect([
        VolumeFromListSchema,
        Type.Any({
          description:
            'Data volumes to mount from another container. This parameter maps to <code>VolumesFrom</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--volumes-from</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.',
        }),
      ]),
    ),
    linuxParameters: Type.Optional(
      Type.Intersect([
        LinuxParametersSchema,
        Type.Any({
          description:
            '<p>Linux-specific modifications that are applied to the container, such as Linux kernel capabilities. For more information see <a>KernelCapabilities</a>.</p> <note> <p>This parameter is not supported for Windows containers.</p> </note>',
        }),
      ]),
    ),
    secrets: Type.Optional(
      Type.Intersect([
        SecretListSchema,
        Type.Any({
          description:
            'The secrets to pass to the container. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/specifying-sensitive-data.html">Specifying Sensitive Data</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    dependsOn: Type.Optional(
      Type.Intersect([
        ContainerDependenciesSchema,
        Type.Any({
          description:
            '<p>The dependencies defined for container startup and shutdown. A container can contain multiple dependencies on other containers in a task definition. When a dependency is defined for container startup, for container shutdown it is reversed.</p> <p>For tasks using the EC2 launch type, the container instances require at least version 1.26.0 of the container agent to turn on container dependencies. However, we recommend using the latest container agent version. For information about checking your agent version and updating to the latest version, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-update.html">Updating the Amazon ECS Container Agent</a> in the <i>Amazon Elastic Container Service Developer Guide</i>. If you\'re using an Amazon ECS-optimized Linux AMI, your instance needs at least version 1.26.0-1 of the <code>ecs-init</code> package. If your container instances are launched from version <code>20190301</code> or later, then they contain the required versions of the container agent and <code>ecs-init</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html">Amazon ECS-optimized Linux AMI</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>For tasks using the Fargate launch type, the task or service requires the following platforms:</p> <ul> <li> <p>Linux platform version <code>1.3.0</code> or later.</p> </li> <li> <p>Windows platform version <code>1.0.0</code> or later.</p> </li> </ul>',
        }),
      ]),
    ),
    startTimeout: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            '<p>Time duration (in seconds) to wait before giving up on resolving dependencies for a container. For example, you specify two containers in a task definition with containerA having a dependency on containerB reaching a <code>COMPLETE</code>, <code>SUCCESS</code>, or <code>HEALTHY</code> status. If a <code>startTimeout</code> value is specified for containerB and it doesn\'t reach the desired status within that time then containerA gives up and not start. This results in the task transitioning to a <code>STOPPED</code> state.</p> <note> <p>When the <code>ECS_CONTAINER_START_TIMEOUT</code> container agent configuration variable is used, it\'s enforced independently from this start timeout value.</p> </note> <p>For tasks using the Fargate launch type, the task or service requires the following platforms:</p> <ul> <li> <p>Linux platform version <code>1.3.0</code> or later.</p> </li> <li> <p>Windows platform version <code>1.0.0</code> or later.</p> </li> </ul> <p>For tasks using the EC2 launch type, your container instances require at least version <code>1.26.0</code> of the container agent to use a container start timeout value. However, we recommend using the latest container agent version. For information about checking your agent version and updating to the latest version, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-update.html">Updating the Amazon ECS Container Agent</a> in the <i>Amazon Elastic Container Service Developer Guide</i>. If you\'re using an Amazon ECS-optimized Linux AMI, your instance needs at least version <code>1.26.0-1</code> of the <code>ecs-init</code> package. If your container instances are launched from version <code>20190301</code> or later, then they contain the required versions of the container agent and <code>ecs-init</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html">Amazon ECS-optimized Linux AMI</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>The valid values are 2-120 seconds.</p>',
        }),
      ]),
    ),
    stopTimeout: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            '<p>Time duration (in seconds) to wait before the container is forcefully killed if it doesn\'t exit normally on its own.</p> <p>For tasks using the Fargate launch type, the task or service requires the following platforms:</p> <ul> <li> <p>Linux platform version <code>1.3.0</code> or later.</p> </li> <li> <p>Windows platform version <code>1.0.0</code> or later.</p> </li> </ul> <p>The max stop timeout value is 120 seconds and if the parameter is not specified, the default value of 30 seconds is used.</p> <p>For tasks that use the EC2 launch type, if the <code>stopTimeout</code> parameter isn\'t specified, the value set for the Amazon ECS container agent configuration variable <code>ECS_CONTAINER_STOP_TIMEOUT</code> is used. If neither the <code>stopTimeout</code> parameter or the <code>ECS_CONTAINER_STOP_TIMEOUT</code> agent configuration variable are set, then the default values of 30 seconds for Linux containers and 30 seconds on Windows containers are used. Your container instances require at least version 1.26.0 of the container agent to use a container stop timeout value. However, we recommend using the latest container agent version. For information about checking your agent version and updating to the latest version, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-update.html">Updating the Amazon ECS Container Agent</a> in the <i>Amazon Elastic Container Service Developer Guide</i>. If you\'re using an Amazon ECS-optimized Linux AMI, your instance needs at least version 1.26.0-1 of the <code>ecs-init</code> package. If your container instances are launched from version <code>20190301</code> or later, then they contain the required versions of the container agent and <code>ecs-init</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html">Amazon ECS-optimized Linux AMI</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>The valid values are 2-120 seconds.</p>',
        }),
      ]),
    ),
    hostname: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The hostname to use for your container. This parameter maps to <code>Hostname</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--hostname</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>The <code>hostname</code> parameter is not supported if you\'re using the <code>awsvpc</code> network mode.</p> </note>',
        }),
      ]),
    ),
    user: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The user to use inside the container. This parameter maps to <code>User</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--user</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <important> <p>When running tasks using the <code>host</code> network mode, don\'t run containers using the root user (UID 0). We recommend using a non-root user for better security.</p> </important> <p>You can specify the <code>user</code> using the following formats. If specifying a UID or GID, you must specify it as a positive integer.</p> <ul> <li> <p> <code>user</code> </p> </li> <li> <p> <code>user:group</code> </p> </li> <li> <p> <code>uid</code> </p> </li> <li> <p> <code>uid:gid</code> </p> </li> <li> <p> <code>user:gid</code> </p> </li> <li> <p> <code>uid:group</code> </p> </li> </ul> <note> <p>This parameter is not supported for Windows containers.</p> </note>',
        }),
      ]),
    ),
    workingDirectory: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The working directory to run commands inside the container in. This parameter maps to <code>WorkingDir</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--workdir</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.',
        }),
      ]),
    ),
    disableNetworking: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            '<p>When this parameter is true, networking is off within the container. This parameter maps to <code>NetworkDisabled</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a>.</p> <note> <p>This parameter is not supported for Windows containers.</p> </note>',
        }),
      ]),
    ),
    privileged: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            '<p>When this parameter is true, the container is given elevated privileges on the host container instance (similar to the <code>root</code> user). This parameter maps to <code>Privileged</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--privileged</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>This parameter is not supported for Windows containers or tasks run on Fargate.</p> </note>',
        }),
      ]),
    ),
    readonlyRootFilesystem: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            '<p>When this parameter is true, the container is given read-only access to its root file system. This parameter maps to <code>ReadonlyRootfs</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--read-only</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>This parameter is not supported for Windows containers.</p> </note>',
        }),
      ]),
    ),
    dnsServers: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>A list of DNS servers that are presented to the container. This parameter maps to <code>Dns</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--dns</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>This parameter is not supported for Windows containers.</p> </note>',
        }),
      ]),
    ),
    dnsSearchDomains: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>A list of DNS search domains that are presented to the container. This parameter maps to <code>DnsSearch</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--dns-search</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>This parameter is not supported for Windows containers.</p> </note>',
        }),
      ]),
    ),
    extraHosts: Type.Optional(
      Type.Intersect([
        HostEntryListSchema,
        Type.Any({
          description:
            '<p>A list of hostnames and IP address mappings to append to the <code>/etc/hosts</code> file on the container. This parameter maps to <code>ExtraHosts</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--add-host</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>This parameter isn\'t supported for Windows containers or tasks that use the <code>awsvpc</code> network mode.</p> </note>',
        }),
      ]),
    ),
    dockerSecurityOptions: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>A list of strings to provide custom configuration for multiple security systems. For more information about valid values, see <a href="https://docs.docker.com/engine/reference/run/#security-configuration">Docker Run Security Configuration</a>. This field isn\'t valid for containers in tasks using the Fargate launch type.</p> <p>For Linux tasks on EC2, this parameter can be used to reference custom labels for SELinux and AppArmor multi-level security systems.</p> <p>For any tasks on EC2, this parameter can be used to reference a credential spec file that configures a container for Active Directory authentication. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/windows-gmsa.html">Using gMSAs for Windows Containers</a> and <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/linux-gmsa.html">Using gMSAs for Linux Containers</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>This parameter maps to <code>SecurityOpt</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--security-opt</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>The Amazon ECS container agent running on a container instance must register with the <code>ECS_SELINUX_CAPABLE=true</code> or <code>ECS_APPARMOR_CAPABLE=true</code> environment variables before containers placed on that instance can use these security options. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-config.html">Amazon ECS Container Agent Configuration</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> </note> <p>For more information about valid values, see <a href="https://docs.docker.com/engine/reference/run/#security-configuration">Docker Run Security Configuration</a>. </p> <p>Valid values: "no-new-privileges" | "apparmor:PROFILE" | "label:value" | "credentialspec:CredentialSpecFilePath"</p>',
        }),
      ]),
    ),
    interactive: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'When this parameter is <code>true</code>, you can deploy containerized applications that require <code>stdin</code> or a <code>tty</code> to be allocated. This parameter maps to <code>OpenStdin</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--interactive</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.',
        }),
      ]),
    ),
    pseudoTerminal: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'When this parameter is <code>true</code>, a TTY is allocated. This parameter maps to <code>Tty</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--tty</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.',
        }),
      ]),
    ),
    dockerLabels: Type.Optional(
      Type.Intersect([
        DockerLabelsMapSchema,
        Type.Any({
          description:
            'A key/value map of labels to add to the container. This parameter maps to <code>Labels</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--label</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>. This parameter requires version 1.18 of the Docker Remote API or greater on your container instance. To check the Docker Remote API version on your container instance, log in to your container instance and run the following command: <code>sudo docker version --format \'{{.Server.APIVersion}}\'</code> ',
        }),
      ]),
    ),
    ulimits: Type.Optional(
      Type.Intersect([
        UlimitListSchema,
        Type.Any({
          description:
            '<p>A list of <code>ulimits</code> to set in the container. If a <code>ulimit</code> value is specified in a task definition, it overrides the default values set by Docker. This parameter maps to <code>Ulimits</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--ulimit</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>. Valid naming values are displayed in the <a>Ulimit</a> data type.</p> <p>Amazon ECS tasks hosted on Fargate use the default resource limit values set by the operating system with the exception of the <code>nofile</code> resource limit parameter which Fargate overrides. The <code>nofile</code> resource limit sets a restriction on the number of open files that a container can use. The default <code>nofile</code> soft limit is <code>1024</code> and the default hard limit is <code>4096</code>.</p> <p>This parameter requires version 1.18 of the Docker Remote API or greater on your container instance. To check the Docker Remote API version on your container instance, log in to your container instance and run the following command: <code>sudo docker version --format \'{{.Server.APIVersion}}\'</code> </p> <note> <p>This parameter is not supported for Windows containers.</p> </note>',
        }),
      ]),
    ),
    logConfiguration: Type.Optional(
      Type.Intersect([
        LogConfigurationSchema,
        Type.Any({
          description:
            '<p>The log configuration specification for the container.</p> <p>This parameter maps to <code>LogConfig</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--log-driver</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>. By default, containers use the same logging driver that the Docker daemon uses. However the container can use a different logging driver than the Docker daemon by specifying a log driver with this parameter in the container definition. To use a different logging driver for a container, the log system must be configured properly on the container instance (or on a different log server for remote logging options). For more information about the options for different supported log drivers, see <a href="https://docs.docker.com/engine/admin/logging/overview/">Configure logging drivers</a> in the Docker documentation.</p> <note> <p>Amazon ECS currently supports a subset of the logging drivers available to the Docker daemon (shown in the <a>LogConfiguration</a> data type). Additional log drivers may be available in future releases of the Amazon ECS container agent.</p> </note> <p>This parameter requires version 1.18 of the Docker Remote API or greater on your container instance. To check the Docker Remote API version on your container instance, log in to your container instance and run the following command: <code>sudo docker version --format \'{{.Server.APIVersion}}\'</code> </p> <note> <p>The Amazon ECS container agent running on a container instance must register the logging drivers available on that instance with the <code>ECS_AVAILABLE_LOGGING_DRIVERS</code> environment variable before containers placed on that instance can use these log configuration options. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-config.html">Amazon ECS Container Agent Configuration</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> </note>',
        }),
      ]),
    ),
    healthCheck: Type.Optional(
      Type.Intersect([
        HealthCheckSchema,
        Type.Any({
          description:
            'The container health check command and associated configuration parameters for the container. This parameter maps to <code>HealthCheck</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>HEALTHCHECK</code> parameter of <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.',
        }),
      ]),
    ),
    systemControls: Type.Optional(
      Type.Intersect([
        SystemControlsSchema,
        Type.Any({
          description:
            '<p>A list of namespaced kernel parameters to set in the container. This parameter maps to <code>Sysctls</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--sysctl</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>We don\'t recommended that you specify network-related <code>systemControls</code> parameters for multiple containers in a single task that also uses either the <code>awsvpc</code> or <code>host</code> network modes. For tasks that use the <code>awsvpc</code> network mode, the container that\'s started last determines which <code>systemControls</code> parameters take effect. For tasks that use the <code>host</code> network mode, it changes the container instance\'s namespaced kernel parameters as well as the containers.</p> </note>',
        }),
      ]),
    ),
    resourceRequirements: Type.Optional(
      Type.Intersect([
        ResourceRequirementsSchema,
        Type.Any({
          description:
            'The type and amount of a resource to assign to a container. The only supported resource is a GPU.',
        }),
      ]),
    ),
    firelensConfiguration: Type.Optional(
      Type.Intersect([
        FirelensConfigurationSchema,
        Type.Any({
          description:
            'The FireLens configuration for the container. This is used to specify and configure a log router for container logs. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_firelens.html">Custom Log Routing</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    credentialSpecs: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>A list of ARNs in SSM or Amazon S3 to a credential spec (<code>CredSpec</code>) file that configures the container for Active Directory authentication. We recommend that you use this parameter instead of the <code>dockerSecurityOptions</code>. The maximum number of ARNs is 1.</p> <p>There are two formats for each ARN.</p> <dl> <dt>credentialspecdomainless:MyARN</dt> <dd> <p>You use <code>credentialspecdomainless:MyARN</code> to provide a <code>CredSpec</code> with an additional section for a secret in Secrets Manager. You provide the login credentials to the domain in the secret.</p> <p>Each task that runs on any container instance can join different domains.</p> <p>You can use this format without joining the container instance to a domain.</p> </dd> <dt>credentialspec:MyARN</dt> <dd> <p>You use <code>credentialspec:MyARN</code> to provide a <code>CredSpec</code> for a single domain.</p> <p>You must join the container instance to the domain before you start any tasks that use this task definition.</p> </dd> </dl> <p>In both formats, replace <code>MyARN</code> with the ARN in SSM or Amazon S3.</p> <p>If you provide a <code>credentialspecdomainless:MyARN</code>, the <code>credspec</code> must provide a ARN in Secrets Manager for a secret containing the username, password, and the domain to connect to. For better security, the instance isn\'t joined to the domain for domainless authentication. Other applications on the instance can\'t use the domainless credentials. You can use this parameter to run tasks on the same instance, even it the tasks need to join different domains. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/windows-gmsa.html">Using gMSAs for Windows Containers</a> and <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/linux-gmsa.html">Using gMSAs for Linux Containers</a>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ContainerDefinition',
    description:
      'Container definitions are used in task definitions to describe the different containers that are launched as part of a task.',
  },
)

export type ContainerDefinition = Static<typeof ContainerDefinitionSchema>

export const ContainerDefinitionsSchema = Type.Array(ContainerDefinitionSchema, {
  ref: 'ContainerDefinitions',
})

export type ContainerDefinitions = Static<typeof ContainerDefinitionsSchema>

export const NetworkModeSchema = Type.Union(
  [Type.Literal('bridge'), Type.Literal('host'), Type.Literal('awsvpc'), Type.Literal('none')],
  { ref: 'NetworkMode' },
)

export type NetworkMode = Static<typeof NetworkModeSchema>

export const HostVolumePropertiesSchema = Type.Object(
  {
    sourcePath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>When the <code>host</code> parameter is used, specify a <code>sourcePath</code> to declare the path on the host container instance that's presented to the container. If this parameter is empty, then the Docker daemon has assigned a host path for you. If the <code>host</code> parameter contains a <code>sourcePath</code> file location, then the data volume persists at the specified location on the host container instance until you delete it manually. If the <code>sourcePath</code> value doesn't exist on the host container instance, the Docker daemon creates it. If the location does exist, the contents of the source path folder are exported.</p> <p>If you're using the Fargate launch type, the <code>sourcePath</code> parameter is not supported.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'HostVolumeProperties',
    description: 'Details on a container instance bind mount host volume.',
  },
)

export type HostVolumeProperties = Static<typeof HostVolumePropertiesSchema>

export const ScopeSchema = Type.Union([Type.Literal('task'), Type.Literal('shared')], {
  ref: 'Scope',
})

export type Scope = Static<typeof ScopeSchema>

export const StringMapSchema = Type.Record(Type.String(), StringSchema, { ref: 'StringMap' })

export type StringMap = Static<typeof StringMapSchema>

export const DockerVolumeConfigurationSchema = Type.Object(
  {
    scope: Type.Optional(
      Type.Intersect([
        ScopeSchema,
        Type.Any({
          description:
            'The scope for the Docker volume that determines its lifecycle. Docker volumes that are scoped to a <code>task</code> are automatically provisioned when the task starts and destroyed when the task stops. Docker volumes that are scoped as <code>shared</code> persist after the task stops.',
        }),
      ]),
    ),
    autoprovision: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            "<p>If this value is <code>true</code>, the Docker volume is created if it doesn't already exist.</p> <note> <p>This field is only used if the <code>scope</code> is <code>shared</code>.</p> </note>",
        }),
      ]),
    ),
    driver: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Docker volume driver to use. The driver value must match the driver name provided by Docker because it is used for task placement. If the driver was installed using the Docker plugin CLI, use <code>docker plugin ls</code> to retrieve the driver name from your container instance. If the driver was installed using another method, use Docker plugin discovery to retrieve the driver name. For more information, see <a href="https://docs.docker.com/engine/extend/plugin_api/#plugin-discovery">Docker plugin discovery</a>. This parameter maps to <code>Driver</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/VolumeCreate">Create a volume</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>xxdriver</code> option to <a href="https://docs.docker.com/engine/reference/commandline/volume_create/">docker volume create</a>.',
        }),
      ]),
    ),
    driverOpts: Type.Optional(
      Type.Intersect([
        StringMapSchema,
        Type.Any({
          description:
            'A map of Docker driver-specific options passed through. This parameter maps to <code>DriverOpts</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/VolumeCreate">Create a volume</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>xxopt</code> option to <a href="https://docs.docker.com/engine/reference/commandline/volume_create/">docker volume create</a>.',
        }),
      ]),
    ),
    labels: Type.Optional(
      Type.Intersect([
        StringMapSchema,
        Type.Any({
          description:
            'Custom metadata to add to your Docker volume. This parameter maps to <code>Labels</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/VolumeCreate">Create a volume</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>xxlabel</code> option to <a href="https://docs.docker.com/engine/reference/commandline/volume_create/">docker volume create</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DockerVolumeConfiguration',
    description:
      "This parameter is specified when you're using Docker volumes. Docker volumes are only supported when you're using the EC2 launch type. Windows containers only support the use of the <code>local</code> driver. To use bind mounts, specify a <code>host</code> instead.",
  },
)

export type DockerVolumeConfiguration = Static<typeof DockerVolumeConfigurationSchema>

export const EFSTransitEncryptionSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'EFSTransitEncryption' },
)

export type EFSTransitEncryption = Static<typeof EFSTransitEncryptionSchema>

export const EFSAuthorizationConfigIAMSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'EFSAuthorizationConfigIAM' },
)

export type EFSAuthorizationConfigIAM = Static<typeof EFSAuthorizationConfigIAMSchema>

export const EFSAuthorizationConfigSchema = Type.Object(
  {
    accessPointId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon EFS access point ID to use. If an access point is specified, the root directory value specified in the <code>EFSVolumeConfiguration</code> must either be omitted or set to <code>/</code> which will enforce the path set on the EFS access point. If an access point is used, transit encryption must be on in the <code>EFSVolumeConfiguration</code>. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/efs-access-points.html">Working with Amazon EFS access points</a> in the <i>Amazon Elastic File System User Guide</i>.',
        }),
      ]),
    ),
    iam: Type.Optional(
      Type.Intersect([
        EFSAuthorizationConfigIAMSchema,
        Type.Any({
          description:
            'Determines whether to use the Amazon ECS task role defined in a task definition when mounting the Amazon EFS file system. If it is turned on, transit encryption must be turned on in the <code>EFSVolumeConfiguration</code>. If this parameter is omitted, the default value of <code>DISABLED</code> is used. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/efs-volumes.html#efs-volume-accesspoints">Using Amazon EFS access points</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'EFSAuthorizationConfig',
    description: 'The authorization configuration details for the Amazon EFS file system.',
  },
)

export type EFSAuthorizationConfig = Static<typeof EFSAuthorizationConfigSchema>

export const EFSVolumeConfigurationSchema = Type.Object(
  {
    fileSystemId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon EFS file system ID to use.' }),
    ]),
    rootDirectory: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The directory within the Amazon EFS file system to mount as the root directory inside the host. If this parameter is omitted, the root of the Amazon EFS volume will be used. Specifying <code>/</code> will have the same effect as omitting this parameter.</p> <important> <p>If an EFS access point is specified in the <code>authorizationConfig</code>, the root directory parameter must either be omitted or set to <code>/</code> which will enforce the path set on the EFS access point.</p> </important>',
        }),
      ]),
    ),
    transitEncryption: Type.Optional(
      Type.Intersect([
        EFSTransitEncryptionSchema,
        Type.Any({
          description:
            'Determines whether to use encryption for Amazon EFS data in transit between the Amazon ECS host and the Amazon EFS server. Transit encryption must be turned on if Amazon EFS IAM authorization is used. If this parameter is omitted, the default value of <code>DISABLED</code> is used. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/encryption-in-transit.html">Encrypting data in transit</a> in the <i>Amazon Elastic File System User Guide</i>.',
        }),
      ]),
    ),
    transitEncryptionPort: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            'The port to use when sending encrypted data between the Amazon ECS host and the Amazon EFS server. If you do not specify a transit encryption port, it will use the port selection strategy that the Amazon EFS mount helper uses. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/efs-mount-helper.html">EFS mount helper</a> in the <i>Amazon Elastic File System User Guide</i>.',
        }),
      ]),
    ),
    authorizationConfig: Type.Optional(
      Type.Intersect([
        EFSAuthorizationConfigSchema,
        Type.Any({
          description: 'The authorization configuration details for the Amazon EFS file system.',
        }),
      ]),
    ),
  },
  {
    ref: 'EFSVolumeConfiguration',
    description:
      'This parameter is specified when you\'re using an Amazon Elastic File System file system for task storage. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/efs-volumes.html">Amazon EFS volumes</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
  },
)

export type EFSVolumeConfiguration = Static<typeof EFSVolumeConfigurationSchema>

export const FSxWindowsFileServerAuthorizationConfigSchema = Type.Object(
  {
    credentialsParameter: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The authorization credential option to use. The authorization credential options can be provided using either the Amazon Resource Name (ARN) of an Secrets Manager secret or SSM Parameter Store parameter. The ARN refers to the stored credentials.',
      }),
    ]),
    domain: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A fully qualified domain name hosted by an <a href="https://docs.aws.amazon.com/directoryservice/latest/admin-guide/directory_microsoft_ad.html">Directory Service</a> Managed Microsoft AD (Active Directory) or self-hosted AD on Amazon EC2.',
      }),
    ]),
  },
  {
    ref: 'FSxWindowsFileServerAuthorizationConfig',
    description:
      '<p>The authorization configuration details for Amazon FSx for Windows File Server file system. See <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_FSxWindowsFileServerVolumeConfiguration.html">FSxWindowsFileServerVolumeConfiguration</a> in the <i>Amazon ECS API Reference</i>.</p> <p>For more information and the input format, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/wfsx-volumes.html">Amazon FSx for Windows File Server Volumes</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
  },
)

export type FSxWindowsFileServerAuthorizationConfig = Static<
  typeof FSxWindowsFileServerAuthorizationConfigSchema
>

export const FSxWindowsFileServerVolumeConfigurationSchema = Type.Object(
  {
    fileSystemId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon FSx for Windows File Server file system ID to use.' }),
    ]),
    rootDirectory: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The directory within the Amazon FSx for Windows File Server file system to mount as the root directory inside the host.',
      }),
    ]),
    authorizationConfig: Type.Intersect([
      FSxWindowsFileServerAuthorizationConfigSchema,
      Type.Any({
        description:
          'The authorization configuration details for the Amazon FSx for Windows File Server file system.',
      }),
    ]),
  },
  {
    ref: 'FSxWindowsFileServerVolumeConfiguration',
    description:
      '<p>This parameter is specified when you\'re using <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/what-is.html">Amazon FSx for Windows File Server</a> file system for task storage.</p> <p>For more information and the input format, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/wfsx-volumes.html">Amazon FSx for Windows File Server volumes</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
  },
)

export type FSxWindowsFileServerVolumeConfiguration = Static<
  typeof FSxWindowsFileServerVolumeConfigurationSchema
>

export const VolumeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the volume. Up to 255 letters (uppercase and lowercase), numbers, underscores, and hyphens are allowed. This name is referenced in the <code>sourceVolume</code> parameter of container definition <code>mountPoints</code>.</p> <p>This is required wwhen you use an Amazon EFS volume.</p>',
        }),
      ]),
    ),
    host: Type.Optional(
      Type.Intersect([
        HostVolumePropertiesSchema,
        Type.Any({
          description:
            "<p>This parameter is specified when you use bind mount host volumes. The contents of the <code>host</code> parameter determine whether your bind mount host volume persists on the host container instance and where it's stored. If the <code>host</code> parameter is empty, then the Docker daemon assigns a host path for your data volume. However, the data isn't guaranteed to persist after the containers that are associated with it stop running.</p> <p>Windows containers can mount whole directories on the same drive as <code>$env:ProgramData</code>. Windows containers can't mount directories on a different drive, and mount point can't be across drives. For example, you can mount <code>C:\\my\\path:C:\\my\\path</code> and <code>D:\\:D:\\</code>, but not <code>D:\\my\\path:C:\\my\\path</code> or <code>D:\\:C:\\my\\path</code>.</p>",
        }),
      ]),
    ),
    dockerVolumeConfiguration: Type.Optional(
      Type.Intersect([
        DockerVolumeConfigurationSchema,
        Type.Any({
          description:
            "<p>This parameter is specified when you use Docker volumes.</p> <p>Windows containers only support the use of the <code>local</code> driver. To use bind mounts, specify the <code>host</code> parameter instead.</p> <note> <p>Docker volumes aren't supported by tasks run on Fargate.</p> </note>",
        }),
      ]),
    ),
    efsVolumeConfiguration: Type.Optional(
      Type.Intersect([
        EFSVolumeConfigurationSchema,
        Type.Any({
          description:
            'This parameter is specified when you use an Amazon Elastic File System file system for task storage.',
        }),
      ]),
    ),
    fsxWindowsFileServerVolumeConfiguration: Type.Optional(
      Type.Intersect([
        FSxWindowsFileServerVolumeConfigurationSchema,
        Type.Any({
          description:
            'This parameter is specified when you use Amazon FSx for Windows File Server file system for task storage.',
        }),
      ]),
    ),
  },
  {
    ref: 'Volume',
    description:
      'A data volume that\'s used in a task definition. For tasks that use the Amazon Elastic File System (Amazon EFS), specify an <code>efsVolumeConfiguration</code>. For Windows tasks that use Amazon FSx for Windows File Server file system, specify a <code>fsxWindowsFileServerVolumeConfiguration</code>. For tasks that use a Docker volume, specify a <code>DockerVolumeConfiguration</code>. For tasks that use a bind mount host volume, specify a <code>host</code> and optional <code>sourcePath</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_data_volumes.html">Using Data Volumes in Tasks</a>.',
  },
)

export type Volume = Static<typeof VolumeSchema>

export const VolumeListSchema = Type.Array(VolumeSchema, { ref: 'VolumeList' })

export type VolumeList = Static<typeof VolumeListSchema>

export const TaskDefinitionStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('INACTIVE'), Type.Literal('DELETE_IN_PROGRESS')],
  { ref: 'TaskDefinitionStatus' },
)

export type TaskDefinitionStatus = Static<typeof TaskDefinitionStatusSchema>

export const RequiresAttributesSchema = Type.Array(AttributeSchema, { ref: 'RequiresAttributes' })

export type RequiresAttributes = Static<typeof RequiresAttributesSchema>

export const TaskDefinitionPlacementConstraintTypeSchema = Type.Literal('memberOf', {
  ref: 'TaskDefinitionPlacementConstraintType',
})

export type TaskDefinitionPlacementConstraintType = Static<
  typeof TaskDefinitionPlacementConstraintTypeSchema
>

export const TaskDefinitionPlacementConstraintSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Intersect([
        TaskDefinitionPlacementConstraintTypeSchema,
        Type.Any({
          description:
            'The type of constraint. The <code>MemberOf</code> constraint restricts selection to be from a group of valid candidates.',
        }),
      ]),
    ),
    expression: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A cluster query language expression to apply to the constraint. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-query-language.html">Cluster query language</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'TaskDefinitionPlacementConstraint',
    description:
      '<p>The constraint on task placement in the task definition. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html">Task placement constraints</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <note> <p>Task placement constraints aren\'t supported for tasks run on Fargate.</p> </note>',
  },
)

export type TaskDefinitionPlacementConstraint = Static<
  typeof TaskDefinitionPlacementConstraintSchema
>

export const TaskDefinitionPlacementConstraintsSchema = Type.Array(
  TaskDefinitionPlacementConstraintSchema,
  { ref: 'TaskDefinitionPlacementConstraints' },
)

export type TaskDefinitionPlacementConstraints = Static<
  typeof TaskDefinitionPlacementConstraintsSchema
>

export const CompatibilitySchema = Type.Union(
  [Type.Literal('EC2'), Type.Literal('FARGATE'), Type.Literal('EXTERNAL')],
  { ref: 'Compatibility' },
)

export type Compatibility = Static<typeof CompatibilitySchema>

export const CompatibilityListSchema = Type.Array(CompatibilitySchema, { ref: 'CompatibilityList' })

export type CompatibilityList = Static<typeof CompatibilityListSchema>

export const CPUArchitectureSchema = Type.Union([Type.Literal('X86_64'), Type.Literal('ARM64')], {
  ref: 'CPUArchitecture',
})

export type CPUArchitecture = Static<typeof CPUArchitectureSchema>

export const OSFamilySchema = Type.Union(
  [
    Type.Literal('WINDOWS_SERVER_2019_FULL'),
    Type.Literal('WINDOWS_SERVER_2019_CORE'),
    Type.Literal('WINDOWS_SERVER_2016_FULL'),
    Type.Literal('WINDOWS_SERVER_2004_CORE'),
    Type.Literal('WINDOWS_SERVER_2022_CORE'),
    Type.Literal('WINDOWS_SERVER_2022_FULL'),
    Type.Literal('WINDOWS_SERVER_20H2_CORE'),
    Type.Literal('LINUX'),
  ],
  { ref: 'OSFamily' },
)

export type OSFamily = Static<typeof OSFamilySchema>

export const RuntimePlatformSchema = Type.Object(
  {
    cpuArchitecture: Type.Optional(
      Type.Intersect([
        CPUArchitectureSchema,
        Type.Any({
          description:
            '<p>The CPU architecture.</p> <p>You can run your Linux tasks on an ARM-based platform by setting the value to <code>ARM64</code>. This option is available for tasks that run on Linux Amazon EC2 instance or Linux containers on Fargate.</p>',
        }),
      ]),
    ),
    operatingSystemFamily: Type.Optional(
      Type.Intersect([OSFamilySchema, Type.Any({ description: 'The operating system.' })]),
    ),
  },
  {
    ref: 'RuntimePlatform',
    description:
      '<p>Information about the platform for the Amazon ECS service or task.</p> <p>For more information about <code>RuntimePlatform</code>, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html#runtime-platform">RuntimePlatform</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
  },
)

export type RuntimePlatform = Static<typeof RuntimePlatformSchema>

export const InferenceAcceleratorSchema = Type.Object(
  {
    deviceName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Elastic Inference accelerator device name. The <code>deviceName</code> must also be referenced in a container definition as a <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_ResourceRequirement.html">ResourceRequirement</a>.',
      }),
    ]),
    deviceType: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Elastic Inference accelerator type to use.' }),
    ]),
  },
  {
    ref: 'InferenceAccelerator',
    description:
      'Details on an Elastic Inference accelerator. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-inference.html">Working with Amazon Elastic Inference on Amazon ECS</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
  },
)

export type InferenceAccelerator = Static<typeof InferenceAcceleratorSchema>

export const InferenceAcceleratorsSchema = Type.Array(InferenceAcceleratorSchema, {
  ref: 'InferenceAccelerators',
})

export type InferenceAccelerators = Static<typeof InferenceAcceleratorsSchema>

export const PidModeSchema = Type.Union([Type.Literal('host'), Type.Literal('task')], {
  ref: 'PidMode',
})

export type PidMode = Static<typeof PidModeSchema>

export const IpcModeSchema = Type.Union(
  [Type.Literal('host'), Type.Literal('task'), Type.Literal('none')],
  { ref: 'IpcMode' },
)

export type IpcMode = Static<typeof IpcModeSchema>

export const ProxyConfigurationTypeSchema = Type.Literal('APPMESH', {
  ref: 'ProxyConfigurationType',
})

export type ProxyConfigurationType = Static<typeof ProxyConfigurationTypeSchema>

export const ProxyConfigurationSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Intersect([
        ProxyConfigurationTypeSchema,
        Type.Any({
          description: 'The proxy type. The only supported value is <code>APPMESH</code>.',
        }),
      ]),
    ),
    containerName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the container that will serve as the App Mesh proxy.' }),
    ]),
    properties: Type.Optional(
      Type.Any({
        description:
          '<p>The set of network configuration parameters to provide the Container Network Interface (CNI) plugin, specified as key-value pairs.</p> <ul> <li> <p> <code>IgnoredUID</code> - (Required) The user ID (UID) of the proxy container as defined by the <code>user</code> parameter in a container definition. This is used to ensure the proxy ignores its own traffic. If <code>IgnoredGID</code> is specified, this field can be empty.</p> </li> <li> <p> <code>IgnoredGID</code> - (Required) The group ID (GID) of the proxy container as defined by the <code>user</code> parameter in a container definition. This is used to ensure the proxy ignores its own traffic. If <code>IgnoredUID</code> is specified, this field can be empty.</p> </li> <li> <p> <code>AppPorts</code> - (Required) The list of ports that the application uses. Network traffic to these ports is forwarded to the <code>ProxyIngressPort</code> and <code>ProxyEgressPort</code>.</p> </li> <li> <p> <code>ProxyIngressPort</code> - (Required) Specifies the port that incoming traffic to the <code>AppPorts</code> is directed to.</p> </li> <li> <p> <code>ProxyEgressPort</code> - (Required) Specifies the port that outgoing traffic from the <code>AppPorts</code> is directed to.</p> </li> <li> <p> <code>EgressIgnoredPorts</code> - (Required) The egress traffic going to the specified ports is ignored and not redirected to the <code>ProxyEgressPort</code>. It can be an empty list.</p> </li> <li> <p> <code>EgressIgnoredIPs</code> - (Required) The egress traffic going to the specified IP addresses is ignored and not redirected to the <code>ProxyEgressPort</code>. It can be an empty list.</p> </li> </ul>',
      }),
    ),
  },
  {
    ref: 'ProxyConfiguration',
    description:
      '<p>The configuration details for the App Mesh proxy.</p> <p>For tasks that use the EC2 launch type, the container instances require at least version 1.26.0 of the container agent and at least version 1.26.0-1 of the <code>ecs-init</code> package to use a proxy configuration. If your container instances are launched from the Amazon ECS optimized AMI version <code>20190301</code> or later, then they contain the required versions of the container agent and <code>ecs-init</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html">Amazon ECS-optimized Linux AMI</a> </p>',
  },
)

export type ProxyConfiguration = Static<typeof ProxyConfigurationSchema>

export const EphemeralStorageSchema = Type.Object(
  {
    sizeInGiB: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The total amount, in GiB, of ephemeral storage to set for the task. The minimum supported value is <code>21</code> GiB and the maximum supported value is <code>200</code> GiB.',
      }),
    ]),
  },
  {
    ref: 'EphemeralStorage',
    description:
      '<p>The amount of ephemeral storage to allocate for the task. This parameter is used to expand the total amount of ephemeral storage available, beyond the default amount, for tasks hosted on Fargate. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/userguide/using_data_volumes.html">Fargate task storage</a> in the <i>Amazon ECS User Guide for Fargate</i>.</p> <note> <p>For tasks using the Fargate launch type, the task requires the following platforms:</p> <ul> <li> <p>Linux platform version <code>1.4.0</code> or later.</p> </li> <li> <p>Windows platform version <code>1.0.0</code> or later.</p> </li> </ul> </note>',
  },
)

export type EphemeralStorage = Static<typeof EphemeralStorageSchema>

export const TaskDefinitionSchema = Type.Object(
  {
    taskDefinitionArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The full Amazon Resource Name (ARN) of the task definition.' }),
      ]),
    ),
    containerDefinitions: Type.Optional(
      Type.Intersect([
        ContainerDefinitionsSchema,
        Type.Any({
          description:
            'A list of container definitions in JSON format that describe the different containers that make up your task. For more information about container definition parameters and defaults, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_defintions.html">Amazon ECS Task Definitions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    family: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of a family that this task definition is registered to. Up to 255 characters are allowed. Letters (both uppercase and lowercase letters), numbers, hyphens (-), and underscores (_) are allowed.</p> <p>A family groups multiple versions of a task definition. Amazon ECS gives the first task definition that you registered to a family a revision number of 1. Amazon ECS gives sequential revision numbers to each task definition that you add.</p>',
        }),
      ]),
    ),
    taskRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The short name or full Amazon Resource Name (ARN) of the Identity and Access Management role that grants containers in the task permission to call Amazon Web Services APIs on your behalf. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-iam-roles.html">Amazon ECS Task Role</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>IAM roles for tasks on Windows require that the <code>-EnableTaskIAMRole</code> option is set when you launch the Amazon ECS-optimized Windows AMI. Your containers must also run some configuration code to use the feature. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/windows_task_IAM_roles.html">Windows IAM roles for tasks</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
        }),
      ]),
    ),
    executionRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the task execution role that grants the Amazon ECS container agent permission to make Amazon Web Services API calls on your behalf. The task execution IAM role is required depending on the requirements of your task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_execution_IAM_role.html">Amazon ECS task execution IAM role</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    networkMode: Type.Optional(
      Type.Intersect([
        NetworkModeSchema,
        Type.Any({
          description:
            '<p>The Docker networking mode to use for the containers in the task. The valid values are <code>none</code>, <code>bridge</code>, <code>awsvpc</code>, and <code>host</code>. If no network mode is specified, the default is <code>bridge</code>.</p> <p>For Amazon ECS tasks on Fargate, the <code>awsvpc</code> network mode is required. For Amazon ECS tasks on Amazon EC2 Linux instances, any network mode can be used. For Amazon ECS tasks on Amazon EC2 Windows instances, <code>&lt;default&gt;</code> or <code>awsvpc</code> can be used. If the network mode is set to <code>none</code>, you cannot specify port mappings in your container definitions, and the tasks containers do not have external connectivity. The <code>host</code> and <code>awsvpc</code> network modes offer the highest networking performance for containers because they use the EC2 network stack instead of the virtualized network stack provided by the <code>bridge</code> mode.</p> <p>With the <code>host</code> and <code>awsvpc</code> network modes, exposed container ports are mapped directly to the corresponding host port (for the <code>host</code> network mode) or the attached elastic network interface port (for the <code>awsvpc</code> network mode), so you cannot take advantage of dynamic host port mappings. </p> <important> <p>When using the <code>host</code> network mode, you should not run containers using the root user (UID 0). It is considered best practice to use a non-root user.</p> </important> <p>If the network mode is <code>awsvpc</code>, the task is allocated an elastic network interface, and you must specify a <a>NetworkConfiguration</a> value when you create a service or run a task with the task definition. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-networking.html">Task Networking</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>If the network mode is <code>host</code>, you cannot run multiple instantiations of the same task on a single container instance when port mappings are used.</p> <p>For more information, see <a href="https://docs.docker.com/engine/reference/run/#network-settings">Network settings</a> in the <i>Docker run reference</i>.</p>',
        }),
      ]),
    ),
    revision: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The revision of the task in a particular family. The revision is a version number of a task definition in a family. When you register a task definition for the first time, the revision is <code>1</code>. Each time that you register a new revision of a task definition in the same family, the revision value always increases by one. This is even if you deregistered previous revisions in this family.',
        }),
      ]),
    ),
    volumes: Type.Optional(
      Type.Intersect([
        VolumeListSchema,
        Type.Any({
          description:
            '<p>The list of data volume definitions for the task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_data_volumes.html">Using data volumes in tasks</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <note> <p>The <code>host</code> and <code>sourcePath</code> parameters aren\'t supported for tasks run on Fargate. </p> </note>',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        TaskDefinitionStatusSchema,
        Type.Any({ description: 'The status of the task definition.' }),
      ]),
    ),
    requiresAttributes: Type.Optional(
      Type.Intersect([
        RequiresAttributesSchema,
        Type.Any({
          description:
            '<p>The container instance attributes required by your task. When an Amazon EC2 instance is registered to your cluster, the Amazon ECS container agent assigns some standard attributes to the instance. You can apply custom attributes. These are specified as key-value pairs using the Amazon ECS console or the <a>PutAttributes</a> API. These attributes are used when determining task placement for tasks hosted on Amazon EC2 instances. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html#attributes">Attributes</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <note> <p>This parameter isn\'t supported for tasks run on Fargate.</p> </note>',
        }),
      ]),
    ),
    placementConstraints: Type.Optional(
      Type.Intersect([
        TaskDefinitionPlacementConstraintsSchema,
        Type.Any({
          description:
            "<p>An array of placement constraint objects to use for tasks.</p> <note> <p>This parameter isn't supported for tasks run on Fargate.</p> </note>",
        }),
      ]),
    ),
    compatibilities: Type.Optional(
      Type.Intersect([
        CompatibilityListSchema,
        Type.Any({
          description:
            'The task launch types the task definition validated against during task definition registration. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html">Amazon ECS launch types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    runtimePlatform: Type.Optional(
      Type.Intersect([
        RuntimePlatformSchema,
        Type.Any({
          description:
            '<p>The operating system that your task definitions are running on. A platform family is specified only for tasks using the Fargate launch type. </p> <p>When you specify a task in a service, this value must match the <code>runtimePlatform</code> value of the service.</p>',
        }),
      ]),
    ),
    requiresCompatibilities: Type.Optional(
      Type.Intersect([
        CompatibilityListSchema,
        Type.Any({
          description:
            'The task launch types the task definition was validated against. The valid values are <code>EC2</code>, <code>FARGATE</code>, and <code>EXTERNAL</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html">Amazon ECS launch types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    cpu: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The number of <code>cpu</code> units used by the task. If you use the EC2 launch type, this field is optional. Any value can be used. If you use the Fargate launch type, this field is required. You must use one of the following values. The value that you choose determines your range of valid values for the <code>memory</code> parameter.</p> <p>The CPU units cannot be less than 1 vCPU when you use Windows containers on Fargate.</p> <ul> <li> <p>256 (.25 vCPU) - Available <code>memory</code> values: 512 (0.5 GB), 1024 (1 GB), 2048 (2 GB)</p> </li> <li> <p>512 (.5 vCPU) - Available <code>memory</code> values: 1024 (1 GB), 2048 (2 GB), 3072 (3 GB), 4096 (4 GB)</p> </li> <li> <p>1024 (1 vCPU) - Available <code>memory</code> values: 2048 (2 GB), 3072 (3 GB), 4096 (4 GB), 5120 (5 GB), 6144 (6 GB), 7168 (7 GB), 8192 (8 GB)</p> </li> <li> <p>2048 (2 vCPU) - Available <code>memory</code> values: 4096 (4 GB) and 16384 (16 GB) in increments of 1024 (1 GB)</p> </li> <li> <p>4096 (4 vCPU) - Available <code>memory</code> values: 8192 (8 GB) and 30720 (30 GB) in increments of 1024 (1 GB)</p> </li> <li> <p>8192 (8 vCPU) - Available <code>memory</code> values: 16 GB and 60 GB in 4 GB increments</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> <li> <p>16384 (16vCPU) - Available <code>memory</code> values: 32GB and 120 GB in 8 GB increments</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> </ul>',
        }),
      ]),
    ),
    memory: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The amount (in MiB) of memory used by the task.</p> <p>If your tasks runs on Amazon EC2 instances, you must specify either a task-level memory value or a container-level memory value. This field is optional and any value can be used. If a task-level memory value is specified, the container-level memory value is optional. For more information regarding container-level memory and memory reservation, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_ContainerDefinition.html">ContainerDefinition</a>.</p> <p>If your tasks runs on Fargate, this field is required. You must use one of the following values. The value you choose determines your range of valid values for the <code>cpu</code> parameter.</p> <ul> <li> <p>512 (0.5 GB), 1024 (1 GB), 2048 (2 GB) - Available <code>cpu</code> values: 256 (.25 vCPU)</p> </li> <li> <p>1024 (1 GB), 2048 (2 GB), 3072 (3 GB), 4096 (4 GB) - Available <code>cpu</code> values: 512 (.5 vCPU)</p> </li> <li> <p>2048 (2 GB), 3072 (3 GB), 4096 (4 GB), 5120 (5 GB), 6144 (6 GB), 7168 (7 GB), 8192 (8 GB) - Available <code>cpu</code> values: 1024 (1 vCPU)</p> </li> <li> <p>Between 4096 (4 GB) and 16384 (16 GB) in increments of 1024 (1 GB) - Available <code>cpu</code> values: 2048 (2 vCPU)</p> </li> <li> <p>Between 8192 (8 GB) and 30720 (30 GB) in increments of 1024 (1 GB) - Available <code>cpu</code> values: 4096 (4 vCPU)</p> </li> <li> <p>Between 16 GB and 60 GB in 4 GB increments - Available <code>cpu</code> values: 8192 (8 vCPU)</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> <li> <p>Between 32GB and 120 GB in 8 GB increments - Available <code>cpu</code> values: 16384 (16 vCPU)</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> </ul>',
        }),
      ]),
    ),
    inferenceAccelerators: Type.Optional(
      Type.Intersect([
        InferenceAcceleratorsSchema,
        Type.Any({
          description: "The Elastic Inference accelerator that's associated with the task.",
        }),
      ]),
    ),
    pidMode: Type.Optional(
      Type.Intersect([
        PidModeSchema,
        Type.Any({
          description:
            '<p>The process namespace to use for the containers in the task. The valid values are <code>host</code> or <code>task</code>. If <code>host</code> is specified, then all containers within the tasks that specified the <code>host</code> PID mode on the same container instance share the same process namespace with the host Amazon EC2 instance. If <code>task</code> is specified, all containers within the specified task share the same process namespace. If no value is specified, the default is a private namespace. For more information, see <a href="https://docs.docker.com/engine/reference/run/#pid-settings---pid">PID settings</a> in the <i>Docker run reference</i>.</p> <p>If the <code>host</code> PID mode is used, be aware that there is a heightened risk of undesired process namespace expose. For more information, see <a href="https://docs.docker.com/engine/security/security/">Docker security</a>.</p> <note> <p>This parameter is not supported for Windows containers or tasks run on Fargate.</p> </note>',
        }),
      ]),
    ),
    ipcMode: Type.Optional(
      Type.Intersect([
        IpcModeSchema,
        Type.Any({
          description:
            '<p>The IPC resource namespace to use for the containers in the task. The valid values are <code>host</code>, <code>task</code>, or <code>none</code>. If <code>host</code> is specified, then all containers within the tasks that specified the <code>host</code> IPC mode on the same container instance share the same IPC resources with the host Amazon EC2 instance. If <code>task</code> is specified, all containers within the specified task share the same IPC resources. If <code>none</code> is specified, then IPC resources within the containers of a task are private and not shared with other containers in a task or on the container instance. If no value is specified, then the IPC resource namespace sharing depends on the Docker daemon setting on the container instance. For more information, see <a href="https://docs.docker.com/engine/reference/run/#ipc-settings---ipc">IPC settings</a> in the <i>Docker run reference</i>.</p> <p>If the <code>host</code> IPC mode is used, be aware that there is a heightened risk of undesired IPC namespace expose. For more information, see <a href="https://docs.docker.com/engine/security/security/">Docker security</a>.</p> <p>If you are setting namespaced kernel parameters using <code>systemControls</code> for the containers in the task, the following will apply to your IPC resource namespace. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html">System Controls</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <ul> <li> <p>For tasks that use the <code>host</code> IPC mode, IPC namespace related <code>systemControls</code> are not supported.</p> </li> <li> <p>For tasks that use the <code>task</code> IPC mode, IPC namespace related <code>systemControls</code> will apply to all containers within a task.</p> </li> </ul> <note> <p>This parameter is not supported for Windows containers or tasks run on Fargate.</p> </note>',
        }),
      ]),
    ),
    proxyConfiguration: Type.Optional(
      Type.Intersect([
        ProxyConfigurationSchema,
        Type.Any({
          description:
            '<p>The configuration details for the App Mesh proxy.</p> <p>Your Amazon ECS container instances require at least version 1.26.0 of the container agent and at least version 1.26.0-1 of the <code>ecs-init</code> package to use a proxy configuration. If your container instances are launched from the Amazon ECS optimized AMI version <code>20190301</code> or later, they contain the required versions of the container agent and <code>ecs-init</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html">Amazon ECS-optimized Linux AMI</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
        }),
      ]),
    ),
    registeredAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The Unix timestamp for the time when the task definition was registered.',
        }),
      ]),
    ),
    deregisteredAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The Unix timestamp for the time when the task definition was deregistered.',
        }),
      ]),
    ),
    registeredBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The principal that registered the task definition.' }),
      ]),
    ),
    ephemeralStorage: Type.Optional(
      Type.Intersect([
        EphemeralStorageSchema,
        Type.Any({
          description:
            'The ephemeral storage settings to use for tasks run with the task definition.',
        }),
      ]),
    ),
  },
  {
    ref: 'TaskDefinition',
    description:
      'The details of a task definition which describes the container and volume definitions of an Amazon Elastic Container Service task. You can specify which Docker images to use, the required resources, and other configurations related to launching the task definition through an Amazon ECS service or task.',
  },
)

export type TaskDefinition = Static<typeof TaskDefinitionSchema>

export const TaskDefinitionListSchema = Type.Array(TaskDefinitionSchema, {
  ref: 'TaskDefinitionList',
})

export type TaskDefinitionList = Static<typeof TaskDefinitionListSchema>

export const FailureSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the failed resource.' }),
      ]),
    ),
    reason: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The reason for the failure.' })]),
    ),
    detail: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The details of the failure.' })]),
    ),
  },
  {
    ref: 'Failure',
    description:
      'A failed resource. For a list of common causes, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/api_failures_messages.html">API failure reasons</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
  },
)

export type Failure = Static<typeof FailureSchema>

export const FailuresSchema = Type.Array(FailureSchema, { ref: 'Failures' })

export type Failures = Static<typeof FailuresSchema>

export const DeleteTaskDefinitionsResponseSchema = Type.Object(
  {
    taskDefinitions: Type.Optional(
      Type.Intersect([
        TaskDefinitionListSchema,
        Type.Any({ description: 'The list of deleted task definitions.' }),
      ]),
    ),
    failures: Type.Optional(
      Type.Intersect([
        FailuresSchema,
        Type.Any({ description: 'Any failures associated with the call.' }),
      ]),
    ),
  },
  { ref: 'DeleteTaskDefinitionsResponse' },
)

export type DeleteTaskDefinitionsResponse = Static<typeof DeleteTaskDefinitionsResponseSchema>

export const DeleteTaskDefinitionsRequestSchema = Type.Object(
  {
    taskDefinitions: Type.Intersect([
      StringListSchema,
      Type.Any({
        description:
          '<p>The <code>family</code> and <code>revision</code> (<code>family:revision</code>) or full Amazon Resource Name (ARN) of the task definition to delete. You must specify a <code>revision</code>.</p> <p>You can specify up to 10 task definitions as a comma separated list.</p>',
      }),
    ]),
  },
  { ref: 'DeleteTaskDefinitionsRequest' },
)

export type DeleteTaskDefinitionsRequest = Static<typeof DeleteTaskDefinitionsRequestSchema>

export const DeleteTaskSetResponseSchema = Type.Object(
  {
    taskSet: Type.Optional(
      Type.Intersect([TaskSetSchema, Type.Any({ description: 'Details about the task set.' })]),
    ),
  },
  { ref: 'DeleteTaskSetResponse' },
)

export type DeleteTaskSetResponse = Static<typeof DeleteTaskSetResponseSchema>

export const DeleteTaskSetRequestSchema = Type.Object(
  {
    cluster: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service that the task set found in to delete.',
      }),
    ]),
    service: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The short name or full Amazon Resource Name (ARN) of the service that hosts the task set to delete.',
      }),
    ]),
    taskSet: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The task set ID or full Amazon Resource Name (ARN) of the task set to delete.',
      }),
    ]),
    force: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            "If <code>true</code>, you can delete a task set even if it hasn't been scaled down to zero.",
        }),
      ]),
    ),
  },
  { ref: 'DeleteTaskSetRequest' },
)

export type DeleteTaskSetRequest = Static<typeof DeleteTaskSetRequestSchema>

export const TaskSetNotFoundExceptionSchema = Type.Any({ ref: 'TaskSetNotFoundException' })

export type TaskSetNotFoundException = Static<typeof TaskSetNotFoundExceptionSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const VersionInfoSchema = Type.Object(
  {
    agentVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The version number of the Amazon ECS container agent.' }),
      ]),
    ),
    agentHash: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Git commit hash for the Amazon ECS container agent build on the <a href="https://github.com/aws/amazon-ecs-agent/commits/master">amazon-ecs-agent </a> GitHub repository.',
        }),
      ]),
    ),
    dockerVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The Docker version that's running on the container instance." }),
      ]),
    ),
  },
  {
    ref: 'VersionInfo',
    description:
      'The Docker and Amazon ECS container agent version information about a container instance.',
  },
)

export type VersionInfo = Static<typeof VersionInfoSchema>

export const ResourceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the resource, such as <code>CPU</code>, <code>MEMORY</code>, <code>PORTS</code>, <code>PORTS_UDP</code>, or a user-defined resource.',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The type of the resource. Valid values: <code>INTEGER</code>, <code>DOUBLE</code>, <code>LONG</code>, or <code>STRINGSET</code>.',
        }),
      ]),
    ),
    doubleValue: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'When the <code>doubleValue</code> type is set, the value of the resource must be a double precision floating-point type.',
        }),
      ]),
    ),
    longValue: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'When the <code>longValue</code> type is set, the value of the resource must be an extended precision floating-point type.',
        }),
      ]),
    ),
    integerValue: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'When the <code>integerValue</code> type is set, the value of the resource must be an integer.',
        }),
      ]),
    ),
    stringSetValue: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'When the <code>stringSetValue</code> type is set, the value of the resource must be a string type.',
        }),
      ]),
    ),
  },
  { ref: 'Resource', description: 'Describes the resources available for a container instance.' },
)

export type Resource = Static<typeof ResourceSchema>

export const ResourcesSchema = Type.Array(ResourceSchema, { ref: 'Resources' })

export type Resources = Static<typeof ResourcesSchema>

export const AgentUpdateStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('STAGING'),
    Type.Literal('STAGED'),
    Type.Literal('UPDATING'),
    Type.Literal('UPDATED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'AgentUpdateStatus' },
)

export type AgentUpdateStatus = Static<typeof AgentUpdateStatusSchema>

export const InstanceHealthCheckStateSchema = Type.Union(
  [
    Type.Literal('OK'),
    Type.Literal('IMPAIRED'),
    Type.Literal('INSUFFICIENT_DATA'),
    Type.Literal('INITIALIZING'),
  ],
  { ref: 'InstanceHealthCheckState' },
)

export type InstanceHealthCheckState = Static<typeof InstanceHealthCheckStateSchema>

export const InstanceHealthCheckTypeSchema = Type.Literal('CONTAINER_RUNTIME', {
  ref: 'InstanceHealthCheckType',
})

export type InstanceHealthCheckType = Static<typeof InstanceHealthCheckTypeSchema>

export const InstanceHealthCheckResultSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Intersect([
        InstanceHealthCheckTypeSchema,
        Type.Any({
          description: 'The type of container instance health status that was verified.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        InstanceHealthCheckStateSchema,
        Type.Any({ description: 'The container instance health status.' }),
      ]),
    ),
    lastUpdated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The Unix timestamp for when the container instance health status was last updated.',
        }),
      ]),
    ),
    lastStatusChange: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The Unix timestamp for when the container instance health status last changed.',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceHealthCheckResult',
    description: 'An object representing the result of a container instance health status check.',
  },
)

export type InstanceHealthCheckResult = Static<typeof InstanceHealthCheckResultSchema>

export const InstanceHealthCheckResultListSchema = Type.Array(InstanceHealthCheckResultSchema, {
  ref: 'InstanceHealthCheckResultList',
})

export type InstanceHealthCheckResultList = Static<typeof InstanceHealthCheckResultListSchema>

export const ContainerInstanceHealthStatusSchema = Type.Object(
  {
    overallStatus: Type.Optional(
      Type.Intersect([
        InstanceHealthCheckStateSchema,
        Type.Any({
          description:
            'The overall health status of the container instance. This is an aggregate status of all container instance health checks.',
        }),
      ]),
    ),
    details: Type.Optional(
      Type.Intersect([
        InstanceHealthCheckResultListSchema,
        Type.Any({
          description:
            'An array of objects representing the details of the container instance health status.',
        }),
      ]),
    ),
  },
  {
    ref: 'ContainerInstanceHealthStatus',
    description: 'An object representing the health status of the container instance.',
  },
)

export type ContainerInstanceHealthStatus = Static<typeof ContainerInstanceHealthStatusSchema>

export const ContainerInstanceSchema = Type.Object(
  {
    containerInstanceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the container instance. For more information about the ARN format, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-account-settings.html#ecs-resource-ids">Amazon Resource Name (ARN)</a> in the <i>Amazon ECS Developer Guide</i>.',
        }),
      ]),
    ),
    ec2InstanceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ID of the container instance. For Amazon EC2 instances, this value is the Amazon EC2 instance ID. For external instances, this value is the Amazon Web Services Systems Manager managed instance ID.',
        }),
      ]),
    ),
    capacityProviderName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: "The capacity provider that's associated with the container instance.",
        }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The version counter for the container instance. Every time a container instance experiences a change that triggers a CloudWatch event, the version counter is incremented. If you're replicating your Amazon ECS container instance state with CloudWatch Events, you can compare the version of a container instance reported by the Amazon ECS APIs with the version reported in CloudWatch Events for the container instance (inside the <code>detail</code> object) to verify that the version in your event stream is current.",
        }),
      ]),
    ),
    versionInfo: Type.Optional(
      Type.Intersect([
        VersionInfoSchema,
        Type.Any({
          description:
            'The version information for the Amazon ECS container agent and Docker daemon running on the container instance.',
        }),
      ]),
    ),
    remainingResources: Type.Optional(
      Type.Intersect([
        ResourcesSchema,
        Type.Any({
          description:
            "For CPU and memory resource types, this parameter describes the remaining CPU and memory that wasn't already allocated to tasks and is therefore available for new tasks. For port resource types, this parameter describes the ports that were reserved by the Amazon ECS container agent (at instance registration time) and any task containers that have reserved port mappings on the host (with the <code>host</code> or <code>bridge</code> network mode). Any port that's not specified here is available for new tasks.",
        }),
      ]),
    ),
    registeredResources: Type.Optional(
      Type.Intersect([
        ResourcesSchema,
        Type.Any({
          description:
            'For CPU and memory resource types, this parameter describes the amount of each resource that was available on the container instance when the container agent registered it with Amazon ECS. This value represents the total amount of CPU and memory that can be allocated on this container instance to tasks. For port resource types, this parameter describes the ports that were reserved by the Amazon ECS container agent when it registered the container instance with Amazon ECS.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The status of the container instance. The valid values are <code>REGISTERING</code>, <code>REGISTRATION_FAILED</code>, <code>ACTIVE</code>, <code>INACTIVE</code>, <code>DEREGISTERING</code>, or <code>DRAINING</code>.</p> <p>If your account has opted in to the <code>awsvpcTrunking</code> account setting, then any newly registered container instance will transition to a <code>REGISTERING</code> status while the trunk elastic network interface is provisioned for the instance. If the registration fails, the instance will transition to a <code>REGISTRATION_FAILED</code> status. You can describe the container instance and see the reason for failure in the <code>statusReason</code> parameter. Once the container instance is terminated, the instance transitions to a <code>DEREGISTERING</code> status while the trunk elastic network interface is deprovisioned. The instance then transitions to an <code>INACTIVE</code> status.</p> <p>The <code>ACTIVE</code> status indicates that the container instance can accept tasks. The <code>DRAINING</code> indicates that new tasks aren\'t placed on the container instance and any service tasks running on the container instance are removed if possible. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/container-instance-draining.html">Container instance draining</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
        }),
      ]),
    ),
    statusReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The reason that the container instance reached its current status.',
        }),
      ]),
    ),
    agentConnected: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'This parameter returns <code>true</code> if the agent is connected to Amazon ECS. An instance with an agent that may be unhealthy or stopped return <code>false</code>. Only instances connected to an agent can accept task placement requests.',
        }),
      ]),
    ),
    runningTasksCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of tasks on the container instance that are in the <code>RUNNING</code> status.',
        }),
      ]),
    ),
    pendingTasksCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of tasks on the container instance that are in the <code>PENDING</code> status.',
        }),
      ]),
    ),
    agentUpdateStatus: Type.Optional(
      Type.Intersect([
        AgentUpdateStatusSchema,
        Type.Any({
          description:
            "The status of the most recent agent update. If an update wasn't ever requested, this value is <code>NULL</code>.",
        }),
      ]),
    ),
    attributes: Type.Optional(
      Type.Intersect([
        AttributesSchema,
        Type.Any({
          description:
            'The attributes set for the container instance, either by the Amazon ECS container agent at instance registration or manually with the <a>PutAttributes</a> operation.',
        }),
      ]),
    ),
    registeredAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The Unix timestamp for the time when the container instance was registered.',
        }),
      ]),
    ),
    attachments: Type.Optional(
      Type.Intersect([
        AttachmentsSchema,
        Type.Any({
          description:
            'The resources attached to a container instance, such as an elastic network interface.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>The metadata that you apply to the container instance to help you categorize and organize them. Each tag consists of a key and an optional value. You define both.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
        }),
      ]),
    ),
    healthStatus: Type.Optional(
      Type.Intersect([
        ContainerInstanceHealthStatusSchema,
        Type.Any({
          description: 'An object representing the health status of the container instance.',
        }),
      ]),
    ),
  },
  {
    ref: 'ContainerInstance',
    description:
      "An Amazon EC2 or External instance that's running the Amazon ECS agent and has been registered with a cluster.",
  },
)

export type ContainerInstance = Static<typeof ContainerInstanceSchema>

export const DeregisterContainerInstanceResponseSchema = Type.Object(
  {
    containerInstance: Type.Optional(
      Type.Intersect([
        ContainerInstanceSchema,
        Type.Any({ description: 'The container instance that was deregistered.' }),
      ]),
    ),
  },
  { ref: 'DeregisterContainerInstanceResponse', examples: [{}] },
)

export type DeregisterContainerInstanceResponse = Static<
  typeof DeregisterContainerInstanceResponseSchema
>

export const DeregisterContainerInstanceRequestSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the container instance to deregister. If you do not specify a cluster, the default cluster is assumed.',
        }),
      ]),
    ),
    containerInstance: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The container instance ID or full ARN of the container instance to deregister. For more information about the ARN format, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-account-settings.html#ecs-resource-ids">Amazon Resource Name (ARN)</a> in the <i>Amazon ECS Developer Guide</i>.',
      }),
    ]),
    force: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            "<p>Forces the container instance to be deregistered. If you have tasks running on the container instance when you deregister it with the <code>force</code> option, these tasks remain running until you terminate the instance or the tasks stop through some other means, but they're orphaned (no longer monitored or accounted for by Amazon ECS). If an orphaned task on your container instance is part of an Amazon ECS service, then the service scheduler starts another copy of that task, on a different container instance if possible. </p> <p>Any containers in orphaned service tasks that are registered with a Classic Load Balancer or an Application Load Balancer target group are deregistered. They begin connection draining according to the settings on the load balancer or target group.</p>",
        }),
      ]),
    ),
  },
  { ref: 'DeregisterContainerInstanceRequest' },
)

export type DeregisterContainerInstanceRequest = Static<
  typeof DeregisterContainerInstanceRequestSchema
>

export const DeregisterTaskDefinitionResponseSchema = Type.Object(
  {
    taskDefinition: Type.Optional(
      Type.Intersect([
        TaskDefinitionSchema,
        Type.Any({ description: 'The full description of the deregistered task.' }),
      ]),
    ),
  },
  { ref: 'DeregisterTaskDefinitionResponse' },
)

export type DeregisterTaskDefinitionResponse = Static<typeof DeregisterTaskDefinitionResponseSchema>

export const DeregisterTaskDefinitionRequestSchema = Type.Object(
  {
    taskDefinition: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The <code>family</code> and <code>revision</code> (<code>family:revision</code>) or full Amazon Resource Name (ARN) of the task definition to deregister. You must specify a <code>revision</code>.',
      }),
    ]),
  },
  { ref: 'DeregisterTaskDefinitionRequest' },
)

export type DeregisterTaskDefinitionRequest = Static<typeof DeregisterTaskDefinitionRequestSchema>

export const CapacityProvidersSchema = Type.Array(CapacityProviderSchema, {
  ref: 'CapacityProviders',
})

export type CapacityProviders = Static<typeof CapacityProvidersSchema>

export const DescribeCapacityProvidersResponseSchema = Type.Object(
  {
    capacityProviders: Type.Optional(
      Type.Intersect([
        CapacityProvidersSchema,
        Type.Any({ description: 'The list of capacity providers.' }),
      ]),
    ),
    failures: Type.Optional(
      Type.Intersect([
        FailuresSchema,
        Type.Any({ description: 'Any failures associated with the call.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>DescribeCapacityProviders</code> request. When the results of a <code>DescribeCapacityProviders</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeCapacityProvidersResponse' },
)

export type DescribeCapacityProvidersResponse = Static<
  typeof DescribeCapacityProvidersResponseSchema
>

export const CapacityProviderFieldSchema = Type.Literal('TAGS', { ref: 'CapacityProviderField' })

export type CapacityProviderField = Static<typeof CapacityProviderFieldSchema>

export const CapacityProviderFieldListSchema = Type.Array(CapacityProviderFieldSchema, {
  ref: 'CapacityProviderFieldList',
})

export type CapacityProviderFieldList = Static<typeof CapacityProviderFieldListSchema>

export const DescribeCapacityProvidersRequestSchema = Type.Object(
  {
    capacityProviders: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'The short name or full Amazon Resource Name (ARN) of one or more capacity providers. Up to <code>100</code> capacity providers can be described in an action.',
        }),
      ]),
    ),
    include: Type.Optional(
      Type.Intersect([
        CapacityProviderFieldListSchema,
        Type.Any({
          description:
            "Specifies whether or not you want to see the resource tags for the capacity provider. If <code>TAGS</code> is specified, the tags are included in the response. If this field is omitted, tags aren't included in the response.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            'The maximum number of account setting results returned by <code>DescribeCapacityProviders</code> in paginated output. When this parameter is used, <code>DescribeCapacityProviders</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribeCapacityProviders</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 10. If this parameter is not used, then <code>DescribeCapacityProviders</code> returns up to 10 results and a <code>nextToken</code> value if applicable.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The <code>nextToken</code> value returned from a previous paginated <code>DescribeCapacityProviders</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeCapacityProvidersRequest' },
)

export type DescribeCapacityProvidersRequest = Static<typeof DescribeCapacityProvidersRequestSchema>

export const ClustersSchema = Type.Array(ClusterSchema, { ref: 'Clusters' })

export type Clusters = Static<typeof ClustersSchema>

export const DescribeClustersResponseSchema = Type.Object(
  {
    clusters: Type.Optional(
      Type.Intersect([ClustersSchema, Type.Any({ description: 'The list of clusters.' })]),
    ),
    failures: Type.Optional(
      Type.Intersect([
        FailuresSchema,
        Type.Any({ description: 'Any failures associated with the call.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeClustersResponse',
    examples: [
      {
        clusters: [
          {
            clusterArn: 'arn:aws:ecs:us-east-1:aws_account_id:cluster/default',
            clusterName: 'default',
            status: 'ACTIVE',
          },
        ],
        failures: [],
      },
    ],
  },
)

export type DescribeClustersResponse = Static<typeof DescribeClustersResponseSchema>

export const ClusterFieldSchema = Type.Union(
  [
    Type.Literal('ATTACHMENTS'),
    Type.Literal('CONFIGURATIONS'),
    Type.Literal('SETTINGS'),
    Type.Literal('STATISTICS'),
    Type.Literal('TAGS'),
  ],
  { ref: 'ClusterField' },
)

export type ClusterField = Static<typeof ClusterFieldSchema>

export const ClusterFieldListSchema = Type.Array(ClusterFieldSchema, { ref: 'ClusterFieldList' })

export type ClusterFieldList = Static<typeof ClusterFieldListSchema>

export const DescribeClustersRequestSchema = Type.Object(
  {
    clusters: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'A list of up to 100 cluster names or full cluster Amazon Resource Name (ARN) entries. If you do not specify a cluster, the default cluster is assumed.',
        }),
      ]),
    ),
    include: Type.Optional(
      Type.Intersect([
        ClusterFieldListSchema,
        Type.Any({
          description:
            "<p>Determines whether to include additional information about the clusters in the response. If this field is omitted, this information isn't included.</p> <p>If <code>ATTACHMENTS</code> is specified, the attachments for the container instances or tasks within the cluster are included, for example the capacity providers.</p> <p>If <code>SETTINGS</code> is specified, the settings for the cluster are included.</p> <p>If <code>CONFIGURATIONS</code> is specified, the configuration for the cluster is included.</p> <p>If <code>STATISTICS</code> is specified, the task and service count is included, separated by launch type.</p> <p>If <code>TAGS</code> is specified, the metadata tags associated with the cluster are included.</p>",
        }),
      ]),
    ),
  },
  { ref: 'DescribeClustersRequest' },
)

export type DescribeClustersRequest = Static<typeof DescribeClustersRequestSchema>

export const ContainerInstancesSchema = Type.Array(ContainerInstanceSchema, {
  ref: 'ContainerInstances',
})

export type ContainerInstances = Static<typeof ContainerInstancesSchema>

export const DescribeContainerInstancesResponseSchema = Type.Object(
  {
    containerInstances: Type.Optional(
      Type.Intersect([
        ContainerInstancesSchema,
        Type.Any({ description: 'The list of container instances.' }),
      ]),
    ),
    failures: Type.Optional(
      Type.Intersect([
        FailuresSchema,
        Type.Any({ description: 'Any failures associated with the call.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeContainerInstancesResponse',
    examples: [
      {
        containerInstances: [
          {
            agentConnected: true,
            containerInstanceArn:
              'arn:aws:ecs:us-east-1:012345678910:container-instance/f2756532-8f13-4d53-87c9-aed50dc94cd7',
            ec2InstanceId: 'i-807f3249',
            pendingTasksCount: 0,
            registeredResources: [
              { name: 'CPU', type: 'INTEGER', doubleValue: 0, integerValue: 2048, longValue: 0 },
              { name: 'MEMORY', type: 'INTEGER', doubleValue: 0, integerValue: 3768, longValue: 0 },
              {
                name: 'PORTS',
                type: 'STRINGSET',
                doubleValue: 0,
                integerValue: 0,
                longValue: 0,
                stringSetValue: ['2376', '22', '51678', '2375'],
              },
            ],
            remainingResources: [
              { name: 'CPU', type: 'INTEGER', doubleValue: 0, integerValue: 1948, longValue: 0 },
              { name: 'MEMORY', type: 'INTEGER', doubleValue: 0, integerValue: 3668, longValue: 0 },
              {
                name: 'PORTS',
                type: 'STRINGSET',
                doubleValue: 0,
                integerValue: 0,
                longValue: 0,
                stringSetValue: ['2376', '22', '80', '51678', '2375'],
              },
            ],
            runningTasksCount: 1,
            status: 'ACTIVE',
          },
        ],
        failures: [],
      },
    ],
  },
)

export type DescribeContainerInstancesResponse = Static<
  typeof DescribeContainerInstancesResponseSchema
>

export const ContainerInstanceFieldSchema = Type.Union(
  [Type.Literal('TAGS'), Type.Literal('CONTAINER_INSTANCE_HEALTH')],
  { ref: 'ContainerInstanceField' },
)

export type ContainerInstanceField = Static<typeof ContainerInstanceFieldSchema>

export const ContainerInstanceFieldListSchema = Type.Array(ContainerInstanceFieldSchema, {
  ref: 'ContainerInstanceFieldList',
})

export type ContainerInstanceFieldList = Static<typeof ContainerInstanceFieldListSchema>

export const DescribeContainerInstancesRequestSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the container instances to describe. If you do not specify a cluster, the default cluster is assumed. This parameter is required if the container instance or container instances you are describing were launched in any cluster other than the default cluster.',
        }),
      ]),
    ),
    containerInstances: Type.Intersect([
      StringListSchema,
      Type.Any({
        description:
          'A list of up to 100 container instance IDs or full Amazon Resource Name (ARN) entries.',
      }),
    ]),
    include: Type.Optional(
      Type.Intersect([
        ContainerInstanceFieldListSchema,
        Type.Any({
          description:
            "Specifies whether you want to see the resource tags for the container instance. If <code>TAGS</code> is specified, the tags are included in the response. If <code>CONTAINER_INSTANCE_HEALTH</code> is specified, the container instance health is included in the response. If this field is omitted, tags and container instance health status aren't included in the response.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeContainerInstancesRequest' },
)

export type DescribeContainerInstancesRequest = Static<
  typeof DescribeContainerInstancesRequestSchema
>

export const ServicesSchema = Type.Array(ServiceSchema, { ref: 'Services' })

export type Services = Static<typeof ServicesSchema>

export const DescribeServicesResponseSchema = Type.Object(
  {
    services: Type.Optional(
      Type.Intersect([
        ServicesSchema,
        Type.Any({ description: 'The list of services described.' }),
      ]),
    ),
    failures: Type.Optional(
      Type.Intersect([
        FailuresSchema,
        Type.Any({ description: 'Any failures associated with the call.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeServicesResponse',
    examples: [
      {
        failures: [],
        services: [
          {
            clusterArn: 'arn:aws:ecs:us-east-1:012345678910:cluster/default',
            createdAt: '2016-08-29T16:25:52.130Z',
            deploymentConfiguration: { maximumPercent: 200, minimumHealthyPercent: 100 },
            deployments: [
              {
                createdAt: '2016-08-29T16:25:52.130Z',
                desiredCount: 1,
                id: 'ecs-svc/9223370564341623665',
                pendingCount: 0,
                runningCount: 0,
                status: 'PRIMARY',
                taskDefinition: 'arn:aws:ecs:us-east-1:012345678910:task-definition/hello_world:6',
                updatedAt: '2016-08-29T16:25:52.130Z',
              },
            ],
            desiredCount: 1,
            events: [
              {
                createdAt: '2016-08-29T16:25:58.520Z',
                id: '38c285e5-d335-4b68-8b15-e46dedc8e88d',
                message:
                  '(service ecs-simple-service) was unable to place a task because no container instance met all of its requirements. The closest matching (container-instance 3f4de1c5-ffdd-4954-af7e-75b4be0c8841) is already using a port required by your task. For more information, see the Troubleshooting section of the Amazon ECS Developer Guide.',
              },
            ],
            loadBalancers: [],
            pendingCount: 0,
            runningCount: 0,
            serviceArn: 'arn:aws:ecs:us-east-1:012345678910:service/ecs-simple-service',
            serviceName: 'ecs-simple-service',
            status: 'ACTIVE',
            taskDefinition: 'arn:aws:ecs:us-east-1:012345678910:task-definition/hello_world:6',
          },
        ],
      },
    ],
  },
)

export type DescribeServicesResponse = Static<typeof DescribeServicesResponseSchema>

export const ServiceFieldSchema = Type.Literal('TAGS', { ref: 'ServiceField' })

export type ServiceField = Static<typeof ServiceFieldSchema>

export const ServiceFieldListSchema = Type.Array(ServiceFieldSchema, { ref: 'ServiceFieldList' })

export type ServiceFieldList = Static<typeof ServiceFieldListSchema>

export const DescribeServicesRequestSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The short name or full Amazon Resource Name (ARN)the cluster that hosts the service to describe. If you do not specify a cluster, the default cluster is assumed. This parameter is required if the service or services you are describing were launched in any cluster other than the default cluster.',
        }),
      ]),
    ),
    services: Type.Intersect([
      StringListSchema,
      Type.Any({
        description:
          'A list of services to describe. You may specify up to 10 services to describe in a single operation.',
      }),
    ]),
    include: Type.Optional(
      Type.Intersect([
        ServiceFieldListSchema,
        Type.Any({
          description:
            "Determines whether you want to see the resource tags for the service. If <code>TAGS</code> is specified, the tags are included in the response. If this field is omitted, tags aren't included in the response.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeServicesRequest' },
)

export type DescribeServicesRequest = Static<typeof DescribeServicesRequestSchema>

export const DescribeTaskDefinitionResponseSchema = Type.Object(
  {
    taskDefinition: Type.Optional(
      Type.Intersect([
        TaskDefinitionSchema,
        Type.Any({ description: 'The full task definition description.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            "<p>The metadata that's applied to the task definition to help you categorize and organize them. Each tag consists of a key and an optional value. You define both.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeTaskDefinitionResponse',
    examples: [
      {
        taskDefinition: {
          containerDefinitions: [
            {
              name: 'wordpress',
              cpu: 10,
              environment: [],
              essential: true,
              image: 'wordpress',
              links: ['mysql'],
              memory: 500,
              mountPoints: [],
              portMappings: [{ containerPort: 80, hostPort: 80 }],
              volumesFrom: [],
            },
            {
              name: 'mysql',
              cpu: 10,
              environment: [{ name: 'MYSQL_ROOT_PASSWORD', value: 'password' }],
              essential: true,
              image: 'mysql',
              memory: 500,
              mountPoints: [],
              portMappings: [],
              volumesFrom: [],
            },
          ],
          family: 'hello_world',
          revision: 8,
          taskDefinitionArn: 'arn:aws:ecs:us-east-1:<aws_account_id>:task-definition/hello_world:8',
          volumes: [],
        },
      },
    ],
  },
)

export type DescribeTaskDefinitionResponse = Static<typeof DescribeTaskDefinitionResponseSchema>

export const TaskDefinitionFieldSchema = Type.Literal('TAGS', { ref: 'TaskDefinitionField' })

export type TaskDefinitionField = Static<typeof TaskDefinitionFieldSchema>

export const TaskDefinitionFieldListSchema = Type.Array(TaskDefinitionFieldSchema, {
  ref: 'TaskDefinitionFieldList',
})

export type TaskDefinitionFieldList = Static<typeof TaskDefinitionFieldListSchema>

export const DescribeTaskDefinitionRequestSchema = Type.Object(
  {
    taskDefinition: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The <code>family</code> for the latest <code>ACTIVE</code> revision, <code>family</code> and <code>revision</code> (<code>family:revision</code>) for a specific revision in the family, or full Amazon Resource Name (ARN) of the task definition to describe.',
      }),
    ]),
    include: Type.Optional(
      Type.Intersect([
        TaskDefinitionFieldListSchema,
        Type.Any({
          description:
            "Determines whether to see the resource tags for the task definition. If <code>TAGS</code> is specified, the tags are included in the response. If this field is omitted, tags aren't included in the response.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeTaskDefinitionRequest' },
)

export type DescribeTaskDefinitionRequest = Static<typeof DescribeTaskDefinitionRequestSchema>

export const DescribeTaskSetsResponseSchema = Type.Object(
  {
    taskSets: Type.Optional(
      Type.Intersect([
        TaskSetsSchema,
        Type.Any({ description: 'The list of task sets described.' }),
      ]),
    ),
    failures: Type.Optional(
      Type.Intersect([
        FailuresSchema,
        Type.Any({ description: 'Any failures associated with the call.' }),
      ]),
    ),
  },
  { ref: 'DescribeTaskSetsResponse' },
)

export type DescribeTaskSetsResponse = Static<typeof DescribeTaskSetsResponseSchema>

export const TaskSetFieldSchema = Type.Literal('TAGS', { ref: 'TaskSetField' })

export type TaskSetField = Static<typeof TaskSetFieldSchema>

export const TaskSetFieldListSchema = Type.Array(TaskSetFieldSchema, { ref: 'TaskSetFieldList' })

export type TaskSetFieldList = Static<typeof TaskSetFieldListSchema>

export const DescribeTaskSetsRequestSchema = Type.Object(
  {
    cluster: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service that the task sets exist in.',
      }),
    ]),
    service: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The short name or full Amazon Resource Name (ARN) of the service that the task sets exist in.',
      }),
    ]),
    taskSets: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description: 'The ID or full Amazon Resource Name (ARN) of task sets to describe.',
        }),
      ]),
    ),
    include: Type.Optional(
      Type.Intersect([
        TaskSetFieldListSchema,
        Type.Any({
          description:
            "Specifies whether to see the resource tags for the task set. If <code>TAGS</code> is specified, the tags are included in the response. If this field is omitted, tags aren't included in the response.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeTaskSetsRequest' },
)

export type DescribeTaskSetsRequest = Static<typeof DescribeTaskSetsRequestSchema>

export const ConnectivitySchema = Type.Union(
  [Type.Literal('CONNECTED'), Type.Literal('DISCONNECTED')],
  { ref: 'Connectivity' },
)

export type Connectivity = Static<typeof ConnectivitySchema>

export const NetworkBindingSchema = Type.Object(
  {
    bindIP: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The IP address that the container is bound to on the container instance.',
        }),
      ]),
    ),
    containerPort: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description: "The port number on the container that's used with the network binding.",
        }),
      ]),
    ),
    hostPort: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description: "The port number on the host that's used with the network binding.",
        }),
      ]),
    ),
    protocol: Type.Optional(
      Type.Intersect([
        TransportProtocolSchema,
        Type.Any({ description: 'The protocol used for the network binding.' }),
      ]),
    ),
    containerPortRange: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The port number range on the container that\'s bound to the dynamically mapped host port range.</p> <p>The following rules apply when you specify a <code>containerPortRange</code>:</p> <ul> <li> <p>You must use either the <code>bridge</code> network mode or the <code>awsvpc</code> network mode.</p> </li> <li> <p>This parameter is available for both the EC2 and Fargate launch types.</p> </li> <li> <p>This parameter is available for both the Linux and Windows operating systems.</p> </li> <li> <p>The container instance must have at least version 1.67.0 of the container agent and at least version 1.67.0-1 of the <code>ecs-init</code> package </p> </li> <li> <p>You can specify a maximum of 100 port ranges per container.</p> </li> <li> <p>You do not specify a <code>hostPortRange</code>. The value of the <code>hostPortRange</code> is set as follows:</p> <ul> <li> <p>For containers in a task with the <code>awsvpc</code> network mode, the <code>hostPort</code> is set to the same value as the <code>containerPort</code>. This is a static mapping strategy.</p> </li> <li> <p>For containers in a task with the <code>bridge</code> network mode, the Amazon ECS agent finds open host ports from the default ephemeral range and passes it to docker to bind them to the container ports.</p> </li> </ul> </li> <li> <p>The <code>containerPortRange</code> valid values are between 1 and 65535.</p> </li> <li> <p>A port can only be included in one port mapping per container.</p> </li> <li> <p>You cannot specify overlapping port ranges.</p> </li> <li> <p>The first port in the range must be less than last port in the range.</p> </li> <li> <p>Docker recommends that you turn off the docker-proxy in the Docker daemon config file when you have a large number of ports.</p> <p>For more information, see <a href="https://github.com/moby/moby/issues/11185"> Issue #11185</a> on the Github website.</p> <p>For information about how to turn off the docker-proxy in the Docker daemon config file, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/bootstrap_container_instance.html#bootstrap_docker_daemon">Docker daemon</a> in the <i>Amazon ECS Developer Guide</i>.</p> </li> </ul> <p>You can call <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_DescribeTasks.html"> <code>DescribeTasks</code> </a> to view the <code>hostPortRange</code> which are the host ports that are bound to the container ports.</p>',
        }),
      ]),
    ),
    hostPortRange: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The port number range on the host that's used with the network binding. This is assigned is assigned by Docker and delivered by the Amazon ECS agent.",
        }),
      ]),
    ),
  },
  {
    ref: 'NetworkBinding',
    description:
      'Details on the network bindings between a container and its host container instance. After a task reaches the <code>RUNNING</code> status, manual and automatic host and container port assignments are visible in the <code>networkBindings</code> section of <a>DescribeTasks</a> API responses.',
  },
)

export type NetworkBinding = Static<typeof NetworkBindingSchema>

export const NetworkBindingsSchema = Type.Array(NetworkBindingSchema, { ref: 'NetworkBindings' })

export type NetworkBindings = Static<typeof NetworkBindingsSchema>

export const NetworkInterfaceSchema = Type.Object(
  {
    attachmentId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The attachment ID for the network interface.' }),
      ]),
    ),
    privateIpv4Address: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The private IPv4 address for the network interface.' }),
      ]),
    ),
    ipv6Address: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The private IPv6 address for the network interface.' }),
      ]),
    ),
  },
  {
    ref: 'NetworkInterface',
    description:
      'An object representing the elastic network interface for tasks that use the <code>awsvpc</code> network mode.',
  },
)

export type NetworkInterface = Static<typeof NetworkInterfaceSchema>

export const NetworkInterfacesSchema = Type.Array(NetworkInterfaceSchema, {
  ref: 'NetworkInterfaces',
})

export type NetworkInterfaces = Static<typeof NetworkInterfacesSchema>

export const HealthStatusSchema = Type.Union(
  [Type.Literal('HEALTHY'), Type.Literal('UNHEALTHY'), Type.Literal('UNKNOWN')],
  { ref: 'HealthStatus' },
)

export type HealthStatus = Static<typeof HealthStatusSchema>

export const ManagedAgentNameSchema = Type.Literal('ExecuteCommandAgent', {
  ref: 'ManagedAgentName',
})

export type ManagedAgentName = Static<typeof ManagedAgentNameSchema>

export const ManagedAgentSchema = Type.Object(
  {
    lastStartedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The Unix timestamp for the time when the managed agent was last started.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ManagedAgentNameSchema,
        Type.Any({
          description:
            'The name of the managed agent. When the execute command feature is turned on, the managed agent name is <code>ExecuteCommandAgent</code>.',
        }),
      ]),
    ),
    reason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The reason for why the managed agent is in the state it is in.' }),
      ]),
    ),
    lastStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The last known status of the managed agent.' }),
      ]),
    ),
  },
  { ref: 'ManagedAgent', description: 'Details about the managed agent status for the container.' },
)

export type ManagedAgent = Static<typeof ManagedAgentSchema>

export const ManagedAgentsSchema = Type.Array(ManagedAgentSchema, { ref: 'ManagedAgents' })

export type ManagedAgents = Static<typeof ManagedAgentsSchema>

export const GpuIdsSchema = Type.Array(StringSchema, { ref: 'GpuIds' })

export type GpuIds = Static<typeof GpuIdsSchema>

export const ContainerSchema = Type.Object(
  {
    containerArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the container.' }),
      ]),
    ),
    taskArn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the task.' })]),
    ),
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the container.' })]),
    ),
    image: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The image used for the container.' }),
      ]),
    ),
    imageDigest: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The container image manifest digest.' }),
      ]),
    ),
    runtimeId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the Docker container.' })]),
    ),
    lastStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The last known status of the container.' }),
      ]),
    ),
    exitCode: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({ description: 'The exit code returned from the container.' }),
      ]),
    ),
    reason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A short (255 max characters) human-readable string to provide additional details about a running or stopped container.',
        }),
      ]),
    ),
    networkBindings: Type.Optional(
      Type.Intersect([
        NetworkBindingsSchema,
        Type.Any({ description: 'The network bindings associated with the container.' }),
      ]),
    ),
    networkInterfaces: Type.Optional(
      Type.Intersect([
        NetworkInterfacesSchema,
        Type.Any({ description: 'The network interfaces associated with the container.' }),
      ]),
    ),
    healthStatus: Type.Optional(
      Type.Intersect([
        HealthStatusSchema,
        Type.Any({
          description:
            "The health status of the container. If health checks aren't configured for this container in its task definition, then it reports the health status as <code>UNKNOWN</code>.",
        }),
      ]),
    ),
    managedAgents: Type.Optional(
      Type.Intersect([
        ManagedAgentsSchema,
        Type.Any({
          description:
            'The details of any Amazon ECS managed agents associated with the container.',
        }),
      ]),
    ),
    cpu: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The number of CPU units set for the container. The value is <code>0</code> if no value was specified in the container definition when the task definition was registered.',
        }),
      ]),
    ),
    memory: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The hard limit (in MiB) of memory set for the container.' }),
      ]),
    ),
    memoryReservation: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The soft limit (in MiB) of memory set for the container.' }),
      ]),
    ),
    gpuIds: Type.Optional(
      Type.Intersect([
        GpuIdsSchema,
        Type.Any({ description: 'The IDs of each GPU assigned to the container.' }),
      ]),
    ),
  },
  { ref: 'Container', description: "A Docker container that's part of a task." },
)

export type Container = Static<typeof ContainerSchema>

export const ContainersSchema = Type.Array(ContainerSchema, { ref: 'Containers' })

export type Containers = Static<typeof ContainersSchema>

export const ContainerOverrideSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the container that receives the override. This parameter is required if any override is specified.',
        }),
      ]),
    ),
    command: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'The command to send to the container that overrides the default command from the Docker image or the task definition. You must also specify a container name.',
        }),
      ]),
    ),
    environment: Type.Optional(
      Type.Intersect([
        EnvironmentVariablesSchema,
        Type.Any({
          description:
            'The environment variables to send to the container. You can add new environment variables, which are added to the container at launch, or you can override the existing environment variables from the Docker image or the task definition. You must also specify a container name.',
        }),
      ]),
    ),
    environmentFiles: Type.Optional(
      Type.Intersect([
        EnvironmentFilesSchema,
        Type.Any({
          description:
            'A list of files containing the environment variables to pass to a container, instead of the value from the container definition.',
        }),
      ]),
    ),
    cpu: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            'The number of <code>cpu</code> units reserved for the container, instead of the default value from the task definition. You must also specify a container name.',
        }),
      ]),
    ),
    memory: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            'The hard limit (in MiB) of memory to present to the container, instead of the default value from the task definition. If your container attempts to exceed the memory specified here, the container is killed. You must also specify a container name.',
        }),
      ]),
    ),
    memoryReservation: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            'The soft limit (in MiB) of memory to reserve for the container, instead of the default value from the task definition. You must also specify a container name.',
        }),
      ]),
    ),
    resourceRequirements: Type.Optional(
      Type.Intersect([
        ResourceRequirementsSchema,
        Type.Any({
          description:
            'The type and amount of a resource to assign to a container, instead of the default value from the task definition. The only supported resource is a GPU.',
        }),
      ]),
    ),
  },
  {
    ref: 'ContainerOverride',
    description:
      '<p>The overrides that are sent to a container. An empty container override can be passed in. An example of an empty container override is <code>{"containerOverrides": [ ] }</code>. If a non-empty container override is specified, the <code>name</code> parameter must be included.</p> <p>You can use Secrets Manager or Amazon Web Services Systems Manager Parameter Store to store the sensitive data. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/secrets-envvar.html">Retrieve secrets through environment variables</a> in the Amazon ECS Developer Guide.</p>',
  },
)

export type ContainerOverride = Static<typeof ContainerOverrideSchema>

export const ContainerOverridesSchema = Type.Array(ContainerOverrideSchema, {
  ref: 'ContainerOverrides',
})

export type ContainerOverrides = Static<typeof ContainerOverridesSchema>

export const InferenceAcceleratorOverrideSchema = Type.Object(
  {
    deviceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Elastic Inference accelerator device name to override for the task. This parameter must match a <code>deviceName</code> specified in the task definition.',
        }),
      ]),
    ),
    deviceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Elastic Inference accelerator type to use.' }),
      ]),
    ),
  },
  {
    ref: 'InferenceAcceleratorOverride',
    description:
      'Details on an Elastic Inference accelerator task override. This parameter is used to override the Elastic Inference accelerator specified in the task definition. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-inference.html">Working with Amazon Elastic Inference on Amazon ECS</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
  },
)

export type InferenceAcceleratorOverride = Static<typeof InferenceAcceleratorOverrideSchema>

export const InferenceAcceleratorOverridesSchema = Type.Array(InferenceAcceleratorOverrideSchema, {
  ref: 'InferenceAcceleratorOverrides',
})

export type InferenceAcceleratorOverrides = Static<typeof InferenceAcceleratorOverridesSchema>

export const TaskOverrideSchema = Type.Object(
  {
    containerOverrides: Type.Optional(
      Type.Intersect([
        ContainerOverridesSchema,
        Type.Any({ description: 'One or more container overrides that are sent to a task.' }),
      ]),
    ),
    cpu: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The CPU override for the task.' })]),
    ),
    inferenceAcceleratorOverrides: Type.Optional(
      Type.Intersect([
        InferenceAcceleratorOverridesSchema,
        Type.Any({ description: 'The Elastic Inference accelerator override for the task.' }),
      ]),
    ),
    executionRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the task execution role override for the task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_execution_IAM_role.html">Amazon ECS task execution IAM role</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    memory: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The memory override for the task.' }),
      ]),
    ),
    taskRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the role that containers in this task can assume. All containers in this task are granted the permissions that are specified in this role. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-iam-roles.html">IAM Role for Tasks</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    ephemeralStorage: Type.Optional(
      Type.Intersect([
        EphemeralStorageSchema,
        Type.Any({
          description:
            '<p>The ephemeral storage setting override for the task.</p> <note> <p>This parameter is only supported for tasks hosted on Fargate that use the following platform versions:</p> <ul> <li> <p>Linux platform version <code>1.4.0</code> or later.</p> </li> <li> <p>Windows platform version <code>1.0.0</code> or later.</p> </li> </ul> </note>',
        }),
      ]),
    ),
  },
  { ref: 'TaskOverride', description: 'The overrides that are associated with a task.' },
)

export type TaskOverride = Static<typeof TaskOverrideSchema>

export const TaskStopCodeSchema = Type.Union(
  [
    Type.Literal('TaskFailedToStart'),
    Type.Literal('EssentialContainerExited'),
    Type.Literal('UserInitiated'),
    Type.Literal('ServiceSchedulerInitiated'),
    Type.Literal('SpotInterruption'),
    Type.Literal('TerminationNotice'),
  ],
  { ref: 'TaskStopCode' },
)

export type TaskStopCode = Static<typeof TaskStopCodeSchema>

export const TaskSchema = Type.Object(
  {
    attachments: Type.Optional(
      Type.Intersect([
        AttachmentsSchema,
        Type.Any({
          description:
            "The Elastic Network Adapter that's associated with the task if the task uses the <code>awsvpc</code> network mode.",
        }),
      ]),
    ),
    attributes: Type.Optional(
      Type.Intersect([AttributesSchema, Type.Any({ description: 'The attributes of the task' })]),
    ),
    availabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Availability Zone for the task.' }),
      ]),
    ),
    capacityProviderName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The capacity provider that's associated with the task." }),
      ]),
    ),
    clusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the cluster that hosts the task.' }),
      ]),
    ),
    connectivity: Type.Optional(
      Type.Intersect([
        ConnectivitySchema,
        Type.Any({ description: 'The connectivity status of a task.' }),
      ]),
    ),
    connectivityAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The Unix timestamp for the time when the task last went into <code>CONNECTED</code> status.',
        }),
      ]),
    ),
    containerInstanceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the container instances that host the task.' }),
      ]),
    ),
    containers: Type.Optional(
      Type.Intersect([
        ContainersSchema,
        Type.Any({ description: "The containers that's associated with the task." }),
      ]),
    ),
    cpu: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The number of CPU units used by the task as expressed in a task definition. It can be expressed as an integer using CPU units (for example, <code>1024</code>). It can also be expressed as a string using vCPUs (for example, <code>1 vCPU</code> or <code>1 vcpu</code>). String values are converted to an integer that indicates the CPU units when the task definition is registered.</p> <p>If you use the EC2 launch type, this field is optional. Supported values are between <code>128</code> CPU units (<code>0.125</code> vCPUs) and <code>10240</code> CPU units (<code>10</code> vCPUs).</p> <p>If you use the Fargate launch type, this field is required. You must use one of the following values. These values determine the range of supported values for the <code>memory</code> parameter:</p> <p>The CPU units cannot be less than 1 vCPU when you use Windows containers on Fargate.</p> <ul> <li> <p>256 (.25 vCPU) - Available <code>memory</code> values: 512 (0.5 GB), 1024 (1 GB), 2048 (2 GB)</p> </li> <li> <p>512 (.5 vCPU) - Available <code>memory</code> values: 1024 (1 GB), 2048 (2 GB), 3072 (3 GB), 4096 (4 GB)</p> </li> <li> <p>1024 (1 vCPU) - Available <code>memory</code> values: 2048 (2 GB), 3072 (3 GB), 4096 (4 GB), 5120 (5 GB), 6144 (6 GB), 7168 (7 GB), 8192 (8 GB)</p> </li> <li> <p>2048 (2 vCPU) - Available <code>memory</code> values: 4096 (4 GB) and 16384 (16 GB) in increments of 1024 (1 GB)</p> </li> <li> <p>4096 (4 vCPU) - Available <code>memory</code> values: 8192 (8 GB) and 30720 (30 GB) in increments of 1024 (1 GB)</p> </li> <li> <p>8192 (8 vCPU) - Available <code>memory</code> values: 16 GB and 60 GB in 4 GB increments</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> <li> <p>16384 (16vCPU) - Available <code>memory</code> values: 32GB and 120 GB in 8 GB increments</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> </ul>',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The Unix timestamp for the time when the task was created. More specifically, it's for the time when the task entered the <code>PENDING</code> state.",
        }),
      ]),
    ),
    desiredStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The desired status of the task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-lifecycle.html">Task Lifecycle</a>.',
        }),
      ]),
    ),
    enableExecuteCommand: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Determines whether execute command functionality is turned on for this task. If <code>true</code>, execute command functionality is turned on all the containers in the task.',
        }),
      ]),
    ),
    executionStoppedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The Unix timestamp for the time when the task execution stopped.',
        }),
      ]),
    ),
    group: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The name of the task group that's associated with the task." }),
      ]),
    ),
    healthStatus: Type.Optional(
      Type.Intersect([
        HealthStatusSchema,
        Type.Any({
          description:
            "<p>The health status for the task. It's determined by the health of the essential containers in the task. If all essential containers in the task are reporting as <code>HEALTHY</code>, the task status also reports as <code>HEALTHY</code>. If any essential containers in the task are reporting as <code>UNHEALTHY</code> or <code>UNKNOWN</code>, the task status also reports as <code>UNHEALTHY</code> or <code>UNKNOWN</code>.</p> <note> <p>The Amazon ECS container agent doesn't monitor or report on Docker health checks that are embedded in a container image and not specified in the container definition. For example, this includes those specified in a parent image or from the image's Dockerfile. Health check parameters that are specified in a container definition override any Docker health checks that are found in the container image.</p> </note>",
        }),
      ]),
    ),
    inferenceAccelerators: Type.Optional(
      Type.Intersect([
        InferenceAcceleratorsSchema,
        Type.Any({
          description: "The Elastic Inference accelerator that's associated with the task.",
        }),
      ]),
    ),
    lastStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The last known status for the task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-lifecycle.html">Task Lifecycle</a>.',
        }),
      ]),
    ),
    launchType: Type.Optional(
      Type.Intersect([
        LaunchTypeSchema,
        Type.Any({
          description:
            'The infrastructure where your task runs on. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html">Amazon ECS launch types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    memory: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The amount of memory (in MiB) that the task uses as expressed in a task definition. It can be expressed as an integer using MiB (for example, <code>1024</code>). If it's expressed as a string using GB (for example, <code>1GB</code> or <code>1 GB</code>), it's converted to an integer indicating the MiB when the task definition is registered.</p> <p>If you use the EC2 launch type, this field is optional.</p> <p>If you use the Fargate launch type, this field is required. You must use one of the following values. The value that you choose determines the range of supported values for the <code>cpu</code> parameter.</p> <ul> <li> <p>512 (0.5 GB), 1024 (1 GB), 2048 (2 GB) - Available <code>cpu</code> values: 256 (.25 vCPU)</p> </li> <li> <p>1024 (1 GB), 2048 (2 GB), 3072 (3 GB), 4096 (4 GB) - Available <code>cpu</code> values: 512 (.5 vCPU)</p> </li> <li> <p>2048 (2 GB), 3072 (3 GB), 4096 (4 GB), 5120 (5 GB), 6144 (6 GB), 7168 (7 GB), 8192 (8 GB) - Available <code>cpu</code> values: 1024 (1 vCPU)</p> </li> <li> <p>Between 4096 (4 GB) and 16384 (16 GB) in increments of 1024 (1 GB) - Available <code>cpu</code> values: 2048 (2 vCPU)</p> </li> <li> <p>Between 8192 (8 GB) and 30720 (30 GB) in increments of 1024 (1 GB) - Available <code>cpu</code> values: 4096 (4 vCPU)</p> </li> <li> <p>Between 16 GB and 60 GB in 4 GB increments - Available <code>cpu</code> values: 8192 (8 vCPU)</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> <li> <p>Between 32GB and 120 GB in 8 GB increments - Available <code>cpu</code> values: 16384 (16 vCPU)</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> </ul>",
        }),
      ]),
    ),
    overrides: Type.Optional(
      Type.Intersect([
        TaskOverrideSchema,
        Type.Any({ description: 'One or more container overrides.' }),
      ]),
    ),
    platformVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The platform version where your task runs on. A platform version is only specified for tasks that use the Fargate launch type. If you didn\'t specify one, the <code>LATEST</code> platform version is used. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate Platform Versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    platformFamily: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The operating system that your tasks are running on. A platform family is specified only for tasks that use the Fargate launch type. </p> <p> All tasks that run as part of this service must use the same <code>platformFamily</code> value as the service (for example, <code>LINUX.</code>).</p>',
        }),
      ]),
    ),
    pullStartedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The Unix timestamp for the time when the container image pull began.',
        }),
      ]),
    ),
    pullStoppedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The Unix timestamp for the time when the container image pull completed.',
        }),
      ]),
    ),
    startedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The Unix timestamp for the time when the task started. More specifically, it's for the time when the task transitioned from the <code>PENDING</code> state to the <code>RUNNING</code> state.",
        }),
      ]),
    ),
    startedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The tag specified when a task is started. If an Amazon ECS service started the task, the <code>startedBy</code> parameter contains the deployment ID of that service.',
        }),
      ]),
    ),
    stopCode: Type.Optional(
      Type.Intersect([
        TaskStopCodeSchema,
        Type.Any({
          description:
            '<p>The stop code indicating why a task was stopped. The <code>stoppedReason</code> might contain additional details. </p> <p>For more information about stop code, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/userguide/stopped-task-error-codes.html">Stopped tasks error codes</a> in the <i>Amazon ECS User Guide</i>.</p> <p>The following are valid values:</p> <ul> <li> <p> <code>TaskFailedToStart</code> </p> </li> <li> <p> <code>EssentialContainerExited</code> </p> </li> <li> <p> <code>UserInitiated</code> </p> </li> <li> <p> <code>TerminationNotice</code> </p> </li> <li> <p> <code>ServiceSchedulerInitiated</code> </p> </li> <li> <p> <code>SpotInterruption</code> </p> </li> </ul>',
        }),
      ]),
    ),
    stoppedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The Unix timestamp for the time when the task was stopped. More specifically, it's for the time when the task transitioned from the <code>RUNNING</code> state to the <code>STOPPED</code> state.",
        }),
      ]),
    ),
    stoppedReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The reason that the task was stopped.' }),
      ]),
    ),
    stoppingAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The Unix timestamp for the time when the task stops. More specifically, it's for the time when the task transitions from the <code>RUNNING</code> state to <code>STOPPING</code>.",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>The metadata that you apply to the task to help you categorize and organize the task. Each tag consists of a key and an optional value. You define both the key and value.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
        }),
      ]),
    ),
    taskArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the task.' }),
      ]),
    ),
    taskDefinitionArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the task definition that creates the task.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The version counter for the task. Every time a task experiences a change that starts a CloudWatch event, the version counter is incremented. If you replicate your Amazon ECS task state with CloudWatch Events, you can compare the version of a task reported by the Amazon ECS API actions with the version reported in CloudWatch Events for the task (inside the <code>detail</code> object) to verify that the version in your event stream is current.',
        }),
      ]),
    ),
    ephemeralStorage: Type.Optional(
      Type.Intersect([
        EphemeralStorageSchema,
        Type.Any({ description: 'The ephemeral storage settings for the task.' }),
      ]),
    ),
  },
  { ref: 'Task', description: 'Details on a task in a cluster.' },
)

export type Task = Static<typeof TaskSchema>

export const TasksSchema = Type.Array(TaskSchema, { ref: 'Tasks' })

export type Tasks = Static<typeof TasksSchema>

export const DescribeTasksResponseSchema = Type.Object(
  {
    tasks: Type.Optional(
      Type.Intersect([TasksSchema, Type.Any({ description: 'The list of tasks.' })]),
    ),
    failures: Type.Optional(
      Type.Intersect([
        FailuresSchema,
        Type.Any({ description: 'Any failures associated with the call.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeTasksResponse',
    examples: [
      {
        failures: [],
        tasks: [
          {
            clusterArn: 'arn:aws:ecs:<region>:<aws_account_id>:cluster/default',
            containerInstanceArn:
              'arn:aws:ecs:<region>:<aws_account_id>:container-instance/18f9eda5-27d7-4c19-b133-45adc516e8fb',
            containers: [
              {
                name: 'ecs-demo',
                containerArn:
                  'arn:aws:ecs:<region>:<aws_account_id>:container/7c01765b-c588-45b3-8290-4ba38bd6c5a6',
                lastStatus: 'RUNNING',
                networkBindings: [{ bindIP: '0.0.0.0', containerPort: 80, hostPort: 80 }],
                taskArn:
                  'arn:aws:ecs:<region>:<aws_account_id>:task/c5cba4eb-5dad-405e-96db-71ef8eefe6a8',
              },
            ],
            desiredStatus: 'RUNNING',
            lastStatus: 'RUNNING',
            overrides: { containerOverrides: [{ name: 'ecs-demo' }] },
            startedBy: 'ecs-svc/9223370608528463088',
            taskArn:
              'arn:aws:ecs:<region>:<aws_account_id>:task/c5cba4eb-5dad-405e-96db-71ef8eefe6a8',
            taskDefinitionArn:
              'arn:aws:ecs:<region>:<aws_account_id>:task-definition/amazon-ecs-sample:1',
          },
        ],
      },
    ],
  },
)

export type DescribeTasksResponse = Static<typeof DescribeTasksResponseSchema>

export const TaskFieldSchema = Type.Literal('TAGS', { ref: 'TaskField' })

export type TaskField = Static<typeof TaskFieldSchema>

export const TaskFieldListSchema = Type.Array(TaskFieldSchema, { ref: 'TaskFieldList' })

export type TaskFieldList = Static<typeof TaskFieldListSchema>

export const DescribeTasksRequestSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the task or tasks to describe. If you do not specify a cluster, the default cluster is assumed. This parameter is required if the task or tasks you are describing were launched in any cluster other than the default cluster.',
        }),
      ]),
    ),
    tasks: Type.Intersect([
      StringListSchema,
      Type.Any({ description: 'A list of up to 100 task IDs or full ARN entries.' }),
    ]),
    include: Type.Optional(
      Type.Intersect([
        TaskFieldListSchema,
        Type.Any({
          description:
            "Specifies whether you want to see the resource tags for the task. If <code>TAGS</code> is specified, the tags are included in the response. If this field is omitted, tags aren't included in the response.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeTasksRequest' },
)

export type DescribeTasksRequest = Static<typeof DescribeTasksRequestSchema>

export const DiscoverPollEndpointResponseSchema = Type.Object(
  {
    endpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The endpoint for the Amazon ECS agent to poll.' }),
      ]),
    ),
    telemetryEndpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The telemetry endpoint for the Amazon ECS agent.' }),
      ]),
    ),
    serviceConnectEndpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The endpoint for the Amazon ECS agent to poll for Service Connect configuration. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'DiscoverPollEndpointResponse' },
)

export type DiscoverPollEndpointResponse = Static<typeof DiscoverPollEndpointResponseSchema>

export const DiscoverPollEndpointRequestSchema = Type.Object(
  {
    containerInstance: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The container instance ID or full ARN of the container instance. For more information about the ARN format, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-account-settings.html#ecs-resource-ids">Amazon Resource Name (ARN)</a> in the <i>Amazon ECS Developer Guide</i>.',
        }),
      ]),
    ),
    cluster: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The short name or full Amazon Resource Name (ARN) of the cluster that the container instance belongs to.',
        }),
      ]),
    ),
  },
  { ref: 'DiscoverPollEndpointRequest' },
)

export type DiscoverPollEndpointRequest = Static<typeof DiscoverPollEndpointRequestSchema>

export const SensitiveStringSchema = Type.String({ ref: 'SensitiveString' })

export type SensitiveString = Static<typeof SensitiveStringSchema>

export const SessionSchema = Type.Object(
  {
    sessionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the execute command session.' }),
      ]),
    ),
    streamUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A URL to the managed agent on the container that the SSM Session Manager client uses to send commands and receive output from the container.',
        }),
      ]),
    ),
    tokenValue: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({
          description:
            "An encrypted token value containing session and caller information. It's used to authenticate the connection to the container.",
        }),
      ]),
    ),
  },
  { ref: 'Session', description: 'The details for the execute command session.' },
)

export type Session = Static<typeof SessionSchema>

export const ExecuteCommandResponseSchema = Type.Object(
  {
    clusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the cluster.' }),
      ]),
    ),
    containerArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the container.' }),
      ]),
    ),
    containerName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the container.' })]),
    ),
    interactive: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Determines whether the execute command session is running in interactive mode. Amazon ECS only supports initiating interactive sessions, so you must specify <code>true</code> for this value.',
        }),
      ]),
    ),
    session: Type.Optional(
      Type.Intersect([
        SessionSchema,
        Type.Any({
          description:
            'The details of the SSM session that was created for this instance of execute-command.',
        }),
      ]),
    ),
    taskArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the task.' }),
      ]),
    ),
  },
  { ref: 'ExecuteCommandResponse' },
)

export type ExecuteCommandResponse = Static<typeof ExecuteCommandResponseSchema>

export const ExecuteCommandRequestSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) or short name of the cluster the task is running in. If you do not specify a cluster, the default cluster is assumed.',
        }),
      ]),
    ),
    container: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the container to execute the command on. A container name only needs to be specified for tasks containing multiple containers.',
        }),
      ]),
    ),
    command: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The command to run on the container.' }),
    ]),
    interactive: Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Use this flag to run your command in interactive mode.' }),
    ]),
    task: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) or ID of the task the container is part of.',
      }),
    ]),
  },
  { ref: 'ExecuteCommandRequest' },
)

export type ExecuteCommandRequest = Static<typeof ExecuteCommandRequestSchema>

export const TargetNotConnectedExceptionSchema = Type.Any({ ref: 'TargetNotConnectedException' })

export type TargetNotConnectedException = Static<typeof TargetNotConnectedExceptionSchema>

export const ProtectedTaskSchema = Type.Object(
  {
    taskArn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The task ARN.' })]),
    ),
    protectionEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'The protection status of the task. If scale-in protection is on for a task, the value is <code>true</code>. Otherwise, it is <code>false</code>.',
        }),
      ]),
    ),
    expirationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The epoch time when protection for the task will expire.' }),
      ]),
    ),
  },
  {
    ref: 'ProtectedTask',
    description:
      'An object representing the protection status details for a task. You can set the protection status with the <a>UpdateTaskProtection</a> API and get the status of tasks with the <a>GetTaskProtection</a> API.',
  },
)

export type ProtectedTask = Static<typeof ProtectedTaskSchema>

export const ProtectedTasksSchema = Type.Array(ProtectedTaskSchema, { ref: 'ProtectedTasks' })

export type ProtectedTasks = Static<typeof ProtectedTasksSchema>

export const GetTaskProtectionResponseSchema = Type.Object(
  {
    protectedTasks: Type.Optional(
      Type.Intersect([
        ProtectedTasksSchema,
        Type.Any({
          description:
            '<p>A list of tasks with the following information.</p> <ul> <li> <p> <code>taskArn</code>: The task ARN.</p> </li> <li> <p> <code>protectionEnabled</code>: The protection status of the task. If scale-in protection is turned on for a task, the value is <code>true</code>. Otherwise, it is <code>false</code>.</p> </li> <li> <p> <code>expirationDate</code>: The epoch time when protection for the task will expire.</p> </li> </ul>',
        }),
      ]),
    ),
    failures: Type.Optional(
      Type.Intersect([
        FailuresSchema,
        Type.Any({ description: 'Any failures associated with the call.' }),
      ]),
    ),
  },
  {
    ref: 'GetTaskProtectionResponse',
    examples: [
      {
        failures: [],
        protectedTasks: [
          {
            expirationDate: '2022-11-02T06:56:32.553Z',
            protectionEnabled: true,
            taskArn: 'arn:aws:ecs:us-west-2:012345678910:task/b8b1cf532d0e46ba8d44a40d1de16772',
          },
        ],
      },
    ],
  },
)

export type GetTaskProtectionResponse = Static<typeof GetTaskProtectionResponseSchema>

export const GetTaskProtectionRequestSchema = Type.Object(
  {
    cluster: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service that the task sets exist in.',
      }),
    ]),
    tasks: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'A list of up to 100 task IDs or full ARN entries.' }),
      ]),
    ),
  },
  { ref: 'GetTaskProtectionRequest' },
)

export type GetTaskProtectionRequest = Static<typeof GetTaskProtectionRequestSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const SettingsSchema = Type.Array(SettingSchema, { ref: 'Settings' })

export type Settings = Static<typeof SettingsSchema>

export const ListAccountSettingsResponseSchema = Type.Object(
  {
    settings: Type.Optional(
      Type.Intersect([
        SettingsSchema,
        Type.Any({ description: 'The account settings for the resource.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListAccountSettings</code> request. When the results of a <code>ListAccountSettings</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListAccountSettingsResponse',
    examples: [
      {
        settings: [
          {
            name: 'containerInstanceLongArnFormat',
            value: 'disabled',
            principalArn: 'arn:aws:iam::<aws_account_id>:user/principalName',
          },
          {
            name: 'serviceLongArnFormat',
            value: 'enabled',
            principalArn: 'arn:aws:iam::<aws_account_id>:user/principalName',
          },
          {
            name: 'taskLongArnFormat',
            value: 'disabled',
            principalArn: 'arn:aws:iam::<aws_account_id>:user/principalName',
          },
        ],
      },
    ],
  },
)

export type ListAccountSettingsResponse = Static<typeof ListAccountSettingsResponseSchema>

export const ListAccountSettingsRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        SettingNameSchema,
        Type.Any({
          description: 'The name of the account setting you want to list the settings for.',
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The value of the account settings to filter results with. You must also specify an account setting name to use this parameter.',
        }),
      ]),
    ),
    principalArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The ARN of the principal, which can be a user, role, or the root user. If this field is omitted, the account settings are listed only for the authenticated user.</p> <note> <p>Federated users assume the account setting of the root user and can't have explicit account settings set for them.</p> </note>",
        }),
      ]),
    ),
    effectiveSettings: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Determines whether to return the effective settings. If <code>true</code>, the account settings for the root user or the default setting for the <code>principalArn</code> are returned. If <code>false</code>, the account settings for the <code>principalArn</code> are returned if they're set. Otherwise, no account settings are returned.",
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The <code>nextToken</code> value returned from a <code>ListAccountSettings</code> request indicating that more results are available to fulfill the request and further calls will be needed. If <code>maxResults</code> was provided, it's possible the number of results to be fewer than <code>maxResults</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The maximum number of account setting results returned by <code>ListAccountSettings</code> in paginated output. When this parameter is used, <code>ListAccountSettings</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListAccountSettings</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 10. If this parameter isn't used, then <code>ListAccountSettings</code> returns up to 10 results and a <code>nextToken</code> value if applicable.",
        }),
      ]),
    ),
  },
  { ref: 'ListAccountSettingsRequest' },
)

export type ListAccountSettingsRequest = Static<typeof ListAccountSettingsRequestSchema>

export const ListAttributesResponseSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Intersect([
        AttributesSchema,
        Type.Any({
          description: 'A list of attribute objects that meet the criteria of the request.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListAttributes</code> request. When the results of a <code>ListAttributes</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListAttributesResponse' },
)

export type ListAttributesResponse = Static<typeof ListAttributesResponseSchema>

export const ListAttributesRequestSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The short name or full Amazon Resource Name (ARN) of the cluster to list attributes. If you do not specify a cluster, the default cluster is assumed.',
        }),
      ]),
    ),
    targetType: Type.Intersect([
      TargetTypeSchema,
      Type.Any({ description: 'The type of the target to list attributes with.' }),
    ]),
    attributeName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the attribute to filter the results with. ' }),
      ]),
    ),
    attributeValue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The value of the attribute to filter results with. You must also specify an attribute name to use this parameter.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The <code>nextToken</code> value returned from a <code>ListAttributes</code> request indicating that more results are available to fulfill the request and further calls are needed. If <code>maxResults</code> was provided, it's possible the number of results to be fewer than <code>maxResults</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            "The maximum number of cluster results that <code>ListAttributes</code> returned in paginated output. When this parameter is used, <code>ListAttributes</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListAttributes</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>ListAttributes</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
        }),
      ]),
    ),
  },
  { ref: 'ListAttributesRequest' },
)

export type ListAttributesRequest = Static<typeof ListAttributesRequestSchema>

export const ListClustersResponseSchema = Type.Object(
  {
    clusterArns: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            "The list of full Amazon Resource Name (ARN) entries for each cluster that's associated with your account.",
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListClusters</code> request. When the results of a <code>ListClusters</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListClustersResponse',
    examples: [
      {
        clusterArns: [
          'arn:aws:ecs:us-east-1:<aws_account_id>:cluster/test',
          'arn:aws:ecs:us-east-1:<aws_account_id>:cluster/default',
        ],
      },
    ],
  },
)

export type ListClustersResponse = Static<typeof ListClustersResponseSchema>

export const ListClustersRequestSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The <code>nextToken</code> value returned from a <code>ListClusters</code> request indicating that more results are available to fulfill the request and further calls are needed. If <code>maxResults</code> was provided, it's possible the number of results to be fewer than <code>maxResults</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            "The maximum number of cluster results that <code>ListClusters</code> returned in paginated output. When this parameter is used, <code>ListClusters</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListClusters</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>ListClusters</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
        }),
      ]),
    ),
  },
  { ref: 'ListClustersRequest' },
)

export type ListClustersRequest = Static<typeof ListClustersRequestSchema>

export const ListContainerInstancesResponseSchema = Type.Object(
  {
    containerInstanceArns: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'The list of container instances with full ARN entries for each container instance associated with the specified cluster.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListContainerInstances</code> request. When the results of a <code>ListContainerInstances</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListContainerInstancesResponse',
    examples: [
      {
        containerInstanceArns: [
          'arn:aws:ecs:us-east-1:<aws_account_id>:container-instance/f6bbb147-5370-4ace-8c73-c7181ded911f',
          'arn:aws:ecs:us-east-1:<aws_account_id>:container-instance/ffe3d344-77e2-476c-a4d0-bf560ad50acb',
        ],
      },
    ],
  },
)

export type ListContainerInstancesResponse = Static<typeof ListContainerInstancesResponseSchema>

export const ContainerInstanceStatusSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('DRAINING'),
    Type.Literal('REGISTERING'),
    Type.Literal('DEREGISTERING'),
    Type.Literal('REGISTRATION_FAILED'),
  ],
  { ref: 'ContainerInstanceStatus' },
)

export type ContainerInstanceStatus = Static<typeof ContainerInstanceStatusSchema>

export const ListContainerInstancesRequestSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the container instances to list. If you do not specify a cluster, the default cluster is assumed.',
        }),
      ]),
    ),
    filter: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'You can filter the results of a <code>ListContainerInstances</code> operation with cluster query language statements. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-query-language.html">Cluster Query Language</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The <code>nextToken</code> value returned from a <code>ListContainerInstances</code> request indicating that more results are available to fulfill the request and further calls are needed. If <code>maxResults</code> was provided, it's possible the number of results to be fewer than <code>maxResults</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            "The maximum number of container instance results that <code>ListContainerInstances</code> returned in paginated output. When this parameter is used, <code>ListContainerInstances</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListContainerInstances</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>ListContainerInstances</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ContainerInstanceStatusSchema,
        Type.Any({
          description:
            "Filters the container instances by status. For example, if you specify the <code>DRAINING</code> status, the results include only container instances that have been set to <code>DRAINING</code> using <a>UpdateContainerInstancesState</a>. If you don't specify this parameter, the default is to include container instances set to all states other than <code>INACTIVE</code>.",
        }),
      ]),
    ),
  },
  { ref: 'ListContainerInstancesRequest' },
)

export type ListContainerInstancesRequest = Static<typeof ListContainerInstancesRequestSchema>

export const ListServicesResponseSchema = Type.Object(
  {
    serviceArns: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            "The list of full ARN entries for each service that's associated with the specified cluster.",
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListServices</code> request. When the results of a <code>ListServices</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListServicesResponse',
    examples: [{ serviceArns: ['arn:aws:ecs:us-east-1:012345678910:service/my-http-service'] }],
  },
)

export type ListServicesResponse = Static<typeof ListServicesResponseSchema>

export const ListServicesRequestSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The short name or full Amazon Resource Name (ARN) of the cluster to use when filtering the <code>ListServices</code> results. If you do not specify a cluster, the default cluster is assumed.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The <code>nextToken</code> value returned from a <code>ListServices</code> request indicating that more results are available to fulfill the request and further calls will be needed. If <code>maxResults</code> was provided, it is possible the number of results to be fewer than <code>maxResults</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            "The maximum number of service results that <code>ListServices</code> returned in paginated output. When this parameter is used, <code>ListServices</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListServices</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>ListServices</code> returns up to 10 results and a <code>nextToken</code> value if applicable.",
        }),
      ]),
    ),
    launchType: Type.Optional(
      Type.Intersect([
        LaunchTypeSchema,
        Type.Any({
          description:
            'The launch type to use when filtering the <code>ListServices</code> results.',
        }),
      ]),
    ),
    schedulingStrategy: Type.Optional(
      Type.Intersect([
        SchedulingStrategySchema,
        Type.Any({
          description:
            'The scheduling strategy to use when filtering the <code>ListServices</code> results.',
        }),
      ]),
    ),
  },
  { ref: 'ListServicesRequest' },
)

export type ListServicesRequest = Static<typeof ListServicesRequestSchema>

export const ListServicesByNamespaceResponseSchema = Type.Object(
  {
    serviceArns: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            "The list of full ARN entries for each service that's associated with the specified namespace.",
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListServicesByNamespace</code> request. When the results of a <code>ListServicesByNamespace</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. When there are no more results to return, this value is <code>null</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ListServicesByNamespaceResponse' },
)

export type ListServicesByNamespaceResponse = Static<typeof ListServicesByNamespaceResponseSchema>

export const ListServicesByNamespaceRequestSchema = Type.Object(
  {
    namespace: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The namespace name or full Amazon Resource Name (ARN) of the Cloud Map namespace to list the services in.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The <code>nextToken</code> value that's returned from a <code>ListServicesByNamespace</code> request. It indicates that more results are available to fulfill the request and further calls are needed. If <code>maxResults</code> is returned, it is possible the number of results is less than <code>maxResults</code>.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            "The maximum number of service results that <code>ListServicesByNamespace</code> returns in paginated output. When this parameter is used, <code>ListServicesByNamespace</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListServicesByNamespace</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>ListServicesByNamespace</code> returns up to 10 results and a <code>nextToken</code> value if applicable.",
        }),
      ]),
    ),
  },
  { ref: 'ListServicesByNamespaceRequest' },
)

export type ListServicesByNamespaceRequest = Static<typeof ListServicesByNamespaceRequestSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'The tags for the resource.' })]),
    ),
  },
  { ref: 'ListTagsForResourceResponse', examples: [{ tags: [{ key: 'team', value: 'dev' }] }] },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) that identifies the resource to list the tags for. Currently, the supported resources are Amazon ECS tasks, services, task definitions, clusters, and container instances.',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ListTaskDefinitionFamiliesResponseSchema = Type.Object(
  {
    families: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'The list of task definition family names that match the <code>ListTaskDefinitionFamilies</code> request.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListTaskDefinitionFamilies</code> request. When the results of a <code>ListTaskDefinitionFamilies</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListTaskDefinitionFamiliesResponse',
    examples: [{ families: ['hpcc', 'hpcc-c4-8xlarge'] }],
  },
)

export type ListTaskDefinitionFamiliesResponse = Static<
  typeof ListTaskDefinitionFamiliesResponseSchema
>

export const TaskDefinitionFamilyStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('INACTIVE'), Type.Literal('ALL')],
  { ref: 'TaskDefinitionFamilyStatus' },
)

export type TaskDefinitionFamilyStatus = Static<typeof TaskDefinitionFamilyStatusSchema>

export const ListTaskDefinitionFamiliesRequestSchema = Type.Object(
  {
    familyPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The <code>familyPrefix</code> is a string that's used to filter the results of <code>ListTaskDefinitionFamilies</code>. If you specify a <code>familyPrefix</code>, only task definition family names that begin with the <code>familyPrefix</code> string are returned.",
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        TaskDefinitionFamilyStatusSchema,
        Type.Any({
          description:
            'The task definition family status to filter the <code>ListTaskDefinitionFamilies</code> results with. By default, both <code>ACTIVE</code> and <code>INACTIVE</code> task definition families are listed. If this parameter is set to <code>ACTIVE</code>, only task definition families that have an <code>ACTIVE</code> task definition revision are returned. If this parameter is set to <code>INACTIVE</code>, only task definition families that do not have any <code>ACTIVE</code> task definition revisions are returned. If you paginate the resulting output, be sure to keep the <code>status</code> value constant in each subsequent request.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The <code>nextToken</code> value returned from a <code>ListTaskDefinitionFamilies</code> request indicating that more results are available to fulfill the request and further calls will be needed. If <code>maxResults</code> was provided, it is possible the number of results to be fewer than <code>maxResults</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            "The maximum number of task definition family results that <code>ListTaskDefinitionFamilies</code> returned in paginated output. When this parameter is used, <code>ListTaskDefinitions</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListTaskDefinitionFamilies</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>ListTaskDefinitionFamilies</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
        }),
      ]),
    ),
  },
  { ref: 'ListTaskDefinitionFamiliesRequest' },
)

export type ListTaskDefinitionFamiliesRequest = Static<
  typeof ListTaskDefinitionFamiliesRequestSchema
>

export const ListTaskDefinitionsResponseSchema = Type.Object(
  {
    taskDefinitionArns: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'The list of task definition Amazon Resource Name (ARN) entries for the <code>ListTaskDefinitions</code> request.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListTaskDefinitions</code> request. When the results of a <code>ListTaskDefinitions</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListTaskDefinitionsResponse',
    examples: [
      {
        taskDefinitionArns: [
          'arn:aws:ecs:us-east-1:<aws_account_id>:task-definition/wordpress:3',
          'arn:aws:ecs:us-east-1:<aws_account_id>:task-definition/wordpress:4',
          'arn:aws:ecs:us-east-1:<aws_account_id>:task-definition/wordpress:5',
          'arn:aws:ecs:us-east-1:<aws_account_id>:task-definition/wordpress:6',
        ],
      },
    ],
  },
)

export type ListTaskDefinitionsResponse = Static<typeof ListTaskDefinitionsResponseSchema>

export const SortOrderSchema = Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
  ref: 'SortOrder',
})

export type SortOrder = Static<typeof SortOrderSchema>

export const ListTaskDefinitionsRequestSchema = Type.Object(
  {
    familyPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The full family name to filter the <code>ListTaskDefinitions</code> results with. Specifying a <code>familyPrefix</code> limits the listed task definitions to task definition revisions that belong to that family.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        TaskDefinitionStatusSchema,
        Type.Any({
          description:
            'The task definition status to filter the <code>ListTaskDefinitions</code> results with. By default, only <code>ACTIVE</code> task definitions are listed. By setting this parameter to <code>INACTIVE</code>, you can view task definitions that are <code>INACTIVE</code> as long as an active task or service still references them. If you paginate the resulting output, be sure to keep the <code>status</code> value constant in each subsequent request.',
        }),
      ]),
    ),
    sort: Type.Optional(
      Type.Intersect([
        SortOrderSchema,
        Type.Any({
          description:
            'The order to sort the results in. Valid values are <code>ASC</code> and <code>DESC</code>. By default, (<code>ASC</code>) task definitions are listed lexicographically by family name and in ascending numerical order by revision so that the newest task definitions in a family are listed last. Setting this parameter to <code>DESC</code> reverses the sort order on family name and revision. This is so that the newest task definitions in a family are listed first.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The <code>nextToken</code> value returned from a <code>ListTaskDefinitions</code> request indicating that more results are available to fulfill the request and further calls will be needed. If <code>maxResults</code> was provided, it is possible the number of results to be fewer than <code>maxResults</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            "The maximum number of task definition results that <code>ListTaskDefinitions</code> returned in paginated output. When this parameter is used, <code>ListTaskDefinitions</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListTaskDefinitions</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>ListTaskDefinitions</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
        }),
      ]),
    ),
  },
  { ref: 'ListTaskDefinitionsRequest' },
)

export type ListTaskDefinitionsRequest = Static<typeof ListTaskDefinitionsRequestSchema>

export const ListTasksResponseSchema = Type.Object(
  {
    taskArns: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description: 'The list of task ARN entries for the <code>ListTasks</code> request.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListTasks</code> request. When the results of a <code>ListTasks</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListTasksResponse',
    examples: [
      {
        taskArns: ['arn:aws:ecs:us-east-1:012345678910:task/0cc43cdb-3bee-4407-9c26-c0e6ea5bee84'],
      },
    ],
  },
)

export type ListTasksResponse = Static<typeof ListTasksResponseSchema>

export const DesiredStatusSchema = Type.Union(
  [Type.Literal('RUNNING'), Type.Literal('PENDING'), Type.Literal('STOPPED')],
  { ref: 'DesiredStatus' },
)

export type DesiredStatus = Static<typeof DesiredStatusSchema>

export const ListTasksRequestSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The short name or full Amazon Resource Name (ARN) of the cluster to use when filtering the <code>ListTasks</code> results. If you do not specify a cluster, the default cluster is assumed.',
        }),
      ]),
    ),
    containerInstance: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The container instance ID or full ARN of the container instance to use when filtering the <code>ListTasks</code> results. Specifying a <code>containerInstance</code> limits the results to tasks that belong to that container instance.',
        }),
      ]),
    ),
    family: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the task definition family to use when filtering the <code>ListTasks</code> results. Specifying a <code>family</code> limits the results to tasks that belong to that family.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The <code>nextToken</code> value returned from a <code>ListTasks</code> request indicating that more results are available to fulfill the request and further calls will be needed. If <code>maxResults</code> was provided, it's possible the number of results to be fewer than <code>maxResults</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            "The maximum number of task results that <code>ListTasks</code> returned in paginated output. When this parameter is used, <code>ListTasks</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListTasks</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>ListTasks</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
        }),
      ]),
    ),
    startedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The <code>startedBy</code> value to filter the task results with. Specifying a <code>startedBy</code> value limits the results to tasks that were started with that value.</p> <p>When you specify <code>startedBy</code> as the filter, it must be the only filter that you use.</p>',
        }),
      ]),
    ),
    serviceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the service to use when filtering the <code>ListTasks</code> results. Specifying a <code>serviceName</code> limits the results to tasks that belong to that service.',
        }),
      ]),
    ),
    desiredStatus: Type.Optional(
      Type.Intersect([
        DesiredStatusSchema,
        Type.Any({
          description:
            "<p>The task desired status to use when filtering the <code>ListTasks</code> results. Specifying a <code>desiredStatus</code> of <code>STOPPED</code> limits the results to tasks that Amazon ECS has set the desired status to <code>STOPPED</code>. This can be useful for debugging tasks that aren't starting properly or have died or finished. The default status filter is <code>RUNNING</code>, which shows tasks that Amazon ECS has set the desired status to <code>RUNNING</code>.</p> <note> <p>Although you can filter results based on a desired status of <code>PENDING</code>, this doesn't return any results. Amazon ECS never sets the desired status of a task to that value (only a task's <code>lastStatus</code> may have a value of <code>PENDING</code>).</p> </note>",
        }),
      ]),
    ),
    launchType: Type.Optional(
      Type.Intersect([
        LaunchTypeSchema,
        Type.Any({
          description: 'The launch type to use when filtering the <code>ListTasks</code> results.',
        }),
      ]),
    ),
  },
  { ref: 'ListTasksRequest' },
)

export type ListTasksRequest = Static<typeof ListTasksRequestSchema>

export const PutAccountSettingResponseSchema = Type.Object(
  {
    setting: Type.Optional(
      Type.Intersect([
        SettingSchema,
        Type.Any({ description: 'The current account setting for a resource.' }),
      ]),
    ),
  },
  {
    ref: 'PutAccountSettingResponse',
    examples: [
      {
        setting: {
          name: 'containerInstanceLongArnFormat',
          value: 'enabled',
          principalArn: 'arn:aws:iam::<aws_account_id>:user/principalName',
        },
      },
    ],
  },
)

export type PutAccountSettingResponse = Static<typeof PutAccountSettingResponseSchema>

export const PutAccountSettingRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      SettingNameSchema,
      Type.Any({
        description:
          'The Amazon ECS resource name for which to modify the account setting. If <code>serviceLongArnFormat</code> is specified, the ARN for your Amazon ECS services is affected. If <code>taskLongArnFormat</code> is specified, the ARN and resource ID for your Amazon ECS tasks is affected. If <code>containerInstanceLongArnFormat</code> is specified, the ARN and resource ID for your Amazon ECS container instances is affected. If <code>awsvpcTrunking</code> is specified, the elastic network interface (ENI) limit for your Amazon ECS container instances is affected. If <code>containerInsights</code> is specified, the default setting for Amazon Web Services CloudWatch Container Insights for your clusters is affected. If <code>fargateFIPSMode</code> is specified, Fargate FIPS 140 compliance is affected. If <code>tagResourceAuthorization</code> is specified, the opt-in option for tagging resources on creation is affected. For information about the opt-in timeline, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-account-settings.html#tag-resources">Tagging authorization timeline</a> in the <i>Amazon ECS Developer Guide</i>.',
      }),
    ]),
    value: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The account setting value for the specified principal ARN. Accepted values are <code>enabled</code>, <code>disabled</code>, <code>on</code>, and <code>off</code>.',
      }),
    ]),
    principalArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The ARN of the principal, which can be a user, role, or the root user. If you specify the root user, it modifies the account setting for all users, roles, and the root user of the account unless a user or role explicitly overrides these settings. If this field is omitted, the setting is changed only for the authenticated user.</p> <note> <p>Federated users assume the account setting of the root user and can't have explicit account settings set for them.</p> </note>",
        }),
      ]),
    ),
  },
  { ref: 'PutAccountSettingRequest' },
)

export type PutAccountSettingRequest = Static<typeof PutAccountSettingRequestSchema>

export const PutAccountSettingDefaultResponseSchema = Type.Object(
  {
    setting: Type.Optional(
      Type.Intersect([
        SettingSchema,
        Type.Any({ description: 'The current setting for a resource.' }),
      ]),
    ),
  },
  {
    ref: 'PutAccountSettingDefaultResponse',
    examples: [
      {
        setting: {
          name: 'serviceLongArnFormat',
          value: 'enabled',
          principalArn: 'arn:aws:iam::<aws_account_id>:root',
        },
      },
    ],
  },
)

export type PutAccountSettingDefaultResponse = Static<typeof PutAccountSettingDefaultResponseSchema>

export const PutAccountSettingDefaultRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      SettingNameSchema,
      Type.Any({
        description:
          '<p>The resource name for which to modify the account setting. If <code>serviceLongArnFormat</code> is specified, the ARN for your Amazon ECS services is affected. If <code>taskLongArnFormat</code> is specified, the ARN and resource ID for your Amazon ECS tasks is affected. If <code>containerInstanceLongArnFormat</code> is specified, the ARN and resource ID for your Amazon ECS container instances is affected. If <code>awsvpcTrunking</code> is specified, the ENI limit for your Amazon ECS container instances is affected. If <code>containerInsights</code> is specified, the default setting for Amazon Web Services CloudWatch Container Insights for your clusters is affected. If <code>tagResourceAuthorization</code> is specified, the opt-in option for tagging resources on creation is affected. For information about the opt-in timeline, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-account-settings.html#tag-resources">Tagging authorization timeline</a> in the <i>Amazon ECS Developer Guide</i>.</p> <p>When you specify <code>fargateFIPSMode</code> for the <code>name</code> and <code>enabled</code> for the <code>value</code>, Fargate uses FIPS-140 compliant cryptographic algorithms on your tasks. For more information about FIPS-140 compliance with Fargate, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-fips-compliance.html"> Amazon Web Services Fargate Federal Information Processing Standard (FIPS) 140-2 compliance</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
      }),
    ]),
    value: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The account setting value for the specified principal ARN. Accepted values are <code>enabled</code>, <code>disabled</code>, <code>on</code>, and <code>off</code>.',
      }),
    ]),
  },
  { ref: 'PutAccountSettingDefaultRequest' },
)

export type PutAccountSettingDefaultRequest = Static<typeof PutAccountSettingDefaultRequestSchema>

export const PutAttributesResponseSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Intersect([
        AttributesSchema,
        Type.Any({ description: 'The attributes applied to your resource.' }),
      ]),
    ),
  },
  { ref: 'PutAttributesResponse' },
)

export type PutAttributesResponse = Static<typeof PutAttributesResponseSchema>

export const PutAttributesRequestSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The short name or full Amazon Resource Name (ARN) of the cluster that contains the resource to apply attributes. If you do not specify a cluster, the default cluster is assumed.',
        }),
      ]),
    ),
    attributes: Type.Intersect([
      AttributesSchema,
      Type.Any({
        description:
          'The attributes to apply to your resource. You can specify up to 10 custom attributes for each resource. You can specify up to 10 attributes in a single call.',
      }),
    ]),
  },
  { ref: 'PutAttributesRequest' },
)

export type PutAttributesRequest = Static<typeof PutAttributesRequestSchema>

export const AttributeLimitExceededExceptionSchema = Type.Any({
  ref: 'AttributeLimitExceededException',
})

export type AttributeLimitExceededException = Static<typeof AttributeLimitExceededExceptionSchema>

export const PutClusterCapacityProvidersResponseSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([ClusterSchema, Type.Any({ description: 'Details about the cluster.' })]),
    ),
  },
  { ref: 'PutClusterCapacityProvidersResponse' },
)

export type PutClusterCapacityProvidersResponse = Static<
  typeof PutClusterCapacityProvidersResponseSchema
>

export const PutClusterCapacityProvidersRequestSchema = Type.Object(
  {
    cluster: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The short name or full Amazon Resource Name (ARN) of the cluster to modify the capacity provider settings for. If you don't specify a cluster, the default cluster is assumed.",
      }),
    ]),
    capacityProviders: Type.Intersect([
      StringListSchema,
      Type.Any({
        description:
          '<p>The name of one or more capacity providers to associate with the cluster.</p> <p>If specifying a capacity provider that uses an Auto Scaling group, the capacity provider must already be created. New capacity providers can be created with the <a>CreateCapacityProvider</a> API operation.</p> <p>To use a Fargate capacity provider, specify either the <code>FARGATE</code> or <code>FARGATE_SPOT</code> capacity providers. The Fargate capacity providers are available to all accounts and only need to be associated with a cluster to be used.</p>',
      }),
    ]),
    defaultCapacityProviderStrategy: Type.Intersect([
      CapacityProviderStrategySchema,
      Type.Any({
        description:
          '<p>The capacity provider strategy to use by default for the cluster.</p> <p>When creating a service or running a task on a cluster, if no capacity provider or launch type is specified then the default capacity provider strategy for the cluster is used.</p> <p>A capacity provider strategy consists of one or more capacity providers along with the <code>base</code> and <code>weight</code> to assign to them. A capacity provider must be associated with the cluster to be used in a capacity provider strategy. The <a>PutClusterCapacityProviders</a> API is used to associate a capacity provider with a cluster. Only capacity providers with an <code>ACTIVE</code> or <code>UPDATING</code> status can be used.</p> <p>If specifying a capacity provider that uses an Auto Scaling group, the capacity provider must already be created. New capacity providers can be created with the <a>CreateCapacityProvider</a> API operation.</p> <p>To use a Fargate capacity provider, specify either the <code>FARGATE</code> or <code>FARGATE_SPOT</code> capacity providers. The Fargate capacity providers are available to all accounts and only need to be associated with a cluster to be used.</p>',
      }),
    ]),
  },
  { ref: 'PutClusterCapacityProvidersRequest' },
)

export type PutClusterCapacityProvidersRequest = Static<
  typeof PutClusterCapacityProvidersRequestSchema
>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const RegisterContainerInstanceResponseSchema = Type.Object(
  {
    containerInstance: Type.Optional(
      Type.Intersect([
        ContainerInstanceSchema,
        Type.Any({ description: 'The container instance that was registered.' }),
      ]),
    ),
  },
  { ref: 'RegisterContainerInstanceResponse' },
)

export type RegisterContainerInstanceResponse = Static<
  typeof RegisterContainerInstanceResponseSchema
>

export const PlatformDeviceTypeSchema = Type.Literal('GPU', { ref: 'PlatformDeviceType' })

export type PlatformDeviceType = Static<typeof PlatformDeviceTypeSchema>

export const PlatformDeviceSchema = Type.Object(
  {
    id: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The ID for the GPUs on the container instance. The available GPU IDs can also be obtained on the container instance in the <code>/var/lib/ecs/gpu/nvidia_gpu_info.json</code> file.',
      }),
    ]),
    type: Type.Intersect([
      PlatformDeviceTypeSchema,
      Type.Any({
        description:
          "The type of device that's available on the container instance. The only supported value is <code>GPU</code>.",
      }),
    ]),
  },
  {
    ref: 'PlatformDevice',
    description:
      'The devices that are available on the container instance. The only supported device type is a GPU.',
  },
)

export type PlatformDevice = Static<typeof PlatformDeviceSchema>

export const PlatformDevicesSchema = Type.Array(PlatformDeviceSchema, { ref: 'PlatformDevices' })

export type PlatformDevices = Static<typeof PlatformDevicesSchema>

export const RegisterContainerInstanceRequestSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The short name or full Amazon Resource Name (ARN) of the cluster to register your container instance with. If you do not specify a cluster, the default cluster is assumed.',
        }),
      ]),
    ),
    instanceIdentityDocument: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The instance identity document for the EC2 instance to register. This document can be found by running the following command from the instance: <code>curl http://169.254.169.254/latest/dynamic/instance-identity/document/</code> ',
        }),
      ]),
    ),
    instanceIdentityDocumentSignature: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The instance identity document signature for the EC2 instance to register. This signature can be found by running the following command from the instance: <code>curl http://169.254.169.254/latest/dynamic/instance-identity/signature/</code> ',
        }),
      ]),
    ),
    totalResources: Type.Optional(
      Type.Intersect([
        ResourcesSchema,
        Type.Any({ description: 'The resources available on the instance.' }),
      ]),
    ),
    versionInfo: Type.Optional(
      Type.Intersect([
        VersionInfoSchema,
        Type.Any({
          description:
            'The version information for the Amazon ECS container agent and Docker daemon that runs on the container instance.',
        }),
      ]),
    ),
    containerInstanceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The ARN of the container instance (if it was previously registered).',
        }),
      ]),
    ),
    attributes: Type.Optional(
      Type.Intersect([
        AttributesSchema,
        Type.Any({
          description: 'The container instance attributes that this container instance supports.',
        }),
      ]),
    ),
    platformDevices: Type.Optional(
      Type.Intersect([
        PlatformDevicesSchema,
        Type.Any({
          description:
            'The devices that are available on the container instance. The only supported device type is a GPU.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>The metadata that you apply to the container instance to help you categorize and organize them. Each tag consists of a key and an optional value. You define both.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'RegisterContainerInstanceRequest' },
)

export type RegisterContainerInstanceRequest = Static<typeof RegisterContainerInstanceRequestSchema>

export const RegisterTaskDefinitionResponseSchema = Type.Object(
  {
    taskDefinition: Type.Optional(
      Type.Intersect([
        TaskDefinitionSchema,
        Type.Any({ description: 'The full description of the registered task definition.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The list of tags associated with the task definition.' }),
      ]),
    ),
  },
  {
    ref: 'RegisterTaskDefinitionResponse',
    examples: [
      {
        taskDefinition: {
          containerDefinitions: [
            {
              name: 'sleep',
              command: ['sleep', '360'],
              cpu: 10,
              environment: [],
              essential: true,
              image: 'busybox',
              memory: 10,
              mountPoints: [],
              portMappings: [],
              volumesFrom: [],
            },
          ],
          family: 'sleep360',
          revision: 1,
          taskDefinitionArn: 'arn:aws:ecs:us-east-1:<aws_account_id>:task-definition/sleep360:19',
          volumes: [],
        },
      },
    ],
  },
)

export type RegisterTaskDefinitionResponse = Static<typeof RegisterTaskDefinitionResponseSchema>

export const RegisterTaskDefinitionRequestSchema = Type.Object(
  {
    family: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'You must specify a <code>family</code> for a task definition. You can use it track multiple versions of the same task definition. The <code>family</code> is used as a name for your task definition. Up to 255 letters (uppercase and lowercase), numbers, underscores, and hyphens are allowed.',
      }),
    ]),
    taskRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The short name or full Amazon Resource Name (ARN) of the IAM role that containers in this task can assume. All containers in this task are granted the permissions that are specified in this role. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-iam-roles.html">IAM Roles for Tasks</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    executionRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the task execution role that grants the Amazon ECS container agent permission to make Amazon Web Services API calls on your behalf. The task execution IAM role is required depending on the requirements of your task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_execution_IAM_role.html">Amazon ECS task execution IAM role</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    networkMode: Type.Optional(
      Type.Intersect([
        NetworkModeSchema,
        Type.Any({
          description:
            '<p>The Docker networking mode to use for the containers in the task. The valid values are <code>none</code>, <code>bridge</code>, <code>awsvpc</code>, and <code>host</code>. If no network mode is specified, the default is <code>bridge</code>.</p> <p>For Amazon ECS tasks on Fargate, the <code>awsvpc</code> network mode is required. For Amazon ECS tasks on Amazon EC2 Linux instances, any network mode can be used. For Amazon ECS tasks on Amazon EC2 Windows instances, <code>&lt;default&gt;</code> or <code>awsvpc</code> can be used. If the network mode is set to <code>none</code>, you cannot specify port mappings in your container definitions, and the tasks containers do not have external connectivity. The <code>host</code> and <code>awsvpc</code> network modes offer the highest networking performance for containers because they use the EC2 network stack instead of the virtualized network stack provided by the <code>bridge</code> mode.</p> <p>With the <code>host</code> and <code>awsvpc</code> network modes, exposed container ports are mapped directly to the corresponding host port (for the <code>host</code> network mode) or the attached elastic network interface port (for the <code>awsvpc</code> network mode), so you cannot take advantage of dynamic host port mappings. </p> <important> <p>When using the <code>host</code> network mode, you should not run containers using the root user (UID 0). It is considered best practice to use a non-root user.</p> </important> <p>If the network mode is <code>awsvpc</code>, the task is allocated an elastic network interface, and you must specify a <a>NetworkConfiguration</a> value when you create a service or run a task with the task definition. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-networking.html">Task Networking</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>If the network mode is <code>host</code>, you cannot run multiple instantiations of the same task on a single container instance when port mappings are used.</p> <p>For more information, see <a href="https://docs.docker.com/engine/reference/run/#network-settings">Network settings</a> in the <i>Docker run reference</i>.</p>',
        }),
      ]),
    ),
    containerDefinitions: Type.Intersect([
      ContainerDefinitionsSchema,
      Type.Any({
        description:
          'A list of container definitions in JSON format that describe the different containers that make up your task.',
      }),
    ]),
    volumes: Type.Optional(
      Type.Intersect([
        VolumeListSchema,
        Type.Any({
          description:
            'A list of volume definitions in JSON format that containers in your task might use.',
        }),
      ]),
    ),
    placementConstraints: Type.Optional(
      Type.Intersect([
        TaskDefinitionPlacementConstraintsSchema,
        Type.Any({
          description:
            'An array of placement constraint objects to use for the task. You can specify a maximum of 10 constraints for each task. This limit includes constraints in the task definition and those specified at runtime.',
        }),
      ]),
    ),
    requiresCompatibilities: Type.Optional(
      Type.Intersect([
        CompatibilityListSchema,
        Type.Any({
          description:
            "The task launch type that Amazon ECS validates the task definition against. A client exception is returned if the task definition doesn't validate against the compatibilities specified. If no value is specified, the parameter is omitted from the response.",
        }),
      ]),
    ),
    cpu: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The number of CPU units used by the task. It can be expressed as an integer using CPU units (for example, <code>1024</code>) or as a string using vCPUs (for example, <code>1 vCPU</code> or <code>1 vcpu</code>) in a task definition. String values are converted to an integer indicating the CPU units when the task definition is registered.</p> <note> <p>Task-level CPU and memory parameters are ignored for Windows containers. We recommend specifying container-level resources for Windows containers.</p> </note> <p>If you're using the EC2 launch type, this field is optional. Supported values are between <code>128</code> CPU units (<code>0.125</code> vCPUs) and <code>10240</code> CPU units (<code>10</code> vCPUs). If you do not specify a value, the parameter is ignored.</p> <p>If you're using the Fargate launch type, this field is required and you must use one of the following values, which determines your range of supported values for the <code>memory</code> parameter:</p> <p>The CPU units cannot be less than 1 vCPU when you use Windows containers on Fargate.</p> <ul> <li> <p>256 (.25 vCPU) - Available <code>memory</code> values: 512 (0.5 GB), 1024 (1 GB), 2048 (2 GB)</p> </li> <li> <p>512 (.5 vCPU) - Available <code>memory</code> values: 1024 (1 GB), 2048 (2 GB), 3072 (3 GB), 4096 (4 GB)</p> </li> <li> <p>1024 (1 vCPU) - Available <code>memory</code> values: 2048 (2 GB), 3072 (3 GB), 4096 (4 GB), 5120 (5 GB), 6144 (6 GB), 7168 (7 GB), 8192 (8 GB)</p> </li> <li> <p>2048 (2 vCPU) - Available <code>memory</code> values: 4096 (4 GB) and 16384 (16 GB) in increments of 1024 (1 GB)</p> </li> <li> <p>4096 (4 vCPU) - Available <code>memory</code> values: 8192 (8 GB) and 30720 (30 GB) in increments of 1024 (1 GB)</p> </li> <li> <p>8192 (8 vCPU) - Available <code>memory</code> values: 16 GB and 60 GB in 4 GB increments</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> <li> <p>16384 (16vCPU) - Available <code>memory</code> values: 32GB and 120 GB in 8 GB increments</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> </ul>",
        }),
      ]),
    ),
    memory: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The amount of memory (in MiB) used by the task. It can be expressed as an integer using MiB (for example ,<code>1024</code>) or as a string using GB (for example, <code>1GB</code> or <code>1 GB</code>) in a task definition. String values are converted to an integer indicating the MiB when the task definition is registered.</p> <note> <p>Task-level CPU and memory parameters are ignored for Windows containers. We recommend specifying container-level resources for Windows containers.</p> </note> <p>If using the EC2 launch type, this field is optional.</p> <p>If using the Fargate launch type, this field is required and you must use one of the following values. This determines your range of supported values for the <code>cpu</code> parameter.</p> <p>The CPU units cannot be less than 1 vCPU when you use Windows containers on Fargate.</p> <ul> <li> <p>512 (0.5 GB), 1024 (1 GB), 2048 (2 GB) - Available <code>cpu</code> values: 256 (.25 vCPU)</p> </li> <li> <p>1024 (1 GB), 2048 (2 GB), 3072 (3 GB), 4096 (4 GB) - Available <code>cpu</code> values: 512 (.5 vCPU)</p> </li> <li> <p>2048 (2 GB), 3072 (3 GB), 4096 (4 GB), 5120 (5 GB), 6144 (6 GB), 7168 (7 GB), 8192 (8 GB) - Available <code>cpu</code> values: 1024 (1 vCPU)</p> </li> <li> <p>Between 4096 (4 GB) and 16384 (16 GB) in increments of 1024 (1 GB) - Available <code>cpu</code> values: 2048 (2 vCPU)</p> </li> <li> <p>Between 8192 (8 GB) and 30720 (30 GB) in increments of 1024 (1 GB) - Available <code>cpu</code> values: 4096 (4 vCPU)</p> </li> <li> <p>Between 16 GB and 60 GB in 4 GB increments - Available <code>cpu</code> values: 8192 (8 vCPU)</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> <li> <p>Between 32GB and 120 GB in 8 GB increments - Available <code>cpu</code> values: 16384 (16 vCPU)</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> </ul>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>The metadata that you apply to the task definition to help you categorize and organize them. Each tag consists of a key and an optional value. You define both of them.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
        }),
      ]),
    ),
    pidMode: Type.Optional(
      Type.Intersect([
        PidModeSchema,
        Type.Any({
          description:
            '<p>The process namespace to use for the containers in the task. The valid values are <code>host</code> or <code>task</code>. If <code>host</code> is specified, then all containers within the tasks that specified the <code>host</code> PID mode on the same container instance share the same process namespace with the host Amazon EC2 instance. If <code>task</code> is specified, all containers within the specified task share the same process namespace. If no value is specified, the default is a private namespace. For more information, see <a href="https://docs.docker.com/engine/reference/run/#pid-settings---pid">PID settings</a> in the <i>Docker run reference</i>.</p> <p>If the <code>host</code> PID mode is used, be aware that there is a heightened risk of undesired process namespace expose. For more information, see <a href="https://docs.docker.com/engine/security/security/">Docker security</a>.</p> <note> <p>This parameter is not supported for Windows containers or tasks run on Fargate.</p> </note>',
        }),
      ]),
    ),
    ipcMode: Type.Optional(
      Type.Intersect([
        IpcModeSchema,
        Type.Any({
          description:
            '<p>The IPC resource namespace to use for the containers in the task. The valid values are <code>host</code>, <code>task</code>, or <code>none</code>. If <code>host</code> is specified, then all containers within the tasks that specified the <code>host</code> IPC mode on the same container instance share the same IPC resources with the host Amazon EC2 instance. If <code>task</code> is specified, all containers within the specified task share the same IPC resources. If <code>none</code> is specified, then IPC resources within the containers of a task are private and not shared with other containers in a task or on the container instance. If no value is specified, then the IPC resource namespace sharing depends on the Docker daemon setting on the container instance. For more information, see <a href="https://docs.docker.com/engine/reference/run/#ipc-settings---ipc">IPC settings</a> in the <i>Docker run reference</i>.</p> <p>If the <code>host</code> IPC mode is used, be aware that there is a heightened risk of undesired IPC namespace expose. For more information, see <a href="https://docs.docker.com/engine/security/security/">Docker security</a>.</p> <p>If you are setting namespaced kernel parameters using <code>systemControls</code> for the containers in the task, the following will apply to your IPC resource namespace. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html">System Controls</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <ul> <li> <p>For tasks that use the <code>host</code> IPC mode, IPC namespace related <code>systemControls</code> are not supported.</p> </li> <li> <p>For tasks that use the <code>task</code> IPC mode, IPC namespace related <code>systemControls</code> will apply to all containers within a task.</p> </li> </ul> <note> <p>This parameter is not supported for Windows containers or tasks run on Fargate.</p> </note>',
        }),
      ]),
    ),
    proxyConfiguration: Type.Optional(
      Type.Intersect([
        ProxyConfigurationSchema,
        Type.Any({
          description:
            '<p>The configuration details for the App Mesh proxy.</p> <p>For tasks hosted on Amazon EC2 instances, the container instances require at least version <code>1.26.0</code> of the container agent and at least version <code>1.26.0-1</code> of the <code>ecs-init</code> package to use a proxy configuration. If your container instances are launched from the Amazon ECS-optimized AMI version <code>20190301</code> or later, then they contain the required versions of the container agent and <code>ecs-init</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-ami-versions.html">Amazon ECS-optimized AMI versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
        }),
      ]),
    ),
    inferenceAccelerators: Type.Optional(
      Type.Intersect([
        InferenceAcceleratorsSchema,
        Type.Any({
          description: 'The Elastic Inference accelerators to use for the containers in the task.',
        }),
      ]),
    ),
    ephemeralStorage: Type.Optional(
      Type.Intersect([
        EphemeralStorageSchema,
        Type.Any({
          description:
            '<p>The amount of ephemeral storage to allocate for the task. This parameter is used to expand the total amount of ephemeral storage available, beyond the default amount, for tasks hosted on Fargate. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/userguide/using_data_volumes.html">Fargate task storage</a> in the <i>Amazon ECS User Guide for Fargate</i>.</p> <note> <p>For tasks using the Fargate launch type, the task requires the following platforms:</p> <ul> <li> <p>Linux platform version <code>1.4.0</code> or later.</p> </li> <li> <p>Windows platform version <code>1.0.0</code> or later.</p> </li> </ul> </note>',
        }),
      ]),
    ),
    runtimePlatform: Type.Optional(
      Type.Intersect([
        RuntimePlatformSchema,
        Type.Any({
          description:
            '<p>The operating system that your tasks definitions run on. A platform family is specified only for tasks using the Fargate launch type. </p> <p>When you specify a task definition in a service, this value must match the <code>runtimePlatform</code> value of the service.</p>',
        }),
      ]),
    ),
  },
  { ref: 'RegisterTaskDefinitionRequest' },
)

export type RegisterTaskDefinitionRequest = Static<typeof RegisterTaskDefinitionRequestSchema>

export const RunTaskResponseSchema = Type.Object(
  {
    tasks: Type.Optional(
      Type.Intersect([
        TasksSchema,
        Type.Any({
          description:
            'A full description of the tasks that were run. The tasks that were successfully placed on your cluster are described here.',
        }),
      ]),
    ),
    failures: Type.Optional(
      Type.Intersect([
        FailuresSchema,
        Type.Any({ description: 'Any failures associated with the call.' }),
      ]),
    ),
  },
  {
    ref: 'RunTaskResponse',
    examples: [
      {
        tasks: [
          {
            containerInstanceArn:
              'arn:aws:ecs:us-east-1:<aws_account_id>:container-instance/ffe3d344-77e2-476c-a4d0-bf560ad50acb',
            containers: [
              {
                name: 'sleep',
                containerArn:
                  'arn:aws:ecs:us-east-1:<aws_account_id>:container/58591c8e-be29-4ddf-95aa-ee459d4c59fd',
                lastStatus: 'PENDING',
                taskArn:
                  'arn:aws:ecs:us-east-1:<aws_account_id>:task/a9f21ea7-c9f5-44b1-b8e6-b31f50ed33c0',
              },
            ],
            desiredStatus: 'RUNNING',
            lastStatus: 'PENDING',
            overrides: { containerOverrides: [{ name: 'sleep' }] },
            taskArn:
              'arn:aws:ecs:us-east-1:<aws_account_id>:task/a9f21ea7-c9f5-44b1-b8e6-b31f50ed33c0',
            taskDefinitionArn: 'arn:aws:ecs:us-east-1:<aws_account_id>:task-definition/sleep360:1',
          },
        ],
      },
    ],
  },
)

export type RunTaskResponse = Static<typeof RunTaskResponseSchema>

export const RunTaskRequestSchema = Type.Object(
  {
    capacityProviderStrategy: Type.Optional(
      Type.Intersect([
        CapacityProviderStrategySchema,
        Type.Any({
          description:
            '<p>The capacity provider strategy to use for the task.</p> <p>If a <code>capacityProviderStrategy</code> is specified, the <code>launchType</code> parameter must be omitted. If no <code>capacityProviderStrategy</code> or <code>launchType</code> is specified, the <code>defaultCapacityProviderStrategy</code> for the cluster is used.</p> <p>When you use cluster auto scaling, you must specify <code>capacityProviderStrategy</code> and not <code>launchType</code>. </p> <p>A capacity provider strategy may contain a maximum of 6 capacity providers.</p>',
        }),
      ]),
    ),
    cluster: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The short name or full Amazon Resource Name (ARN) of the cluster to run your task on. If you do not specify a cluster, the default cluster is assumed.',
        }),
      ]),
    ),
    count: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            'The number of instantiations of the specified task to place on your cluster. You can specify up to 10 tasks for each call.',
        }),
      ]),
    ),
    enableECSManagedTags: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether to use Amazon ECS managed tags for the task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-using-tags.html">Tagging Your Amazon ECS Resources</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    enableExecuteCommand: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Determines whether to use the execute command functionality for the containers in this task. If <code>true</code>, this enables execute command functionality on all containers in the task.</p> <p>If <code>true</code>, then the task definition must have a task role, or you must provide one as an override.</p>',
        }),
      ]),
    ),
    group: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the task group to associate with the task. The default value is the family name of the task definition (for example, <code>family:my-family-name</code>).',
        }),
      ]),
    ),
    launchType: Type.Optional(
      Type.Intersect([
        LaunchTypeSchema,
        Type.Any({
          description:
            '<p>The infrastructure to run your standalone task on. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html">Amazon ECS launch types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>The <code>FARGATE</code> launch type runs your tasks on Fargate On-Demand infrastructure.</p> <note> <p>Fargate Spot infrastructure is available for use but a capacity provider strategy must be used. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/userguide/fargate-capacity-providers.html">Fargate capacity providers</a> in the <i>Amazon ECS User Guide for Fargate</i>.</p> </note> <p>The <code>EC2</code> launch type runs your tasks on Amazon EC2 instances registered to your cluster.</p> <p>The <code>EXTERNAL</code> launch type runs your tasks on your on-premises server or virtual machine (VM) capacity registered to your cluster.</p> <p>A task can use either a launch type or a capacity provider strategy. If a <code>launchType</code> is specified, the <code>capacityProviderStrategy</code> parameter must be omitted.</p> <p>When you use cluster auto scaling, you must specify <code>capacityProviderStrategy</code> and not <code>launchType</code>. </p>',
        }),
      ]),
    ),
    networkConfiguration: Type.Optional(
      Type.Intersect([
        NetworkConfigurationSchema,
        Type.Any({
          description:
            'The network configuration for the task. This parameter is required for task definitions that use the <code>awsvpc</code> network mode to receive their own elastic network interface, and it isn\'t supported for other network modes. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-networking.html">Task networking</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    overrides: Type.Optional(
      Type.Intersect([
        TaskOverrideSchema,
        Type.Any({
          description:
            "<p>A list of container overrides in JSON format that specify the name of a container in the specified task definition and the overrides it should receive. You can override the default command for a container (that's specified in the task definition or Docker image) with a <code>command</code> override. You can also override existing environment variables (that are specified in the task definition or Docker image) on a container or add new environment variables to it with an <code>environment</code> override.</p> <p>A total of 8192 characters are allowed for overrides. This limit includes the JSON formatting characters of the override structure.</p>",
        }),
      ]),
    ),
    placementConstraints: Type.Optional(
      Type.Intersect([
        PlacementConstraintsSchema,
        Type.Any({
          description:
            'An array of placement constraint objects to use for the task. You can specify up to 10 constraints for each task (including constraints in the task definition and those specified at runtime).',
        }),
      ]),
    ),
    placementStrategy: Type.Optional(
      Type.Intersect([
        PlacementStrategiesSchema,
        Type.Any({
          description:
            'The placement strategy objects to use for the task. You can specify a maximum of 5 strategy rules for each task.',
        }),
      ]),
    ),
    platformVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The platform version the task uses. A platform version is only specified for tasks hosted on Fargate. If one isn\'t specified, the <code>LATEST</code> platform version is used. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate platform versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    propagateTags: Type.Optional(
      Type.Intersect([
        PropagateTagsSchema,
        Type.Any({
          description:
            "<p>Specifies whether to propagate the tags from the task definition to the task. If no value is specified, the tags aren't propagated. Tags can only be propagated to the task during task creation. To add tags to a task after task creation, use the <a>TagResource</a> API action.</p> <note> <p>An error will be received if you specify the <code>SERVICE</code> option when running a task.</p> </note>",
        }),
      ]),
    ),
    referenceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The reference ID to use for the task. The reference ID can have a maximum length of 1024 characters.',
        }),
      ]),
    ),
    startedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>An optional tag specified when a task is started. For example, if you automatically trigger a task to run a batch process job, you could apply a unique identifier for that job to your task with the <code>startedBy</code> parameter. You can then identify which tasks belong to that job by filtering the results of a <a>ListTasks</a> call with the <code>startedBy</code> value. Up to 36 letters (uppercase and lowercase), numbers, hyphens (-), and underscores (_) are allowed.</p> <p>If a task is started by an Amazon ECS service, then the <code>startedBy</code> parameter contains the deployment ID of the service that starts it.</p>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>The metadata that you apply to the task to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
        }),
      ]),
    ),
    taskDefinition: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The <code>family</code> and <code>revision</code> (<code>family:revision</code>) or full ARN of the task definition to run. If a <code>revision</code> isn\'t specified, the latest <code>ACTIVE</code> revision is used.</p> <p>When you create a policy for run-task, you can set the resource to be the latest task definition revision, or a specific revision.</p> <p>The full ARN value must match the value that you specified as the <code>Resource</code> of the principal\'s permissions policy.</p> <p>When you specify the policy resource as the latest task definition version (by setting the <code>Resource</code> in the policy to <code>arn:aws:ecs:us-east-1:111122223333:task-definition/TaskFamilyName</code>), then set this value to <code>arn:aws:ecs:us-east-1:111122223333:task-definition/TaskFamilyName</code>.</p> <p>When you specify the policy resource as a specific task definition version (by setting the <code>Resource</code> in the policy to <code>arn:aws:ecs:us-east-1:111122223333:task-definition/TaskFamilyName:1</code> or <code>arn:aws:ecs:us-east-1:111122223333:task-definition/TaskFamilyName:*</code>), then set this value to <code>arn:aws:ecs:us-east-1:111122223333:task-definition/TaskFamilyName:1</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/security_iam_service-with-iam.html#security_iam_service-with-iam-id-based-policies-resources">Policy Resources for Amazon ECS</a> in the Amazon Elastic Container Service developer Guide.</p>',
      }),
    ]),
  },
  { ref: 'RunTaskRequest' },
)

export type RunTaskRequest = Static<typeof RunTaskRequestSchema>

export const BlockedExceptionSchema = Type.Any({ ref: 'BlockedException' })

export type BlockedException = Static<typeof BlockedExceptionSchema>

export const StartTaskResponseSchema = Type.Object(
  {
    tasks: Type.Optional(
      Type.Intersect([
        TasksSchema,
        Type.Any({
          description:
            'A full description of the tasks that were started. Each task that was successfully placed on your container instances is described.',
        }),
      ]),
    ),
    failures: Type.Optional(
      Type.Intersect([
        FailuresSchema,
        Type.Any({ description: 'Any failures associated with the call.' }),
      ]),
    ),
  },
  { ref: 'StartTaskResponse' },
)

export type StartTaskResponse = Static<typeof StartTaskResponseSchema>

export const StartTaskRequestSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The short name or full Amazon Resource Name (ARN) of the cluster where to start your task. If you do not specify a cluster, the default cluster is assumed.',
        }),
      ]),
    ),
    containerInstances: Type.Intersect([
      StringListSchema,
      Type.Any({
        description:
          'The container instance IDs or full ARN entries for the container instances where you would like to place your task. You can specify up to 10 container instances.',
      }),
    ]),
    enableECSManagedTags: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether to use Amazon ECS managed tags for the task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-using-tags.html">Tagging Your Amazon ECS Resources</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    enableExecuteCommand: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether or not the execute command functionality is turned on for the task. If <code>true</code>, this turns on the execute command functionality on all containers in the task.',
        }),
      ]),
    ),
    group: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the task group to associate with the task. The default value is the family name of the task definition (for example, family:my-family-name).',
        }),
      ]),
    ),
    networkConfiguration: Type.Optional(
      Type.Intersect([
        NetworkConfigurationSchema,
        Type.Any({
          description:
            'The VPC subnet and security group configuration for tasks that receive their own elastic network interface by using the <code>awsvpc</code> networking mode.',
        }),
      ]),
    ),
    overrides: Type.Optional(
      Type.Intersect([
        TaskOverrideSchema,
        Type.Any({
          description:
            "<p>A list of container overrides in JSON format that specify the name of a container in the specified task definition and the overrides it receives. You can override the default command for a container (that's specified in the task definition or Docker image) with a <code>command</code> override. You can also override existing environment variables (that are specified in the task definition or Docker image) on a container or add new environment variables to it with an <code>environment</code> override.</p> <note> <p>A total of 8192 characters are allowed for overrides. This limit includes the JSON formatting characters of the override structure.</p> </note>",
        }),
      ]),
    ),
    propagateTags: Type.Optional(
      Type.Intersect([
        PropagateTagsSchema,
        Type.Any({
          description:
            "Specifies whether to propagate the tags from the task definition or the service to the task. If no value is specified, the tags aren't propagated.",
        }),
      ]),
    ),
    referenceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The reference ID to use for the task.' }),
      ]),
    ),
    startedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>An optional tag specified when a task is started. For example, if you automatically trigger a task to run a batch process job, you could apply a unique identifier for that job to your task with the <code>startedBy</code> parameter. You can then identify which tasks belong to that job by filtering the results of a <a>ListTasks</a> call with the <code>startedBy</code> value. Up to 36 letters (uppercase and lowercase), numbers, hyphens (-), and underscores (_) are allowed.</p> <p>If a task is started by an Amazon ECS service, the <code>startedBy</code> parameter contains the deployment ID of the service that starts it.</p>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>The metadata that you apply to the task to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
        }),
      ]),
    ),
    taskDefinition: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The <code>family</code> and <code>revision</code> (<code>family:revision</code>) or full ARN of the task definition to start. If a <code>revision</code> isn't specified, the latest <code>ACTIVE</code> revision is used.",
      }),
    ]),
  },
  { ref: 'StartTaskRequest' },
)

export type StartTaskRequest = Static<typeof StartTaskRequestSchema>

export const StopTaskResponseSchema = Type.Object(
  {
    task: Type.Optional(
      Type.Intersect([TaskSchema, Type.Any({ description: 'The task that was stopped.' })]),
    ),
  },
  { ref: 'StopTaskResponse' },
)

export type StopTaskResponse = Static<typeof StopTaskResponseSchema>

export const StopTaskRequestSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the task to stop. If you do not specify a cluster, the default cluster is assumed.',
        }),
      ]),
    ),
    task: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The task ID of the task to stop.' }),
    ]),
    reason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "An optional message specified when a task is stopped. For example, if you're using a custom scheduler, you can use this parameter to specify the reason for stopping the task here, and the message appears in subsequent <a>DescribeTasks</a> API operations on this task. Up to 255 characters are allowed in this message.",
        }),
      ]),
    ),
  },
  { ref: 'StopTaskRequest' },
)

export type StopTaskRequest = Static<typeof StopTaskRequestSchema>

export const SubmitAttachmentStateChangesResponseSchema = Type.Object(
  {
    acknowledgment: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Acknowledgement of the state change.' }),
      ]),
    ),
  },
  { ref: 'SubmitAttachmentStateChangesResponse' },
)

export type SubmitAttachmentStateChangesResponse = Static<
  typeof SubmitAttachmentStateChangesResponseSchema
>

export const AttachmentStateChangeSchema = Type.Object(
  {
    attachmentArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the attachment.' }),
    ]),
    status: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The status of the attachment.' }),
    ]),
  },
  {
    ref: 'AttachmentStateChange',
    description: 'An object representing a change in state for a task attachment.',
  },
)

export type AttachmentStateChange = Static<typeof AttachmentStateChangeSchema>

export const AttachmentStateChangesSchema = Type.Array(AttachmentStateChangeSchema, {
  ref: 'AttachmentStateChanges',
})

export type AttachmentStateChanges = Static<typeof AttachmentStateChangesSchema>

export const SubmitAttachmentStateChangesRequestSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The short name or full ARN of the cluster that hosts the container instance the attachment belongs to.',
        }),
      ]),
    ),
    attachments: Type.Intersect([
      AttachmentStateChangesSchema,
      Type.Any({ description: 'Any attachments associated with the state change request.' }),
    ]),
  },
  { ref: 'SubmitAttachmentStateChangesRequest' },
)

export type SubmitAttachmentStateChangesRequest = Static<
  typeof SubmitAttachmentStateChangesRequestSchema
>

export const SubmitContainerStateChangeResponseSchema = Type.Object(
  {
    acknowledgment: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Acknowledgement of the state change.' }),
      ]),
    ),
  },
  { ref: 'SubmitContainerStateChangeResponse' },
)

export type SubmitContainerStateChangeResponse = Static<
  typeof SubmitContainerStateChangeResponseSchema
>

export const SubmitContainerStateChangeRequestSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The short name or full ARN of the cluster that hosts the container.',
        }),
      ]),
    ),
    task: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The task ID or full Amazon Resource Name (ARN) of the task that hosts the container.',
        }),
      ]),
    ),
    containerName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the container.' })]),
    ),
    runtimeId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the Docker container.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status of the state change request.' }),
      ]),
    ),
    exitCode: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({ description: "The exit code that's returned for the state change request." }),
      ]),
    ),
    reason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The reason for the state change request.' }),
      ]),
    ),
    networkBindings: Type.Optional(
      Type.Intersect([
        NetworkBindingsSchema,
        Type.Any({ description: 'The network bindings of the container.' }),
      ]),
    ),
  },
  { ref: 'SubmitContainerStateChangeRequest' },
)

export type SubmitContainerStateChangeRequest = Static<
  typeof SubmitContainerStateChangeRequestSchema
>

export const SubmitTaskStateChangeResponseSchema = Type.Object(
  {
    acknowledgment: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Acknowledgement of the state change.' }),
      ]),
    ),
  },
  { ref: 'SubmitTaskStateChangeResponse' },
)

export type SubmitTaskStateChangeResponse = Static<typeof SubmitTaskStateChangeResponseSchema>

export const ContainerStateChangeSchema = Type.Object(
  {
    containerName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the container.' })]),
    ),
    imageDigest: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The container image SHA 256 digest.' }),
      ]),
    ),
    runtimeId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the Docker container.' })]),
    ),
    exitCode: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            'The exit code for the container, if the state change is a result of the container exiting.',
        }),
      ]),
    ),
    networkBindings: Type.Optional(
      Type.Intersect([
        NetworkBindingsSchema,
        Type.Any({ description: 'Any network bindings that are associated with the container.' }),
      ]),
    ),
    reason: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The reason for the state change.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The status of the container.' })]),
    ),
  },
  {
    ref: 'ContainerStateChange',
    description: 'An object that represents a change in state for a container.',
  },
)

export type ContainerStateChange = Static<typeof ContainerStateChangeSchema>

export const ContainerStateChangesSchema = Type.Array(ContainerStateChangeSchema, {
  ref: 'ContainerStateChanges',
})

export type ContainerStateChanges = Static<typeof ContainerStateChangesSchema>

export const ManagedAgentStateChangeSchema = Type.Object(
  {
    containerName: Type.Intersect([
      StringSchema,
      Type.Any({
        description: "The name of the container that's associated with the managed agent.",
      }),
    ]),
    managedAgentName: Type.Intersect([
      ManagedAgentNameSchema,
      Type.Any({ description: 'The name of the managed agent.' }),
    ]),
    status: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The status of the managed agent.' }),
    ]),
    reason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The reason for the status of the managed agent.' }),
      ]),
    ),
  },
  {
    ref: 'ManagedAgentStateChange',
    description: 'An object representing a change in state for a managed agent.',
  },
)

export type ManagedAgentStateChange = Static<typeof ManagedAgentStateChangeSchema>

export const ManagedAgentStateChangesSchema = Type.Array(ManagedAgentStateChangeSchema, {
  ref: 'ManagedAgentStateChanges',
})

export type ManagedAgentStateChanges = Static<typeof ManagedAgentStateChangesSchema>

export const SubmitTaskStateChangeRequestSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the task.',
        }),
      ]),
    ),
    task: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The task ID or full ARN of the task in the state change request.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status of the state change request.' }),
      ]),
    ),
    reason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The reason for the state change request.' }),
      ]),
    ),
    containers: Type.Optional(
      Type.Intersect([
        ContainerStateChangesSchema,
        Type.Any({
          description: "Any containers that's associated with the state change request.",
        }),
      ]),
    ),
    attachments: Type.Optional(
      Type.Intersect([
        AttachmentStateChangesSchema,
        Type.Any({ description: 'Any attachments associated with the state change request.' }),
      ]),
    ),
    managedAgents: Type.Optional(
      Type.Intersect([
        ManagedAgentStateChangesSchema,
        Type.Any({
          description: "The details for the managed agent that's associated with the task.",
        }),
      ]),
    ),
    pullStartedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The Unix timestamp for the time when the container image pull started.',
        }),
      ]),
    ),
    pullStoppedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The Unix timestamp for the time when the container image pull completed.',
        }),
      ]),
    ),
    executionStoppedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The Unix timestamp for the time when the task execution stopped.',
        }),
      ]),
    ),
  },
  { ref: 'SubmitTaskStateChangeRequest' },
)

export type SubmitTaskStateChangeRequest = Static<typeof SubmitTaskStateChangeRequestSchema>

export const TagResourceResponseSchema = Type.Object(
  {},
  { ref: 'TagResourceResponse', examples: [{}] },
)

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource to add tags to. Currently, the supported resources are Amazon ECS capacity providers, tasks, services, task definitions, clusters, and container instances.',
      }),
    ]),
    tags: Type.Intersect([
      TagsSchema,
      Type.Any({
        description:
          '<p>The tags to add to the resource. A tag is an array of key-value pairs.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object(
  {},
  { ref: 'UntagResourceResponse', examples: [{}] },
)

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeysSchema = Type.Array(TagKeySchema, { ref: 'TagKeys' })

export type TagKeys = Static<typeof TagKeysSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource to delete tags from. Currently, the supported resources are Amazon ECS capacity providers, tasks, services, task definitions, clusters, and container instances.',
      }),
    ]),
    tagKeys: Type.Intersect([
      TagKeysSchema,
      Type.Any({ description: 'The keys of the tags to be removed.' }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateCapacityProviderResponseSchema = Type.Object(
  {
    capacityProvider: Type.Optional(
      Type.Intersect([
        CapacityProviderSchema,
        Type.Any({ description: 'Details about the capacity provider.' }),
      ]),
    ),
  },
  { ref: 'UpdateCapacityProviderResponse' },
)

export type UpdateCapacityProviderResponse = Static<typeof UpdateCapacityProviderResponseSchema>

export const AutoScalingGroupProviderUpdateSchema = Type.Object(
  {
    managedScaling: Type.Optional(
      Type.Intersect([
        ManagedScalingSchema,
        Type.Any({
          description: 'The managed scaling settings for the Auto Scaling group capacity provider.',
        }),
      ]),
    ),
    managedTerminationProtection: Type.Optional(
      Type.Intersect([
        ManagedTerminationProtectionSchema,
        Type.Any({
          description:
            '<p>The managed termination protection setting to use for the Auto Scaling group capacity provider. This determines whether the Auto Scaling group has managed termination protection.</p> <important> <p>When using managed termination protection, managed scaling must also be used otherwise managed termination protection doesn\'t work.</p> </important> <p>When managed termination protection is on, Amazon ECS prevents the Amazon EC2 instances in an Auto Scaling group that contain tasks from being terminated during a scale-in action. The Auto Scaling group and each instance in the Auto Scaling group must have instance protection from scale-in actions on. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-instance-termination.html#instance-protection">Instance Protection</a> in the <i>Auto Scaling User Guide</i>.</p> <p>When managed termination protection is off, your Amazon EC2 instances aren\'t protected from termination when the Auto Scaling group scales in.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'AutoScalingGroupProviderUpdate',
    description: 'The details of the Auto Scaling group capacity provider to update.',
  },
)

export type AutoScalingGroupProviderUpdate = Static<typeof AutoScalingGroupProviderUpdateSchema>

export const UpdateCapacityProviderRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the capacity provider to update.' }),
    ]),
    autoScalingGroupProvider: Type.Intersect([
      AutoScalingGroupProviderUpdateSchema,
      Type.Any({
        description:
          'An object that represent the parameters to update for the Auto Scaling group capacity provider.',
      }),
    ]),
  },
  { ref: 'UpdateCapacityProviderRequest' },
)

export type UpdateCapacityProviderRequest = Static<typeof UpdateCapacityProviderRequestSchema>

export const UpdateClusterResponseSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([ClusterSchema, Type.Any({ description: 'Details about the cluster.' })]),
    ),
  },
  { ref: 'UpdateClusterResponse' },
)

export type UpdateClusterResponse = Static<typeof UpdateClusterResponseSchema>

export const UpdateClusterRequestSchema = Type.Object(
  {
    cluster: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the cluster to modify the settings for.' }),
    ]),
    settings: Type.Optional(
      Type.Intersect([
        ClusterSettingsSchema,
        Type.Any({ description: 'The cluster settings for your cluster.' }),
      ]),
    ),
    configuration: Type.Optional(
      Type.Intersect([
        ClusterConfigurationSchema,
        Type.Any({ description: 'The execute command configuration for the cluster.' }),
      ]),
    ),
    serviceConnectDefaults: Type.Optional(
      Type.Intersect([
        ClusterServiceConnectDefaultsRequestSchema,
        Type.Any({
          description:
            '<p>Use this parameter to set a default Service Connect namespace. After you set a default Service Connect namespace, any new services with Service Connect turned on that are created in the cluster are added as client services in the namespace. This setting only applies to new services that set the <code>enabled</code> parameter to <code>true</code> in the <code>ServiceConnectConfiguration</code>. You can set the namespace of each service individually in the <code>ServiceConnectConfiguration</code> to override this default parameter.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateClusterRequest' },
)

export type UpdateClusterRequest = Static<typeof UpdateClusterRequestSchema>

export const UpdateClusterSettingsResponseSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([ClusterSchema, Type.Any({ description: 'Details about the cluster' })]),
    ),
  },
  { ref: 'UpdateClusterSettingsResponse' },
)

export type UpdateClusterSettingsResponse = Static<typeof UpdateClusterSettingsResponseSchema>

export const UpdateClusterSettingsRequestSchema = Type.Object(
  {
    cluster: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the cluster to modify the settings for.' }),
    ]),
    settings: Type.Intersect([
      ClusterSettingsSchema,
      Type.Any({
        description:
          '<p>The setting to use by default for a cluster. This parameter is used to turn on CloudWatch Container Insights for a cluster. If this value is specified, it overrides the <code>containerInsights</code> value set with <a>PutAccountSetting</a> or <a>PutAccountSettingDefault</a>.</p> <important> <p>Currently, if you delete an existing cluster that does not have Container Insights turned on, and then create a new cluster with the same name with Container Insights tuned on, Container Insights will not actually be turned on. If you want to preserve the same name for your existing cluster and turn on Container Insights, you must wait 7 days before you can re-create it.</p> </important>',
      }),
    ]),
  },
  { ref: 'UpdateClusterSettingsRequest' },
)

export type UpdateClusterSettingsRequest = Static<typeof UpdateClusterSettingsRequestSchema>

export const UpdateContainerAgentResponseSchema = Type.Object(
  {
    containerInstance: Type.Optional(
      Type.Intersect([
        ContainerInstanceSchema,
        Type.Any({
          description: 'The container instance that the container agent was updated for.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateContainerAgentResponse' },
)

export type UpdateContainerAgentResponse = Static<typeof UpdateContainerAgentResponseSchema>

export const UpdateContainerAgentRequestSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The short name or full Amazon Resource Name (ARN) of the cluster that your container instance is running on. If you do not specify a cluster, the default cluster is assumed.',
        }),
      ]),
    ),
    containerInstance: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The container instance ID or full ARN entries for the container instance where you would like to update the Amazon ECS container agent.',
      }),
    ]),
  },
  { ref: 'UpdateContainerAgentRequest' },
)

export type UpdateContainerAgentRequest = Static<typeof UpdateContainerAgentRequestSchema>

export const NoUpdateAvailableExceptionSchema = Type.Any({ ref: 'NoUpdateAvailableException' })

export type NoUpdateAvailableException = Static<typeof NoUpdateAvailableExceptionSchema>

export const MissingVersionExceptionSchema = Type.Any({ ref: 'MissingVersionException' })

export type MissingVersionException = Static<typeof MissingVersionExceptionSchema>

export const UpdateContainerInstancesStateResponseSchema = Type.Object(
  {
    containerInstances: Type.Optional(
      Type.Intersect([
        ContainerInstancesSchema,
        Type.Any({ description: 'The list of container instances.' }),
      ]),
    ),
    failures: Type.Optional(
      Type.Intersect([
        FailuresSchema,
        Type.Any({ description: 'Any failures associated with the call.' }),
      ]),
    ),
  },
  { ref: 'UpdateContainerInstancesStateResponse' },
)

export type UpdateContainerInstancesStateResponse = Static<
  typeof UpdateContainerInstancesStateResponseSchema
>

export const UpdateContainerInstancesStateRequestSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the container instance to update. If you do not specify a cluster, the default cluster is assumed.',
        }),
      ]),
    ),
    containerInstances: Type.Intersect([
      StringListSchema,
      Type.Any({ description: 'A list of up to 10 container instance IDs or full ARN entries.' }),
    ]),
    status: Type.Intersect([
      ContainerInstanceStatusSchema,
      Type.Any({
        description:
          "The container instance state to update the container instance with. The only valid values for this action are <code>ACTIVE</code> and <code>DRAINING</code>. A container instance can only be updated to <code>DRAINING</code> status once it has reached an <code>ACTIVE</code> state. If a container instance is in <code>REGISTERING</code>, <code>DEREGISTERING</code>, or <code>REGISTRATION_FAILED</code> state you can describe the container instance but can't update the container instance state.",
      }),
    ]),
  },
  { ref: 'UpdateContainerInstancesStateRequest' },
)

export type UpdateContainerInstancesStateRequest = Static<
  typeof UpdateContainerInstancesStateRequestSchema
>

export const UpdateServiceResponseSchema = Type.Object(
  {
    service: Type.Optional(
      Type.Intersect([
        ServiceSchema,
        Type.Any({
          description: 'The full description of your service following the update call.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateServiceResponse', examples: [{}] },
)

export type UpdateServiceResponse = Static<typeof UpdateServiceResponseSchema>

export const UpdateServiceRequestSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The short name or full Amazon Resource Name (ARN) of the cluster that your service runs on. If you do not specify a cluster, the default cluster is assumed.',
        }),
      ]),
    ),
    service: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the service to update.' }),
    ]),
    desiredCount: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            'The number of instantiations of the task to place and keep running in your service.',
        }),
      ]),
    ),
    taskDefinition: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>family</code> and <code>revision</code> (<code>family:revision</code>) or full ARN of the task definition to run in your service. If a <code>revision</code> is not specified, the latest <code>ACTIVE</code> revision is used. If you modify the task definition with <code>UpdateService</code>, Amazon ECS spawns a task with the new version of the task definition and then stops an old task after the new version is running.',
        }),
      ]),
    ),
    capacityProviderStrategy: Type.Optional(
      Type.Intersect([
        CapacityProviderStrategySchema,
        Type.Any({
          description:
            "<p>The capacity provider strategy to update the service to use.</p> <p>if the service uses the default capacity provider strategy for the cluster, the service can be updated to use one or more capacity providers as opposed to the default capacity provider strategy. However, when a service is using a capacity provider strategy that's not the default capacity provider strategy, the service can't be updated to use the cluster's default capacity provider strategy.</p> <p>A capacity provider strategy consists of one or more capacity providers along with the <code>base</code> and <code>weight</code> to assign to them. A capacity provider must be associated with the cluster to be used in a capacity provider strategy. The <a>PutClusterCapacityProviders</a> API is used to associate a capacity provider with a cluster. Only capacity providers with an <code>ACTIVE</code> or <code>UPDATING</code> status can be used.</p> <p>If specifying a capacity provider that uses an Auto Scaling group, the capacity provider must already be created. New capacity providers can be created with the <a>CreateCapacityProvider</a> API operation.</p> <p>To use a Fargate capacity provider, specify either the <code>FARGATE</code> or <code>FARGATE_SPOT</code> capacity providers. The Fargate capacity providers are available to all accounts and only need to be associated with a cluster to be used.</p> <p>The <a>PutClusterCapacityProviders</a> API operation is used to update the list of available capacity providers for a cluster after the cluster is created.</p> <p/>",
        }),
      ]),
    ),
    deploymentConfiguration: Type.Optional(
      Type.Intersect([
        DeploymentConfigurationSchema,
        Type.Any({
          description:
            'Optional deployment parameters that control how many tasks run during the deployment and the ordering of stopping and starting tasks.',
        }),
      ]),
    ),
    networkConfiguration: Type.Optional(
      Type.Intersect([
        NetworkConfigurationSchema,
        Type.Any({
          description: 'An object representing the network configuration for the service.',
        }),
      ]),
    ),
    placementConstraints: Type.Optional(
      Type.Intersect([
        PlacementConstraintsSchema,
        Type.Any({
          description:
            '<p>An array of task placement constraint objects to update the service to use. If no value is specified, the existing placement constraints for the service will remain unchanged. If this value is specified, it will override any existing placement constraints defined for the service. To remove all existing placement constraints, specify an empty array.</p> <p>You can specify a maximum of 10 constraints for each task. This limit includes constraints in the task definition and those specified at runtime.</p>',
        }),
      ]),
    ),
    placementStrategy: Type.Optional(
      Type.Intersect([
        PlacementStrategiesSchema,
        Type.Any({
          description:
            '<p>The task placement strategy objects to update the service to use. If no value is specified, the existing placement strategy for the service will remain unchanged. If this value is specified, it will override the existing placement strategy defined for the service. To remove an existing placement strategy, specify an empty object.</p> <p>You can specify a maximum of five strategy rules for each service.</p>',
        }),
      ]),
    ),
    platformVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The platform version that your tasks in the service run on. A platform version is only specified for tasks using the Fargate launch type. If a platform version is not specified, the <code>LATEST</code> platform version is used. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate Platform Versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    forceNewDeployment: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Determines whether to force a new deployment of the service. By default, deployments aren't forced. You can use this option to start a new deployment with no service definition changes. For example, you can update a service's tasks to use a newer Docker image with the same image/tag combination (<code>my_image:latest</code>) or to roll Fargate tasks onto a newer platform version.",
        }),
      ]),
    ),
    healthCheckGracePeriodSeconds: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            "The period of time, in seconds, that the Amazon ECS service scheduler ignores unhealthy Elastic Load Balancing target health checks after a task has first started. This is only valid if your service is configured to use a load balancer. If your service's tasks take a while to start and respond to Elastic Load Balancing health checks, you can specify a health check grace period of up to 2,147,483,647 seconds. During that time, the Amazon ECS service scheduler ignores the Elastic Load Balancing health check status. This grace period can prevent the ECS service scheduler from marking tasks as unhealthy and stopping them before they have time to come up.",
        }),
      ]),
    ),
    enableExecuteCommand: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            '<p>If <code>true</code>, this enables execute command functionality on all task containers.</p> <p>If you do not want to override the value that was set when the service was created, you can set this to <code>null</code> when performing this action.</p>',
        }),
      ]),
    ),
    enableECSManagedTags: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            '<p>Determines whether to turn on Amazon ECS managed tags for the tasks in the service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-using-tags.html">Tagging Your Amazon ECS Resources</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>Only tasks launched after the update will reflect the update. To update the tags on all tasks, set <code>forceNewDeployment</code> to <code>true</code>, so that Amazon ECS starts new tasks with the updated tags.</p>',
        }),
      ]),
    ),
    loadBalancers: Type.Optional(
      Type.Intersect([
        LoadBalancersSchema,
        Type.Any({
          description:
            '<p>A list of Elastic Load Balancing load balancer objects. It contains the load balancer name, the container name, and the container port to access from the load balancer. The container name is as it appears in a container definition.</p> <p>When you add, update, or remove a load balancer configuration, Amazon ECS starts new tasks with the updated Elastic Load Balancing configuration, and then stops the old tasks when the new tasks are running.</p> <p>For services that use rolling updates, you can add, update, or remove Elastic Load Balancing target groups. You can update from a single target group to multiple target groups and from multiple target groups to a single target group.</p> <p>For services that use blue/green deployments, you can update Elastic Load Balancing target groups by using <code> <a href="https://docs.aws.amazon.com/codedeploy/latest/APIReference/API_CreateDeployment.html">CreateDeployment</a> </code> through CodeDeploy. Note that multiple target groups are not supported for blue/green deployments. For more information see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/register-multiple-targetgroups.html">Register multiple target groups with a service</a> in the <i>Amazon Elastic Container Service Developer Guide</i>. </p> <p>For services that use the external deployment controller, you can add, update, or remove load balancers by using <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_CreateTaskSet.html">CreateTaskSet</a>. Note that multiple target groups are not supported for external deployments. For more information see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/register-multiple-targetgroups.html">Register multiple target groups with a service</a> in the <i>Amazon Elastic Container Service Developer Guide</i>. </p> <p>You can remove existing <code>loadBalancers</code> by passing an empty list.</p>',
        }),
      ]),
    ),
    propagateTags: Type.Optional(
      Type.Intersect([
        PropagateTagsSchema,
        Type.Any({
          description:
            "<p>Determines whether to propagate the tags from the task definition or the service to the task. If no value is specified, the tags aren't propagated.</p> <p>Only tasks launched after the update will reflect the update. To update the tags on all tasks, set <code>forceNewDeployment</code> to <code>true</code>, so that Amazon ECS starts new tasks with the updated tags.</p>",
        }),
      ]),
    ),
    serviceRegistries: Type.Optional(
      Type.Intersect([
        ServiceRegistriesSchema,
        Type.Any({
          description:
            '<p>The details for the service discovery registries to assign to this service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-discovery.html">Service Discovery</a>.</p> <p>When you add, update, or remove the service registries configuration, Amazon ECS starts new tasks with the updated service registries configuration, and then stops the old tasks when the new tasks are running.</p> <p>You can remove existing <code>serviceRegistries</code> by passing an empty list.</p>',
        }),
      ]),
    ),
    serviceConnectConfiguration: Type.Optional(
      Type.Intersect([
        ServiceConnectConfigurationSchema,
        Type.Any({
          description:
            '<p>The configuration for this service to discover and connect to services, and be discovered by, and connected from, other services within a namespace.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateServiceRequest' },
)

export type UpdateServiceRequest = Static<typeof UpdateServiceRequestSchema>

export const UpdateServicePrimaryTaskSetResponseSchema = Type.Object(
  {
    taskSet: Type.Optional(
      Type.Intersect([TaskSetSchema, Type.Any({ description: 'The details about the task set.' })]),
    ),
  },
  { ref: 'UpdateServicePrimaryTaskSetResponse' },
)

export type UpdateServicePrimaryTaskSetResponse = Static<
  typeof UpdateServicePrimaryTaskSetResponseSchema
>

export const UpdateServicePrimaryTaskSetRequestSchema = Type.Object(
  {
    cluster: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service that the task set exists in.',
      }),
    ]),
    service: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The short name or full Amazon Resource Name (ARN) of the service that the task set exists in.',
      }),
    ]),
    primaryTaskSet: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The short name or full Amazon Resource Name (ARN) of the task set to set as the primary task set in the deployment.',
      }),
    ]),
  },
  { ref: 'UpdateServicePrimaryTaskSetRequest' },
)

export type UpdateServicePrimaryTaskSetRequest = Static<
  typeof UpdateServicePrimaryTaskSetRequestSchema
>

export const UpdateTaskProtectionResponseSchema = Type.Object(
  {
    protectedTasks: Type.Optional(
      Type.Intersect([
        ProtectedTasksSchema,
        Type.Any({
          description:
            '<p>A list of tasks with the following information.</p> <ul> <li> <p> <code>taskArn</code>: The task ARN.</p> </li> <li> <p> <code>protectionEnabled</code>: The protection status of the task. If scale-in protection is turned on for a task, the value is <code>true</code>. Otherwise, it is <code>false</code>.</p> </li> <li> <p> <code>expirationDate</code>: The epoch time when protection for the task will expire.</p> </li> </ul>',
        }),
      ]),
    ),
    failures: Type.Optional(
      Type.Intersect([
        FailuresSchema,
        Type.Any({ description: 'Any failures associated with the call.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateTaskProtectionResponse',
    examples: [
      {
        failures: [],
        protectedTasks: [
          {
            protectionEnabled: false,
            taskArn: 'arn:aws:ecs:us-west-2:012345678910:task/b8b1cf532d0e46ba8d44a40d1de16772',
          },
        ],
      },
    ],
  },
)

export type UpdateTaskProtectionResponse = Static<typeof UpdateTaskProtectionResponseSchema>

export const UpdateTaskProtectionRequestSchema = Type.Object(
  {
    cluster: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service that the task sets exist in.',
      }),
    ]),
    tasks: Type.Intersect([
      StringListSchema,
      Type.Any({ description: 'A list of up to 10 task IDs or full ARN entries.' }),
    ]),
    protectionEnabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Specify <code>true</code> to mark a task for protection and <code>false</code> to unset protection, making it eligible for termination.',
      }),
    ]),
    expiresInMinutes: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            '<p>If you set <code>protectionEnabled</code> to <code>true</code>, you can specify the duration for task protection in minutes. You can specify a value from 1 minute to up to 2,880 minutes (48 hours). During this time, your task will not be terminated by scale-in events from Service Auto Scaling or deployments. After this time period lapses, <code>protectionEnabled</code> will be reset to <code>false</code>.</p> <p>If you don’t specify the time, then the task is automatically protected for 120 minutes (2 hours).</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateTaskProtectionRequest' },
)

export type UpdateTaskProtectionRequest = Static<typeof UpdateTaskProtectionRequestSchema>

export const UpdateTaskSetResponseSchema = Type.Object(
  {
    taskSet: Type.Optional(
      Type.Intersect([TaskSetSchema, Type.Any({ description: 'Details about the task set.' })]),
    ),
  },
  { ref: 'UpdateTaskSetResponse' },
)

export type UpdateTaskSetResponse = Static<typeof UpdateTaskSetResponseSchema>

export const UpdateTaskSetRequestSchema = Type.Object(
  {
    cluster: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service that the task set is found in.',
      }),
    ]),
    service: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The short name or full Amazon Resource Name (ARN) of the service that the task set is found in.',
      }),
    ]),
    taskSet: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The short name or full Amazon Resource Name (ARN) of the task set to update.',
      }),
    ]),
    scale: Type.Intersect([
      ScaleSchema,
      Type.Any({
        description:
          'A floating-point percentage of the desired number of tasks to place and keep running in the task set.',
      }),
    ]),
  },
  { ref: 'UpdateTaskSetRequest' },
)

export type UpdateTaskSetRequest = Static<typeof UpdateTaskSetRequestSchema>

export const ProxyConfigurationPropertiesSchema = Type.Array(KeyValuePairSchema, {
  ref: 'ProxyConfigurationProperties',
})

export type ProxyConfigurationProperties = Static<typeof ProxyConfigurationPropertiesSchema>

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
