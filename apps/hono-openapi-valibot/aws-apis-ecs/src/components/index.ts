import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const CapacityProviderStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'INACTIVE']),
  v.metadata({ ref: 'CapacityProviderStatus' }),
)

export type CapacityProviderStatus = v.InferOutput<typeof CapacityProviderStatusSchema>

export const ManagedScalingStatusSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.metadata({ ref: 'ManagedScalingStatus' }),
)

export type ManagedScalingStatus = v.InferOutput<typeof ManagedScalingStatusSchema>

export const ManagedScalingTargetCapacitySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'ManagedScalingTargetCapacity' }),
)

export type ManagedScalingTargetCapacity = v.InferOutput<typeof ManagedScalingTargetCapacitySchema>

export const ManagedScalingStepSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
  v.metadata({ ref: 'ManagedScalingStepSize' }),
)

export type ManagedScalingStepSize = v.InferOutput<typeof ManagedScalingStepSizeSchema>

export const ManagedScalingInstanceWarmupPeriodSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)),
  v.metadata({ ref: 'ManagedScalingInstanceWarmupPeriod' }),
)

export type ManagedScalingInstanceWarmupPeriod = v.InferOutput<
  typeof ManagedScalingInstanceWarmupPeriodSchema
>

export const ManagedScalingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        status: v.intersect([
          ManagedScalingStatusSchema,
          v.pipe(
            v.any(),
            v.description('Determines whether to use managed scaling for the capacity provider.'),
          ),
        ]),
        targetCapacity: v.intersect([
          ManagedScalingTargetCapacitySchema,
          v.pipe(
            v.any(),
            v.description(
              'The target capacity utilization as a percentage for the capacity provider. The specified value must be greater than <code>0</code> and less than or equal to <code>100</code>. For example, if you want the capacity provider to maintain 10% spare capacity, then that means the utilization is 90%, so use a <code>targetCapacity</code> of <code>90</code>. The default value of <code>100</code> percent results in the Amazon EC2 instances in your Auto Scaling group being completely used.',
            ),
          ),
        ]),
        minimumScalingStepSize: v.intersect([
          ManagedScalingStepSizeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The minimum number of Amazon EC2 instances that Amazon ECS will scale out at one time. The scale in process is not affected by this parameter If this parameter is omitted, the default value of <code>1</code> is used.</p> <p>When additional capacity is required, Amazon ECS will scale up the minimum scaling step size even if the actual demand is less than the minimum scaling step size.</p> <p>If you use a capacity provider with an Auto Scaling group configured with more than one Amazon EC2 instance type or Availability Zone, Amazon ECS will scale up by the exact minimum scaling step size value and will ignore both the maximum scaling step size as well as the capacity demand.</p>',
            ),
          ),
        ]),
        maximumScalingStepSize: v.intersect([
          ManagedScalingStepSizeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of Amazon EC2 instances that Amazon ECS will scale out at one time. The scale in process is not affected by this parameter. If this parameter is omitted, the default value of <code>10000</code> is used.',
            ),
          ),
        ]),
        instanceWarmupPeriod: v.intersect([
          ManagedScalingInstanceWarmupPeriodSchema,
          v.pipe(
            v.any(),
            v.description(
              'The period of time, in seconds, after a newly launched Amazon EC2 instance can contribute to CloudWatch metrics for Auto Scaling group. If this parameter is omitted, the default value of <code>300</code> seconds is used.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The managed scaling settings for the Auto Scaling group capacity provider.</p> <p>When managed scaling is turned on, Amazon ECS manages the scale-in and scale-out actions of the Auto Scaling group. Amazon ECS manages a target tracking scaling policy using an Amazon ECS managed CloudWatch metric with the specified <code>targetCapacity</code> value as the target value for the metric. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/asg-capacity-providers.html#asg-capacity-providers-managed-scaling">Using managed scaling</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>If managed scaling is off, the user must manage the scaling of the Auto Scaling group.</p>',
    ),
  ),
  v.metadata({ ref: 'ManagedScaling' }),
)

export type ManagedScaling = v.InferOutput<typeof ManagedScalingSchema>

export const ManagedTerminationProtectionSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.metadata({ ref: 'ManagedTerminationProtection' }),
)

export type ManagedTerminationProtection = v.InferOutput<typeof ManagedTerminationProtectionSchema>

export const AutoScalingGroupProviderSchema = v.pipe(
  v.pipe(
    v.object({
      autoScalingGroupArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) that identifies the Auto Scaling group, or the Auto Scaling group name.',
          ),
        ),
      ]),
      managedScaling: v.optional(
        v.intersect([
          ManagedScalingSchema,
          v.pipe(
            v.any(),
            v.description(
              'he managed scaling settings for the Auto Scaling group capacity provider.',
            ),
          ),
        ]),
      ),
      managedTerminationProtection: v.optional(
        v.intersect([
          ManagedTerminationProtectionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The managed termination protection setting to use for the Auto Scaling group capacity provider. This determines whether the Auto Scaling group has managed termination protection. The default is off.</p> <important> <p>When using managed termination protection, managed scaling must also be used otherwise managed termination protection doesn\'t work.</p> </important> <p>When managed termination protection is on, Amazon ECS prevents the Amazon EC2 instances in an Auto Scaling group that contain tasks from being terminated during a scale-in action. The Auto Scaling group and each instance in the Auto Scaling group must have instance protection from scale-in actions on as well. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-instance-termination.html#instance-protection">Instance Protection</a> in the <i>Auto Scaling User Guide</i>.</p> <p>When managed termination protection is off, your Amazon EC2 instances aren\'t protected from termination when the Auto Scaling group scales in.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description('The details of the Auto Scaling group for the capacity provider.'),
  ),
  v.metadata({ ref: 'AutoScalingGroupProvider' }),
)

export type AutoScalingGroupProvider = v.InferOutput<typeof AutoScalingGroupProviderSchema>

export const CapacityProviderUpdateStatusSchema = v.pipe(
  v.picklist([
    'DELETE_IN_PROGRESS',
    'DELETE_COMPLETE',
    'DELETE_FAILED',
    'UPDATE_IN_PROGRESS',
    'UPDATE_COMPLETE',
    'UPDATE_FAILED',
  ]),
  v.metadata({ ref: 'CapacityProviderUpdateStatus' }),
)

export type CapacityProviderUpdateStatus = v.InferOutput<typeof CapacityProviderUpdateStatusSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        key: v.intersect([
          TagKeySchema,
          v.pipe(
            v.any(),
            v.description(
              'One part of a key-value pair that make up a tag. A <code>key</code> is a general label that acts like a category for more specific tag values.',
            ),
          ),
        ]),
        value: v.intersect([
          TagValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The optional part of a key-value pair that make up a tag. A <code>value</code> acts as a descriptor within a tag category (key).',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The metadata that you apply to a resource to help you categorize and organize them. Each tag consists of a key and an optional value. You define them.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagsSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'Tags' }),
)

export type Tags = v.InferOutput<typeof TagsSchema>

export const CapacityProviderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        capacityProviderArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) that identifies the capacity provider.'),
          ),
        ]),
        name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the capacity provider.')),
        ]),
        status: v.intersect([
          CapacityProviderStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The current status of the capacity provider. Only capacity providers in an <code>ACTIVE</code> state can be used in a cluster. When a capacity provider is successfully deleted, it has an <code>INACTIVE</code> status.',
            ),
          ),
        ]),
        autoScalingGroupProvider: v.intersect([
          AutoScalingGroupProviderSchema,
          v.pipe(
            v.any(),
            v.description('The Auto Scaling group settings for the capacity provider.'),
          ),
        ]),
        updateStatus: v.intersect([
          CapacityProviderUpdateStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The update status of the capacity provider. The following are the possible states that is returned.</p> <dl> <dt>DELETE_IN_PROGRESS</dt> <dd> <p>The capacity provider is in the process of being deleted.</p> </dd> <dt>DELETE_COMPLETE</dt> <dd> <p>The capacity provider was successfully deleted and has an <code>INACTIVE</code> status.</p> </dd> <dt>DELETE_FAILED</dt> <dd> <p>The capacity provider can't be deleted. The update status reason provides further details about why the delete failed.</p> </dd> </dl>",
            ),
          ),
        ]),
        updateStatusReason: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The update status reason. This provides further details about the update status for the capacity provider.',
            ),
          ),
        ]),
        tags: v.intersect([
          TagsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The metadata that you apply to the capacity provider to help you categorize and organize it. Each tag consists of a key and an optional value. You define both.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description('The details for a capacity provider.'),
  ),
  v.metadata({ ref: 'CapacityProvider' }),
)

export type CapacityProvider = v.InferOutput<typeof CapacityProviderSchema>

export const CreateCapacityProviderResponseSchema = v.pipe(
  v.partial(
    v.object({
      capacityProvider: v.intersect([
        CapacityProviderSchema,
        v.pipe(v.any(), v.description('The full description of the new capacity provider.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateCapacityProviderResponse' }),
)

export type CreateCapacityProviderResponse = v.InferOutput<
  typeof CreateCapacityProviderResponseSchema
>

export const CreateCapacityProviderRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the capacity provider. Up to 255 characters are allowed. They include letters (both upper and lowercase letters), numbers, underscores (_), and hyphens (-). The name can\'t be prefixed with "<code>aws</code>", "<code>ecs</code>", or "<code>fargate</code>".',
        ),
      ),
    ]),
    autoScalingGroupProvider: v.intersect([
      AutoScalingGroupProviderSchema,
      v.pipe(
        v.any(),
        v.description('The details of the Auto Scaling group for the capacity provider.'),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The metadata that you apply to the capacity provider to categorize and organize them more conveniently. Each tag consists of a key and an optional value. You define both of them.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateCapacityProviderRequest' }),
)

export type CreateCapacityProviderRequest = v.InferOutput<
  typeof CreateCapacityProviderRequestSchema
>

export const ServerExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ServerException' }))

export type ServerException = v.InferOutput<typeof ServerExceptionSchema>

export const ClientExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ClientException' }))

export type ClientException = v.InferOutput<typeof ClientExceptionSchema>

export const InvalidParameterExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidParameterException' }),
)

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const UpdateInProgressExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UpdateInProgressException' }),
)

export type UpdateInProgressException = v.InferOutput<typeof UpdateInProgressExceptionSchema>

export const ExecuteCommandLoggingSchema = v.pipe(
  v.picklist(['NONE', 'DEFAULT', 'OVERRIDE']),
  v.metadata({ ref: 'ExecuteCommandLogging' }),
)

export type ExecuteCommandLogging = v.InferOutput<typeof ExecuteCommandLoggingSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const ExecuteCommandLogConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cloudWatchLogGroupName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the CloudWatch log group to send logs to.</p> <note> <p>The CloudWatch log group must already be created.</p> </note>',
            ),
          ),
        ]),
        cloudWatchEncryptionEnabled: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines whether to use encryption on the CloudWatch logs. If not specified, encryption will be off.',
            ),
          ),
        ]),
        s3BucketName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the S3 bucket to send logs to.</p> <note> <p>The S3 bucket must already be created.</p> </note>',
            ),
          ),
        ]),
        s3EncryptionEnabled: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines whether to use encryption on the S3 logs. If not specified, encryption is not used.',
            ),
          ),
        ]),
        s3KeyPrefix: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('An optional folder in the S3 bucket to place logs in.')),
        ]),
      }),
    ),
    v.description(
      'The log configuration for the results of the execute command actions. The logs can be sent to CloudWatch Logs or an Amazon S3 bucket.',
    ),
  ),
  v.metadata({ ref: 'ExecuteCommandLogConfiguration' }),
)

export type ExecuteCommandLogConfiguration = v.InferOutput<
  typeof ExecuteCommandLogConfigurationSchema
>

export const ExecuteCommandConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        kmsKeyId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specify an Key Management Service key ID to encrypt the data between the local client and the container.',
            ),
          ),
        ]),
        logging: v.intersect([
          ExecuteCommandLoggingSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The log setting to use for redirecting logs for your execute command results. The following log settings are available.</p> <ul> <li> <p> <code>NONE</code>: The execute command session is not logged.</p> </li> <li> <p> <code>DEFAULT</code>: The <code>awslogs</code> configuration in the task definition is used. If no logging parameter is specified, it defaults to this value. If no <code>awslogs</code> log driver is configured in the task definition, the output won't be logged.</p> </li> <li> <p> <code>OVERRIDE</code>: Specify the logging details as a part of <code>logConfiguration</code>. If the <code>OVERRIDE</code> logging option is specified, the <code>logConfiguration</code> is required.</p> </li> </ul>",
            ),
          ),
        ]),
        logConfiguration: v.intersect([
          ExecuteCommandLogConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The log configuration for the results of the execute command actions. The logs can be sent to CloudWatch Logs or an Amazon S3 bucket. When <code>logging=OVERRIDE</code> is specified, a <code>logConfiguration</code> must be provided.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The details of the execute command configuration.'),
  ),
  v.metadata({ ref: 'ExecuteCommandConfiguration' }),
)

export type ExecuteCommandConfiguration = v.InferOutput<typeof ExecuteCommandConfigurationSchema>

export const ClusterConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        executeCommandConfiguration: v.intersect([
          ExecuteCommandConfigurationSchema,
          v.pipe(v.any(), v.description('The details of the execute command configuration.')),
        ]),
      }),
    ),
    v.description('The execute command configuration for the cluster.'),
  ),
  v.metadata({ ref: 'ClusterConfiguration' }),
)

export type ClusterConfiguration = v.InferOutput<typeof ClusterConfigurationSchema>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const KeyValuePairSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the key-value pair. For environment variables, this is the name of the environment variable.',
            ),
          ),
        ]),
        value: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The value of the key-value pair. For environment variables, this is the value of the environment variable.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A key-value pair object.'),
  ),
  v.metadata({ ref: 'KeyValuePair' }),
)

export type KeyValuePair = v.InferOutput<typeof KeyValuePairSchema>

export const StatisticsSchema = v.pipe(
  v.array(KeyValuePairSchema),
  v.metadata({ ref: 'Statistics' }),
)

export type Statistics = v.InferOutput<typeof StatisticsSchema>

export const ClusterSettingNameSchema = v.pipe(
  v.literal('containerInsights'),
  v.metadata({ ref: 'ClusterSettingName' }),
)

export type ClusterSettingName = v.InferOutput<typeof ClusterSettingNameSchema>

export const ClusterSettingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          ClusterSettingNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the cluster setting. The value is <code>containerInsights</code> .',
            ),
          ),
        ]),
        value: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The value to set for the cluster setting. The supported values are <code>enabled</code> and <code>disabled</code>. </p> <p>If you set <code>name</code> to <code>containerInsights</code> and <code>value</code> to <code>enabled</code>, CloudWatch Container Insights will be on for the cluster, otherwise it will be off unless the <code>containerInsights</code> account setting is turned on. If a cluster value is specified, it will override the <code>containerInsights</code> value set with <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_PutAccountSetting.html">PutAccountSetting</a> or <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_PutAccountSettingDefault.html">PutAccountSettingDefault</a>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The settings to use when creating a cluster. This parameter is used to turn on CloudWatch Container Insights for a cluster.',
    ),
  ),
  v.metadata({ ref: 'ClusterSetting' }),
)

export type ClusterSetting = v.InferOutput<typeof ClusterSettingSchema>

export const ClusterSettingsSchema = v.pipe(
  v.array(ClusterSettingSchema),
  v.metadata({ ref: 'ClusterSettings' }),
)

export type ClusterSettings = v.InferOutput<typeof ClusterSettingsSchema>

export const StringListSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'StringList' }))

export type StringList = v.InferOutput<typeof StringListSchema>

export const CapacityProviderStrategyItemWeightSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
  v.metadata({ ref: 'CapacityProviderStrategyItemWeight' }),
)

export type CapacityProviderStrategyItemWeight = v.InferOutput<
  typeof CapacityProviderStrategyItemWeightSchema
>

export const CapacityProviderStrategyItemBaseSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100000)),
  v.metadata({ ref: 'CapacityProviderStrategyItemBase' }),
)

export type CapacityProviderStrategyItemBase = v.InferOutput<
  typeof CapacityProviderStrategyItemBaseSchema
>

export const CapacityProviderStrategyItemSchema = v.pipe(
  v.pipe(
    v.object({
      capacityProvider: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The short name of the capacity provider.')),
      ]),
      weight: v.optional(
        v.intersect([
          CapacityProviderStrategyItemWeightSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The <i>weight</i> value designates the relative percentage of the total number of tasks launched that should use the specified capacity provider. The <code>weight</code> value is taken into consideration after the <code>base</code> value, if defined, is satisfied.</p> <p>If no <code>weight</code> value is specified, the default value of <code>0</code> is used. When multiple capacity providers are specified within a capacity provider strategy, at least one of the capacity providers must have a weight value greater than zero and any capacity providers with a weight of <code>0</code> can't be used to place tasks. If you specify multiple capacity providers in a strategy that all have a weight of <code>0</code>, any <code>RunTask</code> or <code>CreateService</code> actions using the capacity provider strategy will fail.</p> <p>An example scenario for using weights is defining a strategy that contains two capacity providers and both have a weight of <code>1</code>, then when the <code>base</code> is satisfied, the tasks will be split evenly across the two capacity providers. Using that same logic, if you specify a weight of <code>1</code> for <i>capacityProviderA</i> and a weight of <code>4</code> for <i>capacityProviderB</i>, then for every one task that's run using <i>capacityProviderA</i>, four tasks would use <i>capacityProviderB</i>.</p>",
            ),
          ),
        ]),
      ),
      base: v.optional(
        v.intersect([
          CapacityProviderStrategyItemBaseSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <i>base</i> value designates how many tasks, at a minimum, to run on the specified capacity provider. Only one capacity provider in a capacity provider strategy can have a <i>base</i> defined. If no value is specified, the default value of <code>0</code> is used.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>The details of a capacity provider strategy. A capacity provider strategy can be set when using the <a>RunTask</a> or <a>CreateCluster</a> APIs or as the default capacity provider strategy for a cluster with the <a>CreateCluster</a> API.</p> <p>Only capacity providers that are already associated with a cluster and have an <code>ACTIVE</code> or <code>UPDATING</code> status can be used in a capacity provider strategy. The <a>PutClusterCapacityProviders</a> API is used to associate a capacity provider with a cluster.</p> <p>If specifying a capacity provider that uses an Auto Scaling group, the capacity provider must already be created. New Auto Scaling group capacity providers can be created with the <a>CreateCapacityProvider</a> API operation.</p> <p>To use a Fargate capacity provider, specify either the <code>FARGATE</code> or <code>FARGATE_SPOT</code> capacity providers. The Fargate capacity providers are available to all accounts and only need to be associated with a cluster to be used in a capacity provider strategy.</p> <p>A capacity provider strategy may contain a maximum of 6 capacity providers.</p>',
    ),
  ),
  v.metadata({ ref: 'CapacityProviderStrategyItem' }),
)

export type CapacityProviderStrategyItem = v.InferOutput<typeof CapacityProviderStrategyItemSchema>

export const CapacityProviderStrategySchema = v.pipe(
  v.array(CapacityProviderStrategyItemSchema),
  v.metadata({ ref: 'CapacityProviderStrategy' }),
)

export type CapacityProviderStrategy = v.InferOutput<typeof CapacityProviderStrategySchema>

export const AttachmentDetailsSchema = v.pipe(
  v.array(KeyValuePairSchema),
  v.metadata({ ref: 'AttachmentDetails' }),
)

export type AttachmentDetails = v.InferOutput<typeof AttachmentDetailsSchema>

export const AttachmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The unique identifier for the attachment.')),
        ]),
        type: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of the attachment, such as <code>ElasticNetworkInterface</code>.',
            ),
          ),
        ]),
        status: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The status of the attachment. Valid values are <code>PRECREATED</code>, <code>CREATED</code>, <code>ATTACHING</code>, <code>ATTACHED</code>, <code>DETACHING</code>, <code>DETACHED</code>, <code>DELETED</code>, and <code>FAILED</code>.',
            ),
          ),
        ]),
        details: v.intersect([
          AttachmentDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Details of the attachment. For elastic network interfaces, this includes the network interface ID, the MAC address, the subnet ID, and the private IPv4 address.',
            ),
          ),
        ]),
      }),
    ),
    v.description('An object representing a container instance or task attachment.'),
  ),
  v.metadata({ ref: 'Attachment' }),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const AttachmentsSchema = v.pipe(
  v.array(AttachmentSchema),
  v.metadata({ ref: 'Attachments' }),
)

export type Attachments = v.InferOutput<typeof AttachmentsSchema>

export const ClusterServiceConnectDefaultsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        namespace: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The namespace name or full Amazon Resource Name (ARN) of the Cloud Map namespace. When you create a service and don't specify a Service Connect configuration, this namespace is used.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Use this parameter to set a default Service Connect namespace. After you set a default Service Connect namespace, any new services with Service Connect turned on that are created in the cluster are added as client services in the namespace. This setting only applies to new services that set the <code>enabled</code> parameter to <code>true</code> in the <code>ServiceConnectConfiguration</code>. You can set the namespace of each service individually in the <code>ServiceConnectConfiguration</code> to override this default parameter.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'ClusterServiceConnectDefaults' }),
)

export type ClusterServiceConnectDefaults = v.InferOutput<
  typeof ClusterServiceConnectDefaultsSchema
>

export const ClusterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        clusterArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) that identifies the cluster. For more information about the ARN format, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-account-settings.html#ecs-resource-ids">Amazon Resource Name (ARN)</a> in the <i>Amazon ECS Developer Guide</i>.',
            ),
          ),
        ]),
        clusterName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('A user-generated string that you use to identify your cluster.'),
          ),
        ]),
        configuration: v.intersect([
          ClusterConfigurationSchema,
          v.pipe(v.any(), v.description('The execute command configuration for the cluster.')),
        ]),
        status: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The status of the cluster. The following are the possible states that are returned.</p> <dl> <dt>ACTIVE</dt> <dd> <p>The cluster is ready to accept tasks and if applicable you can register container instances with the cluster.</p> </dd> <dt>PROVISIONING</dt> <dd> <p>The cluster has capacity providers that are associated with it and the resources needed for the capacity provider are being created.</p> </dd> <dt>DEPROVISIONING</dt> <dd> <p>The cluster has capacity providers that are associated with it and the resources needed for the capacity provider are being deleted.</p> </dd> <dt>FAILED</dt> <dd> <p>The cluster has capacity providers that are associated with it and the resources needed for the capacity provider have failed to create.</p> </dd> <dt>INACTIVE</dt> <dd> <p>The cluster has been deleted. Clusters with an <code>INACTIVE</code> status may remain discoverable in your account for a period of time. However, this behavior is subject to change in the future. We don't recommend that you rely on <code>INACTIVE</code> clusters persisting.</p> </dd> </dl>",
            ),
          ),
        ]),
        registeredContainerInstancesCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of container instances registered into the cluster. This includes container instances in both <code>ACTIVE</code> and <code>DRAINING</code> status.',
            ),
          ),
        ]),
        runningTasksCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of tasks in the cluster that are in the <code>RUNNING</code> state.',
            ),
          ),
        ]),
        pendingTasksCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of tasks in the cluster that are in the <code>PENDING</code> state.',
            ),
          ),
        ]),
        activeServicesCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of services that are running on the cluster in an <code>ACTIVE</code> state. You can view these services with <a>ListServices</a>.',
            ),
          ),
        ]),
        statistics: v.intersect([
          StatisticsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Additional information about your clusters that are separated by launch type. They include the following:</p> <ul> <li> <p>runningEC2TasksCount</p> </li> <li> <p>RunningFargateTasksCount</p> </li> <li> <p>pendingEC2TasksCount</p> </li> <li> <p>pendingFargateTasksCount</p> </li> <li> <p>activeEC2ServiceCount</p> </li> <li> <p>activeFargateServiceCount</p> </li> <li> <p>drainingEC2ServiceCount</p> </li> <li> <p>drainingFargateServiceCount</p> </li> </ul>',
            ),
          ),
        ]),
        tags: v.intersect([
          TagsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The metadata that you apply to the cluster to help you categorize and organize them. Each tag consists of a key and an optional value. You define both.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
            ),
          ),
        ]),
        settings: v.intersect([
          ClusterSettingsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The settings for the cluster. This parameter indicates whether CloudWatch Container Insights is on or off for a cluster.',
            ),
          ),
        ]),
        capacityProviders: v.intersect([
          StringListSchema,
          v.pipe(v.any(), v.description('The capacity providers associated with the cluster.')),
        ]),
        defaultCapacityProviderStrategy: v.intersect([
          CapacityProviderStrategySchema,
          v.pipe(
            v.any(),
            v.description(
              'The default capacity provider strategy for the cluster. When services or tasks are run in the cluster with no launch type or capacity provider strategy specified, the default capacity provider strategy is used.',
            ),
          ),
        ]),
        attachments: v.intersect([
          AttachmentsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The resources attached to a cluster. When using a capacity provider with a cluster, the capacity provider and associated resources are returned as cluster attachments.',
            ),
          ),
        ]),
        attachmentsStatus: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the capacity providers associated with the cluster. The following are the states that are returned.</p> <dl> <dt>UPDATE_IN_PROGRESS</dt> <dd> <p>The available capacity providers for the cluster are updating.</p> </dd> <dt>UPDATE_COMPLETE</dt> <dd> <p>The capacity providers have successfully updated.</p> </dd> <dt>UPDATE_FAILED</dt> <dd> <p>The capacity provider updates failed.</p> </dd> </dl>',
            ),
          ),
        ]),
        serviceConnectDefaults: v.intersect([
          ClusterServiceConnectDefaultsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Use this parameter to set a default Service Connect namespace. After you set a default Service Connect namespace, any new services with Service Connect turned on that are created in the cluster are added as client services in the namespace. This setting only applies to new services that set the <code>enabled</code> parameter to <code>true</code> in the <code>ServiceConnectConfiguration</code>. You can set the namespace of each service individually in the <code>ServiceConnectConfiguration</code> to override this default parameter.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A regional grouping of one or more container instances where you can run task requests. Each account receives a default cluster the first time you use the Amazon ECS service, but you may also create other clusters. Clusters may contain more than one instance type simultaneously.',
    ),
  ),
  v.metadata({ ref: 'Cluster' }),
)

export type Cluster = v.InferOutput<typeof ClusterSchema>

export const CreateClusterResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cluster: v.intersect([
          ClusterSchema,
          v.pipe(v.any(), v.description('The full description of your new cluster.')),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'CreateClusterResponse' }),
)

export type CreateClusterResponse = v.InferOutput<typeof CreateClusterResponseSchema>

export const ClusterServiceConnectDefaultsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      namespace: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The namespace name or full Amazon Resource Name (ARN) of the Cloud Map namespace that\'s used when you create a service and don\'t specify a Service Connect configuration. The namespace name can include up to 1024 characters. The name is case-sensitive. The name can\'t include hyphens (-), tilde (~), greater than (&gt;), less than (&lt;), or slash (/).</p> <p>If you enter an existing namespace name or ARN, then that namespace will be used. Any namespace type is supported. The namespace must be in this account and this Amazon Web Services Region.</p> <p>If you enter a new name, a Cloud Map namespace will be created. Amazon ECS creates a Cloud Map namespace with the "API calls" method of instance discovery only. This instance discovery method is the "HTTP" namespace type in the Command Line Interface. Other types of instance discovery aren\'t used by Service Connect.</p> <p>If you update the service with an empty string <code>""</code> for the namespace name, the cluster configuration for Service Connect is removed. Note that the namespace will remain in Cloud Map and must be deleted separately.</p> <p>For more information about Cloud Map, see <a href="https://docs.aws.amazon.com/cloud-map/latest/dg/working-with-services.html">Working with Services</a> in the <i>Cloud Map Developer Guide</i>.</p>',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Use this parameter to set a default Service Connect namespace. After you set a default Service Connect namespace, any new services with Service Connect turned on that are created in the cluster are added as client services in the namespace. This setting only applies to new services that set the <code>enabled</code> parameter to <code>true</code> in the <code>ServiceConnectConfiguration</code>. You can set the namespace of each service individually in the <code>ServiceConnectConfiguration</code> to override this default parameter.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'ClusterServiceConnectDefaultsRequest' }),
)

export type ClusterServiceConnectDefaultsRequest = v.InferOutput<
  typeof ClusterServiceConnectDefaultsRequestSchema
>

export const CreateClusterRequestSchema = v.pipe(
  v.partial(
    v.object({
      clusterName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of your cluster. If you don't specify a name for your cluster, you create a cluster that's named <code>default</code>. Up to 255 letters (uppercase and lowercase), numbers, underscores, and hyphens are allowed. ",
          ),
        ),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The metadata that you apply to the cluster to help you categorize and organize them. Each tag consists of a key and an optional value. You define both.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
          ),
        ),
      ]),
      settings: v.intersect([
        ClusterSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The setting to use when creating a cluster. This parameter is used to turn on CloudWatch Container Insights for a cluster. If this value is specified, it overrides the <code>containerInsights</code> value set with <a>PutAccountSetting</a> or <a>PutAccountSettingDefault</a>.',
          ),
        ),
      ]),
      configuration: v.intersect([
        ClusterConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The <code>execute</code> command configuration for the cluster.'),
        ),
      ]),
      capacityProviders: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The short name of one or more capacity providers to associate with the cluster. A capacity provider must be associated with a cluster before it can be included as part of the default capacity provider strategy of the cluster or used in a capacity provider strategy when calling the <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_CreateService.html">CreateService</a> or <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_RunTask.html">RunTask</a> actions.</p> <p>If specifying a capacity provider that uses an Auto Scaling group, the capacity provider must be created but not associated with another cluster. New Auto Scaling group capacity providers can be created with the <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_CreateCapacityProvider.html">CreateCapacityProvider</a> API operation.</p> <p>To use a Fargate capacity provider, specify either the <code>FARGATE</code> or <code>FARGATE_SPOT</code> capacity providers. The Fargate capacity providers are available to all accounts and only need to be associated with a cluster to be used.</p> <p>The <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_PutCapacityProvider.html">PutCapacityProvider</a> API operation is used to update the list of available capacity providers for a cluster after the cluster is created.</p>',
          ),
        ),
      ]),
      defaultCapacityProviderStrategy: v.intersect([
        CapacityProviderStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The capacity provider strategy to set as the default for the cluster. After a default capacity provider strategy is set for a cluster, when you call the <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_CreateService.html">CreateService</a> or <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_RunTask.html">RunTask</a> APIs with no capacity provider strategy or launch type specified, the default capacity provider strategy for the cluster is used.</p> <p>If a default capacity provider strategy isn\'t defined for a cluster when it was created, it can be defined later with the <a>PutClusterCapacityProviders</a> API operation.</p>',
          ),
        ),
      ]),
      serviceConnectDefaults: v.intersect([
        ClusterServiceConnectDefaultsRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Use this parameter to set a default Service Connect namespace. After you set a default Service Connect namespace, any new services with Service Connect turned on that are created in the cluster are added as client services in the namespace. This setting only applies to new services that set the <code>enabled</code> parameter to <code>true</code> in the <code>ServiceConnectConfiguration</code>. You can set the namespace of each service individually in the <code>ServiceConnectConfiguration</code> to override this default parameter.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateClusterRequest' }),
)

export type CreateClusterRequest = v.InferOutput<typeof CreateClusterRequestSchema>

export const NamespaceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NamespaceNotFoundException' }),
)

export type NamespaceNotFoundException = v.InferOutput<typeof NamespaceNotFoundExceptionSchema>

export const BoxedIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'BoxedInteger' }),
)

export type BoxedInteger = v.InferOutput<typeof BoxedIntegerSchema>

export const LoadBalancerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        targetGroupArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The full Amazon Resource Name (ARN) of the Elastic Load Balancing target group or groups associated with a service or task set.</p> <p>A target group ARN is only specified when using an Application Load Balancer or Network Load Balancer. </p> <p>For services using the <code>ECS</code> deployment controller, you can specify one or multiple target groups. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/register-multiple-targetgroups.html">Registering multiple target groups with a service</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>For services using the <code>CODE_DEPLOY</code> deployment controller, you\'re required to define two target groups for the load balancer. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-bluegreen.html">Blue/green deployment with CodeDeploy</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <important> <p>If your service\'s task definition uses the <code>awsvpc</code> network mode, you must choose <code>ip</code> as the target type, not <code>instance</code>. Do this when creating your target groups because tasks that use the <code>awsvpc</code> network mode are associated with an elastic network interface, not an Amazon EC2 instance. This network mode is required for the Fargate launch type.</p> </important>',
            ),
          ),
        ]),
        loadBalancerName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the load balancer to associate with the Amazon ECS service or task set.</p> <p>If you are using an Application Load Balancer or a Network Load Balancer the load balancer name parameter should be omitted.</p>',
            ),
          ),
        ]),
        containerName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the container (as it appears in a container definition) to associate with the load balancer.',
            ),
          ),
        ]),
        containerPort: v.intersect([
          BoxedIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              "The port on the container to associate with the load balancer. This port must correspond to a <code>containerPort</code> in the task definition the tasks in the service are using. For tasks that use the EC2 launch type, the container instance they're launched on must allow ingress traffic on the <code>hostPort</code> of the port mapping.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The load balancer configuration to use with a service or task set.</p> <p>When you add, update, or remove a load balancer configuration, Amazon ECS starts a new deployment with the updated Elastic Load Balancing configuration. This causes tasks to register to and deregister from load balancers.</p> <p>We recommend that you verify this on a test environment before you update the Elastic Load Balancing configuration. </p> <p>A service-linked role is required for services that use multiple target groups. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using-service-linked-roles.html">Using service-linked roles</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'LoadBalancer' }),
)

export type LoadBalancer = v.InferOutput<typeof LoadBalancerSchema>

export const LoadBalancersSchema = v.pipe(
  v.array(LoadBalancerSchema),
  v.metadata({ ref: 'LoadBalancers' }),
)

export type LoadBalancers = v.InferOutput<typeof LoadBalancersSchema>

export const ServiceRegistrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        registryArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the service registry. The currently supported service registry is Cloud Map. For more information, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_CreateService.html">CreateService</a>.',
            ),
          ),
        ]),
        port: v.intersect([
          BoxedIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The port value used if your service discovery service specified an SRV record. This field might be used if both the <code>awsvpc</code> network mode and SRV records are used.',
            ),
          ),
        ]),
        containerName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The container name value to be used for your service discovery service. It's already specified in the task definition. If the task definition that your service task specifies uses the <code>bridge</code> or <code>host</code> network mode, you must specify a <code>containerName</code> and <code>containerPort</code> combination from the task definition. If the task definition that your service task specifies uses the <code>awsvpc</code> network mode and a type SRV DNS record is used, you must specify either a <code>containerName</code> and <code>containerPort</code> combination or a <code>port</code> value. However, you can't specify both.",
            ),
          ),
        ]),
        containerPort: v.intersect([
          BoxedIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              "The port value to be used for your service discovery service. It's already specified in the task definition. If the task definition your service task specifies uses the <code>bridge</code> or <code>host</code> network mode, you must specify a <code>containerName</code> and <code>containerPort</code> combination from the task definition. If the task definition your service task specifies uses the <code>awsvpc</code> network mode and a type SRV DNS record is used, you must specify either a <code>containerName</code> and <code>containerPort</code> combination or a <code>port</code> value. However, you can't specify both.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The details for the service registry.</p> <p>Each service may be associated with one service registry. Multiple service registries for each service are not supported.</p> <p>When you add, update, or remove the service registries configuration, Amazon ECS starts a new deployment. New tasks are registered and deregistered to the updated service registry configuration.</p>',
    ),
  ),
  v.metadata({ ref: 'ServiceRegistry' }),
)

export type ServiceRegistry = v.InferOutput<typeof ServiceRegistrySchema>

export const ServiceRegistriesSchema = v.pipe(
  v.array(ServiceRegistrySchema),
  v.metadata({ ref: 'ServiceRegistries' }),
)

export type ServiceRegistries = v.InferOutput<typeof ServiceRegistriesSchema>

export const LaunchTypeSchema = v.pipe(
  v.picklist(['EC2', 'FARGATE', 'EXTERNAL']),
  v.metadata({ ref: 'LaunchType' }),
)

export type LaunchType = v.InferOutput<typeof LaunchTypeSchema>

export const DeploymentCircuitBreakerSchema = v.pipe(
  v.pipe(
    v.object({
      enable: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines whether to use the deployment circuit breaker logic for the service.',
          ),
        ),
      ]),
      rollback: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines whether to configure Amazon ECS to roll back the service if a service deployment fails. If rollback is on, when a service deployment fails, the service is rolled back to the last deployment that completed successfully.',
          ),
        ),
      ]),
    }),
    v.description(
      '<note> <p>The deployment circuit breaker can only be used for services using the rolling update (<code>ECS</code>) deployment type.</p> </note> <p>The <b>deployment circuit breaker</b> determines whether a service deployment will fail if the service can\'t reach a steady state. If it is turned on, a service deployment will transition to a failed state and stop launching new tasks. You can also configure Amazon ECS to roll back your service to the last completed deployment after a failure. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html">Rolling update</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>For more information about API failure reasons, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/api_failures_messages.html">API failure reasons</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'DeploymentCircuitBreaker' }),
)

export type DeploymentCircuitBreaker = v.InferOutput<typeof DeploymentCircuitBreakerSchema>

export const DeploymentAlarmsSchema = v.pipe(
  v.pipe(
    v.object({
      alarmNames: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description('One or more CloudWatch alarm names. Use a "," to separate the alarms.'),
        ),
      ]),
      enable: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines whether to use the CloudWatch alarm option in the service deployment process.',
          ),
        ),
      ]),
      rollback: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines whether to configure Amazon ECS to roll back the service if a service deployment fails. If rollback is used, when a service deployment fails, the service is rolled back to the last deployment that completed successfully.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>One of the methods which provide a way for you to quickly identify when a deployment has failed, and then to optionally roll back the failure to the last working deployment.</p> <p>When the alarms are generated, Amazon ECS sets the service deployment to failed. Set the rollback parameter to have Amazon ECS to roll back your service to the last completed deployment after a failure.</p> <p>You can only use the <code>DeploymentAlarms</code> method to detect failures when the <code>DeploymentController</code> is set to <code>ECS</code> (rolling update).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html">Rolling update</a> in the <i> <i>Amazon Elastic Container Service Developer Guide</i> </i>.</p>',
    ),
  ),
  v.metadata({ ref: 'DeploymentAlarms' }),
)

export type DeploymentAlarms = v.InferOutput<typeof DeploymentAlarmsSchema>

export const DeploymentConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deploymentCircuitBreaker: v.intersect([
          DeploymentCircuitBreakerSchema,
          v.pipe(
            v.any(),
            v.description(
              '<note> <p>The deployment circuit breaker can only be used for services using the rolling update (<code>ECS</code>) deployment type.</p> </note> <p>The <b>deployment circuit breaker</b> determines whether a service deployment will fail if the service can\'t reach a steady state. If you use the deployment circuit breaker, a service deployment will transition to a failed state and stop launching new tasks. If you use the rollback option, when a service deployment fails, the service is rolled back to the last deployment that completed successfully. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html">Rolling update</a> in the <i>Amazon Elastic Container Service Developer Guide</i> </p>',
            ),
          ),
        ]),
        maximumPercent: v.intersect([
          BoxedIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>If a service is using the rolling update (<code>ECS</code>) deployment type, the <code>maximumPercent</code> parameter represents an upper limit on the number of your service's tasks that are allowed in the <code>RUNNING</code> or <code>PENDING</code> state during a deployment, as a percentage of the <code>desiredCount</code> (rounded down to the nearest integer). This parameter enables you to define the deployment batch size. For example, if your service is using the <code>REPLICA</code> service scheduler and has a <code>desiredCount</code> of four tasks and a <code>maximumPercent</code> value of 200%, the scheduler may start four new tasks before stopping the four older tasks (provided that the cluster resources required to do this are available). The default <code>maximumPercent</code> value for a service using the <code>REPLICA</code> service scheduler is 200%.</p> <p>If a service is using either the blue/green (<code>CODE_DEPLOY</code>) or <code>EXTERNAL</code> deployment types and tasks that use the EC2 launch type, the <b>maximum percent</b> value is set to the default value and is used to define the upper limit on the number of the tasks in the service that remain in the <code>RUNNING</code> state while the container instances are in the <code>DRAINING</code> state. If the tasks in the service use the Fargate launch type, the maximum percent value is not used, although it is returned when describing your service.</p>",
            ),
          ),
        ]),
        minimumHealthyPercent: v.intersect([
          BoxedIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>If a service is using the rolling update (<code>ECS</code>) deployment type, the <code>minimumHealthyPercent</code> represents a lower limit on the number of your service's tasks that must remain in the <code>RUNNING</code> state during a deployment, as a percentage of the <code>desiredCount</code> (rounded up to the nearest integer). This parameter enables you to deploy without using additional cluster capacity. For example, if your service has a <code>desiredCount</code> of four tasks and a <code>minimumHealthyPercent</code> of 50%, the service scheduler may stop two existing tasks to free up cluster capacity before starting two new tasks. </p> <p>For services that <i>do not</i> use a load balancer, the following should be noted:</p> <ul> <li> <p>A service is considered healthy if all essential containers within the tasks in the service pass their health checks.</p> </li> <li> <p>If a task has no essential containers with a health check defined, the service scheduler will wait for 40 seconds after a task reaches a <code>RUNNING</code> state before the task is counted towards the minimum healthy percent total.</p> </li> <li> <p>If a task has one or more essential containers with a health check defined, the service scheduler will wait for the task to reach a healthy status before counting it towards the minimum healthy percent total. A task is considered healthy when all essential containers within the task have passed their health checks. The amount of time the service scheduler can wait for is determined by the container health check settings. </p> </li> </ul> <p>For services are that <i>do</i> use a load balancer, the following should be noted:</p> <ul> <li> <p>If a task has no essential containers with a health check defined, the service scheduler will wait for the load balancer target group health check to return a healthy status before counting the task towards the minimum healthy percent total.</p> </li> <li> <p>If a task has an essential container with a health check defined, the service scheduler will wait for both the task to reach a healthy status and the load balancer target group health check to return a healthy status before counting the task towards the minimum healthy percent total.</p> </li> </ul> <p>If a service is using either the blue/green (<code>CODE_DEPLOY</code>) or <code>EXTERNAL</code> deployment types and is running tasks that use the EC2 launch type, the <b>minimum healthy percent</b> value is set to the default value and is used to define the lower limit on the number of the tasks in the service that remain in the <code>RUNNING</code> state while the container instances are in the <code>DRAINING</code> state. If a service is using either the blue/green (<code>CODE_DEPLOY</code>) or <code>EXTERNAL</code> deployment types and is running tasks that use the Fargate launch type, the minimum healthy percent value is not used, although it is returned when describing your service.</p>",
            ),
          ),
        ]),
        alarms: v.intersect([
          DeploymentAlarmsSchema,
          v.pipe(v.any(), v.description('Information about the CloudWatch alarms.')),
        ]),
      }),
    ),
    v.description(
      'Optional deployment parameters that control how many tasks run during a deployment and the ordering of stopping and starting tasks.',
    ),
  ),
  v.metadata({ ref: 'DeploymentConfiguration' }),
)

export type DeploymentConfiguration = v.InferOutput<typeof DeploymentConfigurationSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const AssignPublicIpSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.metadata({ ref: 'AssignPublicIp' }),
)

export type AssignPublicIp = v.InferOutput<typeof AssignPublicIpSchema>

export const AwsVpcConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      subnets: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The IDs of the subnets associated with the task or service. There's a limit of 16 subnets that can be specified per <code>AwsVpcConfiguration</code>.</p> <note> <p>All specified subnets must be from the same VPC.</p> </note>",
          ),
        ),
      ]),
      securityGroups: v.optional(
        v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The IDs of the security groups associated with the task or service. If you don't specify a security group, the default security group for the VPC is used. There's a limit of 5 security groups that can be specified per <code>AwsVpcConfiguration</code>.</p> <note> <p>All specified security groups must be from the same VPC.</p> </note>",
            ),
          ),
        ]),
      ),
      assignPublicIp: v.optional(
        v.intersect([
          AssignPublicIpSchema,
          v.pipe(
            v.any(),
            v.description(
              "Whether the task's elastic network interface receives a public IP address. The default value is <code>DISABLED</code>.",
            ),
          ),
        ]),
      ),
    }),
    v.description('An object representing the networking details for a task or service.'),
  ),
  v.metadata({ ref: 'AwsVpcConfiguration' }),
)

export type AwsVpcConfiguration = v.InferOutput<typeof AwsVpcConfigurationSchema>

export const NetworkConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        awsvpcConfiguration: v.intersect([
          AwsVpcConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The VPC subnets and security groups that are associated with a task.</p> <note> <p>All specified subnets and security groups must be from the same VPC.</p> </note>',
            ),
          ),
        ]),
      }),
    ),
    v.description('The network configuration for a task or service.'),
  ),
  v.metadata({ ref: 'NetworkConfiguration' }),
)

export type NetworkConfiguration = v.InferOutput<typeof NetworkConfigurationSchema>

export const DoubleSchema = v.pipe(v.number(), v.metadata({ ref: 'Double' }))

export type Double = v.InferOutput<typeof DoubleSchema>

export const ScaleUnitSchema = v.pipe(v.literal('PERCENT'), v.metadata({ ref: 'ScaleUnit' }))

export type ScaleUnit = v.InferOutput<typeof ScaleUnitSchema>

export const ScaleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        value: v.intersect([
          DoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              "The value, specified as a percent total of a service's <code>desiredCount</code>, to scale the task set. Accepted values are numbers between 0 and 100.",
            ),
          ),
        ]),
        unit: v.intersect([
          ScaleUnitSchema,
          v.pipe(v.any(), v.description('The unit of measure for the scale value.')),
        ]),
      }),
    ),
    v.description(
      'A floating-point percentage of the desired number of tasks to place and keep running in the task set.',
    ),
  ),
  v.metadata({ ref: 'Scale' }),
)

export type Scale = v.InferOutput<typeof ScaleSchema>

export const StabilityStatusSchema = v.pipe(
  v.picklist(['STEADY_STATE', 'STABILIZING']),
  v.metadata({ ref: 'StabilityStatus' }),
)

export type StabilityStatus = v.InferOutput<typeof StabilityStatusSchema>

export const TaskSetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the task set.'))]),
        taskSetArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the task set.')),
        ]),
        serviceArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the service the task set exists in.'),
          ),
        ]),
        clusterArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the cluster that the service that hosts the task set exists in.',
            ),
          ),
        ]),
        startedBy: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The tag specified when a task set is started. If an CodeDeploy deployment created the task set, the <code>startedBy</code> parameter is <code>CODE_DEPLOY</code>. If an external deployment created the task set, the <code>startedBy</code> field isn't used.",
            ),
          ),
        ]),
        externalId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The external ID associated with the task set.</p> <p>If an CodeDeploy deployment created a task set, the <code>externalId</code> parameter contains the CodeDeploy deployment ID.</p> <p>If a task set is created for an external deployment and is associated with a service discovery registry, the <code>externalId</code> parameter contains the <code>ECS_TASK_SET_EXTERNAL_ID</code> Cloud Map attribute.</p>',
            ),
          ),
        ]),
        status: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The status of the task set. The following describes each state.</p> <dl> <dt>PRIMARY</dt> <dd> <p>The task set is serving production traffic.</p> </dd> <dt>ACTIVE</dt> <dd> <p>The task set isn't serving production traffic.</p> </dd> <dt>DRAINING</dt> <dd> <p>The tasks in the task set are being stopped, and their corresponding targets are being deregistered from their target group.</p> </dd> </dl>",
            ),
          ),
        ]),
        taskDefinition: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The task definition that the task set is using.')),
        ]),
        computedDesiredCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              "The computed desired count for the task set. This is calculated by multiplying the service's <code>desiredCount</code> by the task set's <code>scale</code> percentage. The result is always rounded up. For example, if the computed desired count is 1.2, it rounds up to 2 tasks.",
            ),
          ),
        ]),
        pendingCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              "The number of tasks in the task set that are in the <code>PENDING</code> status during a deployment. A task in the <code>PENDING</code> state is preparing to enter the <code>RUNNING</code> state. A task set enters the <code>PENDING</code> status when it launches for the first time or when it's restarted after being in the <code>STOPPED</code> state.",
            ),
          ),
        ]),
        runningCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of tasks in the task set that are in the <code>RUNNING</code> status during a deployment. A task in the <code>RUNNING</code> state is running and ready for use.',
            ),
          ),
        ]),
        createdAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The Unix timestamp for the time when the task set was created.'),
          ),
        ]),
        updatedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The Unix timestamp for the time when the task set was last updated.'),
          ),
        ]),
        launchType: v.intersect([
          LaunchTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The launch type the tasks in the task set are using. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html">Amazon ECS launch types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
            ),
          ),
        ]),
        capacityProviderStrategy: v.intersect([
          CapacityProviderStrategySchema,
          v.pipe(
            v.any(),
            v.description('The capacity provider strategy that are associated with the task set.'),
          ),
        ]),
        platformVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Fargate platform version where the tasks in the task set are running. A platform version is only specified for tasks run on Fargate. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate platform versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
            ),
          ),
        ]),
        platformFamily: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The operating system that your tasks in the set are running on. A platform family is specified only for tasks that use the Fargate launch type. </p> <p> All tasks in the set must have the same value.</p>',
            ),
          ),
        ]),
        networkConfiguration: v.intersect([
          NetworkConfigurationSchema,
          v.pipe(v.any(), v.description('The network configuration for the task set.')),
        ]),
        loadBalancers: v.intersect([
          LoadBalancersSchema,
          v.pipe(
            v.any(),
            v.description('Details on a load balancer that are used with a task set.'),
          ),
        ]),
        serviceRegistries: v.intersect([
          ServiceRegistriesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The details for the service discovery registries to assign to this task set. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-discovery.html">Service discovery</a>.',
            ),
          ),
        ]),
        scale: v.intersect([
          ScaleSchema,
          v.pipe(
            v.any(),
            v.description(
              'A floating-point percentage of your desired number of tasks to place and keep running in the task set.',
            ),
          ),
        ]),
        stabilityStatus: v.intersect([
          StabilityStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The stability status. This indicates whether the task set has reached a steady state. If the following conditions are met, the task set are in <code>STEADY_STATE</code>:</p> <ul> <li> <p>The task <code>runningCount</code> is equal to the <code>computedDesiredCount</code>.</p> </li> <li> <p>The <code>pendingCount</code> is <code>0</code>.</p> </li> <li> <p>There are no tasks that are running on container instances in the <code>DRAINING</code> status.</p> </li> <li> <p>All tasks are reporting a healthy status from the load balancers, service discovery, and container health checks.</p> </li> </ul> <p>If any of those conditions aren't met, the stability status returns <code>STABILIZING</code>.</p>",
            ),
          ),
        ]),
        stabilityStatusAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Unix timestamp for the time when the task set stability status was retrieved.',
            ),
          ),
        ]),
        tags: v.intersect([
          TagsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The metadata that you apply to the task set to help you categorize and organize them. Each tag consists of a key and an optional value. You define both.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about a set of Amazon ECS tasks in either an CodeDeploy or an <code>EXTERNAL</code> deployment. An Amazon ECS task set includes details such as the desired number of tasks, how many tasks are running, and whether the task set serves production traffic.',
    ),
  ),
  v.metadata({ ref: 'TaskSet' }),
)

export type TaskSet = v.InferOutput<typeof TaskSetSchema>

export const TaskSetsSchema = v.pipe(v.array(TaskSetSchema), v.metadata({ ref: 'TaskSets' }))

export type TaskSets = v.InferOutput<typeof TaskSetsSchema>

export const DeploymentRolloutStateSchema = v.pipe(
  v.picklist(['COMPLETED', 'FAILED', 'IN_PROGRESS']),
  v.metadata({ ref: 'DeploymentRolloutState' }),
)

export type DeploymentRolloutState = v.InferOutput<typeof DeploymentRolloutStateSchema>

export const PortNumberSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
  v.metadata({ ref: 'PortNumber' }),
)

export type PortNumber = v.InferOutput<typeof PortNumberSchema>

export const ServiceConnectClientAliasSchema = v.pipe(
  v.pipe(
    v.object({
      port: v.intersect([
        PortNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The listening port number for the Service Connect proxy. This port is available inside of all of the tasks within the same namespace.</p> <p>To avoid changing your applications in client Amazon ECS services, set this to the same port that the client application uses by default. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
          ),
        ),
      ]),
      dnsName: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The <code>dnsName</code> is the name that you use in the applications of client tasks to connect to this service. The name must be a valid DNS name but doesn't need to be fully-qualified. The name can include up to 127 characters. The name can include lowercase letters, numbers, underscores (_), hyphens (-), and periods (.). The name can't start with a hyphen.</p> <p>If this parameter isn't specified, the default value of <code>discoveryName.namespace</code> is used. If the <code>discoveryName</code> isn't specified, the port mapping name from the task definition is used in <code>portName.namespace</code>.</p> <p>To avoid changing your applications in client Amazon ECS services, set this to the same name that the client application uses by default. For example, a few common names are <code>database</code>, <code>db</code>, or the lowercase name of a database, such as <code>mysql</code> or <code>redis</code>. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html\">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>",
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>Each alias ("endpoint") is a fully-qualified name and port number that other tasks ("clients") can use to connect to this service.</p> <p>Each name and port mapping must be unique within the namespace.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'ServiceConnectClientAlias' }),
)

export type ServiceConnectClientAlias = v.InferOutput<typeof ServiceConnectClientAliasSchema>

export const ServiceConnectClientAliasListSchema = v.pipe(
  v.array(ServiceConnectClientAliasSchema),
  v.metadata({ ref: 'ServiceConnectClientAliasList' }),
)

export type ServiceConnectClientAliasList = v.InferOutput<
  typeof ServiceConnectClientAliasListSchema
>

export const ServiceConnectServiceSchema = v.pipe(
  v.pipe(
    v.object({
      portName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>portName</code> must match the name of one of the <code>portMappings</code> from all the containers in the task definition of this Amazon ECS service.',
          ),
        ),
      ]),
      discoveryName: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The <code>discoveryName</code> is the name of the new Cloud Map service that Amazon ECS creates for this Amazon ECS service. This must be unique within the Cloud Map namespace. The name can contain up to 64 characters. The name can include lowercase letters, numbers, underscores (_), and hyphens (-). The name can't start with a hyphen.</p> <p>If the <code>discoveryName</code> isn't specified, the port mapping name from the task definition is used in <code>portName.namespace</code>.</p>",
            ),
          ),
        ]),
      ),
      clientAliases: v.optional(
        v.intersect([
          ServiceConnectClientAliasListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The list of client aliases for this Service Connect service. You use these to assign names that can be used by client applications. The maximum number of client aliases that you can have in this list is 1.</p> <p>Each alias ("endpoint") is a fully-qualified name and port number that other Amazon ECS tasks ("clients") can use to connect to this service.</p> <p>Each name and port mapping must be unique within the namespace.</p> <p>For each <code>ServiceConnectService</code>, you must provide at least one <code>clientAlias</code> with one <code>port</code>.</p>',
            ),
          ),
        ]),
      ),
      ingressPortOverride: v.optional(
        v.intersect([
          PortNumberSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The port number for the Service Connect proxy to listen on.</p> <p>Use the value of this field to bypass the proxy for traffic on the port number specified in the named <code>portMapping</code> in the task definition of this application, and then use it in your VPC security groups to allow traffic into the proxy for this Amazon ECS service.</p> <p>In <code>awsvpc</code> mode and Fargate, the default value is the container port number. The container port number is in the <code>portMapping</code> in the task definition. In bridge mode, the default value is the ephemeral port of the Service Connect proxy.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'The Service Connect service object configuration. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  v.metadata({ ref: 'ServiceConnectService' }),
)

export type ServiceConnectService = v.InferOutput<typeof ServiceConnectServiceSchema>

export const ServiceConnectServiceListSchema = v.pipe(
  v.array(ServiceConnectServiceSchema),
  v.metadata({ ref: 'ServiceConnectServiceList' }),
)

export type ServiceConnectServiceList = v.InferOutput<typeof ServiceConnectServiceListSchema>

export const LogDriverSchema = v.pipe(
  v.picklist([
    'json-file',
    'syslog',
    'journald',
    'gelf',
    'fluentd',
    'awslogs',
    'splunk',
    'awsfirelens',
  ]),
  v.metadata({ ref: 'LogDriver' }),
)

export type LogDriver = v.InferOutput<typeof LogDriverSchema>

export const LogConfigurationOptionsMapSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.metadata({ ref: 'LogConfigurationOptionsMap' }),
)

export type LogConfigurationOptionsMap = v.InferOutput<typeof LogConfigurationOptionsMapSchema>

export const SecretSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the secret.'))]),
      valueFrom: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The secret to expose to the container. The supported values are either the full ARN of the Secrets Manager secret or the full ARN of the parameter in the SSM Parameter Store.</p> <p>For information about the require Identity and Access Management permissions, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/specifying-sensitive-data-secrets.html#secrets-iam">Required IAM permissions for Amazon ECS secrets</a> (for Secrets Manager) or <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/specifying-sensitive-data-parameters.html">Required IAM permissions for Amazon ECS secrets</a> (for Systems Manager Parameter store) in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <note> <p>If the SSM Parameter Store parameter exists in the same Region as the task you\'re launching, then you can use either the full ARN or name of the parameter. If the parameter exists in a different Region, then the full ARN must be specified.</p> </note>',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>An object representing the secret to expose to your container. Secrets can be exposed to a container in the following ways:</p> <ul> <li> <p>To inject sensitive data into your containers as environment variables, use the <code>secrets</code> container definition parameter.</p> </li> <li> <p>To reference sensitive information in the log configuration of a container, use the <code>secretOptions</code> container definition parameter.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/specifying-sensitive-data.html">Specifying sensitive data</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'Secret' }),
)

export type Secret = v.InferOutput<typeof SecretSchema>

export const SecretListSchema = v.pipe(v.array(SecretSchema), v.metadata({ ref: 'SecretList' }))

export type SecretList = v.InferOutput<typeof SecretListSchema>

export const LogConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      logDriver: v.intersect([
        LogDriverSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The log driver to use for the container.</p> <p>For tasks on Fargate, the supported log drivers are <code>awslogs</code>, <code>splunk</code>, and <code>awsfirelens</code>.</p> <p>For tasks hosted on Amazon EC2 instances, the supported log drivers are <code>awslogs</code>, <code>fluentd</code>, <code>gelf</code>, <code>json-file</code>, <code>journald</code>, <code>logentries</code>,<code>syslog</code>, <code>splunk</code>, and <code>awsfirelens</code>.</p> <p>For more information about using the <code>awslogs</code> log driver, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_awslogs.html">Using the awslogs log driver</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>For more information about using the <code>awsfirelens</code> log driver, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_firelens.html">Custom log routing</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <note> <p>If you have a custom driver that isn\'t listed, you can fork the Amazon ECS container agent project that\'s <a href="https://github.com/aws/amazon-ecs-agent">available on GitHub</a> and customize it to work with that driver. We encourage you to submit pull requests for changes that you would like to have included. However, we don\'t currently provide support for running modified copies of this software.</p> </note>',
          ),
        ),
      ]),
      options: v.optional(
        v.intersect([
          LogConfigurationOptionsMapSchema,
          v.pipe(
            v.any(),
            v.description(
              "The configuration options to send to the log driver. This parameter requires version 1.19 of the Docker Remote API or greater on your container instance. To check the Docker Remote API version on your container instance, log in to your container instance and run the following command: <code>sudo docker version --format '{{.Server.APIVersion}}'</code> ",
            ),
          ),
        ]),
      ),
      secretOptions: v.optional(
        v.intersect([
          SecretListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The secrets to pass to the log configuration. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/specifying-sensitive-data.html">Specifying sensitive data</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>The log configuration for the container. This parameter maps to <code>LogConfig</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--log-driver</code> option to <a href="https://docs.docker.com/engine/reference/commandline/run/"> <code>docker run</code> </a>.</p> <p>By default, containers use the same logging driver that the Docker daemon uses. However, the container might use a different logging driver than the Docker daemon by specifying a log driver configuration in the container definition. For more information about the options for different supported log drivers, see <a href="https://docs.docker.com/engine/admin/logging/overview/">Configure logging drivers</a> in the Docker documentation.</p> <p>Understand the following when specifying a log configuration for your containers.</p> <ul> <li> <p>Amazon ECS currently supports a subset of the logging drivers available to the Docker daemon. Additional log drivers may be available in future releases of the Amazon ECS container agent.</p> <p>For tasks on Fargate, the supported log drivers are <code>awslogs</code>, <code>splunk</code>, and <code>awsfirelens</code>.</p> <p>For tasks hosted on Amazon EC2 instances, the supported log drivers are <code>awslogs</code>, <code>fluentd</code>, <code>gelf</code>, <code>json-file</code>, <code>journald</code>, <code>logentries</code>,<code>syslog</code>, <code>splunk</code>, and <code>awsfirelens</code>.</p> </li> <li> <p>This parameter requires version 1.18 of the Docker Remote API or greater on your container instance.</p> </li> <li> <p>For tasks that are hosted on Amazon EC2 instances, the Amazon ECS container agent must register the available logging drivers with the <code>ECS_AVAILABLE_LOGGING_DRIVERS</code> environment variable before containers placed on that instance can use these log configuration options. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-config.html">Amazon ECS container agent configuration</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> </li> <li> <p>For tasks that are on Fargate, because you don\'t have access to the underlying infrastructure your tasks are hosted on, any additional software needed must be installed outside of the task. For example, the Fluentd output aggregators or a remote host running Logstash to send Gelf logs to.</p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'LogConfiguration' }),
)

export type LogConfiguration = v.InferOutput<typeof LogConfigurationSchema>

export const ServiceConnectConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether to use Service Connect with this service.'),
        ),
      ]),
      namespace: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The namespace name or full Amazon Resource Name (ARN) of the Cloud Map namespace for use with Service Connect. The namespace must be in the same Amazon Web Services Region as the Amazon ECS service and cluster. The type of namespace doesn\'t affect Service Connect. For more information about Cloud Map, see <a href="https://docs.aws.amazon.com/cloud-map/latest/dg/working-with-services.html">Working with Services</a> in the <i>Cloud Map Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      services: v.optional(
        v.intersect([
          ServiceConnectServiceListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The list of Service Connect service objects. These are names and aliases (also known as endpoints) that are used by other Amazon ECS services to connect to this service. </p> <p>This field is not required for a "client" Amazon ECS service that\'s a member of a namespace only to connect to other services within the namespace. An example of this would be a frontend application that accepts incoming requests from either a load balancer that\'s attached to the service or by other means.</p> <p>An object selects a port from the task definition, assigns a name for the Cloud Map service, and a list of aliases (endpoints) and ports for client applications to refer to this service.</p>',
            ),
          ),
        ]),
      ),
      logConfiguration: v.optional(LogConfigurationSchema),
    }),
    v.description(
      '<p>The Service Connect configuration of your Amazon ECS service. The configuration for this service to discover and connect to services, and be discovered by, and connected from, other services within a namespace.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'ServiceConnectConfiguration' }),
)

export type ServiceConnectConfiguration = v.InferOutput<typeof ServiceConnectConfigurationSchema>

export const ServiceConnectServiceResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        discoveryName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The discovery name of this Service Connect resource.</p> <p>The <code>discoveryName</code> is the name of the new Cloud Map service that Amazon ECS creates for this Amazon ECS service. This must be unique within the Cloud Map namespace. The name can contain up to 64 characters. The name can include lowercase letters, numbers, underscores (_), and hyphens (-). The name can't start with a hyphen.</p> <p>If the <code>discoveryName</code> isn't specified, the port mapping name from the task definition is used in <code>portName.namespace</code>.</p>",
            ),
          ),
        ]),
        discoveryArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The Amazon Resource Name (ARN) for the namespace in Cloud Map that matches the discovery name for this Service Connect resource. You can use this ARN in other integrations with Cloud Map. However, Service Connect can't ensure connectivity outside of Amazon ECS.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>The Service Connect resource. Each configuration maps a discovery name to a Cloud Map service name. The data is stored in Cloud Map as part of the Service Connect configuration for each discovery name of this Amazon ECS service.</p> <p>A task can resolve the <code>dnsName</code> for each of the <code>clientAliases</code> of a service. However a task can't resolve the discovery names. If you want to connect to a service, refer to the <code>ServiceConnectConfiguration</code> of that service for the list of <code>clientAliases</code> that you can use.</p>",
    ),
  ),
  v.metadata({ ref: 'ServiceConnectServiceResource' }),
)

export type ServiceConnectServiceResource = v.InferOutput<
  typeof ServiceConnectServiceResourceSchema
>

export const ServiceConnectServiceResourceListSchema = v.pipe(
  v.array(ServiceConnectServiceResourceSchema),
  v.metadata({ ref: 'ServiceConnectServiceResourceList' }),
)

export type ServiceConnectServiceResourceList = v.InferOutput<
  typeof ServiceConnectServiceResourceListSchema
>

export const DeploymentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the deployment.')),
        ]),
        status: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the deployment. The following describes each state.</p> <dl> <dt>PRIMARY</dt> <dd> <p>The most recent deployment of a service.</p> </dd> <dt>ACTIVE</dt> <dd> <p>A service deployment that still has running tasks, but are in the process of being replaced with a new <code>PRIMARY</code> deployment.</p> </dd> <dt>INACTIVE</dt> <dd> <p>A deployment that has been completely replaced.</p> </dd> </dl>',
            ),
          ),
        ]),
        taskDefinition: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The most recent task definition that was specified for the tasks in the service to use.',
            ),
          ),
        ]),
        desiredCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The most recent desired count of tasks that was specified for the service to deploy or maintain.',
            ),
          ),
        ]),
        pendingCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of tasks in the deployment that are in the <code>PENDING</code> status.',
            ),
          ),
        ]),
        runningCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of tasks in the deployment that are in the <code>RUNNING</code> status.',
            ),
          ),
        ]),
        failedTasks: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The number of consecutively failed tasks in the deployment. A task is considered a failure if the service scheduler can't launch the task, the task doesn't transition to a <code>RUNNING</code> state, or if it fails any of its defined health checks and is stopped.</p> <note> <p>Once a service deployment has one or more successfully running tasks, the failed task count resets to zero and stops being evaluated.</p> </note>",
            ),
          ),
        ]),
        createdAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Unix timestamp for the time when the service deployment was created.',
            ),
          ),
        ]),
        updatedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Unix timestamp for the time when the service deployment was last updated.',
            ),
          ),
        ]),
        capacityProviderStrategy: v.intersect([
          CapacityProviderStrategySchema,
          v.pipe(
            v.any(),
            v.description('The capacity provider strategy that the deployment is using.'),
          ),
        ]),
        launchType: v.intersect([
          LaunchTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The launch type the tasks in the service are using. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html">Amazon ECS Launch Types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
            ),
          ),
        ]),
        platformVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The platform version that your tasks in the service run on. A platform version is only specified for tasks using the Fargate launch type. If one isn\'t specified, the <code>LATEST</code> platform version is used. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate Platform Versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
            ),
          ),
        ]),
        platformFamily: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The operating system that your tasks in the service, or tasks are running on. A platform family is specified only for tasks using the Fargate launch type. </p> <p> All tasks that run as part of this service must use the same <code>platformFamily</code> value as the service, for example, <code> LINUX.</code>.</p>',
            ),
          ),
        ]),
        networkConfiguration: v.intersect([
          NetworkConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The VPC subnet and security group configuration for tasks that receive their own elastic network interface by using the <code>awsvpc</code> networking mode.',
            ),
          ),
        ]),
        rolloutState: v.intersect([
          DeploymentRolloutStateSchema,
          v.pipe(
            v.any(),
            v.description(
              "<note> <p>The <code>rolloutState</code> of a service is only returned for services that use the rolling update (<code>ECS</code>) deployment type that aren't behind a Classic Load Balancer.</p> </note> <p>The rollout state of the deployment. When a service deployment is started, it begins in an <code>IN_PROGRESS</code> state. When the service reaches a steady state, the deployment transitions to a <code>COMPLETED</code> state. If the service fails to reach a steady state and circuit breaker is turned on, the deployment transitions to a <code>FAILED</code> state. A deployment in <code>FAILED</code> state doesn't launch any new tasks. For more information, see <a>DeploymentCircuitBreaker</a>.</p>",
            ),
          ),
        ]),
        rolloutStateReason: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('A description of the rollout state of a deployment.')),
        ]),
        serviceConnectConfiguration: v.intersect([
          ServiceConnectConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The details of the Service Connect configuration that\'s used by this deployment. Compare the configuration between multiple deployments when troubleshooting issues with new deployments.</p> <p>The configuration for this service to discover and connect to services, and be discovered by, and connected from, other services within a namespace.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
            ),
          ),
        ]),
        serviceConnectResources: v.intersect([
          ServiceConnectServiceResourceListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of Service Connect resources that are associated with this deployment. Each list entry maps a discovery name to a Cloud Map service name.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The details of an Amazon ECS service deployment. This is used only when a service uses the <code>ECS</code> deployment controller type.',
    ),
  ),
  v.metadata({ ref: 'Deployment' }),
)

export type Deployment = v.InferOutput<typeof DeploymentSchema>

export const DeploymentsSchema = v.pipe(
  v.array(DeploymentSchema),
  v.metadata({ ref: 'Deployments' }),
)

export type Deployments = v.InferOutput<typeof DeploymentsSchema>

export const ServiceEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID string for the event.')),
        ]),
        createdAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The Unix timestamp for the time when the event was triggered.'),
          ),
        ]),
        message: v.intersect([StringSchema, v.pipe(v.any(), v.description('The event message.'))]),
      }),
    ),
    v.description("The details for an event that's associated with a service."),
  ),
  v.metadata({ ref: 'ServiceEvent' }),
)

export type ServiceEvent = v.InferOutput<typeof ServiceEventSchema>

export const ServiceEventsSchema = v.pipe(
  v.array(ServiceEventSchema),
  v.metadata({ ref: 'ServiceEvents' }),
)

export type ServiceEvents = v.InferOutput<typeof ServiceEventsSchema>

export const PlacementConstraintTypeSchema = v.pipe(
  v.picklist(['distinctInstance', 'memberOf']),
  v.metadata({ ref: 'PlacementConstraintType' }),
)

export type PlacementConstraintType = v.InferOutput<typeof PlacementConstraintTypeSchema>

export const PlacementConstraintSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.intersect([
          PlacementConstraintTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of constraint. Use <code>distinctInstance</code> to ensure that each task in a particular group is running on a different container instance. Use <code>memberOf</code> to restrict the selection to a group of valid candidates.',
            ),
          ),
        ]),
        expression: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A cluster query language expression to apply to the constraint. The expression can have a maximum length of 2000 characters. You can\'t specify an expression if the constraint type is <code>distinctInstance</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-query-language.html">Cluster query language</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>An object representing a constraint on task placement. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html">Task placement constraints</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <note> <p>If you\'re using the Fargate launch type, task placement constraints aren\'t supported.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'PlacementConstraint' }),
)

export type PlacementConstraint = v.InferOutput<typeof PlacementConstraintSchema>

export const PlacementConstraintsSchema = v.pipe(
  v.array(PlacementConstraintSchema),
  v.metadata({ ref: 'PlacementConstraints' }),
)

export type PlacementConstraints = v.InferOutput<typeof PlacementConstraintsSchema>

export const PlacementStrategyTypeSchema = v.pipe(
  v.picklist(['random', 'spread', 'binpack']),
  v.metadata({ ref: 'PlacementStrategyType' }),
)

export type PlacementStrategyType = v.InferOutput<typeof PlacementStrategyTypeSchema>

export const PlacementStrategySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.intersect([
          PlacementStrategyTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "The type of placement strategy. The <code>random</code> placement strategy randomly places tasks on available candidates. The <code>spread</code> placement strategy spreads placement across available candidates evenly based on the <code>field</code> parameter. The <code>binpack</code> strategy places tasks on available candidates that have the least available amount of the resource that's specified with the <code>field</code> parameter. For example, if you binpack on memory, a task is placed on the instance with the least amount of remaining memory but still enough to run the task.",
            ),
          ),
        ]),
        field: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The field to apply the placement strategy against. For the <code>spread</code> placement strategy, valid values are <code>instanceId</code> (or <code>host</code>, which has the same effect), or any platform or custom attribute that's applied to a container instance, such as <code>attribute:ecs.availability-zone</code>. For the <code>binpack</code> placement strategy, valid values are <code>cpu</code> and <code>memory</code>. For the <code>random</code> placement strategy, this field is not used.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The task placement strategy for a task or service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-strategies.html">Task placement strategies</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  v.metadata({ ref: 'PlacementStrategy' }),
)

export type PlacementStrategy = v.InferOutput<typeof PlacementStrategySchema>

export const PlacementStrategiesSchema = v.pipe(
  v.array(PlacementStrategySchema),
  v.metadata({ ref: 'PlacementStrategies' }),
)

export type PlacementStrategies = v.InferOutput<typeof PlacementStrategiesSchema>

export const SchedulingStrategySchema = v.pipe(
  v.picklist(['REPLICA', 'DAEMON']),
  v.metadata({ ref: 'SchedulingStrategy' }),
)

export type SchedulingStrategy = v.InferOutput<typeof SchedulingStrategySchema>

export const DeploymentControllerTypeSchema = v.pipe(
  v.picklist(['ECS', 'CODE_DEPLOY', 'EXTERNAL']),
  v.metadata({ ref: 'DeploymentControllerType' }),
)

export type DeploymentControllerType = v.InferOutput<typeof DeploymentControllerTypeSchema>

export const DeploymentControllerSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.intersect([
        DeploymentControllerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The deployment controller type to use.</p> <p>There are three deployment controller types available:</p> <dl> <dt>ECS</dt> <dd> <p>The rolling update (<code>ECS</code>) deployment type involves replacing the current running version of the container with the latest version. The number of containers Amazon ECS adds or removes from the service during a rolling update is controlled by adjusting the minimum and maximum number of healthy tasks allowed during a service deployment, as specified in the <a>DeploymentConfiguration</a>.</p> </dd> <dt>CODE_DEPLOY</dt> <dd> <p>The blue/green (<code>CODE_DEPLOY</code>) deployment type uses the blue/green deployment model powered by CodeDeploy, which allows you to verify a new deployment of a service before sending production traffic to it.</p> </dd> <dt>EXTERNAL</dt> <dd> <p>The external (<code>EXTERNAL</code>) deployment type enables you to use any third-party deployment controller for full control over the deployment process for an Amazon ECS service.</p> </dd> </dl>',
          ),
        ),
      ]),
    }),
    v.description(
      'The deployment controller to use for the service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html">Amazon ECS deployment types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  v.metadata({ ref: 'DeploymentController' }),
)

export type DeploymentController = v.InferOutput<typeof DeploymentControllerSchema>

export const PropagateTagsSchema = v.pipe(
  v.picklist(['TASK_DEFINITION', 'SERVICE', 'NONE']),
  v.metadata({ ref: 'PropagateTags' }),
)

export type PropagateTags = v.InferOutput<typeof PropagateTagsSchema>

export const ServiceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        serviceArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN that identifies the service. For more information about the ARN format, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-account-settings.html#ecs-resource-ids">Amazon Resource Name (ARN)</a> in the <i>Amazon ECS Developer Guide</i>.',
            ),
          ),
        ]),
        serviceName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of your service. Up to 255 letters (uppercase and lowercase), numbers, underscores, and hyphens are allowed. Service names must be unique within a cluster. However, you can have similarly named services in multiple clusters within a Region or across multiple Regions.',
            ),
          ),
        ]),
        clusterArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the cluster that hosts the service.'),
          ),
        ]),
        loadBalancers: v.intersect([
          LoadBalancersSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of Elastic Load Balancing load balancer objects. It contains the load balancer name, the container name, and the container port to access from the load balancer. The container name is as it appears in a container definition.',
            ),
          ),
        ]),
        serviceRegistries: v.intersect([
          ServiceRegistriesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The details for the service discovery registries to assign to this service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-discovery.html">Service Discovery</a>.',
            ),
          ),
        ]),
        status: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of the service. The valid values are <code>ACTIVE</code>, <code>DRAINING</code>, or <code>INACTIVE</code>.',
            ),
          ),
        ]),
        desiredCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The desired number of instantiations of the task definition to keep running on the service. This value is specified when the service is created with <a>CreateService</a>, and it can be modified with <a>UpdateService</a>.',
            ),
          ),
        ]),
        runningCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of tasks in the cluster that are in the <code>RUNNING</code> state.',
            ),
          ),
        ]),
        pendingCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of tasks in the cluster that are in the <code>PENDING</code> state.',
            ),
          ),
        ]),
        launchType: v.intersect([
          LaunchTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The launch type the service is using. When using the DescribeServices API, this field is omitted if the service was created using a capacity provider strategy.',
            ),
          ),
        ]),
        capacityProviderStrategy: v.intersect([
          CapacityProviderStrategySchema,
          v.pipe(
            v.any(),
            v.description(
              'The capacity provider strategy the service uses. When using the DescribeServices API, this field is omitted if the service was created using a launch type.',
            ),
          ),
        ]),
        platformVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The platform version to run your service on. A platform version is only specified for tasks that are hosted on Fargate. If one isn\'t specified, the <code>LATEST</code> platform version is used. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate Platform Versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
            ),
          ),
        ]),
        platformFamily: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The operating system that your tasks in the service run on. A platform family is specified only for tasks using the Fargate launch type. </p> <p> All tasks that run as part of this service must use the same <code>platformFamily</code> value as the service (for example, <code>LINUX</code>).</p>',
            ),
          ),
        ]),
        taskDefinition: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The task definition to use for tasks in the service. This value is specified when the service is created with <a>CreateService</a>, and it can be modified with <a>UpdateService</a>.',
            ),
          ),
        ]),
        deploymentConfiguration: v.intersect([
          DeploymentConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Optional deployment parameters that control how many tasks run during the deployment and the ordering of stopping and starting tasks.',
            ),
          ),
        ]),
        taskSets: v.intersect([
          TaskSetsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about a set of Amazon ECS tasks in either an CodeDeploy or an <code>EXTERNAL</code> deployment. An Amazon ECS task set includes details such as the desired number of tasks, how many tasks are running, and whether the task set serves production traffic.',
            ),
          ),
        ]),
        deployments: v.intersect([
          DeploymentsSchema,
          v.pipe(v.any(), v.description('The current state of deployments for the service.')),
        ]),
        roleArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The ARN of the IAM role that's associated with the service. It allows the Amazon ECS container agent to register container instances with an Elastic Load Balancing load balancer.",
            ),
          ),
        ]),
        events: v.intersect([
          ServiceEventsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The event stream for your service. A maximum of 100 of the latest events are displayed.',
            ),
          ),
        ]),
        createdAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The Unix timestamp for the time when the service was created.'),
          ),
        ]),
        placementConstraints: v.intersect([
          PlacementConstraintsSchema,
          v.pipe(v.any(), v.description('The placement constraints for the tasks in the service.')),
        ]),
        placementStrategy: v.intersect([
          PlacementStrategiesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The placement strategy that determines how tasks for the service are placed.',
            ),
          ),
        ]),
        networkConfiguration: v.intersect([
          NetworkConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The VPC subnet and security group configuration for tasks that receive their own elastic network interface by using the <code>awsvpc</code> networking mode.',
            ),
          ),
        ]),
        healthCheckGracePeriodSeconds: v.intersect([
          BoxedIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The period of time, in seconds, that the Amazon ECS service scheduler ignores unhealthy Elastic Load Balancing target health checks after a task has first started.',
            ),
          ),
        ]),
        schedulingStrategy: v.intersect([
          SchedulingStrategySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The scheduling strategy to use for the service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_services.html">Services</a>.</p> <p>There are two service scheduler strategies available.</p> <ul> <li> <p> <code>REPLICA</code>-The replica scheduling strategy places and maintains the desired number of tasks across your cluster. By default, the service scheduler spreads tasks across Availability Zones. You can use task placement strategies and constraints to customize task placement decisions.</p> </li> <li> <p> <code>DAEMON</code>-The daemon scheduling strategy deploys exactly one task on each active container instance. This task meets all of the task placement constraints that you specify in your cluster. The service scheduler also evaluates the task placement constraints for running tasks. It stop tasks that don\'t meet the placement constraints.</p> <note> <p>Fargate tasks don\'t support the <code>DAEMON</code> scheduling strategy.</p> </note> </li> </ul>',
            ),
          ),
        ]),
        deploymentController: v.intersect([
          DeploymentControllerSchema,
          v.pipe(v.any(), v.description('The deployment controller type the service is using. ')),
        ]),
        tags: v.intersect([
          TagsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The metadata that you apply to the service to help you categorize and organize them. Each tag consists of a key and an optional value. You define bot the key and value.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
            ),
          ),
        ]),
        createdBy: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The principal that created the service.')),
        ]),
        enableECSManagedTags: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines whether to use Amazon ECS managed tags for the tasks in the service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-using-tags.html">Tagging Your Amazon ECS Resources</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
            ),
          ),
        ]),
        propagateTags: v.intersect([
          PropagateTagsSchema,
          v.pipe(
            v.any(),
            v.description(
              "Determines whether to propagate the tags from the task definition or the service to the task. If no value is specified, the tags aren't propagated.",
            ),
          ),
        ]),
        enableExecuteCommand: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines whether the execute command functionality is turned on for the service. If <code>true</code>, the execute command functionality is turned on for all containers in tasks as part of the service.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Details on a service within a cluster.'),
  ),
  v.metadata({ ref: 'Service' }),
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const CreateServiceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        service: v.intersect([
          ServiceSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The full description of your service following the create call.</p> <p>A service will return either a <code>capacityProviderStrategy</code> or <code>launchType</code> parameter, but not both, depending where one was specified when it was created.</p> <p>If a service is using the <code>ECS</code> deployment controller, the <code>deploymentController</code> and <code>taskSets</code> parameters will not be returned.</p> <p>if the service uses the <code>CODE_DEPLOY</code> deployment controller, the <code>deploymentController</code>, <code>taskSets</code> and <code>deployments</code> parameters will be returned, however the <code>deployments</code> parameter will be an empty list.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'CreateServiceResponse' }),
)

export type CreateServiceResponse = v.InferOutput<typeof CreateServiceResponseSchema>

export const CreateServiceRequestSchema = v.pipe(
  v.object({
    cluster: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The short name or full Amazon Resource Name (ARN) of the cluster that you run your service on. If you do not specify a cluster, the default cluster is assumed.',
          ),
        ),
      ]),
    ),
    serviceName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of your service. Up to 255 letters (uppercase and lowercase), numbers, underscores, and hyphens are allowed. Service names must be unique within a cluster, but you can have similarly named services in multiple clusters within a Region or across multiple Regions.',
        ),
      ),
    ]),
    taskDefinition: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The <code>family</code> and <code>revision</code> (<code>family:revision</code>) or full ARN of the task definition to run in your service. If a <code>revision</code> isn\'t specified, the latest <code>ACTIVE</code> revision is used.</p> <p>A task definition must be specified if the service uses either the <code>ECS</code> or <code>CODE_DEPLOY</code> deployment controllers.</p> <p>For more information about deployment types, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html">Amazon ECS deployment types</a>.</p>',
          ),
        ),
      ]),
    ),
    loadBalancers: v.optional(
      v.intersect([
        LoadBalancersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A load balancer object representing the load balancers to use with your service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-load-balancing.html">Service load balancing</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>If the service uses the rolling update (<code>ECS</code>) deployment controller and using either an Application Load Balancer or Network Load Balancer, you must specify one or more target group ARNs to attach to the service. The service-linked role is required for services that use multiple target groups. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using-service-linked-roles.html">Using service-linked roles for Amazon ECS</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>If the service uses the <code>CODE_DEPLOY</code> deployment controller, the service is required to use either an Application Load Balancer or Network Load Balancer. When creating an CodeDeploy deployment group, you specify two target groups (referred to as a <code>targetGroupPair</code>). During a deployment, CodeDeploy determines which task set in your service has the status <code>PRIMARY</code>, and it associates one target group with it. Then, it also associates the other target group with the replacement task set. The load balancer can also have up to two listeners: a required listener for production traffic and an optional listener that you can use to perform validation tests with Lambda functions before routing production traffic to it.</p> <p>If you use the <code>CODE_DEPLOY</code> deployment controller, these values can be changed when updating the service.</p> <p>For Application Load Balancers and Network Load Balancers, this object must contain the load balancer target group ARN, the container name, and the container port to access from the load balancer. The container name must be as it appears in a container definition. The load balancer name parameter must be omitted. When a task from this service is placed on a container instance, the container instance and port combination is registered as a target in the target group that\'s specified here.</p> <p>For Classic Load Balancers, this object must contain the load balancer name, the container name , and the container port to access from the load balancer. The container name must be as it appears in a container definition. The target group ARN parameter must be omitted. When a task from this service is placed on a container instance, the container instance is registered with the load balancer that\'s specified here.</p> <p>Services with tasks that use the <code>awsvpc</code> network mode (for example, those with the Fargate launch type) only support Application Load Balancers and Network Load Balancers. Classic Load Balancers aren\'t supported. Also, when you create any target groups for these services, you must choose <code>ip</code> as the target type, not <code>instance</code>. This is because tasks that use the <code>awsvpc</code> network mode are associated with an elastic network interface, not an Amazon EC2 instance.</p>',
          ),
        ),
      ]),
    ),
    serviceRegistries: v.optional(
      v.intersect([
        ServiceRegistriesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The details of the service discovery registry to associate with this service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-discovery.html">Service discovery</a>.</p> <note> <p>Each service may be associated with one service registry. Multiple service registries for each service isn\'t supported.</p> </note>',
          ),
        ),
      ]),
    ),
    desiredCount: v.optional(
      v.intersect([
        BoxedIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The number of instantiations of the specified task definition to place and keep running in your service.</p> <p>This is required if <code>schedulingStrategy</code> is <code>REPLICA</code> or isn't specified. If <code>schedulingStrategy</code> is <code>DAEMON</code> then this isn't required.</p>",
          ),
        ),
      ]),
    ),
    clientToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that you provide to ensure the idempotency of the request. It must be unique and is case sensitive. Up to 32 ASCII characters are allowed.',
          ),
        ),
      ]),
    ),
    launchType: v.optional(
      v.intersect([
        LaunchTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The infrastructure that you run your service on. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html">Amazon ECS launch types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>The <code>FARGATE</code> launch type runs your tasks on Fargate On-Demand infrastructure.</p> <note> <p>Fargate Spot infrastructure is available for use but a capacity provider strategy must be used. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/userguide/fargate-capacity-providers.html">Fargate capacity providers</a> in the <i>Amazon ECS User Guide for Fargate</i>.</p> </note> <p>The <code>EC2</code> launch type runs your tasks on Amazon EC2 instances registered to your cluster.</p> <p>The <code>EXTERNAL</code> launch type runs your tasks on your on-premises server or virtual machine (VM) capacity registered to your cluster.</p> <p>A service can use either a launch type or a capacity provider strategy. If a <code>launchType</code> is specified, the <code>capacityProviderStrategy</code> parameter must be omitted.</p>',
          ),
        ),
      ]),
    ),
    capacityProviderStrategy: v.optional(
      v.intersect([
        CapacityProviderStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The capacity provider strategy to use for the service.</p> <p>If a <code>capacityProviderStrategy</code> is specified, the <code>launchType</code> parameter must be omitted. If no <code>capacityProviderStrategy</code> or <code>launchType</code> is specified, the <code>defaultCapacityProviderStrategy</code> for the cluster is used.</p> <p>A capacity provider strategy may contain a maximum of 6 capacity providers.</p>',
          ),
        ),
      ]),
    ),
    platformVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The platform version that your tasks in the service are running on. A platform version is specified only for tasks using the Fargate launch type. If one isn\'t specified, the <code>LATEST</code> platform version is used. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate platform versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
          ),
        ),
      ]),
    ),
    role: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name or full Amazon Resource Name (ARN) of the IAM role that allows Amazon ECS to make calls to your load balancer on your behalf. This parameter is only permitted if you are using a load balancer with your service and your task definition doesn\'t use the <code>awsvpc</code> network mode. If you specify the <code>role</code> parameter, you must also specify a load balancer object with the <code>loadBalancers</code> parameter.</p> <important> <p>If your account has already created the Amazon ECS service-linked role, that role is used for your service unless you specify a role here. The service-linked role is required if your task definition uses the <code>awsvpc</code> network mode or if the service is configured to use service discovery, an external deployment controller, multiple target groups, or Elastic Inference accelerators in which case you don\'t specify a role here. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using-service-linked-roles.html">Using service-linked roles for Amazon ECS</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> </important> <p>If your specified role has a path other than <code>/</code>, then you must either specify the full role ARN (this is recommended) or prefix the role name with the path. For example, if a role with the name <code>bar</code> has a path of <code>/foo/</code> then you would specify <code>/foo/bar</code> as the role name. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-friendly-names">Friendly names and paths</a> in the <i>IAM User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    deploymentConfiguration: v.optional(
      v.intersect([
        DeploymentConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional deployment parameters that control how many tasks run during the deployment and the ordering of stopping and starting tasks.',
          ),
        ),
      ]),
    ),
    placementConstraints: v.optional(
      v.intersect([
        PlacementConstraintsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of placement constraint objects to use for tasks in your service. You can specify a maximum of 10 constraints for each task. This limit includes constraints in the task definition and those specified at runtime.',
          ),
        ),
      ]),
    ),
    placementStrategy: v.optional(
      v.intersect([
        PlacementStrategiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The placement strategy objects to use for tasks in your service. You can specify a maximum of 5 strategy rules for each service.',
          ),
        ),
      ]),
    ),
    networkConfiguration: v.optional(
      v.intersect([
        NetworkConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The network configuration for the service. This parameter is required for task definitions that use the <code>awsvpc</code> network mode to receive their own elastic network interface, and it isn\'t supported for other network modes. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-networking.html">Task networking</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
          ),
        ),
      ]),
    ),
    healthCheckGracePeriodSeconds: v.optional(
      v.intersect([
        BoxedIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The period of time, in seconds, that the Amazon ECS service scheduler ignores unhealthy Elastic Load Balancing target health checks after a task has first started. This is only used when your service is configured to use a load balancer. If your service has a load balancer defined and you don\'t specify a health check grace period value, the default value of <code>0</code> is used.</p> <p>If you do not use an Elastic Load Balancing, we recommend that you use the <code>startPeriod</code> in the task definition health check parameters. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_HealthCheck.html">Health check</a>.</p> <p>If your service\'s tasks take a while to start and respond to Elastic Load Balancing health checks, you can specify a health check grace period of up to 2,147,483,647 seconds (about 69 years). During that time, the Amazon ECS service scheduler ignores health check status. This grace period can prevent the service scheduler from marking tasks as unhealthy and stopping them before they have time to come up.</p>',
          ),
        ),
      ]),
    ),
    schedulingStrategy: v.optional(
      v.intersect([
        SchedulingStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The scheduling strategy to use for the service. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_services.html\">Services</a>.</p> <p>There are two service scheduler strategies available:</p> <ul> <li> <p> <code>REPLICA</code>-The replica scheduling strategy places and maintains the desired number of tasks across your cluster. By default, the service scheduler spreads tasks across Availability Zones. You can use task placement strategies and constraints to customize task placement decisions. This scheduler strategy is required if the service uses the <code>CODE_DEPLOY</code> or <code>EXTERNAL</code> deployment controller types.</p> </li> <li> <p> <code>DAEMON</code>-The daemon scheduling strategy deploys exactly one task on each active container instance that meets all of the task placement constraints that you specify in your cluster. The service scheduler also evaluates the task placement constraints for running tasks and will stop tasks that don't meet the placement constraints. When you're using this strategy, you don't need to specify a desired number of tasks, a task placement strategy, or use Service Auto Scaling policies.</p> <note> <p>Tasks using the Fargate launch type or the <code>CODE_DEPLOY</code> or <code>EXTERNAL</code> deployment controller types don't support the <code>DAEMON</code> scheduling strategy.</p> </note> </li> </ul>",
          ),
        ),
      ]),
    ),
    deploymentController: v.optional(
      v.intersect([
        DeploymentControllerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The deployment controller to use for the service. If no deployment controller is specified, the default value of <code>ECS</code> is used.',
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The metadata that you apply to the service to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define. When a service is deleted, the tags are deleted as well.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    enableECSManagedTags: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether to turn on Amazon ECS managed tags for the tasks within the service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-using-tags.html">Tagging your Amazon ECS resources</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>When you use Amazon ECS managed tags, you need to set the <code>propagateTags</code> request parameter.</p>',
          ),
        ),
      ]),
    ),
    propagateTags: v.optional(
      v.intersect([
        PropagateTagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether to propagate the tags from the task definition to the task. If no value is specified, the tags aren\'t propagated. Tags can only be propagated to the task during task creation. To add tags to a task after task creation, use the <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_TagResource.html">TagResource</a> API action.</p> <p>The default is <code>NONE</code>.</p>',
          ),
        ),
      ]),
    ),
    enableExecuteCommand: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines whether the execute command functionality is turned on for the service. If <code>true</code>, this enables execute command functionality on all containers in the service tasks.',
          ),
        ),
      ]),
    ),
    serviceConnectConfiguration: v.optional(
      v.intersect([
        ServiceConnectConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The configuration for this service to discover and connect to services, and be discovered by, and connected from, other services within a namespace.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateServiceRequest' }),
)

export type CreateServiceRequest = v.InferOutput<typeof CreateServiceRequestSchema>

export const ClusterNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ClusterNotFoundException' }),
)

export type ClusterNotFoundException = v.InferOutput<typeof ClusterNotFoundExceptionSchema>

export const UnsupportedFeatureExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedFeatureException' }),
)

export type UnsupportedFeatureException = v.InferOutput<typeof UnsupportedFeatureExceptionSchema>

export const PlatformUnknownExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PlatformUnknownException' }),
)

export type PlatformUnknownException = v.InferOutput<typeof PlatformUnknownExceptionSchema>

export const PlatformTaskDefinitionIncompatibilityExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PlatformTaskDefinitionIncompatibilityException' }),
)

export type PlatformTaskDefinitionIncompatibilityException = v.InferOutput<
  typeof PlatformTaskDefinitionIncompatibilityExceptionSchema
>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const CreateTaskSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      taskSet: v.intersect([
        TaskSetSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about a set of Amazon ECS tasks in either an CodeDeploy or an <code>EXTERNAL</code> deployment. A task set includes details such as the desired number of tasks, how many tasks are running, and whether the task set serves production traffic.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateTaskSetResponse' }),
)

export type CreateTaskSetResponse = v.InferOutput<typeof CreateTaskSetResponseSchema>

export const CreateTaskSetRequestSchema = v.pipe(
  v.object({
    service: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The short name or full Amazon Resource Name (ARN) of the service to create the task set in.',
        ),
      ),
    ]),
    cluster: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service to create the task set in.',
        ),
      ),
    ]),
    externalId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional non-unique tag that identifies this task set in external systems. If the task set is associated with a service discovery registry, the tasks in this task set will have the <code>ECS_TASK_SET_EXTERNAL_ID</code> Cloud Map attribute set to the provided value.',
          ),
        ),
      ]),
    ),
    taskDefinition: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The task definition for the tasks in the task set to use. If a revision isn't specified, the latest <code>ACTIVE</code> revision is used.",
        ),
      ),
    ]),
    networkConfiguration: v.optional(
      v.intersect([
        NetworkConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('An object representing the network configuration for a task set.'),
        ),
      ]),
    ),
    loadBalancers: v.optional(
      v.intersect([
        LoadBalancersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A load balancer object representing the load balancer to use with the task set. The supported load balancer types are either an Application Load Balancer or a Network Load Balancer.',
          ),
        ),
      ]),
    ),
    serviceRegistries: v.optional(
      v.intersect([
        ServiceRegistriesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The details of the service discovery registries to assign to this task set. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-discovery.html">Service discovery</a>.',
          ),
        ),
      ]),
    ),
    launchType: v.optional(
      v.intersect([
        LaunchTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The launch type that new tasks in the task set uses. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html">Amazon ECS launch types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>If a <code>launchType</code> is specified, the <code>capacityProviderStrategy</code> parameter must be omitted.</p>',
          ),
        ),
      ]),
    ),
    capacityProviderStrategy: v.optional(
      v.intersect([
        CapacityProviderStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The capacity provider strategy to use for the task set.</p> <p>A capacity provider strategy consists of one or more capacity providers along with the <code>base</code> and <code>weight</code> to assign to them. A capacity provider must be associated with the cluster to be used in a capacity provider strategy. The <a>PutClusterCapacityProviders</a> API is used to associate a capacity provider with a cluster. Only capacity providers with an <code>ACTIVE</code> or <code>UPDATING</code> status can be used.</p> <p>If a <code>capacityProviderStrategy</code> is specified, the <code>launchType</code> parameter must be omitted. If no <code>capacityProviderStrategy</code> or <code>launchType</code> is specified, the <code>defaultCapacityProviderStrategy</code> for the cluster is used.</p> <p>If specifying a capacity provider that uses an Auto Scaling group, the capacity provider must already be created. New capacity providers can be created with the <a>CreateCapacityProvider</a> API operation.</p> <p>To use a Fargate capacity provider, specify either the <code>FARGATE</code> or <code>FARGATE_SPOT</code> capacity providers. The Fargate capacity providers are available to all accounts and only need to be associated with a cluster to be used.</p> <p>The <a>PutClusterCapacityProviders</a> API operation is used to update the list of available capacity providers for a cluster after the cluster is created.</p>',
          ),
        ),
      ]),
    ),
    platformVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The platform version that the tasks in the task set uses. A platform version is specified only for tasks using the Fargate launch type. If one isn't specified, the <code>LATEST</code> platform version is used.",
          ),
        ),
      ]),
    ),
    scale: v.optional(
      v.intersect([
        ScaleSchema,
        v.pipe(
          v.any(),
          v.description(
            'A floating-point percentage of the desired number of tasks to place and keep running in the task set.',
          ),
        ),
      ]),
    ),
    clientToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identifier that you provide to ensure the idempotency of the request. It's case sensitive and must be unique. It can be up to 32 ASCII characters are allowed.",
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The metadata that you apply to the task set to help you categorize and organize them. Each tag consists of a key and an optional value. You define both. When a service is deleted, the tags are deleted.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateTaskSetRequest' }),
)

export type CreateTaskSetRequest = v.InferOutput<typeof CreateTaskSetRequestSchema>

export const ServiceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceNotFoundException' }),
)

export type ServiceNotFoundException = v.InferOutput<typeof ServiceNotFoundExceptionSchema>

export const ServiceNotActiveExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceNotActiveException' }),
)

export type ServiceNotActiveException = v.InferOutput<typeof ServiceNotActiveExceptionSchema>

export const SettingNameSchema = v.pipe(
  v.picklist([
    'serviceLongArnFormat',
    'taskLongArnFormat',
    'containerInstanceLongArnFormat',
    'awsvpcTrunking',
    'containerInsights',
    'fargateFIPSMode',
    'tagResourceAuthorization',
  ]),
  v.metadata({ ref: 'SettingName' }),
)

export type SettingName = v.InferOutput<typeof SettingNameSchema>

export const SettingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          SettingNameSchema,
          v.pipe(v.any(), v.description('The Amazon ECS resource name.')),
        ]),
        value: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines whether the account setting is on or off for the specified resource.',
            ),
          ),
        ]),
        principalArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the principal. It can be a user, role, or the root user. If this field is omitted, the authenticated user is assumed.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The current account setting for a resource.'),
  ),
  v.metadata({ ref: 'Setting' }),
)

export type Setting = v.InferOutput<typeof SettingSchema>

export const DeleteAccountSettingResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        setting: v.intersect([
          SettingSchema,
          v.pipe(v.any(), v.description('The account setting for the specified principal ARN.')),
        ]),
      }),
    ),
    v.metadata({
      examples: [
        {
          setting: {
            name: 'containerInstanceLongArnFormat',
            value: 'enabled',
            principalArn: 'arn:aws:iam::<aws_account_id>:user/principalName',
          },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'DeleteAccountSettingResponse' }),
)

export type DeleteAccountSettingResponse = v.InferOutput<typeof DeleteAccountSettingResponseSchema>

export const DeleteAccountSettingRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      SettingNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The resource name to disable the account setting for. If <code>serviceLongArnFormat</code> is specified, the ARN for your Amazon ECS services is affected. If <code>taskLongArnFormat</code> is specified, the ARN and resource ID for your Amazon ECS tasks is affected. If <code>containerInstanceLongArnFormat</code> is specified, the ARN and resource ID for your Amazon ECS container instances is affected. If <code>awsvpcTrunking</code> is specified, the ENI limit for your Amazon ECS container instances is affected.',
        ),
      ),
    ]),
    principalArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the principal. It can be an user, role, or the root user. If you specify the root user, it disables the account setting for all users, roles, and the root user of the account unless a user or role explicitly overrides these settings. If this field is omitted, the setting is changed only for the authenticated user.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DeleteAccountSettingRequest' }),
)

export type DeleteAccountSettingRequest = v.InferOutput<typeof DeleteAccountSettingRequestSchema>

export const TargetTypeSchema = v.pipe(
  v.literal('container-instance'),
  v.metadata({ ref: 'TargetType' }),
)

export type TargetType = v.InferOutput<typeof TargetTypeSchema>

export const AttributeSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the attribute. The <code>name</code> must contain between 1 and 128 characters. The name may contain letters (uppercase and lowercase), numbers, hyphens (-), underscores (_), forward slashes (/), back slashes (\\), or periods (.).',
          ),
        ),
      ]),
      value: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The value of the attribute. The <code>value</code> must contain between 1 and 128 characters. It can contain letters (uppercase and lowercase), numbers, hyphens (-), underscores (_), periods (.), at signs (@), forward slashes (/), back slashes (\\), colons (:), or spaces. The value can't start or end with a space.",
            ),
          ),
        ]),
      ),
      targetType: v.optional(
        v.intersect([
          TargetTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of the target to attach the attribute with. This parameter is required if you use the short form ID for a resource instead of the full ARN.',
            ),
          ),
        ]),
      ),
      targetId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the target. You can specify the short form ID for a resource or the full Amazon Resource Name (ARN).',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'An attribute is a name-value pair that\'s associated with an Amazon ECS object. Use attributes to extend the Amazon ECS data model by adding custom metadata to your resources. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html#attributes">Attributes</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  v.metadata({ ref: 'Attribute' }),
)

export type Attribute = v.InferOutput<typeof AttributeSchema>

export const AttributesSchema = v.pipe(v.array(AttributeSchema), v.metadata({ ref: 'Attributes' }))

export type Attributes = v.InferOutput<typeof AttributesSchema>

export const DeleteAttributesResponseSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.intersect([
        AttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of attribute objects that were successfully deleted from your resource.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteAttributesResponse' }),
)

export type DeleteAttributesResponse = v.InferOutput<typeof DeleteAttributesResponseSchema>

export const DeleteAttributesRequestSchema = v.pipe(
  v.object({
    cluster: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The short name or full Amazon Resource Name (ARN) of the cluster that contains the resource to delete attributes. If you do not specify a cluster, the default cluster is assumed.',
          ),
        ),
      ]),
    ),
    attributes: v.intersect([
      AttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          "The attributes to delete from your resource. You can specify up to 10 attributes for each request. For custom attributes, specify the attribute name and target ID, but don't specify the value. If you specify the target ID using the short form, you must also specify the target type.",
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteAttributesRequest' }),
)

export type DeleteAttributesRequest = v.InferOutput<typeof DeleteAttributesRequestSchema>

export const TargetNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TargetNotFoundException' }),
)

export type TargetNotFoundException = v.InferOutput<typeof TargetNotFoundExceptionSchema>

export const DeleteCapacityProviderResponseSchema = v.pipe(
  v.partial(
    v.object({
      capacityProvider: v.intersect([
        CapacityProviderSchema,
        v.pipe(v.any(), v.description('The details of the capacity provider.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteCapacityProviderResponse' }),
)

export type DeleteCapacityProviderResponse = v.InferOutput<
  typeof DeleteCapacityProviderResponseSchema
>

export const DeleteCapacityProviderRequestSchema = v.pipe(
  v.object({
    capacityProvider: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The short name or full Amazon Resource Name (ARN) of the capacity provider to delete.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteCapacityProviderRequest' }),
)

export type DeleteCapacityProviderRequest = v.InferOutput<
  typeof DeleteCapacityProviderRequestSchema
>

export const DeleteClusterResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cluster: v.intersect([
          ClusterSchema,
          v.pipe(v.any(), v.description('The full description of the deleted cluster.')),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'DeleteClusterResponse' }),
)

export type DeleteClusterResponse = v.InferOutput<typeof DeleteClusterResponseSchema>

export const DeleteClusterRequestSchema = v.pipe(
  v.object({
    cluster: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The short name or full Amazon Resource Name (ARN) of the cluster to delete.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteClusterRequest' }),
)

export type DeleteClusterRequest = v.InferOutput<typeof DeleteClusterRequestSchema>

export const ClusterContainsContainerInstancesExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ClusterContainsContainerInstancesException' }),
)

export type ClusterContainsContainerInstancesException = v.InferOutput<
  typeof ClusterContainsContainerInstancesExceptionSchema
>

export const ClusterContainsServicesExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ClusterContainsServicesException' }),
)

export type ClusterContainsServicesException = v.InferOutput<
  typeof ClusterContainsServicesExceptionSchema
>

export const ClusterContainsTasksExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ClusterContainsTasksException' }),
)

export type ClusterContainsTasksException = v.InferOutput<
  typeof ClusterContainsTasksExceptionSchema
>

export const DeleteServiceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        service: v.intersect([
          ServiceSchema,
          v.pipe(v.any(), v.description('The full description of the deleted service.')),
        ]),
      }),
    ),
    v.metadata({ examples: [{}] }),
  ),
  v.metadata({ ref: 'DeleteServiceResponse' }),
)

export type DeleteServiceResponse = v.InferOutput<typeof DeleteServiceResponseSchema>

export const BoxedBooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'BoxedBoolean' }))

export type BoxedBoolean = v.InferOutput<typeof BoxedBooleanSchema>

export const DeleteServiceRequestSchema = v.pipe(
  v.object({
    cluster: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service to delete. If you do not specify a cluster, the default cluster is assumed.',
          ),
        ),
      ]),
    ),
    service: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the service to delete.')),
    ]),
    force: v.optional(
      v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "If <code>true</code>, allows you to delete a service even if it wasn't scaled down to zero tasks. It's only necessary to use this if the service uses the <code>REPLICA</code> scheduling strategy.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DeleteServiceRequest' }),
)

export type DeleteServiceRequest = v.InferOutput<typeof DeleteServiceRequestSchema>

export const RepositoryCredentialsSchema = v.pipe(
  v.pipe(
    v.object({
      credentialsParameter: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Resource Name (ARN) of the secret containing the private repository credentials.</p> <note> <p>When you use the Amazon ECS API, CLI, or Amazon Web Services SDK, if the secret exists in the same Region as the task that you're launching then you can use either the full ARN or the name of the secret. When you use the Amazon Web Services Management Console, you must specify the full ARN of the secret.</p> </note>",
          ),
        ),
      ]),
    }),
    v.description('The repository credentials for private registry authentication.'),
  ),
  v.metadata({ ref: 'RepositoryCredentials' }),
)

export type RepositoryCredentials = v.InferOutput<typeof RepositoryCredentialsSchema>

export const TransportProtocolSchema = v.pipe(
  v.picklist(['tcp', 'udp']),
  v.metadata({ ref: 'TransportProtocol' }),
)

export type TransportProtocol = v.InferOutput<typeof TransportProtocolSchema>

export const ApplicationProtocolSchema = v.pipe(
  v.picklist(['http', 'http2', 'grpc']),
  v.metadata({ ref: 'ApplicationProtocol' }),
)

export type ApplicationProtocol = v.InferOutput<typeof ApplicationProtocolSchema>

export const PortMappingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        containerPort: v.intersect([
          BoxedIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The port number on the container that's bound to the user-specified or automatically assigned host port.</p> <p>If you use containers in a task with the <code>awsvpc</code> or <code>host</code> network mode, specify the exposed ports using <code>containerPort</code>.</p> <p>If you use containers in a task with the <code>bridge</code> network mode and you specify a container port and not a host port, your container automatically receives a host port in the ephemeral port range. For more information, see <code>hostPort</code>. Port mappings that are automatically assigned in this way do not count toward the 100 reserved ports limit of a container instance.</p>",
            ),
          ),
        ]),
        hostPort: v.intersect([
          BoxedIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The port number on the container instance to reserve for your container.</p> <p>If you specify a <code>containerPortRange</code>, leave this field empty and the value of the <code>hostPort</code> is set as follows:</p> <ul> <li> <p>For containers in a task with the <code>awsvpc</code> network mode, the <code>hostPort</code> is set to the same value as the <code>containerPort</code>. This is a static mapping strategy.</p> </li> <li> <p>For containers in a task with the <code>bridge</code> network mode, the Amazon ECS agent finds open ports on the host and automatically binds them to the container ports. This is a dynamic mapping strategy.</p> </li> </ul> <p>If you use containers in a task with the <code>awsvpc</code> or <code>host</code> network mode, the <code>hostPort</code> can either be left blank or set to the same value as the <code>containerPort</code>.</p> <p>If you use containers in a task with the <code>bridge</code> network mode, you can specify a non-reserved host port for your container port mapping, or you can omit the <code>hostPort</code> (or set it to <code>0</code>) while specifying a <code>containerPort</code> and your container automatically receives a port in the ephemeral port range for your container instance operating system and Docker version.</p> <p>The default ephemeral port range for Docker version 1.6.0 and later is listed on the instance under <code>/proc/sys/net/ipv4/ip_local_port_range</code>. If this kernel parameter is unavailable, the default ephemeral port range from 49153 through 65535 (Linux) or 49152 through 65535 (Windows) is used. Do not attempt to specify a host port in the ephemeral port range as these are reserved for automatic assignment. In general, ports below 32768 are outside of the ephemeral port range.</p> <p>The default reserved ports are 22 for SSH, the Docker ports 2375 and 2376, and the Amazon ECS container agent ports 51678-51680. Any host port that was previously specified in a running task is also reserved while the task is running. That is, after a task stops, the host port is released. The current reserved ports are displayed in the <code>remainingResources</code> of <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_DescribeContainerInstances.html">DescribeContainerInstances</a> output. A container instance can have up to 100 reserved ports at a time. This number includes the default reserved ports. Automatically assigned ports aren\'t included in the 100 reserved ports quota.</p>',
            ),
          ),
        ]),
        protocol: v.intersect([
          TransportProtocolSchema,
          v.pipe(
            v.any(),
            v.description(
              'The protocol used for the port mapping. Valid values are <code>tcp</code> and <code>udp</code>. The default is <code>tcp</code>.',
            ),
          ),
        ]),
        name: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name that\'s used for the port mapping. This parameter only applies to Service Connect. This parameter is the name that you use in the <code>serviceConnectConfiguration</code> of a service. The name can include up to 64 characters. The characters can include lowercase letters, numbers, underscores (_), and hyphens (-). The name can\'t start with a hyphen.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
            ),
          ),
        ]),
        appProtocol: v.intersect([
          ApplicationProtocolSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The application protocol that's used for the port mapping. This parameter only applies to Service Connect. We recommend that you set this parameter to be consistent with the protocol that your application uses. If you set this parameter, Amazon ECS adds protocol-specific connection handling to the Service Connect proxy. If you set this parameter, Amazon ECS adds protocol-specific telemetry in the Amazon ECS console and CloudWatch.</p> <p>If you don't set a value for this parameter, then TCP is used. However, Amazon ECS doesn't add protocol-specific telemetry for TCP.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html\">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>",
            ),
          ),
        ]),
        containerPortRange: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The port number range on the container that\'s bound to the dynamically mapped host port range. </p> <p>The following rules apply when you specify a <code>containerPortRange</code>:</p> <ul> <li> <p>You must use either the <code>bridge</code> network mode or the <code>awsvpc</code> network mode.</p> </li> <li> <p>This parameter is available for both the EC2 and Fargate launch types.</p> </li> <li> <p>This parameter is available for both the Linux and Windows operating systems.</p> </li> <li> <p>The container instance must have at least version 1.67.0 of the container agent and at least version 1.67.0-1 of the <code>ecs-init</code> package </p> </li> <li> <p>You can specify a maximum of 100 port ranges per container.</p> </li> <li> <p>You do not specify a <code>hostPortRange</code>. The value of the <code>hostPortRange</code> is set as follows:</p> <ul> <li> <p>For containers in a task with the <code>awsvpc</code> network mode, the <code>hostPort</code> is set to the same value as the <code>containerPort</code>. This is a static mapping strategy.</p> </li> <li> <p>For containers in a task with the <code>bridge</code> network mode, the Amazon ECS agent finds open host ports from the default ephemeral range and passes it to docker to bind them to the container ports.</p> </li> </ul> </li> <li> <p>The <code>containerPortRange</code> valid values are between 1 and 65535.</p> </li> <li> <p>A port can only be included in one port mapping per container.</p> </li> <li> <p>You cannot specify overlapping port ranges.</p> </li> <li> <p>The first port in the range must be less than last port in the range.</p> </li> <li> <p>Docker recommends that you turn off the docker-proxy in the Docker daemon config file when you have a large number of ports.</p> <p>For more information, see <a href="https://github.com/moby/moby/issues/11185"> Issue #11185</a> on the Github website.</p> <p>For information about how to turn off the docker-proxy in the Docker daemon config file, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/bootstrap_container_instance.html#bootstrap_docker_daemon">Docker daemon</a> in the <i>Amazon ECS Developer Guide</i>.</p> </li> </ul> <p>You can call <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_DescribeTasks.html"> <code>DescribeTasks</code> </a> to view the <code>hostPortRange</code> which are the host ports that are bound to the container ports.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Port mappings allow containers to access ports on the host container instance to send or receive traffic. Port mappings are specified as part of the container definition.</p> <p>If you use containers in a task with the <code>awsvpc</code> or <code>host</code> network mode, specify the exposed ports using <code>containerPort</code>. The <code>hostPort</code> can be left blank or it must be the same value as the <code>containerPort</code>.</p> <p>Most fields of this parameter (<code>containerPort</code>, <code>hostPort</code>, <code>protocol</code>) maps to <code>PortBindings</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--publish</code> option to <a href="https://docs.docker.com/engine/reference/commandline/run/"> <code>docker run</code> </a>. If the network mode of a task definition is set to <code>host</code>, host ports must either be undefined or match the container port in the port mapping.</p> <note> <p>You can\'t expose the same container port for multiple protocols. If you attempt this, an error is returned.</p> </note> <p>After a task reaches the <code>RUNNING</code> status, manual and automatic host and container port assignments are visible in the <code>networkBindings</code> section of <a>DescribeTasks</a> API responses.</p>',
    ),
  ),
  v.metadata({ ref: 'PortMapping' }),
)

export type PortMapping = v.InferOutput<typeof PortMappingSchema>

export const PortMappingListSchema = v.pipe(
  v.array(PortMappingSchema),
  v.metadata({ ref: 'PortMappingList' }),
)

export type PortMappingList = v.InferOutput<typeof PortMappingListSchema>

export const EnvironmentVariablesSchema = v.pipe(
  v.array(KeyValuePairSchema),
  v.metadata({ ref: 'EnvironmentVariables' }),
)

export type EnvironmentVariables = v.InferOutput<typeof EnvironmentVariablesSchema>

export const EnvironmentFileTypeSchema = v.pipe(
  v.literal('s3'),
  v.metadata({ ref: 'EnvironmentFileType' }),
)

export type EnvironmentFileType = v.InferOutput<typeof EnvironmentFileTypeSchema>

export const EnvironmentFileSchema = v.pipe(
  v.pipe(
    v.object({
      value: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon S3 object containing the environment variable file.',
          ),
        ),
      ]),
      type: v.intersect([
        EnvironmentFileTypeSchema,
        v.pipe(
          v.any(),
          v.description('The file type to use. The only supported value is <code>s3</code>.'),
        ),
      ]),
    }),
    v.description(
      '<p>A list of files containing the environment variables to pass to a container. You can specify up to ten environment files. The file must have a <code>.env</code> file extension. Each line in an environment file should contain an environment variable in <code>VARIABLE=VALUE</code> format. Lines beginning with <code>#</code> are treated as comments and are ignored. For more information about the environment variable file syntax, see <a href="https://docs.docker.com/compose/env-file/">Declare default environment variables in file</a>.</p> <p>If there are environment variables specified using the <code>environment</code> parameter in a container definition, they take precedence over the variables contained within an environment file. If multiple environment files are specified that contain the same variable, they\'re processed from the top down. We recommend that you use unique variable names. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/taskdef-envfiles.html">Specifying environment variables</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>You must use the following platforms for the Fargate launch type:</p> <ul> <li> <p>Linux platform version <code>1.4.0</code> or later.</p> </li> <li> <p>Windows platform version <code>1.0.0</code> or later.</p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'EnvironmentFile' }),
)

export type EnvironmentFile = v.InferOutput<typeof EnvironmentFileSchema>

export const EnvironmentFilesSchema = v.pipe(
  v.array(EnvironmentFileSchema),
  v.metadata({ ref: 'EnvironmentFiles' }),
)

export type EnvironmentFiles = v.InferOutput<typeof EnvironmentFilesSchema>

export const MountPointSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sourceVolume: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the volume to mount. Must be a volume name referenced in the <code>name</code> parameter of task definition <code>volume</code>.',
            ),
          ),
        ]),
        containerPath: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The path on the container to mount the host volume at.')),
        ]),
        readOnly: v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'If this value is <code>true</code>, the container has read-only access to the volume. If this value is <code>false</code>, then the container can write to the volume. The default value is <code>false</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description("The details for a volume mount point that's used in a container definition."),
  ),
  v.metadata({ ref: 'MountPoint' }),
)

export type MountPoint = v.InferOutput<typeof MountPointSchema>

export const MountPointListSchema = v.pipe(
  v.array(MountPointSchema),
  v.metadata({ ref: 'MountPointList' }),
)

export type MountPointList = v.InferOutput<typeof MountPointListSchema>

export const VolumeFromSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sourceContainer: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of another container within the same task definition to mount volumes from.',
            ),
          ),
        ]),
        readOnly: v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'If this value is <code>true</code>, the container has read-only access to the volume. If this value is <code>false</code>, then the container can write to the volume. The default value is <code>false</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Details on a data volume from another container in the same task definition.'),
  ),
  v.metadata({ ref: 'VolumeFrom' }),
)

export type VolumeFrom = v.InferOutput<typeof VolumeFromSchema>

export const VolumeFromListSchema = v.pipe(
  v.array(VolumeFromSchema),
  v.metadata({ ref: 'VolumeFromList' }),
)

export type VolumeFromList = v.InferOutput<typeof VolumeFromListSchema>

export const KernelCapabilitiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        add: v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Linux capabilities for the container that have been added to the default configuration provided by Docker. This parameter maps to <code>CapAdd</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--cap-add</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>Tasks launched on Fargate only support adding the <code>SYS_PTRACE</code> kernel capability.</p> </note> <p>Valid values: <code>"ALL" | "AUDIT_CONTROL" | "AUDIT_WRITE" | "BLOCK_SUSPEND" | "CHOWN" | "DAC_OVERRIDE" | "DAC_READ_SEARCH" | "FOWNER" | "FSETID" | "IPC_LOCK" | "IPC_OWNER" | "KILL" | "LEASE" | "LINUX_IMMUTABLE" | "MAC_ADMIN" | "MAC_OVERRIDE" | "MKNOD" | "NET_ADMIN" | "NET_BIND_SERVICE" | "NET_BROADCAST" | "NET_RAW" | "SETFCAP" | "SETGID" | "SETPCAP" | "SETUID" | "SYS_ADMIN" | "SYS_BOOT" | "SYS_CHROOT" | "SYS_MODULE" | "SYS_NICE" | "SYS_PACCT" | "SYS_PTRACE" | "SYS_RAWIO" | "SYS_RESOURCE" | "SYS_TIME" | "SYS_TTY_CONFIG" | "SYSLOG" | "WAKE_ALARM"</code> </p>',
            ),
          ),
        ]),
        drop: v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Linux capabilities for the container that have been removed from the default configuration provided by Docker. This parameter maps to <code>CapDrop</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--cap-drop</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <p>Valid values: <code>"ALL" | "AUDIT_CONTROL" | "AUDIT_WRITE" | "BLOCK_SUSPEND" | "CHOWN" | "DAC_OVERRIDE" | "DAC_READ_SEARCH" | "FOWNER" | "FSETID" | "IPC_LOCK" | "IPC_OWNER" | "KILL" | "LEASE" | "LINUX_IMMUTABLE" | "MAC_ADMIN" | "MAC_OVERRIDE" | "MKNOD" | "NET_ADMIN" | "NET_BIND_SERVICE" | "NET_BROADCAST" | "NET_RAW" | "SETFCAP" | "SETGID" | "SETPCAP" | "SETUID" | "SYS_ADMIN" | "SYS_BOOT" | "SYS_CHROOT" | "SYS_MODULE" | "SYS_NICE" | "SYS_PACCT" | "SYS_PTRACE" | "SYS_RAWIO" | "SYS_RESOURCE" | "SYS_TIME" | "SYS_TTY_CONFIG" | "SYSLOG" | "WAKE_ALARM"</code> </p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The Linux capabilities for the container that are added to or dropped from the default configuration provided by Docker. For more information about the default capabilities and the non-default available capabilities, see <a href="https://docs.docker.com/engine/reference/run/#runtime-privilege-and-linux-capabilities">Runtime privilege and Linux capabilities</a> in the <i>Docker run reference</i>. For more detailed information about these Linux capabilities, see the <a href="http://man7.org/linux/man-pages/man7/capabilities.7.html">capabilities(7)</a> Linux manual page.',
    ),
  ),
  v.metadata({ ref: 'KernelCapabilities' }),
)

export type KernelCapabilities = v.InferOutput<typeof KernelCapabilitiesSchema>

export const DeviceCgroupPermissionSchema = v.pipe(
  v.picklist(['read', 'write', 'mknod']),
  v.metadata({ ref: 'DeviceCgroupPermission' }),
)

export type DeviceCgroupPermission = v.InferOutput<typeof DeviceCgroupPermissionSchema>

export const DeviceCgroupPermissionsSchema = v.pipe(
  v.array(DeviceCgroupPermissionSchema),
  v.metadata({ ref: 'DeviceCgroupPermissions' }),
)

export type DeviceCgroupPermissions = v.InferOutput<typeof DeviceCgroupPermissionsSchema>

export const DeviceSchema = v.pipe(
  v.pipe(
    v.object({
      hostPath: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The path for the device on the host container instance.')),
      ]),
      containerPath: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The path inside the container at which to expose the host device.'),
          ),
        ]),
      ),
      permissions: v.optional(
        v.intersect([
          DeviceCgroupPermissionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The explicit permissions to provide to the container for the device. By default, the container has permissions for <code>read</code>, <code>write</code>, and <code>mknod</code> for the device.',
            ),
          ),
        ]),
      ),
    }),
    v.description('An object representing a container instance host device.'),
  ),
  v.metadata({ ref: 'Device' }),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const DevicesListSchema = v.pipe(v.array(DeviceSchema), v.metadata({ ref: 'DevicesList' }))

export type DevicesList = v.InferOutput<typeof DevicesListSchema>

export const TmpfsSchema = v.pipe(
  v.pipe(
    v.object({
      containerPath: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The absolute file path where the tmpfs volume is to be mounted.'),
        ),
      ]),
      size: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The maximum size (in MiB) of the tmpfs volume.')),
      ]),
      mountOptions: v.optional(
        v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The list of tmpfs volume mount options.</p> <p>Valid values: <code>"defaults" | "ro" | "rw" | "suid" | "nosuid" | "dev" | "nodev" | "exec" | "noexec" | "sync" | "async" | "dirsync" | "remount" | "mand" | "nomand" | "atime" | "noatime" | "diratime" | "nodiratime" | "bind" | "rbind" | "unbindable" | "runbindable" | "private" | "rprivate" | "shared" | "rshared" | "slave" | "rslave" | "relatime" | "norelatime" | "strictatime" | "nostrictatime" | "mode" | "uid" | "gid" | "nr_inodes" | "nr_blocks" | "mpol"</code> </p>',
            ),
          ),
        ]),
      ),
    }),
    v.description('The container path, mount options, and size of the tmpfs mount.'),
  ),
  v.metadata({ ref: 'Tmpfs' }),
)

export type Tmpfs = v.InferOutput<typeof TmpfsSchema>

export const TmpfsListSchema = v.pipe(v.array(TmpfsSchema), v.metadata({ ref: 'TmpfsList' }))

export type TmpfsList = v.InferOutput<typeof TmpfsListSchema>

export const LinuxParametersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        capabilities: v.intersect([
          KernelCapabilitiesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Linux capabilities for the container that are added to or dropped from the default configuration provided by Docker.</p> <note> <p>For tasks that use the Fargate launch type, <code>capabilities</code> is supported for all platform versions but the <code>add</code> parameter is only supported if using platform version 1.4.0 or later.</p> </note>',
            ),
          ),
        ]),
        devices: v.intersect([
          DevicesListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Any host devices to expose to the container. This parameter maps to <code>Devices</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--device</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>If you\'re using tasks that use the Fargate launch type, the <code>devices</code> parameter isn\'t supported.</p> </note>',
            ),
          ),
        ]),
        initProcessEnabled: v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Run an <code>init</code> process inside the container that forwards signals and reaps processes. This parameter maps to the <code>--init</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>. This parameter requires version 1.25 of the Docker Remote API or greater on your container instance. To check the Docker Remote API version on your container instance, log in to your container instance and run the following command: <code>sudo docker version --format \'{{.Server.APIVersion}}\'</code> ',
            ),
          ),
        ]),
        sharedMemorySize: v.intersect([
          BoxedIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The value for the size (in MiB) of the <code>/dev/shm</code> volume. This parameter maps to the <code>--shm-size</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>If you are using tasks that use the Fargate launch type, the <code>sharedMemorySize</code> parameter is not supported.</p> </note>',
            ),
          ),
        ]),
        tmpfs: v.intersect([
          TmpfsListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The container path, mount options, and size (in MiB) of the tmpfs mount. This parameter maps to the <code>--tmpfs</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>If you\'re using tasks that use the Fargate launch type, the <code>tmpfs</code> parameter isn\'t supported.</p> </note>',
            ),
          ),
        ]),
        maxSwap: v.intersect([
          BoxedIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The total amount of swap memory (in MiB) a container can use. This parameter will be translated to the <code>--memory-swap</code> option to <a href=\"https://docs.docker.com/engine/reference/run/#security-configuration\">docker run</a> where the value would be the sum of the container memory plus the <code>maxSwap</code> value.</p> <p>If a <code>maxSwap</code> value of <code>0</code> is specified, the container will not use swap. Accepted values are <code>0</code> or any positive integer. If the <code>maxSwap</code> parameter is omitted, the container will use the swap configuration for the container instance it is running on. A <code>maxSwap</code> value must be set for the <code>swappiness</code> parameter to be used.</p> <note> <p>If you're using tasks that use the Fargate launch type, the <code>maxSwap</code> parameter isn't supported.</p> <p>If you're using tasks on Amazon Linux 2023 the <code>swappiness</code> parameter isn't supported.</p> </note>",
            ),
          ),
        ]),
        swappiness: v.intersect([
          BoxedIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>This allows you to tune a container's memory swappiness behavior. A <code>swappiness</code> value of <code>0</code> will cause swapping to not happen unless absolutely necessary. A <code>swappiness</code> value of <code>100</code> will cause pages to be swapped very aggressively. Accepted values are whole numbers between <code>0</code> and <code>100</code>. If the <code>swappiness</code> parameter is not specified, a default value of <code>60</code> is used. If a value is not specified for <code>maxSwap</code> then this parameter is ignored. This parameter maps to the <code>--memory-swappiness</code> option to <a href=\"https://docs.docker.com/engine/reference/run/#security-configuration\">docker run</a>.</p> <note> <p>If you're using tasks that use the Fargate launch type, the <code>swappiness</code> parameter isn't supported.</p> <p>If you're using tasks on Amazon Linux 2023 the <code>swappiness</code> parameter isn't supported.</p> </note>",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The Linux-specific options that are applied to the container, such as Linux <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_KernelCapabilities.html">KernelCapabilities</a>.',
    ),
  ),
  v.metadata({ ref: 'LinuxParameters' }),
)

export type LinuxParameters = v.InferOutput<typeof LinuxParametersSchema>

export const ContainerConditionSchema = v.pipe(
  v.picklist(['START', 'COMPLETE', 'SUCCESS', 'HEALTHY']),
  v.metadata({ ref: 'ContainerCondition' }),
)

export type ContainerCondition = v.InferOutput<typeof ContainerConditionSchema>

export const ContainerDependencySchema = v.pipe(
  v.pipe(
    v.object({
      containerName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of a container.')),
      ]),
      condition: v.intersect([
        ContainerConditionSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The dependency condition of the container. The following are the available conditions and their behavior:</p> <ul> <li> <p> <code>START</code> - This condition emulates the behavior of links and volumes today. It validates that a dependent container is started before permitting other containers to start.</p> </li> <li> <p> <code>COMPLETE</code> - This condition validates that a dependent container runs to completion (exits) before permitting other containers to start. This can be useful for nonessential containers that run a script and then exit. This condition can't be set on an essential container.</p> </li> <li> <p> <code>SUCCESS</code> - This condition is the same as <code>COMPLETE</code>, but it also requires that the container exits with a <code>zero</code> status. This condition can't be set on an essential container.</p> </li> <li> <p> <code>HEALTHY</code> - This condition validates that the dependent container passes its Docker health check before permitting other containers to start. This requires that the dependent container has health checks configured. This condition is confirmed only at task startup.</p> </li> </ul>",
          ),
        ),
      ]),
    }),
    v.description(
      '<p>The dependencies defined for container startup and shutdown. A container can contain multiple dependencies. When a dependency is defined for container startup, for container shutdown it is reversed.</p> <p>Your Amazon ECS container instances require at least version 1.26.0 of the container agent to use container dependencies. However, we recommend using the latest container agent version. For information about checking your agent version and updating to the latest version, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-update.html">Updating the Amazon ECS Container Agent</a> in the <i>Amazon Elastic Container Service Developer Guide</i>. If you\'re using an Amazon ECS-optimized Linux AMI, your instance needs at least version 1.26.0-1 of the <code>ecs-init</code> package. If your container instances are launched from version <code>20190301</code> or later, then they contain the required versions of the container agent and <code>ecs-init</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html">Amazon ECS-optimized Linux AMI</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <note> <p>For tasks that use the Fargate launch type, the task or service requires the following platforms:</p> <ul> <li> <p>Linux platform version <code>1.3.0</code> or later.</p> </li> <li> <p>Windows platform version <code>1.0.0</code> or later.</p> </li> </ul> </note>',
    ),
  ),
  v.metadata({ ref: 'ContainerDependency' }),
)

export type ContainerDependency = v.InferOutput<typeof ContainerDependencySchema>

export const ContainerDependenciesSchema = v.pipe(
  v.array(ContainerDependencySchema),
  v.metadata({ ref: 'ContainerDependencies' }),
)

export type ContainerDependencies = v.InferOutput<typeof ContainerDependenciesSchema>

export const HostEntrySchema = v.pipe(
  v.pipe(
    v.object({
      hostname: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The hostname to use in the <code>/etc/hosts</code> entry.')),
      ]),
      ipAddress: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The IP address to use in the <code>/etc/hosts</code> entry.'),
        ),
      ]),
    }),
    v.description(
      'Hostnames and IP address entries that are added to the <code>/etc/hosts</code> file of a container via the <code>extraHosts</code> parameter of its <a>ContainerDefinition</a>. ',
    ),
  ),
  v.metadata({ ref: 'HostEntry' }),
)

export type HostEntry = v.InferOutput<typeof HostEntrySchema>

export const HostEntryListSchema = v.pipe(
  v.array(HostEntrySchema),
  v.metadata({ ref: 'HostEntryList' }),
)

export type HostEntryList = v.InferOutput<typeof HostEntryListSchema>

export const DockerLabelsMapSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.metadata({ ref: 'DockerLabelsMap' }),
)

export type DockerLabelsMap = v.InferOutput<typeof DockerLabelsMapSchema>

export const UlimitNameSchema = v.pipe(
  v.picklist([
    'core',
    'cpu',
    'data',
    'fsize',
    'locks',
    'memlock',
    'msgqueue',
    'nice',
    'nofile',
    'nproc',
    'rss',
    'rtprio',
    'rttime',
    'sigpending',
    'stack',
  ]),
  v.metadata({ ref: 'UlimitName' }),
)

export type UlimitName = v.InferOutput<typeof UlimitNameSchema>

export const UlimitSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        UlimitNameSchema,
        v.pipe(v.any(), v.description('The <code>type</code> of the <code>ulimit</code>.')),
      ]),
      softLimit: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The soft limit for the <code>ulimit</code> type.')),
      ]),
      hardLimit: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The hard limit for the <code>ulimit</code> type.')),
      ]),
    }),
    v.description(
      '<p>The <code>ulimit</code> settings to pass to the container.</p> <p>Amazon ECS tasks hosted on Fargate use the default resource limit values set by the operating system with the exception of the <code>nofile</code> resource limit parameter which Fargate overrides. The <code>nofile</code> resource limit sets a restriction on the number of open files that a container can use. The default <code>nofile</code> soft limit is <code>1024</code> and the default hard limit is <code>4096</code>.</p> <p>You can specify the <code>ulimit</code> settings for a container in a task definition.</p>',
    ),
  ),
  v.metadata({ ref: 'Ulimit' }),
)

export type Ulimit = v.InferOutput<typeof UlimitSchema>

export const UlimitListSchema = v.pipe(v.array(UlimitSchema), v.metadata({ ref: 'UlimitList' }))

export type UlimitList = v.InferOutput<typeof UlimitListSchema>

export const HealthCheckSchema = v.pipe(
  v.pipe(
    v.object({
      command: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A string array representing the command that the container runs to determine if it is healthy. The string array must start with <code>CMD</code> to run the command arguments directly, or <code>CMD-SHELL</code> to run the command with the container\'s default shell. </p> <p> When you use the Amazon Web Services Management Console JSON panel, the Command Line Interface, or the APIs, enclose the list of commands in double quotes and brackets.</p> <p> <code>[ "CMD-SHELL", "curl -f http://localhost/ || exit 1" ]</code> </p> <p>You don\'t include the double quotes and brackets when you use the Amazon Web Services Management Console.</p> <p> <code> CMD-SHELL, curl -f http://localhost/ || exit 1</code> </p> <p>An exit code of 0 indicates success, and non-zero exit code indicates failure. For more information, see <code>HealthCheck</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a>.</p>',
          ),
        ),
      ]),
      interval: v.optional(
        v.intersect([
          BoxedIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time period in seconds between each health check execution. You may specify between 5 and 300 seconds. The default value is 30 seconds.',
            ),
          ),
        ]),
      ),
      timeout: v.optional(
        v.intersect([
          BoxedIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time period in seconds to wait for a health check to succeed before it is considered a failure. You may specify between 2 and 60 seconds. The default value is 5.',
            ),
          ),
        ]),
      ),
      retries: v.optional(
        v.intersect([
          BoxedIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of times to retry a failed health check before the container is considered unhealthy. You may specify between 1 and 10 retries. The default value is 3.',
            ),
          ),
        ]),
      ),
      startPeriod: v.optional(
        v.intersect([
          BoxedIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The optional grace period to provide containers time to bootstrap before failed health checks count towards the maximum number of retries. You can specify between 0 and 300 seconds. By default, the <code>startPeriod</code> is off.</p> <note> <p>If a health check succeeds within the <code>startPeriod</code>, then the container is considered healthy and any subsequent failures count toward the maximum number of retries.</p> </note>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>An object representing a container health check. Health check parameters that are specified in a container definition override any Docker health checks that exist in the container image (such as those specified in a parent image or from the image\'s Dockerfile). This configuration maps to the <code>HEALTHCHECK</code> parameter of <a href="https://docs.docker.com/engine/reference/run/">docker run</a>.</p> <note> <p>The Amazon ECS container agent only monitors and reports on the health checks specified in the task definition. Amazon ECS does not monitor Docker health checks that are embedded in a container image and not specified in the container definition. Health check parameters that are specified in a container definition override any Docker health checks that exist in the container image.</p> </note> <p>You can view the health status of both individual containers and a task with the DescribeTasks API operation or when viewing the task details in the console.</p> <p>The health check is designed to make sure that your containers survive agent restarts, upgrades, or temporary unavailability.</p> <p>The following describes the possible <code>healthStatus</code> values for a container:</p> <ul> <li> <p> <code>HEALTHY</code>-The container health check has passed successfully.</p> </li> <li> <p> <code>UNHEALTHY</code>-The container health check has failed.</p> </li> <li> <p> <code>UNKNOWN</code>-The container health check is being evaluated or there\'s no container health check defined.</p> </li> </ul> <p>The following describes the possible <code>healthStatus</code> values for a task. The container health check status of non-essential containers don\'t have an effect on the health status of a task.</p> <ul> <li> <p> <code>HEALTHY</code>-All essential containers within the task have passed their health checks.</p> </li> <li> <p> <code>UNHEALTHY</code>-One or more essential containers have failed their health check.</p> </li> <li> <p> <code>UNKNOWN</code>-The essential containers within the task are still having their health checks evaluated, there are only nonessential containers with health checks defined, or there are no container health checks defined.</p> </li> </ul> <p>If a task is run manually, and not as part of a service, the task will continue its lifecycle regardless of its health status. For tasks that are part of a service, if the task reports as unhealthy then the task will be stopped and the service scheduler will replace it.</p> <p>The following are notes about container health check support:</p> <ul> <li> <p>When the Amazon ECS agent cannot connect to the Amazon ECS service, the service reports the container as <code>UNHEALTHY</code>. </p> </li> <li> <p>The health check statuses are the "last heard from" response from the Amazon ECS agent. There are no assumptions made about the status of the container health checks.</p> </li> <li> <p>Container health checks require version 1.17.0 or greater of the Amazon ECS container agent. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-update.html">Updating the Amazon ECS container agent</a>.</p> </li> <li> <p>Container health checks are supported for Fargate tasks if you\'re using platform version <code>1.1.0</code> or greater. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate platform versions</a>.</p> </li> <li> <p>Container health checks aren\'t supported for tasks that are part of a service that\'s configured to use a Classic Load Balancer.</p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'HealthCheck' }),
)

export type HealthCheck = v.InferOutput<typeof HealthCheckSchema>

export const SystemControlSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        namespace: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The namespaced kernel parameter to set a <code>value</code> for.'),
          ),
        ]),
        value: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The value for the namespaced kernel parameter that's specified in <code>namespace</code>.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>A list of namespaced kernel parameters to set in the container. This parameter maps to <code>Sysctls</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--sysctl</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <p>We don\'t recommend that you specify network-related <code>systemControls</code> parameters for multiple containers in a single task. This task also uses either the <code>awsvpc</code> or <code>host</code> network mode. It does it for the following reasons.</p> <ul> <li> <p>For tasks that use the <code>awsvpc</code> network mode, if you set <code>systemControls</code> for any container, it applies to all containers in the task. If you set different <code>systemControls</code> for multiple containers in a single task, the container that\'s started last determines which <code>systemControls</code> take effect.</p> </li> <li> <p>For tasks that use the <code>host</code> network mode, the <code>systemControls</code> parameter applies to the container instance\'s kernel parameter and that of all containers of any tasks running on that container instance.</p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'SystemControl' }),
)

export type SystemControl = v.InferOutput<typeof SystemControlSchema>

export const SystemControlsSchema = v.pipe(
  v.array(SystemControlSchema),
  v.metadata({ ref: 'SystemControls' }),
)

export type SystemControls = v.InferOutput<typeof SystemControlsSchema>

export const ResourceTypeSchema = v.pipe(
  v.picklist(['GPU', 'InferenceAccelerator']),
  v.metadata({ ref: 'ResourceType' }),
)

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const ResourceRequirementSchema = v.pipe(
  v.pipe(
    v.object({
      value: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The value for the specified resource type.</p> <p>If the <code>GPU</code> type is used, the value is the number of physical <code>GPUs</code> the Amazon ECS container agent reserves for the container. The number of GPUs that\'s reserved for all containers in a task can\'t exceed the number of available GPUs on the container instance that the task is launched on.</p> <p>If the <code>InferenceAccelerator</code> type is used, the <code>value</code> matches the <code>deviceName</code> for an <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_InferenceAccelerator.html">InferenceAccelerator</a> specified in a task definition.</p>',
          ),
        ),
      ]),
      type: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of resource to assign to a container. The supported values are <code>GPU</code> or <code>InferenceAccelerator</code>.',
          ),
        ),
      ]),
    }),
    v.description(
      'The type and amount of a resource to assign to a container. The supported resource types are GPUs and Elastic Inference accelerators. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-gpu.html">Working with GPUs on Amazon ECS</a> or <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-inference.html">Working with Amazon Elastic Inference on Amazon ECS</a> in the <i>Amazon Elastic Container Service Developer Guide</i> ',
    ),
  ),
  v.metadata({ ref: 'ResourceRequirement' }),
)

export type ResourceRequirement = v.InferOutput<typeof ResourceRequirementSchema>

export const ResourceRequirementsSchema = v.pipe(
  v.array(ResourceRequirementSchema),
  v.metadata({ ref: 'ResourceRequirements' }),
)

export type ResourceRequirements = v.InferOutput<typeof ResourceRequirementsSchema>

export const FirelensConfigurationTypeSchema = v.pipe(
  v.picklist(['fluentd', 'fluentbit']),
  v.metadata({ ref: 'FirelensConfigurationType' }),
)

export type FirelensConfigurationType = v.InferOutput<typeof FirelensConfigurationTypeSchema>

export const FirelensConfigurationOptionsMapSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.metadata({ ref: 'FirelensConfigurationOptionsMap' }),
)

export type FirelensConfigurationOptionsMap = v.InferOutput<
  typeof FirelensConfigurationOptionsMapSchema
>

export const FirelensConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.intersect([
        FirelensConfigurationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The log router to use. The valid values are <code>fluentd</code> or <code>fluentbit</code>.',
          ),
        ),
      ]),
      options: v.optional(
        v.intersect([
          FirelensConfigurationOptionsMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The options to use when configuring the log router. This field is optional and can be used to specify a custom configuration file or to add additional metadata, such as the task, task definition, cluster, and container instance details to the log event. If specified, the syntax to use is <code>"options":{"enable-ecs-log-metadata":"true|false","config-file-type:"s3|file","config-file-value":"arn:aws:s3:::mybucket/fluent.conf|filepath"}</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_firelens.html#firelens-taskdef">Creating a task definition that uses a FireLens configuration</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <note> <p>Tasks hosted on Fargate only support the <code>file</code> configuration file type.</p> </note>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'The FireLens configuration for the container. This is used to specify and configure a log router for container logs. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_firelens.html">Custom log routing</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  v.metadata({ ref: 'FirelensConfiguration' }),
)

export type FirelensConfiguration = v.InferOutput<typeof FirelensConfigurationSchema>

export const ContainerDefinitionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of a container. If you\'re linking multiple containers together in a task definition, the <code>name</code> of one container can be entered in the <code>links</code> of another container to connect the containers. Up to 255 letters (uppercase and lowercase), numbers, underscores, and hyphens are allowed. This parameter maps to <code>name</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--name</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>. ',
            ),
          ),
        ]),
        image: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The image used to start a container. This string is passed directly to the Docker daemon. By default, images in the Docker Hub registry are available. Other repositories are specified with either <code> <i>repository-url</i>/<i>image</i>:<i>tag</i> </code> or <code> <i>repository-url</i>/<i>image</i>@<i>digest</i> </code>. Up to 255 letters (uppercase and lowercase), numbers, hyphens, underscores, colons, periods, forward slashes, and number signs are allowed. This parameter maps to <code>Image</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>IMAGE</code> parameter of <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <ul> <li> <p>When a new task starts, the Amazon ECS container agent pulls the latest version of the specified image and tag for the container to use. However, subsequent updates to a repository image aren\'t propagated to already running tasks.</p> </li> <li> <p>Images in Amazon ECR repositories can be specified by either using the full <code>registry/repository:tag</code> or <code>registry/repository@digest</code>. For example, <code>012345678910.dkr.ecr.&lt;region-name&gt;.amazonaws.com/&lt;repository-name&gt;:latest</code> or <code>012345678910.dkr.ecr.&lt;region-name&gt;.amazonaws.com/&lt;repository-name&gt;@sha256:94afd1f2e64d908bc90dbca0035a5b567EXAMPLE</code>. </p> </li> <li> <p>Images in official repositories on Docker Hub use a single name (for example, <code>ubuntu</code> or <code>mongo</code>).</p> </li> <li> <p>Images in other repositories on Docker Hub are qualified with an organization name (for example, <code>amazon/amazon-ecs-agent</code>).</p> </li> <li> <p>Images in other online repositories are qualified further by a domain name (for example, <code>quay.io/assemblyline/ubuntu</code>).</p> </li> </ul>',
            ),
          ),
        ]),
        repositoryCredentials: v.intersect([
          RepositoryCredentialsSchema,
          v.pipe(
            v.any(),
            v.description('The private repository authentication credentials to use.'),
          ),
        ]),
        cpu: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The number of <code>cpu</code> units reserved for the container. This parameter maps to <code>CpuShares</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--cpu-shares</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <p>This field is optional for tasks using the Fargate launch type, and the only requirement is that the total amount of CPU reserved for all containers within a task be lower than the task-level <code>cpu</code> value.</p> <note> <p>You can determine the number of CPU units that are available per EC2 instance type by multiplying the vCPUs listed for that instance type on the <a href="http://aws.amazon.com/ec2/instance-types/">Amazon EC2 Instances</a> detail page by 1,024.</p> </note> <p>Linux containers share unallocated CPU units with other containers on the container instance with the same ratio as their allocated amount. For example, if you run a single-container task on a single-core instance type with 512 CPU units specified for that container, and that\'s the only task running on the container instance, that container could use the full 1,024 CPU unit share at any given time. However, if you launched another copy of the same task on that container instance, each task is guaranteed a minimum of 512 CPU units when needed. Moreover, each container could float to higher CPU usage if the other container was not using it. If both tasks were 100% active all of the time, they would be limited to 512 CPU units.</p> <p>On Linux container instances, the Docker daemon on the container instance uses the CPU value to calculate the relative CPU share ratios for running containers. For more information, see <a href="https://docs.docker.com/engine/reference/run/#cpu-share-constraint">CPU share constraint</a> in the Docker documentation. The minimum valid CPU share value that the Linux kernel allows is 2. However, the CPU parameter isn\'t required, and you can use CPU values below 2 in your container definitions. For CPU values below 2 (including null), the behavior varies based on your Amazon ECS container agent version:</p> <ul> <li> <p> <b>Agent versions less than or equal to 1.1.0:</b> Null and zero CPU values are passed to Docker as 0, which Docker then converts to 1,024 CPU shares. CPU values of 1 are passed to Docker as 1, which the Linux kernel converts to two CPU shares.</p> </li> <li> <p> <b>Agent versions greater than or equal to 1.2.0:</b> Null, zero, and CPU values of 1 are passed to Docker as 2.</p> </li> </ul> <p>On Windows container instances, the CPU limit is enforced as an absolute limit, or a quota. Windows containers only have access to the specified amount of CPU that\'s described in the task definition. A null or zero CPU value is passed to Docker as <code>0</code>, which Windows interprets as 1% of one CPU.</p>',
            ),
          ),
        ]),
        memory: v.intersect([
          BoxedIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The amount (in MiB) of memory to present to the container. If your container attempts to exceed the memory specified here, the container is killed. The total amount of memory reserved for all containers within a task must be lower than the task <code>memory</code> value, if one is specified. This parameter maps to <code>Memory</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--memory</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <p>If using the Fargate launch type, this parameter is optional.</p> <p>If using the EC2 launch type, you must specify either a task-level memory value or a container-level memory value. If you specify both a container-level <code>memory</code> and <code>memoryReservation</code> value, <code>memory</code> must be greater than <code>memoryReservation</code>. If you specify <code>memoryReservation</code>, then that value is subtracted from the available memory resources for the container instance where the container is placed. Otherwise, the value of <code>memory</code> is used.</p> <p>The Docker 20.10.0 or later daemon reserves a minimum of 6 MiB of memory for a container. So, don\'t specify less than 6 MiB of memory for your containers. </p> <p>The Docker 19.03.13-ce or earlier daemon reserves a minimum of 4 MiB of memory for a container. So, don\'t specify less than 4 MiB of memory for your containers.</p>',
            ),
          ),
        ]),
        memoryReservation: v.intersect([
          BoxedIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The soft limit (in MiB) of memory to reserve for the container. When system memory is under heavy contention, Docker attempts to keep the container memory to this soft limit. However, your container can consume more memory when it needs to, up to either the hard limit specified with the <code>memory</code> parameter (if applicable), or all of the available memory on the container instance, whichever comes first. This parameter maps to <code>MemoryReservation</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--memory-reservation</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <p>If a task-level memory value is not specified, you must specify a non-zero integer for one or both of <code>memory</code> or <code>memoryReservation</code> in a container definition. If you specify both, <code>memory</code> must be greater than <code>memoryReservation</code>. If you specify <code>memoryReservation</code>, then that value is subtracted from the available memory resources for the container instance where the container is placed. Otherwise, the value of <code>memory</code> is used.</p> <p>For example, if your container normally uses 128 MiB of memory, but occasionally bursts to 256 MiB of memory for short periods of time, you can set a <code>memoryReservation</code> of 128 MiB, and a <code>memory</code> hard limit of 300 MiB. This configuration would allow the container to only reserve 128 MiB of memory from the remaining resources on the container instance, but also allow the container to consume more memory resources when needed.</p> <p>The Docker 20.10.0 or later daemon reserves a minimum of 6 MiB of memory for a container. So, don\'t specify less than 6 MiB of memory for your containers. </p> <p>The Docker 19.03.13-ce or earlier daemon reserves a minimum of 4 MiB of memory for a container. So, don\'t specify less than 4 MiB of memory for your containers.</p>',
            ),
          ),
        ]),
        links: v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The <code>links</code> parameter allows containers to communicate with each other without the need for port mappings. This parameter is only supported if the network mode of a task definition is <code>bridge</code>. The <code>name:internalName</code> construct is analogous to <code>name:alias</code> in Docker links. Up to 255 letters (uppercase and lowercase), numbers, underscores, and hyphens are allowed. For more information about linking Docker containers, go to <a href="https://docs.docker.com/network/links/">Legacy container links</a> in the Docker documentation. This parameter maps to <code>Links</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--link</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>This parameter is not supported for Windows containers.</p> </note> <important> <p>Containers that are collocated on a single container instance may be able to communicate with each other without requiring links or host port mappings. Network isolation is achieved on the container instance using security groups and VPC settings.</p> </important>',
            ),
          ),
        ]),
        portMappings: v.intersect([
          PortMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The list of port mappings for the container. Port mappings allow containers to access ports on the host container instance to send or receive traffic.</p> <p>For task definitions that use the <code>awsvpc</code> network mode, only specify the <code>containerPort</code>. The <code>hostPort</code> can be left blank or it must be the same value as the <code>containerPort</code>.</p> <p>Port mappings on Windows use the <code>NetNAT</code> gateway address rather than <code>localhost</code>. There\'s no loopback for port mappings on Windows, so you can\'t access a container\'s mapped port from the host itself. </p> <p>This parameter maps to <code>PortBindings</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--publish</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>. If the network mode of a task definition is set to <code>none</code>, then you can\'t specify port mappings. If the network mode of a task definition is set to <code>host</code>, then host ports must either be undefined or they must match the container port in the port mapping.</p> <note> <p>After a task reaches the <code>RUNNING</code> status, manual and automatic host and container port assignments are visible in the <b>Network Bindings</b> section of a container description for a selected task in the Amazon ECS console. The assignments are also visible in the <code>networkBindings</code> section <a>DescribeTasks</a> responses.</p> </note>',
            ),
          ),
        ]),
        essential: v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>If the <code>essential</code> parameter of a container is marked as <code>true</code>, and that container fails or stops for any reason, all other containers that are part of the task are stopped. If the <code>essential</code> parameter of a container is marked as <code>false</code>, its failure doesn\'t affect the rest of the containers in a task. If this parameter is omitted, a container is assumed to be essential.</p> <p>All tasks must have at least one essential container. If you have an application that\'s composed of multiple containers, group containers that are used for a common purpose into components, and separate the different components into multiple task definitions. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/application_architecture.html">Application Architecture</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
            ),
          ),
        ]),
        entryPoint: v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<important> <p>Early versions of the Amazon ECS container agent don\'t properly handle <code>entryPoint</code> parameters. If you have problems using <code>entryPoint</code>, update your container agent or enter your commands and arguments as <code>command</code> array items instead.</p> </important> <p>The entry point that\'s passed to the container. This parameter maps to <code>Entrypoint</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--entrypoint</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>. For more information, see <a href="https://docs.docker.com/engine/reference/builder/#entrypoint">https://docs.docker.com/engine/reference/builder/#entrypoint</a>.</p>',
            ),
          ),
        ]),
        command: v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The command that\'s passed to the container. This parameter maps to <code>Cmd</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>COMMAND</code> parameter to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>. For more information, see <a href="https://docs.docker.com/engine/reference/builder/#cmd">https://docs.docker.com/engine/reference/builder/#cmd</a>. If there are multiple arguments, each argument is a separated string in the array.',
            ),
          ),
        ]),
        environment: v.intersect([
          EnvironmentVariablesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The environment variables to pass to a container. This parameter maps to <code>Env</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--env</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <important> <p>We don\'t recommend that you use plaintext environment variables for sensitive information, such as credential data.</p> </important>',
            ),
          ),
        ]),
        environmentFiles: v.intersect([
          EnvironmentFilesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of files containing the environment variables to pass to a container. This parameter maps to the <code>--env-file</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <p>You can specify up to ten environment files. The file must have a <code>.env</code> file extension. Each line in an environment file contains an environment variable in <code>VARIABLE=VALUE</code> format. Lines beginning with <code>#</code> are treated as comments and are ignored. For more information about the environment variable file syntax, see <a href="https://docs.docker.com/compose/env-file/">Declare default environment variables in file</a>.</p> <p>If there are environment variables specified using the <code>environment</code> parameter in a container definition, they take precedence over the variables contained within an environment file. If multiple environment files are specified that contain the same variable, they\'re processed from the top down. We recommend that you use unique variable names. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/taskdef-envfiles.html">Specifying Environment Variables</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
            ),
          ),
        ]),
        mountPoints: v.intersect([
          MountPointListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The mount points for data volumes in your container.</p> <p>This parameter maps to <code>Volumes</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--volume</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <p>Windows containers can mount whole directories on the same drive as <code>$env:ProgramData</code>. Windows containers can\'t mount directories on a different drive, and mount point can\'t be across drives.</p>',
            ),
          ),
        ]),
        volumesFrom: v.intersect([
          VolumeFromListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Data volumes to mount from another container. This parameter maps to <code>VolumesFrom</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--volumes-from</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.',
            ),
          ),
        ]),
        linuxParameters: v.intersect([
          LinuxParametersSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Linux-specific modifications that are applied to the container, such as Linux kernel capabilities. For more information see <a>KernelCapabilities</a>.</p> <note> <p>This parameter is not supported for Windows containers.</p> </note>',
            ),
          ),
        ]),
        secrets: v.intersect([
          SecretListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The secrets to pass to the container. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/specifying-sensitive-data.html">Specifying Sensitive Data</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
            ),
          ),
        ]),
        dependsOn: v.intersect([
          ContainerDependenciesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The dependencies defined for container startup and shutdown. A container can contain multiple dependencies on other containers in a task definition. When a dependency is defined for container startup, for container shutdown it is reversed.</p> <p>For tasks using the EC2 launch type, the container instances require at least version 1.26.0 of the container agent to turn on container dependencies. However, we recommend using the latest container agent version. For information about checking your agent version and updating to the latest version, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-update.html">Updating the Amazon ECS Container Agent</a> in the <i>Amazon Elastic Container Service Developer Guide</i>. If you\'re using an Amazon ECS-optimized Linux AMI, your instance needs at least version 1.26.0-1 of the <code>ecs-init</code> package. If your container instances are launched from version <code>20190301</code> or later, then they contain the required versions of the container agent and <code>ecs-init</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html">Amazon ECS-optimized Linux AMI</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>For tasks using the Fargate launch type, the task or service requires the following platforms:</p> <ul> <li> <p>Linux platform version <code>1.3.0</code> or later.</p> </li> <li> <p>Windows platform version <code>1.0.0</code> or later.</p> </li> </ul>',
            ),
          ),
        ]),
        startTimeout: v.intersect([
          BoxedIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Time duration (in seconds) to wait before giving up on resolving dependencies for a container. For example, you specify two containers in a task definition with containerA having a dependency on containerB reaching a <code>COMPLETE</code>, <code>SUCCESS</code>, or <code>HEALTHY</code> status. If a <code>startTimeout</code> value is specified for containerB and it doesn\'t reach the desired status within that time then containerA gives up and not start. This results in the task transitioning to a <code>STOPPED</code> state.</p> <note> <p>When the <code>ECS_CONTAINER_START_TIMEOUT</code> container agent configuration variable is used, it\'s enforced independently from this start timeout value.</p> </note> <p>For tasks using the Fargate launch type, the task or service requires the following platforms:</p> <ul> <li> <p>Linux platform version <code>1.3.0</code> or later.</p> </li> <li> <p>Windows platform version <code>1.0.0</code> or later.</p> </li> </ul> <p>For tasks using the EC2 launch type, your container instances require at least version <code>1.26.0</code> of the container agent to use a container start timeout value. However, we recommend using the latest container agent version. For information about checking your agent version and updating to the latest version, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-update.html">Updating the Amazon ECS Container Agent</a> in the <i>Amazon Elastic Container Service Developer Guide</i>. If you\'re using an Amazon ECS-optimized Linux AMI, your instance needs at least version <code>1.26.0-1</code> of the <code>ecs-init</code> package. If your container instances are launched from version <code>20190301</code> or later, then they contain the required versions of the container agent and <code>ecs-init</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html">Amazon ECS-optimized Linux AMI</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>The valid values are 2-120 seconds.</p>',
            ),
          ),
        ]),
        stopTimeout: v.intersect([
          BoxedIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Time duration (in seconds) to wait before the container is forcefully killed if it doesn\'t exit normally on its own.</p> <p>For tasks using the Fargate launch type, the task or service requires the following platforms:</p> <ul> <li> <p>Linux platform version <code>1.3.0</code> or later.</p> </li> <li> <p>Windows platform version <code>1.0.0</code> or later.</p> </li> </ul> <p>The max stop timeout value is 120 seconds and if the parameter is not specified, the default value of 30 seconds is used.</p> <p>For tasks that use the EC2 launch type, if the <code>stopTimeout</code> parameter isn\'t specified, the value set for the Amazon ECS container agent configuration variable <code>ECS_CONTAINER_STOP_TIMEOUT</code> is used. If neither the <code>stopTimeout</code> parameter or the <code>ECS_CONTAINER_STOP_TIMEOUT</code> agent configuration variable are set, then the default values of 30 seconds for Linux containers and 30 seconds on Windows containers are used. Your container instances require at least version 1.26.0 of the container agent to use a container stop timeout value. However, we recommend using the latest container agent version. For information about checking your agent version and updating to the latest version, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-update.html">Updating the Amazon ECS Container Agent</a> in the <i>Amazon Elastic Container Service Developer Guide</i>. If you\'re using an Amazon ECS-optimized Linux AMI, your instance needs at least version 1.26.0-1 of the <code>ecs-init</code> package. If your container instances are launched from version <code>20190301</code> or later, then they contain the required versions of the container agent and <code>ecs-init</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html">Amazon ECS-optimized Linux AMI</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>The valid values are 2-120 seconds.</p>',
            ),
          ),
        ]),
        hostname: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The hostname to use for your container. This parameter maps to <code>Hostname</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--hostname</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>The <code>hostname</code> parameter is not supported if you\'re using the <code>awsvpc</code> network mode.</p> </note>',
            ),
          ),
        ]),
        user: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The user to use inside the container. This parameter maps to <code>User</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--user</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <important> <p>When running tasks using the <code>host</code> network mode, don\'t run containers using the root user (UID 0). We recommend using a non-root user for better security.</p> </important> <p>You can specify the <code>user</code> using the following formats. If specifying a UID or GID, you must specify it as a positive integer.</p> <ul> <li> <p> <code>user</code> </p> </li> <li> <p> <code>user:group</code> </p> </li> <li> <p> <code>uid</code> </p> </li> <li> <p> <code>uid:gid</code> </p> </li> <li> <p> <code>user:gid</code> </p> </li> <li> <p> <code>uid:group</code> </p> </li> </ul> <note> <p>This parameter is not supported for Windows containers.</p> </note>',
            ),
          ),
        ]),
        workingDirectory: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The working directory to run commands inside the container in. This parameter maps to <code>WorkingDir</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--workdir</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.',
            ),
          ),
        ]),
        disableNetworking: v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>When this parameter is true, networking is off within the container. This parameter maps to <code>NetworkDisabled</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a>.</p> <note> <p>This parameter is not supported for Windows containers.</p> </note>',
            ),
          ),
        ]),
        privileged: v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>When this parameter is true, the container is given elevated privileges on the host container instance (similar to the <code>root</code> user). This parameter maps to <code>Privileged</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--privileged</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>This parameter is not supported for Windows containers or tasks run on Fargate.</p> </note>',
            ),
          ),
        ]),
        readonlyRootFilesystem: v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>When this parameter is true, the container is given read-only access to its root file system. This parameter maps to <code>ReadonlyRootfs</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--read-only</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>This parameter is not supported for Windows containers.</p> </note>',
            ),
          ),
        ]),
        dnsServers: v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of DNS servers that are presented to the container. This parameter maps to <code>Dns</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--dns</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>This parameter is not supported for Windows containers.</p> </note>',
            ),
          ),
        ]),
        dnsSearchDomains: v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of DNS search domains that are presented to the container. This parameter maps to <code>DnsSearch</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--dns-search</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>This parameter is not supported for Windows containers.</p> </note>',
            ),
          ),
        ]),
        extraHosts: v.intersect([
          HostEntryListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of hostnames and IP address mappings to append to the <code>/etc/hosts</code> file on the container. This parameter maps to <code>ExtraHosts</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--add-host</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>This parameter isn\'t supported for Windows containers or tasks that use the <code>awsvpc</code> network mode.</p> </note>',
            ),
          ),
        ]),
        dockerSecurityOptions: v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of strings to provide custom configuration for multiple security systems. For more information about valid values, see <a href="https://docs.docker.com/engine/reference/run/#security-configuration">Docker Run Security Configuration</a>. This field isn\'t valid for containers in tasks using the Fargate launch type.</p> <p>For Linux tasks on EC2, this parameter can be used to reference custom labels for SELinux and AppArmor multi-level security systems.</p> <p>For any tasks on EC2, this parameter can be used to reference a credential spec file that configures a container for Active Directory authentication. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/windows-gmsa.html">Using gMSAs for Windows Containers</a> and <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/linux-gmsa.html">Using gMSAs for Linux Containers</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>This parameter maps to <code>SecurityOpt</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--security-opt</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>The Amazon ECS container agent running on a container instance must register with the <code>ECS_SELINUX_CAPABLE=true</code> or <code>ECS_APPARMOR_CAPABLE=true</code> environment variables before containers placed on that instance can use these security options. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-config.html">Amazon ECS Container Agent Configuration</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> </note> <p>For more information about valid values, see <a href="https://docs.docker.com/engine/reference/run/#security-configuration">Docker Run Security Configuration</a>. </p> <p>Valid values: "no-new-privileges" | "apparmor:PROFILE" | "label:value" | "credentialspec:CredentialSpecFilePath"</p>',
            ),
          ),
        ]),
        interactive: v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'When this parameter is <code>true</code>, you can deploy containerized applications that require <code>stdin</code> or a <code>tty</code> to be allocated. This parameter maps to <code>OpenStdin</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--interactive</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.',
            ),
          ),
        ]),
        pseudoTerminal: v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'When this parameter is <code>true</code>, a TTY is allocated. This parameter maps to <code>Tty</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--tty</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.',
            ),
          ),
        ]),
        dockerLabels: v.intersect([
          DockerLabelsMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'A key/value map of labels to add to the container. This parameter maps to <code>Labels</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--label</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>. This parameter requires version 1.18 of the Docker Remote API or greater on your container instance. To check the Docker Remote API version on your container instance, log in to your container instance and run the following command: <code>sudo docker version --format \'{{.Server.APIVersion}}\'</code> ',
            ),
          ),
        ]),
        ulimits: v.intersect([
          UlimitListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of <code>ulimits</code> to set in the container. If a <code>ulimit</code> value is specified in a task definition, it overrides the default values set by Docker. This parameter maps to <code>Ulimits</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--ulimit</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>. Valid naming values are displayed in the <a>Ulimit</a> data type.</p> <p>Amazon ECS tasks hosted on Fargate use the default resource limit values set by the operating system with the exception of the <code>nofile</code> resource limit parameter which Fargate overrides. The <code>nofile</code> resource limit sets a restriction on the number of open files that a container can use. The default <code>nofile</code> soft limit is <code>1024</code> and the default hard limit is <code>4096</code>.</p> <p>This parameter requires version 1.18 of the Docker Remote API or greater on your container instance. To check the Docker Remote API version on your container instance, log in to your container instance and run the following command: <code>sudo docker version --format \'{{.Server.APIVersion}}\'</code> </p> <note> <p>This parameter is not supported for Windows containers.</p> </note>',
            ),
          ),
        ]),
        logConfiguration: v.intersect([
          LogConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The log configuration specification for the container.</p> <p>This parameter maps to <code>LogConfig</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--log-driver</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>. By default, containers use the same logging driver that the Docker daemon uses. However the container can use a different logging driver than the Docker daemon by specifying a log driver with this parameter in the container definition. To use a different logging driver for a container, the log system must be configured properly on the container instance (or on a different log server for remote logging options). For more information about the options for different supported log drivers, see <a href="https://docs.docker.com/engine/admin/logging/overview/">Configure logging drivers</a> in the Docker documentation.</p> <note> <p>Amazon ECS currently supports a subset of the logging drivers available to the Docker daemon (shown in the <a>LogConfiguration</a> data type). Additional log drivers may be available in future releases of the Amazon ECS container agent.</p> </note> <p>This parameter requires version 1.18 of the Docker Remote API or greater on your container instance. To check the Docker Remote API version on your container instance, log in to your container instance and run the following command: <code>sudo docker version --format \'{{.Server.APIVersion}}\'</code> </p> <note> <p>The Amazon ECS container agent running on a container instance must register the logging drivers available on that instance with the <code>ECS_AVAILABLE_LOGGING_DRIVERS</code> environment variable before containers placed on that instance can use these log configuration options. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-config.html">Amazon ECS Container Agent Configuration</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> </note>',
            ),
          ),
        ]),
        healthCheck: v.intersect([
          HealthCheckSchema,
          v.pipe(
            v.any(),
            v.description(
              'The container health check command and associated configuration parameters for the container. This parameter maps to <code>HealthCheck</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>HEALTHCHECK</code> parameter of <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.',
            ),
          ),
        ]),
        systemControls: v.intersect([
          SystemControlsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of namespaced kernel parameters to set in the container. This parameter maps to <code>Sysctls</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--sysctl</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>We don\'t recommended that you specify network-related <code>systemControls</code> parameters for multiple containers in a single task that also uses either the <code>awsvpc</code> or <code>host</code> network modes. For tasks that use the <code>awsvpc</code> network mode, the container that\'s started last determines which <code>systemControls</code> parameters take effect. For tasks that use the <code>host</code> network mode, it changes the container instance\'s namespaced kernel parameters as well as the containers.</p> </note>',
            ),
          ),
        ]),
        resourceRequirements: v.intersect([
          ResourceRequirementsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type and amount of a resource to assign to a container. The only supported resource is a GPU.',
            ),
          ),
        ]),
        firelensConfiguration: v.intersect([
          FirelensConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The FireLens configuration for the container. This is used to specify and configure a log router for container logs. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_firelens.html">Custom Log Routing</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
            ),
          ),
        ]),
        credentialSpecs: v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of ARNs in SSM or Amazon S3 to a credential spec (<code>CredSpec</code>) file that configures the container for Active Directory authentication. We recommend that you use this parameter instead of the <code>dockerSecurityOptions</code>. The maximum number of ARNs is 1.</p> <p>There are two formats for each ARN.</p> <dl> <dt>credentialspecdomainless:MyARN</dt> <dd> <p>You use <code>credentialspecdomainless:MyARN</code> to provide a <code>CredSpec</code> with an additional section for a secret in Secrets Manager. You provide the login credentials to the domain in the secret.</p> <p>Each task that runs on any container instance can join different domains.</p> <p>You can use this format without joining the container instance to a domain.</p> </dd> <dt>credentialspec:MyARN</dt> <dd> <p>You use <code>credentialspec:MyARN</code> to provide a <code>CredSpec</code> for a single domain.</p> <p>You must join the container instance to the domain before you start any tasks that use this task definition.</p> </dd> </dl> <p>In both formats, replace <code>MyARN</code> with the ARN in SSM or Amazon S3.</p> <p>If you provide a <code>credentialspecdomainless:MyARN</code>, the <code>credspec</code> must provide a ARN in Secrets Manager for a secret containing the username, password, and the domain to connect to. For better security, the instance isn\'t joined to the domain for domainless authentication. Other applications on the instance can\'t use the domainless credentials. You can use this parameter to run tasks on the same instance, even it the tasks need to join different domains. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/windows-gmsa.html">Using gMSAs for Windows Containers</a> and <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/linux-gmsa.html">Using gMSAs for Linux Containers</a>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Container definitions are used in task definitions to describe the different containers that are launched as part of a task.',
    ),
  ),
  v.metadata({ ref: 'ContainerDefinition' }),
)

export type ContainerDefinition = v.InferOutput<typeof ContainerDefinitionSchema>

export const ContainerDefinitionsSchema = v.pipe(
  v.array(ContainerDefinitionSchema),
  v.metadata({ ref: 'ContainerDefinitions' }),
)

export type ContainerDefinitions = v.InferOutput<typeof ContainerDefinitionsSchema>

export const NetworkModeSchema = v.pipe(
  v.picklist(['bridge', 'host', 'awsvpc', 'none']),
  v.metadata({ ref: 'NetworkMode' }),
)

export type NetworkMode = v.InferOutput<typeof NetworkModeSchema>

export const HostVolumePropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sourcePath: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>When the <code>host</code> parameter is used, specify a <code>sourcePath</code> to declare the path on the host container instance that's presented to the container. If this parameter is empty, then the Docker daemon has assigned a host path for you. If the <code>host</code> parameter contains a <code>sourcePath</code> file location, then the data volume persists at the specified location on the host container instance until you delete it manually. If the <code>sourcePath</code> value doesn't exist on the host container instance, the Docker daemon creates it. If the location does exist, the contents of the source path folder are exported.</p> <p>If you're using the Fargate launch type, the <code>sourcePath</code> parameter is not supported.</p>",
            ),
          ),
        ]),
      }),
    ),
    v.description('Details on a container instance bind mount host volume.'),
  ),
  v.metadata({ ref: 'HostVolumeProperties' }),
)

export type HostVolumeProperties = v.InferOutput<typeof HostVolumePropertiesSchema>

export const ScopeSchema = v.pipe(v.picklist(['task', 'shared']), v.metadata({ ref: 'Scope' }))

export type Scope = v.InferOutput<typeof ScopeSchema>

export const StringMapSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.metadata({ ref: 'StringMap' }),
)

export type StringMap = v.InferOutput<typeof StringMapSchema>

export const DockerVolumeConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        scope: v.intersect([
          ScopeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The scope for the Docker volume that determines its lifecycle. Docker volumes that are scoped to a <code>task</code> are automatically provisioned when the task starts and destroyed when the task stops. Docker volumes that are scoped as <code>shared</code> persist after the task stops.',
            ),
          ),
        ]),
        autoprovision: v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>If this value is <code>true</code>, the Docker volume is created if it doesn't already exist.</p> <note> <p>This field is only used if the <code>scope</code> is <code>shared</code>.</p> </note>",
            ),
          ),
        ]),
        driver: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Docker volume driver to use. The driver value must match the driver name provided by Docker because it is used for task placement. If the driver was installed using the Docker plugin CLI, use <code>docker plugin ls</code> to retrieve the driver name from your container instance. If the driver was installed using another method, use Docker plugin discovery to retrieve the driver name. For more information, see <a href="https://docs.docker.com/engine/extend/plugin_api/#plugin-discovery">Docker plugin discovery</a>. This parameter maps to <code>Driver</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/VolumeCreate">Create a volume</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>xxdriver</code> option to <a href="https://docs.docker.com/engine/reference/commandline/volume_create/">docker volume create</a>.',
            ),
          ),
        ]),
        driverOpts: v.intersect([
          StringMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'A map of Docker driver-specific options passed through. This parameter maps to <code>DriverOpts</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/VolumeCreate">Create a volume</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>xxopt</code> option to <a href="https://docs.docker.com/engine/reference/commandline/volume_create/">docker volume create</a>.',
            ),
          ),
        ]),
        labels: v.intersect([
          StringMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'Custom metadata to add to your Docker volume. This parameter maps to <code>Labels</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/VolumeCreate">Create a volume</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>xxlabel</code> option to <a href="https://docs.docker.com/engine/reference/commandline/volume_create/">docker volume create</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "This parameter is specified when you're using Docker volumes. Docker volumes are only supported when you're using the EC2 launch type. Windows containers only support the use of the <code>local</code> driver. To use bind mounts, specify a <code>host</code> instead.",
    ),
  ),
  v.metadata({ ref: 'DockerVolumeConfiguration' }),
)

export type DockerVolumeConfiguration = v.InferOutput<typeof DockerVolumeConfigurationSchema>

export const EFSTransitEncryptionSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.metadata({ ref: 'EFSTransitEncryption' }),
)

export type EFSTransitEncryption = v.InferOutput<typeof EFSTransitEncryptionSchema>

export const EFSAuthorizationConfigIAMSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.metadata({ ref: 'EFSAuthorizationConfigIAM' }),
)

export type EFSAuthorizationConfigIAM = v.InferOutput<typeof EFSAuthorizationConfigIAMSchema>

export const EFSAuthorizationConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accessPointId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon EFS access point ID to use. If an access point is specified, the root directory value specified in the <code>EFSVolumeConfiguration</code> must either be omitted or set to <code>/</code> which will enforce the path set on the EFS access point. If an access point is used, transit encryption must be on in the <code>EFSVolumeConfiguration</code>. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/efs-access-points.html">Working with Amazon EFS access points</a> in the <i>Amazon Elastic File System User Guide</i>.',
            ),
          ),
        ]),
        iam: v.intersect([
          EFSAuthorizationConfigIAMSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines whether to use the Amazon ECS task role defined in a task definition when mounting the Amazon EFS file system. If it is turned on, transit encryption must be turned on in the <code>EFSVolumeConfiguration</code>. If this parameter is omitted, the default value of <code>DISABLED</code> is used. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/efs-volumes.html#efs-volume-accesspoints">Using Amazon EFS access points</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The authorization configuration details for the Amazon EFS file system.'),
  ),
  v.metadata({ ref: 'EFSAuthorizationConfig' }),
)

export type EFSAuthorizationConfig = v.InferOutput<typeof EFSAuthorizationConfigSchema>

export const EFSVolumeConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      fileSystemId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon EFS file system ID to use.')),
      ]),
      rootDirectory: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The directory within the Amazon EFS file system to mount as the root directory inside the host. If this parameter is omitted, the root of the Amazon EFS volume will be used. Specifying <code>/</code> will have the same effect as omitting this parameter.</p> <important> <p>If an EFS access point is specified in the <code>authorizationConfig</code>, the root directory parameter must either be omitted or set to <code>/</code> which will enforce the path set on the EFS access point.</p> </important>',
            ),
          ),
        ]),
      ),
      transitEncryption: v.optional(
        v.intersect([
          EFSTransitEncryptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines whether to use encryption for Amazon EFS data in transit between the Amazon ECS host and the Amazon EFS server. Transit encryption must be turned on if Amazon EFS IAM authorization is used. If this parameter is omitted, the default value of <code>DISABLED</code> is used. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/encryption-in-transit.html">Encrypting data in transit</a> in the <i>Amazon Elastic File System User Guide</i>.',
            ),
          ),
        ]),
      ),
      transitEncryptionPort: v.optional(
        v.intersect([
          BoxedIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The port to use when sending encrypted data between the Amazon ECS host and the Amazon EFS server. If you do not specify a transit encryption port, it will use the port selection strategy that the Amazon EFS mount helper uses. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/efs-mount-helper.html">EFS mount helper</a> in the <i>Amazon Elastic File System User Guide</i>.',
            ),
          ),
        ]),
      ),
      authorizationConfig: v.optional(
        v.intersect([
          EFSAuthorizationConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'The authorization configuration details for the Amazon EFS file system.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'This parameter is specified when you\'re using an Amazon Elastic File System file system for task storage. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/efs-volumes.html">Amazon EFS volumes</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  v.metadata({ ref: 'EFSVolumeConfiguration' }),
)

export type EFSVolumeConfiguration = v.InferOutput<typeof EFSVolumeConfigurationSchema>

export const FSxWindowsFileServerAuthorizationConfigSchema = v.pipe(
  v.pipe(
    v.object({
      credentialsParameter: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The authorization credential option to use. The authorization credential options can be provided using either the Amazon Resource Name (ARN) of an Secrets Manager secret or SSM Parameter Store parameter. The ARN refers to the stored credentials.',
          ),
        ),
      ]),
      domain: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A fully qualified domain name hosted by an <a href="https://docs.aws.amazon.com/directoryservice/latest/admin-guide/directory_microsoft_ad.html">Directory Service</a> Managed Microsoft AD (Active Directory) or self-hosted AD on Amazon EC2.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>The authorization configuration details for Amazon FSx for Windows File Server file system. See <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_FSxWindowsFileServerVolumeConfiguration.html">FSxWindowsFileServerVolumeConfiguration</a> in the <i>Amazon ECS API Reference</i>.</p> <p>For more information and the input format, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/wfsx-volumes.html">Amazon FSx for Windows File Server Volumes</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'FSxWindowsFileServerAuthorizationConfig' }),
)

export type FSxWindowsFileServerAuthorizationConfig = v.InferOutput<
  typeof FSxWindowsFileServerAuthorizationConfigSchema
>

export const FSxWindowsFileServerVolumeConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      fileSystemId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon FSx for Windows File Server file system ID to use.'),
        ),
      ]),
      rootDirectory: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The directory within the Amazon FSx for Windows File Server file system to mount as the root directory inside the host.',
          ),
        ),
      ]),
      authorizationConfig: v.intersect([
        FSxWindowsFileServerAuthorizationConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The authorization configuration details for the Amazon FSx for Windows File Server file system.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>This parameter is specified when you\'re using <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/what-is.html">Amazon FSx for Windows File Server</a> file system for task storage.</p> <p>For more information and the input format, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/wfsx-volumes.html">Amazon FSx for Windows File Server volumes</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'FSxWindowsFileServerVolumeConfiguration' }),
)

export type FSxWindowsFileServerVolumeConfiguration = v.InferOutput<
  typeof FSxWindowsFileServerVolumeConfigurationSchema
>

export const VolumeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the volume. Up to 255 letters (uppercase and lowercase), numbers, underscores, and hyphens are allowed. This name is referenced in the <code>sourceVolume</code> parameter of container definition <code>mountPoints</code>.</p> <p>This is required wwhen you use an Amazon EFS volume.</p>',
            ),
          ),
        ]),
        host: v.intersect([
          HostVolumePropertiesSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>This parameter is specified when you use bind mount host volumes. The contents of the <code>host</code> parameter determine whether your bind mount host volume persists on the host container instance and where it's stored. If the <code>host</code> parameter is empty, then the Docker daemon assigns a host path for your data volume. However, the data isn't guaranteed to persist after the containers that are associated with it stop running.</p> <p>Windows containers can mount whole directories on the same drive as <code>$env:ProgramData</code>. Windows containers can't mount directories on a different drive, and mount point can't be across drives. For example, you can mount <code>C:\\my\\path:C:\\my\\path</code> and <code>D:\\:D:\\</code>, but not <code>D:\\my\\path:C:\\my\\path</code> or <code>D:\\:C:\\my\\path</code>.</p>",
            ),
          ),
        ]),
        dockerVolumeConfiguration: v.intersect([
          DockerVolumeConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>This parameter is specified when you use Docker volumes.</p> <p>Windows containers only support the use of the <code>local</code> driver. To use bind mounts, specify the <code>host</code> parameter instead.</p> <note> <p>Docker volumes aren't supported by tasks run on Fargate.</p> </note>",
            ),
          ),
        ]),
        efsVolumeConfiguration: v.intersect([
          EFSVolumeConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'This parameter is specified when you use an Amazon Elastic File System file system for task storage.',
            ),
          ),
        ]),
        fsxWindowsFileServerVolumeConfiguration: v.intersect([
          FSxWindowsFileServerVolumeConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'This parameter is specified when you use Amazon FSx for Windows File Server file system for task storage.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A data volume that\'s used in a task definition. For tasks that use the Amazon Elastic File System (Amazon EFS), specify an <code>efsVolumeConfiguration</code>. For Windows tasks that use Amazon FSx for Windows File Server file system, specify a <code>fsxWindowsFileServerVolumeConfiguration</code>. For tasks that use a Docker volume, specify a <code>DockerVolumeConfiguration</code>. For tasks that use a bind mount host volume, specify a <code>host</code> and optional <code>sourcePath</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_data_volumes.html">Using Data Volumes in Tasks</a>.',
    ),
  ),
  v.metadata({ ref: 'Volume' }),
)

export type Volume = v.InferOutput<typeof VolumeSchema>

export const VolumeListSchema = v.pipe(v.array(VolumeSchema), v.metadata({ ref: 'VolumeList' }))

export type VolumeList = v.InferOutput<typeof VolumeListSchema>

export const TaskDefinitionStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'INACTIVE', 'DELETE_IN_PROGRESS']),
  v.metadata({ ref: 'TaskDefinitionStatus' }),
)

export type TaskDefinitionStatus = v.InferOutput<typeof TaskDefinitionStatusSchema>

export const RequiresAttributesSchema = v.pipe(
  v.array(AttributeSchema),
  v.metadata({ ref: 'RequiresAttributes' }),
)

export type RequiresAttributes = v.InferOutput<typeof RequiresAttributesSchema>

export const TaskDefinitionPlacementConstraintTypeSchema = v.pipe(
  v.literal('memberOf'),
  v.metadata({ ref: 'TaskDefinitionPlacementConstraintType' }),
)

export type TaskDefinitionPlacementConstraintType = v.InferOutput<
  typeof TaskDefinitionPlacementConstraintTypeSchema
>

export const TaskDefinitionPlacementConstraintSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.intersect([
          TaskDefinitionPlacementConstraintTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of constraint. The <code>MemberOf</code> constraint restricts selection to be from a group of valid candidates.',
            ),
          ),
        ]),
        expression: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A cluster query language expression to apply to the constraint. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-query-language.html">Cluster query language</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The constraint on task placement in the task definition. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html">Task placement constraints</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <note> <p>Task placement constraints aren\'t supported for tasks run on Fargate.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'TaskDefinitionPlacementConstraint' }),
)

export type TaskDefinitionPlacementConstraint = v.InferOutput<
  typeof TaskDefinitionPlacementConstraintSchema
>

export const TaskDefinitionPlacementConstraintsSchema = v.pipe(
  v.array(TaskDefinitionPlacementConstraintSchema),
  v.metadata({ ref: 'TaskDefinitionPlacementConstraints' }),
)

export type TaskDefinitionPlacementConstraints = v.InferOutput<
  typeof TaskDefinitionPlacementConstraintsSchema
>

export const CompatibilitySchema = v.pipe(
  v.picklist(['EC2', 'FARGATE', 'EXTERNAL']),
  v.metadata({ ref: 'Compatibility' }),
)

export type Compatibility = v.InferOutput<typeof CompatibilitySchema>

export const CompatibilityListSchema = v.pipe(
  v.array(CompatibilitySchema),
  v.metadata({ ref: 'CompatibilityList' }),
)

export type CompatibilityList = v.InferOutput<typeof CompatibilityListSchema>

export const CPUArchitectureSchema = v.pipe(
  v.picklist(['X86_64', 'ARM64']),
  v.metadata({ ref: 'CPUArchitecture' }),
)

export type CPUArchitecture = v.InferOutput<typeof CPUArchitectureSchema>

export const OSFamilySchema = v.pipe(
  v.picklist([
    'WINDOWS_SERVER_2019_FULL',
    'WINDOWS_SERVER_2019_CORE',
    'WINDOWS_SERVER_2016_FULL',
    'WINDOWS_SERVER_2004_CORE',
    'WINDOWS_SERVER_2022_CORE',
    'WINDOWS_SERVER_2022_FULL',
    'WINDOWS_SERVER_20H2_CORE',
    'LINUX',
  ]),
  v.metadata({ ref: 'OSFamily' }),
)

export type OSFamily = v.InferOutput<typeof OSFamilySchema>

export const RuntimePlatformSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cpuArchitecture: v.intersect([
          CPUArchitectureSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The CPU architecture.</p> <p>You can run your Linux tasks on an ARM-based platform by setting the value to <code>ARM64</code>. This option is available for tasks that run on Linux Amazon EC2 instance or Linux containers on Fargate.</p>',
            ),
          ),
        ]),
        operatingSystemFamily: v.intersect([
          OSFamilySchema,
          v.pipe(v.any(), v.description('The operating system.')),
        ]),
      }),
    ),
    v.description(
      '<p>Information about the platform for the Amazon ECS service or task.</p> <p>For more information about <code>RuntimePlatform</code>, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html#runtime-platform">RuntimePlatform</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'RuntimePlatform' }),
)

export type RuntimePlatform = v.InferOutput<typeof RuntimePlatformSchema>

export const InferenceAcceleratorSchema = v.pipe(
  v.pipe(
    v.object({
      deviceName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Elastic Inference accelerator device name. The <code>deviceName</code> must also be referenced in a container definition as a <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_ResourceRequirement.html">ResourceRequirement</a>.',
          ),
        ),
      ]),
      deviceType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Elastic Inference accelerator type to use.')),
      ]),
    }),
    v.description(
      'Details on an Elastic Inference accelerator. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-inference.html">Working with Amazon Elastic Inference on Amazon ECS</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  v.metadata({ ref: 'InferenceAccelerator' }),
)

export type InferenceAccelerator = v.InferOutput<typeof InferenceAcceleratorSchema>

export const InferenceAcceleratorsSchema = v.pipe(
  v.array(InferenceAcceleratorSchema),
  v.metadata({ ref: 'InferenceAccelerators' }),
)

export type InferenceAccelerators = v.InferOutput<typeof InferenceAcceleratorsSchema>

export const PidModeSchema = v.pipe(v.picklist(['host', 'task']), v.metadata({ ref: 'PidMode' }))

export type PidMode = v.InferOutput<typeof PidModeSchema>

export const IpcModeSchema = v.pipe(
  v.picklist(['host', 'task', 'none']),
  v.metadata({ ref: 'IpcMode' }),
)

export type IpcMode = v.InferOutput<typeof IpcModeSchema>

export const ProxyConfigurationTypeSchema = v.pipe(
  v.literal('APPMESH'),
  v.metadata({ ref: 'ProxyConfigurationType' }),
)

export type ProxyConfigurationType = v.InferOutput<typeof ProxyConfigurationTypeSchema>

export const ProxyConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.optional(
        v.intersect([
          ProxyConfigurationTypeSchema,
          v.pipe(
            v.any(),
            v.description('The proxy type. The only supported value is <code>APPMESH</code>.'),
          ),
        ]),
      ),
      containerName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the container that will serve as the App Mesh proxy.'),
        ),
      ]),
      properties: v.optional(
        v.pipe(
          v.any(),
          v.description(
            '<p>The set of network configuration parameters to provide the Container Network Interface (CNI) plugin, specified as key-value pairs.</p> <ul> <li> <p> <code>IgnoredUID</code> - (Required) The user ID (UID) of the proxy container as defined by the <code>user</code> parameter in a container definition. This is used to ensure the proxy ignores its own traffic. If <code>IgnoredGID</code> is specified, this field can be empty.</p> </li> <li> <p> <code>IgnoredGID</code> - (Required) The group ID (GID) of the proxy container as defined by the <code>user</code> parameter in a container definition. This is used to ensure the proxy ignores its own traffic. If <code>IgnoredUID</code> is specified, this field can be empty.</p> </li> <li> <p> <code>AppPorts</code> - (Required) The list of ports that the application uses. Network traffic to these ports is forwarded to the <code>ProxyIngressPort</code> and <code>ProxyEgressPort</code>.</p> </li> <li> <p> <code>ProxyIngressPort</code> - (Required) Specifies the port that incoming traffic to the <code>AppPorts</code> is directed to.</p> </li> <li> <p> <code>ProxyEgressPort</code> - (Required) Specifies the port that outgoing traffic from the <code>AppPorts</code> is directed to.</p> </li> <li> <p> <code>EgressIgnoredPorts</code> - (Required) The egress traffic going to the specified ports is ignored and not redirected to the <code>ProxyEgressPort</code>. It can be an empty list.</p> </li> <li> <p> <code>EgressIgnoredIPs</code> - (Required) The egress traffic going to the specified IP addresses is ignored and not redirected to the <code>ProxyEgressPort</code>. It can be an empty list.</p> </li> </ul>',
          ),
        ),
      ),
    }),
    v.description(
      '<p>The configuration details for the App Mesh proxy.</p> <p>For tasks that use the EC2 launch type, the container instances require at least version 1.26.0 of the container agent and at least version 1.26.0-1 of the <code>ecs-init</code> package to use a proxy configuration. If your container instances are launched from the Amazon ECS optimized AMI version <code>20190301</code> or later, then they contain the required versions of the container agent and <code>ecs-init</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html">Amazon ECS-optimized Linux AMI</a> </p>',
    ),
  ),
  v.metadata({ ref: 'ProxyConfiguration' }),
)

export type ProxyConfiguration = v.InferOutput<typeof ProxyConfigurationSchema>

export const EphemeralStorageSchema = v.pipe(
  v.pipe(
    v.object({
      sizeInGiB: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total amount, in GiB, of ephemeral storage to set for the task. The minimum supported value is <code>21</code> GiB and the maximum supported value is <code>200</code> GiB.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>The amount of ephemeral storage to allocate for the task. This parameter is used to expand the total amount of ephemeral storage available, beyond the default amount, for tasks hosted on Fargate. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/userguide/using_data_volumes.html">Fargate task storage</a> in the <i>Amazon ECS User Guide for Fargate</i>.</p> <note> <p>For tasks using the Fargate launch type, the task requires the following platforms:</p> <ul> <li> <p>Linux platform version <code>1.4.0</code> or later.</p> </li> <li> <p>Windows platform version <code>1.0.0</code> or later.</p> </li> </ul> </note>',
    ),
  ),
  v.metadata({ ref: 'EphemeralStorage' }),
)

export type EphemeralStorage = v.InferOutput<typeof EphemeralStorageSchema>

export const TaskDefinitionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        taskDefinitionArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The full Amazon Resource Name (ARN) of the task definition.'),
          ),
        ]),
        containerDefinitions: v.intersect([
          ContainerDefinitionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of container definitions in JSON format that describe the different containers that make up your task. For more information about container definition parameters and defaults, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_defintions.html">Amazon ECS Task Definitions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
            ),
          ),
        ]),
        family: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of a family that this task definition is registered to. Up to 255 characters are allowed. Letters (both uppercase and lowercase letters), numbers, hyphens (-), and underscores (_) are allowed.</p> <p>A family groups multiple versions of a task definition. Amazon ECS gives the first task definition that you registered to a family a revision number of 1. Amazon ECS gives sequential revision numbers to each task definition that you add.</p>',
            ),
          ),
        ]),
        taskRoleArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The short name or full Amazon Resource Name (ARN) of the Identity and Access Management role that grants containers in the task permission to call Amazon Web Services APIs on your behalf. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-iam-roles.html">Amazon ECS Task Role</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>IAM roles for tasks on Windows require that the <code>-EnableTaskIAMRole</code> option is set when you launch the Amazon ECS-optimized Windows AMI. Your containers must also run some configuration code to use the feature. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/windows_task_IAM_roles.html">Windows IAM roles for tasks</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
            ),
          ),
        ]),
        executionRoleArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the task execution role that grants the Amazon ECS container agent permission to make Amazon Web Services API calls on your behalf. The task execution IAM role is required depending on the requirements of your task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_execution_IAM_role.html">Amazon ECS task execution IAM role</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
            ),
          ),
        ]),
        networkMode: v.intersect([
          NetworkModeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Docker networking mode to use for the containers in the task. The valid values are <code>none</code>, <code>bridge</code>, <code>awsvpc</code>, and <code>host</code>. If no network mode is specified, the default is <code>bridge</code>.</p> <p>For Amazon ECS tasks on Fargate, the <code>awsvpc</code> network mode is required. For Amazon ECS tasks on Amazon EC2 Linux instances, any network mode can be used. For Amazon ECS tasks on Amazon EC2 Windows instances, <code>&lt;default&gt;</code> or <code>awsvpc</code> can be used. If the network mode is set to <code>none</code>, you cannot specify port mappings in your container definitions, and the tasks containers do not have external connectivity. The <code>host</code> and <code>awsvpc</code> network modes offer the highest networking performance for containers because they use the EC2 network stack instead of the virtualized network stack provided by the <code>bridge</code> mode.</p> <p>With the <code>host</code> and <code>awsvpc</code> network modes, exposed container ports are mapped directly to the corresponding host port (for the <code>host</code> network mode) or the attached elastic network interface port (for the <code>awsvpc</code> network mode), so you cannot take advantage of dynamic host port mappings. </p> <important> <p>When using the <code>host</code> network mode, you should not run containers using the root user (UID 0). It is considered best practice to use a non-root user.</p> </important> <p>If the network mode is <code>awsvpc</code>, the task is allocated an elastic network interface, and you must specify a <a>NetworkConfiguration</a> value when you create a service or run a task with the task definition. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-networking.html">Task Networking</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>If the network mode is <code>host</code>, you cannot run multiple instantiations of the same task on a single container instance when port mappings are used.</p> <p>For more information, see <a href="https://docs.docker.com/engine/reference/run/#network-settings">Network settings</a> in the <i>Docker run reference</i>.</p>',
            ),
          ),
        ]),
        revision: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The revision of the task in a particular family. The revision is a version number of a task definition in a family. When you register a task definition for the first time, the revision is <code>1</code>. Each time that you register a new revision of a task definition in the same family, the revision value always increases by one. This is even if you deregistered previous revisions in this family.',
            ),
          ),
        ]),
        volumes: v.intersect([
          VolumeListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The list of data volume definitions for the task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_data_volumes.html">Using data volumes in tasks</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <note> <p>The <code>host</code> and <code>sourcePath</code> parameters aren\'t supported for tasks run on Fargate. </p> </note>',
            ),
          ),
        ]),
        status: v.intersect([
          TaskDefinitionStatusSchema,
          v.pipe(v.any(), v.description('The status of the task definition.')),
        ]),
        requiresAttributes: v.intersect([
          RequiresAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The container instance attributes required by your task. When an Amazon EC2 instance is registered to your cluster, the Amazon ECS container agent assigns some standard attributes to the instance. You can apply custom attributes. These are specified as key-value pairs using the Amazon ECS console or the <a>PutAttributes</a> API. These attributes are used when determining task placement for tasks hosted on Amazon EC2 instances. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html#attributes">Attributes</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <note> <p>This parameter isn\'t supported for tasks run on Fargate.</p> </note>',
            ),
          ),
        ]),
        placementConstraints: v.intersect([
          TaskDefinitionPlacementConstraintsSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>An array of placement constraint objects to use for tasks.</p> <note> <p>This parameter isn't supported for tasks run on Fargate.</p> </note>",
            ),
          ),
        ]),
        compatibilities: v.intersect([
          CompatibilityListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The task launch types the task definition validated against during task definition registration. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html">Amazon ECS launch types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
            ),
          ),
        ]),
        runtimePlatform: v.intersect([
          RuntimePlatformSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The operating system that your task definitions are running on. A platform family is specified only for tasks using the Fargate launch type. </p> <p>When you specify a task in a service, this value must match the <code>runtimePlatform</code> value of the service.</p>',
            ),
          ),
        ]),
        requiresCompatibilities: v.intersect([
          CompatibilityListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The task launch types the task definition was validated against. The valid values are <code>EC2</code>, <code>FARGATE</code>, and <code>EXTERNAL</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html">Amazon ECS launch types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
            ),
          ),
        ]),
        cpu: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The number of <code>cpu</code> units used by the task. If you use the EC2 launch type, this field is optional. Any value can be used. If you use the Fargate launch type, this field is required. You must use one of the following values. The value that you choose determines your range of valid values for the <code>memory</code> parameter.</p> <p>The CPU units cannot be less than 1 vCPU when you use Windows containers on Fargate.</p> <ul> <li> <p>256 (.25 vCPU) - Available <code>memory</code> values: 512 (0.5 GB), 1024 (1 GB), 2048 (2 GB)</p> </li> <li> <p>512 (.5 vCPU) - Available <code>memory</code> values: 1024 (1 GB), 2048 (2 GB), 3072 (3 GB), 4096 (4 GB)</p> </li> <li> <p>1024 (1 vCPU) - Available <code>memory</code> values: 2048 (2 GB), 3072 (3 GB), 4096 (4 GB), 5120 (5 GB), 6144 (6 GB), 7168 (7 GB), 8192 (8 GB)</p> </li> <li> <p>2048 (2 vCPU) - Available <code>memory</code> values: 4096 (4 GB) and 16384 (16 GB) in increments of 1024 (1 GB)</p> </li> <li> <p>4096 (4 vCPU) - Available <code>memory</code> values: 8192 (8 GB) and 30720 (30 GB) in increments of 1024 (1 GB)</p> </li> <li> <p>8192 (8 vCPU) - Available <code>memory</code> values: 16 GB and 60 GB in 4 GB increments</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> <li> <p>16384 (16vCPU) - Available <code>memory</code> values: 32GB and 120 GB in 8 GB increments</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> </ul>',
            ),
          ),
        ]),
        memory: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The amount (in MiB) of memory used by the task.</p> <p>If your tasks runs on Amazon EC2 instances, you must specify either a task-level memory value or a container-level memory value. This field is optional and any value can be used. If a task-level memory value is specified, the container-level memory value is optional. For more information regarding container-level memory and memory reservation, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_ContainerDefinition.html">ContainerDefinition</a>.</p> <p>If your tasks runs on Fargate, this field is required. You must use one of the following values. The value you choose determines your range of valid values for the <code>cpu</code> parameter.</p> <ul> <li> <p>512 (0.5 GB), 1024 (1 GB), 2048 (2 GB) - Available <code>cpu</code> values: 256 (.25 vCPU)</p> </li> <li> <p>1024 (1 GB), 2048 (2 GB), 3072 (3 GB), 4096 (4 GB) - Available <code>cpu</code> values: 512 (.5 vCPU)</p> </li> <li> <p>2048 (2 GB), 3072 (3 GB), 4096 (4 GB), 5120 (5 GB), 6144 (6 GB), 7168 (7 GB), 8192 (8 GB) - Available <code>cpu</code> values: 1024 (1 vCPU)</p> </li> <li> <p>Between 4096 (4 GB) and 16384 (16 GB) in increments of 1024 (1 GB) - Available <code>cpu</code> values: 2048 (2 vCPU)</p> </li> <li> <p>Between 8192 (8 GB) and 30720 (30 GB) in increments of 1024 (1 GB) - Available <code>cpu</code> values: 4096 (4 vCPU)</p> </li> <li> <p>Between 16 GB and 60 GB in 4 GB increments - Available <code>cpu</code> values: 8192 (8 vCPU)</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> <li> <p>Between 32GB and 120 GB in 8 GB increments - Available <code>cpu</code> values: 16384 (16 vCPU)</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> </ul>',
            ),
          ),
        ]),
        inferenceAccelerators: v.intersect([
          InferenceAcceleratorsSchema,
          v.pipe(
            v.any(),
            v.description("The Elastic Inference accelerator that's associated with the task."),
          ),
        ]),
        pidMode: v.intersect([
          PidModeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The process namespace to use for the containers in the task. The valid values are <code>host</code> or <code>task</code>. If <code>host</code> is specified, then all containers within the tasks that specified the <code>host</code> PID mode on the same container instance share the same process namespace with the host Amazon EC2 instance. If <code>task</code> is specified, all containers within the specified task share the same process namespace. If no value is specified, the default is a private namespace. For more information, see <a href="https://docs.docker.com/engine/reference/run/#pid-settings---pid">PID settings</a> in the <i>Docker run reference</i>.</p> <p>If the <code>host</code> PID mode is used, be aware that there is a heightened risk of undesired process namespace expose. For more information, see <a href="https://docs.docker.com/engine/security/security/">Docker security</a>.</p> <note> <p>This parameter is not supported for Windows containers or tasks run on Fargate.</p> </note>',
            ),
          ),
        ]),
        ipcMode: v.intersect([
          IpcModeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The IPC resource namespace to use for the containers in the task. The valid values are <code>host</code>, <code>task</code>, or <code>none</code>. If <code>host</code> is specified, then all containers within the tasks that specified the <code>host</code> IPC mode on the same container instance share the same IPC resources with the host Amazon EC2 instance. If <code>task</code> is specified, all containers within the specified task share the same IPC resources. If <code>none</code> is specified, then IPC resources within the containers of a task are private and not shared with other containers in a task or on the container instance. If no value is specified, then the IPC resource namespace sharing depends on the Docker daemon setting on the container instance. For more information, see <a href="https://docs.docker.com/engine/reference/run/#ipc-settings---ipc">IPC settings</a> in the <i>Docker run reference</i>.</p> <p>If the <code>host</code> IPC mode is used, be aware that there is a heightened risk of undesired IPC namespace expose. For more information, see <a href="https://docs.docker.com/engine/security/security/">Docker security</a>.</p> <p>If you are setting namespaced kernel parameters using <code>systemControls</code> for the containers in the task, the following will apply to your IPC resource namespace. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html">System Controls</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <ul> <li> <p>For tasks that use the <code>host</code> IPC mode, IPC namespace related <code>systemControls</code> are not supported.</p> </li> <li> <p>For tasks that use the <code>task</code> IPC mode, IPC namespace related <code>systemControls</code> will apply to all containers within a task.</p> </li> </ul> <note> <p>This parameter is not supported for Windows containers or tasks run on Fargate.</p> </note>',
            ),
          ),
        ]),
        proxyConfiguration: v.intersect([
          ProxyConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The configuration details for the App Mesh proxy.</p> <p>Your Amazon ECS container instances require at least version 1.26.0 of the container agent and at least version 1.26.0-1 of the <code>ecs-init</code> package to use a proxy configuration. If your container instances are launched from the Amazon ECS optimized AMI version <code>20190301</code> or later, they contain the required versions of the container agent and <code>ecs-init</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html">Amazon ECS-optimized Linux AMI</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
            ),
          ),
        ]),
        registeredAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Unix timestamp for the time when the task definition was registered.',
            ),
          ),
        ]),
        deregisteredAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Unix timestamp for the time when the task definition was deregistered.',
            ),
          ),
        ]),
        registeredBy: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The principal that registered the task definition.')),
        ]),
        ephemeralStorage: v.intersect([
          EphemeralStorageSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ephemeral storage settings to use for tasks run with the task definition.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The details of a task definition which describes the container and volume definitions of an Amazon Elastic Container Service task. You can specify which Docker images to use, the required resources, and other configurations related to launching the task definition through an Amazon ECS service or task.',
    ),
  ),
  v.metadata({ ref: 'TaskDefinition' }),
)

export type TaskDefinition = v.InferOutput<typeof TaskDefinitionSchema>

export const TaskDefinitionListSchema = v.pipe(
  v.array(TaskDefinitionSchema),
  v.metadata({ ref: 'TaskDefinitionList' }),
)

export type TaskDefinitionList = v.InferOutput<typeof TaskDefinitionListSchema>

export const FailureSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        arn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the failed resource.')),
        ]),
        reason: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The reason for the failure.')),
        ]),
        detail: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The details of the failure.')),
        ]),
      }),
    ),
    v.description(
      'A failed resource. For a list of common causes, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/api_failures_messages.html">API failure reasons</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  v.metadata({ ref: 'Failure' }),
)

export type Failure = v.InferOutput<typeof FailureSchema>

export const FailuresSchema = v.pipe(v.array(FailureSchema), v.metadata({ ref: 'Failures' }))

export type Failures = v.InferOutput<typeof FailuresSchema>

export const DeleteTaskDefinitionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      taskDefinitions: v.intersect([
        TaskDefinitionListSchema,
        v.pipe(v.any(), v.description('The list of deleted task definitions.')),
      ]),
      failures: v.intersect([
        FailuresSchema,
        v.pipe(v.any(), v.description('Any failures associated with the call.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteTaskDefinitionsResponse' }),
)

export type DeleteTaskDefinitionsResponse = v.InferOutput<
  typeof DeleteTaskDefinitionsResponseSchema
>

export const DeleteTaskDefinitionsRequestSchema = v.pipe(
  v.object({
    taskDefinitions: v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The <code>family</code> and <code>revision</code> (<code>family:revision</code>) or full Amazon Resource Name (ARN) of the task definition to delete. You must specify a <code>revision</code>.</p> <p>You can specify up to 10 task definitions as a comma separated list.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteTaskDefinitionsRequest' }),
)

export type DeleteTaskDefinitionsRequest = v.InferOutput<typeof DeleteTaskDefinitionsRequestSchema>

export const DeleteTaskSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      taskSet: v.intersect([
        TaskSetSchema,
        v.pipe(v.any(), v.description('Details about the task set.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteTaskSetResponse' }),
)

export type DeleteTaskSetResponse = v.InferOutput<typeof DeleteTaskSetResponseSchema>

export const DeleteTaskSetRequestSchema = v.pipe(
  v.object({
    cluster: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service that the task set found in to delete.',
        ),
      ),
    ]),
    service: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The short name or full Amazon Resource Name (ARN) of the service that hosts the task set to delete.',
        ),
      ),
    ]),
    taskSet: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The task set ID or full Amazon Resource Name (ARN) of the task set to delete.',
        ),
      ),
    ]),
    force: v.optional(
      v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "If <code>true</code>, you can delete a task set even if it hasn't been scaled down to zero.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DeleteTaskSetRequest' }),
)

export type DeleteTaskSetRequest = v.InferOutput<typeof DeleteTaskSetRequestSchema>

export const TaskSetNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TaskSetNotFoundException' }),
)

export type TaskSetNotFoundException = v.InferOutput<typeof TaskSetNotFoundExceptionSchema>

export const LongSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Long' }))

export type Long = v.InferOutput<typeof LongSchema>

export const VersionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        agentVersion: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The version number of the Amazon ECS container agent.')),
        ]),
        agentHash: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Git commit hash for the Amazon ECS container agent build on the <a href="https://github.com/aws/amazon-ecs-agent/commits/master">amazon-ecs-agent </a> GitHub repository.',
            ),
          ),
        ]),
        dockerVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description("The Docker version that's running on the container instance."),
          ),
        ]),
      }),
    ),
    v.description(
      'The Docker and Amazon ECS container agent version information about a container instance.',
    ),
  ),
  v.metadata({ ref: 'VersionInfo' }),
)

export type VersionInfo = v.InferOutput<typeof VersionInfoSchema>

export const ResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the resource, such as <code>CPU</code>, <code>MEMORY</code>, <code>PORTS</code>, <code>PORTS_UDP</code>, or a user-defined resource.',
            ),
          ),
        ]),
        type: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of the resource. Valid values: <code>INTEGER</code>, <code>DOUBLE</code>, <code>LONG</code>, or <code>STRINGSET</code>.',
            ),
          ),
        ]),
        doubleValue: v.intersect([
          DoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              'When the <code>doubleValue</code> type is set, the value of the resource must be a double precision floating-point type.',
            ),
          ),
        ]),
        longValue: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'When the <code>longValue</code> type is set, the value of the resource must be an extended precision floating-point type.',
            ),
          ),
        ]),
        integerValue: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'When the <code>integerValue</code> type is set, the value of the resource must be an integer.',
            ),
          ),
        ]),
        stringSetValue: v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description(
              'When the <code>stringSetValue</code> type is set, the value of the resource must be a string type.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes the resources available for a container instance.'),
  ),
  v.metadata({ ref: 'Resource' }),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const ResourcesSchema = v.pipe(v.array(ResourceSchema), v.metadata({ ref: 'Resources' }))

export type Resources = v.InferOutput<typeof ResourcesSchema>

export const AgentUpdateStatusSchema = v.pipe(
  v.picklist(['PENDING', 'STAGING', 'STAGED', 'UPDATING', 'UPDATED', 'FAILED']),
  v.metadata({ ref: 'AgentUpdateStatus' }),
)

export type AgentUpdateStatus = v.InferOutput<typeof AgentUpdateStatusSchema>

export const InstanceHealthCheckStateSchema = v.pipe(
  v.picklist(['OK', 'IMPAIRED', 'INSUFFICIENT_DATA', 'INITIALIZING']),
  v.metadata({ ref: 'InstanceHealthCheckState' }),
)

export type InstanceHealthCheckState = v.InferOutput<typeof InstanceHealthCheckStateSchema>

export const InstanceHealthCheckTypeSchema = v.pipe(
  v.literal('CONTAINER_RUNTIME'),
  v.metadata({ ref: 'InstanceHealthCheckType' }),
)

export type InstanceHealthCheckType = v.InferOutput<typeof InstanceHealthCheckTypeSchema>

export const InstanceHealthCheckResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.intersect([
          InstanceHealthCheckTypeSchema,
          v.pipe(
            v.any(),
            v.description('The type of container instance health status that was verified.'),
          ),
        ]),
        status: v.intersect([
          InstanceHealthCheckStateSchema,
          v.pipe(v.any(), v.description('The container instance health status.')),
        ]),
        lastUpdated: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Unix timestamp for when the container instance health status was last updated.',
            ),
          ),
        ]),
        lastStatusChange: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Unix timestamp for when the container instance health status last changed.',
            ),
          ),
        ]),
      }),
    ),
    v.description('An object representing the result of a container instance health status check.'),
  ),
  v.metadata({ ref: 'InstanceHealthCheckResult' }),
)

export type InstanceHealthCheckResult = v.InferOutput<typeof InstanceHealthCheckResultSchema>

export const InstanceHealthCheckResultListSchema = v.pipe(
  v.array(InstanceHealthCheckResultSchema),
  v.metadata({ ref: 'InstanceHealthCheckResultList' }),
)

export type InstanceHealthCheckResultList = v.InferOutput<
  typeof InstanceHealthCheckResultListSchema
>

export const ContainerInstanceHealthStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        overallStatus: v.intersect([
          InstanceHealthCheckStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The overall health status of the container instance. This is an aggregate status of all container instance health checks.',
            ),
          ),
        ]),
        details: v.intersect([
          InstanceHealthCheckResultListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of objects representing the details of the container instance health status.',
            ),
          ),
        ]),
      }),
    ),
    v.description('An object representing the health status of the container instance.'),
  ),
  v.metadata({ ref: 'ContainerInstanceHealthStatus' }),
)

export type ContainerInstanceHealthStatus = v.InferOutput<
  typeof ContainerInstanceHealthStatusSchema
>

export const ContainerInstanceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        containerInstanceArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the container instance. For more information about the ARN format, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-account-settings.html#ecs-resource-ids">Amazon Resource Name (ARN)</a> in the <i>Amazon ECS Developer Guide</i>.',
            ),
          ),
        ]),
        ec2InstanceId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the container instance. For Amazon EC2 instances, this value is the Amazon EC2 instance ID. For external instances, this value is the Amazon Web Services Systems Manager managed instance ID.',
            ),
          ),
        ]),
        capacityProviderName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description("The capacity provider that's associated with the container instance."),
          ),
        ]),
        version: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              "The version counter for the container instance. Every time a container instance experiences a change that triggers a CloudWatch event, the version counter is incremented. If you're replicating your Amazon ECS container instance state with CloudWatch Events, you can compare the version of a container instance reported by the Amazon ECS APIs with the version reported in CloudWatch Events for the container instance (inside the <code>detail</code> object) to verify that the version in your event stream is current.",
            ),
          ),
        ]),
        versionInfo: v.intersect([
          VersionInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              'The version information for the Amazon ECS container agent and Docker daemon running on the container instance.',
            ),
          ),
        ]),
        remainingResources: v.intersect([
          ResourcesSchema,
          v.pipe(
            v.any(),
            v.description(
              "For CPU and memory resource types, this parameter describes the remaining CPU and memory that wasn't already allocated to tasks and is therefore available for new tasks. For port resource types, this parameter describes the ports that were reserved by the Amazon ECS container agent (at instance registration time) and any task containers that have reserved port mappings on the host (with the <code>host</code> or <code>bridge</code> network mode). Any port that's not specified here is available for new tasks.",
            ),
          ),
        ]),
        registeredResources: v.intersect([
          ResourcesSchema,
          v.pipe(
            v.any(),
            v.description(
              'For CPU and memory resource types, this parameter describes the amount of each resource that was available on the container instance when the container agent registered it with Amazon ECS. This value represents the total amount of CPU and memory that can be allocated on this container instance to tasks. For port resource types, this parameter describes the ports that were reserved by the Amazon ECS container agent when it registered the container instance with Amazon ECS.',
            ),
          ),
        ]),
        status: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the container instance. The valid values are <code>REGISTERING</code>, <code>REGISTRATION_FAILED</code>, <code>ACTIVE</code>, <code>INACTIVE</code>, <code>DEREGISTERING</code>, or <code>DRAINING</code>.</p> <p>If your account has opted in to the <code>awsvpcTrunking</code> account setting, then any newly registered container instance will transition to a <code>REGISTERING</code> status while the trunk elastic network interface is provisioned for the instance. If the registration fails, the instance will transition to a <code>REGISTRATION_FAILED</code> status. You can describe the container instance and see the reason for failure in the <code>statusReason</code> parameter. Once the container instance is terminated, the instance transitions to a <code>DEREGISTERING</code> status while the trunk elastic network interface is deprovisioned. The instance then transitions to an <code>INACTIVE</code> status.</p> <p>The <code>ACTIVE</code> status indicates that the container instance can accept tasks. The <code>DRAINING</code> indicates that new tasks aren\'t placed on the container instance and any service tasks running on the container instance are removed if possible. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/container-instance-draining.html">Container instance draining</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
            ),
          ),
        ]),
        statusReason: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The reason that the container instance reached its current status.'),
          ),
        ]),
        agentConnected: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'This parameter returns <code>true</code> if the agent is connected to Amazon ECS. An instance with an agent that may be unhealthy or stopped return <code>false</code>. Only instances connected to an agent can accept task placement requests.',
            ),
          ),
        ]),
        runningTasksCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of tasks on the container instance that are in the <code>RUNNING</code> status.',
            ),
          ),
        ]),
        pendingTasksCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of tasks on the container instance that are in the <code>PENDING</code> status.',
            ),
          ),
        ]),
        agentUpdateStatus: v.intersect([
          AgentUpdateStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              "The status of the most recent agent update. If an update wasn't ever requested, this value is <code>NULL</code>.",
            ),
          ),
        ]),
        attributes: v.intersect([
          AttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The attributes set for the container instance, either by the Amazon ECS container agent at instance registration or manually with the <a>PutAttributes</a> operation.',
            ),
          ),
        ]),
        registeredAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Unix timestamp for the time when the container instance was registered.',
            ),
          ),
        ]),
        attachments: v.intersect([
          AttachmentsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The resources attached to a container instance, such as an elastic network interface.',
            ),
          ),
        ]),
        tags: v.intersect([
          TagsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The metadata that you apply to the container instance to help you categorize and organize them. Each tag consists of a key and an optional value. You define both.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
            ),
          ),
        ]),
        healthStatus: v.intersect([
          ContainerInstanceHealthStatusSchema,
          v.pipe(
            v.any(),
            v.description('An object representing the health status of the container instance.'),
          ),
        ]),
      }),
    ),
    v.description(
      "An Amazon EC2 or External instance that's running the Amazon ECS agent and has been registered with a cluster.",
    ),
  ),
  v.metadata({ ref: 'ContainerInstance' }),
)

export type ContainerInstance = v.InferOutput<typeof ContainerInstanceSchema>

export const DeregisterContainerInstanceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        containerInstance: v.intersect([
          ContainerInstanceSchema,
          v.pipe(v.any(), v.description('The container instance that was deregistered.')),
        ]),
      }),
    ),
    v.metadata({ examples: [{}] }),
  ),
  v.metadata({ ref: 'DeregisterContainerInstanceResponse' }),
)

export type DeregisterContainerInstanceResponse = v.InferOutput<
  typeof DeregisterContainerInstanceResponseSchema
>

export const DeregisterContainerInstanceRequestSchema = v.pipe(
  v.object({
    cluster: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the container instance to deregister. If you do not specify a cluster, the default cluster is assumed.',
          ),
        ),
      ]),
    ),
    containerInstance: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The container instance ID or full ARN of the container instance to deregister. For more information about the ARN format, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-account-settings.html#ecs-resource-ids">Amazon Resource Name (ARN)</a> in the <i>Amazon ECS Developer Guide</i>.',
        ),
      ),
    ]),
    force: v.optional(
      v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Forces the container instance to be deregistered. If you have tasks running on the container instance when you deregister it with the <code>force</code> option, these tasks remain running until you terminate the instance or the tasks stop through some other means, but they're orphaned (no longer monitored or accounted for by Amazon ECS). If an orphaned task on your container instance is part of an Amazon ECS service, then the service scheduler starts another copy of that task, on a different container instance if possible. </p> <p>Any containers in orphaned service tasks that are registered with a Classic Load Balancer or an Application Load Balancer target group are deregistered. They begin connection draining according to the settings on the load balancer or target group.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DeregisterContainerInstanceRequest' }),
)

export type DeregisterContainerInstanceRequest = v.InferOutput<
  typeof DeregisterContainerInstanceRequestSchema
>

export const DeregisterTaskDefinitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      taskDefinition: v.intersect([
        TaskDefinitionSchema,
        v.pipe(v.any(), v.description('The full description of the deregistered task.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeregisterTaskDefinitionResponse' }),
)

export type DeregisterTaskDefinitionResponse = v.InferOutput<
  typeof DeregisterTaskDefinitionResponseSchema
>

export const DeregisterTaskDefinitionRequestSchema = v.pipe(
  v.object({
    taskDefinition: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>family</code> and <code>revision</code> (<code>family:revision</code>) or full Amazon Resource Name (ARN) of the task definition to deregister. You must specify a <code>revision</code>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeregisterTaskDefinitionRequest' }),
)

export type DeregisterTaskDefinitionRequest = v.InferOutput<
  typeof DeregisterTaskDefinitionRequestSchema
>

export const CapacityProvidersSchema = v.pipe(
  v.array(CapacityProviderSchema),
  v.metadata({ ref: 'CapacityProviders' }),
)

export type CapacityProviders = v.InferOutput<typeof CapacityProvidersSchema>

export const DescribeCapacityProvidersResponseSchema = v.pipe(
  v.partial(
    v.object({
      capacityProviders: v.intersect([
        CapacityProvidersSchema,
        v.pipe(v.any(), v.description('The list of capacity providers.')),
      ]),
      failures: v.intersect([
        FailuresSchema,
        v.pipe(v.any(), v.description('Any failures associated with the call.')),
      ]),
      nextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> value to include in a future <code>DescribeCapacityProviders</code> request. When the results of a <code>DescribeCapacityProviders</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeCapacityProvidersResponse' }),
)

export type DescribeCapacityProvidersResponse = v.InferOutput<
  typeof DescribeCapacityProvidersResponseSchema
>

export const CapacityProviderFieldSchema = v.pipe(
  v.literal('TAGS'),
  v.metadata({ ref: 'CapacityProviderField' }),
)

export type CapacityProviderField = v.InferOutput<typeof CapacityProviderFieldSchema>

export const CapacityProviderFieldListSchema = v.pipe(
  v.array(CapacityProviderFieldSchema),
  v.metadata({ ref: 'CapacityProviderFieldList' }),
)

export type CapacityProviderFieldList = v.InferOutput<typeof CapacityProviderFieldListSchema>

export const DescribeCapacityProvidersRequestSchema = v.pipe(
  v.partial(
    v.object({
      capacityProviders: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The short name or full Amazon Resource Name (ARN) of one or more capacity providers. Up to <code>100</code> capacity providers can be described in an action.',
          ),
        ),
      ]),
      include: v.intersect([
        CapacityProviderFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether or not you want to see the resource tags for the capacity provider. If <code>TAGS</code> is specified, the tags are included in the response. If this field is omitted, tags aren't included in the response.",
          ),
        ),
      ]),
      maxResults: v.intersect([
        BoxedIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of account setting results returned by <code>DescribeCapacityProviders</code> in paginated output. When this parameter is used, <code>DescribeCapacityProviders</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribeCapacityProviders</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 10. If this parameter is not used, then <code>DescribeCapacityProviders</code> returns up to 10 results and a <code>nextToken</code> value if applicable.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The <code>nextToken</code> value returned from a previous paginated <code>DescribeCapacityProviders</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeCapacityProvidersRequest' }),
)

export type DescribeCapacityProvidersRequest = v.InferOutput<
  typeof DescribeCapacityProvidersRequestSchema
>

export const ClustersSchema = v.pipe(v.array(ClusterSchema), v.metadata({ ref: 'Clusters' }))

export type Clusters = v.InferOutput<typeof ClustersSchema>

export const DescribeClustersResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        clusters: v.intersect([
          ClustersSchema,
          v.pipe(v.any(), v.description('The list of clusters.')),
        ]),
        failures: v.intersect([
          FailuresSchema,
          v.pipe(v.any(), v.description('Any failures associated with the call.')),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'DescribeClustersResponse' }),
)

export type DescribeClustersResponse = v.InferOutput<typeof DescribeClustersResponseSchema>

export const ClusterFieldSchema = v.pipe(
  v.picklist(['ATTACHMENTS', 'CONFIGURATIONS', 'SETTINGS', 'STATISTICS', 'TAGS']),
  v.metadata({ ref: 'ClusterField' }),
)

export type ClusterField = v.InferOutput<typeof ClusterFieldSchema>

export const ClusterFieldListSchema = v.pipe(
  v.array(ClusterFieldSchema),
  v.metadata({ ref: 'ClusterFieldList' }),
)

export type ClusterFieldList = v.InferOutput<typeof ClusterFieldListSchema>

export const DescribeClustersRequestSchema = v.pipe(
  v.partial(
    v.object({
      clusters: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of up to 100 cluster names or full cluster Amazon Resource Name (ARN) entries. If you do not specify a cluster, the default cluster is assumed.',
          ),
        ),
      ]),
      include: v.intersect([
        ClusterFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Determines whether to include additional information about the clusters in the response. If this field is omitted, this information isn't included.</p> <p>If <code>ATTACHMENTS</code> is specified, the attachments for the container instances or tasks within the cluster are included, for example the capacity providers.</p> <p>If <code>SETTINGS</code> is specified, the settings for the cluster are included.</p> <p>If <code>CONFIGURATIONS</code> is specified, the configuration for the cluster is included.</p> <p>If <code>STATISTICS</code> is specified, the task and service count is included, separated by launch type.</p> <p>If <code>TAGS</code> is specified, the metadata tags associated with the cluster are included.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeClustersRequest' }),
)

export type DescribeClustersRequest = v.InferOutput<typeof DescribeClustersRequestSchema>

export const ContainerInstancesSchema = v.pipe(
  v.array(ContainerInstanceSchema),
  v.metadata({ ref: 'ContainerInstances' }),
)

export type ContainerInstances = v.InferOutput<typeof ContainerInstancesSchema>

export const DescribeContainerInstancesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        containerInstances: v.intersect([
          ContainerInstancesSchema,
          v.pipe(v.any(), v.description('The list of container instances.')),
        ]),
        failures: v.intersect([
          FailuresSchema,
          v.pipe(v.any(), v.description('Any failures associated with the call.')),
        ]),
      }),
    ),
    v.metadata({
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
                {
                  name: 'MEMORY',
                  type: 'INTEGER',
                  doubleValue: 0,
                  integerValue: 3768,
                  longValue: 0,
                },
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
                {
                  name: 'MEMORY',
                  type: 'INTEGER',
                  doubleValue: 0,
                  integerValue: 3668,
                  longValue: 0,
                },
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
    }),
  ),
  v.metadata({ ref: 'DescribeContainerInstancesResponse' }),
)

export type DescribeContainerInstancesResponse = v.InferOutput<
  typeof DescribeContainerInstancesResponseSchema
>

export const ContainerInstanceFieldSchema = v.pipe(
  v.picklist(['TAGS', 'CONTAINER_INSTANCE_HEALTH']),
  v.metadata({ ref: 'ContainerInstanceField' }),
)

export type ContainerInstanceField = v.InferOutput<typeof ContainerInstanceFieldSchema>

export const ContainerInstanceFieldListSchema = v.pipe(
  v.array(ContainerInstanceFieldSchema),
  v.metadata({ ref: 'ContainerInstanceFieldList' }),
)

export type ContainerInstanceFieldList = v.InferOutput<typeof ContainerInstanceFieldListSchema>

export const DescribeContainerInstancesRequestSchema = v.pipe(
  v.object({
    cluster: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the container instances to describe. If you do not specify a cluster, the default cluster is assumed. This parameter is required if the container instance or container instances you are describing were launched in any cluster other than the default cluster.',
          ),
        ),
      ]),
    ),
    containerInstances: v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of up to 100 container instance IDs or full Amazon Resource Name (ARN) entries.',
        ),
      ),
    ]),
    include: v.optional(
      v.intersect([
        ContainerInstanceFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether you want to see the resource tags for the container instance. If <code>TAGS</code> is specified, the tags are included in the response. If <code>CONTAINER_INSTANCE_HEALTH</code> is specified, the container instance health is included in the response. If this field is omitted, tags and container instance health status aren't included in the response.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeContainerInstancesRequest' }),
)

export type DescribeContainerInstancesRequest = v.InferOutput<
  typeof DescribeContainerInstancesRequestSchema
>

export const ServicesSchema = v.pipe(v.array(ServiceSchema), v.metadata({ ref: 'Services' }))

export type Services = v.InferOutput<typeof ServicesSchema>

export const DescribeServicesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        services: v.intersect([
          ServicesSchema,
          v.pipe(v.any(), v.description('The list of services described.')),
        ]),
        failures: v.intersect([
          FailuresSchema,
          v.pipe(v.any(), v.description('Any failures associated with the call.')),
        ]),
      }),
    ),
    v.metadata({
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
                  taskDefinition:
                    'arn:aws:ecs:us-east-1:012345678910:task-definition/hello_world:6',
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
    }),
  ),
  v.metadata({ ref: 'DescribeServicesResponse' }),
)

export type DescribeServicesResponse = v.InferOutput<typeof DescribeServicesResponseSchema>

export const ServiceFieldSchema = v.pipe(v.literal('TAGS'), v.metadata({ ref: 'ServiceField' }))

export type ServiceField = v.InferOutput<typeof ServiceFieldSchema>

export const ServiceFieldListSchema = v.pipe(
  v.array(ServiceFieldSchema),
  v.metadata({ ref: 'ServiceFieldList' }),
)

export type ServiceFieldList = v.InferOutput<typeof ServiceFieldListSchema>

export const DescribeServicesRequestSchema = v.pipe(
  v.object({
    cluster: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The short name or full Amazon Resource Name (ARN)the cluster that hosts the service to describe. If you do not specify a cluster, the default cluster is assumed. This parameter is required if the service or services you are describing were launched in any cluster other than the default cluster.',
          ),
        ),
      ]),
    ),
    services: v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of services to describe. You may specify up to 10 services to describe in a single operation.',
        ),
      ),
    ]),
    include: v.optional(
      v.intersect([
        ServiceFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            "Determines whether you want to see the resource tags for the service. If <code>TAGS</code> is specified, the tags are included in the response. If this field is omitted, tags aren't included in the response.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeServicesRequest' }),
)

export type DescribeServicesRequest = v.InferOutput<typeof DescribeServicesRequestSchema>

export const DescribeTaskDefinitionResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        taskDefinition: v.intersect([
          TaskDefinitionSchema,
          v.pipe(v.any(), v.description('The full task definition description.')),
        ]),
        tags: v.intersect([
          TagsSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The metadata that's applied to the task definition to help you categorize and organize them. Each tag consists of a key and an optional value. You define both.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>",
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
            taskDefinitionArn:
              'arn:aws:ecs:us-east-1:<aws_account_id>:task-definition/hello_world:8',
            volumes: [],
          },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'DescribeTaskDefinitionResponse' }),
)

export type DescribeTaskDefinitionResponse = v.InferOutput<
  typeof DescribeTaskDefinitionResponseSchema
>

export const TaskDefinitionFieldSchema = v.pipe(
  v.literal('TAGS'),
  v.metadata({ ref: 'TaskDefinitionField' }),
)

export type TaskDefinitionField = v.InferOutput<typeof TaskDefinitionFieldSchema>

export const TaskDefinitionFieldListSchema = v.pipe(
  v.array(TaskDefinitionFieldSchema),
  v.metadata({ ref: 'TaskDefinitionFieldList' }),
)

export type TaskDefinitionFieldList = v.InferOutput<typeof TaskDefinitionFieldListSchema>

export const DescribeTaskDefinitionRequestSchema = v.pipe(
  v.object({
    taskDefinition: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>family</code> for the latest <code>ACTIVE</code> revision, <code>family</code> and <code>revision</code> (<code>family:revision</code>) for a specific revision in the family, or full Amazon Resource Name (ARN) of the task definition to describe.',
        ),
      ),
    ]),
    include: v.optional(
      v.intersect([
        TaskDefinitionFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            "Determines whether to see the resource tags for the task definition. If <code>TAGS</code> is specified, the tags are included in the response. If this field is omitted, tags aren't included in the response.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeTaskDefinitionRequest' }),
)

export type DescribeTaskDefinitionRequest = v.InferOutput<
  typeof DescribeTaskDefinitionRequestSchema
>

export const DescribeTaskSetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      taskSets: v.intersect([
        TaskSetsSchema,
        v.pipe(v.any(), v.description('The list of task sets described.')),
      ]),
      failures: v.intersect([
        FailuresSchema,
        v.pipe(v.any(), v.description('Any failures associated with the call.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeTaskSetsResponse' }),
)

export type DescribeTaskSetsResponse = v.InferOutput<typeof DescribeTaskSetsResponseSchema>

export const TaskSetFieldSchema = v.pipe(v.literal('TAGS'), v.metadata({ ref: 'TaskSetField' }))

export type TaskSetField = v.InferOutput<typeof TaskSetFieldSchema>

export const TaskSetFieldListSchema = v.pipe(
  v.array(TaskSetFieldSchema),
  v.metadata({ ref: 'TaskSetFieldList' }),
)

export type TaskSetFieldList = v.InferOutput<typeof TaskSetFieldListSchema>

export const DescribeTaskSetsRequestSchema = v.pipe(
  v.object({
    cluster: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service that the task sets exist in.',
        ),
      ),
    ]),
    service: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The short name or full Amazon Resource Name (ARN) of the service that the task sets exist in.',
        ),
      ),
    ]),
    taskSets: v.optional(
      v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description('The ID or full Amazon Resource Name (ARN) of task sets to describe.'),
        ),
      ]),
    ),
    include: v.optional(
      v.intersect([
        TaskSetFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether to see the resource tags for the task set. If <code>TAGS</code> is specified, the tags are included in the response. If this field is omitted, tags aren't included in the response.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeTaskSetsRequest' }),
)

export type DescribeTaskSetsRequest = v.InferOutput<typeof DescribeTaskSetsRequestSchema>

export const ConnectivitySchema = v.pipe(
  v.picklist(['CONNECTED', 'DISCONNECTED']),
  v.metadata({ ref: 'Connectivity' }),
)

export type Connectivity = v.InferOutput<typeof ConnectivitySchema>

export const NetworkBindingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bindIP: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The IP address that the container is bound to on the container instance.',
            ),
          ),
        ]),
        containerPort: v.intersect([
          BoxedIntegerSchema,
          v.pipe(
            v.any(),
            v.description("The port number on the container that's used with the network binding."),
          ),
        ]),
        hostPort: v.intersect([
          BoxedIntegerSchema,
          v.pipe(
            v.any(),
            v.description("The port number on the host that's used with the network binding."),
          ),
        ]),
        protocol: v.intersect([
          TransportProtocolSchema,
          v.pipe(v.any(), v.description('The protocol used for the network binding.')),
        ]),
        containerPortRange: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The port number range on the container that\'s bound to the dynamically mapped host port range.</p> <p>The following rules apply when you specify a <code>containerPortRange</code>:</p> <ul> <li> <p>You must use either the <code>bridge</code> network mode or the <code>awsvpc</code> network mode.</p> </li> <li> <p>This parameter is available for both the EC2 and Fargate launch types.</p> </li> <li> <p>This parameter is available for both the Linux and Windows operating systems.</p> </li> <li> <p>The container instance must have at least version 1.67.0 of the container agent and at least version 1.67.0-1 of the <code>ecs-init</code> package </p> </li> <li> <p>You can specify a maximum of 100 port ranges per container.</p> </li> <li> <p>You do not specify a <code>hostPortRange</code>. The value of the <code>hostPortRange</code> is set as follows:</p> <ul> <li> <p>For containers in a task with the <code>awsvpc</code> network mode, the <code>hostPort</code> is set to the same value as the <code>containerPort</code>. This is a static mapping strategy.</p> </li> <li> <p>For containers in a task with the <code>bridge</code> network mode, the Amazon ECS agent finds open host ports from the default ephemeral range and passes it to docker to bind them to the container ports.</p> </li> </ul> </li> <li> <p>The <code>containerPortRange</code> valid values are between 1 and 65535.</p> </li> <li> <p>A port can only be included in one port mapping per container.</p> </li> <li> <p>You cannot specify overlapping port ranges.</p> </li> <li> <p>The first port in the range must be less than last port in the range.</p> </li> <li> <p>Docker recommends that you turn off the docker-proxy in the Docker daemon config file when you have a large number of ports.</p> <p>For more information, see <a href="https://github.com/moby/moby/issues/11185"> Issue #11185</a> on the Github website.</p> <p>For information about how to turn off the docker-proxy in the Docker daemon config file, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/bootstrap_container_instance.html#bootstrap_docker_daemon">Docker daemon</a> in the <i>Amazon ECS Developer Guide</i>.</p> </li> </ul> <p>You can call <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_DescribeTasks.html"> <code>DescribeTasks</code> </a> to view the <code>hostPortRange</code> which are the host ports that are bound to the container ports.</p>',
            ),
          ),
        ]),
        hostPortRange: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The port number range on the host that's used with the network binding. This is assigned is assigned by Docker and delivered by the Amazon ECS agent.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Details on the network bindings between a container and its host container instance. After a task reaches the <code>RUNNING</code> status, manual and automatic host and container port assignments are visible in the <code>networkBindings</code> section of <a>DescribeTasks</a> API responses.',
    ),
  ),
  v.metadata({ ref: 'NetworkBinding' }),
)

export type NetworkBinding = v.InferOutput<typeof NetworkBindingSchema>

export const NetworkBindingsSchema = v.pipe(
  v.array(NetworkBindingSchema),
  v.metadata({ ref: 'NetworkBindings' }),
)

export type NetworkBindings = v.InferOutput<typeof NetworkBindingsSchema>

export const NetworkInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attachmentId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The attachment ID for the network interface.')),
        ]),
        privateIpv4Address: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The private IPv4 address for the network interface.')),
        ]),
        ipv6Address: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The private IPv6 address for the network interface.')),
        ]),
      }),
    ),
    v.description(
      'An object representing the elastic network interface for tasks that use the <code>awsvpc</code> network mode.',
    ),
  ),
  v.metadata({ ref: 'NetworkInterface' }),
)

export type NetworkInterface = v.InferOutput<typeof NetworkInterfaceSchema>

export const NetworkInterfacesSchema = v.pipe(
  v.array(NetworkInterfaceSchema),
  v.metadata({ ref: 'NetworkInterfaces' }),
)

export type NetworkInterfaces = v.InferOutput<typeof NetworkInterfacesSchema>

export const HealthStatusSchema = v.pipe(
  v.picklist(['HEALTHY', 'UNHEALTHY', 'UNKNOWN']),
  v.metadata({ ref: 'HealthStatus' }),
)

export type HealthStatus = v.InferOutput<typeof HealthStatusSchema>

export const ManagedAgentNameSchema = v.pipe(
  v.literal('ExecuteCommandAgent'),
  v.metadata({ ref: 'ManagedAgentName' }),
)

export type ManagedAgentName = v.InferOutput<typeof ManagedAgentNameSchema>

export const ManagedAgentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        lastStartedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Unix timestamp for the time when the managed agent was last started.',
            ),
          ),
        ]),
        name: v.intersect([
          ManagedAgentNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the managed agent. When the execute command feature is turned on, the managed agent name is <code>ExecuteCommandAgent</code>.',
            ),
          ),
        ]),
        reason: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The reason for why the managed agent is in the state it is in.'),
          ),
        ]),
        lastStatus: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The last known status of the managed agent.')),
        ]),
      }),
    ),
    v.description('Details about the managed agent status for the container.'),
  ),
  v.metadata({ ref: 'ManagedAgent' }),
)

export type ManagedAgent = v.InferOutput<typeof ManagedAgentSchema>

export const ManagedAgentsSchema = v.pipe(
  v.array(ManagedAgentSchema),
  v.metadata({ ref: 'ManagedAgents' }),
)

export type ManagedAgents = v.InferOutput<typeof ManagedAgentsSchema>

export const GpuIdsSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'GpuIds' }))

export type GpuIds = v.InferOutput<typeof GpuIdsSchema>

export const ContainerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        containerArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the container.')),
        ]),
        taskArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ARN of the task.')),
        ]),
        name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the container.')),
        ]),
        image: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The image used for the container.')),
        ]),
        imageDigest: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The container image manifest digest.')),
        ]),
        runtimeId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the Docker container.')),
        ]),
        lastStatus: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The last known status of the container.')),
        ]),
        exitCode: v.intersect([
          BoxedIntegerSchema,
          v.pipe(v.any(), v.description('The exit code returned from the container.')),
        ]),
        reason: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A short (255 max characters) human-readable string to provide additional details about a running or stopped container.',
            ),
          ),
        ]),
        networkBindings: v.intersect([
          NetworkBindingsSchema,
          v.pipe(v.any(), v.description('The network bindings associated with the container.')),
        ]),
        networkInterfaces: v.intersect([
          NetworkInterfacesSchema,
          v.pipe(v.any(), v.description('The network interfaces associated with the container.')),
        ]),
        healthStatus: v.intersect([
          HealthStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              "The health status of the container. If health checks aren't configured for this container in its task definition, then it reports the health status as <code>UNKNOWN</code>.",
            ),
          ),
        ]),
        managedAgents: v.intersect([
          ManagedAgentsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The details of any Amazon ECS managed agents associated with the container.',
            ),
          ),
        ]),
        cpu: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of CPU units set for the container. The value is <code>0</code> if no value was specified in the container definition when the task definition was registered.',
            ),
          ),
        ]),
        memory: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The hard limit (in MiB) of memory set for the container.'),
          ),
        ]),
        memoryReservation: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The soft limit (in MiB) of memory set for the container.'),
          ),
        ]),
        gpuIds: v.intersect([
          GpuIdsSchema,
          v.pipe(v.any(), v.description('The IDs of each GPU assigned to the container.')),
        ]),
      }),
    ),
    v.description("A Docker container that's part of a task."),
  ),
  v.metadata({ ref: 'Container' }),
)

export type Container = v.InferOutput<typeof ContainerSchema>

export const ContainersSchema = v.pipe(v.array(ContainerSchema), v.metadata({ ref: 'Containers' }))

export type Containers = v.InferOutput<typeof ContainersSchema>

export const ContainerOverrideSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the container that receives the override. This parameter is required if any override is specified.',
            ),
          ),
        ]),
        command: v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The command to send to the container that overrides the default command from the Docker image or the task definition. You must also specify a container name.',
            ),
          ),
        ]),
        environment: v.intersect([
          EnvironmentVariablesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The environment variables to send to the container. You can add new environment variables, which are added to the container at launch, or you can override the existing environment variables from the Docker image or the task definition. You must also specify a container name.',
            ),
          ),
        ]),
        environmentFiles: v.intersect([
          EnvironmentFilesSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of files containing the environment variables to pass to a container, instead of the value from the container definition.',
            ),
          ),
        ]),
        cpu: v.intersect([
          BoxedIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of <code>cpu</code> units reserved for the container, instead of the default value from the task definition. You must also specify a container name.',
            ),
          ),
        ]),
        memory: v.intersect([
          BoxedIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The hard limit (in MiB) of memory to present to the container, instead of the default value from the task definition. If your container attempts to exceed the memory specified here, the container is killed. You must also specify a container name.',
            ),
          ),
        ]),
        memoryReservation: v.intersect([
          BoxedIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The soft limit (in MiB) of memory to reserve for the container, instead of the default value from the task definition. You must also specify a container name.',
            ),
          ),
        ]),
        resourceRequirements: v.intersect([
          ResourceRequirementsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type and amount of a resource to assign to a container, instead of the default value from the task definition. The only supported resource is a GPU.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The overrides that are sent to a container. An empty container override can be passed in. An example of an empty container override is <code>{"containerOverrides": [ ] }</code>. If a non-empty container override is specified, the <code>name</code> parameter must be included.</p> <p>You can use Secrets Manager or Amazon Web Services Systems Manager Parameter Store to store the sensitive data. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/secrets-envvar.html">Retrieve secrets through environment variables</a> in the Amazon ECS Developer Guide.</p>',
    ),
  ),
  v.metadata({ ref: 'ContainerOverride' }),
)

export type ContainerOverride = v.InferOutput<typeof ContainerOverrideSchema>

export const ContainerOverridesSchema = v.pipe(
  v.array(ContainerOverrideSchema),
  v.metadata({ ref: 'ContainerOverrides' }),
)

export type ContainerOverrides = v.InferOutput<typeof ContainerOverridesSchema>

export const InferenceAcceleratorOverrideSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deviceName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Elastic Inference accelerator device name to override for the task. This parameter must match a <code>deviceName</code> specified in the task definition.',
            ),
          ),
        ]),
        deviceType: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The Elastic Inference accelerator type to use.')),
        ]),
      }),
    ),
    v.description(
      'Details on an Elastic Inference accelerator task override. This parameter is used to override the Elastic Inference accelerator specified in the task definition. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-inference.html">Working with Amazon Elastic Inference on Amazon ECS</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  v.metadata({ ref: 'InferenceAcceleratorOverride' }),
)

export type InferenceAcceleratorOverride = v.InferOutput<typeof InferenceAcceleratorOverrideSchema>

export const InferenceAcceleratorOverridesSchema = v.pipe(
  v.array(InferenceAcceleratorOverrideSchema),
  v.metadata({ ref: 'InferenceAcceleratorOverrides' }),
)

export type InferenceAcceleratorOverrides = v.InferOutput<
  typeof InferenceAcceleratorOverridesSchema
>

export const TaskOverrideSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        containerOverrides: v.intersect([
          ContainerOverridesSchema,
          v.pipe(
            v.any(),
            v.description('One or more container overrides that are sent to a task.'),
          ),
        ]),
        cpu: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The CPU override for the task.')),
        ]),
        inferenceAcceleratorOverrides: v.intersect([
          InferenceAcceleratorOverridesSchema,
          v.pipe(
            v.any(),
            v.description('The Elastic Inference accelerator override for the task.'),
          ),
        ]),
        executionRoleArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the task execution role override for the task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_execution_IAM_role.html">Amazon ECS task execution IAM role</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
            ),
          ),
        ]),
        memory: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The memory override for the task.')),
        ]),
        taskRoleArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the role that containers in this task can assume. All containers in this task are granted the permissions that are specified in this role. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-iam-roles.html">IAM Role for Tasks</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
            ),
          ),
        ]),
        ephemeralStorage: v.intersect([
          EphemeralStorageSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The ephemeral storage setting override for the task.</p> <note> <p>This parameter is only supported for tasks hosted on Fargate that use the following platform versions:</p> <ul> <li> <p>Linux platform version <code>1.4.0</code> or later.</p> </li> <li> <p>Windows platform version <code>1.0.0</code> or later.</p> </li> </ul> </note>',
            ),
          ),
        ]),
      }),
    ),
    v.description('The overrides that are associated with a task.'),
  ),
  v.metadata({ ref: 'TaskOverride' }),
)

export type TaskOverride = v.InferOutput<typeof TaskOverrideSchema>

export const TaskStopCodeSchema = v.pipe(
  v.picklist([
    'TaskFailedToStart',
    'EssentialContainerExited',
    'UserInitiated',
    'ServiceSchedulerInitiated',
    'SpotInterruption',
    'TerminationNotice',
  ]),
  v.metadata({ ref: 'TaskStopCode' }),
)

export type TaskStopCode = v.InferOutput<typeof TaskStopCodeSchema>

export const TaskSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attachments: v.intersect([
          AttachmentsSchema,
          v.pipe(
            v.any(),
            v.description(
              "The Elastic Network Adapter that's associated with the task if the task uses the <code>awsvpc</code> network mode.",
            ),
          ),
        ]),
        attributes: v.intersect([
          AttributesSchema,
          v.pipe(v.any(), v.description('The attributes of the task')),
        ]),
        availabilityZone: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The Availability Zone for the task.')),
        ]),
        capacityProviderName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description("The capacity provider that's associated with the task.")),
        ]),
        clusterArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ARN of the cluster that hosts the task.')),
        ]),
        connectivity: v.intersect([
          ConnectivitySchema,
          v.pipe(v.any(), v.description('The connectivity status of a task.')),
        ]),
        connectivityAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Unix timestamp for the time when the task last went into <code>CONNECTED</code> status.',
            ),
          ),
        ]),
        containerInstanceArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ARN of the container instances that host the task.')),
        ]),
        containers: v.intersect([
          ContainersSchema,
          v.pipe(v.any(), v.description("The containers that's associated with the task.")),
        ]),
        cpu: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The number of CPU units used by the task as expressed in a task definition. It can be expressed as an integer using CPU units (for example, <code>1024</code>). It can also be expressed as a string using vCPUs (for example, <code>1 vCPU</code> or <code>1 vcpu</code>). String values are converted to an integer that indicates the CPU units when the task definition is registered.</p> <p>If you use the EC2 launch type, this field is optional. Supported values are between <code>128</code> CPU units (<code>0.125</code> vCPUs) and <code>10240</code> CPU units (<code>10</code> vCPUs).</p> <p>If you use the Fargate launch type, this field is required. You must use one of the following values. These values determine the range of supported values for the <code>memory</code> parameter:</p> <p>The CPU units cannot be less than 1 vCPU when you use Windows containers on Fargate.</p> <ul> <li> <p>256 (.25 vCPU) - Available <code>memory</code> values: 512 (0.5 GB), 1024 (1 GB), 2048 (2 GB)</p> </li> <li> <p>512 (.5 vCPU) - Available <code>memory</code> values: 1024 (1 GB), 2048 (2 GB), 3072 (3 GB), 4096 (4 GB)</p> </li> <li> <p>1024 (1 vCPU) - Available <code>memory</code> values: 2048 (2 GB), 3072 (3 GB), 4096 (4 GB), 5120 (5 GB), 6144 (6 GB), 7168 (7 GB), 8192 (8 GB)</p> </li> <li> <p>2048 (2 vCPU) - Available <code>memory</code> values: 4096 (4 GB) and 16384 (16 GB) in increments of 1024 (1 GB)</p> </li> <li> <p>4096 (4 vCPU) - Available <code>memory</code> values: 8192 (8 GB) and 30720 (30 GB) in increments of 1024 (1 GB)</p> </li> <li> <p>8192 (8 vCPU) - Available <code>memory</code> values: 16 GB and 60 GB in 4 GB increments</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> <li> <p>16384 (16vCPU) - Available <code>memory</code> values: 32GB and 120 GB in 8 GB increments</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> </ul>',
            ),
          ),
        ]),
        createdAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              "The Unix timestamp for the time when the task was created. More specifically, it's for the time when the task entered the <code>PENDING</code> state.",
            ),
          ),
        ]),
        desiredStatus: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The desired status of the task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-lifecycle.html">Task Lifecycle</a>.',
            ),
          ),
        ]),
        enableExecuteCommand: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines whether execute command functionality is turned on for this task. If <code>true</code>, execute command functionality is turned on all the containers in the task.',
            ),
          ),
        ]),
        executionStoppedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The Unix timestamp for the time when the task execution stopped.'),
          ),
        ]),
        group: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description("The name of the task group that's associated with the task."),
          ),
        ]),
        healthStatus: v.intersect([
          HealthStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The health status for the task. It's determined by the health of the essential containers in the task. If all essential containers in the task are reporting as <code>HEALTHY</code>, the task status also reports as <code>HEALTHY</code>. If any essential containers in the task are reporting as <code>UNHEALTHY</code> or <code>UNKNOWN</code>, the task status also reports as <code>UNHEALTHY</code> or <code>UNKNOWN</code>.</p> <note> <p>The Amazon ECS container agent doesn't monitor or report on Docker health checks that are embedded in a container image and not specified in the container definition. For example, this includes those specified in a parent image or from the image's Dockerfile. Health check parameters that are specified in a container definition override any Docker health checks that are found in the container image.</p> </note>",
            ),
          ),
        ]),
        inferenceAccelerators: v.intersect([
          InferenceAcceleratorsSchema,
          v.pipe(
            v.any(),
            v.description("The Elastic Inference accelerator that's associated with the task."),
          ),
        ]),
        lastStatus: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The last known status for the task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-lifecycle.html">Task Lifecycle</a>.',
            ),
          ),
        ]),
        launchType: v.intersect([
          LaunchTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The infrastructure where your task runs on. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html">Amazon ECS launch types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
            ),
          ),
        ]),
        memory: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The amount of memory (in MiB) that the task uses as expressed in a task definition. It can be expressed as an integer using MiB (for example, <code>1024</code>). If it's expressed as a string using GB (for example, <code>1GB</code> or <code>1 GB</code>), it's converted to an integer indicating the MiB when the task definition is registered.</p> <p>If you use the EC2 launch type, this field is optional.</p> <p>If you use the Fargate launch type, this field is required. You must use one of the following values. The value that you choose determines the range of supported values for the <code>cpu</code> parameter.</p> <ul> <li> <p>512 (0.5 GB), 1024 (1 GB), 2048 (2 GB) - Available <code>cpu</code> values: 256 (.25 vCPU)</p> </li> <li> <p>1024 (1 GB), 2048 (2 GB), 3072 (3 GB), 4096 (4 GB) - Available <code>cpu</code> values: 512 (.5 vCPU)</p> </li> <li> <p>2048 (2 GB), 3072 (3 GB), 4096 (4 GB), 5120 (5 GB), 6144 (6 GB), 7168 (7 GB), 8192 (8 GB) - Available <code>cpu</code> values: 1024 (1 vCPU)</p> </li> <li> <p>Between 4096 (4 GB) and 16384 (16 GB) in increments of 1024 (1 GB) - Available <code>cpu</code> values: 2048 (2 vCPU)</p> </li> <li> <p>Between 8192 (8 GB) and 30720 (30 GB) in increments of 1024 (1 GB) - Available <code>cpu</code> values: 4096 (4 vCPU)</p> </li> <li> <p>Between 16 GB and 60 GB in 4 GB increments - Available <code>cpu</code> values: 8192 (8 vCPU)</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> <li> <p>Between 32GB and 120 GB in 8 GB increments - Available <code>cpu</code> values: 16384 (16 vCPU)</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> </ul>",
            ),
          ),
        ]),
        overrides: v.intersect([
          TaskOverrideSchema,
          v.pipe(v.any(), v.description('One or more container overrides.')),
        ]),
        platformVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The platform version where your task runs on. A platform version is only specified for tasks that use the Fargate launch type. If you didn\'t specify one, the <code>LATEST</code> platform version is used. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate Platform Versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
            ),
          ),
        ]),
        platformFamily: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The operating system that your tasks are running on. A platform family is specified only for tasks that use the Fargate launch type. </p> <p> All tasks that run as part of this service must use the same <code>platformFamily</code> value as the service (for example, <code>LINUX.</code>).</p>',
            ),
          ),
        ]),
        pullStartedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The Unix timestamp for the time when the container image pull began.'),
          ),
        ]),
        pullStoppedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Unix timestamp for the time when the container image pull completed.',
            ),
          ),
        ]),
        startedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              "The Unix timestamp for the time when the task started. More specifically, it's for the time when the task transitioned from the <code>PENDING</code> state to the <code>RUNNING</code> state.",
            ),
          ),
        ]),
        startedBy: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The tag specified when a task is started. If an Amazon ECS service started the task, the <code>startedBy</code> parameter contains the deployment ID of that service.',
            ),
          ),
        ]),
        stopCode: v.intersect([
          TaskStopCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The stop code indicating why a task was stopped. The <code>stoppedReason</code> might contain additional details. </p> <p>For more information about stop code, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/userguide/stopped-task-error-codes.html">Stopped tasks error codes</a> in the <i>Amazon ECS User Guide</i>.</p> <p>The following are valid values:</p> <ul> <li> <p> <code>TaskFailedToStart</code> </p> </li> <li> <p> <code>EssentialContainerExited</code> </p> </li> <li> <p> <code>UserInitiated</code> </p> </li> <li> <p> <code>TerminationNotice</code> </p> </li> <li> <p> <code>ServiceSchedulerInitiated</code> </p> </li> <li> <p> <code>SpotInterruption</code> </p> </li> </ul>',
            ),
          ),
        ]),
        stoppedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              "The Unix timestamp for the time when the task was stopped. More specifically, it's for the time when the task transitioned from the <code>RUNNING</code> state to the <code>STOPPED</code> state.",
            ),
          ),
        ]),
        stoppedReason: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The reason that the task was stopped.')),
        ]),
        stoppingAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              "The Unix timestamp for the time when the task stops. More specifically, it's for the time when the task transitions from the <code>RUNNING</code> state to <code>STOPPING</code>.",
            ),
          ),
        ]),
        tags: v.intersect([
          TagsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The metadata that you apply to the task to help you categorize and organize the task. Each tag consists of a key and an optional value. You define both the key and value.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
            ),
          ),
        ]),
        taskArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the task.')),
        ]),
        taskDefinitionArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ARN of the task definition that creates the task.')),
        ]),
        version: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The version counter for the task. Every time a task experiences a change that starts a CloudWatch event, the version counter is incremented. If you replicate your Amazon ECS task state with CloudWatch Events, you can compare the version of a task reported by the Amazon ECS API actions with the version reported in CloudWatch Events for the task (inside the <code>detail</code> object) to verify that the version in your event stream is current.',
            ),
          ),
        ]),
        ephemeralStorage: v.intersect([
          EphemeralStorageSchema,
          v.pipe(v.any(), v.description('The ephemeral storage settings for the task.')),
        ]),
      }),
    ),
    v.description('Details on a task in a cluster.'),
  ),
  v.metadata({ ref: 'Task' }),
)

export type Task = v.InferOutput<typeof TaskSchema>

export const TasksSchema = v.pipe(v.array(TaskSchema), v.metadata({ ref: 'Tasks' }))

export type Tasks = v.InferOutput<typeof TasksSchema>

export const DescribeTasksResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tasks: v.intersect([TasksSchema, v.pipe(v.any(), v.description('The list of tasks.'))]),
        failures: v.intersect([
          FailuresSchema,
          v.pipe(v.any(), v.description('Any failures associated with the call.')),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'DescribeTasksResponse' }),
)

export type DescribeTasksResponse = v.InferOutput<typeof DescribeTasksResponseSchema>

export const TaskFieldSchema = v.pipe(v.literal('TAGS'), v.metadata({ ref: 'TaskField' }))

export type TaskField = v.InferOutput<typeof TaskFieldSchema>

export const TaskFieldListSchema = v.pipe(
  v.array(TaskFieldSchema),
  v.metadata({ ref: 'TaskFieldList' }),
)

export type TaskFieldList = v.InferOutput<typeof TaskFieldListSchema>

export const DescribeTasksRequestSchema = v.pipe(
  v.object({
    cluster: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the task or tasks to describe. If you do not specify a cluster, the default cluster is assumed. This parameter is required if the task or tasks you are describing were launched in any cluster other than the default cluster.',
          ),
        ),
      ]),
    ),
    tasks: v.intersect([
      StringListSchema,
      v.pipe(v.any(), v.description('A list of up to 100 task IDs or full ARN entries.')),
    ]),
    include: v.optional(
      v.intersect([
        TaskFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether you want to see the resource tags for the task. If <code>TAGS</code> is specified, the tags are included in the response. If this field is omitted, tags aren't included in the response.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeTasksRequest' }),
)

export type DescribeTasksRequest = v.InferOutput<typeof DescribeTasksRequestSchema>

export const DiscoverPollEndpointResponseSchema = v.pipe(
  v.partial(
    v.object({
      endpoint: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The endpoint for the Amazon ECS agent to poll.')),
      ]),
      telemetryEndpoint: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The telemetry endpoint for the Amazon ECS agent.')),
      ]),
      serviceConnectEndpoint: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The endpoint for the Amazon ECS agent to poll for Service Connect configuration. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DiscoverPollEndpointResponse' }),
)

export type DiscoverPollEndpointResponse = v.InferOutput<typeof DiscoverPollEndpointResponseSchema>

export const DiscoverPollEndpointRequestSchema = v.pipe(
  v.partial(
    v.object({
      containerInstance: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The container instance ID or full ARN of the container instance. For more information about the ARN format, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-account-settings.html#ecs-resource-ids">Amazon Resource Name (ARN)</a> in the <i>Amazon ECS Developer Guide</i>.',
          ),
        ),
      ]),
      cluster: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The short name or full Amazon Resource Name (ARN) of the cluster that the container instance belongs to.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DiscoverPollEndpointRequest' }),
)

export type DiscoverPollEndpointRequest = v.InferOutput<typeof DiscoverPollEndpointRequestSchema>

export const SensitiveStringSchema = v.pipe(v.string(), v.metadata({ ref: 'SensitiveString' }))

export type SensitiveString = v.InferOutput<typeof SensitiveStringSchema>

export const SessionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sessionId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the execute command session.')),
        ]),
        streamUrl: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A URL to the managed agent on the container that the SSM Session Manager client uses to send commands and receive output from the container.',
            ),
          ),
        ]),
        tokenValue: v.intersect([
          SensitiveStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "An encrypted token value containing session and caller information. It's used to authenticate the connection to the container.",
            ),
          ),
        ]),
      }),
    ),
    v.description('The details for the execute command session.'),
  ),
  v.metadata({ ref: 'Session' }),
)

export type Session = v.InferOutput<typeof SessionSchema>

export const ExecuteCommandResponseSchema = v.pipe(
  v.partial(
    v.object({
      clusterArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the cluster.')),
      ]),
      containerArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the container.')),
      ]),
      containerName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the container.')),
      ]),
      interactive: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines whether the execute command session is running in interactive mode. Amazon ECS only supports initiating interactive sessions, so you must specify <code>true</code> for this value.',
          ),
        ),
      ]),
      session: v.intersect([
        SessionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The details of the SSM session that was created for this instance of execute-command.',
          ),
        ),
      ]),
      taskArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the task.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ExecuteCommandResponse' }),
)

export type ExecuteCommandResponse = v.InferOutput<typeof ExecuteCommandResponseSchema>

export const ExecuteCommandRequestSchema = v.pipe(
  v.object({
    cluster: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) or short name of the cluster the task is running in. If you do not specify a cluster, the default cluster is assumed.',
          ),
        ),
      ]),
    ),
    container: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the container to execute the command on. A container name only needs to be specified for tasks containing multiple containers.',
          ),
        ),
      ]),
    ),
    command: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The command to run on the container.')),
    ]),
    interactive: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Use this flag to run your command in interactive mode.')),
    ]),
    task: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) or ID of the task the container is part of.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'ExecuteCommandRequest' }),
)

export type ExecuteCommandRequest = v.InferOutput<typeof ExecuteCommandRequestSchema>

export const TargetNotConnectedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TargetNotConnectedException' }),
)

export type TargetNotConnectedException = v.InferOutput<typeof TargetNotConnectedExceptionSchema>

export const ProtectedTaskSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        taskArn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The task ARN.'))]),
        protectionEnabled: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'The protection status of the task. If scale-in protection is on for a task, the value is <code>true</code>. Otherwise, it is <code>false</code>.',
            ),
          ),
        ]),
        expirationDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The epoch time when protection for the task will expire.'),
          ),
        ]),
      }),
    ),
    v.description(
      'An object representing the protection status details for a task. You can set the protection status with the <a>UpdateTaskProtection</a> API and get the status of tasks with the <a>GetTaskProtection</a> API.',
    ),
  ),
  v.metadata({ ref: 'ProtectedTask' }),
)

export type ProtectedTask = v.InferOutput<typeof ProtectedTaskSchema>

export const ProtectedTasksSchema = v.pipe(
  v.array(ProtectedTaskSchema),
  v.metadata({ ref: 'ProtectedTasks' }),
)

export type ProtectedTasks = v.InferOutput<typeof ProtectedTasksSchema>

export const GetTaskProtectionResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        protectedTasks: v.intersect([
          ProtectedTasksSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of tasks with the following information.</p> <ul> <li> <p> <code>taskArn</code>: The task ARN.</p> </li> <li> <p> <code>protectionEnabled</code>: The protection status of the task. If scale-in protection is turned on for a task, the value is <code>true</code>. Otherwise, it is <code>false</code>.</p> </li> <li> <p> <code>expirationDate</code>: The epoch time when protection for the task will expire.</p> </li> </ul>',
            ),
          ),
        ]),
        failures: v.intersect([
          FailuresSchema,
          v.pipe(v.any(), v.description('Any failures associated with the call.')),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'GetTaskProtectionResponse' }),
)

export type GetTaskProtectionResponse = v.InferOutput<typeof GetTaskProtectionResponseSchema>

export const GetTaskProtectionRequestSchema = v.pipe(
  v.object({
    cluster: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service that the task sets exist in.',
        ),
      ),
    ]),
    tasks: v.optional(
      v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('A list of up to 100 task IDs or full ARN entries.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetTaskProtectionRequest' }),
)

export type GetTaskProtectionRequest = v.InferOutput<typeof GetTaskProtectionRequestSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const SettingsSchema = v.pipe(v.array(SettingSchema), v.metadata({ ref: 'Settings' }))

export type Settings = v.InferOutput<typeof SettingsSchema>

export const ListAccountSettingsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        settings: v.intersect([
          SettingsSchema,
          v.pipe(v.any(), v.description('The account settings for the resource.')),
        ]),
        nextToken: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>nextToken</code> value to include in a future <code>ListAccountSettings</code> request. When the results of a <code>ListAccountSettings</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ListAccountSettingsResponse' }),
)

export type ListAccountSettingsResponse = v.InferOutput<typeof ListAccountSettingsResponseSchema>

export const ListAccountSettingsRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        SettingNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the account setting you want to list the settings for.'),
        ),
      ]),
      value: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the account settings to filter results with. You must also specify an account setting name to use this parameter.',
          ),
        ),
      ]),
      principalArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ARN of the principal, which can be a user, role, or the root user. If this field is omitted, the account settings are listed only for the authenticated user.</p> <note> <p>Federated users assume the account setting of the root user and can't have explicit account settings set for them.</p> </note>",
          ),
        ),
      ]),
      effectiveSettings: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Determines whether to return the effective settings. If <code>true</code>, the account settings for the root user or the default setting for the <code>principalArn</code> are returned. If <code>false</code>, the account settings for the <code>principalArn</code> are returned if they're set. Otherwise, no account settings are returned.",
          ),
        ),
      ]),
      nextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The <code>nextToken</code> value returned from a <code>ListAccountSettings</code> request indicating that more results are available to fulfill the request and further calls will be needed. If <code>maxResults</code> was provided, it's possible the number of results to be fewer than <code>maxResults</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
          ),
        ),
      ]),
      maxResults: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of account setting results returned by <code>ListAccountSettings</code> in paginated output. When this parameter is used, <code>ListAccountSettings</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListAccountSettings</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 10. If this parameter isn't used, then <code>ListAccountSettings</code> returns up to 10 results and a <code>nextToken</code> value if applicable.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAccountSettingsRequest' }),
)

export type ListAccountSettingsRequest = v.InferOutput<typeof ListAccountSettingsRequestSchema>

export const ListAttributesResponseSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.intersect([
        AttributesSchema,
        v.pipe(
          v.any(),
          v.description('A list of attribute objects that meet the criteria of the request.'),
        ),
      ]),
      nextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> value to include in a future <code>ListAttributes</code> request. When the results of a <code>ListAttributes</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAttributesResponse' }),
)

export type ListAttributesResponse = v.InferOutput<typeof ListAttributesResponseSchema>

export const ListAttributesRequestSchema = v.pipe(
  v.object({
    cluster: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The short name or full Amazon Resource Name (ARN) of the cluster to list attributes. If you do not specify a cluster, the default cluster is assumed.',
          ),
        ),
      ]),
    ),
    targetType: v.intersect([
      TargetTypeSchema,
      v.pipe(v.any(), v.description('The type of the target to list attributes with.')),
    ]),
    attributeName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the attribute to filter the results with. ')),
      ]),
    ),
    attributeValue: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the attribute to filter results with. You must also specify an attribute name to use this parameter.',
          ),
        ),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The <code>nextToken</code> value returned from a <code>ListAttributes</code> request indicating that more results are available to fulfill the request and further calls are needed. If <code>maxResults</code> was provided, it's possible the number of results to be fewer than <code>maxResults</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
          ),
        ),
      ]),
    ),
    maxResults: v.optional(
      v.intersect([
        BoxedIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of cluster results that <code>ListAttributes</code> returned in paginated output. When this parameter is used, <code>ListAttributes</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListAttributes</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>ListAttributes</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListAttributesRequest' }),
)

export type ListAttributesRequest = v.InferOutput<typeof ListAttributesRequestSchema>

export const ListClustersResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        clusterArns: v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description(
              "The list of full Amazon Resource Name (ARN) entries for each cluster that's associated with your account.",
            ),
          ),
        ]),
        nextToken: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>nextToken</code> value to include in a future <code>ListClusters</code> request. When the results of a <code>ListClusters</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
      examples: [
        {
          clusterArns: [
            'arn:aws:ecs:us-east-1:<aws_account_id>:cluster/test',
            'arn:aws:ecs:us-east-1:<aws_account_id>:cluster/default',
          ],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ListClustersResponse' }),
)

export type ListClustersResponse = v.InferOutput<typeof ListClustersResponseSchema>

export const ListClustersRequestSchema = v.pipe(
  v.partial(
    v.object({
      nextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The <code>nextToken</code> value returned from a <code>ListClusters</code> request indicating that more results are available to fulfill the request and further calls are needed. If <code>maxResults</code> was provided, it's possible the number of results to be fewer than <code>maxResults</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
          ),
        ),
      ]),
      maxResults: v.intersect([
        BoxedIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of cluster results that <code>ListClusters</code> returned in paginated output. When this parameter is used, <code>ListClusters</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListClusters</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>ListClusters</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListClustersRequest' }),
)

export type ListClustersRequest = v.InferOutput<typeof ListClustersRequestSchema>

export const ListContainerInstancesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        containerInstanceArns: v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of container instances with full ARN entries for each container instance associated with the specified cluster.',
            ),
          ),
        ]),
        nextToken: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>nextToken</code> value to include in a future <code>ListContainerInstances</code> request. When the results of a <code>ListContainerInstances</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
      examples: [
        {
          containerInstanceArns: [
            'arn:aws:ecs:us-east-1:<aws_account_id>:container-instance/f6bbb147-5370-4ace-8c73-c7181ded911f',
            'arn:aws:ecs:us-east-1:<aws_account_id>:container-instance/ffe3d344-77e2-476c-a4d0-bf560ad50acb',
          ],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ListContainerInstancesResponse' }),
)

export type ListContainerInstancesResponse = v.InferOutput<
  typeof ListContainerInstancesResponseSchema
>

export const ContainerInstanceStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'DRAINING', 'REGISTERING', 'DEREGISTERING', 'REGISTRATION_FAILED']),
  v.metadata({ ref: 'ContainerInstanceStatus' }),
)

export type ContainerInstanceStatus = v.InferOutput<typeof ContainerInstanceStatusSchema>

export const ListContainerInstancesRequestSchema = v.pipe(
  v.partial(
    v.object({
      cluster: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the container instances to list. If you do not specify a cluster, the default cluster is assumed.',
          ),
        ),
      ]),
      filter: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'You can filter the results of a <code>ListContainerInstances</code> operation with cluster query language statements. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-query-language.html">Cluster Query Language</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The <code>nextToken</code> value returned from a <code>ListContainerInstances</code> request indicating that more results are available to fulfill the request and further calls are needed. If <code>maxResults</code> was provided, it's possible the number of results to be fewer than <code>maxResults</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
          ),
        ),
      ]),
      maxResults: v.intersect([
        BoxedIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of container instance results that <code>ListContainerInstances</code> returned in paginated output. When this parameter is used, <code>ListContainerInstances</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListContainerInstances</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>ListContainerInstances</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
          ),
        ),
      ]),
      status: v.intersect([
        ContainerInstanceStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "Filters the container instances by status. For example, if you specify the <code>DRAINING</code> status, the results include only container instances that have been set to <code>DRAINING</code> using <a>UpdateContainerInstancesState</a>. If you don't specify this parameter, the default is to include container instances set to all states other than <code>INACTIVE</code>.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListContainerInstancesRequest' }),
)

export type ListContainerInstancesRequest = v.InferOutput<
  typeof ListContainerInstancesRequestSchema
>

export const ListServicesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        serviceArns: v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description(
              "The list of full ARN entries for each service that's associated with the specified cluster.",
            ),
          ),
        ]),
        nextToken: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>nextToken</code> value to include in a future <code>ListServices</code> request. When the results of a <code>ListServices</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
      examples: [{ serviceArns: ['arn:aws:ecs:us-east-1:012345678910:service/my-http-service'] }],
    }),
  ),
  v.metadata({ ref: 'ListServicesResponse' }),
)

export type ListServicesResponse = v.InferOutput<typeof ListServicesResponseSchema>

export const ListServicesRequestSchema = v.pipe(
  v.partial(
    v.object({
      cluster: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The short name or full Amazon Resource Name (ARN) of the cluster to use when filtering the <code>ListServices</code> results. If you do not specify a cluster, the default cluster is assumed.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The <code>nextToken</code> value returned from a <code>ListServices</code> request indicating that more results are available to fulfill the request and further calls will be needed. If <code>maxResults</code> was provided, it is possible the number of results to be fewer than <code>maxResults</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
          ),
        ),
      ]),
      maxResults: v.intersect([
        BoxedIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of service results that <code>ListServices</code> returned in paginated output. When this parameter is used, <code>ListServices</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListServices</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>ListServices</code> returns up to 10 results and a <code>nextToken</code> value if applicable.",
          ),
        ),
      ]),
      launchType: v.intersect([
        LaunchTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The launch type to use when filtering the <code>ListServices</code> results.',
          ),
        ),
      ]),
      schedulingStrategy: v.intersect([
        SchedulingStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            'The scheduling strategy to use when filtering the <code>ListServices</code> results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListServicesRequest' }),
)

export type ListServicesRequest = v.InferOutput<typeof ListServicesRequestSchema>

export const ListServicesByNamespaceResponseSchema = v.pipe(
  v.partial(
    v.object({
      serviceArns: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            "The list of full ARN entries for each service that's associated with the specified namespace.",
          ),
        ),
      ]),
      nextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> value to include in a future <code>ListServicesByNamespace</code> request. When the results of a <code>ListServicesByNamespace</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. When there are no more results to return, this value is <code>null</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListServicesByNamespaceResponse' }),
)

export type ListServicesByNamespaceResponse = v.InferOutput<
  typeof ListServicesByNamespaceResponseSchema
>

export const ListServicesByNamespaceRequestSchema = v.pipe(
  v.object({
    namespace: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The namespace name or full Amazon Resource Name (ARN) of the Cloud Map namespace to list the services in.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
        ),
      ),
    ]),
    nextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The <code>nextToken</code> value that's returned from a <code>ListServicesByNamespace</code> request. It indicates that more results are available to fulfill the request and further calls are needed. If <code>maxResults</code> is returned, it is possible the number of results is less than <code>maxResults</code>.",
          ),
        ),
      ]),
    ),
    maxResults: v.optional(
      v.intersect([
        BoxedIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of service results that <code>ListServicesByNamespace</code> returns in paginated output. When this parameter is used, <code>ListServicesByNamespace</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListServicesByNamespace</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>ListServicesByNamespace</code> returns up to 10 results and a <code>nextToken</code> value if applicable.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListServicesByNamespaceRequest' }),
)

export type ListServicesByNamespaceRequest = v.InferOutput<
  typeof ListServicesByNamespaceRequestSchema
>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tags: v.intersect([
          TagsSchema,
          v.pipe(v.any(), v.description('The tags for the resource.')),
        ]),
      }),
    ),
    v.metadata({ examples: [{ tags: [{ key: 'team', value: 'dev' }] }] }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) that identifies the resource to list the tags for. Currently, the supported resources are Amazon ECS tasks, services, task definitions, clusters, and container instances.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ListTaskDefinitionFamiliesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        families: v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of task definition family names that match the <code>ListTaskDefinitionFamilies</code> request.',
            ),
          ),
        ]),
        nextToken: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>nextToken</code> value to include in a future <code>ListTaskDefinitionFamilies</code> request. When the results of a <code>ListTaskDefinitionFamilies</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({ examples: [{ families: ['hpcc', 'hpcc-c4-8xlarge'] }] }),
  ),
  v.metadata({ ref: 'ListTaskDefinitionFamiliesResponse' }),
)

export type ListTaskDefinitionFamiliesResponse = v.InferOutput<
  typeof ListTaskDefinitionFamiliesResponseSchema
>

export const TaskDefinitionFamilyStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'INACTIVE', 'ALL']),
  v.metadata({ ref: 'TaskDefinitionFamilyStatus' }),
)

export type TaskDefinitionFamilyStatus = v.InferOutput<typeof TaskDefinitionFamilyStatusSchema>

export const ListTaskDefinitionFamiliesRequestSchema = v.pipe(
  v.partial(
    v.object({
      familyPrefix: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The <code>familyPrefix</code> is a string that's used to filter the results of <code>ListTaskDefinitionFamilies</code>. If you specify a <code>familyPrefix</code>, only task definition family names that begin with the <code>familyPrefix</code> string are returned.",
          ),
        ),
      ]),
      status: v.intersect([
        TaskDefinitionFamilyStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The task definition family status to filter the <code>ListTaskDefinitionFamilies</code> results with. By default, both <code>ACTIVE</code> and <code>INACTIVE</code> task definition families are listed. If this parameter is set to <code>ACTIVE</code>, only task definition families that have an <code>ACTIVE</code> task definition revision are returned. If this parameter is set to <code>INACTIVE</code>, only task definition families that do not have any <code>ACTIVE</code> task definition revisions are returned. If you paginate the resulting output, be sure to keep the <code>status</code> value constant in each subsequent request.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The <code>nextToken</code> value returned from a <code>ListTaskDefinitionFamilies</code> request indicating that more results are available to fulfill the request and further calls will be needed. If <code>maxResults</code> was provided, it is possible the number of results to be fewer than <code>maxResults</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
          ),
        ),
      ]),
      maxResults: v.intersect([
        BoxedIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of task definition family results that <code>ListTaskDefinitionFamilies</code> returned in paginated output. When this parameter is used, <code>ListTaskDefinitions</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListTaskDefinitionFamilies</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>ListTaskDefinitionFamilies</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTaskDefinitionFamiliesRequest' }),
)

export type ListTaskDefinitionFamiliesRequest = v.InferOutput<
  typeof ListTaskDefinitionFamiliesRequestSchema
>

export const ListTaskDefinitionsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        taskDefinitionArns: v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of task definition Amazon Resource Name (ARN) entries for the <code>ListTaskDefinitions</code> request.',
            ),
          ),
        ]),
        nextToken: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>nextToken</code> value to include in a future <code>ListTaskDefinitions</code> request. When the results of a <code>ListTaskDefinitions</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ListTaskDefinitionsResponse' }),
)

export type ListTaskDefinitionsResponse = v.InferOutput<typeof ListTaskDefinitionsResponseSchema>

export const SortOrderSchema = v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ ref: 'SortOrder' }))

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const ListTaskDefinitionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      familyPrefix: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full family name to filter the <code>ListTaskDefinitions</code> results with. Specifying a <code>familyPrefix</code> limits the listed task definitions to task definition revisions that belong to that family.',
          ),
        ),
      ]),
      status: v.intersect([
        TaskDefinitionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The task definition status to filter the <code>ListTaskDefinitions</code> results with. By default, only <code>ACTIVE</code> task definitions are listed. By setting this parameter to <code>INACTIVE</code>, you can view task definitions that are <code>INACTIVE</code> as long as an active task or service still references them. If you paginate the resulting output, be sure to keep the <code>status</code> value constant in each subsequent request.',
          ),
        ),
      ]),
      sort: v.intersect([
        SortOrderSchema,
        v.pipe(
          v.any(),
          v.description(
            'The order to sort the results in. Valid values are <code>ASC</code> and <code>DESC</code>. By default, (<code>ASC</code>) task definitions are listed lexicographically by family name and in ascending numerical order by revision so that the newest task definitions in a family are listed last. Setting this parameter to <code>DESC</code> reverses the sort order on family name and revision. This is so that the newest task definitions in a family are listed first.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The <code>nextToken</code> value returned from a <code>ListTaskDefinitions</code> request indicating that more results are available to fulfill the request and further calls will be needed. If <code>maxResults</code> was provided, it is possible the number of results to be fewer than <code>maxResults</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
          ),
        ),
      ]),
      maxResults: v.intersect([
        BoxedIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of task definition results that <code>ListTaskDefinitions</code> returned in paginated output. When this parameter is used, <code>ListTaskDefinitions</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListTaskDefinitions</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>ListTaskDefinitions</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTaskDefinitionsRequest' }),
)

export type ListTaskDefinitionsRequest = v.InferOutput<typeof ListTaskDefinitionsRequestSchema>

export const ListTasksResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        taskArns: v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description('The list of task ARN entries for the <code>ListTasks</code> request.'),
          ),
        ]),
        nextToken: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>nextToken</code> value to include in a future <code>ListTasks</code> request. When the results of a <code>ListTasks</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
      examples: [
        {
          taskArns: [
            'arn:aws:ecs:us-east-1:012345678910:task/0cc43cdb-3bee-4407-9c26-c0e6ea5bee84',
          ],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ListTasksResponse' }),
)

export type ListTasksResponse = v.InferOutput<typeof ListTasksResponseSchema>

export const DesiredStatusSchema = v.pipe(
  v.picklist(['RUNNING', 'PENDING', 'STOPPED']),
  v.metadata({ ref: 'DesiredStatus' }),
)

export type DesiredStatus = v.InferOutput<typeof DesiredStatusSchema>

export const ListTasksRequestSchema = v.pipe(
  v.partial(
    v.object({
      cluster: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The short name or full Amazon Resource Name (ARN) of the cluster to use when filtering the <code>ListTasks</code> results. If you do not specify a cluster, the default cluster is assumed.',
          ),
        ),
      ]),
      containerInstance: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The container instance ID or full ARN of the container instance to use when filtering the <code>ListTasks</code> results. Specifying a <code>containerInstance</code> limits the results to tasks that belong to that container instance.',
          ),
        ),
      ]),
      family: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the task definition family to use when filtering the <code>ListTasks</code> results. Specifying a <code>family</code> limits the results to tasks that belong to that family.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The <code>nextToken</code> value returned from a <code>ListTasks</code> request indicating that more results are available to fulfill the request and further calls will be needed. If <code>maxResults</code> was provided, it's possible the number of results to be fewer than <code>maxResults</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
          ),
        ),
      ]),
      maxResults: v.intersect([
        BoxedIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of task results that <code>ListTasks</code> returned in paginated output. When this parameter is used, <code>ListTasks</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListTasks</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>ListTasks</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
          ),
        ),
      ]),
      startedBy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The <code>startedBy</code> value to filter the task results with. Specifying a <code>startedBy</code> value limits the results to tasks that were started with that value.</p> <p>When you specify <code>startedBy</code> as the filter, it must be the only filter that you use.</p>',
          ),
        ),
      ]),
      serviceName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the service to use when filtering the <code>ListTasks</code> results. Specifying a <code>serviceName</code> limits the results to tasks that belong to that service.',
          ),
        ),
      ]),
      desiredStatus: v.intersect([
        DesiredStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The task desired status to use when filtering the <code>ListTasks</code> results. Specifying a <code>desiredStatus</code> of <code>STOPPED</code> limits the results to tasks that Amazon ECS has set the desired status to <code>STOPPED</code>. This can be useful for debugging tasks that aren't starting properly or have died or finished. The default status filter is <code>RUNNING</code>, which shows tasks that Amazon ECS has set the desired status to <code>RUNNING</code>.</p> <note> <p>Although you can filter results based on a desired status of <code>PENDING</code>, this doesn't return any results. Amazon ECS never sets the desired status of a task to that value (only a task's <code>lastStatus</code> may have a value of <code>PENDING</code>).</p> </note>",
          ),
        ),
      ]),
      launchType: v.intersect([
        LaunchTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The launch type to use when filtering the <code>ListTasks</code> results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTasksRequest' }),
)

export type ListTasksRequest = v.InferOutput<typeof ListTasksRequestSchema>

export const PutAccountSettingResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        setting: v.intersect([
          SettingSchema,
          v.pipe(v.any(), v.description('The current account setting for a resource.')),
        ]),
      }),
    ),
    v.metadata({
      examples: [
        {
          setting: {
            name: 'containerInstanceLongArnFormat',
            value: 'enabled',
            principalArn: 'arn:aws:iam::<aws_account_id>:user/principalName',
          },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'PutAccountSettingResponse' }),
)

export type PutAccountSettingResponse = v.InferOutput<typeof PutAccountSettingResponseSchema>

export const PutAccountSettingRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      SettingNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon ECS resource name for which to modify the account setting. If <code>serviceLongArnFormat</code> is specified, the ARN for your Amazon ECS services is affected. If <code>taskLongArnFormat</code> is specified, the ARN and resource ID for your Amazon ECS tasks is affected. If <code>containerInstanceLongArnFormat</code> is specified, the ARN and resource ID for your Amazon ECS container instances is affected. If <code>awsvpcTrunking</code> is specified, the elastic network interface (ENI) limit for your Amazon ECS container instances is affected. If <code>containerInsights</code> is specified, the default setting for Amazon Web Services CloudWatch Container Insights for your clusters is affected. If <code>fargateFIPSMode</code> is specified, Fargate FIPS 140 compliance is affected. If <code>tagResourceAuthorization</code> is specified, the opt-in option for tagging resources on creation is affected. For information about the opt-in timeline, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-account-settings.html#tag-resources">Tagging authorization timeline</a> in the <i>Amazon ECS Developer Guide</i>.',
        ),
      ),
    ]),
    value: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The account setting value for the specified principal ARN. Accepted values are <code>enabled</code>, <code>disabled</code>, <code>on</code>, and <code>off</code>.',
        ),
      ),
    ]),
    principalArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ARN of the principal, which can be a user, role, or the root user. If you specify the root user, it modifies the account setting for all users, roles, and the root user of the account unless a user or role explicitly overrides these settings. If this field is omitted, the setting is changed only for the authenticated user.</p> <note> <p>Federated users assume the account setting of the root user and can't have explicit account settings set for them.</p> </note>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutAccountSettingRequest' }),
)

export type PutAccountSettingRequest = v.InferOutput<typeof PutAccountSettingRequestSchema>

export const PutAccountSettingDefaultResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        setting: v.intersect([
          SettingSchema,
          v.pipe(v.any(), v.description('The current setting for a resource.')),
        ]),
      }),
    ),
    v.metadata({
      examples: [
        {
          setting: {
            name: 'serviceLongArnFormat',
            value: 'enabled',
            principalArn: 'arn:aws:iam::<aws_account_id>:root',
          },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'PutAccountSettingDefaultResponse' }),
)

export type PutAccountSettingDefaultResponse = v.InferOutput<
  typeof PutAccountSettingDefaultResponseSchema
>

export const PutAccountSettingDefaultRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      SettingNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The resource name for which to modify the account setting. If <code>serviceLongArnFormat</code> is specified, the ARN for your Amazon ECS services is affected. If <code>taskLongArnFormat</code> is specified, the ARN and resource ID for your Amazon ECS tasks is affected. If <code>containerInstanceLongArnFormat</code> is specified, the ARN and resource ID for your Amazon ECS container instances is affected. If <code>awsvpcTrunking</code> is specified, the ENI limit for your Amazon ECS container instances is affected. If <code>containerInsights</code> is specified, the default setting for Amazon Web Services CloudWatch Container Insights for your clusters is affected. If <code>tagResourceAuthorization</code> is specified, the opt-in option for tagging resources on creation is affected. For information about the opt-in timeline, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-account-settings.html#tag-resources">Tagging authorization timeline</a> in the <i>Amazon ECS Developer Guide</i>.</p> <p>When you specify <code>fargateFIPSMode</code> for the <code>name</code> and <code>enabled</code> for the <code>value</code>, Fargate uses FIPS-140 compliant cryptographic algorithms on your tasks. For more information about FIPS-140 compliance with Fargate, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-fips-compliance.html"> Amazon Web Services Fargate Federal Information Processing Standard (FIPS) 140-2 compliance</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
        ),
      ),
    ]),
    value: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The account setting value for the specified principal ARN. Accepted values are <code>enabled</code>, <code>disabled</code>, <code>on</code>, and <code>off</code>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutAccountSettingDefaultRequest' }),
)

export type PutAccountSettingDefaultRequest = v.InferOutput<
  typeof PutAccountSettingDefaultRequestSchema
>

export const PutAttributesResponseSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.intersect([
        AttributesSchema,
        v.pipe(v.any(), v.description('The attributes applied to your resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutAttributesResponse' }),
)

export type PutAttributesResponse = v.InferOutput<typeof PutAttributesResponseSchema>

export const PutAttributesRequestSchema = v.pipe(
  v.object({
    cluster: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The short name or full Amazon Resource Name (ARN) of the cluster that contains the resource to apply attributes. If you do not specify a cluster, the default cluster is assumed.',
          ),
        ),
      ]),
    ),
    attributes: v.intersect([
      AttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The attributes to apply to your resource. You can specify up to 10 custom attributes for each resource. You can specify up to 10 attributes in a single call.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutAttributesRequest' }),
)

export type PutAttributesRequest = v.InferOutput<typeof PutAttributesRequestSchema>

export const AttributeLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AttributeLimitExceededException' }),
)

export type AttributeLimitExceededException = v.InferOutput<
  typeof AttributeLimitExceededExceptionSchema
>

export const PutClusterCapacityProvidersResponseSchema = v.pipe(
  v.partial(
    v.object({
      cluster: v.intersect([
        ClusterSchema,
        v.pipe(v.any(), v.description('Details about the cluster.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutClusterCapacityProvidersResponse' }),
)

export type PutClusterCapacityProvidersResponse = v.InferOutput<
  typeof PutClusterCapacityProvidersResponseSchema
>

export const PutClusterCapacityProvidersRequestSchema = v.pipe(
  v.object({
    cluster: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The short name or full Amazon Resource Name (ARN) of the cluster to modify the capacity provider settings for. If you don't specify a cluster, the default cluster is assumed.",
        ),
      ),
    ]),
    capacityProviders: v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of one or more capacity providers to associate with the cluster.</p> <p>If specifying a capacity provider that uses an Auto Scaling group, the capacity provider must already be created. New capacity providers can be created with the <a>CreateCapacityProvider</a> API operation.</p> <p>To use a Fargate capacity provider, specify either the <code>FARGATE</code> or <code>FARGATE_SPOT</code> capacity providers. The Fargate capacity providers are available to all accounts and only need to be associated with a cluster to be used.</p>',
        ),
      ),
    ]),
    defaultCapacityProviderStrategy: v.intersect([
      CapacityProviderStrategySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The capacity provider strategy to use by default for the cluster.</p> <p>When creating a service or running a task on a cluster, if no capacity provider or launch type is specified then the default capacity provider strategy for the cluster is used.</p> <p>A capacity provider strategy consists of one or more capacity providers along with the <code>base</code> and <code>weight</code> to assign to them. A capacity provider must be associated with the cluster to be used in a capacity provider strategy. The <a>PutClusterCapacityProviders</a> API is used to associate a capacity provider with a cluster. Only capacity providers with an <code>ACTIVE</code> or <code>UPDATING</code> status can be used.</p> <p>If specifying a capacity provider that uses an Auto Scaling group, the capacity provider must already be created. New capacity providers can be created with the <a>CreateCapacityProvider</a> API operation.</p> <p>To use a Fargate capacity provider, specify either the <code>FARGATE</code> or <code>FARGATE_SPOT</code> capacity providers. The Fargate capacity providers are available to all accounts and only need to be associated with a cluster to be used.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutClusterCapacityProvidersRequest' }),
)

export type PutClusterCapacityProvidersRequest = v.InferOutput<
  typeof PutClusterCapacityProvidersRequestSchema
>

export const ResourceInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceInUseException' }),
)

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const RegisterContainerInstanceResponseSchema = v.pipe(
  v.partial(
    v.object({
      containerInstance: v.intersect([
        ContainerInstanceSchema,
        v.pipe(v.any(), v.description('The container instance that was registered.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'RegisterContainerInstanceResponse' }),
)

export type RegisterContainerInstanceResponse = v.InferOutput<
  typeof RegisterContainerInstanceResponseSchema
>

export const PlatformDeviceTypeSchema = v.pipe(
  v.literal('GPU'),
  v.metadata({ ref: 'PlatformDeviceType' }),
)

export type PlatformDeviceType = v.InferOutput<typeof PlatformDeviceTypeSchema>

export const PlatformDeviceSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID for the GPUs on the container instance. The available GPU IDs can also be obtained on the container instance in the <code>/var/lib/ecs/gpu/nvidia_gpu_info.json</code> file.',
          ),
        ),
      ]),
      type: v.intersect([
        PlatformDeviceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The type of device that's available on the container instance. The only supported value is <code>GPU</code>.",
          ),
        ),
      ]),
    }),
    v.description(
      'The devices that are available on the container instance. The only supported device type is a GPU.',
    ),
  ),
  v.metadata({ ref: 'PlatformDevice' }),
)

export type PlatformDevice = v.InferOutput<typeof PlatformDeviceSchema>

export const PlatformDevicesSchema = v.pipe(
  v.array(PlatformDeviceSchema),
  v.metadata({ ref: 'PlatformDevices' }),
)

export type PlatformDevices = v.InferOutput<typeof PlatformDevicesSchema>

export const RegisterContainerInstanceRequestSchema = v.pipe(
  v.partial(
    v.object({
      cluster: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The short name or full Amazon Resource Name (ARN) of the cluster to register your container instance with. If you do not specify a cluster, the default cluster is assumed.',
          ),
        ),
      ]),
      instanceIdentityDocument: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The instance identity document for the EC2 instance to register. This document can be found by running the following command from the instance: <code>curl http://169.254.169.254/latest/dynamic/instance-identity/document/</code> ',
          ),
        ),
      ]),
      instanceIdentityDocumentSignature: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The instance identity document signature for the EC2 instance to register. This signature can be found by running the following command from the instance: <code>curl http://169.254.169.254/latest/dynamic/instance-identity/signature/</code> ',
          ),
        ),
      ]),
      totalResources: v.intersect([
        ResourcesSchema,
        v.pipe(v.any(), v.description('The resources available on the instance.')),
      ]),
      versionInfo: v.intersect([
        VersionInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version information for the Amazon ECS container agent and Docker daemon that runs on the container instance.',
          ),
        ),
      ]),
      containerInstanceArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the container instance (if it was previously registered).'),
        ),
      ]),
      attributes: v.intersect([
        AttributesSchema,
        v.pipe(
          v.any(),
          v.description('The container instance attributes that this container instance supports.'),
        ),
      ]),
      platformDevices: v.intersect([
        PlatformDevicesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The devices that are available on the container instance. The only supported device type is a GPU.',
          ),
        ),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The metadata that you apply to the container instance to help you categorize and organize them. Each tag consists of a key and an optional value. You define both.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'RegisterContainerInstanceRequest' }),
)

export type RegisterContainerInstanceRequest = v.InferOutput<
  typeof RegisterContainerInstanceRequestSchema
>

export const RegisterTaskDefinitionResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        taskDefinition: v.intersect([
          TaskDefinitionSchema,
          v.pipe(v.any(), v.description('The full description of the registered task definition.')),
        ]),
        tags: v.intersect([
          TagsSchema,
          v.pipe(v.any(), v.description('The list of tags associated with the task definition.')),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'RegisterTaskDefinitionResponse' }),
)

export type RegisterTaskDefinitionResponse = v.InferOutput<
  typeof RegisterTaskDefinitionResponseSchema
>

export const RegisterTaskDefinitionRequestSchema = v.pipe(
  v.object({
    family: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'You must specify a <code>family</code> for a task definition. You can use it track multiple versions of the same task definition. The <code>family</code> is used as a name for your task definition. Up to 255 letters (uppercase and lowercase), numbers, underscores, and hyphens are allowed.',
        ),
      ),
    ]),
    taskRoleArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The short name or full Amazon Resource Name (ARN) of the IAM role that containers in this task can assume. All containers in this task are granted the permissions that are specified in this role. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-iam-roles.html">IAM Roles for Tasks</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
          ),
        ),
      ]),
    ),
    executionRoleArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the task execution role that grants the Amazon ECS container agent permission to make Amazon Web Services API calls on your behalf. The task execution IAM role is required depending on the requirements of your task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_execution_IAM_role.html">Amazon ECS task execution IAM role</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
          ),
        ),
      ]),
    ),
    networkMode: v.optional(
      v.intersect([
        NetworkModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Docker networking mode to use for the containers in the task. The valid values are <code>none</code>, <code>bridge</code>, <code>awsvpc</code>, and <code>host</code>. If no network mode is specified, the default is <code>bridge</code>.</p> <p>For Amazon ECS tasks on Fargate, the <code>awsvpc</code> network mode is required. For Amazon ECS tasks on Amazon EC2 Linux instances, any network mode can be used. For Amazon ECS tasks on Amazon EC2 Windows instances, <code>&lt;default&gt;</code> or <code>awsvpc</code> can be used. If the network mode is set to <code>none</code>, you cannot specify port mappings in your container definitions, and the tasks containers do not have external connectivity. The <code>host</code> and <code>awsvpc</code> network modes offer the highest networking performance for containers because they use the EC2 network stack instead of the virtualized network stack provided by the <code>bridge</code> mode.</p> <p>With the <code>host</code> and <code>awsvpc</code> network modes, exposed container ports are mapped directly to the corresponding host port (for the <code>host</code> network mode) or the attached elastic network interface port (for the <code>awsvpc</code> network mode), so you cannot take advantage of dynamic host port mappings. </p> <important> <p>When using the <code>host</code> network mode, you should not run containers using the root user (UID 0). It is considered best practice to use a non-root user.</p> </important> <p>If the network mode is <code>awsvpc</code>, the task is allocated an elastic network interface, and you must specify a <a>NetworkConfiguration</a> value when you create a service or run a task with the task definition. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-networking.html">Task Networking</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>If the network mode is <code>host</code>, you cannot run multiple instantiations of the same task on a single container instance when port mappings are used.</p> <p>For more information, see <a href="https://docs.docker.com/engine/reference/run/#network-settings">Network settings</a> in the <i>Docker run reference</i>.</p>',
          ),
        ),
      ]),
    ),
    containerDefinitions: v.intersect([
      ContainerDefinitionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of container definitions in JSON format that describe the different containers that make up your task.',
        ),
      ),
    ]),
    volumes: v.optional(
      v.intersect([
        VolumeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of volume definitions in JSON format that containers in your task might use.',
          ),
        ),
      ]),
    ),
    placementConstraints: v.optional(
      v.intersect([
        TaskDefinitionPlacementConstraintsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of placement constraint objects to use for the task. You can specify a maximum of 10 constraints for each task. This limit includes constraints in the task definition and those specified at runtime.',
          ),
        ),
      ]),
    ),
    requiresCompatibilities: v.optional(
      v.intersect([
        CompatibilityListSchema,
        v.pipe(
          v.any(),
          v.description(
            "The task launch type that Amazon ECS validates the task definition against. A client exception is returned if the task definition doesn't validate against the compatibilities specified. If no value is specified, the parameter is omitted from the response.",
          ),
        ),
      ]),
    ),
    cpu: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The number of CPU units used by the task. It can be expressed as an integer using CPU units (for example, <code>1024</code>) or as a string using vCPUs (for example, <code>1 vCPU</code> or <code>1 vcpu</code>) in a task definition. String values are converted to an integer indicating the CPU units when the task definition is registered.</p> <note> <p>Task-level CPU and memory parameters are ignored for Windows containers. We recommend specifying container-level resources for Windows containers.</p> </note> <p>If you're using the EC2 launch type, this field is optional. Supported values are between <code>128</code> CPU units (<code>0.125</code> vCPUs) and <code>10240</code> CPU units (<code>10</code> vCPUs). If you do not specify a value, the parameter is ignored.</p> <p>If you're using the Fargate launch type, this field is required and you must use one of the following values, which determines your range of supported values for the <code>memory</code> parameter:</p> <p>The CPU units cannot be less than 1 vCPU when you use Windows containers on Fargate.</p> <ul> <li> <p>256 (.25 vCPU) - Available <code>memory</code> values: 512 (0.5 GB), 1024 (1 GB), 2048 (2 GB)</p> </li> <li> <p>512 (.5 vCPU) - Available <code>memory</code> values: 1024 (1 GB), 2048 (2 GB), 3072 (3 GB), 4096 (4 GB)</p> </li> <li> <p>1024 (1 vCPU) - Available <code>memory</code> values: 2048 (2 GB), 3072 (3 GB), 4096 (4 GB), 5120 (5 GB), 6144 (6 GB), 7168 (7 GB), 8192 (8 GB)</p> </li> <li> <p>2048 (2 vCPU) - Available <code>memory</code> values: 4096 (4 GB) and 16384 (16 GB) in increments of 1024 (1 GB)</p> </li> <li> <p>4096 (4 vCPU) - Available <code>memory</code> values: 8192 (8 GB) and 30720 (30 GB) in increments of 1024 (1 GB)</p> </li> <li> <p>8192 (8 vCPU) - Available <code>memory</code> values: 16 GB and 60 GB in 4 GB increments</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> <li> <p>16384 (16vCPU) - Available <code>memory</code> values: 32GB and 120 GB in 8 GB increments</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    memory: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The amount of memory (in MiB) used by the task. It can be expressed as an integer using MiB (for example ,<code>1024</code>) or as a string using GB (for example, <code>1GB</code> or <code>1 GB</code>) in a task definition. String values are converted to an integer indicating the MiB when the task definition is registered.</p> <note> <p>Task-level CPU and memory parameters are ignored for Windows containers. We recommend specifying container-level resources for Windows containers.</p> </note> <p>If using the EC2 launch type, this field is optional.</p> <p>If using the Fargate launch type, this field is required and you must use one of the following values. This determines your range of supported values for the <code>cpu</code> parameter.</p> <p>The CPU units cannot be less than 1 vCPU when you use Windows containers on Fargate.</p> <ul> <li> <p>512 (0.5 GB), 1024 (1 GB), 2048 (2 GB) - Available <code>cpu</code> values: 256 (.25 vCPU)</p> </li> <li> <p>1024 (1 GB), 2048 (2 GB), 3072 (3 GB), 4096 (4 GB) - Available <code>cpu</code> values: 512 (.5 vCPU)</p> </li> <li> <p>2048 (2 GB), 3072 (3 GB), 4096 (4 GB), 5120 (5 GB), 6144 (6 GB), 7168 (7 GB), 8192 (8 GB) - Available <code>cpu</code> values: 1024 (1 vCPU)</p> </li> <li> <p>Between 4096 (4 GB) and 16384 (16 GB) in increments of 1024 (1 GB) - Available <code>cpu</code> values: 2048 (2 vCPU)</p> </li> <li> <p>Between 8192 (8 GB) and 30720 (30 GB) in increments of 1024 (1 GB) - Available <code>cpu</code> values: 4096 (4 vCPU)</p> </li> <li> <p>Between 16 GB and 60 GB in 4 GB increments - Available <code>cpu</code> values: 8192 (8 vCPU)</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> <li> <p>Between 32GB and 120 GB in 8 GB increments - Available <code>cpu</code> values: 16384 (16 vCPU)</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The metadata that you apply to the task definition to help you categorize and organize them. Each tag consists of a key and an optional value. You define both of them.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    pidMode: v.optional(
      v.intersect([
        PidModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The process namespace to use for the containers in the task. The valid values are <code>host</code> or <code>task</code>. If <code>host</code> is specified, then all containers within the tasks that specified the <code>host</code> PID mode on the same container instance share the same process namespace with the host Amazon EC2 instance. If <code>task</code> is specified, all containers within the specified task share the same process namespace. If no value is specified, the default is a private namespace. For more information, see <a href="https://docs.docker.com/engine/reference/run/#pid-settings---pid">PID settings</a> in the <i>Docker run reference</i>.</p> <p>If the <code>host</code> PID mode is used, be aware that there is a heightened risk of undesired process namespace expose. For more information, see <a href="https://docs.docker.com/engine/security/security/">Docker security</a>.</p> <note> <p>This parameter is not supported for Windows containers or tasks run on Fargate.</p> </note>',
          ),
        ),
      ]),
    ),
    ipcMode: v.optional(
      v.intersect([
        IpcModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The IPC resource namespace to use for the containers in the task. The valid values are <code>host</code>, <code>task</code>, or <code>none</code>. If <code>host</code> is specified, then all containers within the tasks that specified the <code>host</code> IPC mode on the same container instance share the same IPC resources with the host Amazon EC2 instance. If <code>task</code> is specified, all containers within the specified task share the same IPC resources. If <code>none</code> is specified, then IPC resources within the containers of a task are private and not shared with other containers in a task or on the container instance. If no value is specified, then the IPC resource namespace sharing depends on the Docker daemon setting on the container instance. For more information, see <a href="https://docs.docker.com/engine/reference/run/#ipc-settings---ipc">IPC settings</a> in the <i>Docker run reference</i>.</p> <p>If the <code>host</code> IPC mode is used, be aware that there is a heightened risk of undesired IPC namespace expose. For more information, see <a href="https://docs.docker.com/engine/security/security/">Docker security</a>.</p> <p>If you are setting namespaced kernel parameters using <code>systemControls</code> for the containers in the task, the following will apply to your IPC resource namespace. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html">System Controls</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <ul> <li> <p>For tasks that use the <code>host</code> IPC mode, IPC namespace related <code>systemControls</code> are not supported.</p> </li> <li> <p>For tasks that use the <code>task</code> IPC mode, IPC namespace related <code>systemControls</code> will apply to all containers within a task.</p> </li> </ul> <note> <p>This parameter is not supported for Windows containers or tasks run on Fargate.</p> </note>',
          ),
        ),
      ]),
    ),
    proxyConfiguration: v.optional(
      v.intersect([
        ProxyConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The configuration details for the App Mesh proxy.</p> <p>For tasks hosted on Amazon EC2 instances, the container instances require at least version <code>1.26.0</code> of the container agent and at least version <code>1.26.0-1</code> of the <code>ecs-init</code> package to use a proxy configuration. If your container instances are launched from the Amazon ECS-optimized AMI version <code>20190301</code> or later, then they contain the required versions of the container agent and <code>ecs-init</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-ami-versions.html">Amazon ECS-optimized AMI versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    inferenceAccelerators: v.optional(
      v.intersect([
        InferenceAcceleratorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Elastic Inference accelerators to use for the containers in the task.',
          ),
        ),
      ]),
    ),
    ephemeralStorage: v.optional(
      v.intersect([
        EphemeralStorageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The amount of ephemeral storage to allocate for the task. This parameter is used to expand the total amount of ephemeral storage available, beyond the default amount, for tasks hosted on Fargate. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/userguide/using_data_volumes.html">Fargate task storage</a> in the <i>Amazon ECS User Guide for Fargate</i>.</p> <note> <p>For tasks using the Fargate launch type, the task requires the following platforms:</p> <ul> <li> <p>Linux platform version <code>1.4.0</code> or later.</p> </li> <li> <p>Windows platform version <code>1.0.0</code> or later.</p> </li> </ul> </note>',
          ),
        ),
      ]),
    ),
    runtimePlatform: v.optional(
      v.intersect([
        RuntimePlatformSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The operating system that your tasks definitions run on. A platform family is specified only for tasks using the Fargate launch type. </p> <p>When you specify a task definition in a service, this value must match the <code>runtimePlatform</code> value of the service.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'RegisterTaskDefinitionRequest' }),
)

export type RegisterTaskDefinitionRequest = v.InferOutput<
  typeof RegisterTaskDefinitionRequestSchema
>

export const RunTaskResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tasks: v.intersect([
          TasksSchema,
          v.pipe(
            v.any(),
            v.description(
              'A full description of the tasks that were run. The tasks that were successfully placed on your cluster are described here.',
            ),
          ),
        ]),
        failures: v.intersect([
          FailuresSchema,
          v.pipe(v.any(), v.description('Any failures associated with the call.')),
        ]),
      }),
    ),
    v.metadata({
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
              taskDefinitionArn:
                'arn:aws:ecs:us-east-1:<aws_account_id>:task-definition/sleep360:1',
            },
          ],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'RunTaskResponse' }),
)

export type RunTaskResponse = v.InferOutput<typeof RunTaskResponseSchema>

export const RunTaskRequestSchema = v.pipe(
  v.object({
    capacityProviderStrategy: v.optional(
      v.intersect([
        CapacityProviderStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The capacity provider strategy to use for the task.</p> <p>If a <code>capacityProviderStrategy</code> is specified, the <code>launchType</code> parameter must be omitted. If no <code>capacityProviderStrategy</code> or <code>launchType</code> is specified, the <code>defaultCapacityProviderStrategy</code> for the cluster is used.</p> <p>When you use cluster auto scaling, you must specify <code>capacityProviderStrategy</code> and not <code>launchType</code>. </p> <p>A capacity provider strategy may contain a maximum of 6 capacity providers.</p>',
          ),
        ),
      ]),
    ),
    cluster: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The short name or full Amazon Resource Name (ARN) of the cluster to run your task on. If you do not specify a cluster, the default cluster is assumed.',
          ),
        ),
      ]),
    ),
    count: v.optional(
      v.intersect([
        BoxedIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of instantiations of the specified task to place on your cluster. You can specify up to 10 tasks for each call.',
          ),
        ),
      ]),
    ),
    enableECSManagedTags: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether to use Amazon ECS managed tags for the task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-using-tags.html">Tagging Your Amazon ECS Resources</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
          ),
        ),
      ]),
    ),
    enableExecuteCommand: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Determines whether to use the execute command functionality for the containers in this task. If <code>true</code>, this enables execute command functionality on all containers in the task.</p> <p>If <code>true</code>, then the task definition must have a task role, or you must provide one as an override.</p>',
          ),
        ),
      ]),
    ),
    group: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the task group to associate with the task. The default value is the family name of the task definition (for example, <code>family:my-family-name</code>).',
          ),
        ),
      ]),
    ),
    launchType: v.optional(
      v.intersect([
        LaunchTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The infrastructure to run your standalone task on. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html">Amazon ECS launch types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>The <code>FARGATE</code> launch type runs your tasks on Fargate On-Demand infrastructure.</p> <note> <p>Fargate Spot infrastructure is available for use but a capacity provider strategy must be used. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/userguide/fargate-capacity-providers.html">Fargate capacity providers</a> in the <i>Amazon ECS User Guide for Fargate</i>.</p> </note> <p>The <code>EC2</code> launch type runs your tasks on Amazon EC2 instances registered to your cluster.</p> <p>The <code>EXTERNAL</code> launch type runs your tasks on your on-premises server or virtual machine (VM) capacity registered to your cluster.</p> <p>A task can use either a launch type or a capacity provider strategy. If a <code>launchType</code> is specified, the <code>capacityProviderStrategy</code> parameter must be omitted.</p> <p>When you use cluster auto scaling, you must specify <code>capacityProviderStrategy</code> and not <code>launchType</code>. </p>',
          ),
        ),
      ]),
    ),
    networkConfiguration: v.optional(
      v.intersect([
        NetworkConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The network configuration for the task. This parameter is required for task definitions that use the <code>awsvpc</code> network mode to receive their own elastic network interface, and it isn\'t supported for other network modes. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-networking.html">Task networking</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
          ),
        ),
      ]),
    ),
    overrides: v.optional(
      v.intersect([
        TaskOverrideSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A list of container overrides in JSON format that specify the name of a container in the specified task definition and the overrides it should receive. You can override the default command for a container (that's specified in the task definition or Docker image) with a <code>command</code> override. You can also override existing environment variables (that are specified in the task definition or Docker image) on a container or add new environment variables to it with an <code>environment</code> override.</p> <p>A total of 8192 characters are allowed for overrides. This limit includes the JSON formatting characters of the override structure.</p>",
          ),
        ),
      ]),
    ),
    placementConstraints: v.optional(
      v.intersect([
        PlacementConstraintsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of placement constraint objects to use for the task. You can specify up to 10 constraints for each task (including constraints in the task definition and those specified at runtime).',
          ),
        ),
      ]),
    ),
    placementStrategy: v.optional(
      v.intersect([
        PlacementStrategiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The placement strategy objects to use for the task. You can specify a maximum of 5 strategy rules for each task.',
          ),
        ),
      ]),
    ),
    platformVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The platform version the task uses. A platform version is only specified for tasks hosted on Fargate. If one isn\'t specified, the <code>LATEST</code> platform version is used. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate platform versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
          ),
        ),
      ]),
    ),
    propagateTags: v.optional(
      v.intersect([
        PropagateTagsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether to propagate the tags from the task definition to the task. If no value is specified, the tags aren't propagated. Tags can only be propagated to the task during task creation. To add tags to a task after task creation, use the <a>TagResource</a> API action.</p> <note> <p>An error will be received if you specify the <code>SERVICE</code> option when running a task.</p> </note>",
          ),
        ),
      ]),
    ),
    referenceId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reference ID to use for the task. The reference ID can have a maximum length of 1024 characters.',
          ),
        ),
      ]),
    ),
    startedBy: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An optional tag specified when a task is started. For example, if you automatically trigger a task to run a batch process job, you could apply a unique identifier for that job to your task with the <code>startedBy</code> parameter. You can then identify which tasks belong to that job by filtering the results of a <a>ListTasks</a> call with the <code>startedBy</code> value. Up to 36 letters (uppercase and lowercase), numbers, hyphens (-), and underscores (_) are allowed.</p> <p>If a task is started by an Amazon ECS service, then the <code>startedBy</code> parameter contains the deployment ID of the service that starts it.</p>',
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The metadata that you apply to the task to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    taskDefinition: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The <code>family</code> and <code>revision</code> (<code>family:revision</code>) or full ARN of the task definition to run. If a <code>revision</code> isn\'t specified, the latest <code>ACTIVE</code> revision is used.</p> <p>When you create a policy for run-task, you can set the resource to be the latest task definition revision, or a specific revision.</p> <p>The full ARN value must match the value that you specified as the <code>Resource</code> of the principal\'s permissions policy.</p> <p>When you specify the policy resource as the latest task definition version (by setting the <code>Resource</code> in the policy to <code>arn:aws:ecs:us-east-1:111122223333:task-definition/TaskFamilyName</code>), then set this value to <code>arn:aws:ecs:us-east-1:111122223333:task-definition/TaskFamilyName</code>.</p> <p>When you specify the policy resource as a specific task definition version (by setting the <code>Resource</code> in the policy to <code>arn:aws:ecs:us-east-1:111122223333:task-definition/TaskFamilyName:1</code> or <code>arn:aws:ecs:us-east-1:111122223333:task-definition/TaskFamilyName:*</code>), then set this value to <code>arn:aws:ecs:us-east-1:111122223333:task-definition/TaskFamilyName:1</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/security_iam_service-with-iam.html#security_iam_service-with-iam-id-based-policies-resources">Policy Resources for Amazon ECS</a> in the Amazon Elastic Container Service developer Guide.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'RunTaskRequest' }),
)

export type RunTaskRequest = v.InferOutput<typeof RunTaskRequestSchema>

export const BlockedExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'BlockedException' }))

export type BlockedException = v.InferOutput<typeof BlockedExceptionSchema>

export const StartTaskResponseSchema = v.pipe(
  v.partial(
    v.object({
      tasks: v.intersect([
        TasksSchema,
        v.pipe(
          v.any(),
          v.description(
            'A full description of the tasks that were started. Each task that was successfully placed on your container instances is described.',
          ),
        ),
      ]),
      failures: v.intersect([
        FailuresSchema,
        v.pipe(v.any(), v.description('Any failures associated with the call.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartTaskResponse' }),
)

export type StartTaskResponse = v.InferOutput<typeof StartTaskResponseSchema>

export const StartTaskRequestSchema = v.pipe(
  v.object({
    cluster: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The short name or full Amazon Resource Name (ARN) of the cluster where to start your task. If you do not specify a cluster, the default cluster is assumed.',
          ),
        ),
      ]),
    ),
    containerInstances: v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The container instance IDs or full ARN entries for the container instances where you would like to place your task. You can specify up to 10 container instances.',
        ),
      ),
    ]),
    enableECSManagedTags: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether to use Amazon ECS managed tags for the task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-using-tags.html">Tagging Your Amazon ECS Resources</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
          ),
        ),
      ]),
    ),
    enableExecuteCommand: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether or not the execute command functionality is turned on for the task. If <code>true</code>, this turns on the execute command functionality on all containers in the task.',
          ),
        ),
      ]),
    ),
    group: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the task group to associate with the task. The default value is the family name of the task definition (for example, family:my-family-name).',
          ),
        ),
      ]),
    ),
    networkConfiguration: v.optional(
      v.intersect([
        NetworkConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The VPC subnet and security group configuration for tasks that receive their own elastic network interface by using the <code>awsvpc</code> networking mode.',
          ),
        ),
      ]),
    ),
    overrides: v.optional(
      v.intersect([
        TaskOverrideSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A list of container overrides in JSON format that specify the name of a container in the specified task definition and the overrides it receives. You can override the default command for a container (that's specified in the task definition or Docker image) with a <code>command</code> override. You can also override existing environment variables (that are specified in the task definition or Docker image) on a container or add new environment variables to it with an <code>environment</code> override.</p> <note> <p>A total of 8192 characters are allowed for overrides. This limit includes the JSON formatting characters of the override structure.</p> </note>",
          ),
        ),
      ]),
    ),
    propagateTags: v.optional(
      v.intersect([
        PropagateTagsSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether to propagate the tags from the task definition or the service to the task. If no value is specified, the tags aren't propagated.",
          ),
        ),
      ]),
    ),
    referenceId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The reference ID to use for the task.')),
      ]),
    ),
    startedBy: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An optional tag specified when a task is started. For example, if you automatically trigger a task to run a batch process job, you could apply a unique identifier for that job to your task with the <code>startedBy</code> parameter. You can then identify which tasks belong to that job by filtering the results of a <a>ListTasks</a> call with the <code>startedBy</code> value. Up to 36 letters (uppercase and lowercase), numbers, hyphens (-), and underscores (_) are allowed.</p> <p>If a task is started by an Amazon ECS service, the <code>startedBy</code> parameter contains the deployment ID of the service that starts it.</p>',
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The metadata that you apply to the task to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    taskDefinition: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The <code>family</code> and <code>revision</code> (<code>family:revision</code>) or full ARN of the task definition to start. If a <code>revision</code> isn't specified, the latest <code>ACTIVE</code> revision is used.",
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'StartTaskRequest' }),
)

export type StartTaskRequest = v.InferOutput<typeof StartTaskRequestSchema>

export const StopTaskResponseSchema = v.pipe(
  v.partial(
    v.object({
      task: v.intersect([TaskSchema, v.pipe(v.any(), v.description('The task that was stopped.'))]),
    }),
  ),
  v.metadata({ ref: 'StopTaskResponse' }),
)

export type StopTaskResponse = v.InferOutput<typeof StopTaskResponseSchema>

export const StopTaskRequestSchema = v.pipe(
  v.object({
    cluster: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the task to stop. If you do not specify a cluster, the default cluster is assumed.',
          ),
        ),
      ]),
    ),
    task: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The task ID of the task to stop.')),
    ]),
    reason: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "An optional message specified when a task is stopped. For example, if you're using a custom scheduler, you can use this parameter to specify the reason for stopping the task here, and the message appears in subsequent <a>DescribeTasks</a> API operations on this task. Up to 255 characters are allowed in this message.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StopTaskRequest' }),
)

export type StopTaskRequest = v.InferOutput<typeof StopTaskRequestSchema>

export const SubmitAttachmentStateChangesResponseSchema = v.pipe(
  v.partial(
    v.object({
      acknowledgment: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Acknowledgement of the state change.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'SubmitAttachmentStateChangesResponse' }),
)

export type SubmitAttachmentStateChangesResponse = v.InferOutput<
  typeof SubmitAttachmentStateChangesResponseSchema
>

export const AttachmentStateChangeSchema = v.pipe(
  v.pipe(
    v.object({
      attachmentArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the attachment.')),
      ]),
      status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the attachment.')),
      ]),
    }),
    v.description('An object representing a change in state for a task attachment.'),
  ),
  v.metadata({ ref: 'AttachmentStateChange' }),
)

export type AttachmentStateChange = v.InferOutput<typeof AttachmentStateChangeSchema>

export const AttachmentStateChangesSchema = v.pipe(
  v.array(AttachmentStateChangeSchema),
  v.metadata({ ref: 'AttachmentStateChanges' }),
)

export type AttachmentStateChanges = v.InferOutput<typeof AttachmentStateChangesSchema>

export const SubmitAttachmentStateChangesRequestSchema = v.pipe(
  v.object({
    cluster: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The short name or full ARN of the cluster that hosts the container instance the attachment belongs to.',
          ),
        ),
      ]),
    ),
    attachments: v.intersect([
      AttachmentStateChangesSchema,
      v.pipe(v.any(), v.description('Any attachments associated with the state change request.')),
    ]),
  }),
  v.metadata({ ref: 'SubmitAttachmentStateChangesRequest' }),
)

export type SubmitAttachmentStateChangesRequest = v.InferOutput<
  typeof SubmitAttachmentStateChangesRequestSchema
>

export const SubmitContainerStateChangeResponseSchema = v.pipe(
  v.partial(
    v.object({
      acknowledgment: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Acknowledgement of the state change.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'SubmitContainerStateChangeResponse' }),
)

export type SubmitContainerStateChangeResponse = v.InferOutput<
  typeof SubmitContainerStateChangeResponseSchema
>

export const SubmitContainerStateChangeRequestSchema = v.pipe(
  v.partial(
    v.object({
      cluster: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The short name or full ARN of the cluster that hosts the container.'),
        ),
      ]),
      task: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The task ID or full Amazon Resource Name (ARN) of the task that hosts the container.',
          ),
        ),
      ]),
      containerName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the container.')),
      ]),
      runtimeId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the Docker container.')),
      ]),
      status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the state change request.')),
      ]),
      exitCode: v.intersect([
        BoxedIntegerSchema,
        v.pipe(
          v.any(),
          v.description("The exit code that's returned for the state change request."),
        ),
      ]),
      reason: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The reason for the state change request.')),
      ]),
      networkBindings: v.intersect([
        NetworkBindingsSchema,
        v.pipe(v.any(), v.description('The network bindings of the container.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'SubmitContainerStateChangeRequest' }),
)

export type SubmitContainerStateChangeRequest = v.InferOutput<
  typeof SubmitContainerStateChangeRequestSchema
>

export const SubmitTaskStateChangeResponseSchema = v.pipe(
  v.partial(
    v.object({
      acknowledgment: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Acknowledgement of the state change.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'SubmitTaskStateChangeResponse' }),
)

export type SubmitTaskStateChangeResponse = v.InferOutput<
  typeof SubmitTaskStateChangeResponseSchema
>

export const ContainerStateChangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        containerName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the container.')),
        ]),
        imageDigest: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The container image SHA 256 digest.')),
        ]),
        runtimeId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the Docker container.')),
        ]),
        exitCode: v.intersect([
          BoxedIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The exit code for the container, if the state change is a result of the container exiting.',
            ),
          ),
        ]),
        networkBindings: v.intersect([
          NetworkBindingsSchema,
          v.pipe(
            v.any(),
            v.description('Any network bindings that are associated with the container.'),
          ),
        ]),
        reason: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The reason for the state change.')),
        ]),
        status: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The status of the container.')),
        ]),
      }),
    ),
    v.description('An object that represents a change in state for a container.'),
  ),
  v.metadata({ ref: 'ContainerStateChange' }),
)

export type ContainerStateChange = v.InferOutput<typeof ContainerStateChangeSchema>

export const ContainerStateChangesSchema = v.pipe(
  v.array(ContainerStateChangeSchema),
  v.metadata({ ref: 'ContainerStateChanges' }),
)

export type ContainerStateChanges = v.InferOutput<typeof ContainerStateChangesSchema>

export const ManagedAgentStateChangeSchema = v.pipe(
  v.pipe(
    v.object({
      containerName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description("The name of the container that's associated with the managed agent."),
        ),
      ]),
      managedAgentName: v.intersect([
        ManagedAgentNameSchema,
        v.pipe(v.any(), v.description('The name of the managed agent.')),
      ]),
      status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the managed agent.')),
      ]),
      reason: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The reason for the status of the managed agent.')),
        ]),
      ),
    }),
    v.description('An object representing a change in state for a managed agent.'),
  ),
  v.metadata({ ref: 'ManagedAgentStateChange' }),
)

export type ManagedAgentStateChange = v.InferOutput<typeof ManagedAgentStateChangeSchema>

export const ManagedAgentStateChangesSchema = v.pipe(
  v.array(ManagedAgentStateChangeSchema),
  v.metadata({ ref: 'ManagedAgentStateChanges' }),
)

export type ManagedAgentStateChanges = v.InferOutput<typeof ManagedAgentStateChangesSchema>

export const SubmitTaskStateChangeRequestSchema = v.pipe(
  v.partial(
    v.object({
      cluster: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the task.',
          ),
        ),
      ]),
      task: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The task ID or full ARN of the task in the state change request.'),
        ),
      ]),
      status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the state change request.')),
      ]),
      reason: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The reason for the state change request.')),
      ]),
      containers: v.intersect([
        ContainerStateChangesSchema,
        v.pipe(
          v.any(),
          v.description("Any containers that's associated with the state change request."),
        ),
      ]),
      attachments: v.intersect([
        AttachmentStateChangesSchema,
        v.pipe(v.any(), v.description('Any attachments associated with the state change request.')),
      ]),
      managedAgents: v.intersect([
        ManagedAgentStateChangesSchema,
        v.pipe(
          v.any(),
          v.description("The details for the managed agent that's associated with the task."),
        ),
      ]),
      pullStartedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The Unix timestamp for the time when the container image pull started.'),
        ),
      ]),
      pullStoppedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The Unix timestamp for the time when the container image pull completed.'),
        ),
      ]),
      executionStoppedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The Unix timestamp for the time when the task execution stopped.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SubmitTaskStateChangeRequest' }),
)

export type SubmitTaskStateChangeRequest = v.InferOutput<typeof SubmitTaskStateChangeRequestSchema>

export const TagResourceResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.metadata({ examples: [{}] })),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource to add tags to. Currently, the supported resources are Amazon ECS capacity providers, tasks, services, task definitions, clusters, and container instances.',
        ),
      ),
    ]),
    tags: v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The tags to add to the resource. A tag is an array of key-value pairs.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.metadata({ examples: [{}] })),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeysSchema = v.pipe(v.array(TagKeySchema), v.metadata({ ref: 'TagKeys' }))

export type TagKeys = v.InferOutput<typeof TagKeysSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource to delete tags from. Currently, the supported resources are Amazon ECS capacity providers, tasks, services, task definitions, clusters, and container instances.',
        ),
      ),
    ]),
    tagKeys: v.intersect([
      TagKeysSchema,
      v.pipe(v.any(), v.description('The keys of the tags to be removed.')),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateCapacityProviderResponseSchema = v.pipe(
  v.partial(
    v.object({
      capacityProvider: v.intersect([
        CapacityProviderSchema,
        v.pipe(v.any(), v.description('Details about the capacity provider.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateCapacityProviderResponse' }),
)

export type UpdateCapacityProviderResponse = v.InferOutput<
  typeof UpdateCapacityProviderResponseSchema
>

export const AutoScalingGroupProviderUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        managedScaling: v.intersect([
          ManagedScalingSchema,
          v.pipe(
            v.any(),
            v.description(
              'The managed scaling settings for the Auto Scaling group capacity provider.',
            ),
          ),
        ]),
        managedTerminationProtection: v.intersect([
          ManagedTerminationProtectionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The managed termination protection setting to use for the Auto Scaling group capacity provider. This determines whether the Auto Scaling group has managed termination protection.</p> <important> <p>When using managed termination protection, managed scaling must also be used otherwise managed termination protection doesn\'t work.</p> </important> <p>When managed termination protection is on, Amazon ECS prevents the Amazon EC2 instances in an Auto Scaling group that contain tasks from being terminated during a scale-in action. The Auto Scaling group and each instance in the Auto Scaling group must have instance protection from scale-in actions on. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-instance-termination.html#instance-protection">Instance Protection</a> in the <i>Auto Scaling User Guide</i>.</p> <p>When managed termination protection is off, your Amazon EC2 instances aren\'t protected from termination when the Auto Scaling group scales in.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('The details of the Auto Scaling group capacity provider to update.'),
  ),
  v.metadata({ ref: 'AutoScalingGroupProviderUpdate' }),
)

export type AutoScalingGroupProviderUpdate = v.InferOutput<
  typeof AutoScalingGroupProviderUpdateSchema
>

export const UpdateCapacityProviderRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the capacity provider to update.')),
    ]),
    autoScalingGroupProvider: v.intersect([
      AutoScalingGroupProviderUpdateSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that represent the parameters to update for the Auto Scaling group capacity provider.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateCapacityProviderRequest' }),
)

export type UpdateCapacityProviderRequest = v.InferOutput<
  typeof UpdateCapacityProviderRequestSchema
>

export const UpdateClusterResponseSchema = v.pipe(
  v.partial(
    v.object({
      cluster: v.intersect([
        ClusterSchema,
        v.pipe(v.any(), v.description('Details about the cluster.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateClusterResponse' }),
)

export type UpdateClusterResponse = v.InferOutput<typeof UpdateClusterResponseSchema>

export const UpdateClusterRequestSchema = v.pipe(
  v.object({
    cluster: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the cluster to modify the settings for.')),
    ]),
    settings: v.optional(
      v.intersect([
        ClusterSettingsSchema,
        v.pipe(v.any(), v.description('The cluster settings for your cluster.')),
      ]),
    ),
    configuration: v.optional(
      v.intersect([
        ClusterConfigurationSchema,
        v.pipe(v.any(), v.description('The execute command configuration for the cluster.')),
      ]),
    ),
    serviceConnectDefaults: v.optional(
      v.intersect([
        ClusterServiceConnectDefaultsRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Use this parameter to set a default Service Connect namespace. After you set a default Service Connect namespace, any new services with Service Connect turned on that are created in the cluster are added as client services in the namespace. This setting only applies to new services that set the <code>enabled</code> parameter to <code>true</code> in the <code>ServiceConnectConfiguration</code>. You can set the namespace of each service individually in the <code>ServiceConnectConfiguration</code> to override this default parameter.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateClusterRequest' }),
)

export type UpdateClusterRequest = v.InferOutput<typeof UpdateClusterRequestSchema>

export const UpdateClusterSettingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      cluster: v.intersect([
        ClusterSchema,
        v.pipe(v.any(), v.description('Details about the cluster')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateClusterSettingsResponse' }),
)

export type UpdateClusterSettingsResponse = v.InferOutput<
  typeof UpdateClusterSettingsResponseSchema
>

export const UpdateClusterSettingsRequestSchema = v.pipe(
  v.object({
    cluster: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the cluster to modify the settings for.')),
    ]),
    settings: v.intersect([
      ClusterSettingsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The setting to use by default for a cluster. This parameter is used to turn on CloudWatch Container Insights for a cluster. If this value is specified, it overrides the <code>containerInsights</code> value set with <a>PutAccountSetting</a> or <a>PutAccountSettingDefault</a>.</p> <important> <p>Currently, if you delete an existing cluster that does not have Container Insights turned on, and then create a new cluster with the same name with Container Insights tuned on, Container Insights will not actually be turned on. If you want to preserve the same name for your existing cluster and turn on Container Insights, you must wait 7 days before you can re-create it.</p> </important>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateClusterSettingsRequest' }),
)

export type UpdateClusterSettingsRequest = v.InferOutput<typeof UpdateClusterSettingsRequestSchema>

export const UpdateContainerAgentResponseSchema = v.pipe(
  v.partial(
    v.object({
      containerInstance: v.intersect([
        ContainerInstanceSchema,
        v.pipe(
          v.any(),
          v.description('The container instance that the container agent was updated for.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateContainerAgentResponse' }),
)

export type UpdateContainerAgentResponse = v.InferOutput<typeof UpdateContainerAgentResponseSchema>

export const UpdateContainerAgentRequestSchema = v.pipe(
  v.object({
    cluster: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The short name or full Amazon Resource Name (ARN) of the cluster that your container instance is running on. If you do not specify a cluster, the default cluster is assumed.',
          ),
        ),
      ]),
    ),
    containerInstance: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The container instance ID or full ARN entries for the container instance where you would like to update the Amazon ECS container agent.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateContainerAgentRequest' }),
)

export type UpdateContainerAgentRequest = v.InferOutput<typeof UpdateContainerAgentRequestSchema>

export const NoUpdateAvailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoUpdateAvailableException' }),
)

export type NoUpdateAvailableException = v.InferOutput<typeof NoUpdateAvailableExceptionSchema>

export const MissingVersionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MissingVersionException' }),
)

export type MissingVersionException = v.InferOutput<typeof MissingVersionExceptionSchema>

export const UpdateContainerInstancesStateResponseSchema = v.pipe(
  v.partial(
    v.object({
      containerInstances: v.intersect([
        ContainerInstancesSchema,
        v.pipe(v.any(), v.description('The list of container instances.')),
      ]),
      failures: v.intersect([
        FailuresSchema,
        v.pipe(v.any(), v.description('Any failures associated with the call.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateContainerInstancesStateResponse' }),
)

export type UpdateContainerInstancesStateResponse = v.InferOutput<
  typeof UpdateContainerInstancesStateResponseSchema
>

export const UpdateContainerInstancesStateRequestSchema = v.pipe(
  v.object({
    cluster: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the container instance to update. If you do not specify a cluster, the default cluster is assumed.',
          ),
        ),
      ]),
    ),
    containerInstances: v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description('A list of up to 10 container instance IDs or full ARN entries.'),
      ),
    ]),
    status: v.intersect([
      ContainerInstanceStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "The container instance state to update the container instance with. The only valid values for this action are <code>ACTIVE</code> and <code>DRAINING</code>. A container instance can only be updated to <code>DRAINING</code> status once it has reached an <code>ACTIVE</code> state. If a container instance is in <code>REGISTERING</code>, <code>DEREGISTERING</code>, or <code>REGISTRATION_FAILED</code> state you can describe the container instance but can't update the container instance state.",
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateContainerInstancesStateRequest' }),
)

export type UpdateContainerInstancesStateRequest = v.InferOutput<
  typeof UpdateContainerInstancesStateRequestSchema
>

export const UpdateServiceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        service: v.intersect([
          ServiceSchema,
          v.pipe(
            v.any(),
            v.description('The full description of your service following the update call.'),
          ),
        ]),
      }),
    ),
    v.metadata({ examples: [{}] }),
  ),
  v.metadata({ ref: 'UpdateServiceResponse' }),
)

export type UpdateServiceResponse = v.InferOutput<typeof UpdateServiceResponseSchema>

export const UpdateServiceRequestSchema = v.pipe(
  v.object({
    cluster: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The short name or full Amazon Resource Name (ARN) of the cluster that your service runs on. If you do not specify a cluster, the default cluster is assumed.',
          ),
        ),
      ]),
    ),
    service: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the service to update.')),
    ]),
    desiredCount: v.optional(
      v.intersect([
        BoxedIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of instantiations of the task to place and keep running in your service.',
          ),
        ),
      ]),
    ),
    taskDefinition: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>family</code> and <code>revision</code> (<code>family:revision</code>) or full ARN of the task definition to run in your service. If a <code>revision</code> is not specified, the latest <code>ACTIVE</code> revision is used. If you modify the task definition with <code>UpdateService</code>, Amazon ECS spawns a task with the new version of the task definition and then stops an old task after the new version is running.',
          ),
        ),
      ]),
    ),
    capacityProviderStrategy: v.optional(
      v.intersect([
        CapacityProviderStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The capacity provider strategy to update the service to use.</p> <p>if the service uses the default capacity provider strategy for the cluster, the service can be updated to use one or more capacity providers as opposed to the default capacity provider strategy. However, when a service is using a capacity provider strategy that's not the default capacity provider strategy, the service can't be updated to use the cluster's default capacity provider strategy.</p> <p>A capacity provider strategy consists of one or more capacity providers along with the <code>base</code> and <code>weight</code> to assign to them. A capacity provider must be associated with the cluster to be used in a capacity provider strategy. The <a>PutClusterCapacityProviders</a> API is used to associate a capacity provider with a cluster. Only capacity providers with an <code>ACTIVE</code> or <code>UPDATING</code> status can be used.</p> <p>If specifying a capacity provider that uses an Auto Scaling group, the capacity provider must already be created. New capacity providers can be created with the <a>CreateCapacityProvider</a> API operation.</p> <p>To use a Fargate capacity provider, specify either the <code>FARGATE</code> or <code>FARGATE_SPOT</code> capacity providers. The Fargate capacity providers are available to all accounts and only need to be associated with a cluster to be used.</p> <p>The <a>PutClusterCapacityProviders</a> API operation is used to update the list of available capacity providers for a cluster after the cluster is created.</p> <p/>",
          ),
        ),
      ]),
    ),
    deploymentConfiguration: v.optional(
      v.intersect([
        DeploymentConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional deployment parameters that control how many tasks run during the deployment and the ordering of stopping and starting tasks.',
          ),
        ),
      ]),
    ),
    networkConfiguration: v.optional(
      v.intersect([
        NetworkConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('An object representing the network configuration for the service.'),
        ),
      ]),
    ),
    placementConstraints: v.optional(
      v.intersect([
        PlacementConstraintsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of task placement constraint objects to update the service to use. If no value is specified, the existing placement constraints for the service will remain unchanged. If this value is specified, it will override any existing placement constraints defined for the service. To remove all existing placement constraints, specify an empty array.</p> <p>You can specify a maximum of 10 constraints for each task. This limit includes constraints in the task definition and those specified at runtime.</p>',
          ),
        ),
      ]),
    ),
    placementStrategy: v.optional(
      v.intersect([
        PlacementStrategiesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The task placement strategy objects to update the service to use. If no value is specified, the existing placement strategy for the service will remain unchanged. If this value is specified, it will override the existing placement strategy defined for the service. To remove an existing placement strategy, specify an empty object.</p> <p>You can specify a maximum of five strategy rules for each service.</p>',
          ),
        ),
      ]),
    ),
    platformVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The platform version that your tasks in the service run on. A platform version is only specified for tasks using the Fargate launch type. If a platform version is not specified, the <code>LATEST</code> platform version is used. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate Platform Versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
          ),
        ),
      ]),
    ),
    forceNewDeployment: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Determines whether to force a new deployment of the service. By default, deployments aren't forced. You can use this option to start a new deployment with no service definition changes. For example, you can update a service's tasks to use a newer Docker image with the same image/tag combination (<code>my_image:latest</code>) or to roll Fargate tasks onto a newer platform version.",
          ),
        ),
      ]),
    ),
    healthCheckGracePeriodSeconds: v.optional(
      v.intersect([
        BoxedIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "The period of time, in seconds, that the Amazon ECS service scheduler ignores unhealthy Elastic Load Balancing target health checks after a task has first started. This is only valid if your service is configured to use a load balancer. If your service's tasks take a while to start and respond to Elastic Load Balancing health checks, you can specify a health check grace period of up to 2,147,483,647 seconds. During that time, the Amazon ECS service scheduler ignores the Elastic Load Balancing health check status. This grace period can prevent the ECS service scheduler from marking tasks as unhealthy and stopping them before they have time to come up.",
          ),
        ),
      ]),
    ),
    enableExecuteCommand: v.optional(
      v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If <code>true</code>, this enables execute command functionality on all task containers.</p> <p>If you do not want to override the value that was set when the service was created, you can set this to <code>null</code> when performing this action.</p>',
          ),
        ),
      ]),
    ),
    enableECSManagedTags: v.optional(
      v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Determines whether to turn on Amazon ECS managed tags for the tasks in the service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-using-tags.html">Tagging Your Amazon ECS Resources</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>Only tasks launched after the update will reflect the update. To update the tags on all tasks, set <code>forceNewDeployment</code> to <code>true</code>, so that Amazon ECS starts new tasks with the updated tags.</p>',
          ),
        ),
      ]),
    ),
    loadBalancers: v.optional(
      v.intersect([
        LoadBalancersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of Elastic Load Balancing load balancer objects. It contains the load balancer name, the container name, and the container port to access from the load balancer. The container name is as it appears in a container definition.</p> <p>When you add, update, or remove a load balancer configuration, Amazon ECS starts new tasks with the updated Elastic Load Balancing configuration, and then stops the old tasks when the new tasks are running.</p> <p>For services that use rolling updates, you can add, update, or remove Elastic Load Balancing target groups. You can update from a single target group to multiple target groups and from multiple target groups to a single target group.</p> <p>For services that use blue/green deployments, you can update Elastic Load Balancing target groups by using <code> <a href="https://docs.aws.amazon.com/codedeploy/latest/APIReference/API_CreateDeployment.html">CreateDeployment</a> </code> through CodeDeploy. Note that multiple target groups are not supported for blue/green deployments. For more information see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/register-multiple-targetgroups.html">Register multiple target groups with a service</a> in the <i>Amazon Elastic Container Service Developer Guide</i>. </p> <p>For services that use the external deployment controller, you can add, update, or remove load balancers by using <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_CreateTaskSet.html">CreateTaskSet</a>. Note that multiple target groups are not supported for external deployments. For more information see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/register-multiple-targetgroups.html">Register multiple target groups with a service</a> in the <i>Amazon Elastic Container Service Developer Guide</i>. </p> <p>You can remove existing <code>loadBalancers</code> by passing an empty list.</p>',
          ),
        ),
      ]),
    ),
    propagateTags: v.optional(
      v.intersect([
        PropagateTagsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Determines whether to propagate the tags from the task definition or the service to the task. If no value is specified, the tags aren't propagated.</p> <p>Only tasks launched after the update will reflect the update. To update the tags on all tasks, set <code>forceNewDeployment</code> to <code>true</code>, so that Amazon ECS starts new tasks with the updated tags.</p>",
          ),
        ),
      ]),
    ),
    serviceRegistries: v.optional(
      v.intersect([
        ServiceRegistriesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The details for the service discovery registries to assign to this service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-discovery.html">Service Discovery</a>.</p> <p>When you add, update, or remove the service registries configuration, Amazon ECS starts new tasks with the updated service registries configuration, and then stops the old tasks when the new tasks are running.</p> <p>You can remove existing <code>serviceRegistries</code> by passing an empty list.</p>',
          ),
        ),
      ]),
    ),
    serviceConnectConfiguration: v.optional(
      v.intersect([
        ServiceConnectConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The configuration for this service to discover and connect to services, and be discovered by, and connected from, other services within a namespace.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateServiceRequest' }),
)

export type UpdateServiceRequest = v.InferOutput<typeof UpdateServiceRequestSchema>

export const UpdateServicePrimaryTaskSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      taskSet: v.intersect([
        TaskSetSchema,
        v.pipe(v.any(), v.description('The details about the task set.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateServicePrimaryTaskSetResponse' }),
)

export type UpdateServicePrimaryTaskSetResponse = v.InferOutput<
  typeof UpdateServicePrimaryTaskSetResponseSchema
>

export const UpdateServicePrimaryTaskSetRequestSchema = v.pipe(
  v.object({
    cluster: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service that the task set exists in.',
        ),
      ),
    ]),
    service: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The short name or full Amazon Resource Name (ARN) of the service that the task set exists in.',
        ),
      ),
    ]),
    primaryTaskSet: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The short name or full Amazon Resource Name (ARN) of the task set to set as the primary task set in the deployment.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateServicePrimaryTaskSetRequest' }),
)

export type UpdateServicePrimaryTaskSetRequest = v.InferOutput<
  typeof UpdateServicePrimaryTaskSetRequestSchema
>

export const UpdateTaskProtectionResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        protectedTasks: v.intersect([
          ProtectedTasksSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of tasks with the following information.</p> <ul> <li> <p> <code>taskArn</code>: The task ARN.</p> </li> <li> <p> <code>protectionEnabled</code>: The protection status of the task. If scale-in protection is turned on for a task, the value is <code>true</code>. Otherwise, it is <code>false</code>.</p> </li> <li> <p> <code>expirationDate</code>: The epoch time when protection for the task will expire.</p> </li> </ul>',
            ),
          ),
        ]),
        failures: v.intersect([
          FailuresSchema,
          v.pipe(v.any(), v.description('Any failures associated with the call.')),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'UpdateTaskProtectionResponse' }),
)

export type UpdateTaskProtectionResponse = v.InferOutput<typeof UpdateTaskProtectionResponseSchema>

export const UpdateTaskProtectionRequestSchema = v.pipe(
  v.object({
    cluster: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service that the task sets exist in.',
        ),
      ),
    ]),
    tasks: v.intersect([
      StringListSchema,
      v.pipe(v.any(), v.description('A list of up to 10 task IDs or full ARN entries.')),
    ]),
    protectionEnabled: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specify <code>true</code> to mark a task for protection and <code>false</code> to unset protection, making it eligible for termination.',
        ),
      ),
    ]),
    expiresInMinutes: v.optional(
      v.intersect([
        BoxedIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If you set <code>protectionEnabled</code> to <code>true</code>, you can specify the duration for task protection in minutes. You can specify a value from 1 minute to up to 2,880 minutes (48 hours). During this time, your task will not be terminated by scale-in events from Service Auto Scaling or deployments. After this time period lapses, <code>protectionEnabled</code> will be reset to <code>false</code>.</p> <p>If you don’t specify the time, then the task is automatically protected for 120 minutes (2 hours).</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateTaskProtectionRequest' }),
)

export type UpdateTaskProtectionRequest = v.InferOutput<typeof UpdateTaskProtectionRequestSchema>

export const UpdateTaskSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      taskSet: v.intersect([
        TaskSetSchema,
        v.pipe(v.any(), v.description('Details about the task set.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateTaskSetResponse' }),
)

export type UpdateTaskSetResponse = v.InferOutput<typeof UpdateTaskSetResponseSchema>

export const UpdateTaskSetRequestSchema = v.pipe(
  v.object({
    cluster: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service that the task set is found in.',
        ),
      ),
    ]),
    service: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The short name or full Amazon Resource Name (ARN) of the service that the task set is found in.',
        ),
      ),
    ]),
    taskSet: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The short name or full Amazon Resource Name (ARN) of the task set to update.',
        ),
      ),
    ]),
    scale: v.intersect([
      ScaleSchema,
      v.pipe(
        v.any(),
        v.description(
          'A floating-point percentage of the desired number of tasks to place and keep running in the task set.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateTaskSetRequest' }),
)

export type UpdateTaskSetRequest = v.InferOutput<typeof UpdateTaskSetRequestSchema>

export const ProxyConfigurationPropertiesSchema = v.pipe(
  v.array(KeyValuePairSchema),
  v.metadata({ ref: 'ProxyConfigurationProperties' }),
)

export type ProxyConfigurationProperties = v.InferOutput<typeof ProxyConfigurationPropertiesSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
