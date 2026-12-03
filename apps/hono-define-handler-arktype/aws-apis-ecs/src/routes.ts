import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const CapacityProviderStatusSchema = type("'ACTIVE' | 'INACTIVE'")

export type CapacityProviderStatus = typeof CapacityProviderStatusSchema.infer

export const ManagedScalingStatusSchema = type("'ENABLED' | 'DISABLED'")

export type ManagedScalingStatus = typeof ManagedScalingStatusSchema.infer

export const ManagedScalingTargetCapacitySchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type ManagedScalingTargetCapacity = typeof ManagedScalingTargetCapacitySchema.infer

export const ManagedScalingStepSizeSchema = type('number.integer >= 1 & number.integer <= 10000')

export type ManagedScalingStepSize = typeof ManagedScalingStepSizeSchema.infer

export const ManagedScalingInstanceWarmupPeriodSchema = type(
  'number.integer >= 0 & number.integer <= 10000',
)

export type ManagedScalingInstanceWarmupPeriod =
  typeof ManagedScalingInstanceWarmupPeriodSchema.infer

export const ManagedScalingSchema = type({
  'status?': type(ManagedScalingStatusSchema).and(
    type('unknown').describe(
      'Determines whether to use managed scaling for the capacity provider.',
    ),
  ),
  'targetCapacity?': type(ManagedScalingTargetCapacitySchema).and(
    type('unknown').describe(
      'The target capacity utilization as a percentage for the capacity provider. The specified value must be greater than <code>0</code> and less than or equal to <code>100</code>. For example, if you want the capacity provider to maintain 10% spare capacity, then that means the utilization is 90%, so use a <code>targetCapacity</code> of <code>90</code>. The default value of <code>100</code> percent results in the Amazon EC2 instances in your Auto Scaling group being completely used.',
    ),
  ),
  'minimumScalingStepSize?': type(ManagedScalingStepSizeSchema).and(
    type('unknown').describe(
      '<p>The minimum number of Amazon EC2 instances that Amazon ECS will scale out at one time. The scale in process is not affected by this parameter If this parameter is omitted, the default value of <code>1</code> is used.</p> <p>When additional capacity is required, Amazon ECS will scale up the minimum scaling step size even if the actual demand is less than the minimum scaling step size.</p> <p>If you use a capacity provider with an Auto Scaling group configured with more than one Amazon EC2 instance type or Availability Zone, Amazon ECS will scale up by the exact minimum scaling step size value and will ignore both the maximum scaling step size as well as the capacity demand.</p>',
    ),
  ),
  'maximumScalingStepSize?': type(ManagedScalingStepSizeSchema).and(
    type('unknown').describe(
      'The maximum number of Amazon EC2 instances that Amazon ECS will scale out at one time. The scale in process is not affected by this parameter. If this parameter is omitted, the default value of <code>10000</code> is used.',
    ),
  ),
  'instanceWarmupPeriod?': type(ManagedScalingInstanceWarmupPeriodSchema).and(
    type('unknown').describe(
      'The period of time, in seconds, after a newly launched Amazon EC2 instance can contribute to CloudWatch metrics for Auto Scaling group. If this parameter is omitted, the default value of <code>300</code> seconds is used.',
    ),
  ),
}).describe(
  '<p>The managed scaling settings for the Auto Scaling group capacity provider.</p> <p>When managed scaling is turned on, Amazon ECS manages the scale-in and scale-out actions of the Auto Scaling group. Amazon ECS manages a target tracking scaling policy using an Amazon ECS managed CloudWatch metric with the specified <code>targetCapacity</code> value as the target value for the metric. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/asg-capacity-providers.html#asg-capacity-providers-managed-scaling">Using managed scaling</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>If managed scaling is off, the user must manage the scaling of the Auto Scaling group.</p>',
)

export type ManagedScaling = typeof ManagedScalingSchema.infer

export const ManagedTerminationProtectionSchema = type("'ENABLED' | 'DISABLED'")

export type ManagedTerminationProtection = typeof ManagedTerminationProtectionSchema.infer

export const AutoScalingGroupProviderSchema = type({
  autoScalingGroupArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the Auto Scaling group, or the Auto Scaling group name.',
    ),
  ),
  'managedScaling?': type(ManagedScalingSchema).and(
    type('unknown').describe(
      'he managed scaling settings for the Auto Scaling group capacity provider.',
    ),
  ),
  'managedTerminationProtection?': type(ManagedTerminationProtectionSchema).and(
    type('unknown').describe(
      '<p>The managed termination protection setting to use for the Auto Scaling group capacity provider. This determines whether the Auto Scaling group has managed termination protection. The default is off.</p> <important> <p>When using managed termination protection, managed scaling must also be used otherwise managed termination protection doesn\'t work.</p> </important> <p>When managed termination protection is on, Amazon ECS prevents the Amazon EC2 instances in an Auto Scaling group that contain tasks from being terminated during a scale-in action. The Auto Scaling group and each instance in the Auto Scaling group must have instance protection from scale-in actions on as well. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-instance-termination.html#instance-protection">Instance Protection</a> in the <i>Auto Scaling User Guide</i>.</p> <p>When managed termination protection is off, your Amazon EC2 instances aren\'t protected from termination when the Auto Scaling group scales in.</p>',
    ),
  ),
}).describe('The details of the Auto Scaling group for the capacity provider.')

export type AutoScalingGroupProvider = typeof AutoScalingGroupProviderSchema.infer

export const CapacityProviderUpdateStatusSchema = type(
  "'DELETE_IN_PROGRESS' | 'DELETE_COMPLETE' | 'DELETE_FAILED' | 'UPDATE_IN_PROGRESS' | 'UPDATE_COMPLETE' | 'UPDATE_FAILED'",
)

export type CapacityProviderUpdateStatus = typeof CapacityProviderUpdateStatusSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  'key?': type(TagKeySchema).and(
    type('unknown').describe(
      'One part of a key-value pair that make up a tag. A <code>key</code> is a general label that acts like a category for more specific tag values.',
    ),
  ),
  'value?': type(TagValueSchema).and(
    type('unknown').describe(
      'The optional part of a key-value pair that make up a tag. A <code>value</code> acts as a descriptor within a tag category (key).',
    ),
  ),
}).describe(
  '<p>The metadata that you apply to a resource to help you categorize and organize them. Each tag consists of a key and an optional value. You define them.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
)

export type Tag = typeof TagSchema.infer

export const TagsSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 50'))

export type Tags = typeof TagsSchema.infer

export const CapacityProviderSchema = type({
  'capacityProviderArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the capacity provider.',
    ),
  ),
  'name?': type(StringSchema).and(type('unknown').describe('The name of the capacity provider.')),
  'status?': type(CapacityProviderStatusSchema).and(
    type('unknown').describe(
      'The current status of the capacity provider. Only capacity providers in an <code>ACTIVE</code> state can be used in a cluster. When a capacity provider is successfully deleted, it has an <code>INACTIVE</code> status.',
    ),
  ),
  'autoScalingGroupProvider?': type(AutoScalingGroupProviderSchema).and(
    type('unknown').describe('The Auto Scaling group settings for the capacity provider.'),
  ),
  'updateStatus?': type(CapacityProviderUpdateStatusSchema).and(
    type('unknown').describe(
      "<p>The update status of the capacity provider. The following are the possible states that is returned.</p> <dl> <dt>DELETE_IN_PROGRESS</dt> <dd> <p>The capacity provider is in the process of being deleted.</p> </dd> <dt>DELETE_COMPLETE</dt> <dd> <p>The capacity provider was successfully deleted and has an <code>INACTIVE</code> status.</p> </dd> <dt>DELETE_FAILED</dt> <dd> <p>The capacity provider can't be deleted. The update status reason provides further details about why the delete failed.</p> </dd> </dl>",
    ),
  ),
  'updateStatusReason?': type(StringSchema).and(
    type('unknown').describe(
      'The update status reason. This provides further details about the update status for the capacity provider.',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>The metadata that you apply to the capacity provider to help you categorize and organize it. Each tag consists of a key and an optional value. You define both.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
    ),
  ),
}).describe('The details for a capacity provider.')

export type CapacityProvider = typeof CapacityProviderSchema.infer

export const CreateCapacityProviderResponseSchema = type({
  'capacityProvider?': type(CapacityProviderSchema).and(
    type('unknown').describe('The full description of the new capacity provider.'),
  ),
})

export type CreateCapacityProviderResponse = typeof CreateCapacityProviderResponseSchema.infer

export const CreateCapacityProviderRequestSchema = type({
  name: type(StringSchema).and(
    type('unknown').describe(
      'The name of the capacity provider. Up to 255 characters are allowed. They include letters (both upper and lowercase letters), numbers, underscores (_), and hyphens (-). The name can\'t be prefixed with "<code>aws</code>", "<code>ecs</code>", or "<code>fargate</code>".',
    ),
  ),
  autoScalingGroupProvider: type(AutoScalingGroupProviderSchema).and(
    type('unknown').describe('The details of the Auto Scaling group for the capacity provider.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>The metadata that you apply to the capacity provider to categorize and organize them more conveniently. Each tag consists of a key and an optional value. You define both of them.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
    ),
  ),
})

export type CreateCapacityProviderRequest = typeof CreateCapacityProviderRequestSchema.infer

export const ServerExceptionSchema = type('unknown')

export type ServerException = typeof ServerExceptionSchema.infer

export const ClientExceptionSchema = type('unknown')

export type ClientException = typeof ClientExceptionSchema.infer

export const InvalidParameterExceptionSchema = type('unknown')

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const UpdateInProgressExceptionSchema = type('unknown')

export type UpdateInProgressException = typeof UpdateInProgressExceptionSchema.infer

export const ExecuteCommandLoggingSchema = type("'NONE' | 'DEFAULT' | 'OVERRIDE'")

export type ExecuteCommandLogging = typeof ExecuteCommandLoggingSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const ExecuteCommandLogConfigurationSchema = type({
  'cloudWatchLogGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the CloudWatch log group to send logs to.</p> <note> <p>The CloudWatch log group must already be created.</p> </note>',
    ),
  ),
  'cloudWatchEncryptionEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Determines whether to use encryption on the CloudWatch logs. If not specified, encryption will be off.',
    ),
  ),
  's3BucketName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the S3 bucket to send logs to.</p> <note> <p>The S3 bucket must already be created.</p> </note>',
    ),
  ),
  's3EncryptionEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Determines whether to use encryption on the S3 logs. If not specified, encryption is not used.',
    ),
  ),
  's3KeyPrefix?': type(StringSchema).and(
    type('unknown').describe('An optional folder in the S3 bucket to place logs in.'),
  ),
}).describe(
  'The log configuration for the results of the execute command actions. The logs can be sent to CloudWatch Logs or an Amazon S3 bucket.',
)

export type ExecuteCommandLogConfiguration = typeof ExecuteCommandLogConfigurationSchema.infer

export const ExecuteCommandConfigurationSchema = type({
  'kmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      'Specify an Key Management Service key ID to encrypt the data between the local client and the container.',
    ),
  ),
  'logging?': type(ExecuteCommandLoggingSchema).and(
    type('unknown').describe(
      "<p>The log setting to use for redirecting logs for your execute command results. The following log settings are available.</p> <ul> <li> <p> <code>NONE</code>: The execute command session is not logged.</p> </li> <li> <p> <code>DEFAULT</code>: The <code>awslogs</code> configuration in the task definition is used. If no logging parameter is specified, it defaults to this value. If no <code>awslogs</code> log driver is configured in the task definition, the output won't be logged.</p> </li> <li> <p> <code>OVERRIDE</code>: Specify the logging details as a part of <code>logConfiguration</code>. If the <code>OVERRIDE</code> logging option is specified, the <code>logConfiguration</code> is required.</p> </li> </ul>",
    ),
  ),
  'logConfiguration?': type(ExecuteCommandLogConfigurationSchema).and(
    type('unknown').describe(
      'The log configuration for the results of the execute command actions. The logs can be sent to CloudWatch Logs or an Amazon S3 bucket. When <code>logging=OVERRIDE</code> is specified, a <code>logConfiguration</code> must be provided.',
    ),
  ),
}).describe('The details of the execute command configuration.')

export type ExecuteCommandConfiguration = typeof ExecuteCommandConfigurationSchema.infer

export const ClusterConfigurationSchema = type({
  'executeCommandConfiguration?': type(ExecuteCommandConfigurationSchema).and(
    type('unknown').describe('The details of the execute command configuration.'),
  ),
}).describe('The execute command configuration for the cluster.')

export type ClusterConfiguration = typeof ClusterConfigurationSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const KeyValuePairSchema = type({
  'name?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the key-value pair. For environment variables, this is the name of the environment variable.',
    ),
  ),
  'value?': type(StringSchema).and(
    type('unknown').describe(
      'The value of the key-value pair. For environment variables, this is the value of the environment variable.',
    ),
  ),
}).describe('A key-value pair object.')

export type KeyValuePair = typeof KeyValuePairSchema.infer

export const StatisticsSchema = type(KeyValuePairSchema).array()

export type Statistics = typeof StatisticsSchema.infer

export const ClusterSettingNameSchema = type("'containerInsights'")

export type ClusterSettingName = typeof ClusterSettingNameSchema.infer

export const ClusterSettingSchema = type({
  'name?': type(ClusterSettingNameSchema).and(
    type('unknown').describe(
      'The name of the cluster setting. The value is <code>containerInsights</code> .',
    ),
  ),
  'value?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The value to set for the cluster setting. The supported values are <code>enabled</code> and <code>disabled</code>. </p> <p>If you set <code>name</code> to <code>containerInsights</code> and <code>value</code> to <code>enabled</code>, CloudWatch Container Insights will be on for the cluster, otherwise it will be off unless the <code>containerInsights</code> account setting is turned on. If a cluster value is specified, it will override the <code>containerInsights</code> value set with <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_PutAccountSetting.html">PutAccountSetting</a> or <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_PutAccountSettingDefault.html">PutAccountSettingDefault</a>.</p>',
    ),
  ),
}).describe(
  'The settings to use when creating a cluster. This parameter is used to turn on CloudWatch Container Insights for a cluster.',
)

export type ClusterSetting = typeof ClusterSettingSchema.infer

export const ClusterSettingsSchema = type(ClusterSettingSchema).array()

export type ClusterSettings = typeof ClusterSettingsSchema.infer

export const StringListSchema = type(StringSchema).array()

export type StringList = typeof StringListSchema.infer

export const CapacityProviderStrategyItemWeightSchema = type(
  'number.integer >= 0 & number.integer <= 1000',
)

export type CapacityProviderStrategyItemWeight =
  typeof CapacityProviderStrategyItemWeightSchema.infer

export const CapacityProviderStrategyItemBaseSchema = type(
  'number.integer >= 0 & number.integer <= 100000',
)

export type CapacityProviderStrategyItemBase = typeof CapacityProviderStrategyItemBaseSchema.infer

export const CapacityProviderStrategyItemSchema = type({
  capacityProvider: type(StringSchema).and(
    type('unknown').describe('The short name of the capacity provider.'),
  ),
  'weight?': type(CapacityProviderStrategyItemWeightSchema).and(
    type('unknown').describe(
      "<p>The <i>weight</i> value designates the relative percentage of the total number of tasks launched that should use the specified capacity provider. The <code>weight</code> value is taken into consideration after the <code>base</code> value, if defined, is satisfied.</p> <p>If no <code>weight</code> value is specified, the default value of <code>0</code> is used. When multiple capacity providers are specified within a capacity provider strategy, at least one of the capacity providers must have a weight value greater than zero and any capacity providers with a weight of <code>0</code> can't be used to place tasks. If you specify multiple capacity providers in a strategy that all have a weight of <code>0</code>, any <code>RunTask</code> or <code>CreateService</code> actions using the capacity provider strategy will fail.</p> <p>An example scenario for using weights is defining a strategy that contains two capacity providers and both have a weight of <code>1</code>, then when the <code>base</code> is satisfied, the tasks will be split evenly across the two capacity providers. Using that same logic, if you specify a weight of <code>1</code> for <i>capacityProviderA</i> and a weight of <code>4</code> for <i>capacityProviderB</i>, then for every one task that's run using <i>capacityProviderA</i>, four tasks would use <i>capacityProviderB</i>.</p>",
    ),
  ),
  'base?': type(CapacityProviderStrategyItemBaseSchema).and(
    type('unknown').describe(
      'The <i>base</i> value designates how many tasks, at a minimum, to run on the specified capacity provider. Only one capacity provider in a capacity provider strategy can have a <i>base</i> defined. If no value is specified, the default value of <code>0</code> is used.',
    ),
  ),
}).describe(
  '<p>The details of a capacity provider strategy. A capacity provider strategy can be set when using the <a>RunTask</a> or <a>CreateCluster</a> APIs or as the default capacity provider strategy for a cluster with the <a>CreateCluster</a> API.</p> <p>Only capacity providers that are already associated with a cluster and have an <code>ACTIVE</code> or <code>UPDATING</code> status can be used in a capacity provider strategy. The <a>PutClusterCapacityProviders</a> API is used to associate a capacity provider with a cluster.</p> <p>If specifying a capacity provider that uses an Auto Scaling group, the capacity provider must already be created. New Auto Scaling group capacity providers can be created with the <a>CreateCapacityProvider</a> API operation.</p> <p>To use a Fargate capacity provider, specify either the <code>FARGATE</code> or <code>FARGATE_SPOT</code> capacity providers. The Fargate capacity providers are available to all accounts and only need to be associated with a cluster to be used in a capacity provider strategy.</p> <p>A capacity provider strategy may contain a maximum of 6 capacity providers.</p>',
)

export type CapacityProviderStrategyItem = typeof CapacityProviderStrategyItemSchema.infer

export const CapacityProviderStrategySchema = type(CapacityProviderStrategyItemSchema).array()

export type CapacityProviderStrategy = typeof CapacityProviderStrategySchema.infer

export const AttachmentDetailsSchema = type(KeyValuePairSchema).array()

export type AttachmentDetails = typeof AttachmentDetailsSchema.infer

export const AttachmentSchema = type({
  'id?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the attachment.'),
  ),
  'type?': type(StringSchema).and(
    type('unknown').describe(
      'The type of the attachment, such as <code>ElasticNetworkInterface</code>.',
    ),
  ),
  'status?': type(StringSchema).and(
    type('unknown').describe(
      ' The status of the attachment. Valid values are <code>PRECREATED</code>, <code>CREATED</code>, <code>ATTACHING</code>, <code>ATTACHED</code>, <code>DETACHING</code>, <code>DETACHED</code>, <code>DELETED</code>, and <code>FAILED</code>.',
    ),
  ),
  'details?': type(AttachmentDetailsSchema).and(
    type('unknown').describe(
      'Details of the attachment. For elastic network interfaces, this includes the network interface ID, the MAC address, the subnet ID, and the private IPv4 address.',
    ),
  ),
}).describe('An object representing a container instance or task attachment.')

export type Attachment = typeof AttachmentSchema.infer

export const AttachmentsSchema = type(AttachmentSchema).array()

export type Attachments = typeof AttachmentsSchema.infer

export const ClusterServiceConnectDefaultsSchema = type({
  'namespace?': type(StringSchema).and(
    type('unknown').describe(
      "The namespace name or full Amazon Resource Name (ARN) of the Cloud Map namespace. When you create a service and don't specify a Service Connect configuration, this namespace is used.",
    ),
  ),
}).describe(
  '<p>Use this parameter to set a default Service Connect namespace. After you set a default Service Connect namespace, any new services with Service Connect turned on that are created in the cluster are added as client services in the namespace. This setting only applies to new services that set the <code>enabled</code> parameter to <code>true</code> in the <code>ServiceConnectConfiguration</code>. You can set the namespace of each service individually in the <code>ServiceConnectConfiguration</code> to override this default parameter.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
)

export type ClusterServiceConnectDefaults = typeof ClusterServiceConnectDefaultsSchema.infer

export const ClusterSchema = type({
  'clusterArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the cluster. For more information about the ARN format, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-account-settings.html#ecs-resource-ids">Amazon Resource Name (ARN)</a> in the <i>Amazon ECS Developer Guide</i>.',
    ),
  ),
  'clusterName?': type(StringSchema).and(
    type('unknown').describe('A user-generated string that you use to identify your cluster.'),
  ),
  'configuration?': type(ClusterConfigurationSchema).and(
    type('unknown').describe('The execute command configuration for the cluster.'),
  ),
  'status?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The status of the cluster. The following are the possible states that are returned.</p> <dl> <dt>ACTIVE</dt> <dd> <p>The cluster is ready to accept tasks and if applicable you can register container instances with the cluster.</p> </dd> <dt>PROVISIONING</dt> <dd> <p>The cluster has capacity providers that are associated with it and the resources needed for the capacity provider are being created.</p> </dd> <dt>DEPROVISIONING</dt> <dd> <p>The cluster has capacity providers that are associated with it and the resources needed for the capacity provider are being deleted.</p> </dd> <dt>FAILED</dt> <dd> <p>The cluster has capacity providers that are associated with it and the resources needed for the capacity provider have failed to create.</p> </dd> <dt>INACTIVE</dt> <dd> <p>The cluster has been deleted. Clusters with an <code>INACTIVE</code> status may remain discoverable in your account for a period of time. However, this behavior is subject to change in the future. We don't recommend that you rely on <code>INACTIVE</code> clusters persisting.</p> </dd> </dl>",
    ),
  ),
  'registeredContainerInstancesCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of container instances registered into the cluster. This includes container instances in both <code>ACTIVE</code> and <code>DRAINING</code> status.',
    ),
  ),
  'runningTasksCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of tasks in the cluster that are in the <code>RUNNING</code> state.',
    ),
  ),
  'pendingTasksCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of tasks in the cluster that are in the <code>PENDING</code> state.',
    ),
  ),
  'activeServicesCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of services that are running on the cluster in an <code>ACTIVE</code> state. You can view these services with <a>ListServices</a>.',
    ),
  ),
  'statistics?': type(StatisticsSchema).and(
    type('unknown').describe(
      '<p>Additional information about your clusters that are separated by launch type. They include the following:</p> <ul> <li> <p>runningEC2TasksCount</p> </li> <li> <p>RunningFargateTasksCount</p> </li> <li> <p>pendingEC2TasksCount</p> </li> <li> <p>pendingFargateTasksCount</p> </li> <li> <p>activeEC2ServiceCount</p> </li> <li> <p>activeFargateServiceCount</p> </li> <li> <p>drainingEC2ServiceCount</p> </li> <li> <p>drainingFargateServiceCount</p> </li> </ul>',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>The metadata that you apply to the cluster to help you categorize and organize them. Each tag consists of a key and an optional value. You define both.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
    ),
  ),
  'settings?': type(ClusterSettingsSchema).and(
    type('unknown').describe(
      'The settings for the cluster. This parameter indicates whether CloudWatch Container Insights is on or off for a cluster.',
    ),
  ),
  'capacityProviders?': type(StringListSchema).and(
    type('unknown').describe('The capacity providers associated with the cluster.'),
  ),
  'defaultCapacityProviderStrategy?': type(CapacityProviderStrategySchema).and(
    type('unknown').describe(
      'The default capacity provider strategy for the cluster. When services or tasks are run in the cluster with no launch type or capacity provider strategy specified, the default capacity provider strategy is used.',
    ),
  ),
  'attachments?': type(AttachmentsSchema).and(
    type('unknown').describe(
      'The resources attached to a cluster. When using a capacity provider with a cluster, the capacity provider and associated resources are returned as cluster attachments.',
    ),
  ),
  'attachmentsStatus?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The status of the capacity providers associated with the cluster. The following are the states that are returned.</p> <dl> <dt>UPDATE_IN_PROGRESS</dt> <dd> <p>The available capacity providers for the cluster are updating.</p> </dd> <dt>UPDATE_COMPLETE</dt> <dd> <p>The capacity providers have successfully updated.</p> </dd> <dt>UPDATE_FAILED</dt> <dd> <p>The capacity provider updates failed.</p> </dd> </dl>',
    ),
  ),
  'serviceConnectDefaults?': type(ClusterServiceConnectDefaultsSchema).and(
    type('unknown').describe(
      '<p>Use this parameter to set a default Service Connect namespace. After you set a default Service Connect namespace, any new services with Service Connect turned on that are created in the cluster are added as client services in the namespace. This setting only applies to new services that set the <code>enabled</code> parameter to <code>true</code> in the <code>ServiceConnectConfiguration</code>. You can set the namespace of each service individually in the <code>ServiceConnectConfiguration</code> to override this default parameter.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    ),
  ),
}).describe(
  'A regional grouping of one or more container instances where you can run task requests. Each account receives a default cluster the first time you use the Amazon ECS service, but you may also create other clusters. Clusters may contain more than one instance type simultaneously.',
)

export type Cluster = typeof ClusterSchema.infer

export const CreateClusterResponseSchema = type({
  'cluster?': type(ClusterSchema).and(
    type('unknown').describe('The full description of your new cluster.'),
  ),
})

export type CreateClusterResponse = typeof CreateClusterResponseSchema.infer

export const ClusterServiceConnectDefaultsRequestSchema = type({
  namespace: type(StringSchema).and(
    type('unknown').describe(
      '<p>The namespace name or full Amazon Resource Name (ARN) of the Cloud Map namespace that\'s used when you create a service and don\'t specify a Service Connect configuration. The namespace name can include up to 1024 characters. The name is case-sensitive. The name can\'t include hyphens (-), tilde (~), greater than (&gt;), less than (&lt;), or slash (/).</p> <p>If you enter an existing namespace name or ARN, then that namespace will be used. Any namespace type is supported. The namespace must be in this account and this Amazon Web Services Region.</p> <p>If you enter a new name, a Cloud Map namespace will be created. Amazon ECS creates a Cloud Map namespace with the "API calls" method of instance discovery only. This instance discovery method is the "HTTP" namespace type in the Command Line Interface. Other types of instance discovery aren\'t used by Service Connect.</p> <p>If you update the service with an empty string <code>""</code> for the namespace name, the cluster configuration for Service Connect is removed. Note that the namespace will remain in Cloud Map and must be deleted separately.</p> <p>For more information about Cloud Map, see <a href="https://docs.aws.amazon.com/cloud-map/latest/dg/working-with-services.html">Working with Services</a> in the <i>Cloud Map Developer Guide</i>.</p>',
    ),
  ),
}).describe(
  '<p>Use this parameter to set a default Service Connect namespace. After you set a default Service Connect namespace, any new services with Service Connect turned on that are created in the cluster are added as client services in the namespace. This setting only applies to new services that set the <code>enabled</code> parameter to <code>true</code> in the <code>ServiceConnectConfiguration</code>. You can set the namespace of each service individually in the <code>ServiceConnectConfiguration</code> to override this default parameter.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
)

export type ClusterServiceConnectDefaultsRequest =
  typeof ClusterServiceConnectDefaultsRequestSchema.infer

export const CreateClusterRequestSchema = type({
  'clusterName?': type(StringSchema).and(
    type('unknown').describe(
      "The name of your cluster. If you don't specify a name for your cluster, you create a cluster that's named <code>default</code>. Up to 255 letters (uppercase and lowercase), numbers, underscores, and hyphens are allowed. ",
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>The metadata that you apply to the cluster to help you categorize and organize them. Each tag consists of a key and an optional value. You define both.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
    ),
  ),
  'settings?': type(ClusterSettingsSchema).and(
    type('unknown').describe(
      'The setting to use when creating a cluster. This parameter is used to turn on CloudWatch Container Insights for a cluster. If this value is specified, it overrides the <code>containerInsights</code> value set with <a>PutAccountSetting</a> or <a>PutAccountSettingDefault</a>.',
    ),
  ),
  'configuration?': type(ClusterConfigurationSchema).and(
    type('unknown').describe('The <code>execute</code> command configuration for the cluster.'),
  ),
  'capacityProviders?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>The short name of one or more capacity providers to associate with the cluster. A capacity provider must be associated with a cluster before it can be included as part of the default capacity provider strategy of the cluster or used in a capacity provider strategy when calling the <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_CreateService.html">CreateService</a> or <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_RunTask.html">RunTask</a> actions.</p> <p>If specifying a capacity provider that uses an Auto Scaling group, the capacity provider must be created but not associated with another cluster. New Auto Scaling group capacity providers can be created with the <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_CreateCapacityProvider.html">CreateCapacityProvider</a> API operation.</p> <p>To use a Fargate capacity provider, specify either the <code>FARGATE</code> or <code>FARGATE_SPOT</code> capacity providers. The Fargate capacity providers are available to all accounts and only need to be associated with a cluster to be used.</p> <p>The <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_PutCapacityProvider.html">PutCapacityProvider</a> API operation is used to update the list of available capacity providers for a cluster after the cluster is created.</p>',
    ),
  ),
  'defaultCapacityProviderStrategy?': type(CapacityProviderStrategySchema).and(
    type('unknown').describe(
      '<p>The capacity provider strategy to set as the default for the cluster. After a default capacity provider strategy is set for a cluster, when you call the <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_CreateService.html">CreateService</a> or <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_RunTask.html">RunTask</a> APIs with no capacity provider strategy or launch type specified, the default capacity provider strategy for the cluster is used.</p> <p>If a default capacity provider strategy isn\'t defined for a cluster when it was created, it can be defined later with the <a>PutClusterCapacityProviders</a> API operation.</p>',
    ),
  ),
  'serviceConnectDefaults?': type(ClusterServiceConnectDefaultsRequestSchema).and(
    type('unknown').describe(
      '<p>Use this parameter to set a default Service Connect namespace. After you set a default Service Connect namespace, any new services with Service Connect turned on that are created in the cluster are added as client services in the namespace. This setting only applies to new services that set the <code>enabled</code> parameter to <code>true</code> in the <code>ServiceConnectConfiguration</code>. You can set the namespace of each service individually in the <code>ServiceConnectConfiguration</code> to override this default parameter.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    ),
  ),
})

export type CreateClusterRequest = typeof CreateClusterRequestSchema.infer

export const NamespaceNotFoundExceptionSchema = type('unknown')

export type NamespaceNotFoundException = typeof NamespaceNotFoundExceptionSchema.infer

export const BoxedIntegerSchema = type('number.integer')

export type BoxedInteger = typeof BoxedIntegerSchema.infer

export const LoadBalancerSchema = type({
  'targetGroupArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The full Amazon Resource Name (ARN) of the Elastic Load Balancing target group or groups associated with a service or task set.</p> <p>A target group ARN is only specified when using an Application Load Balancer or Network Load Balancer. </p> <p>For services using the <code>ECS</code> deployment controller, you can specify one or multiple target groups. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/register-multiple-targetgroups.html">Registering multiple target groups with a service</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>For services using the <code>CODE_DEPLOY</code> deployment controller, you\'re required to define two target groups for the load balancer. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-bluegreen.html">Blue/green deployment with CodeDeploy</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <important> <p>If your service\'s task definition uses the <code>awsvpc</code> network mode, you must choose <code>ip</code> as the target type, not <code>instance</code>. Do this when creating your target groups because tasks that use the <code>awsvpc</code> network mode are associated with an elastic network interface, not an Amazon EC2 instance. This network mode is required for the Fargate launch type.</p> </important>',
    ),
  ),
  'loadBalancerName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the load balancer to associate with the Amazon ECS service or task set.</p> <p>If you are using an Application Load Balancer or a Network Load Balancer the load balancer name parameter should be omitted.</p>',
    ),
  ),
  'containerName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the container (as it appears in a container definition) to associate with the load balancer.',
    ),
  ),
  'containerPort?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      "The port on the container to associate with the load balancer. This port must correspond to a <code>containerPort</code> in the task definition the tasks in the service are using. For tasks that use the EC2 launch type, the container instance they're launched on must allow ingress traffic on the <code>hostPort</code> of the port mapping.",
    ),
  ),
}).describe(
  '<p>The load balancer configuration to use with a service or task set.</p> <p>When you add, update, or remove a load balancer configuration, Amazon ECS starts a new deployment with the updated Elastic Load Balancing configuration. This causes tasks to register to and deregister from load balancers.</p> <p>We recommend that you verify this on a test environment before you update the Elastic Load Balancing configuration. </p> <p>A service-linked role is required for services that use multiple target groups. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using-service-linked-roles.html">Using service-linked roles</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
)

export type LoadBalancer = typeof LoadBalancerSchema.infer

export const LoadBalancersSchema = type(LoadBalancerSchema).array()

export type LoadBalancers = typeof LoadBalancersSchema.infer

export const ServiceRegistrySchema = type({
  'registryArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the service registry. The currently supported service registry is Cloud Map. For more information, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_CreateService.html">CreateService</a>.',
    ),
  ),
  'port?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      'The port value used if your service discovery service specified an SRV record. This field might be used if both the <code>awsvpc</code> network mode and SRV records are used.',
    ),
  ),
  'containerName?': type(StringSchema).and(
    type('unknown').describe(
      "The container name value to be used for your service discovery service. It's already specified in the task definition. If the task definition that your service task specifies uses the <code>bridge</code> or <code>host</code> network mode, you must specify a <code>containerName</code> and <code>containerPort</code> combination from the task definition. If the task definition that your service task specifies uses the <code>awsvpc</code> network mode and a type SRV DNS record is used, you must specify either a <code>containerName</code> and <code>containerPort</code> combination or a <code>port</code> value. However, you can't specify both.",
    ),
  ),
  'containerPort?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      "The port value to be used for your service discovery service. It's already specified in the task definition. If the task definition your service task specifies uses the <code>bridge</code> or <code>host</code> network mode, you must specify a <code>containerName</code> and <code>containerPort</code> combination from the task definition. If the task definition your service task specifies uses the <code>awsvpc</code> network mode and a type SRV DNS record is used, you must specify either a <code>containerName</code> and <code>containerPort</code> combination or a <code>port</code> value. However, you can't specify both.",
    ),
  ),
}).describe(
  '<p>The details for the service registry.</p> <p>Each service may be associated with one service registry. Multiple service registries for each service are not supported.</p> <p>When you add, update, or remove the service registries configuration, Amazon ECS starts a new deployment. New tasks are registered and deregistered to the updated service registry configuration.</p>',
)

export type ServiceRegistry = typeof ServiceRegistrySchema.infer

export const ServiceRegistriesSchema = type(ServiceRegistrySchema).array()

export type ServiceRegistries = typeof ServiceRegistriesSchema.infer

export const LaunchTypeSchema = type("'EC2' | 'FARGATE' | 'EXTERNAL'")

export type LaunchType = typeof LaunchTypeSchema.infer

export const DeploymentCircuitBreakerSchema = type({
  enable: type(BooleanSchema).and(
    type('unknown').describe(
      'Determines whether to use the deployment circuit breaker logic for the service.',
    ),
  ),
  rollback: type(BooleanSchema).and(
    type('unknown').describe(
      'Determines whether to configure Amazon ECS to roll back the service if a service deployment fails. If rollback is on, when a service deployment fails, the service is rolled back to the last deployment that completed successfully.',
    ),
  ),
}).describe(
  '<note> <p>The deployment circuit breaker can only be used for services using the rolling update (<code>ECS</code>) deployment type.</p> </note> <p>The <b>deployment circuit breaker</b> determines whether a service deployment will fail if the service can\'t reach a steady state. If it is turned on, a service deployment will transition to a failed state and stop launching new tasks. You can also configure Amazon ECS to roll back your service to the last completed deployment after a failure. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html">Rolling update</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>For more information about API failure reasons, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/api_failures_messages.html">API failure reasons</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
)

export type DeploymentCircuitBreaker = typeof DeploymentCircuitBreakerSchema.infer

export const DeploymentAlarmsSchema = type({
  alarmNames: type(StringListSchema).and(
    type('unknown').describe(
      'One or more CloudWatch alarm names. Use a "," to separate the alarms.',
    ),
  ),
  enable: type(BooleanSchema).and(
    type('unknown').describe(
      'Determines whether to use the CloudWatch alarm option in the service deployment process.',
    ),
  ),
  rollback: type(BooleanSchema).and(
    type('unknown').describe(
      'Determines whether to configure Amazon ECS to roll back the service if a service deployment fails. If rollback is used, when a service deployment fails, the service is rolled back to the last deployment that completed successfully.',
    ),
  ),
}).describe(
  '<p>One of the methods which provide a way for you to quickly identify when a deployment has failed, and then to optionally roll back the failure to the last working deployment.</p> <p>When the alarms are generated, Amazon ECS sets the service deployment to failed. Set the rollback parameter to have Amazon ECS to roll back your service to the last completed deployment after a failure.</p> <p>You can only use the <code>DeploymentAlarms</code> method to detect failures when the <code>DeploymentController</code> is set to <code>ECS</code> (rolling update).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html">Rolling update</a> in the <i> <i>Amazon Elastic Container Service Developer Guide</i> </i>.</p>',
)

export type DeploymentAlarms = typeof DeploymentAlarmsSchema.infer

export const DeploymentConfigurationSchema = type({
  'deploymentCircuitBreaker?': type(DeploymentCircuitBreakerSchema).and(
    type('unknown').describe(
      '<note> <p>The deployment circuit breaker can only be used for services using the rolling update (<code>ECS</code>) deployment type.</p> </note> <p>The <b>deployment circuit breaker</b> determines whether a service deployment will fail if the service can\'t reach a steady state. If you use the deployment circuit breaker, a service deployment will transition to a failed state and stop launching new tasks. If you use the rollback option, when a service deployment fails, the service is rolled back to the last deployment that completed successfully. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html">Rolling update</a> in the <i>Amazon Elastic Container Service Developer Guide</i> </p>',
    ),
  ),
  'maximumPercent?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      "<p>If a service is using the rolling update (<code>ECS</code>) deployment type, the <code>maximumPercent</code> parameter represents an upper limit on the number of your service's tasks that are allowed in the <code>RUNNING</code> or <code>PENDING</code> state during a deployment, as a percentage of the <code>desiredCount</code> (rounded down to the nearest integer). This parameter enables you to define the deployment batch size. For example, if your service is using the <code>REPLICA</code> service scheduler and has a <code>desiredCount</code> of four tasks and a <code>maximumPercent</code> value of 200%, the scheduler may start four new tasks before stopping the four older tasks (provided that the cluster resources required to do this are available). The default <code>maximumPercent</code> value for a service using the <code>REPLICA</code> service scheduler is 200%.</p> <p>If a service is using either the blue/green (<code>CODE_DEPLOY</code>) or <code>EXTERNAL</code> deployment types and tasks that use the EC2 launch type, the <b>maximum percent</b> value is set to the default value and is used to define the upper limit on the number of the tasks in the service that remain in the <code>RUNNING</code> state while the container instances are in the <code>DRAINING</code> state. If the tasks in the service use the Fargate launch type, the maximum percent value is not used, although it is returned when describing your service.</p>",
    ),
  ),
  'minimumHealthyPercent?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      "<p>If a service is using the rolling update (<code>ECS</code>) deployment type, the <code>minimumHealthyPercent</code> represents a lower limit on the number of your service's tasks that must remain in the <code>RUNNING</code> state during a deployment, as a percentage of the <code>desiredCount</code> (rounded up to the nearest integer). This parameter enables you to deploy without using additional cluster capacity. For example, if your service has a <code>desiredCount</code> of four tasks and a <code>minimumHealthyPercent</code> of 50%, the service scheduler may stop two existing tasks to free up cluster capacity before starting two new tasks. </p> <p>For services that <i>do not</i> use a load balancer, the following should be noted:</p> <ul> <li> <p>A service is considered healthy if all essential containers within the tasks in the service pass their health checks.</p> </li> <li> <p>If a task has no essential containers with a health check defined, the service scheduler will wait for 40 seconds after a task reaches a <code>RUNNING</code> state before the task is counted towards the minimum healthy percent total.</p> </li> <li> <p>If a task has one or more essential containers with a health check defined, the service scheduler will wait for the task to reach a healthy status before counting it towards the minimum healthy percent total. A task is considered healthy when all essential containers within the task have passed their health checks. The amount of time the service scheduler can wait for is determined by the container health check settings. </p> </li> </ul> <p>For services are that <i>do</i> use a load balancer, the following should be noted:</p> <ul> <li> <p>If a task has no essential containers with a health check defined, the service scheduler will wait for the load balancer target group health check to return a healthy status before counting the task towards the minimum healthy percent total.</p> </li> <li> <p>If a task has an essential container with a health check defined, the service scheduler will wait for both the task to reach a healthy status and the load balancer target group health check to return a healthy status before counting the task towards the minimum healthy percent total.</p> </li> </ul> <p>If a service is using either the blue/green (<code>CODE_DEPLOY</code>) or <code>EXTERNAL</code> deployment types and is running tasks that use the EC2 launch type, the <b>minimum healthy percent</b> value is set to the default value and is used to define the lower limit on the number of the tasks in the service that remain in the <code>RUNNING</code> state while the container instances are in the <code>DRAINING</code> state. If a service is using either the blue/green (<code>CODE_DEPLOY</code>) or <code>EXTERNAL</code> deployment types and is running tasks that use the Fargate launch type, the minimum healthy percent value is not used, although it is returned when describing your service.</p>",
    ),
  ),
  'alarms?': type(DeploymentAlarmsSchema).and(
    type('unknown').describe('Information about the CloudWatch alarms.'),
  ),
}).describe(
  'Optional deployment parameters that control how many tasks run during a deployment and the ordering of stopping and starting tasks.',
)

export type DeploymentConfiguration = typeof DeploymentConfigurationSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const AssignPublicIpSchema = type("'ENABLED' | 'DISABLED'")

export type AssignPublicIp = typeof AssignPublicIpSchema.infer

export const AwsVpcConfigurationSchema = type({
  subnets: type(StringListSchema).and(
    type('unknown').describe(
      "<p>The IDs of the subnets associated with the task or service. There's a limit of 16 subnets that can be specified per <code>AwsVpcConfiguration</code>.</p> <note> <p>All specified subnets must be from the same VPC.</p> </note>",
    ),
  ),
  'securityGroups?': type(StringListSchema).and(
    type('unknown').describe(
      "<p>The IDs of the security groups associated with the task or service. If you don't specify a security group, the default security group for the VPC is used. There's a limit of 5 security groups that can be specified per <code>AwsVpcConfiguration</code>.</p> <note> <p>All specified security groups must be from the same VPC.</p> </note>",
    ),
  ),
  'assignPublicIp?': type(AssignPublicIpSchema).and(
    type('unknown').describe(
      "Whether the task's elastic network interface receives a public IP address. The default value is <code>DISABLED</code>.",
    ),
  ),
}).describe('An object representing the networking details for a task or service.')

export type AwsVpcConfiguration = typeof AwsVpcConfigurationSchema.infer

export const NetworkConfigurationSchema = type({
  'awsvpcConfiguration?': type(AwsVpcConfigurationSchema).and(
    type('unknown').describe(
      '<p>The VPC subnets and security groups that are associated with a task.</p> <note> <p>All specified subnets and security groups must be from the same VPC.</p> </note>',
    ),
  ),
}).describe('The network configuration for a task or service.')

export type NetworkConfiguration = typeof NetworkConfigurationSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const ScaleUnitSchema = type("'PERCENT'")

export type ScaleUnit = typeof ScaleUnitSchema.infer

export const ScaleSchema = type({
  'value?': type(DoubleSchema).and(
    type('unknown').describe(
      "The value, specified as a percent total of a service's <code>desiredCount</code>, to scale the task set. Accepted values are numbers between 0 and 100.",
    ),
  ),
  'unit?': type(ScaleUnitSchema).and(
    type('unknown').describe('The unit of measure for the scale value.'),
  ),
}).describe(
  'A floating-point percentage of the desired number of tasks to place and keep running in the task set.',
)

export type Scale = typeof ScaleSchema.infer

export const StabilityStatusSchema = type("'STEADY_STATE' | 'STABILIZING'")

export type StabilityStatus = typeof StabilityStatusSchema.infer

export const TaskSetSchema = type({
  'id?': type(StringSchema).and(type('unknown').describe('The ID of the task set.')),
  'taskSetArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the task set.'),
  ),
  'serviceArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the service the task set exists in.',
    ),
  ),
  'clusterArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the cluster that the service that hosts the task set exists in.',
    ),
  ),
  'startedBy?': type(StringSchema).and(
    type('unknown').describe(
      "The tag specified when a task set is started. If an CodeDeploy deployment created the task set, the <code>startedBy</code> parameter is <code>CODE_DEPLOY</code>. If an external deployment created the task set, the <code>startedBy</code> field isn't used.",
    ),
  ),
  'externalId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The external ID associated with the task set.</p> <p>If an CodeDeploy deployment created a task set, the <code>externalId</code> parameter contains the CodeDeploy deployment ID.</p> <p>If a task set is created for an external deployment and is associated with a service discovery registry, the <code>externalId</code> parameter contains the <code>ECS_TASK_SET_EXTERNAL_ID</code> Cloud Map attribute.</p>',
    ),
  ),
  'status?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The status of the task set. The following describes each state.</p> <dl> <dt>PRIMARY</dt> <dd> <p>The task set is serving production traffic.</p> </dd> <dt>ACTIVE</dt> <dd> <p>The task set isn't serving production traffic.</p> </dd> <dt>DRAINING</dt> <dd> <p>The tasks in the task set are being stopped, and their corresponding targets are being deregistered from their target group.</p> </dd> </dl>",
    ),
  ),
  'taskDefinition?': type(StringSchema).and(
    type('unknown').describe('The task definition that the task set is using.'),
  ),
  'computedDesiredCount?': type(IntegerSchema).and(
    type('unknown').describe(
      "The computed desired count for the task set. This is calculated by multiplying the service's <code>desiredCount</code> by the task set's <code>scale</code> percentage. The result is always rounded up. For example, if the computed desired count is 1.2, it rounds up to 2 tasks.",
    ),
  ),
  'pendingCount?': type(IntegerSchema).and(
    type('unknown').describe(
      "The number of tasks in the task set that are in the <code>PENDING</code> status during a deployment. A task in the <code>PENDING</code> state is preparing to enter the <code>RUNNING</code> state. A task set enters the <code>PENDING</code> status when it launches for the first time or when it's restarted after being in the <code>STOPPED</code> state.",
    ),
  ),
  'runningCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of tasks in the task set that are in the <code>RUNNING</code> status during a deployment. A task in the <code>RUNNING</code> state is running and ready for use.',
    ),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp for the time when the task set was created.'),
  ),
  'updatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp for the time when the task set was last updated.'),
  ),
  'launchType?': type(LaunchTypeSchema).and(
    type('unknown').describe(
      'The launch type the tasks in the task set are using. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html">Amazon ECS launch types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  'capacityProviderStrategy?': type(CapacityProviderStrategySchema).and(
    type('unknown').describe(
      'The capacity provider strategy that are associated with the task set.',
    ),
  ),
  'platformVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The Fargate platform version where the tasks in the task set are running. A platform version is only specified for tasks run on Fargate. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate platform versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  'platformFamily?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The operating system that your tasks in the set are running on. A platform family is specified only for tasks that use the Fargate launch type. </p> <p> All tasks in the set must have the same value.</p>',
    ),
  ),
  'networkConfiguration?': type(NetworkConfigurationSchema).and(
    type('unknown').describe('The network configuration for the task set.'),
  ),
  'loadBalancers?': type(LoadBalancersSchema).and(
    type('unknown').describe('Details on a load balancer that are used with a task set.'),
  ),
  'serviceRegistries?': type(ServiceRegistriesSchema).and(
    type('unknown').describe(
      'The details for the service discovery registries to assign to this task set. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-discovery.html">Service discovery</a>.',
    ),
  ),
  'scale?': type(ScaleSchema).and(
    type('unknown').describe(
      'A floating-point percentage of your desired number of tasks to place and keep running in the task set.',
    ),
  ),
  'stabilityStatus?': type(StabilityStatusSchema).and(
    type('unknown').describe(
      "<p>The stability status. This indicates whether the task set has reached a steady state. If the following conditions are met, the task set are in <code>STEADY_STATE</code>:</p> <ul> <li> <p>The task <code>runningCount</code> is equal to the <code>computedDesiredCount</code>.</p> </li> <li> <p>The <code>pendingCount</code> is <code>0</code>.</p> </li> <li> <p>There are no tasks that are running on container instances in the <code>DRAINING</code> status.</p> </li> <li> <p>All tasks are reporting a healthy status from the load balancers, service discovery, and container health checks.</p> </li> </ul> <p>If any of those conditions aren't met, the stability status returns <code>STABILIZING</code>.</p>",
    ),
  ),
  'stabilityStatusAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix timestamp for the time when the task set stability status was retrieved.',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>The metadata that you apply to the task set to help you categorize and organize them. Each tag consists of a key and an optional value. You define both.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
    ),
  ),
}).describe(
  'Information about a set of Amazon ECS tasks in either an CodeDeploy or an <code>EXTERNAL</code> deployment. An Amazon ECS task set includes details such as the desired number of tasks, how many tasks are running, and whether the task set serves production traffic.',
)

export type TaskSet = typeof TaskSetSchema.infer

export const TaskSetsSchema = type(TaskSetSchema).array()

export type TaskSets = typeof TaskSetsSchema.infer

export const DeploymentRolloutStateSchema = type("'COMPLETED' | 'FAILED' | 'IN_PROGRESS'")

export type DeploymentRolloutState = typeof DeploymentRolloutStateSchema.infer

export const PortNumberSchema = type('number.integer >= 0 & number.integer <= 65535')

export type PortNumber = typeof PortNumberSchema.infer

export const ServiceConnectClientAliasSchema = type({
  port: type(PortNumberSchema).and(
    type('unknown').describe(
      '<p>The listening port number for the Service Connect proxy. This port is available inside of all of the tasks within the same namespace.</p> <p>To avoid changing your applications in client Amazon ECS services, set this to the same port that the client application uses by default. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    ),
  ),
  'dnsName?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The <code>dnsName</code> is the name that you use in the applications of client tasks to connect to this service. The name must be a valid DNS name but doesn't need to be fully-qualified. The name can include up to 127 characters. The name can include lowercase letters, numbers, underscores (_), hyphens (-), and periods (.). The name can't start with a hyphen.</p> <p>If this parameter isn't specified, the default value of <code>discoveryName.namespace</code> is used. If the <code>discoveryName</code> isn't specified, the port mapping name from the task definition is used in <code>portName.namespace</code>.</p> <p>To avoid changing your applications in client Amazon ECS services, set this to the same name that the client application uses by default. For example, a few common names are <code>database</code>, <code>db</code>, or the lowercase name of a database, such as <code>mysql</code> or <code>redis</code>. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html\">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>",
    ),
  ),
}).describe(
  '<p>Each alias ("endpoint") is a fully-qualified name and port number that other tasks ("clients") can use to connect to this service.</p> <p>Each name and port mapping must be unique within the namespace.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
)

export type ServiceConnectClientAlias = typeof ServiceConnectClientAliasSchema.infer

export const ServiceConnectClientAliasListSchema = type(ServiceConnectClientAliasSchema).array()

export type ServiceConnectClientAliasList = typeof ServiceConnectClientAliasListSchema.infer

export const ServiceConnectServiceSchema = type({
  portName: type(StringSchema).and(
    type('unknown').describe(
      'The <code>portName</code> must match the name of one of the <code>portMappings</code> from all the containers in the task definition of this Amazon ECS service.',
    ),
  ),
  'discoveryName?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The <code>discoveryName</code> is the name of the new Cloud Map service that Amazon ECS creates for this Amazon ECS service. This must be unique within the Cloud Map namespace. The name can contain up to 64 characters. The name can include lowercase letters, numbers, underscores (_), and hyphens (-). The name can't start with a hyphen.</p> <p>If the <code>discoveryName</code> isn't specified, the port mapping name from the task definition is used in <code>portName.namespace</code>.</p>",
    ),
  ),
  'clientAliases?': type(ServiceConnectClientAliasListSchema).and(
    type('unknown').describe(
      '<p>The list of client aliases for this Service Connect service. You use these to assign names that can be used by client applications. The maximum number of client aliases that you can have in this list is 1.</p> <p>Each alias ("endpoint") is a fully-qualified name and port number that other Amazon ECS tasks ("clients") can use to connect to this service.</p> <p>Each name and port mapping must be unique within the namespace.</p> <p>For each <code>ServiceConnectService</code>, you must provide at least one <code>clientAlias</code> with one <code>port</code>.</p>',
    ),
  ),
  'ingressPortOverride?': type(PortNumberSchema).and(
    type('unknown').describe(
      '<p>The port number for the Service Connect proxy to listen on.</p> <p>Use the value of this field to bypass the proxy for traffic on the port number specified in the named <code>portMapping</code> in the task definition of this application, and then use it in your VPC security groups to allow traffic into the proxy for this Amazon ECS service.</p> <p>In <code>awsvpc</code> mode and Fargate, the default value is the container port number. The container port number is in the <code>portMapping</code> in the task definition. In bridge mode, the default value is the ephemeral port of the Service Connect proxy.</p>',
    ),
  ),
}).describe(
  'The Service Connect service object configuration. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
)

export type ServiceConnectService = typeof ServiceConnectServiceSchema.infer

export const ServiceConnectServiceListSchema = type(ServiceConnectServiceSchema).array()

export type ServiceConnectServiceList = typeof ServiceConnectServiceListSchema.infer

export const LogDriverSchema = type(
  "'json-file' | 'syslog' | 'journald' | 'gelf' | 'fluentd' | 'awslogs' | 'splunk' | 'awsfirelens'",
)

export type LogDriver = typeof LogDriverSchema.infer

export const LogConfigurationOptionsMapSchema = type({ '[string]': StringSchema })

export type LogConfigurationOptionsMap = typeof LogConfigurationOptionsMapSchema.infer

export const SecretSchema = type({
  name: type(StringSchema).and(type('unknown').describe('The name of the secret.')),
  valueFrom: type(StringSchema).and(
    type('unknown').describe(
      '<p>The secret to expose to the container. The supported values are either the full ARN of the Secrets Manager secret or the full ARN of the parameter in the SSM Parameter Store.</p> <p>For information about the require Identity and Access Management permissions, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/specifying-sensitive-data-secrets.html#secrets-iam">Required IAM permissions for Amazon ECS secrets</a> (for Secrets Manager) or <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/specifying-sensitive-data-parameters.html">Required IAM permissions for Amazon ECS secrets</a> (for Systems Manager Parameter store) in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <note> <p>If the SSM Parameter Store parameter exists in the same Region as the task you\'re launching, then you can use either the full ARN or name of the parameter. If the parameter exists in a different Region, then the full ARN must be specified.</p> </note>',
    ),
  ),
}).describe(
  '<p>An object representing the secret to expose to your container. Secrets can be exposed to a container in the following ways:</p> <ul> <li> <p>To inject sensitive data into your containers as environment variables, use the <code>secrets</code> container definition parameter.</p> </li> <li> <p>To reference sensitive information in the log configuration of a container, use the <code>secretOptions</code> container definition parameter.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/specifying-sensitive-data.html">Specifying sensitive data</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
)

export type Secret = typeof SecretSchema.infer

export const SecretListSchema = type(SecretSchema).array()

export type SecretList = typeof SecretListSchema.infer

export const LogConfigurationSchema = type({
  logDriver: type(LogDriverSchema).and(
    type('unknown').describe(
      '<p>The log driver to use for the container.</p> <p>For tasks on Fargate, the supported log drivers are <code>awslogs</code>, <code>splunk</code>, and <code>awsfirelens</code>.</p> <p>For tasks hosted on Amazon EC2 instances, the supported log drivers are <code>awslogs</code>, <code>fluentd</code>, <code>gelf</code>, <code>json-file</code>, <code>journald</code>, <code>logentries</code>,<code>syslog</code>, <code>splunk</code>, and <code>awsfirelens</code>.</p> <p>For more information about using the <code>awslogs</code> log driver, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_awslogs.html">Using the awslogs log driver</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>For more information about using the <code>awsfirelens</code> log driver, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_firelens.html">Custom log routing</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <note> <p>If you have a custom driver that isn\'t listed, you can fork the Amazon ECS container agent project that\'s <a href="https://github.com/aws/amazon-ecs-agent">available on GitHub</a> and customize it to work with that driver. We encourage you to submit pull requests for changes that you would like to have included. However, we don\'t currently provide support for running modified copies of this software.</p> </note>',
    ),
  ),
  'options?': type(LogConfigurationOptionsMapSchema).and(
    type('unknown').describe(
      "The configuration options to send to the log driver. This parameter requires version 1.19 of the Docker Remote API or greater on your container instance. To check the Docker Remote API version on your container instance, log in to your container instance and run the following command: <code>sudo docker version --format '{{.Server.APIVersion}}'</code> ",
    ),
  ),
  'secretOptions?': type(SecretListSchema).and(
    type('unknown').describe(
      'The secrets to pass to the log configuration. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/specifying-sensitive-data.html">Specifying sensitive data</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
}).describe(
  '<p>The log configuration for the container. This parameter maps to <code>LogConfig</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--log-driver</code> option to <a href="https://docs.docker.com/engine/reference/commandline/run/"> <code>docker run</code> </a>.</p> <p>By default, containers use the same logging driver that the Docker daemon uses. However, the container might use a different logging driver than the Docker daemon by specifying a log driver configuration in the container definition. For more information about the options for different supported log drivers, see <a href="https://docs.docker.com/engine/admin/logging/overview/">Configure logging drivers</a> in the Docker documentation.</p> <p>Understand the following when specifying a log configuration for your containers.</p> <ul> <li> <p>Amazon ECS currently supports a subset of the logging drivers available to the Docker daemon. Additional log drivers may be available in future releases of the Amazon ECS container agent.</p> <p>For tasks on Fargate, the supported log drivers are <code>awslogs</code>, <code>splunk</code>, and <code>awsfirelens</code>.</p> <p>For tasks hosted on Amazon EC2 instances, the supported log drivers are <code>awslogs</code>, <code>fluentd</code>, <code>gelf</code>, <code>json-file</code>, <code>journald</code>, <code>logentries</code>,<code>syslog</code>, <code>splunk</code>, and <code>awsfirelens</code>.</p> </li> <li> <p>This parameter requires version 1.18 of the Docker Remote API or greater on your container instance.</p> </li> <li> <p>For tasks that are hosted on Amazon EC2 instances, the Amazon ECS container agent must register the available logging drivers with the <code>ECS_AVAILABLE_LOGGING_DRIVERS</code> environment variable before containers placed on that instance can use these log configuration options. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-config.html">Amazon ECS container agent configuration</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> </li> <li> <p>For tasks that are on Fargate, because you don\'t have access to the underlying infrastructure your tasks are hosted on, any additional software needed must be installed outside of the task. For example, the Fluentd output aggregators or a remote host running Logstash to send Gelf logs to.</p> </li> </ul>',
)

export type LogConfiguration = typeof LogConfigurationSchema.infer

export const ServiceConnectConfigurationSchema = type({
  enabled: type(BooleanSchema).and(
    type('unknown').describe('Specifies whether to use Service Connect with this service.'),
  ),
  'namespace?': type(StringSchema).and(
    type('unknown').describe(
      'The namespace name or full Amazon Resource Name (ARN) of the Cloud Map namespace for use with Service Connect. The namespace must be in the same Amazon Web Services Region as the Amazon ECS service and cluster. The type of namespace doesn\'t affect Service Connect. For more information about Cloud Map, see <a href="https://docs.aws.amazon.com/cloud-map/latest/dg/working-with-services.html">Working with Services</a> in the <i>Cloud Map Developer Guide</i>.',
    ),
  ),
  'services?': type(ServiceConnectServiceListSchema).and(
    type('unknown').describe(
      '<p>The list of Service Connect service objects. These are names and aliases (also known as endpoints) that are used by other Amazon ECS services to connect to this service. </p> <p>This field is not required for a "client" Amazon ECS service that\'s a member of a namespace only to connect to other services within the namespace. An example of this would be a frontend application that accepts incoming requests from either a load balancer that\'s attached to the service or by other means.</p> <p>An object selects a port from the task definition, assigns a name for the Cloud Map service, and a list of aliases (endpoints) and ports for client applications to refer to this service.</p>',
    ),
  ),
  'logConfiguration?': LogConfigurationSchema,
}).describe(
  '<p>The Service Connect configuration of your Amazon ECS service. The configuration for this service to discover and connect to services, and be discovered by, and connected from, other services within a namespace.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
)

export type ServiceConnectConfiguration = typeof ServiceConnectConfigurationSchema.infer

export const ServiceConnectServiceResourceSchema = type({
  'discoveryName?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The discovery name of this Service Connect resource.</p> <p>The <code>discoveryName</code> is the name of the new Cloud Map service that Amazon ECS creates for this Amazon ECS service. This must be unique within the Cloud Map namespace. The name can contain up to 64 characters. The name can include lowercase letters, numbers, underscores (_), and hyphens (-). The name can't start with a hyphen.</p> <p>If the <code>discoveryName</code> isn't specified, the port mapping name from the task definition is used in <code>portName.namespace</code>.</p>",
    ),
  ),
  'discoveryArn?': type(StringSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) for the namespace in Cloud Map that matches the discovery name for this Service Connect resource. You can use this ARN in other integrations with Cloud Map. However, Service Connect can't ensure connectivity outside of Amazon ECS.",
    ),
  ),
}).describe(
  "<p>The Service Connect resource. Each configuration maps a discovery name to a Cloud Map service name. The data is stored in Cloud Map as part of the Service Connect configuration for each discovery name of this Amazon ECS service.</p> <p>A task can resolve the <code>dnsName</code> for each of the <code>clientAliases</code> of a service. However a task can't resolve the discovery names. If you want to connect to a service, refer to the <code>ServiceConnectConfiguration</code> of that service for the list of <code>clientAliases</code> that you can use.</p>",
)

export type ServiceConnectServiceResource = typeof ServiceConnectServiceResourceSchema.infer

export const ServiceConnectServiceResourceListSchema = type(
  ServiceConnectServiceResourceSchema,
).array()

export type ServiceConnectServiceResourceList = typeof ServiceConnectServiceResourceListSchema.infer

export const DeploymentSchema = type({
  'id?': type(StringSchema).and(type('unknown').describe('The ID of the deployment.')),
  'status?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The status of the deployment. The following describes each state.</p> <dl> <dt>PRIMARY</dt> <dd> <p>The most recent deployment of a service.</p> </dd> <dt>ACTIVE</dt> <dd> <p>A service deployment that still has running tasks, but are in the process of being replaced with a new <code>PRIMARY</code> deployment.</p> </dd> <dt>INACTIVE</dt> <dd> <p>A deployment that has been completely replaced.</p> </dd> </dl>',
    ),
  ),
  'taskDefinition?': type(StringSchema).and(
    type('unknown').describe(
      'The most recent task definition that was specified for the tasks in the service to use.',
    ),
  ),
  'desiredCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The most recent desired count of tasks that was specified for the service to deploy or maintain.',
    ),
  ),
  'pendingCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of tasks in the deployment that are in the <code>PENDING</code> status.',
    ),
  ),
  'runningCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of tasks in the deployment that are in the <code>RUNNING</code> status.',
    ),
  ),
  'failedTasks?': type(IntegerSchema).and(
    type('unknown').describe(
      "<p>The number of consecutively failed tasks in the deployment. A task is considered a failure if the service scheduler can't launch the task, the task doesn't transition to a <code>RUNNING</code> state, or if it fails any of its defined health checks and is stopped.</p> <note> <p>Once a service deployment has one or more successfully running tasks, the failed task count resets to zero and stops being evaluated.</p> </note>",
    ),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix timestamp for the time when the service deployment was created.',
    ),
  ),
  'updatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix timestamp for the time when the service deployment was last updated.',
    ),
  ),
  'capacityProviderStrategy?': type(CapacityProviderStrategySchema).and(
    type('unknown').describe('The capacity provider strategy that the deployment is using.'),
  ),
  'launchType?': type(LaunchTypeSchema).and(
    type('unknown').describe(
      'The launch type the tasks in the service are using. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html">Amazon ECS Launch Types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  'platformVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The platform version that your tasks in the service run on. A platform version is only specified for tasks using the Fargate launch type. If one isn\'t specified, the <code>LATEST</code> platform version is used. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate Platform Versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  'platformFamily?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The operating system that your tasks in the service, or tasks are running on. A platform family is specified only for tasks using the Fargate launch type. </p> <p> All tasks that run as part of this service must use the same <code>platformFamily</code> value as the service, for example, <code> LINUX.</code>.</p>',
    ),
  ),
  'networkConfiguration?': type(NetworkConfigurationSchema).and(
    type('unknown').describe(
      'The VPC subnet and security group configuration for tasks that receive their own elastic network interface by using the <code>awsvpc</code> networking mode.',
    ),
  ),
  'rolloutState?': type(DeploymentRolloutStateSchema).and(
    type('unknown').describe(
      "<note> <p>The <code>rolloutState</code> of a service is only returned for services that use the rolling update (<code>ECS</code>) deployment type that aren't behind a Classic Load Balancer.</p> </note> <p>The rollout state of the deployment. When a service deployment is started, it begins in an <code>IN_PROGRESS</code> state. When the service reaches a steady state, the deployment transitions to a <code>COMPLETED</code> state. If the service fails to reach a steady state and circuit breaker is turned on, the deployment transitions to a <code>FAILED</code> state. A deployment in <code>FAILED</code> state doesn't launch any new tasks. For more information, see <a>DeploymentCircuitBreaker</a>.</p>",
    ),
  ),
  'rolloutStateReason?': type(StringSchema).and(
    type('unknown').describe('A description of the rollout state of a deployment.'),
  ),
  'serviceConnectConfiguration?': type(ServiceConnectConfigurationSchema).and(
    type('unknown').describe(
      '<p>The details of the Service Connect configuration that\'s used by this deployment. Compare the configuration between multiple deployments when troubleshooting issues with new deployments.</p> <p>The configuration for this service to discover and connect to services, and be discovered by, and connected from, other services within a namespace.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    ),
  ),
  'serviceConnectResources?': type(ServiceConnectServiceResourceListSchema).and(
    type('unknown').describe(
      'The list of Service Connect resources that are associated with this deployment. Each list entry maps a discovery name to a Cloud Map service name.',
    ),
  ),
}).describe(
  'The details of an Amazon ECS service deployment. This is used only when a service uses the <code>ECS</code> deployment controller type.',
)

export type Deployment = typeof DeploymentSchema.infer

export const DeploymentsSchema = type(DeploymentSchema).array()

export type Deployments = typeof DeploymentsSchema.infer

export const ServiceEventSchema = type({
  'id?': type(StringSchema).and(type('unknown').describe('The ID string for the event.')),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp for the time when the event was triggered.'),
  ),
  'message?': type(StringSchema).and(type('unknown').describe('The event message.')),
}).describe("The details for an event that's associated with a service.")

export type ServiceEvent = typeof ServiceEventSchema.infer

export const ServiceEventsSchema = type(ServiceEventSchema).array()

export type ServiceEvents = typeof ServiceEventsSchema.infer

export const PlacementConstraintTypeSchema = type("'distinctInstance' | 'memberOf'")

export type PlacementConstraintType = typeof PlacementConstraintTypeSchema.infer

export const PlacementConstraintSchema = type({
  'type?': type(PlacementConstraintTypeSchema).and(
    type('unknown').describe(
      'The type of constraint. Use <code>distinctInstance</code> to ensure that each task in a particular group is running on a different container instance. Use <code>memberOf</code> to restrict the selection to a group of valid candidates.',
    ),
  ),
  'expression?': type(StringSchema).and(
    type('unknown').describe(
      'A cluster query language expression to apply to the constraint. The expression can have a maximum length of 2000 characters. You can\'t specify an expression if the constraint type is <code>distinctInstance</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-query-language.html">Cluster query language</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
}).describe(
  '<p>An object representing a constraint on task placement. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html">Task placement constraints</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <note> <p>If you\'re using the Fargate launch type, task placement constraints aren\'t supported.</p> </note>',
)

export type PlacementConstraint = typeof PlacementConstraintSchema.infer

export const PlacementConstraintsSchema = type(PlacementConstraintSchema).array()

export type PlacementConstraints = typeof PlacementConstraintsSchema.infer

export const PlacementStrategyTypeSchema = type("'random' | 'spread' | 'binpack'")

export type PlacementStrategyType = typeof PlacementStrategyTypeSchema.infer

export const PlacementStrategySchema = type({
  'type?': type(PlacementStrategyTypeSchema).and(
    type('unknown').describe(
      "The type of placement strategy. The <code>random</code> placement strategy randomly places tasks on available candidates. The <code>spread</code> placement strategy spreads placement across available candidates evenly based on the <code>field</code> parameter. The <code>binpack</code> strategy places tasks on available candidates that have the least available amount of the resource that's specified with the <code>field</code> parameter. For example, if you binpack on memory, a task is placed on the instance with the least amount of remaining memory but still enough to run the task.",
    ),
  ),
  'field?': type(StringSchema).and(
    type('unknown').describe(
      "The field to apply the placement strategy against. For the <code>spread</code> placement strategy, valid values are <code>instanceId</code> (or <code>host</code>, which has the same effect), or any platform or custom attribute that's applied to a container instance, such as <code>attribute:ecs.availability-zone</code>. For the <code>binpack</code> placement strategy, valid values are <code>cpu</code> and <code>memory</code>. For the <code>random</code> placement strategy, this field is not used.",
    ),
  ),
}).describe(
  'The task placement strategy for a task or service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-strategies.html">Task placement strategies</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
)

export type PlacementStrategy = typeof PlacementStrategySchema.infer

export const PlacementStrategiesSchema = type(PlacementStrategySchema).array()

export type PlacementStrategies = typeof PlacementStrategiesSchema.infer

export const SchedulingStrategySchema = type("'REPLICA' | 'DAEMON'")

export type SchedulingStrategy = typeof SchedulingStrategySchema.infer

export const DeploymentControllerTypeSchema = type("'ECS' | 'CODE_DEPLOY' | 'EXTERNAL'")

export type DeploymentControllerType = typeof DeploymentControllerTypeSchema.infer

export const DeploymentControllerSchema = type({
  type: type(DeploymentControllerTypeSchema).and(
    type('unknown').describe(
      '<p>The deployment controller type to use.</p> <p>There are three deployment controller types available:</p> <dl> <dt>ECS</dt> <dd> <p>The rolling update (<code>ECS</code>) deployment type involves replacing the current running version of the container with the latest version. The number of containers Amazon ECS adds or removes from the service during a rolling update is controlled by adjusting the minimum and maximum number of healthy tasks allowed during a service deployment, as specified in the <a>DeploymentConfiguration</a>.</p> </dd> <dt>CODE_DEPLOY</dt> <dd> <p>The blue/green (<code>CODE_DEPLOY</code>) deployment type uses the blue/green deployment model powered by CodeDeploy, which allows you to verify a new deployment of a service before sending production traffic to it.</p> </dd> <dt>EXTERNAL</dt> <dd> <p>The external (<code>EXTERNAL</code>) deployment type enables you to use any third-party deployment controller for full control over the deployment process for an Amazon ECS service.</p> </dd> </dl>',
    ),
  ),
}).describe(
  'The deployment controller to use for the service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html">Amazon ECS deployment types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
)

export type DeploymentController = typeof DeploymentControllerSchema.infer

export const PropagateTagsSchema = type("'TASK_DEFINITION' | 'SERVICE' | 'NONE'")

export type PropagateTags = typeof PropagateTagsSchema.infer

export const ServiceSchema = type({
  'serviceArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN that identifies the service. For more information about the ARN format, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-account-settings.html#ecs-resource-ids">Amazon Resource Name (ARN)</a> in the <i>Amazon ECS Developer Guide</i>.',
    ),
  ),
  'serviceName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of your service. Up to 255 letters (uppercase and lowercase), numbers, underscores, and hyphens are allowed. Service names must be unique within a cluster. However, you can have similarly named services in multiple clusters within a Region or across multiple Regions.',
    ),
  ),
  'clusterArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the cluster that hosts the service.',
    ),
  ),
  'loadBalancers?': type(LoadBalancersSchema).and(
    type('unknown').describe(
      'A list of Elastic Load Balancing load balancer objects. It contains the load balancer name, the container name, and the container port to access from the load balancer. The container name is as it appears in a container definition.',
    ),
  ),
  'serviceRegistries?': type(ServiceRegistriesSchema).and(
    type('unknown').describe(
      'The details for the service discovery registries to assign to this service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-discovery.html">Service Discovery</a>.',
    ),
  ),
  'status?': type(StringSchema).and(
    type('unknown').describe(
      'The status of the service. The valid values are <code>ACTIVE</code>, <code>DRAINING</code>, or <code>INACTIVE</code>.',
    ),
  ),
  'desiredCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The desired number of instantiations of the task definition to keep running on the service. This value is specified when the service is created with <a>CreateService</a>, and it can be modified with <a>UpdateService</a>.',
    ),
  ),
  'runningCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of tasks in the cluster that are in the <code>RUNNING</code> state.',
    ),
  ),
  'pendingCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of tasks in the cluster that are in the <code>PENDING</code> state.',
    ),
  ),
  'launchType?': type(LaunchTypeSchema).and(
    type('unknown').describe(
      'The launch type the service is using. When using the DescribeServices API, this field is omitted if the service was created using a capacity provider strategy.',
    ),
  ),
  'capacityProviderStrategy?': type(CapacityProviderStrategySchema).and(
    type('unknown').describe(
      'The capacity provider strategy the service uses. When using the DescribeServices API, this field is omitted if the service was created using a launch type.',
    ),
  ),
  'platformVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The platform version to run your service on. A platform version is only specified for tasks that are hosted on Fargate. If one isn\'t specified, the <code>LATEST</code> platform version is used. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate Platform Versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  'platformFamily?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The operating system that your tasks in the service run on. A platform family is specified only for tasks using the Fargate launch type. </p> <p> All tasks that run as part of this service must use the same <code>platformFamily</code> value as the service (for example, <code>LINUX</code>).</p>',
    ),
  ),
  'taskDefinition?': type(StringSchema).and(
    type('unknown').describe(
      'The task definition to use for tasks in the service. This value is specified when the service is created with <a>CreateService</a>, and it can be modified with <a>UpdateService</a>.',
    ),
  ),
  'deploymentConfiguration?': type(DeploymentConfigurationSchema).and(
    type('unknown').describe(
      'Optional deployment parameters that control how many tasks run during the deployment and the ordering of stopping and starting tasks.',
    ),
  ),
  'taskSets?': type(TaskSetsSchema).and(
    type('unknown').describe(
      'Information about a set of Amazon ECS tasks in either an CodeDeploy or an <code>EXTERNAL</code> deployment. An Amazon ECS task set includes details such as the desired number of tasks, how many tasks are running, and whether the task set serves production traffic.',
    ),
  ),
  'deployments?': type(DeploymentsSchema).and(
    type('unknown').describe('The current state of deployments for the service.'),
  ),
  'roleArn?': type(StringSchema).and(
    type('unknown').describe(
      "The ARN of the IAM role that's associated with the service. It allows the Amazon ECS container agent to register container instances with an Elastic Load Balancing load balancer.",
    ),
  ),
  'events?': type(ServiceEventsSchema).and(
    type('unknown').describe(
      'The event stream for your service. A maximum of 100 of the latest events are displayed.',
    ),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp for the time when the service was created.'),
  ),
  'placementConstraints?': type(PlacementConstraintsSchema).and(
    type('unknown').describe('The placement constraints for the tasks in the service.'),
  ),
  'placementStrategy?': type(PlacementStrategiesSchema).and(
    type('unknown').describe(
      'The placement strategy that determines how tasks for the service are placed.',
    ),
  ),
  'networkConfiguration?': type(NetworkConfigurationSchema).and(
    type('unknown').describe(
      'The VPC subnet and security group configuration for tasks that receive their own elastic network interface by using the <code>awsvpc</code> networking mode.',
    ),
  ),
  'healthCheckGracePeriodSeconds?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      'The period of time, in seconds, that the Amazon ECS service scheduler ignores unhealthy Elastic Load Balancing target health checks after a task has first started.',
    ),
  ),
  'schedulingStrategy?': type(SchedulingStrategySchema).and(
    type('unknown').describe(
      '<p>The scheduling strategy to use for the service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_services.html">Services</a>.</p> <p>There are two service scheduler strategies available.</p> <ul> <li> <p> <code>REPLICA</code>-The replica scheduling strategy places and maintains the desired number of tasks across your cluster. By default, the service scheduler spreads tasks across Availability Zones. You can use task placement strategies and constraints to customize task placement decisions.</p> </li> <li> <p> <code>DAEMON</code>-The daemon scheduling strategy deploys exactly one task on each active container instance. This task meets all of the task placement constraints that you specify in your cluster. The service scheduler also evaluates the task placement constraints for running tasks. It stop tasks that don\'t meet the placement constraints.</p> <note> <p>Fargate tasks don\'t support the <code>DAEMON</code> scheduling strategy.</p> </note> </li> </ul>',
    ),
  ),
  'deploymentController?': type(DeploymentControllerSchema).and(
    type('unknown').describe('The deployment controller type the service is using. '),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>The metadata that you apply to the service to help you categorize and organize them. Each tag consists of a key and an optional value. You define bot the key and value.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
    ),
  ),
  'createdBy?': type(StringSchema).and(
    type('unknown').describe('The principal that created the service.'),
  ),
  'enableECSManagedTags?': type(BooleanSchema).and(
    type('unknown').describe(
      'Determines whether to use Amazon ECS managed tags for the tasks in the service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-using-tags.html">Tagging Your Amazon ECS Resources</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  'propagateTags?': type(PropagateTagsSchema).and(
    type('unknown').describe(
      "Determines whether to propagate the tags from the task definition or the service to the task. If no value is specified, the tags aren't propagated.",
    ),
  ),
  'enableExecuteCommand?': type(BooleanSchema).and(
    type('unknown').describe(
      'Determines whether the execute command functionality is turned on for the service. If <code>true</code>, the execute command functionality is turned on for all containers in tasks as part of the service.',
    ),
  ),
}).describe('Details on a service within a cluster.')

export type Service = typeof ServiceSchema.infer

export const CreateServiceResponseSchema = type({
  'service?': type(ServiceSchema).and(
    type('unknown').describe(
      '<p>The full description of your service following the create call.</p> <p>A service will return either a <code>capacityProviderStrategy</code> or <code>launchType</code> parameter, but not both, depending where one was specified when it was created.</p> <p>If a service is using the <code>ECS</code> deployment controller, the <code>deploymentController</code> and <code>taskSets</code> parameters will not be returned.</p> <p>if the service uses the <code>CODE_DEPLOY</code> deployment controller, the <code>deploymentController</code>, <code>taskSets</code> and <code>deployments</code> parameters will be returned, however the <code>deployments</code> parameter will be an empty list.</p>',
    ),
  ),
})

export type CreateServiceResponse = typeof CreateServiceResponseSchema.infer

export const CreateServiceRequestSchema = type({
  'cluster?': type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster that you run your service on. If you do not specify a cluster, the default cluster is assumed.',
    ),
  ),
  serviceName: type(StringSchema).and(
    type('unknown').describe(
      'The name of your service. Up to 255 letters (uppercase and lowercase), numbers, underscores, and hyphens are allowed. Service names must be unique within a cluster, but you can have similarly named services in multiple clusters within a Region or across multiple Regions.',
    ),
  ),
  'taskDefinition?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The <code>family</code> and <code>revision</code> (<code>family:revision</code>) or full ARN of the task definition to run in your service. If a <code>revision</code> isn\'t specified, the latest <code>ACTIVE</code> revision is used.</p> <p>A task definition must be specified if the service uses either the <code>ECS</code> or <code>CODE_DEPLOY</code> deployment controllers.</p> <p>For more information about deployment types, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html">Amazon ECS deployment types</a>.</p>',
    ),
  ),
  'loadBalancers?': type(LoadBalancersSchema).and(
    type('unknown').describe(
      '<p>A load balancer object representing the load balancers to use with your service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-load-balancing.html">Service load balancing</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>If the service uses the rolling update (<code>ECS</code>) deployment controller and using either an Application Load Balancer or Network Load Balancer, you must specify one or more target group ARNs to attach to the service. The service-linked role is required for services that use multiple target groups. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using-service-linked-roles.html">Using service-linked roles for Amazon ECS</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>If the service uses the <code>CODE_DEPLOY</code> deployment controller, the service is required to use either an Application Load Balancer or Network Load Balancer. When creating an CodeDeploy deployment group, you specify two target groups (referred to as a <code>targetGroupPair</code>). During a deployment, CodeDeploy determines which task set in your service has the status <code>PRIMARY</code>, and it associates one target group with it. Then, it also associates the other target group with the replacement task set. The load balancer can also have up to two listeners: a required listener for production traffic and an optional listener that you can use to perform validation tests with Lambda functions before routing production traffic to it.</p> <p>If you use the <code>CODE_DEPLOY</code> deployment controller, these values can be changed when updating the service.</p> <p>For Application Load Balancers and Network Load Balancers, this object must contain the load balancer target group ARN, the container name, and the container port to access from the load balancer. The container name must be as it appears in a container definition. The load balancer name parameter must be omitted. When a task from this service is placed on a container instance, the container instance and port combination is registered as a target in the target group that\'s specified here.</p> <p>For Classic Load Balancers, this object must contain the load balancer name, the container name , and the container port to access from the load balancer. The container name must be as it appears in a container definition. The target group ARN parameter must be omitted. When a task from this service is placed on a container instance, the container instance is registered with the load balancer that\'s specified here.</p> <p>Services with tasks that use the <code>awsvpc</code> network mode (for example, those with the Fargate launch type) only support Application Load Balancers and Network Load Balancers. Classic Load Balancers aren\'t supported. Also, when you create any target groups for these services, you must choose <code>ip</code> as the target type, not <code>instance</code>. This is because tasks that use the <code>awsvpc</code> network mode are associated with an elastic network interface, not an Amazon EC2 instance.</p>',
    ),
  ),
  'serviceRegistries?': type(ServiceRegistriesSchema).and(
    type('unknown').describe(
      '<p>The details of the service discovery registry to associate with this service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-discovery.html">Service discovery</a>.</p> <note> <p>Each service may be associated with one service registry. Multiple service registries for each service isn\'t supported.</p> </note>',
    ),
  ),
  'desiredCount?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      "<p>The number of instantiations of the specified task definition to place and keep running in your service.</p> <p>This is required if <code>schedulingStrategy</code> is <code>REPLICA</code> or isn't specified. If <code>schedulingStrategy</code> is <code>DAEMON</code> then this isn't required.</p>",
    ),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'An identifier that you provide to ensure the idempotency of the request. It must be unique and is case sensitive. Up to 32 ASCII characters are allowed.',
    ),
  ),
  'launchType?': type(LaunchTypeSchema).and(
    type('unknown').describe(
      '<p>The infrastructure that you run your service on. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html">Amazon ECS launch types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>The <code>FARGATE</code> launch type runs your tasks on Fargate On-Demand infrastructure.</p> <note> <p>Fargate Spot infrastructure is available for use but a capacity provider strategy must be used. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/userguide/fargate-capacity-providers.html">Fargate capacity providers</a> in the <i>Amazon ECS User Guide for Fargate</i>.</p> </note> <p>The <code>EC2</code> launch type runs your tasks on Amazon EC2 instances registered to your cluster.</p> <p>The <code>EXTERNAL</code> launch type runs your tasks on your on-premises server or virtual machine (VM) capacity registered to your cluster.</p> <p>A service can use either a launch type or a capacity provider strategy. If a <code>launchType</code> is specified, the <code>capacityProviderStrategy</code> parameter must be omitted.</p>',
    ),
  ),
  'capacityProviderStrategy?': type(CapacityProviderStrategySchema).and(
    type('unknown').describe(
      '<p>The capacity provider strategy to use for the service.</p> <p>If a <code>capacityProviderStrategy</code> is specified, the <code>launchType</code> parameter must be omitted. If no <code>capacityProviderStrategy</code> or <code>launchType</code> is specified, the <code>defaultCapacityProviderStrategy</code> for the cluster is used.</p> <p>A capacity provider strategy may contain a maximum of 6 capacity providers.</p>',
    ),
  ),
  'platformVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The platform version that your tasks in the service are running on. A platform version is specified only for tasks using the Fargate launch type. If one isn\'t specified, the <code>LATEST</code> platform version is used. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate platform versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  'role?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name or full Amazon Resource Name (ARN) of the IAM role that allows Amazon ECS to make calls to your load balancer on your behalf. This parameter is only permitted if you are using a load balancer with your service and your task definition doesn\'t use the <code>awsvpc</code> network mode. If you specify the <code>role</code> parameter, you must also specify a load balancer object with the <code>loadBalancers</code> parameter.</p> <important> <p>If your account has already created the Amazon ECS service-linked role, that role is used for your service unless you specify a role here. The service-linked role is required if your task definition uses the <code>awsvpc</code> network mode or if the service is configured to use service discovery, an external deployment controller, multiple target groups, or Elastic Inference accelerators in which case you don\'t specify a role here. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using-service-linked-roles.html">Using service-linked roles for Amazon ECS</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> </important> <p>If your specified role has a path other than <code>/</code>, then you must either specify the full role ARN (this is recommended) or prefix the role name with the path. For example, if a role with the name <code>bar</code> has a path of <code>/foo/</code> then you would specify <code>/foo/bar</code> as the role name. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-friendly-names">Friendly names and paths</a> in the <i>IAM User Guide</i>.</p>',
    ),
  ),
  'deploymentConfiguration?': type(DeploymentConfigurationSchema).and(
    type('unknown').describe(
      'Optional deployment parameters that control how many tasks run during the deployment and the ordering of stopping and starting tasks.',
    ),
  ),
  'placementConstraints?': type(PlacementConstraintsSchema).and(
    type('unknown').describe(
      'An array of placement constraint objects to use for tasks in your service. You can specify a maximum of 10 constraints for each task. This limit includes constraints in the task definition and those specified at runtime.',
    ),
  ),
  'placementStrategy?': type(PlacementStrategiesSchema).and(
    type('unknown').describe(
      'The placement strategy objects to use for tasks in your service. You can specify a maximum of 5 strategy rules for each service.',
    ),
  ),
  'networkConfiguration?': type(NetworkConfigurationSchema).and(
    type('unknown').describe(
      'The network configuration for the service. This parameter is required for task definitions that use the <code>awsvpc</code> network mode to receive their own elastic network interface, and it isn\'t supported for other network modes. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-networking.html">Task networking</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  'healthCheckGracePeriodSeconds?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      '<p>The period of time, in seconds, that the Amazon ECS service scheduler ignores unhealthy Elastic Load Balancing target health checks after a task has first started. This is only used when your service is configured to use a load balancer. If your service has a load balancer defined and you don\'t specify a health check grace period value, the default value of <code>0</code> is used.</p> <p>If you do not use an Elastic Load Balancing, we recommend that you use the <code>startPeriod</code> in the task definition health check parameters. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_HealthCheck.html">Health check</a>.</p> <p>If your service\'s tasks take a while to start and respond to Elastic Load Balancing health checks, you can specify a health check grace period of up to 2,147,483,647 seconds (about 69 years). During that time, the Amazon ECS service scheduler ignores health check status. This grace period can prevent the service scheduler from marking tasks as unhealthy and stopping them before they have time to come up.</p>',
    ),
  ),
  'schedulingStrategy?': type(SchedulingStrategySchema).and(
    type('unknown').describe(
      "<p>The scheduling strategy to use for the service. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_services.html\">Services</a>.</p> <p>There are two service scheduler strategies available:</p> <ul> <li> <p> <code>REPLICA</code>-The replica scheduling strategy places and maintains the desired number of tasks across your cluster. By default, the service scheduler spreads tasks across Availability Zones. You can use task placement strategies and constraints to customize task placement decisions. This scheduler strategy is required if the service uses the <code>CODE_DEPLOY</code> or <code>EXTERNAL</code> deployment controller types.</p> </li> <li> <p> <code>DAEMON</code>-The daemon scheduling strategy deploys exactly one task on each active container instance that meets all of the task placement constraints that you specify in your cluster. The service scheduler also evaluates the task placement constraints for running tasks and will stop tasks that don't meet the placement constraints. When you're using this strategy, you don't need to specify a desired number of tasks, a task placement strategy, or use Service Auto Scaling policies.</p> <note> <p>Tasks using the Fargate launch type or the <code>CODE_DEPLOY</code> or <code>EXTERNAL</code> deployment controller types don't support the <code>DAEMON</code> scheduling strategy.</p> </note> </li> </ul>",
    ),
  ),
  'deploymentController?': type(DeploymentControllerSchema).and(
    type('unknown').describe(
      'The deployment controller to use for the service. If no deployment controller is specified, the default value of <code>ECS</code> is used.',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>The metadata that you apply to the service to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define. When a service is deleted, the tags are deleted as well.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
    ),
  ),
  'enableECSManagedTags?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Specifies whether to turn on Amazon ECS managed tags for the tasks within the service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-using-tags.html">Tagging your Amazon ECS resources</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>When you use Amazon ECS managed tags, you need to set the <code>propagateTags</code> request parameter.</p>',
    ),
  ),
  'propagateTags?': type(PropagateTagsSchema).and(
    type('unknown').describe(
      '<p>Specifies whether to propagate the tags from the task definition to the task. If no value is specified, the tags aren\'t propagated. Tags can only be propagated to the task during task creation. To add tags to a task after task creation, use the <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_TagResource.html">TagResource</a> API action.</p> <p>The default is <code>NONE</code>.</p>',
    ),
  ),
  'enableExecuteCommand?': type(BooleanSchema).and(
    type('unknown').describe(
      'Determines whether the execute command functionality is turned on for the service. If <code>true</code>, this enables execute command functionality on all containers in the service tasks.',
    ),
  ),
  'serviceConnectConfiguration?': type(ServiceConnectConfigurationSchema).and(
    type('unknown').describe(
      '<p>The configuration for this service to discover and connect to services, and be discovered by, and connected from, other services within a namespace.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    ),
  ),
})

export type CreateServiceRequest = typeof CreateServiceRequestSchema.infer

export const ClusterNotFoundExceptionSchema = type('unknown')

export type ClusterNotFoundException = typeof ClusterNotFoundExceptionSchema.infer

export const UnsupportedFeatureExceptionSchema = type('unknown')

export type UnsupportedFeatureException = typeof UnsupportedFeatureExceptionSchema.infer

export const PlatformUnknownExceptionSchema = type('unknown')

export type PlatformUnknownException = typeof PlatformUnknownExceptionSchema.infer

export const PlatformTaskDefinitionIncompatibilityExceptionSchema = type('unknown')

export type PlatformTaskDefinitionIncompatibilityException =
  typeof PlatformTaskDefinitionIncompatibilityExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const CreateTaskSetResponseSchema = type({
  'taskSet?': type(TaskSetSchema).and(
    type('unknown').describe(
      'Information about a set of Amazon ECS tasks in either an CodeDeploy or an <code>EXTERNAL</code> deployment. A task set includes details such as the desired number of tasks, how many tasks are running, and whether the task set serves production traffic.',
    ),
  ),
})

export type CreateTaskSetResponse = typeof CreateTaskSetResponseSchema.infer

export const CreateTaskSetRequestSchema = type({
  service: type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the service to create the task set in.',
    ),
  ),
  cluster: type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service to create the task set in.',
    ),
  ),
  'externalId?': type(StringSchema).and(
    type('unknown').describe(
      'An optional non-unique tag that identifies this task set in external systems. If the task set is associated with a service discovery registry, the tasks in this task set will have the <code>ECS_TASK_SET_EXTERNAL_ID</code> Cloud Map attribute set to the provided value.',
    ),
  ),
  taskDefinition: type(StringSchema).and(
    type('unknown').describe(
      "The task definition for the tasks in the task set to use. If a revision isn't specified, the latest <code>ACTIVE</code> revision is used.",
    ),
  ),
  'networkConfiguration?': type(NetworkConfigurationSchema).and(
    type('unknown').describe('An object representing the network configuration for a task set.'),
  ),
  'loadBalancers?': type(LoadBalancersSchema).and(
    type('unknown').describe(
      'A load balancer object representing the load balancer to use with the task set. The supported load balancer types are either an Application Load Balancer or a Network Load Balancer.',
    ),
  ),
  'serviceRegistries?': type(ServiceRegistriesSchema).and(
    type('unknown').describe(
      'The details of the service discovery registries to assign to this task set. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-discovery.html">Service discovery</a>.',
    ),
  ),
  'launchType?': type(LaunchTypeSchema).and(
    type('unknown').describe(
      '<p>The launch type that new tasks in the task set uses. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html">Amazon ECS launch types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>If a <code>launchType</code> is specified, the <code>capacityProviderStrategy</code> parameter must be omitted.</p>',
    ),
  ),
  'capacityProviderStrategy?': type(CapacityProviderStrategySchema).and(
    type('unknown').describe(
      '<p>The capacity provider strategy to use for the task set.</p> <p>A capacity provider strategy consists of one or more capacity providers along with the <code>base</code> and <code>weight</code> to assign to them. A capacity provider must be associated with the cluster to be used in a capacity provider strategy. The <a>PutClusterCapacityProviders</a> API is used to associate a capacity provider with a cluster. Only capacity providers with an <code>ACTIVE</code> or <code>UPDATING</code> status can be used.</p> <p>If a <code>capacityProviderStrategy</code> is specified, the <code>launchType</code> parameter must be omitted. If no <code>capacityProviderStrategy</code> or <code>launchType</code> is specified, the <code>defaultCapacityProviderStrategy</code> for the cluster is used.</p> <p>If specifying a capacity provider that uses an Auto Scaling group, the capacity provider must already be created. New capacity providers can be created with the <a>CreateCapacityProvider</a> API operation.</p> <p>To use a Fargate capacity provider, specify either the <code>FARGATE</code> or <code>FARGATE_SPOT</code> capacity providers. The Fargate capacity providers are available to all accounts and only need to be associated with a cluster to be used.</p> <p>The <a>PutClusterCapacityProviders</a> API operation is used to update the list of available capacity providers for a cluster after the cluster is created.</p>',
    ),
  ),
  'platformVersion?': type(StringSchema).and(
    type('unknown').describe(
      "The platform version that the tasks in the task set uses. A platform version is specified only for tasks using the Fargate launch type. If one isn't specified, the <code>LATEST</code> platform version is used.",
    ),
  ),
  'scale?': type(ScaleSchema).and(
    type('unknown').describe(
      'A floating-point percentage of the desired number of tasks to place and keep running in the task set.',
    ),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      "The identifier that you provide to ensure the idempotency of the request. It's case sensitive and must be unique. It can be up to 32 ASCII characters are allowed.",
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>The metadata that you apply to the task set to help you categorize and organize them. Each tag consists of a key and an optional value. You define both. When a service is deleted, the tags are deleted.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
    ),
  ),
})

export type CreateTaskSetRequest = typeof CreateTaskSetRequestSchema.infer

export const ServiceNotFoundExceptionSchema = type('unknown')

export type ServiceNotFoundException = typeof ServiceNotFoundExceptionSchema.infer

export const ServiceNotActiveExceptionSchema = type('unknown')

export type ServiceNotActiveException = typeof ServiceNotActiveExceptionSchema.infer

export const SettingNameSchema = type(
  "'serviceLongArnFormat' | 'taskLongArnFormat' | 'containerInstanceLongArnFormat' | 'awsvpcTrunking' | 'containerInsights' | 'fargateFIPSMode' | 'tagResourceAuthorization'",
)

export type SettingName = typeof SettingNameSchema.infer

export const SettingSchema = type({
  'name?': type(SettingNameSchema).and(type('unknown').describe('The Amazon ECS resource name.')),
  'value?': type(StringSchema).and(
    type('unknown').describe(
      'Determines whether the account setting is on or off for the specified resource.',
    ),
  ),
  'principalArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the principal. It can be a user, role, or the root user. If this field is omitted, the authenticated user is assumed.',
    ),
  ),
}).describe('The current account setting for a resource.')

export type Setting = typeof SettingSchema.infer

export const DeleteAccountSettingResponseSchema = type({
  'setting?': type(SettingSchema).and(
    type('unknown').describe('The account setting for the specified principal ARN.'),
  ),
})

export type DeleteAccountSettingResponse = typeof DeleteAccountSettingResponseSchema.infer

export const DeleteAccountSettingRequestSchema = type({
  name: type(SettingNameSchema).and(
    type('unknown').describe(
      'The resource name to disable the account setting for. If <code>serviceLongArnFormat</code> is specified, the ARN for your Amazon ECS services is affected. If <code>taskLongArnFormat</code> is specified, the ARN and resource ID for your Amazon ECS tasks is affected. If <code>containerInstanceLongArnFormat</code> is specified, the ARN and resource ID for your Amazon ECS container instances is affected. If <code>awsvpcTrunking</code> is specified, the ENI limit for your Amazon ECS container instances is affected.',
    ),
  ),
  'principalArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the principal. It can be an user, role, or the root user. If you specify the root user, it disables the account setting for all users, roles, and the root user of the account unless a user or role explicitly overrides these settings. If this field is omitted, the setting is changed only for the authenticated user.',
    ),
  ),
})

export type DeleteAccountSettingRequest = typeof DeleteAccountSettingRequestSchema.infer

export const TargetTypeSchema = type("'container-instance'")

export type TargetType = typeof TargetTypeSchema.infer

export const AttributeSchema = type({
  name: type(StringSchema).and(
    type('unknown').describe(
      'The name of the attribute. The <code>name</code> must contain between 1 and 128 characters. The name may contain letters (uppercase and lowercase), numbers, hyphens (-), underscores (_), forward slashes (/), back slashes (\\), or periods (.).',
    ),
  ),
  'value?': type(StringSchema).and(
    type('unknown').describe(
      "The value of the attribute. The <code>value</code> must contain between 1 and 128 characters. It can contain letters (uppercase and lowercase), numbers, hyphens (-), underscores (_), periods (.), at signs (@), forward slashes (/), back slashes (\\), colons (:), or spaces. The value can't start or end with a space.",
    ),
  ),
  'targetType?': type(TargetTypeSchema).and(
    type('unknown').describe(
      'The type of the target to attach the attribute with. This parameter is required if you use the short form ID for a resource instead of the full ARN.',
    ),
  ),
  'targetId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the target. You can specify the short form ID for a resource or the full Amazon Resource Name (ARN).',
    ),
  ),
}).describe(
  'An attribute is a name-value pair that\'s associated with an Amazon ECS object. Use attributes to extend the Amazon ECS data model by adding custom metadata to your resources. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html#attributes">Attributes</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
)

export type Attribute = typeof AttributeSchema.infer

export const AttributesSchema = type(AttributeSchema).array()

export type Attributes = typeof AttributesSchema.infer

export const DeleteAttributesResponseSchema = type({
  'attributes?': type(AttributesSchema).and(
    type('unknown').describe(
      'A list of attribute objects that were successfully deleted from your resource.',
    ),
  ),
})

export type DeleteAttributesResponse = typeof DeleteAttributesResponseSchema.infer

export const DeleteAttributesRequestSchema = type({
  'cluster?': type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster that contains the resource to delete attributes. If you do not specify a cluster, the default cluster is assumed.',
    ),
  ),
  attributes: type(AttributesSchema).and(
    type('unknown').describe(
      "The attributes to delete from your resource. You can specify up to 10 attributes for each request. For custom attributes, specify the attribute name and target ID, but don't specify the value. If you specify the target ID using the short form, you must also specify the target type.",
    ),
  ),
})

export type DeleteAttributesRequest = typeof DeleteAttributesRequestSchema.infer

export const TargetNotFoundExceptionSchema = type('unknown')

export type TargetNotFoundException = typeof TargetNotFoundExceptionSchema.infer

export const DeleteCapacityProviderResponseSchema = type({
  'capacityProvider?': type(CapacityProviderSchema).and(
    type('unknown').describe('The details of the capacity provider.'),
  ),
})

export type DeleteCapacityProviderResponse = typeof DeleteCapacityProviderResponseSchema.infer

export const DeleteCapacityProviderRequestSchema = type({
  capacityProvider: type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the capacity provider to delete.',
    ),
  ),
})

export type DeleteCapacityProviderRequest = typeof DeleteCapacityProviderRequestSchema.infer

export const DeleteClusterResponseSchema = type({
  'cluster?': type(ClusterSchema).and(
    type('unknown').describe('The full description of the deleted cluster.'),
  ),
})

export type DeleteClusterResponse = typeof DeleteClusterResponseSchema.infer

export const DeleteClusterRequestSchema = type({
  cluster: type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster to delete.',
    ),
  ),
})

export type DeleteClusterRequest = typeof DeleteClusterRequestSchema.infer

export const ClusterContainsContainerInstancesExceptionSchema = type('unknown')

export type ClusterContainsContainerInstancesException =
  typeof ClusterContainsContainerInstancesExceptionSchema.infer

export const ClusterContainsServicesExceptionSchema = type('unknown')

export type ClusterContainsServicesException = typeof ClusterContainsServicesExceptionSchema.infer

export const ClusterContainsTasksExceptionSchema = type('unknown')

export type ClusterContainsTasksException = typeof ClusterContainsTasksExceptionSchema.infer

export const DeleteServiceResponseSchema = type({
  'service?': type(ServiceSchema).and(
    type('unknown').describe('The full description of the deleted service.'),
  ),
})

export type DeleteServiceResponse = typeof DeleteServiceResponseSchema.infer

export const BoxedBooleanSchema = type('boolean')

export type BoxedBoolean = typeof BoxedBooleanSchema.infer

export const DeleteServiceRequestSchema = type({
  'cluster?': type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service to delete. If you do not specify a cluster, the default cluster is assumed.',
    ),
  ),
  service: type(StringSchema).and(type('unknown').describe('The name of the service to delete.')),
  'force?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      "If <code>true</code>, allows you to delete a service even if it wasn't scaled down to zero tasks. It's only necessary to use this if the service uses the <code>REPLICA</code> scheduling strategy.",
    ),
  ),
})

export type DeleteServiceRequest = typeof DeleteServiceRequestSchema.infer

export const RepositoryCredentialsSchema = type({
  credentialsParameter: type(StringSchema).and(
    type('unknown').describe(
      "<p>The Amazon Resource Name (ARN) of the secret containing the private repository credentials.</p> <note> <p>When you use the Amazon ECS API, CLI, or Amazon Web Services SDK, if the secret exists in the same Region as the task that you're launching then you can use either the full ARN or the name of the secret. When you use the Amazon Web Services Management Console, you must specify the full ARN of the secret.</p> </note>",
    ),
  ),
}).describe('The repository credentials for private registry authentication.')

export type RepositoryCredentials = typeof RepositoryCredentialsSchema.infer

export const TransportProtocolSchema = type("'tcp' | 'udp'")

export type TransportProtocol = typeof TransportProtocolSchema.infer

export const ApplicationProtocolSchema = type("'http' | 'http2' | 'grpc'")

export type ApplicationProtocol = typeof ApplicationProtocolSchema.infer

export const PortMappingSchema = type({
  'containerPort?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      "<p>The port number on the container that's bound to the user-specified or automatically assigned host port.</p> <p>If you use containers in a task with the <code>awsvpc</code> or <code>host</code> network mode, specify the exposed ports using <code>containerPort</code>.</p> <p>If you use containers in a task with the <code>bridge</code> network mode and you specify a container port and not a host port, your container automatically receives a host port in the ephemeral port range. For more information, see <code>hostPort</code>. Port mappings that are automatically assigned in this way do not count toward the 100 reserved ports limit of a container instance.</p>",
    ),
  ),
  'hostPort?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      '<p>The port number on the container instance to reserve for your container.</p> <p>If you specify a <code>containerPortRange</code>, leave this field empty and the value of the <code>hostPort</code> is set as follows:</p> <ul> <li> <p>For containers in a task with the <code>awsvpc</code> network mode, the <code>hostPort</code> is set to the same value as the <code>containerPort</code>. This is a static mapping strategy.</p> </li> <li> <p>For containers in a task with the <code>bridge</code> network mode, the Amazon ECS agent finds open ports on the host and automatically binds them to the container ports. This is a dynamic mapping strategy.</p> </li> </ul> <p>If you use containers in a task with the <code>awsvpc</code> or <code>host</code> network mode, the <code>hostPort</code> can either be left blank or set to the same value as the <code>containerPort</code>.</p> <p>If you use containers in a task with the <code>bridge</code> network mode, you can specify a non-reserved host port for your container port mapping, or you can omit the <code>hostPort</code> (or set it to <code>0</code>) while specifying a <code>containerPort</code> and your container automatically receives a port in the ephemeral port range for your container instance operating system and Docker version.</p> <p>The default ephemeral port range for Docker version 1.6.0 and later is listed on the instance under <code>/proc/sys/net/ipv4/ip_local_port_range</code>. If this kernel parameter is unavailable, the default ephemeral port range from 49153 through 65535 (Linux) or 49152 through 65535 (Windows) is used. Do not attempt to specify a host port in the ephemeral port range as these are reserved for automatic assignment. In general, ports below 32768 are outside of the ephemeral port range.</p> <p>The default reserved ports are 22 for SSH, the Docker ports 2375 and 2376, and the Amazon ECS container agent ports 51678-51680. Any host port that was previously specified in a running task is also reserved while the task is running. That is, after a task stops, the host port is released. The current reserved ports are displayed in the <code>remainingResources</code> of <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_DescribeContainerInstances.html">DescribeContainerInstances</a> output. A container instance can have up to 100 reserved ports at a time. This number includes the default reserved ports. Automatically assigned ports aren\'t included in the 100 reserved ports quota.</p>',
    ),
  ),
  'protocol?': type(TransportProtocolSchema).and(
    type('unknown').describe(
      'The protocol used for the port mapping. Valid values are <code>tcp</code> and <code>udp</code>. The default is <code>tcp</code>.',
    ),
  ),
  'name?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name that\'s used for the port mapping. This parameter only applies to Service Connect. This parameter is the name that you use in the <code>serviceConnectConfiguration</code> of a service. The name can include up to 64 characters. The characters can include lowercase letters, numbers, underscores (_), and hyphens (-). The name can\'t start with a hyphen.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    ),
  ),
  'appProtocol?': type(ApplicationProtocolSchema).and(
    type('unknown').describe(
      "<p>The application protocol that's used for the port mapping. This parameter only applies to Service Connect. We recommend that you set this parameter to be consistent with the protocol that your application uses. If you set this parameter, Amazon ECS adds protocol-specific connection handling to the Service Connect proxy. If you set this parameter, Amazon ECS adds protocol-specific telemetry in the Amazon ECS console and CloudWatch.</p> <p>If you don't set a value for this parameter, then TCP is used. However, Amazon ECS doesn't add protocol-specific telemetry for TCP.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html\">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>",
    ),
  ),
  'containerPortRange?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The port number range on the container that\'s bound to the dynamically mapped host port range. </p> <p>The following rules apply when you specify a <code>containerPortRange</code>:</p> <ul> <li> <p>You must use either the <code>bridge</code> network mode or the <code>awsvpc</code> network mode.</p> </li> <li> <p>This parameter is available for both the EC2 and Fargate launch types.</p> </li> <li> <p>This parameter is available for both the Linux and Windows operating systems.</p> </li> <li> <p>The container instance must have at least version 1.67.0 of the container agent and at least version 1.67.0-1 of the <code>ecs-init</code> package </p> </li> <li> <p>You can specify a maximum of 100 port ranges per container.</p> </li> <li> <p>You do not specify a <code>hostPortRange</code>. The value of the <code>hostPortRange</code> is set as follows:</p> <ul> <li> <p>For containers in a task with the <code>awsvpc</code> network mode, the <code>hostPort</code> is set to the same value as the <code>containerPort</code>. This is a static mapping strategy.</p> </li> <li> <p>For containers in a task with the <code>bridge</code> network mode, the Amazon ECS agent finds open host ports from the default ephemeral range and passes it to docker to bind them to the container ports.</p> </li> </ul> </li> <li> <p>The <code>containerPortRange</code> valid values are between 1 and 65535.</p> </li> <li> <p>A port can only be included in one port mapping per container.</p> </li> <li> <p>You cannot specify overlapping port ranges.</p> </li> <li> <p>The first port in the range must be less than last port in the range.</p> </li> <li> <p>Docker recommends that you turn off the docker-proxy in the Docker daemon config file when you have a large number of ports.</p> <p>For more information, see <a href="https://github.com/moby/moby/issues/11185"> Issue #11185</a> on the Github website.</p> <p>For information about how to turn off the docker-proxy in the Docker daemon config file, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/bootstrap_container_instance.html#bootstrap_docker_daemon">Docker daemon</a> in the <i>Amazon ECS Developer Guide</i>.</p> </li> </ul> <p>You can call <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_DescribeTasks.html"> <code>DescribeTasks</code> </a> to view the <code>hostPortRange</code> which are the host ports that are bound to the container ports.</p>',
    ),
  ),
}).describe(
  '<p>Port mappings allow containers to access ports on the host container instance to send or receive traffic. Port mappings are specified as part of the container definition.</p> <p>If you use containers in a task with the <code>awsvpc</code> or <code>host</code> network mode, specify the exposed ports using <code>containerPort</code>. The <code>hostPort</code> can be left blank or it must be the same value as the <code>containerPort</code>.</p> <p>Most fields of this parameter (<code>containerPort</code>, <code>hostPort</code>, <code>protocol</code>) maps to <code>PortBindings</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--publish</code> option to <a href="https://docs.docker.com/engine/reference/commandline/run/"> <code>docker run</code> </a>. If the network mode of a task definition is set to <code>host</code>, host ports must either be undefined or match the container port in the port mapping.</p> <note> <p>You can\'t expose the same container port for multiple protocols. If you attempt this, an error is returned.</p> </note> <p>After a task reaches the <code>RUNNING</code> status, manual and automatic host and container port assignments are visible in the <code>networkBindings</code> section of <a>DescribeTasks</a> API responses.</p>',
)

export type PortMapping = typeof PortMappingSchema.infer

export const PortMappingListSchema = type(PortMappingSchema).array()

export type PortMappingList = typeof PortMappingListSchema.infer

export const EnvironmentVariablesSchema = type(KeyValuePairSchema).array()

export type EnvironmentVariables = typeof EnvironmentVariablesSchema.infer

export const EnvironmentFileTypeSchema = type("'s3'")

export type EnvironmentFileType = typeof EnvironmentFileTypeSchema.infer

export const EnvironmentFileSchema = type({
  value: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon S3 object containing the environment variable file.',
    ),
  ),
  type: type(EnvironmentFileTypeSchema).and(
    type('unknown').describe('The file type to use. The only supported value is <code>s3</code>.'),
  ),
}).describe(
  '<p>A list of files containing the environment variables to pass to a container. You can specify up to ten environment files. The file must have a <code>.env</code> file extension. Each line in an environment file should contain an environment variable in <code>VARIABLE=VALUE</code> format. Lines beginning with <code>#</code> are treated as comments and are ignored. For more information about the environment variable file syntax, see <a href="https://docs.docker.com/compose/env-file/">Declare default environment variables in file</a>.</p> <p>If there are environment variables specified using the <code>environment</code> parameter in a container definition, they take precedence over the variables contained within an environment file. If multiple environment files are specified that contain the same variable, they\'re processed from the top down. We recommend that you use unique variable names. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/taskdef-envfiles.html">Specifying environment variables</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>You must use the following platforms for the Fargate launch type:</p> <ul> <li> <p>Linux platform version <code>1.4.0</code> or later.</p> </li> <li> <p>Windows platform version <code>1.0.0</code> or later.</p> </li> </ul>',
)

export type EnvironmentFile = typeof EnvironmentFileSchema.infer

export const EnvironmentFilesSchema = type(EnvironmentFileSchema).array()

export type EnvironmentFiles = typeof EnvironmentFilesSchema.infer

export const MountPointSchema = type({
  'sourceVolume?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the volume to mount. Must be a volume name referenced in the <code>name</code> parameter of task definition <code>volume</code>.',
    ),
  ),
  'containerPath?': type(StringSchema).and(
    type('unknown').describe('The path on the container to mount the host volume at.'),
  ),
  'readOnly?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'If this value is <code>true</code>, the container has read-only access to the volume. If this value is <code>false</code>, then the container can write to the volume. The default value is <code>false</code>.',
    ),
  ),
}).describe("The details for a volume mount point that's used in a container definition.")

export type MountPoint = typeof MountPointSchema.infer

export const MountPointListSchema = type(MountPointSchema).array()

export type MountPointList = typeof MountPointListSchema.infer

export const VolumeFromSchema = type({
  'sourceContainer?': type(StringSchema).and(
    type('unknown').describe(
      'The name of another container within the same task definition to mount volumes from.',
    ),
  ),
  'readOnly?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'If this value is <code>true</code>, the container has read-only access to the volume. If this value is <code>false</code>, then the container can write to the volume. The default value is <code>false</code>.',
    ),
  ),
}).describe('Details on a data volume from another container in the same task definition.')

export type VolumeFrom = typeof VolumeFromSchema.infer

export const VolumeFromListSchema = type(VolumeFromSchema).array()

export type VolumeFromList = typeof VolumeFromListSchema.infer

export const KernelCapabilitiesSchema = type({
  'add?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>The Linux capabilities for the container that have been added to the default configuration provided by Docker. This parameter maps to <code>CapAdd</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--cap-add</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>Tasks launched on Fargate only support adding the <code>SYS_PTRACE</code> kernel capability.</p> </note> <p>Valid values: <code>"ALL" | "AUDIT_CONTROL" | "AUDIT_WRITE" | "BLOCK_SUSPEND" | "CHOWN" | "DAC_OVERRIDE" | "DAC_READ_SEARCH" | "FOWNER" | "FSETID" | "IPC_LOCK" | "IPC_OWNER" | "KILL" | "LEASE" | "LINUX_IMMUTABLE" | "MAC_ADMIN" | "MAC_OVERRIDE" | "MKNOD" | "NET_ADMIN" | "NET_BIND_SERVICE" | "NET_BROADCAST" | "NET_RAW" | "SETFCAP" | "SETGID" | "SETPCAP" | "SETUID" | "SYS_ADMIN" | "SYS_BOOT" | "SYS_CHROOT" | "SYS_MODULE" | "SYS_NICE" | "SYS_PACCT" | "SYS_PTRACE" | "SYS_RAWIO" | "SYS_RESOURCE" | "SYS_TIME" | "SYS_TTY_CONFIG" | "SYSLOG" | "WAKE_ALARM"</code> </p>',
    ),
  ),
  'drop?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>The Linux capabilities for the container that have been removed from the default configuration provided by Docker. This parameter maps to <code>CapDrop</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--cap-drop</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <p>Valid values: <code>"ALL" | "AUDIT_CONTROL" | "AUDIT_WRITE" | "BLOCK_SUSPEND" | "CHOWN" | "DAC_OVERRIDE" | "DAC_READ_SEARCH" | "FOWNER" | "FSETID" | "IPC_LOCK" | "IPC_OWNER" | "KILL" | "LEASE" | "LINUX_IMMUTABLE" | "MAC_ADMIN" | "MAC_OVERRIDE" | "MKNOD" | "NET_ADMIN" | "NET_BIND_SERVICE" | "NET_BROADCAST" | "NET_RAW" | "SETFCAP" | "SETGID" | "SETPCAP" | "SETUID" | "SYS_ADMIN" | "SYS_BOOT" | "SYS_CHROOT" | "SYS_MODULE" | "SYS_NICE" | "SYS_PACCT" | "SYS_PTRACE" | "SYS_RAWIO" | "SYS_RESOURCE" | "SYS_TIME" | "SYS_TTY_CONFIG" | "SYSLOG" | "WAKE_ALARM"</code> </p>',
    ),
  ),
}).describe(
  'The Linux capabilities for the container that are added to or dropped from the default configuration provided by Docker. For more information about the default capabilities and the non-default available capabilities, see <a href="https://docs.docker.com/engine/reference/run/#runtime-privilege-and-linux-capabilities">Runtime privilege and Linux capabilities</a> in the <i>Docker run reference</i>. For more detailed information about these Linux capabilities, see the <a href="http://man7.org/linux/man-pages/man7/capabilities.7.html">capabilities(7)</a> Linux manual page.',
)

export type KernelCapabilities = typeof KernelCapabilitiesSchema.infer

export const DeviceCgroupPermissionSchema = type("'read' | 'write' | 'mknod'")

export type DeviceCgroupPermission = typeof DeviceCgroupPermissionSchema.infer

export const DeviceCgroupPermissionsSchema = type(DeviceCgroupPermissionSchema).array()

export type DeviceCgroupPermissions = typeof DeviceCgroupPermissionsSchema.infer

export const DeviceSchema = type({
  hostPath: type(StringSchema).and(
    type('unknown').describe('The path for the device on the host container instance.'),
  ),
  'containerPath?': type(StringSchema).and(
    type('unknown').describe('The path inside the container at which to expose the host device.'),
  ),
  'permissions?': type(DeviceCgroupPermissionsSchema).and(
    type('unknown').describe(
      'The explicit permissions to provide to the container for the device. By default, the container has permissions for <code>read</code>, <code>write</code>, and <code>mknod</code> for the device.',
    ),
  ),
}).describe('An object representing a container instance host device.')

export type Device = typeof DeviceSchema.infer

export const DevicesListSchema = type(DeviceSchema).array()

export type DevicesList = typeof DevicesListSchema.infer

export const TmpfsSchema = type({
  containerPath: type(StringSchema).and(
    type('unknown').describe('The absolute file path where the tmpfs volume is to be mounted.'),
  ),
  size: type(IntegerSchema).and(
    type('unknown').describe('The maximum size (in MiB) of the tmpfs volume.'),
  ),
  'mountOptions?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>The list of tmpfs volume mount options.</p> <p>Valid values: <code>"defaults" | "ro" | "rw" | "suid" | "nosuid" | "dev" | "nodev" | "exec" | "noexec" | "sync" | "async" | "dirsync" | "remount" | "mand" | "nomand" | "atime" | "noatime" | "diratime" | "nodiratime" | "bind" | "rbind" | "unbindable" | "runbindable" | "private" | "rprivate" | "shared" | "rshared" | "slave" | "rslave" | "relatime" | "norelatime" | "strictatime" | "nostrictatime" | "mode" | "uid" | "gid" | "nr_inodes" | "nr_blocks" | "mpol"</code> </p>',
    ),
  ),
}).describe('The container path, mount options, and size of the tmpfs mount.')

export type Tmpfs = typeof TmpfsSchema.infer

export const TmpfsListSchema = type(TmpfsSchema).array()

export type TmpfsList = typeof TmpfsListSchema.infer

export const LinuxParametersSchema = type({
  'capabilities?': type(KernelCapabilitiesSchema).and(
    type('unknown').describe(
      '<p>The Linux capabilities for the container that are added to or dropped from the default configuration provided by Docker.</p> <note> <p>For tasks that use the Fargate launch type, <code>capabilities</code> is supported for all platform versions but the <code>add</code> parameter is only supported if using platform version 1.4.0 or later.</p> </note>',
    ),
  ),
  'devices?': type(DevicesListSchema).and(
    type('unknown').describe(
      '<p>Any host devices to expose to the container. This parameter maps to <code>Devices</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--device</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>If you\'re using tasks that use the Fargate launch type, the <code>devices</code> parameter isn\'t supported.</p> </note>',
    ),
  ),
  'initProcessEnabled?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Run an <code>init</code> process inside the container that forwards signals and reaps processes. This parameter maps to the <code>--init</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>. This parameter requires version 1.25 of the Docker Remote API or greater on your container instance. To check the Docker Remote API version on your container instance, log in to your container instance and run the following command: <code>sudo docker version --format \'{{.Server.APIVersion}}\'</code> ',
    ),
  ),
  'sharedMemorySize?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      '<p>The value for the size (in MiB) of the <code>/dev/shm</code> volume. This parameter maps to the <code>--shm-size</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>If you are using tasks that use the Fargate launch type, the <code>sharedMemorySize</code> parameter is not supported.</p> </note>',
    ),
  ),
  'tmpfs?': type(TmpfsListSchema).and(
    type('unknown').describe(
      '<p>The container path, mount options, and size (in MiB) of the tmpfs mount. This parameter maps to the <code>--tmpfs</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>If you\'re using tasks that use the Fargate launch type, the <code>tmpfs</code> parameter isn\'t supported.</p> </note>',
    ),
  ),
  'maxSwap?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      "<p>The total amount of swap memory (in MiB) a container can use. This parameter will be translated to the <code>--memory-swap</code> option to <a href=\"https://docs.docker.com/engine/reference/run/#security-configuration\">docker run</a> where the value would be the sum of the container memory plus the <code>maxSwap</code> value.</p> <p>If a <code>maxSwap</code> value of <code>0</code> is specified, the container will not use swap. Accepted values are <code>0</code> or any positive integer. If the <code>maxSwap</code> parameter is omitted, the container will use the swap configuration for the container instance it is running on. A <code>maxSwap</code> value must be set for the <code>swappiness</code> parameter to be used.</p> <note> <p>If you're using tasks that use the Fargate launch type, the <code>maxSwap</code> parameter isn't supported.</p> <p>If you're using tasks on Amazon Linux 2023 the <code>swappiness</code> parameter isn't supported.</p> </note>",
    ),
  ),
  'swappiness?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      "<p>This allows you to tune a container's memory swappiness behavior. A <code>swappiness</code> value of <code>0</code> will cause swapping to not happen unless absolutely necessary. A <code>swappiness</code> value of <code>100</code> will cause pages to be swapped very aggressively. Accepted values are whole numbers between <code>0</code> and <code>100</code>. If the <code>swappiness</code> parameter is not specified, a default value of <code>60</code> is used. If a value is not specified for <code>maxSwap</code> then this parameter is ignored. This parameter maps to the <code>--memory-swappiness</code> option to <a href=\"https://docs.docker.com/engine/reference/run/#security-configuration\">docker run</a>.</p> <note> <p>If you're using tasks that use the Fargate launch type, the <code>swappiness</code> parameter isn't supported.</p> <p>If you're using tasks on Amazon Linux 2023 the <code>swappiness</code> parameter isn't supported.</p> </note>",
    ),
  ),
}).describe(
  'The Linux-specific options that are applied to the container, such as Linux <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_KernelCapabilities.html">KernelCapabilities</a>.',
)

export type LinuxParameters = typeof LinuxParametersSchema.infer

export const ContainerConditionSchema = type("'START' | 'COMPLETE' | 'SUCCESS' | 'HEALTHY'")

export type ContainerCondition = typeof ContainerConditionSchema.infer

export const ContainerDependencySchema = type({
  containerName: type(StringSchema).and(type('unknown').describe('The name of a container.')),
  condition: type(ContainerConditionSchema).and(
    type('unknown').describe(
      "<p>The dependency condition of the container. The following are the available conditions and their behavior:</p> <ul> <li> <p> <code>START</code> - This condition emulates the behavior of links and volumes today. It validates that a dependent container is started before permitting other containers to start.</p> </li> <li> <p> <code>COMPLETE</code> - This condition validates that a dependent container runs to completion (exits) before permitting other containers to start. This can be useful for nonessential containers that run a script and then exit. This condition can't be set on an essential container.</p> </li> <li> <p> <code>SUCCESS</code> - This condition is the same as <code>COMPLETE</code>, but it also requires that the container exits with a <code>zero</code> status. This condition can't be set on an essential container.</p> </li> <li> <p> <code>HEALTHY</code> - This condition validates that the dependent container passes its Docker health check before permitting other containers to start. This requires that the dependent container has health checks configured. This condition is confirmed only at task startup.</p> </li> </ul>",
    ),
  ),
}).describe(
  '<p>The dependencies defined for container startup and shutdown. A container can contain multiple dependencies. When a dependency is defined for container startup, for container shutdown it is reversed.</p> <p>Your Amazon ECS container instances require at least version 1.26.0 of the container agent to use container dependencies. However, we recommend using the latest container agent version. For information about checking your agent version and updating to the latest version, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-update.html">Updating the Amazon ECS Container Agent</a> in the <i>Amazon Elastic Container Service Developer Guide</i>. If you\'re using an Amazon ECS-optimized Linux AMI, your instance needs at least version 1.26.0-1 of the <code>ecs-init</code> package. If your container instances are launched from version <code>20190301</code> or later, then they contain the required versions of the container agent and <code>ecs-init</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html">Amazon ECS-optimized Linux AMI</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <note> <p>For tasks that use the Fargate launch type, the task or service requires the following platforms:</p> <ul> <li> <p>Linux platform version <code>1.3.0</code> or later.</p> </li> <li> <p>Windows platform version <code>1.0.0</code> or later.</p> </li> </ul> </note>',
)

export type ContainerDependency = typeof ContainerDependencySchema.infer

export const ContainerDependenciesSchema = type(ContainerDependencySchema).array()

export type ContainerDependencies = typeof ContainerDependenciesSchema.infer

export const HostEntrySchema = type({
  hostname: type(StringSchema).and(
    type('unknown').describe('The hostname to use in the <code>/etc/hosts</code> entry.'),
  ),
  ipAddress: type(StringSchema).and(
    type('unknown').describe('The IP address to use in the <code>/etc/hosts</code> entry.'),
  ),
}).describe(
  'Hostnames and IP address entries that are added to the <code>/etc/hosts</code> file of a container via the <code>extraHosts</code> parameter of its <a>ContainerDefinition</a>. ',
)

export type HostEntry = typeof HostEntrySchema.infer

export const HostEntryListSchema = type(HostEntrySchema).array()

export type HostEntryList = typeof HostEntryListSchema.infer

export const DockerLabelsMapSchema = type({ '[string]': StringSchema })

export type DockerLabelsMap = typeof DockerLabelsMapSchema.infer

export const UlimitNameSchema = type(
  "'core' | 'cpu' | 'data' | 'fsize' | 'locks' | 'memlock' | 'msgqueue' | 'nice' | 'nofile' | 'nproc' | 'rss' | 'rtprio' | 'rttime' | 'sigpending' | 'stack'",
)

export type UlimitName = typeof UlimitNameSchema.infer

export const UlimitSchema = type({
  name: type(UlimitNameSchema).and(
    type('unknown').describe('The <code>type</code> of the <code>ulimit</code>.'),
  ),
  softLimit: type(IntegerSchema).and(
    type('unknown').describe('The soft limit for the <code>ulimit</code> type.'),
  ),
  hardLimit: type(IntegerSchema).and(
    type('unknown').describe('The hard limit for the <code>ulimit</code> type.'),
  ),
}).describe(
  '<p>The <code>ulimit</code> settings to pass to the container.</p> <p>Amazon ECS tasks hosted on Fargate use the default resource limit values set by the operating system with the exception of the <code>nofile</code> resource limit parameter which Fargate overrides. The <code>nofile</code> resource limit sets a restriction on the number of open files that a container can use. The default <code>nofile</code> soft limit is <code>1024</code> and the default hard limit is <code>4096</code>.</p> <p>You can specify the <code>ulimit</code> settings for a container in a task definition.</p>',
)

export type Ulimit = typeof UlimitSchema.infer

export const UlimitListSchema = type(UlimitSchema).array()

export type UlimitList = typeof UlimitListSchema.infer

export const HealthCheckSchema = type({
  command: type(StringListSchema).and(
    type('unknown').describe(
      '<p>A string array representing the command that the container runs to determine if it is healthy. The string array must start with <code>CMD</code> to run the command arguments directly, or <code>CMD-SHELL</code> to run the command with the container\'s default shell. </p> <p> When you use the Amazon Web Services Management Console JSON panel, the Command Line Interface, or the APIs, enclose the list of commands in double quotes and brackets.</p> <p> <code>[ "CMD-SHELL", "curl -f http://localhost/ || exit 1" ]</code> </p> <p>You don\'t include the double quotes and brackets when you use the Amazon Web Services Management Console.</p> <p> <code> CMD-SHELL, curl -f http://localhost/ || exit 1</code> </p> <p>An exit code of 0 indicates success, and non-zero exit code indicates failure. For more information, see <code>HealthCheck</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a>.</p>',
    ),
  ),
  'interval?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      'The time period in seconds between each health check execution. You may specify between 5 and 300 seconds. The default value is 30 seconds.',
    ),
  ),
  'timeout?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      'The time period in seconds to wait for a health check to succeed before it is considered a failure. You may specify between 2 and 60 seconds. The default value is 5.',
    ),
  ),
  'retries?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      'The number of times to retry a failed health check before the container is considered unhealthy. You may specify between 1 and 10 retries. The default value is 3.',
    ),
  ),
  'startPeriod?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      '<p>The optional grace period to provide containers time to bootstrap before failed health checks count towards the maximum number of retries. You can specify between 0 and 300 seconds. By default, the <code>startPeriod</code> is off.</p> <note> <p>If a health check succeeds within the <code>startPeriod</code>, then the container is considered healthy and any subsequent failures count toward the maximum number of retries.</p> </note>',
    ),
  ),
}).describe(
  '<p>An object representing a container health check. Health check parameters that are specified in a container definition override any Docker health checks that exist in the container image (such as those specified in a parent image or from the image\'s Dockerfile). This configuration maps to the <code>HEALTHCHECK</code> parameter of <a href="https://docs.docker.com/engine/reference/run/">docker run</a>.</p> <note> <p>The Amazon ECS container agent only monitors and reports on the health checks specified in the task definition. Amazon ECS does not monitor Docker health checks that are embedded in a container image and not specified in the container definition. Health check parameters that are specified in a container definition override any Docker health checks that exist in the container image.</p> </note> <p>You can view the health status of both individual containers and a task with the DescribeTasks API operation or when viewing the task details in the console.</p> <p>The health check is designed to make sure that your containers survive agent restarts, upgrades, or temporary unavailability.</p> <p>The following describes the possible <code>healthStatus</code> values for a container:</p> <ul> <li> <p> <code>HEALTHY</code>-The container health check has passed successfully.</p> </li> <li> <p> <code>UNHEALTHY</code>-The container health check has failed.</p> </li> <li> <p> <code>UNKNOWN</code>-The container health check is being evaluated or there\'s no container health check defined.</p> </li> </ul> <p>The following describes the possible <code>healthStatus</code> values for a task. The container health check status of non-essential containers don\'t have an effect on the health status of a task.</p> <ul> <li> <p> <code>HEALTHY</code>-All essential containers within the task have passed their health checks.</p> </li> <li> <p> <code>UNHEALTHY</code>-One or more essential containers have failed their health check.</p> </li> <li> <p> <code>UNKNOWN</code>-The essential containers within the task are still having their health checks evaluated, there are only nonessential containers with health checks defined, or there are no container health checks defined.</p> </li> </ul> <p>If a task is run manually, and not as part of a service, the task will continue its lifecycle regardless of its health status. For tasks that are part of a service, if the task reports as unhealthy then the task will be stopped and the service scheduler will replace it.</p> <p>The following are notes about container health check support:</p> <ul> <li> <p>When the Amazon ECS agent cannot connect to the Amazon ECS service, the service reports the container as <code>UNHEALTHY</code>. </p> </li> <li> <p>The health check statuses are the "last heard from" response from the Amazon ECS agent. There are no assumptions made about the status of the container health checks.</p> </li> <li> <p>Container health checks require version 1.17.0 or greater of the Amazon ECS container agent. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-update.html">Updating the Amazon ECS container agent</a>.</p> </li> <li> <p>Container health checks are supported for Fargate tasks if you\'re using platform version <code>1.1.0</code> or greater. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate platform versions</a>.</p> </li> <li> <p>Container health checks aren\'t supported for tasks that are part of a service that\'s configured to use a Classic Load Balancer.</p> </li> </ul>',
)

export type HealthCheck = typeof HealthCheckSchema.infer

export const SystemControlSchema = type({
  'namespace?': type(StringSchema).and(
    type('unknown').describe('The namespaced kernel parameter to set a <code>value</code> for.'),
  ),
  'value?': type(StringSchema).and(
    type('unknown').describe(
      "The value for the namespaced kernel parameter that's specified in <code>namespace</code>.",
    ),
  ),
}).describe(
  '<p>A list of namespaced kernel parameters to set in the container. This parameter maps to <code>Sysctls</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--sysctl</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <p>We don\'t recommend that you specify network-related <code>systemControls</code> parameters for multiple containers in a single task. This task also uses either the <code>awsvpc</code> or <code>host</code> network mode. It does it for the following reasons.</p> <ul> <li> <p>For tasks that use the <code>awsvpc</code> network mode, if you set <code>systemControls</code> for any container, it applies to all containers in the task. If you set different <code>systemControls</code> for multiple containers in a single task, the container that\'s started last determines which <code>systemControls</code> take effect.</p> </li> <li> <p>For tasks that use the <code>host</code> network mode, the <code>systemControls</code> parameter applies to the container instance\'s kernel parameter and that of all containers of any tasks running on that container instance.</p> </li> </ul>',
)

export type SystemControl = typeof SystemControlSchema.infer

export const SystemControlsSchema = type(SystemControlSchema).array()

export type SystemControls = typeof SystemControlsSchema.infer

export const ResourceTypeSchema = type("'GPU' | 'InferenceAccelerator'")

export type ResourceType = typeof ResourceTypeSchema.infer

export const ResourceRequirementSchema = type({
  value: type(StringSchema).and(
    type('unknown').describe(
      '<p>The value for the specified resource type.</p> <p>If the <code>GPU</code> type is used, the value is the number of physical <code>GPUs</code> the Amazon ECS container agent reserves for the container. The number of GPUs that\'s reserved for all containers in a task can\'t exceed the number of available GPUs on the container instance that the task is launched on.</p> <p>If the <code>InferenceAccelerator</code> type is used, the <code>value</code> matches the <code>deviceName</code> for an <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_InferenceAccelerator.html">InferenceAccelerator</a> specified in a task definition.</p>',
    ),
  ),
  type: type(ResourceTypeSchema).and(
    type('unknown').describe(
      'The type of resource to assign to a container. The supported values are <code>GPU</code> or <code>InferenceAccelerator</code>.',
    ),
  ),
}).describe(
  'The type and amount of a resource to assign to a container. The supported resource types are GPUs and Elastic Inference accelerators. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-gpu.html">Working with GPUs on Amazon ECS</a> or <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-inference.html">Working with Amazon Elastic Inference on Amazon ECS</a> in the <i>Amazon Elastic Container Service Developer Guide</i> ',
)

export type ResourceRequirement = typeof ResourceRequirementSchema.infer

export const ResourceRequirementsSchema = type(ResourceRequirementSchema).array()

export type ResourceRequirements = typeof ResourceRequirementsSchema.infer

export const FirelensConfigurationTypeSchema = type("'fluentd' | 'fluentbit'")

export type FirelensConfigurationType = typeof FirelensConfigurationTypeSchema.infer

export const FirelensConfigurationOptionsMapSchema = type({ '[string]': StringSchema })

export type FirelensConfigurationOptionsMap = typeof FirelensConfigurationOptionsMapSchema.infer

export const FirelensConfigurationSchema = type({
  type: type(FirelensConfigurationTypeSchema).and(
    type('unknown').describe(
      'The log router to use. The valid values are <code>fluentd</code> or <code>fluentbit</code>.',
    ),
  ),
  'options?': type(FirelensConfigurationOptionsMapSchema).and(
    type('unknown').describe(
      '<p>The options to use when configuring the log router. This field is optional and can be used to specify a custom configuration file or to add additional metadata, such as the task, task definition, cluster, and container instance details to the log event. If specified, the syntax to use is <code>"options":{"enable-ecs-log-metadata":"true|false","config-file-type:"s3|file","config-file-value":"arn:aws:s3:::mybucket/fluent.conf|filepath"}</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_firelens.html#firelens-taskdef">Creating a task definition that uses a FireLens configuration</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <note> <p>Tasks hosted on Fargate only support the <code>file</code> configuration file type.</p> </note>',
    ),
  ),
}).describe(
  'The FireLens configuration for the container. This is used to specify and configure a log router for container logs. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_firelens.html">Custom log routing</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
)

export type FirelensConfiguration = typeof FirelensConfigurationSchema.infer

export const ContainerDefinitionSchema = type({
  'name?': type(StringSchema).and(
    type('unknown').describe(
      'The name of a container. If you\'re linking multiple containers together in a task definition, the <code>name</code> of one container can be entered in the <code>links</code> of another container to connect the containers. Up to 255 letters (uppercase and lowercase), numbers, underscores, and hyphens are allowed. This parameter maps to <code>name</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--name</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>. ',
    ),
  ),
  'image?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The image used to start a container. This string is passed directly to the Docker daemon. By default, images in the Docker Hub registry are available. Other repositories are specified with either <code> <i>repository-url</i>/<i>image</i>:<i>tag</i> </code> or <code> <i>repository-url</i>/<i>image</i>@<i>digest</i> </code>. Up to 255 letters (uppercase and lowercase), numbers, hyphens, underscores, colons, periods, forward slashes, and number signs are allowed. This parameter maps to <code>Image</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>IMAGE</code> parameter of <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <ul> <li> <p>When a new task starts, the Amazon ECS container agent pulls the latest version of the specified image and tag for the container to use. However, subsequent updates to a repository image aren\'t propagated to already running tasks.</p> </li> <li> <p>Images in Amazon ECR repositories can be specified by either using the full <code>registry/repository:tag</code> or <code>registry/repository@digest</code>. For example, <code>012345678910.dkr.ecr.&lt;region-name&gt;.amazonaws.com/&lt;repository-name&gt;:latest</code> or <code>012345678910.dkr.ecr.&lt;region-name&gt;.amazonaws.com/&lt;repository-name&gt;@sha256:94afd1f2e64d908bc90dbca0035a5b567EXAMPLE</code>. </p> </li> <li> <p>Images in official repositories on Docker Hub use a single name (for example, <code>ubuntu</code> or <code>mongo</code>).</p> </li> <li> <p>Images in other repositories on Docker Hub are qualified with an organization name (for example, <code>amazon/amazon-ecs-agent</code>).</p> </li> <li> <p>Images in other online repositories are qualified further by a domain name (for example, <code>quay.io/assemblyline/ubuntu</code>).</p> </li> </ul>',
    ),
  ),
  'repositoryCredentials?': type(RepositoryCredentialsSchema).and(
    type('unknown').describe('The private repository authentication credentials to use.'),
  ),
  'cpu?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The number of <code>cpu</code> units reserved for the container. This parameter maps to <code>CpuShares</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--cpu-shares</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <p>This field is optional for tasks using the Fargate launch type, and the only requirement is that the total amount of CPU reserved for all containers within a task be lower than the task-level <code>cpu</code> value.</p> <note> <p>You can determine the number of CPU units that are available per EC2 instance type by multiplying the vCPUs listed for that instance type on the <a href="http://aws.amazon.com/ec2/instance-types/">Amazon EC2 Instances</a> detail page by 1,024.</p> </note> <p>Linux containers share unallocated CPU units with other containers on the container instance with the same ratio as their allocated amount. For example, if you run a single-container task on a single-core instance type with 512 CPU units specified for that container, and that\'s the only task running on the container instance, that container could use the full 1,024 CPU unit share at any given time. However, if you launched another copy of the same task on that container instance, each task is guaranteed a minimum of 512 CPU units when needed. Moreover, each container could float to higher CPU usage if the other container was not using it. If both tasks were 100% active all of the time, they would be limited to 512 CPU units.</p> <p>On Linux container instances, the Docker daemon on the container instance uses the CPU value to calculate the relative CPU share ratios for running containers. For more information, see <a href="https://docs.docker.com/engine/reference/run/#cpu-share-constraint">CPU share constraint</a> in the Docker documentation. The minimum valid CPU share value that the Linux kernel allows is 2. However, the CPU parameter isn\'t required, and you can use CPU values below 2 in your container definitions. For CPU values below 2 (including null), the behavior varies based on your Amazon ECS container agent version:</p> <ul> <li> <p> <b>Agent versions less than or equal to 1.1.0:</b> Null and zero CPU values are passed to Docker as 0, which Docker then converts to 1,024 CPU shares. CPU values of 1 are passed to Docker as 1, which the Linux kernel converts to two CPU shares.</p> </li> <li> <p> <b>Agent versions greater than or equal to 1.2.0:</b> Null, zero, and CPU values of 1 are passed to Docker as 2.</p> </li> </ul> <p>On Windows container instances, the CPU limit is enforced as an absolute limit, or a quota. Windows containers only have access to the specified amount of CPU that\'s described in the task definition. A null or zero CPU value is passed to Docker as <code>0</code>, which Windows interprets as 1% of one CPU.</p>',
    ),
  ),
  'memory?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      '<p>The amount (in MiB) of memory to present to the container. If your container attempts to exceed the memory specified here, the container is killed. The total amount of memory reserved for all containers within a task must be lower than the task <code>memory</code> value, if one is specified. This parameter maps to <code>Memory</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--memory</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <p>If using the Fargate launch type, this parameter is optional.</p> <p>If using the EC2 launch type, you must specify either a task-level memory value or a container-level memory value. If you specify both a container-level <code>memory</code> and <code>memoryReservation</code> value, <code>memory</code> must be greater than <code>memoryReservation</code>. If you specify <code>memoryReservation</code>, then that value is subtracted from the available memory resources for the container instance where the container is placed. Otherwise, the value of <code>memory</code> is used.</p> <p>The Docker 20.10.0 or later daemon reserves a minimum of 6 MiB of memory for a container. So, don\'t specify less than 6 MiB of memory for your containers. </p> <p>The Docker 19.03.13-ce or earlier daemon reserves a minimum of 4 MiB of memory for a container. So, don\'t specify less than 4 MiB of memory for your containers.</p>',
    ),
  ),
  'memoryReservation?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      '<p>The soft limit (in MiB) of memory to reserve for the container. When system memory is under heavy contention, Docker attempts to keep the container memory to this soft limit. However, your container can consume more memory when it needs to, up to either the hard limit specified with the <code>memory</code> parameter (if applicable), or all of the available memory on the container instance, whichever comes first. This parameter maps to <code>MemoryReservation</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--memory-reservation</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <p>If a task-level memory value is not specified, you must specify a non-zero integer for one or both of <code>memory</code> or <code>memoryReservation</code> in a container definition. If you specify both, <code>memory</code> must be greater than <code>memoryReservation</code>. If you specify <code>memoryReservation</code>, then that value is subtracted from the available memory resources for the container instance where the container is placed. Otherwise, the value of <code>memory</code> is used.</p> <p>For example, if your container normally uses 128 MiB of memory, but occasionally bursts to 256 MiB of memory for short periods of time, you can set a <code>memoryReservation</code> of 128 MiB, and a <code>memory</code> hard limit of 300 MiB. This configuration would allow the container to only reserve 128 MiB of memory from the remaining resources on the container instance, but also allow the container to consume more memory resources when needed.</p> <p>The Docker 20.10.0 or later daemon reserves a minimum of 6 MiB of memory for a container. So, don\'t specify less than 6 MiB of memory for your containers. </p> <p>The Docker 19.03.13-ce or earlier daemon reserves a minimum of 4 MiB of memory for a container. So, don\'t specify less than 4 MiB of memory for your containers.</p>',
    ),
  ),
  'links?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>The <code>links</code> parameter allows containers to communicate with each other without the need for port mappings. This parameter is only supported if the network mode of a task definition is <code>bridge</code>. The <code>name:internalName</code> construct is analogous to <code>name:alias</code> in Docker links. Up to 255 letters (uppercase and lowercase), numbers, underscores, and hyphens are allowed. For more information about linking Docker containers, go to <a href="https://docs.docker.com/network/links/">Legacy container links</a> in the Docker documentation. This parameter maps to <code>Links</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--link</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>This parameter is not supported for Windows containers.</p> </note> <important> <p>Containers that are collocated on a single container instance may be able to communicate with each other without requiring links or host port mappings. Network isolation is achieved on the container instance using security groups and VPC settings.</p> </important>',
    ),
  ),
  'portMappings?': type(PortMappingListSchema).and(
    type('unknown').describe(
      '<p>The list of port mappings for the container. Port mappings allow containers to access ports on the host container instance to send or receive traffic.</p> <p>For task definitions that use the <code>awsvpc</code> network mode, only specify the <code>containerPort</code>. The <code>hostPort</code> can be left blank or it must be the same value as the <code>containerPort</code>.</p> <p>Port mappings on Windows use the <code>NetNAT</code> gateway address rather than <code>localhost</code>. There\'s no loopback for port mappings on Windows, so you can\'t access a container\'s mapped port from the host itself. </p> <p>This parameter maps to <code>PortBindings</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--publish</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>. If the network mode of a task definition is set to <code>none</code>, then you can\'t specify port mappings. If the network mode of a task definition is set to <code>host</code>, then host ports must either be undefined or they must match the container port in the port mapping.</p> <note> <p>After a task reaches the <code>RUNNING</code> status, manual and automatic host and container port assignments are visible in the <b>Network Bindings</b> section of a container description for a selected task in the Amazon ECS console. The assignments are also visible in the <code>networkBindings</code> section <a>DescribeTasks</a> responses.</p> </note>',
    ),
  ),
  'essential?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      '<p>If the <code>essential</code> parameter of a container is marked as <code>true</code>, and that container fails or stops for any reason, all other containers that are part of the task are stopped. If the <code>essential</code> parameter of a container is marked as <code>false</code>, its failure doesn\'t affect the rest of the containers in a task. If this parameter is omitted, a container is assumed to be essential.</p> <p>All tasks must have at least one essential container. If you have an application that\'s composed of multiple containers, group containers that are used for a common purpose into components, and separate the different components into multiple task definitions. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/application_architecture.html">Application Architecture</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    ),
  ),
  'entryPoint?': type(StringListSchema).and(
    type('unknown').describe(
      '<important> <p>Early versions of the Amazon ECS container agent don\'t properly handle <code>entryPoint</code> parameters. If you have problems using <code>entryPoint</code>, update your container agent or enter your commands and arguments as <code>command</code> array items instead.</p> </important> <p>The entry point that\'s passed to the container. This parameter maps to <code>Entrypoint</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--entrypoint</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>. For more information, see <a href="https://docs.docker.com/engine/reference/builder/#entrypoint">https://docs.docker.com/engine/reference/builder/#entrypoint</a>.</p>',
    ),
  ),
  'command?': type(StringListSchema).and(
    type('unknown').describe(
      'The command that\'s passed to the container. This parameter maps to <code>Cmd</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>COMMAND</code> parameter to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>. For more information, see <a href="https://docs.docker.com/engine/reference/builder/#cmd">https://docs.docker.com/engine/reference/builder/#cmd</a>. If there are multiple arguments, each argument is a separated string in the array.',
    ),
  ),
  'environment?': type(EnvironmentVariablesSchema).and(
    type('unknown').describe(
      '<p>The environment variables to pass to a container. This parameter maps to <code>Env</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--env</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <important> <p>We don\'t recommend that you use plaintext environment variables for sensitive information, such as credential data.</p> </important>',
    ),
  ),
  'environmentFiles?': type(EnvironmentFilesSchema).and(
    type('unknown').describe(
      '<p>A list of files containing the environment variables to pass to a container. This parameter maps to the <code>--env-file</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <p>You can specify up to ten environment files. The file must have a <code>.env</code> file extension. Each line in an environment file contains an environment variable in <code>VARIABLE=VALUE</code> format. Lines beginning with <code>#</code> are treated as comments and are ignored. For more information about the environment variable file syntax, see <a href="https://docs.docker.com/compose/env-file/">Declare default environment variables in file</a>.</p> <p>If there are environment variables specified using the <code>environment</code> parameter in a container definition, they take precedence over the variables contained within an environment file. If multiple environment files are specified that contain the same variable, they\'re processed from the top down. We recommend that you use unique variable names. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/taskdef-envfiles.html">Specifying Environment Variables</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    ),
  ),
  'mountPoints?': type(MountPointListSchema).and(
    type('unknown').describe(
      '<p>The mount points for data volumes in your container.</p> <p>This parameter maps to <code>Volumes</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--volume</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <p>Windows containers can mount whole directories on the same drive as <code>$env:ProgramData</code>. Windows containers can\'t mount directories on a different drive, and mount point can\'t be across drives.</p>',
    ),
  ),
  'volumesFrom?': type(VolumeFromListSchema).and(
    type('unknown').describe(
      'Data volumes to mount from another container. This parameter maps to <code>VolumesFrom</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--volumes-from</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.',
    ),
  ),
  'linuxParameters?': type(LinuxParametersSchema).and(
    type('unknown').describe(
      '<p>Linux-specific modifications that are applied to the container, such as Linux kernel capabilities. For more information see <a>KernelCapabilities</a>.</p> <note> <p>This parameter is not supported for Windows containers.</p> </note>',
    ),
  ),
  'secrets?': type(SecretListSchema).and(
    type('unknown').describe(
      'The secrets to pass to the container. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/specifying-sensitive-data.html">Specifying Sensitive Data</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  'dependsOn?': type(ContainerDependenciesSchema).and(
    type('unknown').describe(
      '<p>The dependencies defined for container startup and shutdown. A container can contain multiple dependencies on other containers in a task definition. When a dependency is defined for container startup, for container shutdown it is reversed.</p> <p>For tasks using the EC2 launch type, the container instances require at least version 1.26.0 of the container agent to turn on container dependencies. However, we recommend using the latest container agent version. For information about checking your agent version and updating to the latest version, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-update.html">Updating the Amazon ECS Container Agent</a> in the <i>Amazon Elastic Container Service Developer Guide</i>. If you\'re using an Amazon ECS-optimized Linux AMI, your instance needs at least version 1.26.0-1 of the <code>ecs-init</code> package. If your container instances are launched from version <code>20190301</code> or later, then they contain the required versions of the container agent and <code>ecs-init</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html">Amazon ECS-optimized Linux AMI</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>For tasks using the Fargate launch type, the task or service requires the following platforms:</p> <ul> <li> <p>Linux platform version <code>1.3.0</code> or later.</p> </li> <li> <p>Windows platform version <code>1.0.0</code> or later.</p> </li> </ul>',
    ),
  ),
  'startTimeout?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      '<p>Time duration (in seconds) to wait before giving up on resolving dependencies for a container. For example, you specify two containers in a task definition with containerA having a dependency on containerB reaching a <code>COMPLETE</code>, <code>SUCCESS</code>, or <code>HEALTHY</code> status. If a <code>startTimeout</code> value is specified for containerB and it doesn\'t reach the desired status within that time then containerA gives up and not start. This results in the task transitioning to a <code>STOPPED</code> state.</p> <note> <p>When the <code>ECS_CONTAINER_START_TIMEOUT</code> container agent configuration variable is used, it\'s enforced independently from this start timeout value.</p> </note> <p>For tasks using the Fargate launch type, the task or service requires the following platforms:</p> <ul> <li> <p>Linux platform version <code>1.3.0</code> or later.</p> </li> <li> <p>Windows platform version <code>1.0.0</code> or later.</p> </li> </ul> <p>For tasks using the EC2 launch type, your container instances require at least version <code>1.26.0</code> of the container agent to use a container start timeout value. However, we recommend using the latest container agent version. For information about checking your agent version and updating to the latest version, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-update.html">Updating the Amazon ECS Container Agent</a> in the <i>Amazon Elastic Container Service Developer Guide</i>. If you\'re using an Amazon ECS-optimized Linux AMI, your instance needs at least version <code>1.26.0-1</code> of the <code>ecs-init</code> package. If your container instances are launched from version <code>20190301</code> or later, then they contain the required versions of the container agent and <code>ecs-init</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html">Amazon ECS-optimized Linux AMI</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>The valid values are 2-120 seconds.</p>',
    ),
  ),
  'stopTimeout?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      '<p>Time duration (in seconds) to wait before the container is forcefully killed if it doesn\'t exit normally on its own.</p> <p>For tasks using the Fargate launch type, the task or service requires the following platforms:</p> <ul> <li> <p>Linux platform version <code>1.3.0</code> or later.</p> </li> <li> <p>Windows platform version <code>1.0.0</code> or later.</p> </li> </ul> <p>The max stop timeout value is 120 seconds and if the parameter is not specified, the default value of 30 seconds is used.</p> <p>For tasks that use the EC2 launch type, if the <code>stopTimeout</code> parameter isn\'t specified, the value set for the Amazon ECS container agent configuration variable <code>ECS_CONTAINER_STOP_TIMEOUT</code> is used. If neither the <code>stopTimeout</code> parameter or the <code>ECS_CONTAINER_STOP_TIMEOUT</code> agent configuration variable are set, then the default values of 30 seconds for Linux containers and 30 seconds on Windows containers are used. Your container instances require at least version 1.26.0 of the container agent to use a container stop timeout value. However, we recommend using the latest container agent version. For information about checking your agent version and updating to the latest version, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-update.html">Updating the Amazon ECS Container Agent</a> in the <i>Amazon Elastic Container Service Developer Guide</i>. If you\'re using an Amazon ECS-optimized Linux AMI, your instance needs at least version 1.26.0-1 of the <code>ecs-init</code> package. If your container instances are launched from version <code>20190301</code> or later, then they contain the required versions of the container agent and <code>ecs-init</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html">Amazon ECS-optimized Linux AMI</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>The valid values are 2-120 seconds.</p>',
    ),
  ),
  'hostname?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The hostname to use for your container. This parameter maps to <code>Hostname</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--hostname</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>The <code>hostname</code> parameter is not supported if you\'re using the <code>awsvpc</code> network mode.</p> </note>',
    ),
  ),
  'user?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The user to use inside the container. This parameter maps to <code>User</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--user</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <important> <p>When running tasks using the <code>host</code> network mode, don\'t run containers using the root user (UID 0). We recommend using a non-root user for better security.</p> </important> <p>You can specify the <code>user</code> using the following formats. If specifying a UID or GID, you must specify it as a positive integer.</p> <ul> <li> <p> <code>user</code> </p> </li> <li> <p> <code>user:group</code> </p> </li> <li> <p> <code>uid</code> </p> </li> <li> <p> <code>uid:gid</code> </p> </li> <li> <p> <code>user:gid</code> </p> </li> <li> <p> <code>uid:group</code> </p> </li> </ul> <note> <p>This parameter is not supported for Windows containers.</p> </note>',
    ),
  ),
  'workingDirectory?': type(StringSchema).and(
    type('unknown').describe(
      'The working directory to run commands inside the container in. This parameter maps to <code>WorkingDir</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--workdir</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.',
    ),
  ),
  'disableNetworking?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      '<p>When this parameter is true, networking is off within the container. This parameter maps to <code>NetworkDisabled</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a>.</p> <note> <p>This parameter is not supported for Windows containers.</p> </note>',
    ),
  ),
  'privileged?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      '<p>When this parameter is true, the container is given elevated privileges on the host container instance (similar to the <code>root</code> user). This parameter maps to <code>Privileged</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--privileged</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>This parameter is not supported for Windows containers or tasks run on Fargate.</p> </note>',
    ),
  ),
  'readonlyRootFilesystem?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      '<p>When this parameter is true, the container is given read-only access to its root file system. This parameter maps to <code>ReadonlyRootfs</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--read-only</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>This parameter is not supported for Windows containers.</p> </note>',
    ),
  ),
  'dnsServers?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>A list of DNS servers that are presented to the container. This parameter maps to <code>Dns</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--dns</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>This parameter is not supported for Windows containers.</p> </note>',
    ),
  ),
  'dnsSearchDomains?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>A list of DNS search domains that are presented to the container. This parameter maps to <code>DnsSearch</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--dns-search</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>This parameter is not supported for Windows containers.</p> </note>',
    ),
  ),
  'extraHosts?': type(HostEntryListSchema).and(
    type('unknown').describe(
      '<p>A list of hostnames and IP address mappings to append to the <code>/etc/hosts</code> file on the container. This parameter maps to <code>ExtraHosts</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--add-host</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>This parameter isn\'t supported for Windows containers or tasks that use the <code>awsvpc</code> network mode.</p> </note>',
    ),
  ),
  'dockerSecurityOptions?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>A list of strings to provide custom configuration for multiple security systems. For more information about valid values, see <a href="https://docs.docker.com/engine/reference/run/#security-configuration">Docker Run Security Configuration</a>. This field isn\'t valid for containers in tasks using the Fargate launch type.</p> <p>For Linux tasks on EC2, this parameter can be used to reference custom labels for SELinux and AppArmor multi-level security systems.</p> <p>For any tasks on EC2, this parameter can be used to reference a credential spec file that configures a container for Active Directory authentication. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/windows-gmsa.html">Using gMSAs for Windows Containers</a> and <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/linux-gmsa.html">Using gMSAs for Linux Containers</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>This parameter maps to <code>SecurityOpt</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--security-opt</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>The Amazon ECS container agent running on a container instance must register with the <code>ECS_SELINUX_CAPABLE=true</code> or <code>ECS_APPARMOR_CAPABLE=true</code> environment variables before containers placed on that instance can use these security options. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-config.html">Amazon ECS Container Agent Configuration</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> </note> <p>For more information about valid values, see <a href="https://docs.docker.com/engine/reference/run/#security-configuration">Docker Run Security Configuration</a>. </p> <p>Valid values: "no-new-privileges" | "apparmor:PROFILE" | "label:value" | "credentialspec:CredentialSpecFilePath"</p>',
    ),
  ),
  'interactive?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'When this parameter is <code>true</code>, you can deploy containerized applications that require <code>stdin</code> or a <code>tty</code> to be allocated. This parameter maps to <code>OpenStdin</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--interactive</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.',
    ),
  ),
  'pseudoTerminal?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'When this parameter is <code>true</code>, a TTY is allocated. This parameter maps to <code>Tty</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--tty</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.',
    ),
  ),
  'dockerLabels?': type(DockerLabelsMapSchema).and(
    type('unknown').describe(
      'A key/value map of labels to add to the container. This parameter maps to <code>Labels</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--label</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>. This parameter requires version 1.18 of the Docker Remote API or greater on your container instance. To check the Docker Remote API version on your container instance, log in to your container instance and run the following command: <code>sudo docker version --format \'{{.Server.APIVersion}}\'</code> ',
    ),
  ),
  'ulimits?': type(UlimitListSchema).and(
    type('unknown').describe(
      '<p>A list of <code>ulimits</code> to set in the container. If a <code>ulimit</code> value is specified in a task definition, it overrides the default values set by Docker. This parameter maps to <code>Ulimits</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--ulimit</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>. Valid naming values are displayed in the <a>Ulimit</a> data type.</p> <p>Amazon ECS tasks hosted on Fargate use the default resource limit values set by the operating system with the exception of the <code>nofile</code> resource limit parameter which Fargate overrides. The <code>nofile</code> resource limit sets a restriction on the number of open files that a container can use. The default <code>nofile</code> soft limit is <code>1024</code> and the default hard limit is <code>4096</code>.</p> <p>This parameter requires version 1.18 of the Docker Remote API or greater on your container instance. To check the Docker Remote API version on your container instance, log in to your container instance and run the following command: <code>sudo docker version --format \'{{.Server.APIVersion}}\'</code> </p> <note> <p>This parameter is not supported for Windows containers.</p> </note>',
    ),
  ),
  'logConfiguration?': type(LogConfigurationSchema).and(
    type('unknown').describe(
      '<p>The log configuration specification for the container.</p> <p>This parameter maps to <code>LogConfig</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--log-driver</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>. By default, containers use the same logging driver that the Docker daemon uses. However the container can use a different logging driver than the Docker daemon by specifying a log driver with this parameter in the container definition. To use a different logging driver for a container, the log system must be configured properly on the container instance (or on a different log server for remote logging options). For more information about the options for different supported log drivers, see <a href="https://docs.docker.com/engine/admin/logging/overview/">Configure logging drivers</a> in the Docker documentation.</p> <note> <p>Amazon ECS currently supports a subset of the logging drivers available to the Docker daemon (shown in the <a>LogConfiguration</a> data type). Additional log drivers may be available in future releases of the Amazon ECS container agent.</p> </note> <p>This parameter requires version 1.18 of the Docker Remote API or greater on your container instance. To check the Docker Remote API version on your container instance, log in to your container instance and run the following command: <code>sudo docker version --format \'{{.Server.APIVersion}}\'</code> </p> <note> <p>The Amazon ECS container agent running on a container instance must register the logging drivers available on that instance with the <code>ECS_AVAILABLE_LOGGING_DRIVERS</code> environment variable before containers placed on that instance can use these log configuration options. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-config.html">Amazon ECS Container Agent Configuration</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> </note>',
    ),
  ),
  'healthCheck?': type(HealthCheckSchema).and(
    type('unknown').describe(
      'The container health check command and associated configuration parameters for the container. This parameter maps to <code>HealthCheck</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>HEALTHCHECK</code> parameter of <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.',
    ),
  ),
  'systemControls?': type(SystemControlsSchema).and(
    type('unknown').describe(
      '<p>A list of namespaced kernel parameters to set in the container. This parameter maps to <code>Sysctls</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--sysctl</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <note> <p>We don\'t recommended that you specify network-related <code>systemControls</code> parameters for multiple containers in a single task that also uses either the <code>awsvpc</code> or <code>host</code> network modes. For tasks that use the <code>awsvpc</code> network mode, the container that\'s started last determines which <code>systemControls</code> parameters take effect. For tasks that use the <code>host</code> network mode, it changes the container instance\'s namespaced kernel parameters as well as the containers.</p> </note>',
    ),
  ),
  'resourceRequirements?': type(ResourceRequirementsSchema).and(
    type('unknown').describe(
      'The type and amount of a resource to assign to a container. The only supported resource is a GPU.',
    ),
  ),
  'firelensConfiguration?': type(FirelensConfigurationSchema).and(
    type('unknown').describe(
      'The FireLens configuration for the container. This is used to specify and configure a log router for container logs. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_firelens.html">Custom Log Routing</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  'credentialSpecs?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>A list of ARNs in SSM or Amazon S3 to a credential spec (<code>CredSpec</code>) file that configures the container for Active Directory authentication. We recommend that you use this parameter instead of the <code>dockerSecurityOptions</code>. The maximum number of ARNs is 1.</p> <p>There are two formats for each ARN.</p> <dl> <dt>credentialspecdomainless:MyARN</dt> <dd> <p>You use <code>credentialspecdomainless:MyARN</code> to provide a <code>CredSpec</code> with an additional section for a secret in Secrets Manager. You provide the login credentials to the domain in the secret.</p> <p>Each task that runs on any container instance can join different domains.</p> <p>You can use this format without joining the container instance to a domain.</p> </dd> <dt>credentialspec:MyARN</dt> <dd> <p>You use <code>credentialspec:MyARN</code> to provide a <code>CredSpec</code> for a single domain.</p> <p>You must join the container instance to the domain before you start any tasks that use this task definition.</p> </dd> </dl> <p>In both formats, replace <code>MyARN</code> with the ARN in SSM or Amazon S3.</p> <p>If you provide a <code>credentialspecdomainless:MyARN</code>, the <code>credspec</code> must provide a ARN in Secrets Manager for a secret containing the username, password, and the domain to connect to. For better security, the instance isn\'t joined to the domain for domainless authentication. Other applications on the instance can\'t use the domainless credentials. You can use this parameter to run tasks on the same instance, even it the tasks need to join different domains. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/windows-gmsa.html">Using gMSAs for Windows Containers</a> and <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/linux-gmsa.html">Using gMSAs for Linux Containers</a>.</p>',
    ),
  ),
}).describe(
  'Container definitions are used in task definitions to describe the different containers that are launched as part of a task.',
)

export type ContainerDefinition = typeof ContainerDefinitionSchema.infer

export const ContainerDefinitionsSchema = type(ContainerDefinitionSchema).array()

export type ContainerDefinitions = typeof ContainerDefinitionsSchema.infer

export const NetworkModeSchema = type("'bridge' | 'host' | 'awsvpc' | 'none'")

export type NetworkMode = typeof NetworkModeSchema.infer

export const HostVolumePropertiesSchema = type({
  'sourcePath?': type(StringSchema).and(
    type('unknown').describe(
      "<p>When the <code>host</code> parameter is used, specify a <code>sourcePath</code> to declare the path on the host container instance that's presented to the container. If this parameter is empty, then the Docker daemon has assigned a host path for you. If the <code>host</code> parameter contains a <code>sourcePath</code> file location, then the data volume persists at the specified location on the host container instance until you delete it manually. If the <code>sourcePath</code> value doesn't exist on the host container instance, the Docker daemon creates it. If the location does exist, the contents of the source path folder are exported.</p> <p>If you're using the Fargate launch type, the <code>sourcePath</code> parameter is not supported.</p>",
    ),
  ),
}).describe('Details on a container instance bind mount host volume.')

export type HostVolumeProperties = typeof HostVolumePropertiesSchema.infer

export const ScopeSchema = type("'task' | 'shared'")

export type Scope = typeof ScopeSchema.infer

export const StringMapSchema = type({ '[string]': StringSchema })

export type StringMap = typeof StringMapSchema.infer

export const DockerVolumeConfigurationSchema = type({
  'scope?': type(ScopeSchema).and(
    type('unknown').describe(
      'The scope for the Docker volume that determines its lifecycle. Docker volumes that are scoped to a <code>task</code> are automatically provisioned when the task starts and destroyed when the task stops. Docker volumes that are scoped as <code>shared</code> persist after the task stops.',
    ),
  ),
  'autoprovision?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      "<p>If this value is <code>true</code>, the Docker volume is created if it doesn't already exist.</p> <note> <p>This field is only used if the <code>scope</code> is <code>shared</code>.</p> </note>",
    ),
  ),
  'driver?': type(StringSchema).and(
    type('unknown').describe(
      'The Docker volume driver to use. The driver value must match the driver name provided by Docker because it is used for task placement. If the driver was installed using the Docker plugin CLI, use <code>docker plugin ls</code> to retrieve the driver name from your container instance. If the driver was installed using another method, use Docker plugin discovery to retrieve the driver name. For more information, see <a href="https://docs.docker.com/engine/extend/plugin_api/#plugin-discovery">Docker plugin discovery</a>. This parameter maps to <code>Driver</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/VolumeCreate">Create a volume</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>xxdriver</code> option to <a href="https://docs.docker.com/engine/reference/commandline/volume_create/">docker volume create</a>.',
    ),
  ),
  'driverOpts?': type(StringMapSchema).and(
    type('unknown').describe(
      'A map of Docker driver-specific options passed through. This parameter maps to <code>DriverOpts</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/VolumeCreate">Create a volume</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>xxopt</code> option to <a href="https://docs.docker.com/engine/reference/commandline/volume_create/">docker volume create</a>.',
    ),
  ),
  'labels?': type(StringMapSchema).and(
    type('unknown').describe(
      'Custom metadata to add to your Docker volume. This parameter maps to <code>Labels</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/VolumeCreate">Create a volume</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>xxlabel</code> option to <a href="https://docs.docker.com/engine/reference/commandline/volume_create/">docker volume create</a>.',
    ),
  ),
}).describe(
  "This parameter is specified when you're using Docker volumes. Docker volumes are only supported when you're using the EC2 launch type. Windows containers only support the use of the <code>local</code> driver. To use bind mounts, specify a <code>host</code> instead.",
)

export type DockerVolumeConfiguration = typeof DockerVolumeConfigurationSchema.infer

export const EFSTransitEncryptionSchema = type("'ENABLED' | 'DISABLED'")

export type EFSTransitEncryption = typeof EFSTransitEncryptionSchema.infer

export const EFSAuthorizationConfigIAMSchema = type("'ENABLED' | 'DISABLED'")

export type EFSAuthorizationConfigIAM = typeof EFSAuthorizationConfigIAMSchema.infer

export const EFSAuthorizationConfigSchema = type({
  'accessPointId?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon EFS access point ID to use. If an access point is specified, the root directory value specified in the <code>EFSVolumeConfiguration</code> must either be omitted or set to <code>/</code> which will enforce the path set on the EFS access point. If an access point is used, transit encryption must be on in the <code>EFSVolumeConfiguration</code>. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/efs-access-points.html">Working with Amazon EFS access points</a> in the <i>Amazon Elastic File System User Guide</i>.',
    ),
  ),
  'iam?': type(EFSAuthorizationConfigIAMSchema).and(
    type('unknown').describe(
      'Determines whether to use the Amazon ECS task role defined in a task definition when mounting the Amazon EFS file system. If it is turned on, transit encryption must be turned on in the <code>EFSVolumeConfiguration</code>. If this parameter is omitted, the default value of <code>DISABLED</code> is used. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/efs-volumes.html#efs-volume-accesspoints">Using Amazon EFS access points</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
}).describe('The authorization configuration details for the Amazon EFS file system.')

export type EFSAuthorizationConfig = typeof EFSAuthorizationConfigSchema.infer

export const EFSVolumeConfigurationSchema = type({
  fileSystemId: type(StringSchema).and(
    type('unknown').describe('The Amazon EFS file system ID to use.'),
  ),
  'rootDirectory?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The directory within the Amazon EFS file system to mount as the root directory inside the host. If this parameter is omitted, the root of the Amazon EFS volume will be used. Specifying <code>/</code> will have the same effect as omitting this parameter.</p> <important> <p>If an EFS access point is specified in the <code>authorizationConfig</code>, the root directory parameter must either be omitted or set to <code>/</code> which will enforce the path set on the EFS access point.</p> </important>',
    ),
  ),
  'transitEncryption?': type(EFSTransitEncryptionSchema).and(
    type('unknown').describe(
      'Determines whether to use encryption for Amazon EFS data in transit between the Amazon ECS host and the Amazon EFS server. Transit encryption must be turned on if Amazon EFS IAM authorization is used. If this parameter is omitted, the default value of <code>DISABLED</code> is used. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/encryption-in-transit.html">Encrypting data in transit</a> in the <i>Amazon Elastic File System User Guide</i>.',
    ),
  ),
  'transitEncryptionPort?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      'The port to use when sending encrypted data between the Amazon ECS host and the Amazon EFS server. If you do not specify a transit encryption port, it will use the port selection strategy that the Amazon EFS mount helper uses. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/efs-mount-helper.html">EFS mount helper</a> in the <i>Amazon Elastic File System User Guide</i>.',
    ),
  ),
  'authorizationConfig?': type(EFSAuthorizationConfigSchema).and(
    type('unknown').describe(
      'The authorization configuration details for the Amazon EFS file system.',
    ),
  ),
}).describe(
  'This parameter is specified when you\'re using an Amazon Elastic File System file system for task storage. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/efs-volumes.html">Amazon EFS volumes</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
)

export type EFSVolumeConfiguration = typeof EFSVolumeConfigurationSchema.infer

export const FSxWindowsFileServerAuthorizationConfigSchema = type({
  credentialsParameter: type(StringSchema).and(
    type('unknown').describe(
      'The authorization credential option to use. The authorization credential options can be provided using either the Amazon Resource Name (ARN) of an Secrets Manager secret or SSM Parameter Store parameter. The ARN refers to the stored credentials.',
    ),
  ),
  domain: type(StringSchema).and(
    type('unknown').describe(
      'A fully qualified domain name hosted by an <a href="https://docs.aws.amazon.com/directoryservice/latest/admin-guide/directory_microsoft_ad.html">Directory Service</a> Managed Microsoft AD (Active Directory) or self-hosted AD on Amazon EC2.',
    ),
  ),
}).describe(
  '<p>The authorization configuration details for Amazon FSx for Windows File Server file system. See <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_FSxWindowsFileServerVolumeConfiguration.html">FSxWindowsFileServerVolumeConfiguration</a> in the <i>Amazon ECS API Reference</i>.</p> <p>For more information and the input format, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/wfsx-volumes.html">Amazon FSx for Windows File Server Volumes</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
)

export type FSxWindowsFileServerAuthorizationConfig =
  typeof FSxWindowsFileServerAuthorizationConfigSchema.infer

export const FSxWindowsFileServerVolumeConfigurationSchema = type({
  fileSystemId: type(StringSchema).and(
    type('unknown').describe('The Amazon FSx for Windows File Server file system ID to use.'),
  ),
  rootDirectory: type(StringSchema).and(
    type('unknown').describe(
      'The directory within the Amazon FSx for Windows File Server file system to mount as the root directory inside the host.',
    ),
  ),
  authorizationConfig: type(FSxWindowsFileServerAuthorizationConfigSchema).and(
    type('unknown').describe(
      'The authorization configuration details for the Amazon FSx for Windows File Server file system.',
    ),
  ),
}).describe(
  '<p>This parameter is specified when you\'re using <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/what-is.html">Amazon FSx for Windows File Server</a> file system for task storage.</p> <p>For more information and the input format, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/wfsx-volumes.html">Amazon FSx for Windows File Server volumes</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
)

export type FSxWindowsFileServerVolumeConfiguration =
  typeof FSxWindowsFileServerVolumeConfigurationSchema.infer

export const VolumeSchema = type({
  'name?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the volume. Up to 255 letters (uppercase and lowercase), numbers, underscores, and hyphens are allowed. This name is referenced in the <code>sourceVolume</code> parameter of container definition <code>mountPoints</code>.</p> <p>This is required wwhen you use an Amazon EFS volume.</p>',
    ),
  ),
  'host?': type(HostVolumePropertiesSchema).and(
    type('unknown').describe(
      "<p>This parameter is specified when you use bind mount host volumes. The contents of the <code>host</code> parameter determine whether your bind mount host volume persists on the host container instance and where it's stored. If the <code>host</code> parameter is empty, then the Docker daemon assigns a host path for your data volume. However, the data isn't guaranteed to persist after the containers that are associated with it stop running.</p> <p>Windows containers can mount whole directories on the same drive as <code>$env:ProgramData</code>. Windows containers can't mount directories on a different drive, and mount point can't be across drives. For example, you can mount <code>C:\\my\\path:C:\\my\\path</code> and <code>D:\\:D:\\</code>, but not <code>D:\\my\\path:C:\\my\\path</code> or <code>D:\\:C:\\my\\path</code>.</p>",
    ),
  ),
  'dockerVolumeConfiguration?': type(DockerVolumeConfigurationSchema).and(
    type('unknown').describe(
      "<p>This parameter is specified when you use Docker volumes.</p> <p>Windows containers only support the use of the <code>local</code> driver. To use bind mounts, specify the <code>host</code> parameter instead.</p> <note> <p>Docker volumes aren't supported by tasks run on Fargate.</p> </note>",
    ),
  ),
  'efsVolumeConfiguration?': type(EFSVolumeConfigurationSchema).and(
    type('unknown').describe(
      'This parameter is specified when you use an Amazon Elastic File System file system for task storage.',
    ),
  ),
  'fsxWindowsFileServerVolumeConfiguration?': type(
    FSxWindowsFileServerVolumeConfigurationSchema,
  ).and(
    type('unknown').describe(
      'This parameter is specified when you use Amazon FSx for Windows File Server file system for task storage.',
    ),
  ),
}).describe(
  'A data volume that\'s used in a task definition. For tasks that use the Amazon Elastic File System (Amazon EFS), specify an <code>efsVolumeConfiguration</code>. For Windows tasks that use Amazon FSx for Windows File Server file system, specify a <code>fsxWindowsFileServerVolumeConfiguration</code>. For tasks that use a Docker volume, specify a <code>DockerVolumeConfiguration</code>. For tasks that use a bind mount host volume, specify a <code>host</code> and optional <code>sourcePath</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_data_volumes.html">Using Data Volumes in Tasks</a>.',
)

export type Volume = typeof VolumeSchema.infer

export const VolumeListSchema = type(VolumeSchema).array()

export type VolumeList = typeof VolumeListSchema.infer

export const TaskDefinitionStatusSchema = type("'ACTIVE' | 'INACTIVE' | 'DELETE_IN_PROGRESS'")

export type TaskDefinitionStatus = typeof TaskDefinitionStatusSchema.infer

export const RequiresAttributesSchema = type(AttributeSchema).array()

export type RequiresAttributes = typeof RequiresAttributesSchema.infer

export const TaskDefinitionPlacementConstraintTypeSchema = type("'memberOf'")

export type TaskDefinitionPlacementConstraintType =
  typeof TaskDefinitionPlacementConstraintTypeSchema.infer

export const TaskDefinitionPlacementConstraintSchema = type({
  'type?': type(TaskDefinitionPlacementConstraintTypeSchema).and(
    type('unknown').describe(
      'The type of constraint. The <code>MemberOf</code> constraint restricts selection to be from a group of valid candidates.',
    ),
  ),
  'expression?': type(StringSchema).and(
    type('unknown').describe(
      'A cluster query language expression to apply to the constraint. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-query-language.html">Cluster query language</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
}).describe(
  '<p>The constraint on task placement in the task definition. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html">Task placement constraints</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <note> <p>Task placement constraints aren\'t supported for tasks run on Fargate.</p> </note>',
)

export type TaskDefinitionPlacementConstraint = typeof TaskDefinitionPlacementConstraintSchema.infer

export const TaskDefinitionPlacementConstraintsSchema = type(
  TaskDefinitionPlacementConstraintSchema,
).array()

export type TaskDefinitionPlacementConstraints =
  typeof TaskDefinitionPlacementConstraintsSchema.infer

export const CompatibilitySchema = type("'EC2' | 'FARGATE' | 'EXTERNAL'")

export type Compatibility = typeof CompatibilitySchema.infer

export const CompatibilityListSchema = type(CompatibilitySchema).array()

export type CompatibilityList = typeof CompatibilityListSchema.infer

export const CPUArchitectureSchema = type("'X86_64' | 'ARM64'")

export type CPUArchitecture = typeof CPUArchitectureSchema.infer

export const OSFamilySchema = type(
  "'WINDOWS_SERVER_2019_FULL' | 'WINDOWS_SERVER_2019_CORE' | 'WINDOWS_SERVER_2016_FULL' | 'WINDOWS_SERVER_2004_CORE' | 'WINDOWS_SERVER_2022_CORE' | 'WINDOWS_SERVER_2022_FULL' | 'WINDOWS_SERVER_20H2_CORE' | 'LINUX'",
)

export type OSFamily = typeof OSFamilySchema.infer

export const RuntimePlatformSchema = type({
  'cpuArchitecture?': type(CPUArchitectureSchema).and(
    type('unknown').describe(
      '<p>The CPU architecture.</p> <p>You can run your Linux tasks on an ARM-based platform by setting the value to <code>ARM64</code>. This option is available for tasks that run on Linux Amazon EC2 instance or Linux containers on Fargate.</p>',
    ),
  ),
  'operatingSystemFamily?': type(OSFamilySchema).and(
    type('unknown').describe('The operating system.'),
  ),
}).describe(
  '<p>Information about the platform for the Amazon ECS service or task.</p> <p>For more information about <code>RuntimePlatform</code>, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html#runtime-platform">RuntimePlatform</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
)

export type RuntimePlatform = typeof RuntimePlatformSchema.infer

export const InferenceAcceleratorSchema = type({
  deviceName: type(StringSchema).and(
    type('unknown').describe(
      'The Elastic Inference accelerator device name. The <code>deviceName</code> must also be referenced in a container definition as a <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_ResourceRequirement.html">ResourceRequirement</a>.',
    ),
  ),
  deviceType: type(StringSchema).and(
    type('unknown').describe('The Elastic Inference accelerator type to use.'),
  ),
}).describe(
  'Details on an Elastic Inference accelerator. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-inference.html">Working with Amazon Elastic Inference on Amazon ECS</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
)

export type InferenceAccelerator = typeof InferenceAcceleratorSchema.infer

export const InferenceAcceleratorsSchema = type(InferenceAcceleratorSchema).array()

export type InferenceAccelerators = typeof InferenceAcceleratorsSchema.infer

export const PidModeSchema = type("'host' | 'task'")

export type PidMode = typeof PidModeSchema.infer

export const IpcModeSchema = type("'host' | 'task' | 'none'")

export type IpcMode = typeof IpcModeSchema.infer

export const ProxyConfigurationTypeSchema = type("'APPMESH'")

export type ProxyConfigurationType = typeof ProxyConfigurationTypeSchema.infer

export const ProxyConfigurationSchema = type({
  'type?': type(ProxyConfigurationTypeSchema).and(
    type('unknown').describe('The proxy type. The only supported value is <code>APPMESH</code>.'),
  ),
  containerName: type(StringSchema).and(
    type('unknown').describe('The name of the container that will serve as the App Mesh proxy.'),
  ),
  'properties?': type('unknown').describe(
    '<p>The set of network configuration parameters to provide the Container Network Interface (CNI) plugin, specified as key-value pairs.</p> <ul> <li> <p> <code>IgnoredUID</code> - (Required) The user ID (UID) of the proxy container as defined by the <code>user</code> parameter in a container definition. This is used to ensure the proxy ignores its own traffic. If <code>IgnoredGID</code> is specified, this field can be empty.</p> </li> <li> <p> <code>IgnoredGID</code> - (Required) The group ID (GID) of the proxy container as defined by the <code>user</code> parameter in a container definition. This is used to ensure the proxy ignores its own traffic. If <code>IgnoredUID</code> is specified, this field can be empty.</p> </li> <li> <p> <code>AppPorts</code> - (Required) The list of ports that the application uses. Network traffic to these ports is forwarded to the <code>ProxyIngressPort</code> and <code>ProxyEgressPort</code>.</p> </li> <li> <p> <code>ProxyIngressPort</code> - (Required) Specifies the port that incoming traffic to the <code>AppPorts</code> is directed to.</p> </li> <li> <p> <code>ProxyEgressPort</code> - (Required) Specifies the port that outgoing traffic from the <code>AppPorts</code> is directed to.</p> </li> <li> <p> <code>EgressIgnoredPorts</code> - (Required) The egress traffic going to the specified ports is ignored and not redirected to the <code>ProxyEgressPort</code>. It can be an empty list.</p> </li> <li> <p> <code>EgressIgnoredIPs</code> - (Required) The egress traffic going to the specified IP addresses is ignored and not redirected to the <code>ProxyEgressPort</code>. It can be an empty list.</p> </li> </ul>',
  ),
}).describe(
  '<p>The configuration details for the App Mesh proxy.</p> <p>For tasks that use the EC2 launch type, the container instances require at least version 1.26.0 of the container agent and at least version 1.26.0-1 of the <code>ecs-init</code> package to use a proxy configuration. If your container instances are launched from the Amazon ECS optimized AMI version <code>20190301</code> or later, then they contain the required versions of the container agent and <code>ecs-init</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html">Amazon ECS-optimized Linux AMI</a> </p>',
)

export type ProxyConfiguration = typeof ProxyConfigurationSchema.infer

export const EphemeralStorageSchema = type({
  sizeInGiB: type(IntegerSchema).and(
    type('unknown').describe(
      'The total amount, in GiB, of ephemeral storage to set for the task. The minimum supported value is <code>21</code> GiB and the maximum supported value is <code>200</code> GiB.',
    ),
  ),
}).describe(
  '<p>The amount of ephemeral storage to allocate for the task. This parameter is used to expand the total amount of ephemeral storage available, beyond the default amount, for tasks hosted on Fargate. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/userguide/using_data_volumes.html">Fargate task storage</a> in the <i>Amazon ECS User Guide for Fargate</i>.</p> <note> <p>For tasks using the Fargate launch type, the task requires the following platforms:</p> <ul> <li> <p>Linux platform version <code>1.4.0</code> or later.</p> </li> <li> <p>Windows platform version <code>1.0.0</code> or later.</p> </li> </ul> </note>',
)

export type EphemeralStorage = typeof EphemeralStorageSchema.infer

export const TaskDefinitionSchema = type({
  'taskDefinitionArn?': type(StringSchema).and(
    type('unknown').describe('The full Amazon Resource Name (ARN) of the task definition.'),
  ),
  'containerDefinitions?': type(ContainerDefinitionsSchema).and(
    type('unknown').describe(
      'A list of container definitions in JSON format that describe the different containers that make up your task. For more information about container definition parameters and defaults, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_defintions.html">Amazon ECS Task Definitions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  'family?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of a family that this task definition is registered to. Up to 255 characters are allowed. Letters (both uppercase and lowercase letters), numbers, hyphens (-), and underscores (_) are allowed.</p> <p>A family groups multiple versions of a task definition. Amazon ECS gives the first task definition that you registered to a family a revision number of 1. Amazon ECS gives sequential revision numbers to each task definition that you add.</p>',
    ),
  ),
  'taskRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The short name or full Amazon Resource Name (ARN) of the Identity and Access Management role that grants containers in the task permission to call Amazon Web Services APIs on your behalf. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-iam-roles.html">Amazon ECS Task Role</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>IAM roles for tasks on Windows require that the <code>-EnableTaskIAMRole</code> option is set when you launch the Amazon ECS-optimized Windows AMI. Your containers must also run some configuration code to use the feature. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/windows_task_IAM_roles.html">Windows IAM roles for tasks</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    ),
  ),
  'executionRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the task execution role that grants the Amazon ECS container agent permission to make Amazon Web Services API calls on your behalf. The task execution IAM role is required depending on the requirements of your task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_execution_IAM_role.html">Amazon ECS task execution IAM role</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  'networkMode?': type(NetworkModeSchema).and(
    type('unknown').describe(
      '<p>The Docker networking mode to use for the containers in the task. The valid values are <code>none</code>, <code>bridge</code>, <code>awsvpc</code>, and <code>host</code>. If no network mode is specified, the default is <code>bridge</code>.</p> <p>For Amazon ECS tasks on Fargate, the <code>awsvpc</code> network mode is required. For Amazon ECS tasks on Amazon EC2 Linux instances, any network mode can be used. For Amazon ECS tasks on Amazon EC2 Windows instances, <code>&lt;default&gt;</code> or <code>awsvpc</code> can be used. If the network mode is set to <code>none</code>, you cannot specify port mappings in your container definitions, and the tasks containers do not have external connectivity. The <code>host</code> and <code>awsvpc</code> network modes offer the highest networking performance for containers because they use the EC2 network stack instead of the virtualized network stack provided by the <code>bridge</code> mode.</p> <p>With the <code>host</code> and <code>awsvpc</code> network modes, exposed container ports are mapped directly to the corresponding host port (for the <code>host</code> network mode) or the attached elastic network interface port (for the <code>awsvpc</code> network mode), so you cannot take advantage of dynamic host port mappings. </p> <important> <p>When using the <code>host</code> network mode, you should not run containers using the root user (UID 0). It is considered best practice to use a non-root user.</p> </important> <p>If the network mode is <code>awsvpc</code>, the task is allocated an elastic network interface, and you must specify a <a>NetworkConfiguration</a> value when you create a service or run a task with the task definition. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-networking.html">Task Networking</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>If the network mode is <code>host</code>, you cannot run multiple instantiations of the same task on a single container instance when port mappings are used.</p> <p>For more information, see <a href="https://docs.docker.com/engine/reference/run/#network-settings">Network settings</a> in the <i>Docker run reference</i>.</p>',
    ),
  ),
  'revision?': type(IntegerSchema).and(
    type('unknown').describe(
      'The revision of the task in a particular family. The revision is a version number of a task definition in a family. When you register a task definition for the first time, the revision is <code>1</code>. Each time that you register a new revision of a task definition in the same family, the revision value always increases by one. This is even if you deregistered previous revisions in this family.',
    ),
  ),
  'volumes?': type(VolumeListSchema).and(
    type('unknown').describe(
      '<p>The list of data volume definitions for the task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_data_volumes.html">Using data volumes in tasks</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <note> <p>The <code>host</code> and <code>sourcePath</code> parameters aren\'t supported for tasks run on Fargate. </p> </note>',
    ),
  ),
  'status?': type(TaskDefinitionStatusSchema).and(
    type('unknown').describe('The status of the task definition.'),
  ),
  'requiresAttributes?': type(RequiresAttributesSchema).and(
    type('unknown').describe(
      '<p>The container instance attributes required by your task. When an Amazon EC2 instance is registered to your cluster, the Amazon ECS container agent assigns some standard attributes to the instance. You can apply custom attributes. These are specified as key-value pairs using the Amazon ECS console or the <a>PutAttributes</a> API. These attributes are used when determining task placement for tasks hosted on Amazon EC2 instances. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html#attributes">Attributes</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <note> <p>This parameter isn\'t supported for tasks run on Fargate.</p> </note>',
    ),
  ),
  'placementConstraints?': type(TaskDefinitionPlacementConstraintsSchema).and(
    type('unknown').describe(
      "<p>An array of placement constraint objects to use for tasks.</p> <note> <p>This parameter isn't supported for tasks run on Fargate.</p> </note>",
    ),
  ),
  'compatibilities?': type(CompatibilityListSchema).and(
    type('unknown').describe(
      'The task launch types the task definition validated against during task definition registration. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html">Amazon ECS launch types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  'runtimePlatform?': type(RuntimePlatformSchema).and(
    type('unknown').describe(
      '<p>The operating system that your task definitions are running on. A platform family is specified only for tasks using the Fargate launch type. </p> <p>When you specify a task in a service, this value must match the <code>runtimePlatform</code> value of the service.</p>',
    ),
  ),
  'requiresCompatibilities?': type(CompatibilityListSchema).and(
    type('unknown').describe(
      'The task launch types the task definition was validated against. The valid values are <code>EC2</code>, <code>FARGATE</code>, and <code>EXTERNAL</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html">Amazon ECS launch types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  'cpu?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The number of <code>cpu</code> units used by the task. If you use the EC2 launch type, this field is optional. Any value can be used. If you use the Fargate launch type, this field is required. You must use one of the following values. The value that you choose determines your range of valid values for the <code>memory</code> parameter.</p> <p>The CPU units cannot be less than 1 vCPU when you use Windows containers on Fargate.</p> <ul> <li> <p>256 (.25 vCPU) - Available <code>memory</code> values: 512 (0.5 GB), 1024 (1 GB), 2048 (2 GB)</p> </li> <li> <p>512 (.5 vCPU) - Available <code>memory</code> values: 1024 (1 GB), 2048 (2 GB), 3072 (3 GB), 4096 (4 GB)</p> </li> <li> <p>1024 (1 vCPU) - Available <code>memory</code> values: 2048 (2 GB), 3072 (3 GB), 4096 (4 GB), 5120 (5 GB), 6144 (6 GB), 7168 (7 GB), 8192 (8 GB)</p> </li> <li> <p>2048 (2 vCPU) - Available <code>memory</code> values: 4096 (4 GB) and 16384 (16 GB) in increments of 1024 (1 GB)</p> </li> <li> <p>4096 (4 vCPU) - Available <code>memory</code> values: 8192 (8 GB) and 30720 (30 GB) in increments of 1024 (1 GB)</p> </li> <li> <p>8192 (8 vCPU) - Available <code>memory</code> values: 16 GB and 60 GB in 4 GB increments</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> <li> <p>16384 (16vCPU) - Available <code>memory</code> values: 32GB and 120 GB in 8 GB increments</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> </ul>',
    ),
  ),
  'memory?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The amount (in MiB) of memory used by the task.</p> <p>If your tasks runs on Amazon EC2 instances, you must specify either a task-level memory value or a container-level memory value. This field is optional and any value can be used. If a task-level memory value is specified, the container-level memory value is optional. For more information regarding container-level memory and memory reservation, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_ContainerDefinition.html">ContainerDefinition</a>.</p> <p>If your tasks runs on Fargate, this field is required. You must use one of the following values. The value you choose determines your range of valid values for the <code>cpu</code> parameter.</p> <ul> <li> <p>512 (0.5 GB), 1024 (1 GB), 2048 (2 GB) - Available <code>cpu</code> values: 256 (.25 vCPU)</p> </li> <li> <p>1024 (1 GB), 2048 (2 GB), 3072 (3 GB), 4096 (4 GB) - Available <code>cpu</code> values: 512 (.5 vCPU)</p> </li> <li> <p>2048 (2 GB), 3072 (3 GB), 4096 (4 GB), 5120 (5 GB), 6144 (6 GB), 7168 (7 GB), 8192 (8 GB) - Available <code>cpu</code> values: 1024 (1 vCPU)</p> </li> <li> <p>Between 4096 (4 GB) and 16384 (16 GB) in increments of 1024 (1 GB) - Available <code>cpu</code> values: 2048 (2 vCPU)</p> </li> <li> <p>Between 8192 (8 GB) and 30720 (30 GB) in increments of 1024 (1 GB) - Available <code>cpu</code> values: 4096 (4 vCPU)</p> </li> <li> <p>Between 16 GB and 60 GB in 4 GB increments - Available <code>cpu</code> values: 8192 (8 vCPU)</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> <li> <p>Between 32GB and 120 GB in 8 GB increments - Available <code>cpu</code> values: 16384 (16 vCPU)</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> </ul>',
    ),
  ),
  'inferenceAccelerators?': type(InferenceAcceleratorsSchema).and(
    type('unknown').describe("The Elastic Inference accelerator that's associated with the task."),
  ),
  'pidMode?': type(PidModeSchema).and(
    type('unknown').describe(
      '<p>The process namespace to use for the containers in the task. The valid values are <code>host</code> or <code>task</code>. If <code>host</code> is specified, then all containers within the tasks that specified the <code>host</code> PID mode on the same container instance share the same process namespace with the host Amazon EC2 instance. If <code>task</code> is specified, all containers within the specified task share the same process namespace. If no value is specified, the default is a private namespace. For more information, see <a href="https://docs.docker.com/engine/reference/run/#pid-settings---pid">PID settings</a> in the <i>Docker run reference</i>.</p> <p>If the <code>host</code> PID mode is used, be aware that there is a heightened risk of undesired process namespace expose. For more information, see <a href="https://docs.docker.com/engine/security/security/">Docker security</a>.</p> <note> <p>This parameter is not supported for Windows containers or tasks run on Fargate.</p> </note>',
    ),
  ),
  'ipcMode?': type(IpcModeSchema).and(
    type('unknown').describe(
      '<p>The IPC resource namespace to use for the containers in the task. The valid values are <code>host</code>, <code>task</code>, or <code>none</code>. If <code>host</code> is specified, then all containers within the tasks that specified the <code>host</code> IPC mode on the same container instance share the same IPC resources with the host Amazon EC2 instance. If <code>task</code> is specified, all containers within the specified task share the same IPC resources. If <code>none</code> is specified, then IPC resources within the containers of a task are private and not shared with other containers in a task or on the container instance. If no value is specified, then the IPC resource namespace sharing depends on the Docker daemon setting on the container instance. For more information, see <a href="https://docs.docker.com/engine/reference/run/#ipc-settings---ipc">IPC settings</a> in the <i>Docker run reference</i>.</p> <p>If the <code>host</code> IPC mode is used, be aware that there is a heightened risk of undesired IPC namespace expose. For more information, see <a href="https://docs.docker.com/engine/security/security/">Docker security</a>.</p> <p>If you are setting namespaced kernel parameters using <code>systemControls</code> for the containers in the task, the following will apply to your IPC resource namespace. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html">System Controls</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <ul> <li> <p>For tasks that use the <code>host</code> IPC mode, IPC namespace related <code>systemControls</code> are not supported.</p> </li> <li> <p>For tasks that use the <code>task</code> IPC mode, IPC namespace related <code>systemControls</code> will apply to all containers within a task.</p> </li> </ul> <note> <p>This parameter is not supported for Windows containers or tasks run on Fargate.</p> </note>',
    ),
  ),
  'proxyConfiguration?': type(ProxyConfigurationSchema).and(
    type('unknown').describe(
      '<p>The configuration details for the App Mesh proxy.</p> <p>Your Amazon ECS container instances require at least version 1.26.0 of the container agent and at least version 1.26.0-1 of the <code>ecs-init</code> package to use a proxy configuration. If your container instances are launched from the Amazon ECS optimized AMI version <code>20190301</code> or later, they contain the required versions of the container agent and <code>ecs-init</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html">Amazon ECS-optimized Linux AMI</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    ),
  ),
  'registeredAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix timestamp for the time when the task definition was registered.',
    ),
  ),
  'deregisteredAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix timestamp for the time when the task definition was deregistered.',
    ),
  ),
  'registeredBy?': type(StringSchema).and(
    type('unknown').describe('The principal that registered the task definition.'),
  ),
  'ephemeralStorage?': type(EphemeralStorageSchema).and(
    type('unknown').describe(
      'The ephemeral storage settings to use for tasks run with the task definition.',
    ),
  ),
}).describe(
  'The details of a task definition which describes the container and volume definitions of an Amazon Elastic Container Service task. You can specify which Docker images to use, the required resources, and other configurations related to launching the task definition through an Amazon ECS service or task.',
)

export type TaskDefinition = typeof TaskDefinitionSchema.infer

export const TaskDefinitionListSchema = type(TaskDefinitionSchema).array()

export type TaskDefinitionList = typeof TaskDefinitionListSchema.infer

export const FailureSchema = type({
  'arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the failed resource.'),
  ),
  'reason?': type(StringSchema).and(type('unknown').describe('The reason for the failure.')),
  'detail?': type(StringSchema).and(type('unknown').describe('The details of the failure.')),
}).describe(
  'A failed resource. For a list of common causes, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/api_failures_messages.html">API failure reasons</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
)

export type Failure = typeof FailureSchema.infer

export const FailuresSchema = type(FailureSchema).array()

export type Failures = typeof FailuresSchema.infer

export const DeleteTaskDefinitionsResponseSchema = type({
  'taskDefinitions?': type(TaskDefinitionListSchema).and(
    type('unknown').describe('The list of deleted task definitions.'),
  ),
  'failures?': type(FailuresSchema).and(
    type('unknown').describe('Any failures associated with the call.'),
  ),
})

export type DeleteTaskDefinitionsResponse = typeof DeleteTaskDefinitionsResponseSchema.infer

export const DeleteTaskDefinitionsRequestSchema = type({
  taskDefinitions: type(StringListSchema).and(
    type('unknown').describe(
      '<p>The <code>family</code> and <code>revision</code> (<code>family:revision</code>) or full Amazon Resource Name (ARN) of the task definition to delete. You must specify a <code>revision</code>.</p> <p>You can specify up to 10 task definitions as a comma separated list.</p>',
    ),
  ),
})

export type DeleteTaskDefinitionsRequest = typeof DeleteTaskDefinitionsRequestSchema.infer

export const DeleteTaskSetResponseSchema = type({
  'taskSet?': type(TaskSetSchema).and(type('unknown').describe('Details about the task set.')),
})

export type DeleteTaskSetResponse = typeof DeleteTaskSetResponseSchema.infer

export const DeleteTaskSetRequestSchema = type({
  cluster: type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service that the task set found in to delete.',
    ),
  ),
  service: type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the service that hosts the task set to delete.',
    ),
  ),
  taskSet: type(StringSchema).and(
    type('unknown').describe(
      'The task set ID or full Amazon Resource Name (ARN) of the task set to delete.',
    ),
  ),
  'force?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      "If <code>true</code>, you can delete a task set even if it hasn't been scaled down to zero.",
    ),
  ),
})

export type DeleteTaskSetRequest = typeof DeleteTaskSetRequestSchema.infer

export const TaskSetNotFoundExceptionSchema = type('unknown')

export type TaskSetNotFoundException = typeof TaskSetNotFoundExceptionSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const VersionInfoSchema = type({
  'agentVersion?': type(StringSchema).and(
    type('unknown').describe('The version number of the Amazon ECS container agent.'),
  ),
  'agentHash?': type(StringSchema).and(
    type('unknown').describe(
      'The Git commit hash for the Amazon ECS container agent build on the <a href="https://github.com/aws/amazon-ecs-agent/commits/master">amazon-ecs-agent </a> GitHub repository.',
    ),
  ),
  'dockerVersion?': type(StringSchema).and(
    type('unknown').describe("The Docker version that's running on the container instance."),
  ),
}).describe(
  'The Docker and Amazon ECS container agent version information about a container instance.',
)

export type VersionInfo = typeof VersionInfoSchema.infer

export const ResourceSchema = type({
  'name?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the resource, such as <code>CPU</code>, <code>MEMORY</code>, <code>PORTS</code>, <code>PORTS_UDP</code>, or a user-defined resource.',
    ),
  ),
  'type?': type(StringSchema).and(
    type('unknown').describe(
      'The type of the resource. Valid values: <code>INTEGER</code>, <code>DOUBLE</code>, <code>LONG</code>, or <code>STRINGSET</code>.',
    ),
  ),
  'doubleValue?': type(DoubleSchema).and(
    type('unknown').describe(
      'When the <code>doubleValue</code> type is set, the value of the resource must be a double precision floating-point type.',
    ),
  ),
  'longValue?': type(LongSchema).and(
    type('unknown').describe(
      'When the <code>longValue</code> type is set, the value of the resource must be an extended precision floating-point type.',
    ),
  ),
  'integerValue?': type(IntegerSchema).and(
    type('unknown').describe(
      'When the <code>integerValue</code> type is set, the value of the resource must be an integer.',
    ),
  ),
  'stringSetValue?': type(StringListSchema).and(
    type('unknown').describe(
      'When the <code>stringSetValue</code> type is set, the value of the resource must be a string type.',
    ),
  ),
}).describe('Describes the resources available for a container instance.')

export type Resource = typeof ResourceSchema.infer

export const ResourcesSchema = type(ResourceSchema).array()

export type Resources = typeof ResourcesSchema.infer

export const AgentUpdateStatusSchema = type(
  "'PENDING' | 'STAGING' | 'STAGED' | 'UPDATING' | 'UPDATED' | 'FAILED'",
)

export type AgentUpdateStatus = typeof AgentUpdateStatusSchema.infer

export const InstanceHealthCheckStateSchema = type(
  "'OK' | 'IMPAIRED' | 'INSUFFICIENT_DATA' | 'INITIALIZING'",
)

export type InstanceHealthCheckState = typeof InstanceHealthCheckStateSchema.infer

export const InstanceHealthCheckTypeSchema = type("'CONTAINER_RUNTIME'")

export type InstanceHealthCheckType = typeof InstanceHealthCheckTypeSchema.infer

export const InstanceHealthCheckResultSchema = type({
  'type?': type(InstanceHealthCheckTypeSchema).and(
    type('unknown').describe('The type of container instance health status that was verified.'),
  ),
  'status?': type(InstanceHealthCheckStateSchema).and(
    type('unknown').describe('The container instance health status.'),
  ),
  'lastUpdated?': type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix timestamp for when the container instance health status was last updated.',
    ),
  ),
  'lastStatusChange?': type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix timestamp for when the container instance health status last changed.',
    ),
  ),
}).describe('An object representing the result of a container instance health status check.')

export type InstanceHealthCheckResult = typeof InstanceHealthCheckResultSchema.infer

export const InstanceHealthCheckResultListSchema = type(InstanceHealthCheckResultSchema).array()

export type InstanceHealthCheckResultList = typeof InstanceHealthCheckResultListSchema.infer

export const ContainerInstanceHealthStatusSchema = type({
  'overallStatus?': type(InstanceHealthCheckStateSchema).and(
    type('unknown').describe(
      'The overall health status of the container instance. This is an aggregate status of all container instance health checks.',
    ),
  ),
  'details?': type(InstanceHealthCheckResultListSchema).and(
    type('unknown').describe(
      'An array of objects representing the details of the container instance health status.',
    ),
  ),
}).describe('An object representing the health status of the container instance.')

export type ContainerInstanceHealthStatus = typeof ContainerInstanceHealthStatusSchema.infer

export const ContainerInstanceSchema = type({
  'containerInstanceArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the container instance. For more information about the ARN format, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-account-settings.html#ecs-resource-ids">Amazon Resource Name (ARN)</a> in the <i>Amazon ECS Developer Guide</i>.',
    ),
  ),
  'ec2InstanceId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the container instance. For Amazon EC2 instances, this value is the Amazon EC2 instance ID. For external instances, this value is the Amazon Web Services Systems Manager managed instance ID.',
    ),
  ),
  'capacityProviderName?': type(StringSchema).and(
    type('unknown').describe(
      "The capacity provider that's associated with the container instance.",
    ),
  ),
  'version?': type(LongSchema).and(
    type('unknown').describe(
      "The version counter for the container instance. Every time a container instance experiences a change that triggers a CloudWatch event, the version counter is incremented. If you're replicating your Amazon ECS container instance state with CloudWatch Events, you can compare the version of a container instance reported by the Amazon ECS APIs with the version reported in CloudWatch Events for the container instance (inside the <code>detail</code> object) to verify that the version in your event stream is current.",
    ),
  ),
  'versionInfo?': type(VersionInfoSchema).and(
    type('unknown').describe(
      'The version information for the Amazon ECS container agent and Docker daemon running on the container instance.',
    ),
  ),
  'remainingResources?': type(ResourcesSchema).and(
    type('unknown').describe(
      "For CPU and memory resource types, this parameter describes the remaining CPU and memory that wasn't already allocated to tasks and is therefore available for new tasks. For port resource types, this parameter describes the ports that were reserved by the Amazon ECS container agent (at instance registration time) and any task containers that have reserved port mappings on the host (with the <code>host</code> or <code>bridge</code> network mode). Any port that's not specified here is available for new tasks.",
    ),
  ),
  'registeredResources?': type(ResourcesSchema).and(
    type('unknown').describe(
      'For CPU and memory resource types, this parameter describes the amount of each resource that was available on the container instance when the container agent registered it with Amazon ECS. This value represents the total amount of CPU and memory that can be allocated on this container instance to tasks. For port resource types, this parameter describes the ports that were reserved by the Amazon ECS container agent when it registered the container instance with Amazon ECS.',
    ),
  ),
  'status?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The status of the container instance. The valid values are <code>REGISTERING</code>, <code>REGISTRATION_FAILED</code>, <code>ACTIVE</code>, <code>INACTIVE</code>, <code>DEREGISTERING</code>, or <code>DRAINING</code>.</p> <p>If your account has opted in to the <code>awsvpcTrunking</code> account setting, then any newly registered container instance will transition to a <code>REGISTERING</code> status while the trunk elastic network interface is provisioned for the instance. If the registration fails, the instance will transition to a <code>REGISTRATION_FAILED</code> status. You can describe the container instance and see the reason for failure in the <code>statusReason</code> parameter. Once the container instance is terminated, the instance transitions to a <code>DEREGISTERING</code> status while the trunk elastic network interface is deprovisioned. The instance then transitions to an <code>INACTIVE</code> status.</p> <p>The <code>ACTIVE</code> status indicates that the container instance can accept tasks. The <code>DRAINING</code> indicates that new tasks aren\'t placed on the container instance and any service tasks running on the container instance are removed if possible. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/container-instance-draining.html">Container instance draining</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    ),
  ),
  'statusReason?': type(StringSchema).and(
    type('unknown').describe('The reason that the container instance reached its current status.'),
  ),
  'agentConnected?': type(BooleanSchema).and(
    type('unknown').describe(
      'This parameter returns <code>true</code> if the agent is connected to Amazon ECS. An instance with an agent that may be unhealthy or stopped return <code>false</code>. Only instances connected to an agent can accept task placement requests.',
    ),
  ),
  'runningTasksCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of tasks on the container instance that are in the <code>RUNNING</code> status.',
    ),
  ),
  'pendingTasksCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of tasks on the container instance that are in the <code>PENDING</code> status.',
    ),
  ),
  'agentUpdateStatus?': type(AgentUpdateStatusSchema).and(
    type('unknown').describe(
      "The status of the most recent agent update. If an update wasn't ever requested, this value is <code>NULL</code>.",
    ),
  ),
  'attributes?': type(AttributesSchema).and(
    type('unknown').describe(
      'The attributes set for the container instance, either by the Amazon ECS container agent at instance registration or manually with the <a>PutAttributes</a> operation.',
    ),
  ),
  'registeredAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix timestamp for the time when the container instance was registered.',
    ),
  ),
  'attachments?': type(AttachmentsSchema).and(
    type('unknown').describe(
      'The resources attached to a container instance, such as an elastic network interface.',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>The metadata that you apply to the container instance to help you categorize and organize them. Each tag consists of a key and an optional value. You define both.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
    ),
  ),
  'healthStatus?': type(ContainerInstanceHealthStatusSchema).and(
    type('unknown').describe('An object representing the health status of the container instance.'),
  ),
}).describe(
  "An Amazon EC2 or External instance that's running the Amazon ECS agent and has been registered with a cluster.",
)

export type ContainerInstance = typeof ContainerInstanceSchema.infer

export const DeregisterContainerInstanceResponseSchema = type({
  'containerInstance?': type(ContainerInstanceSchema).and(
    type('unknown').describe('The container instance that was deregistered.'),
  ),
})

export type DeregisterContainerInstanceResponse =
  typeof DeregisterContainerInstanceResponseSchema.infer

export const DeregisterContainerInstanceRequestSchema = type({
  'cluster?': type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the container instance to deregister. If you do not specify a cluster, the default cluster is assumed.',
    ),
  ),
  containerInstance: type(StringSchema).and(
    type('unknown').describe(
      'The container instance ID or full ARN of the container instance to deregister. For more information about the ARN format, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-account-settings.html#ecs-resource-ids">Amazon Resource Name (ARN)</a> in the <i>Amazon ECS Developer Guide</i>.',
    ),
  ),
  'force?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      "<p>Forces the container instance to be deregistered. If you have tasks running on the container instance when you deregister it with the <code>force</code> option, these tasks remain running until you terminate the instance or the tasks stop through some other means, but they're orphaned (no longer monitored or accounted for by Amazon ECS). If an orphaned task on your container instance is part of an Amazon ECS service, then the service scheduler starts another copy of that task, on a different container instance if possible. </p> <p>Any containers in orphaned service tasks that are registered with a Classic Load Balancer or an Application Load Balancer target group are deregistered. They begin connection draining according to the settings on the load balancer or target group.</p>",
    ),
  ),
})

export type DeregisterContainerInstanceRequest =
  typeof DeregisterContainerInstanceRequestSchema.infer

export const DeregisterTaskDefinitionResponseSchema = type({
  'taskDefinition?': type(TaskDefinitionSchema).and(
    type('unknown').describe('The full description of the deregistered task.'),
  ),
})

export type DeregisterTaskDefinitionResponse = typeof DeregisterTaskDefinitionResponseSchema.infer

export const DeregisterTaskDefinitionRequestSchema = type({
  taskDefinition: type(StringSchema).and(
    type('unknown').describe(
      'The <code>family</code> and <code>revision</code> (<code>family:revision</code>) or full Amazon Resource Name (ARN) of the task definition to deregister. You must specify a <code>revision</code>.',
    ),
  ),
})

export type DeregisterTaskDefinitionRequest = typeof DeregisterTaskDefinitionRequestSchema.infer

export const CapacityProvidersSchema = type(CapacityProviderSchema).array()

export type CapacityProviders = typeof CapacityProvidersSchema.infer

export const DescribeCapacityProvidersResponseSchema = type({
  'capacityProviders?': type(CapacityProvidersSchema).and(
    type('unknown').describe('The list of capacity providers.'),
  ),
  'failures?': type(FailuresSchema).and(
    type('unknown').describe('Any failures associated with the call.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>DescribeCapacityProviders</code> request. When the results of a <code>DescribeCapacityProviders</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
})

export type DescribeCapacityProvidersResponse = typeof DescribeCapacityProvidersResponseSchema.infer

export const CapacityProviderFieldSchema = type("'TAGS'")

export type CapacityProviderField = typeof CapacityProviderFieldSchema.infer

export const CapacityProviderFieldListSchema = type(CapacityProviderFieldSchema).array()

export type CapacityProviderFieldList = typeof CapacityProviderFieldListSchema.infer

export const DescribeCapacityProvidersRequestSchema = type({
  'capacityProviders?': type(StringListSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of one or more capacity providers. Up to <code>100</code> capacity providers can be described in an action.',
    ),
  ),
  'include?': type(CapacityProviderFieldListSchema).and(
    type('unknown').describe(
      "Specifies whether or not you want to see the resource tags for the capacity provider. If <code>TAGS</code> is specified, the tags are included in the response. If this field is omitted, tags aren't included in the response.",
    ),
  ),
  'maxResults?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of account setting results returned by <code>DescribeCapacityProviders</code> in paginated output. When this parameter is used, <code>DescribeCapacityProviders</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribeCapacityProviders</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 10. If this parameter is not used, then <code>DescribeCapacityProviders</code> returns up to 10 results and a <code>nextToken</code> value if applicable.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The <code>nextToken</code> value returned from a previous paginated <code>DescribeCapacityProviders</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
    ),
  ),
})

export type DescribeCapacityProvidersRequest = typeof DescribeCapacityProvidersRequestSchema.infer

export const ClustersSchema = type(ClusterSchema).array()

export type Clusters = typeof ClustersSchema.infer

export const DescribeClustersResponseSchema = type({
  'clusters?': type(ClustersSchema).and(type('unknown').describe('The list of clusters.')),
  'failures?': type(FailuresSchema).and(
    type('unknown').describe('Any failures associated with the call.'),
  ),
})

export type DescribeClustersResponse = typeof DescribeClustersResponseSchema.infer

export const ClusterFieldSchema = type(
  "'ATTACHMENTS' | 'CONFIGURATIONS' | 'SETTINGS' | 'STATISTICS' | 'TAGS'",
)

export type ClusterField = typeof ClusterFieldSchema.infer

export const ClusterFieldListSchema = type(ClusterFieldSchema).array()

export type ClusterFieldList = typeof ClusterFieldListSchema.infer

export const DescribeClustersRequestSchema = type({
  'clusters?': type(StringListSchema).and(
    type('unknown').describe(
      'A list of up to 100 cluster names or full cluster Amazon Resource Name (ARN) entries. If you do not specify a cluster, the default cluster is assumed.',
    ),
  ),
  'include?': type(ClusterFieldListSchema).and(
    type('unknown').describe(
      "<p>Determines whether to include additional information about the clusters in the response. If this field is omitted, this information isn't included.</p> <p>If <code>ATTACHMENTS</code> is specified, the attachments for the container instances or tasks within the cluster are included, for example the capacity providers.</p> <p>If <code>SETTINGS</code> is specified, the settings for the cluster are included.</p> <p>If <code>CONFIGURATIONS</code> is specified, the configuration for the cluster is included.</p> <p>If <code>STATISTICS</code> is specified, the task and service count is included, separated by launch type.</p> <p>If <code>TAGS</code> is specified, the metadata tags associated with the cluster are included.</p>",
    ),
  ),
})

export type DescribeClustersRequest = typeof DescribeClustersRequestSchema.infer

export const ContainerInstancesSchema = type(ContainerInstanceSchema).array()

export type ContainerInstances = typeof ContainerInstancesSchema.infer

export const DescribeContainerInstancesResponseSchema = type({
  'containerInstances?': type(ContainerInstancesSchema).and(
    type('unknown').describe('The list of container instances.'),
  ),
  'failures?': type(FailuresSchema).and(
    type('unknown').describe('Any failures associated with the call.'),
  ),
})

export type DescribeContainerInstancesResponse =
  typeof DescribeContainerInstancesResponseSchema.infer

export const ContainerInstanceFieldSchema = type("'TAGS' | 'CONTAINER_INSTANCE_HEALTH'")

export type ContainerInstanceField = typeof ContainerInstanceFieldSchema.infer

export const ContainerInstanceFieldListSchema = type(ContainerInstanceFieldSchema).array()

export type ContainerInstanceFieldList = typeof ContainerInstanceFieldListSchema.infer

export const DescribeContainerInstancesRequestSchema = type({
  'cluster?': type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the container instances to describe. If you do not specify a cluster, the default cluster is assumed. This parameter is required if the container instance or container instances you are describing were launched in any cluster other than the default cluster.',
    ),
  ),
  containerInstances: type(StringListSchema).and(
    type('unknown').describe(
      'A list of up to 100 container instance IDs or full Amazon Resource Name (ARN) entries.',
    ),
  ),
  'include?': type(ContainerInstanceFieldListSchema).and(
    type('unknown').describe(
      "Specifies whether you want to see the resource tags for the container instance. If <code>TAGS</code> is specified, the tags are included in the response. If <code>CONTAINER_INSTANCE_HEALTH</code> is specified, the container instance health is included in the response. If this field is omitted, tags and container instance health status aren't included in the response.",
    ),
  ),
})

export type DescribeContainerInstancesRequest = typeof DescribeContainerInstancesRequestSchema.infer

export const ServicesSchema = type(ServiceSchema).array()

export type Services = typeof ServicesSchema.infer

export const DescribeServicesResponseSchema = type({
  'services?': type(ServicesSchema).and(
    type('unknown').describe('The list of services described.'),
  ),
  'failures?': type(FailuresSchema).and(
    type('unknown').describe('Any failures associated with the call.'),
  ),
})

export type DescribeServicesResponse = typeof DescribeServicesResponseSchema.infer

export const ServiceFieldSchema = type("'TAGS'")

export type ServiceField = typeof ServiceFieldSchema.infer

export const ServiceFieldListSchema = type(ServiceFieldSchema).array()

export type ServiceFieldList = typeof ServiceFieldListSchema.infer

export const DescribeServicesRequestSchema = type({
  'cluster?': type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN)the cluster that hosts the service to describe. If you do not specify a cluster, the default cluster is assumed. This parameter is required if the service or services you are describing were launched in any cluster other than the default cluster.',
    ),
  ),
  services: type(StringListSchema).and(
    type('unknown').describe(
      'A list of services to describe. You may specify up to 10 services to describe in a single operation.',
    ),
  ),
  'include?': type(ServiceFieldListSchema).and(
    type('unknown').describe(
      "Determines whether you want to see the resource tags for the service. If <code>TAGS</code> is specified, the tags are included in the response. If this field is omitted, tags aren't included in the response.",
    ),
  ),
})

export type DescribeServicesRequest = typeof DescribeServicesRequestSchema.infer

export const DescribeTaskDefinitionResponseSchema = type({
  'taskDefinition?': type(TaskDefinitionSchema).and(
    type('unknown').describe('The full task definition description.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      "<p>The metadata that's applied to the task definition to help you categorize and organize them. Each tag consists of a key and an optional value. You define both.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>",
    ),
  ),
})

export type DescribeTaskDefinitionResponse = typeof DescribeTaskDefinitionResponseSchema.infer

export const TaskDefinitionFieldSchema = type("'TAGS'")

export type TaskDefinitionField = typeof TaskDefinitionFieldSchema.infer

export const TaskDefinitionFieldListSchema = type(TaskDefinitionFieldSchema).array()

export type TaskDefinitionFieldList = typeof TaskDefinitionFieldListSchema.infer

export const DescribeTaskDefinitionRequestSchema = type({
  taskDefinition: type(StringSchema).and(
    type('unknown').describe(
      'The <code>family</code> for the latest <code>ACTIVE</code> revision, <code>family</code> and <code>revision</code> (<code>family:revision</code>) for a specific revision in the family, or full Amazon Resource Name (ARN) of the task definition to describe.',
    ),
  ),
  'include?': type(TaskDefinitionFieldListSchema).and(
    type('unknown').describe(
      "Determines whether to see the resource tags for the task definition. If <code>TAGS</code> is specified, the tags are included in the response. If this field is omitted, tags aren't included in the response.",
    ),
  ),
})

export type DescribeTaskDefinitionRequest = typeof DescribeTaskDefinitionRequestSchema.infer

export const DescribeTaskSetsResponseSchema = type({
  'taskSets?': type(TaskSetsSchema).and(
    type('unknown').describe('The list of task sets described.'),
  ),
  'failures?': type(FailuresSchema).and(
    type('unknown').describe('Any failures associated with the call.'),
  ),
})

export type DescribeTaskSetsResponse = typeof DescribeTaskSetsResponseSchema.infer

export const TaskSetFieldSchema = type("'TAGS'")

export type TaskSetField = typeof TaskSetFieldSchema.infer

export const TaskSetFieldListSchema = type(TaskSetFieldSchema).array()

export type TaskSetFieldList = typeof TaskSetFieldListSchema.infer

export const DescribeTaskSetsRequestSchema = type({
  cluster: type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service that the task sets exist in.',
    ),
  ),
  service: type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the service that the task sets exist in.',
    ),
  ),
  'taskSets?': type(StringListSchema).and(
    type('unknown').describe('The ID or full Amazon Resource Name (ARN) of task sets to describe.'),
  ),
  'include?': type(TaskSetFieldListSchema).and(
    type('unknown').describe(
      "Specifies whether to see the resource tags for the task set. If <code>TAGS</code> is specified, the tags are included in the response. If this field is omitted, tags aren't included in the response.",
    ),
  ),
})

export type DescribeTaskSetsRequest = typeof DescribeTaskSetsRequestSchema.infer

export const ConnectivitySchema = type("'CONNECTED' | 'DISCONNECTED'")

export type Connectivity = typeof ConnectivitySchema.infer

export const NetworkBindingSchema = type({
  'bindIP?': type(StringSchema).and(
    type('unknown').describe(
      'The IP address that the container is bound to on the container instance.',
    ),
  ),
  'containerPort?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      "The port number on the container that's used with the network binding.",
    ),
  ),
  'hostPort?': type(BoxedIntegerSchema).and(
    type('unknown').describe("The port number on the host that's used with the network binding."),
  ),
  'protocol?': type(TransportProtocolSchema).and(
    type('unknown').describe('The protocol used for the network binding.'),
  ),
  'containerPortRange?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The port number range on the container that\'s bound to the dynamically mapped host port range.</p> <p>The following rules apply when you specify a <code>containerPortRange</code>:</p> <ul> <li> <p>You must use either the <code>bridge</code> network mode or the <code>awsvpc</code> network mode.</p> </li> <li> <p>This parameter is available for both the EC2 and Fargate launch types.</p> </li> <li> <p>This parameter is available for both the Linux and Windows operating systems.</p> </li> <li> <p>The container instance must have at least version 1.67.0 of the container agent and at least version 1.67.0-1 of the <code>ecs-init</code> package </p> </li> <li> <p>You can specify a maximum of 100 port ranges per container.</p> </li> <li> <p>You do not specify a <code>hostPortRange</code>. The value of the <code>hostPortRange</code> is set as follows:</p> <ul> <li> <p>For containers in a task with the <code>awsvpc</code> network mode, the <code>hostPort</code> is set to the same value as the <code>containerPort</code>. This is a static mapping strategy.</p> </li> <li> <p>For containers in a task with the <code>bridge</code> network mode, the Amazon ECS agent finds open host ports from the default ephemeral range and passes it to docker to bind them to the container ports.</p> </li> </ul> </li> <li> <p>The <code>containerPortRange</code> valid values are between 1 and 65535.</p> </li> <li> <p>A port can only be included in one port mapping per container.</p> </li> <li> <p>You cannot specify overlapping port ranges.</p> </li> <li> <p>The first port in the range must be less than last port in the range.</p> </li> <li> <p>Docker recommends that you turn off the docker-proxy in the Docker daemon config file when you have a large number of ports.</p> <p>For more information, see <a href="https://github.com/moby/moby/issues/11185"> Issue #11185</a> on the Github website.</p> <p>For information about how to turn off the docker-proxy in the Docker daemon config file, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/bootstrap_container_instance.html#bootstrap_docker_daemon">Docker daemon</a> in the <i>Amazon ECS Developer Guide</i>.</p> </li> </ul> <p>You can call <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_DescribeTasks.html"> <code>DescribeTasks</code> </a> to view the <code>hostPortRange</code> which are the host ports that are bound to the container ports.</p>',
    ),
  ),
  'hostPortRange?': type(StringSchema).and(
    type('unknown').describe(
      "The port number range on the host that's used with the network binding. This is assigned is assigned by Docker and delivered by the Amazon ECS agent.",
    ),
  ),
}).describe(
  'Details on the network bindings between a container and its host container instance. After a task reaches the <code>RUNNING</code> status, manual and automatic host and container port assignments are visible in the <code>networkBindings</code> section of <a>DescribeTasks</a> API responses.',
)

export type NetworkBinding = typeof NetworkBindingSchema.infer

export const NetworkBindingsSchema = type(NetworkBindingSchema).array()

export type NetworkBindings = typeof NetworkBindingsSchema.infer

export const NetworkInterfaceSchema = type({
  'attachmentId?': type(StringSchema).and(
    type('unknown').describe('The attachment ID for the network interface.'),
  ),
  'privateIpv4Address?': type(StringSchema).and(
    type('unknown').describe('The private IPv4 address for the network interface.'),
  ),
  'ipv6Address?': type(StringSchema).and(
    type('unknown').describe('The private IPv6 address for the network interface.'),
  ),
}).describe(
  'An object representing the elastic network interface for tasks that use the <code>awsvpc</code> network mode.',
)

export type NetworkInterface = typeof NetworkInterfaceSchema.infer

export const NetworkInterfacesSchema = type(NetworkInterfaceSchema).array()

export type NetworkInterfaces = typeof NetworkInterfacesSchema.infer

export const HealthStatusSchema = type("'HEALTHY' | 'UNHEALTHY' | 'UNKNOWN'")

export type HealthStatus = typeof HealthStatusSchema.infer

export const ManagedAgentNameSchema = type("'ExecuteCommandAgent'")

export type ManagedAgentName = typeof ManagedAgentNameSchema.infer

export const ManagedAgentSchema = type({
  'lastStartedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix timestamp for the time when the managed agent was last started.',
    ),
  ),
  'name?': type(ManagedAgentNameSchema).and(
    type('unknown').describe(
      'The name of the managed agent. When the execute command feature is turned on, the managed agent name is <code>ExecuteCommandAgent</code>.',
    ),
  ),
  'reason?': type(StringSchema).and(
    type('unknown').describe('The reason for why the managed agent is in the state it is in.'),
  ),
  'lastStatus?': type(StringSchema).and(
    type('unknown').describe('The last known status of the managed agent.'),
  ),
}).describe('Details about the managed agent status for the container.')

export type ManagedAgent = typeof ManagedAgentSchema.infer

export const ManagedAgentsSchema = type(ManagedAgentSchema).array()

export type ManagedAgents = typeof ManagedAgentsSchema.infer

export const GpuIdsSchema = type(StringSchema).array()

export type GpuIds = typeof GpuIdsSchema.infer

export const ContainerSchema = type({
  'containerArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the container.'),
  ),
  'taskArn?': type(StringSchema).and(type('unknown').describe('The ARN of the task.')),
  'name?': type(StringSchema).and(type('unknown').describe('The name of the container.')),
  'image?': type(StringSchema).and(type('unknown').describe('The image used for the container.')),
  'imageDigest?': type(StringSchema).and(
    type('unknown').describe('The container image manifest digest.'),
  ),
  'runtimeId?': type(StringSchema).and(type('unknown').describe('The ID of the Docker container.')),
  'lastStatus?': type(StringSchema).and(
    type('unknown').describe('The last known status of the container.'),
  ),
  'exitCode?': type(BoxedIntegerSchema).and(
    type('unknown').describe('The exit code returned from the container.'),
  ),
  'reason?': type(StringSchema).and(
    type('unknown').describe(
      'A short (255 max characters) human-readable string to provide additional details about a running or stopped container.',
    ),
  ),
  'networkBindings?': type(NetworkBindingsSchema).and(
    type('unknown').describe('The network bindings associated with the container.'),
  ),
  'networkInterfaces?': type(NetworkInterfacesSchema).and(
    type('unknown').describe('The network interfaces associated with the container.'),
  ),
  'healthStatus?': type(HealthStatusSchema).and(
    type('unknown').describe(
      "The health status of the container. If health checks aren't configured for this container in its task definition, then it reports the health status as <code>UNKNOWN</code>.",
    ),
  ),
  'managedAgents?': type(ManagedAgentsSchema).and(
    type('unknown').describe(
      'The details of any Amazon ECS managed agents associated with the container.',
    ),
  ),
  'cpu?': type(StringSchema).and(
    type('unknown').describe(
      'The number of CPU units set for the container. The value is <code>0</code> if no value was specified in the container definition when the task definition was registered.',
    ),
  ),
  'memory?': type(StringSchema).and(
    type('unknown').describe('The hard limit (in MiB) of memory set for the container.'),
  ),
  'memoryReservation?': type(StringSchema).and(
    type('unknown').describe('The soft limit (in MiB) of memory set for the container.'),
  ),
  'gpuIds?': type(GpuIdsSchema).and(
    type('unknown').describe('The IDs of each GPU assigned to the container.'),
  ),
}).describe("A Docker container that's part of a task.")

export type Container = typeof ContainerSchema.infer

export const ContainersSchema = type(ContainerSchema).array()

export type Containers = typeof ContainersSchema.infer

export const ContainerOverrideSchema = type({
  'name?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the container that receives the override. This parameter is required if any override is specified.',
    ),
  ),
  'command?': type(StringListSchema).and(
    type('unknown').describe(
      'The command to send to the container that overrides the default command from the Docker image or the task definition. You must also specify a container name.',
    ),
  ),
  'environment?': type(EnvironmentVariablesSchema).and(
    type('unknown').describe(
      'The environment variables to send to the container. You can add new environment variables, which are added to the container at launch, or you can override the existing environment variables from the Docker image or the task definition. You must also specify a container name.',
    ),
  ),
  'environmentFiles?': type(EnvironmentFilesSchema).and(
    type('unknown').describe(
      'A list of files containing the environment variables to pass to a container, instead of the value from the container definition.',
    ),
  ),
  'cpu?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      'The number of <code>cpu</code> units reserved for the container, instead of the default value from the task definition. You must also specify a container name.',
    ),
  ),
  'memory?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      'The hard limit (in MiB) of memory to present to the container, instead of the default value from the task definition. If your container attempts to exceed the memory specified here, the container is killed. You must also specify a container name.',
    ),
  ),
  'memoryReservation?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      'The soft limit (in MiB) of memory to reserve for the container, instead of the default value from the task definition. You must also specify a container name.',
    ),
  ),
  'resourceRequirements?': type(ResourceRequirementsSchema).and(
    type('unknown').describe(
      'The type and amount of a resource to assign to a container, instead of the default value from the task definition. The only supported resource is a GPU.',
    ),
  ),
}).describe(
  '<p>The overrides that are sent to a container. An empty container override can be passed in. An example of an empty container override is <code>{"containerOverrides": [ ] }</code>. If a non-empty container override is specified, the <code>name</code> parameter must be included.</p> <p>You can use Secrets Manager or Amazon Web Services Systems Manager Parameter Store to store the sensitive data. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/secrets-envvar.html">Retrieve secrets through environment variables</a> in the Amazon ECS Developer Guide.</p>',
)

export type ContainerOverride = typeof ContainerOverrideSchema.infer

export const ContainerOverridesSchema = type(ContainerOverrideSchema).array()

export type ContainerOverrides = typeof ContainerOverridesSchema.infer

export const InferenceAcceleratorOverrideSchema = type({
  'deviceName?': type(StringSchema).and(
    type('unknown').describe(
      'The Elastic Inference accelerator device name to override for the task. This parameter must match a <code>deviceName</code> specified in the task definition.',
    ),
  ),
  'deviceType?': type(StringSchema).and(
    type('unknown').describe('The Elastic Inference accelerator type to use.'),
  ),
}).describe(
  'Details on an Elastic Inference accelerator task override. This parameter is used to override the Elastic Inference accelerator specified in the task definition. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-inference.html">Working with Amazon Elastic Inference on Amazon ECS</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
)

export type InferenceAcceleratorOverride = typeof InferenceAcceleratorOverrideSchema.infer

export const InferenceAcceleratorOverridesSchema = type(InferenceAcceleratorOverrideSchema).array()

export type InferenceAcceleratorOverrides = typeof InferenceAcceleratorOverridesSchema.infer

export const TaskOverrideSchema = type({
  'containerOverrides?': type(ContainerOverridesSchema).and(
    type('unknown').describe('One or more container overrides that are sent to a task.'),
  ),
  'cpu?': type(StringSchema).and(type('unknown').describe('The CPU override for the task.')),
  'inferenceAcceleratorOverrides?': type(InferenceAcceleratorOverridesSchema).and(
    type('unknown').describe('The Elastic Inference accelerator override for the task.'),
  ),
  'executionRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the task execution role override for the task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_execution_IAM_role.html">Amazon ECS task execution IAM role</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  'memory?': type(StringSchema).and(type('unknown').describe('The memory override for the task.')),
  'taskRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the role that containers in this task can assume. All containers in this task are granted the permissions that are specified in this role. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-iam-roles.html">IAM Role for Tasks</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  'ephemeralStorage?': type(EphemeralStorageSchema).and(
    type('unknown').describe(
      '<p>The ephemeral storage setting override for the task.</p> <note> <p>This parameter is only supported for tasks hosted on Fargate that use the following platform versions:</p> <ul> <li> <p>Linux platform version <code>1.4.0</code> or later.</p> </li> <li> <p>Windows platform version <code>1.0.0</code> or later.</p> </li> </ul> </note>',
    ),
  ),
}).describe('The overrides that are associated with a task.')

export type TaskOverride = typeof TaskOverrideSchema.infer

export const TaskStopCodeSchema = type(
  "'TaskFailedToStart' | 'EssentialContainerExited' | 'UserInitiated' | 'ServiceSchedulerInitiated' | 'SpotInterruption' | 'TerminationNotice'",
)

export type TaskStopCode = typeof TaskStopCodeSchema.infer

export const TaskSchema = type({
  'attachments?': type(AttachmentsSchema).and(
    type('unknown').describe(
      "The Elastic Network Adapter that's associated with the task if the task uses the <code>awsvpc</code> network mode.",
    ),
  ),
  'attributes?': type(AttributesSchema).and(type('unknown').describe('The attributes of the task')),
  'availabilityZone?': type(StringSchema).and(
    type('unknown').describe('The Availability Zone for the task.'),
  ),
  'capacityProviderName?': type(StringSchema).and(
    type('unknown').describe("The capacity provider that's associated with the task."),
  ),
  'clusterArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the cluster that hosts the task.'),
  ),
  'connectivity?': type(ConnectivitySchema).and(
    type('unknown').describe('The connectivity status of a task.'),
  ),
  'connectivityAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix timestamp for the time when the task last went into <code>CONNECTED</code> status.',
    ),
  ),
  'containerInstanceArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the container instances that host the task.'),
  ),
  'containers?': type(ContainersSchema).and(
    type('unknown').describe("The containers that's associated with the task."),
  ),
  'cpu?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The number of CPU units used by the task as expressed in a task definition. It can be expressed as an integer using CPU units (for example, <code>1024</code>). It can also be expressed as a string using vCPUs (for example, <code>1 vCPU</code> or <code>1 vcpu</code>). String values are converted to an integer that indicates the CPU units when the task definition is registered.</p> <p>If you use the EC2 launch type, this field is optional. Supported values are between <code>128</code> CPU units (<code>0.125</code> vCPUs) and <code>10240</code> CPU units (<code>10</code> vCPUs).</p> <p>If you use the Fargate launch type, this field is required. You must use one of the following values. These values determine the range of supported values for the <code>memory</code> parameter:</p> <p>The CPU units cannot be less than 1 vCPU when you use Windows containers on Fargate.</p> <ul> <li> <p>256 (.25 vCPU) - Available <code>memory</code> values: 512 (0.5 GB), 1024 (1 GB), 2048 (2 GB)</p> </li> <li> <p>512 (.5 vCPU) - Available <code>memory</code> values: 1024 (1 GB), 2048 (2 GB), 3072 (3 GB), 4096 (4 GB)</p> </li> <li> <p>1024 (1 vCPU) - Available <code>memory</code> values: 2048 (2 GB), 3072 (3 GB), 4096 (4 GB), 5120 (5 GB), 6144 (6 GB), 7168 (7 GB), 8192 (8 GB)</p> </li> <li> <p>2048 (2 vCPU) - Available <code>memory</code> values: 4096 (4 GB) and 16384 (16 GB) in increments of 1024 (1 GB)</p> </li> <li> <p>4096 (4 vCPU) - Available <code>memory</code> values: 8192 (8 GB) and 30720 (30 GB) in increments of 1024 (1 GB)</p> </li> <li> <p>8192 (8 vCPU) - Available <code>memory</code> values: 16 GB and 60 GB in 4 GB increments</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> <li> <p>16384 (16vCPU) - Available <code>memory</code> values: 32GB and 120 GB in 8 GB increments</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> </ul>',
    ),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe(
      "The Unix timestamp for the time when the task was created. More specifically, it's for the time when the task entered the <code>PENDING</code> state.",
    ),
  ),
  'desiredStatus?': type(StringSchema).and(
    type('unknown').describe(
      'The desired status of the task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-lifecycle.html">Task Lifecycle</a>.',
    ),
  ),
  'enableExecuteCommand?': type(BooleanSchema).and(
    type('unknown').describe(
      'Determines whether execute command functionality is turned on for this task. If <code>true</code>, execute command functionality is turned on all the containers in the task.',
    ),
  ),
  'executionStoppedAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp for the time when the task execution stopped.'),
  ),
  'group?': type(StringSchema).and(
    type('unknown').describe("The name of the task group that's associated with the task."),
  ),
  'healthStatus?': type(HealthStatusSchema).and(
    type('unknown').describe(
      "<p>The health status for the task. It's determined by the health of the essential containers in the task. If all essential containers in the task are reporting as <code>HEALTHY</code>, the task status also reports as <code>HEALTHY</code>. If any essential containers in the task are reporting as <code>UNHEALTHY</code> or <code>UNKNOWN</code>, the task status also reports as <code>UNHEALTHY</code> or <code>UNKNOWN</code>.</p> <note> <p>The Amazon ECS container agent doesn't monitor or report on Docker health checks that are embedded in a container image and not specified in the container definition. For example, this includes those specified in a parent image or from the image's Dockerfile. Health check parameters that are specified in a container definition override any Docker health checks that are found in the container image.</p> </note>",
    ),
  ),
  'inferenceAccelerators?': type(InferenceAcceleratorsSchema).and(
    type('unknown').describe("The Elastic Inference accelerator that's associated with the task."),
  ),
  'lastStatus?': type(StringSchema).and(
    type('unknown').describe(
      'The last known status for the task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-lifecycle.html">Task Lifecycle</a>.',
    ),
  ),
  'launchType?': type(LaunchTypeSchema).and(
    type('unknown').describe(
      'The infrastructure where your task runs on. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html">Amazon ECS launch types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  'memory?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The amount of memory (in MiB) that the task uses as expressed in a task definition. It can be expressed as an integer using MiB (for example, <code>1024</code>). If it's expressed as a string using GB (for example, <code>1GB</code> or <code>1 GB</code>), it's converted to an integer indicating the MiB when the task definition is registered.</p> <p>If you use the EC2 launch type, this field is optional.</p> <p>If you use the Fargate launch type, this field is required. You must use one of the following values. The value that you choose determines the range of supported values for the <code>cpu</code> parameter.</p> <ul> <li> <p>512 (0.5 GB), 1024 (1 GB), 2048 (2 GB) - Available <code>cpu</code> values: 256 (.25 vCPU)</p> </li> <li> <p>1024 (1 GB), 2048 (2 GB), 3072 (3 GB), 4096 (4 GB) - Available <code>cpu</code> values: 512 (.5 vCPU)</p> </li> <li> <p>2048 (2 GB), 3072 (3 GB), 4096 (4 GB), 5120 (5 GB), 6144 (6 GB), 7168 (7 GB), 8192 (8 GB) - Available <code>cpu</code> values: 1024 (1 vCPU)</p> </li> <li> <p>Between 4096 (4 GB) and 16384 (16 GB) in increments of 1024 (1 GB) - Available <code>cpu</code> values: 2048 (2 vCPU)</p> </li> <li> <p>Between 8192 (8 GB) and 30720 (30 GB) in increments of 1024 (1 GB) - Available <code>cpu</code> values: 4096 (4 vCPU)</p> </li> <li> <p>Between 16 GB and 60 GB in 4 GB increments - Available <code>cpu</code> values: 8192 (8 vCPU)</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> <li> <p>Between 32GB and 120 GB in 8 GB increments - Available <code>cpu</code> values: 16384 (16 vCPU)</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> </ul>",
    ),
  ),
  'overrides?': type(TaskOverrideSchema).and(
    type('unknown').describe('One or more container overrides.'),
  ),
  'platformVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The platform version where your task runs on. A platform version is only specified for tasks that use the Fargate launch type. If you didn\'t specify one, the <code>LATEST</code> platform version is used. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate Platform Versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  'platformFamily?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The operating system that your tasks are running on. A platform family is specified only for tasks that use the Fargate launch type. </p> <p> All tasks that run as part of this service must use the same <code>platformFamily</code> value as the service (for example, <code>LINUX.</code>).</p>',
    ),
  ),
  'pullStartedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix timestamp for the time when the container image pull began.',
    ),
  ),
  'pullStoppedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix timestamp for the time when the container image pull completed.',
    ),
  ),
  'startedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      "The Unix timestamp for the time when the task started. More specifically, it's for the time when the task transitioned from the <code>PENDING</code> state to the <code>RUNNING</code> state.",
    ),
  ),
  'startedBy?': type(StringSchema).and(
    type('unknown').describe(
      'The tag specified when a task is started. If an Amazon ECS service started the task, the <code>startedBy</code> parameter contains the deployment ID of that service.',
    ),
  ),
  'stopCode?': type(TaskStopCodeSchema).and(
    type('unknown').describe(
      '<p>The stop code indicating why a task was stopped. The <code>stoppedReason</code> might contain additional details. </p> <p>For more information about stop code, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/userguide/stopped-task-error-codes.html">Stopped tasks error codes</a> in the <i>Amazon ECS User Guide</i>.</p> <p>The following are valid values:</p> <ul> <li> <p> <code>TaskFailedToStart</code> </p> </li> <li> <p> <code>EssentialContainerExited</code> </p> </li> <li> <p> <code>UserInitiated</code> </p> </li> <li> <p> <code>TerminationNotice</code> </p> </li> <li> <p> <code>ServiceSchedulerInitiated</code> </p> </li> <li> <p> <code>SpotInterruption</code> </p> </li> </ul>',
    ),
  ),
  'stoppedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      "The Unix timestamp for the time when the task was stopped. More specifically, it's for the time when the task transitioned from the <code>RUNNING</code> state to the <code>STOPPED</code> state.",
    ),
  ),
  'stoppedReason?': type(StringSchema).and(
    type('unknown').describe('The reason that the task was stopped.'),
  ),
  'stoppingAt?': type(TimestampSchema).and(
    type('unknown').describe(
      "The Unix timestamp for the time when the task stops. More specifically, it's for the time when the task transitions from the <code>RUNNING</code> state to <code>STOPPING</code>.",
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>The metadata that you apply to the task to help you categorize and organize the task. Each tag consists of a key and an optional value. You define both the key and value.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
    ),
  ),
  'taskArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the task.'),
  ),
  'taskDefinitionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the task definition that creates the task.'),
  ),
  'version?': type(LongSchema).and(
    type('unknown').describe(
      'The version counter for the task. Every time a task experiences a change that starts a CloudWatch event, the version counter is incremented. If you replicate your Amazon ECS task state with CloudWatch Events, you can compare the version of a task reported by the Amazon ECS API actions with the version reported in CloudWatch Events for the task (inside the <code>detail</code> object) to verify that the version in your event stream is current.',
    ),
  ),
  'ephemeralStorage?': type(EphemeralStorageSchema).and(
    type('unknown').describe('The ephemeral storage settings for the task.'),
  ),
}).describe('Details on a task in a cluster.')

export type Task = typeof TaskSchema.infer

export const TasksSchema = type(TaskSchema).array()

export type Tasks = typeof TasksSchema.infer

export const DescribeTasksResponseSchema = type({
  'tasks?': type(TasksSchema).and(type('unknown').describe('The list of tasks.')),
  'failures?': type(FailuresSchema).and(
    type('unknown').describe('Any failures associated with the call.'),
  ),
})

export type DescribeTasksResponse = typeof DescribeTasksResponseSchema.infer

export const TaskFieldSchema = type("'TAGS'")

export type TaskField = typeof TaskFieldSchema.infer

export const TaskFieldListSchema = type(TaskFieldSchema).array()

export type TaskFieldList = typeof TaskFieldListSchema.infer

export const DescribeTasksRequestSchema = type({
  'cluster?': type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the task or tasks to describe. If you do not specify a cluster, the default cluster is assumed. This parameter is required if the task or tasks you are describing were launched in any cluster other than the default cluster.',
    ),
  ),
  tasks: type(StringListSchema).and(
    type('unknown').describe('A list of up to 100 task IDs or full ARN entries.'),
  ),
  'include?': type(TaskFieldListSchema).and(
    type('unknown').describe(
      "Specifies whether you want to see the resource tags for the task. If <code>TAGS</code> is specified, the tags are included in the response. If this field is omitted, tags aren't included in the response.",
    ),
  ),
})

export type DescribeTasksRequest = typeof DescribeTasksRequestSchema.infer

export const DiscoverPollEndpointResponseSchema = type({
  'endpoint?': type(StringSchema).and(
    type('unknown').describe('The endpoint for the Amazon ECS agent to poll.'),
  ),
  'telemetryEndpoint?': type(StringSchema).and(
    type('unknown').describe('The telemetry endpoint for the Amazon ECS agent.'),
  ),
  'serviceConnectEndpoint?': type(StringSchema).and(
    type('unknown').describe(
      'The endpoint for the Amazon ECS agent to poll for Service Connect configuration. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
})

export type DiscoverPollEndpointResponse = typeof DiscoverPollEndpointResponseSchema.infer

export const DiscoverPollEndpointRequestSchema = type({
  'containerInstance?': type(StringSchema).and(
    type('unknown').describe(
      'The container instance ID or full ARN of the container instance. For more information about the ARN format, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-account-settings.html#ecs-resource-ids">Amazon Resource Name (ARN)</a> in the <i>Amazon ECS Developer Guide</i>.',
    ),
  ),
  'cluster?': type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster that the container instance belongs to.',
    ),
  ),
})

export type DiscoverPollEndpointRequest = typeof DiscoverPollEndpointRequestSchema.infer

export const SensitiveStringSchema = type('string')

export type SensitiveString = typeof SensitiveStringSchema.infer

export const SessionSchema = type({
  'sessionId?': type(StringSchema).and(
    type('unknown').describe('The ID of the execute command session.'),
  ),
  'streamUrl?': type(StringSchema).and(
    type('unknown').describe(
      'A URL to the managed agent on the container that the SSM Session Manager client uses to send commands and receive output from the container.',
    ),
  ),
  'tokenValue?': type(SensitiveStringSchema).and(
    type('unknown').describe(
      "An encrypted token value containing session and caller information. It's used to authenticate the connection to the container.",
    ),
  ),
}).describe('The details for the execute command session.')

export type Session = typeof SessionSchema.infer

export const ExecuteCommandResponseSchema = type({
  'clusterArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the cluster.'),
  ),
  'containerArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the container.'),
  ),
  'containerName?': type(StringSchema).and(type('unknown').describe('The name of the container.')),
  'interactive?': type(BooleanSchema).and(
    type('unknown').describe(
      'Determines whether the execute command session is running in interactive mode. Amazon ECS only supports initiating interactive sessions, so you must specify <code>true</code> for this value.',
    ),
  ),
  'session?': type(SessionSchema).and(
    type('unknown').describe(
      'The details of the SSM session that was created for this instance of execute-command.',
    ),
  ),
  'taskArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the task.'),
  ),
})

export type ExecuteCommandResponse = typeof ExecuteCommandResponseSchema.infer

export const ExecuteCommandRequestSchema = type({
  'cluster?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) or short name of the cluster the task is running in. If you do not specify a cluster, the default cluster is assumed.',
    ),
  ),
  'container?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the container to execute the command on. A container name only needs to be specified for tasks containing multiple containers.',
    ),
  ),
  command: type(StringSchema).and(type('unknown').describe('The command to run on the container.')),
  interactive: type(BooleanSchema).and(
    type('unknown').describe('Use this flag to run your command in interactive mode.'),
  ),
  task: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) or ID of the task the container is part of.',
    ),
  ),
})

export type ExecuteCommandRequest = typeof ExecuteCommandRequestSchema.infer

export const TargetNotConnectedExceptionSchema = type('unknown')

export type TargetNotConnectedException = typeof TargetNotConnectedExceptionSchema.infer

export const ProtectedTaskSchema = type({
  'taskArn?': type(StringSchema).and(type('unknown').describe('The task ARN.')),
  'protectionEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'The protection status of the task. If scale-in protection is on for a task, the value is <code>true</code>. Otherwise, it is <code>false</code>.',
    ),
  ),
  'expirationDate?': type(TimestampSchema).and(
    type('unknown').describe('The epoch time when protection for the task will expire.'),
  ),
}).describe(
  'An object representing the protection status details for a task. You can set the protection status with the <a>UpdateTaskProtection</a> API and get the status of tasks with the <a>GetTaskProtection</a> API.',
)

export type ProtectedTask = typeof ProtectedTaskSchema.infer

export const ProtectedTasksSchema = type(ProtectedTaskSchema).array()

export type ProtectedTasks = typeof ProtectedTasksSchema.infer

export const GetTaskProtectionResponseSchema = type({
  'protectedTasks?': type(ProtectedTasksSchema).and(
    type('unknown').describe(
      '<p>A list of tasks with the following information.</p> <ul> <li> <p> <code>taskArn</code>: The task ARN.</p> </li> <li> <p> <code>protectionEnabled</code>: The protection status of the task. If scale-in protection is turned on for a task, the value is <code>true</code>. Otherwise, it is <code>false</code>.</p> </li> <li> <p> <code>expirationDate</code>: The epoch time when protection for the task will expire.</p> </li> </ul>',
    ),
  ),
  'failures?': type(FailuresSchema).and(
    type('unknown').describe('Any failures associated with the call.'),
  ),
})

export type GetTaskProtectionResponse = typeof GetTaskProtectionResponseSchema.infer

export const GetTaskProtectionRequestSchema = type({
  cluster: type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service that the task sets exist in.',
    ),
  ),
  'tasks?': type(StringListSchema).and(
    type('unknown').describe('A list of up to 100 task IDs or full ARN entries.'),
  ),
})

export type GetTaskProtectionRequest = typeof GetTaskProtectionRequestSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const SettingsSchema = type(SettingSchema).array()

export type Settings = typeof SettingsSchema.infer

export const ListAccountSettingsResponseSchema = type({
  'settings?': type(SettingsSchema).and(
    type('unknown').describe('The account settings for the resource.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>ListAccountSettings</code> request. When the results of a <code>ListAccountSettings</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
})

export type ListAccountSettingsResponse = typeof ListAccountSettingsResponseSchema.infer

export const ListAccountSettingsRequestSchema = type({
  'name?': type(SettingNameSchema).and(
    type('unknown').describe('The name of the account setting you want to list the settings for.'),
  ),
  'value?': type(StringSchema).and(
    type('unknown').describe(
      'The value of the account settings to filter results with. You must also specify an account setting name to use this parameter.',
    ),
  ),
  'principalArn?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The ARN of the principal, which can be a user, role, or the root user. If this field is omitted, the account settings are listed only for the authenticated user.</p> <note> <p>Federated users assume the account setting of the root user and can't have explicit account settings set for them.</p> </note>",
    ),
  ),
  'effectiveSettings?': type(BooleanSchema).and(
    type('unknown').describe(
      "Determines whether to return the effective settings. If <code>true</code>, the account settings for the root user or the default setting for the <code>principalArn</code> are returned. If <code>false</code>, the account settings for the <code>principalArn</code> are returned if they're set. Otherwise, no account settings are returned.",
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The <code>nextToken</code> value returned from a <code>ListAccountSettings</code> request indicating that more results are available to fulfill the request and further calls will be needed. If <code>maxResults</code> was provided, it's possible the number of results to be fewer than <code>maxResults</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
    ),
  ),
  'maxResults?': type(IntegerSchema).and(
    type('unknown').describe(
      "The maximum number of account setting results returned by <code>ListAccountSettings</code> in paginated output. When this parameter is used, <code>ListAccountSettings</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListAccountSettings</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 10. If this parameter isn't used, then <code>ListAccountSettings</code> returns up to 10 results and a <code>nextToken</code> value if applicable.",
    ),
  ),
})

export type ListAccountSettingsRequest = typeof ListAccountSettingsRequestSchema.infer

export const ListAttributesResponseSchema = type({
  'attributes?': type(AttributesSchema).and(
    type('unknown').describe('A list of attribute objects that meet the criteria of the request.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>ListAttributes</code> request. When the results of a <code>ListAttributes</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
})

export type ListAttributesResponse = typeof ListAttributesResponseSchema.infer

export const ListAttributesRequestSchema = type({
  'cluster?': type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster to list attributes. If you do not specify a cluster, the default cluster is assumed.',
    ),
  ),
  targetType: type(TargetTypeSchema).and(
    type('unknown').describe('The type of the target to list attributes with.'),
  ),
  'attributeName?': type(StringSchema).and(
    type('unknown').describe('The name of the attribute to filter the results with. '),
  ),
  'attributeValue?': type(StringSchema).and(
    type('unknown').describe(
      'The value of the attribute to filter results with. You must also specify an attribute name to use this parameter.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The <code>nextToken</code> value returned from a <code>ListAttributes</code> request indicating that more results are available to fulfill the request and further calls are needed. If <code>maxResults</code> was provided, it's possible the number of results to be fewer than <code>maxResults</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
    ),
  ),
  'maxResults?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      "The maximum number of cluster results that <code>ListAttributes</code> returned in paginated output. When this parameter is used, <code>ListAttributes</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListAttributes</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>ListAttributes</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
    ),
  ),
})

export type ListAttributesRequest = typeof ListAttributesRequestSchema.infer

export const ListClustersResponseSchema = type({
  'clusterArns?': type(StringListSchema).and(
    type('unknown').describe(
      "The list of full Amazon Resource Name (ARN) entries for each cluster that's associated with your account.",
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>ListClusters</code> request. When the results of a <code>ListClusters</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
})

export type ListClustersResponse = typeof ListClustersResponseSchema.infer

export const ListClustersRequestSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The <code>nextToken</code> value returned from a <code>ListClusters</code> request indicating that more results are available to fulfill the request and further calls are needed. If <code>maxResults</code> was provided, it's possible the number of results to be fewer than <code>maxResults</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
    ),
  ),
  'maxResults?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      "The maximum number of cluster results that <code>ListClusters</code> returned in paginated output. When this parameter is used, <code>ListClusters</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListClusters</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>ListClusters</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
    ),
  ),
})

export type ListClustersRequest = typeof ListClustersRequestSchema.infer

export const ListContainerInstancesResponseSchema = type({
  'containerInstanceArns?': type(StringListSchema).and(
    type('unknown').describe(
      'The list of container instances with full ARN entries for each container instance associated with the specified cluster.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>ListContainerInstances</code> request. When the results of a <code>ListContainerInstances</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
})

export type ListContainerInstancesResponse = typeof ListContainerInstancesResponseSchema.infer

export const ContainerInstanceStatusSchema = type(
  "'ACTIVE' | 'DRAINING' | 'REGISTERING' | 'DEREGISTERING' | 'REGISTRATION_FAILED'",
)

export type ContainerInstanceStatus = typeof ContainerInstanceStatusSchema.infer

export const ListContainerInstancesRequestSchema = type({
  'cluster?': type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the container instances to list. If you do not specify a cluster, the default cluster is assumed.',
    ),
  ),
  'filter?': type(StringSchema).and(
    type('unknown').describe(
      'You can filter the results of a <code>ListContainerInstances</code> operation with cluster query language statements. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-query-language.html">Cluster Query Language</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The <code>nextToken</code> value returned from a <code>ListContainerInstances</code> request indicating that more results are available to fulfill the request and further calls are needed. If <code>maxResults</code> was provided, it's possible the number of results to be fewer than <code>maxResults</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
    ),
  ),
  'maxResults?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      "The maximum number of container instance results that <code>ListContainerInstances</code> returned in paginated output. When this parameter is used, <code>ListContainerInstances</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListContainerInstances</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>ListContainerInstances</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
    ),
  ),
  'status?': type(ContainerInstanceStatusSchema).and(
    type('unknown').describe(
      "Filters the container instances by status. For example, if you specify the <code>DRAINING</code> status, the results include only container instances that have been set to <code>DRAINING</code> using <a>UpdateContainerInstancesState</a>. If you don't specify this parameter, the default is to include container instances set to all states other than <code>INACTIVE</code>.",
    ),
  ),
})

export type ListContainerInstancesRequest = typeof ListContainerInstancesRequestSchema.infer

export const ListServicesResponseSchema = type({
  'serviceArns?': type(StringListSchema).and(
    type('unknown').describe(
      "The list of full ARN entries for each service that's associated with the specified cluster.",
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>ListServices</code> request. When the results of a <code>ListServices</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
})

export type ListServicesResponse = typeof ListServicesResponseSchema.infer

export const ListServicesRequestSchema = type({
  'cluster?': type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster to use when filtering the <code>ListServices</code> results. If you do not specify a cluster, the default cluster is assumed.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The <code>nextToken</code> value returned from a <code>ListServices</code> request indicating that more results are available to fulfill the request and further calls will be needed. If <code>maxResults</code> was provided, it is possible the number of results to be fewer than <code>maxResults</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
    ),
  ),
  'maxResults?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      "The maximum number of service results that <code>ListServices</code> returned in paginated output. When this parameter is used, <code>ListServices</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListServices</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>ListServices</code> returns up to 10 results and a <code>nextToken</code> value if applicable.",
    ),
  ),
  'launchType?': type(LaunchTypeSchema).and(
    type('unknown').describe(
      'The launch type to use when filtering the <code>ListServices</code> results.',
    ),
  ),
  'schedulingStrategy?': type(SchedulingStrategySchema).and(
    type('unknown').describe(
      'The scheduling strategy to use when filtering the <code>ListServices</code> results.',
    ),
  ),
})

export type ListServicesRequest = typeof ListServicesRequestSchema.infer

export const ListServicesByNamespaceResponseSchema = type({
  'serviceArns?': type(StringListSchema).and(
    type('unknown').describe(
      "The list of full ARN entries for each service that's associated with the specified namespace.",
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>ListServicesByNamespace</code> request. When the results of a <code>ListServicesByNamespace</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. When there are no more results to return, this value is <code>null</code>.',
    ),
  ),
})

export type ListServicesByNamespaceResponse = typeof ListServicesByNamespaceResponseSchema.infer

export const ListServicesByNamespaceRequestSchema = type({
  namespace: type(StringSchema).and(
    type('unknown').describe(
      '<p>The namespace name or full Amazon Resource Name (ARN) of the Cloud Map namespace to list the services in.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The <code>nextToken</code> value that's returned from a <code>ListServicesByNamespace</code> request. It indicates that more results are available to fulfill the request and further calls are needed. If <code>maxResults</code> is returned, it is possible the number of results is less than <code>maxResults</code>.",
    ),
  ),
  'maxResults?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      "The maximum number of service results that <code>ListServicesByNamespace</code> returns in paginated output. When this parameter is used, <code>ListServicesByNamespace</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListServicesByNamespace</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>ListServicesByNamespace</code> returns up to 10 results and a <code>nextToken</code> value if applicable.",
    ),
  ),
})

export type ListServicesByNamespaceRequest = typeof ListServicesByNamespaceRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagsSchema).and(type('unknown').describe('The tags for the resource.')),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ListTagsForResourceRequestSchema = type({
  resourceArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the resource to list the tags for. Currently, the supported resources are Amazon ECS tasks, services, task definitions, clusters, and container instances.',
    ),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ListTaskDefinitionFamiliesResponseSchema = type({
  'families?': type(StringListSchema).and(
    type('unknown').describe(
      'The list of task definition family names that match the <code>ListTaskDefinitionFamilies</code> request.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>ListTaskDefinitionFamilies</code> request. When the results of a <code>ListTaskDefinitionFamilies</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
})

export type ListTaskDefinitionFamiliesResponse =
  typeof ListTaskDefinitionFamiliesResponseSchema.infer

export const TaskDefinitionFamilyStatusSchema = type("'ACTIVE' | 'INACTIVE' | 'ALL'")

export type TaskDefinitionFamilyStatus = typeof TaskDefinitionFamilyStatusSchema.infer

export const ListTaskDefinitionFamiliesRequestSchema = type({
  'familyPrefix?': type(StringSchema).and(
    type('unknown').describe(
      "The <code>familyPrefix</code> is a string that's used to filter the results of <code>ListTaskDefinitionFamilies</code>. If you specify a <code>familyPrefix</code>, only task definition family names that begin with the <code>familyPrefix</code> string are returned.",
    ),
  ),
  'status?': type(TaskDefinitionFamilyStatusSchema).and(
    type('unknown').describe(
      'The task definition family status to filter the <code>ListTaskDefinitionFamilies</code> results with. By default, both <code>ACTIVE</code> and <code>INACTIVE</code> task definition families are listed. If this parameter is set to <code>ACTIVE</code>, only task definition families that have an <code>ACTIVE</code> task definition revision are returned. If this parameter is set to <code>INACTIVE</code>, only task definition families that do not have any <code>ACTIVE</code> task definition revisions are returned. If you paginate the resulting output, be sure to keep the <code>status</code> value constant in each subsequent request.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The <code>nextToken</code> value returned from a <code>ListTaskDefinitionFamilies</code> request indicating that more results are available to fulfill the request and further calls will be needed. If <code>maxResults</code> was provided, it is possible the number of results to be fewer than <code>maxResults</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
    ),
  ),
  'maxResults?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      "The maximum number of task definition family results that <code>ListTaskDefinitionFamilies</code> returned in paginated output. When this parameter is used, <code>ListTaskDefinitions</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListTaskDefinitionFamilies</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>ListTaskDefinitionFamilies</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
    ),
  ),
})

export type ListTaskDefinitionFamiliesRequest = typeof ListTaskDefinitionFamiliesRequestSchema.infer

export const ListTaskDefinitionsResponseSchema = type({
  'taskDefinitionArns?': type(StringListSchema).and(
    type('unknown').describe(
      'The list of task definition Amazon Resource Name (ARN) entries for the <code>ListTaskDefinitions</code> request.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>ListTaskDefinitions</code> request. When the results of a <code>ListTaskDefinitions</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
})

export type ListTaskDefinitionsResponse = typeof ListTaskDefinitionsResponseSchema.infer

export const SortOrderSchema = type("'ASC' | 'DESC'")

export type SortOrder = typeof SortOrderSchema.infer

export const ListTaskDefinitionsRequestSchema = type({
  'familyPrefix?': type(StringSchema).and(
    type('unknown').describe(
      'The full family name to filter the <code>ListTaskDefinitions</code> results with. Specifying a <code>familyPrefix</code> limits the listed task definitions to task definition revisions that belong to that family.',
    ),
  ),
  'status?': type(TaskDefinitionStatusSchema).and(
    type('unknown').describe(
      'The task definition status to filter the <code>ListTaskDefinitions</code> results with. By default, only <code>ACTIVE</code> task definitions are listed. By setting this parameter to <code>INACTIVE</code>, you can view task definitions that are <code>INACTIVE</code> as long as an active task or service still references them. If you paginate the resulting output, be sure to keep the <code>status</code> value constant in each subsequent request.',
    ),
  ),
  'sort?': type(SortOrderSchema).and(
    type('unknown').describe(
      'The order to sort the results in. Valid values are <code>ASC</code> and <code>DESC</code>. By default, (<code>ASC</code>) task definitions are listed lexicographically by family name and in ascending numerical order by revision so that the newest task definitions in a family are listed last. Setting this parameter to <code>DESC</code> reverses the sort order on family name and revision. This is so that the newest task definitions in a family are listed first.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The <code>nextToken</code> value returned from a <code>ListTaskDefinitions</code> request indicating that more results are available to fulfill the request and further calls will be needed. If <code>maxResults</code> was provided, it is possible the number of results to be fewer than <code>maxResults</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
    ),
  ),
  'maxResults?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      "The maximum number of task definition results that <code>ListTaskDefinitions</code> returned in paginated output. When this parameter is used, <code>ListTaskDefinitions</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListTaskDefinitions</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>ListTaskDefinitions</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
    ),
  ),
})

export type ListTaskDefinitionsRequest = typeof ListTaskDefinitionsRequestSchema.infer

export const ListTasksResponseSchema = type({
  'taskArns?': type(StringListSchema).and(
    type('unknown').describe(
      'The list of task ARN entries for the <code>ListTasks</code> request.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>ListTasks</code> request. When the results of a <code>ListTasks</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
})

export type ListTasksResponse = typeof ListTasksResponseSchema.infer

export const DesiredStatusSchema = type("'RUNNING' | 'PENDING' | 'STOPPED'")

export type DesiredStatus = typeof DesiredStatusSchema.infer

export const ListTasksRequestSchema = type({
  'cluster?': type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster to use when filtering the <code>ListTasks</code> results. If you do not specify a cluster, the default cluster is assumed.',
    ),
  ),
  'containerInstance?': type(StringSchema).and(
    type('unknown').describe(
      'The container instance ID or full ARN of the container instance to use when filtering the <code>ListTasks</code> results. Specifying a <code>containerInstance</code> limits the results to tasks that belong to that container instance.',
    ),
  ),
  'family?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the task definition family to use when filtering the <code>ListTasks</code> results. Specifying a <code>family</code> limits the results to tasks that belong to that family.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The <code>nextToken</code> value returned from a <code>ListTasks</code> request indicating that more results are available to fulfill the request and further calls will be needed. If <code>maxResults</code> was provided, it's possible the number of results to be fewer than <code>maxResults</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
    ),
  ),
  'maxResults?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      "The maximum number of task results that <code>ListTasks</code> returned in paginated output. When this parameter is used, <code>ListTasks</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListTasks</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>ListTasks</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
    ),
  ),
  'startedBy?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The <code>startedBy</code> value to filter the task results with. Specifying a <code>startedBy</code> value limits the results to tasks that were started with that value.</p> <p>When you specify <code>startedBy</code> as the filter, it must be the only filter that you use.</p>',
    ),
  ),
  'serviceName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the service to use when filtering the <code>ListTasks</code> results. Specifying a <code>serviceName</code> limits the results to tasks that belong to that service.',
    ),
  ),
  'desiredStatus?': type(DesiredStatusSchema).and(
    type('unknown').describe(
      "<p>The task desired status to use when filtering the <code>ListTasks</code> results. Specifying a <code>desiredStatus</code> of <code>STOPPED</code> limits the results to tasks that Amazon ECS has set the desired status to <code>STOPPED</code>. This can be useful for debugging tasks that aren't starting properly or have died or finished. The default status filter is <code>RUNNING</code>, which shows tasks that Amazon ECS has set the desired status to <code>RUNNING</code>.</p> <note> <p>Although you can filter results based on a desired status of <code>PENDING</code>, this doesn't return any results. Amazon ECS never sets the desired status of a task to that value (only a task's <code>lastStatus</code> may have a value of <code>PENDING</code>).</p> </note>",
    ),
  ),
  'launchType?': type(LaunchTypeSchema).and(
    type('unknown').describe(
      'The launch type to use when filtering the <code>ListTasks</code> results.',
    ),
  ),
})

export type ListTasksRequest = typeof ListTasksRequestSchema.infer

export const PutAccountSettingResponseSchema = type({
  'setting?': type(SettingSchema).and(
    type('unknown').describe('The current account setting for a resource.'),
  ),
})

export type PutAccountSettingResponse = typeof PutAccountSettingResponseSchema.infer

export const PutAccountSettingRequestSchema = type({
  name: type(SettingNameSchema).and(
    type('unknown').describe(
      'The Amazon ECS resource name for which to modify the account setting. If <code>serviceLongArnFormat</code> is specified, the ARN for your Amazon ECS services is affected. If <code>taskLongArnFormat</code> is specified, the ARN and resource ID for your Amazon ECS tasks is affected. If <code>containerInstanceLongArnFormat</code> is specified, the ARN and resource ID for your Amazon ECS container instances is affected. If <code>awsvpcTrunking</code> is specified, the elastic network interface (ENI) limit for your Amazon ECS container instances is affected. If <code>containerInsights</code> is specified, the default setting for Amazon Web Services CloudWatch Container Insights for your clusters is affected. If <code>fargateFIPSMode</code> is specified, Fargate FIPS 140 compliance is affected. If <code>tagResourceAuthorization</code> is specified, the opt-in option for tagging resources on creation is affected. For information about the opt-in timeline, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-account-settings.html#tag-resources">Tagging authorization timeline</a> in the <i>Amazon ECS Developer Guide</i>.',
    ),
  ),
  value: type(StringSchema).and(
    type('unknown').describe(
      'The account setting value for the specified principal ARN. Accepted values are <code>enabled</code>, <code>disabled</code>, <code>on</code>, and <code>off</code>.',
    ),
  ),
  'principalArn?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The ARN of the principal, which can be a user, role, or the root user. If you specify the root user, it modifies the account setting for all users, roles, and the root user of the account unless a user or role explicitly overrides these settings. If this field is omitted, the setting is changed only for the authenticated user.</p> <note> <p>Federated users assume the account setting of the root user and can't have explicit account settings set for them.</p> </note>",
    ),
  ),
})

export type PutAccountSettingRequest = typeof PutAccountSettingRequestSchema.infer

export const PutAccountSettingDefaultResponseSchema = type({
  'setting?': type(SettingSchema).and(
    type('unknown').describe('The current setting for a resource.'),
  ),
})

export type PutAccountSettingDefaultResponse = typeof PutAccountSettingDefaultResponseSchema.infer

export const PutAccountSettingDefaultRequestSchema = type({
  name: type(SettingNameSchema).and(
    type('unknown').describe(
      '<p>The resource name for which to modify the account setting. If <code>serviceLongArnFormat</code> is specified, the ARN for your Amazon ECS services is affected. If <code>taskLongArnFormat</code> is specified, the ARN and resource ID for your Amazon ECS tasks is affected. If <code>containerInstanceLongArnFormat</code> is specified, the ARN and resource ID for your Amazon ECS container instances is affected. If <code>awsvpcTrunking</code> is specified, the ENI limit for your Amazon ECS container instances is affected. If <code>containerInsights</code> is specified, the default setting for Amazon Web Services CloudWatch Container Insights for your clusters is affected. If <code>tagResourceAuthorization</code> is specified, the opt-in option for tagging resources on creation is affected. For information about the opt-in timeline, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-account-settings.html#tag-resources">Tagging authorization timeline</a> in the <i>Amazon ECS Developer Guide</i>.</p> <p>When you specify <code>fargateFIPSMode</code> for the <code>name</code> and <code>enabled</code> for the <code>value</code>, Fargate uses FIPS-140 compliant cryptographic algorithms on your tasks. For more information about FIPS-140 compliance with Fargate, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-fips-compliance.html"> Amazon Web Services Fargate Federal Information Processing Standard (FIPS) 140-2 compliance</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    ),
  ),
  value: type(StringSchema).and(
    type('unknown').describe(
      'The account setting value for the specified principal ARN. Accepted values are <code>enabled</code>, <code>disabled</code>, <code>on</code>, and <code>off</code>.',
    ),
  ),
})

export type PutAccountSettingDefaultRequest = typeof PutAccountSettingDefaultRequestSchema.infer

export const PutAttributesResponseSchema = type({
  'attributes?': type(AttributesSchema).and(
    type('unknown').describe('The attributes applied to your resource.'),
  ),
})

export type PutAttributesResponse = typeof PutAttributesResponseSchema.infer

export const PutAttributesRequestSchema = type({
  'cluster?': type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster that contains the resource to apply attributes. If you do not specify a cluster, the default cluster is assumed.',
    ),
  ),
  attributes: type(AttributesSchema).and(
    type('unknown').describe(
      'The attributes to apply to your resource. You can specify up to 10 custom attributes for each resource. You can specify up to 10 attributes in a single call.',
    ),
  ),
})

export type PutAttributesRequest = typeof PutAttributesRequestSchema.infer

export const AttributeLimitExceededExceptionSchema = type('unknown')

export type AttributeLimitExceededException = typeof AttributeLimitExceededExceptionSchema.infer

export const PutClusterCapacityProvidersResponseSchema = type({
  'cluster?': type(ClusterSchema).and(type('unknown').describe('Details about the cluster.')),
})

export type PutClusterCapacityProvidersResponse =
  typeof PutClusterCapacityProvidersResponseSchema.infer

export const PutClusterCapacityProvidersRequestSchema = type({
  cluster: type(StringSchema).and(
    type('unknown').describe(
      "The short name or full Amazon Resource Name (ARN) of the cluster to modify the capacity provider settings for. If you don't specify a cluster, the default cluster is assumed.",
    ),
  ),
  capacityProviders: type(StringListSchema).and(
    type('unknown').describe(
      '<p>The name of one or more capacity providers to associate with the cluster.</p> <p>If specifying a capacity provider that uses an Auto Scaling group, the capacity provider must already be created. New capacity providers can be created with the <a>CreateCapacityProvider</a> API operation.</p> <p>To use a Fargate capacity provider, specify either the <code>FARGATE</code> or <code>FARGATE_SPOT</code> capacity providers. The Fargate capacity providers are available to all accounts and only need to be associated with a cluster to be used.</p>',
    ),
  ),
  defaultCapacityProviderStrategy: type(CapacityProviderStrategySchema).and(
    type('unknown').describe(
      '<p>The capacity provider strategy to use by default for the cluster.</p> <p>When creating a service or running a task on a cluster, if no capacity provider or launch type is specified then the default capacity provider strategy for the cluster is used.</p> <p>A capacity provider strategy consists of one or more capacity providers along with the <code>base</code> and <code>weight</code> to assign to them. A capacity provider must be associated with the cluster to be used in a capacity provider strategy. The <a>PutClusterCapacityProviders</a> API is used to associate a capacity provider with a cluster. Only capacity providers with an <code>ACTIVE</code> or <code>UPDATING</code> status can be used.</p> <p>If specifying a capacity provider that uses an Auto Scaling group, the capacity provider must already be created. New capacity providers can be created with the <a>CreateCapacityProvider</a> API operation.</p> <p>To use a Fargate capacity provider, specify either the <code>FARGATE</code> or <code>FARGATE_SPOT</code> capacity providers. The Fargate capacity providers are available to all accounts and only need to be associated with a cluster to be used.</p>',
    ),
  ),
})

export type PutClusterCapacityProvidersRequest =
  typeof PutClusterCapacityProvidersRequestSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const RegisterContainerInstanceResponseSchema = type({
  'containerInstance?': type(ContainerInstanceSchema).and(
    type('unknown').describe('The container instance that was registered.'),
  ),
})

export type RegisterContainerInstanceResponse = typeof RegisterContainerInstanceResponseSchema.infer

export const PlatformDeviceTypeSchema = type("'GPU'")

export type PlatformDeviceType = typeof PlatformDeviceTypeSchema.infer

export const PlatformDeviceSchema = type({
  id: type(StringSchema).and(
    type('unknown').describe(
      'The ID for the GPUs on the container instance. The available GPU IDs can also be obtained on the container instance in the <code>/var/lib/ecs/gpu/nvidia_gpu_info.json</code> file.',
    ),
  ),
  type: type(PlatformDeviceTypeSchema).and(
    type('unknown').describe(
      "The type of device that's available on the container instance. The only supported value is <code>GPU</code>.",
    ),
  ),
}).describe(
  'The devices that are available on the container instance. The only supported device type is a GPU.',
)

export type PlatformDevice = typeof PlatformDeviceSchema.infer

export const PlatformDevicesSchema = type(PlatformDeviceSchema).array()

export type PlatformDevices = typeof PlatformDevicesSchema.infer

export const RegisterContainerInstanceRequestSchema = type({
  'cluster?': type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster to register your container instance with. If you do not specify a cluster, the default cluster is assumed.',
    ),
  ),
  'instanceIdentityDocument?': type(StringSchema).and(
    type('unknown').describe(
      'The instance identity document for the EC2 instance to register. This document can be found by running the following command from the instance: <code>curl http://169.254.169.254/latest/dynamic/instance-identity/document/</code> ',
    ),
  ),
  'instanceIdentityDocumentSignature?': type(StringSchema).and(
    type('unknown').describe(
      'The instance identity document signature for the EC2 instance to register. This signature can be found by running the following command from the instance: <code>curl http://169.254.169.254/latest/dynamic/instance-identity/signature/</code> ',
    ),
  ),
  'totalResources?': type(ResourcesSchema).and(
    type('unknown').describe('The resources available on the instance.'),
  ),
  'versionInfo?': type(VersionInfoSchema).and(
    type('unknown').describe(
      'The version information for the Amazon ECS container agent and Docker daemon that runs on the container instance.',
    ),
  ),
  'containerInstanceArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the container instance (if it was previously registered).',
    ),
  ),
  'attributes?': type(AttributesSchema).and(
    type('unknown').describe(
      'The container instance attributes that this container instance supports.',
    ),
  ),
  'platformDevices?': type(PlatformDevicesSchema).and(
    type('unknown').describe(
      'The devices that are available on the container instance. The only supported device type is a GPU.',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>The metadata that you apply to the container instance to help you categorize and organize them. Each tag consists of a key and an optional value. You define both.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
    ),
  ),
})

export type RegisterContainerInstanceRequest = typeof RegisterContainerInstanceRequestSchema.infer

export const RegisterTaskDefinitionResponseSchema = type({
  'taskDefinition?': type(TaskDefinitionSchema).and(
    type('unknown').describe('The full description of the registered task definition.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe('The list of tags associated with the task definition.'),
  ),
})

export type RegisterTaskDefinitionResponse = typeof RegisterTaskDefinitionResponseSchema.infer

export const RegisterTaskDefinitionRequestSchema = type({
  family: type(StringSchema).and(
    type('unknown').describe(
      'You must specify a <code>family</code> for a task definition. You can use it track multiple versions of the same task definition. The <code>family</code> is used as a name for your task definition. Up to 255 letters (uppercase and lowercase), numbers, underscores, and hyphens are allowed.',
    ),
  ),
  'taskRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the IAM role that containers in this task can assume. All containers in this task are granted the permissions that are specified in this role. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-iam-roles.html">IAM Roles for Tasks</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  'executionRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the task execution role that grants the Amazon ECS container agent permission to make Amazon Web Services API calls on your behalf. The task execution IAM role is required depending on the requirements of your task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_execution_IAM_role.html">Amazon ECS task execution IAM role</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  'networkMode?': type(NetworkModeSchema).and(
    type('unknown').describe(
      '<p>The Docker networking mode to use for the containers in the task. The valid values are <code>none</code>, <code>bridge</code>, <code>awsvpc</code>, and <code>host</code>. If no network mode is specified, the default is <code>bridge</code>.</p> <p>For Amazon ECS tasks on Fargate, the <code>awsvpc</code> network mode is required. For Amazon ECS tasks on Amazon EC2 Linux instances, any network mode can be used. For Amazon ECS tasks on Amazon EC2 Windows instances, <code>&lt;default&gt;</code> or <code>awsvpc</code> can be used. If the network mode is set to <code>none</code>, you cannot specify port mappings in your container definitions, and the tasks containers do not have external connectivity. The <code>host</code> and <code>awsvpc</code> network modes offer the highest networking performance for containers because they use the EC2 network stack instead of the virtualized network stack provided by the <code>bridge</code> mode.</p> <p>With the <code>host</code> and <code>awsvpc</code> network modes, exposed container ports are mapped directly to the corresponding host port (for the <code>host</code> network mode) or the attached elastic network interface port (for the <code>awsvpc</code> network mode), so you cannot take advantage of dynamic host port mappings. </p> <important> <p>When using the <code>host</code> network mode, you should not run containers using the root user (UID 0). It is considered best practice to use a non-root user.</p> </important> <p>If the network mode is <code>awsvpc</code>, the task is allocated an elastic network interface, and you must specify a <a>NetworkConfiguration</a> value when you create a service or run a task with the task definition. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-networking.html">Task Networking</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>If the network mode is <code>host</code>, you cannot run multiple instantiations of the same task on a single container instance when port mappings are used.</p> <p>For more information, see <a href="https://docs.docker.com/engine/reference/run/#network-settings">Network settings</a> in the <i>Docker run reference</i>.</p>',
    ),
  ),
  containerDefinitions: type(ContainerDefinitionsSchema).and(
    type('unknown').describe(
      'A list of container definitions in JSON format that describe the different containers that make up your task.',
    ),
  ),
  'volumes?': type(VolumeListSchema).and(
    type('unknown').describe(
      'A list of volume definitions in JSON format that containers in your task might use.',
    ),
  ),
  'placementConstraints?': type(TaskDefinitionPlacementConstraintsSchema).and(
    type('unknown').describe(
      'An array of placement constraint objects to use for the task. You can specify a maximum of 10 constraints for each task. This limit includes constraints in the task definition and those specified at runtime.',
    ),
  ),
  'requiresCompatibilities?': type(CompatibilityListSchema).and(
    type('unknown').describe(
      "The task launch type that Amazon ECS validates the task definition against. A client exception is returned if the task definition doesn't validate against the compatibilities specified. If no value is specified, the parameter is omitted from the response.",
    ),
  ),
  'cpu?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The number of CPU units used by the task. It can be expressed as an integer using CPU units (for example, <code>1024</code>) or as a string using vCPUs (for example, <code>1 vCPU</code> or <code>1 vcpu</code>) in a task definition. String values are converted to an integer indicating the CPU units when the task definition is registered.</p> <note> <p>Task-level CPU and memory parameters are ignored for Windows containers. We recommend specifying container-level resources for Windows containers.</p> </note> <p>If you're using the EC2 launch type, this field is optional. Supported values are between <code>128</code> CPU units (<code>0.125</code> vCPUs) and <code>10240</code> CPU units (<code>10</code> vCPUs). If you do not specify a value, the parameter is ignored.</p> <p>If you're using the Fargate launch type, this field is required and you must use one of the following values, which determines your range of supported values for the <code>memory</code> parameter:</p> <p>The CPU units cannot be less than 1 vCPU when you use Windows containers on Fargate.</p> <ul> <li> <p>256 (.25 vCPU) - Available <code>memory</code> values: 512 (0.5 GB), 1024 (1 GB), 2048 (2 GB)</p> </li> <li> <p>512 (.5 vCPU) - Available <code>memory</code> values: 1024 (1 GB), 2048 (2 GB), 3072 (3 GB), 4096 (4 GB)</p> </li> <li> <p>1024 (1 vCPU) - Available <code>memory</code> values: 2048 (2 GB), 3072 (3 GB), 4096 (4 GB), 5120 (5 GB), 6144 (6 GB), 7168 (7 GB), 8192 (8 GB)</p> </li> <li> <p>2048 (2 vCPU) - Available <code>memory</code> values: 4096 (4 GB) and 16384 (16 GB) in increments of 1024 (1 GB)</p> </li> <li> <p>4096 (4 vCPU) - Available <code>memory</code> values: 8192 (8 GB) and 30720 (30 GB) in increments of 1024 (1 GB)</p> </li> <li> <p>8192 (8 vCPU) - Available <code>memory</code> values: 16 GB and 60 GB in 4 GB increments</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> <li> <p>16384 (16vCPU) - Available <code>memory</code> values: 32GB and 120 GB in 8 GB increments</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> </ul>",
    ),
  ),
  'memory?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The amount of memory (in MiB) used by the task. It can be expressed as an integer using MiB (for example ,<code>1024</code>) or as a string using GB (for example, <code>1GB</code> or <code>1 GB</code>) in a task definition. String values are converted to an integer indicating the MiB when the task definition is registered.</p> <note> <p>Task-level CPU and memory parameters are ignored for Windows containers. We recommend specifying container-level resources for Windows containers.</p> </note> <p>If using the EC2 launch type, this field is optional.</p> <p>If using the Fargate launch type, this field is required and you must use one of the following values. This determines your range of supported values for the <code>cpu</code> parameter.</p> <p>The CPU units cannot be less than 1 vCPU when you use Windows containers on Fargate.</p> <ul> <li> <p>512 (0.5 GB), 1024 (1 GB), 2048 (2 GB) - Available <code>cpu</code> values: 256 (.25 vCPU)</p> </li> <li> <p>1024 (1 GB), 2048 (2 GB), 3072 (3 GB), 4096 (4 GB) - Available <code>cpu</code> values: 512 (.5 vCPU)</p> </li> <li> <p>2048 (2 GB), 3072 (3 GB), 4096 (4 GB), 5120 (5 GB), 6144 (6 GB), 7168 (7 GB), 8192 (8 GB) - Available <code>cpu</code> values: 1024 (1 vCPU)</p> </li> <li> <p>Between 4096 (4 GB) and 16384 (16 GB) in increments of 1024 (1 GB) - Available <code>cpu</code> values: 2048 (2 vCPU)</p> </li> <li> <p>Between 8192 (8 GB) and 30720 (30 GB) in increments of 1024 (1 GB) - Available <code>cpu</code> values: 4096 (4 vCPU)</p> </li> <li> <p>Between 16 GB and 60 GB in 4 GB increments - Available <code>cpu</code> values: 8192 (8 vCPU)</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> <li> <p>Between 32GB and 120 GB in 8 GB increments - Available <code>cpu</code> values: 16384 (16 vCPU)</p> <p>This option requires Linux platform <code>1.4.0</code> or later.</p> </li> </ul>',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>The metadata that you apply to the task definition to help you categorize and organize them. Each tag consists of a key and an optional value. You define both of them.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
    ),
  ),
  'pidMode?': type(PidModeSchema).and(
    type('unknown').describe(
      '<p>The process namespace to use for the containers in the task. The valid values are <code>host</code> or <code>task</code>. If <code>host</code> is specified, then all containers within the tasks that specified the <code>host</code> PID mode on the same container instance share the same process namespace with the host Amazon EC2 instance. If <code>task</code> is specified, all containers within the specified task share the same process namespace. If no value is specified, the default is a private namespace. For more information, see <a href="https://docs.docker.com/engine/reference/run/#pid-settings---pid">PID settings</a> in the <i>Docker run reference</i>.</p> <p>If the <code>host</code> PID mode is used, be aware that there is a heightened risk of undesired process namespace expose. For more information, see <a href="https://docs.docker.com/engine/security/security/">Docker security</a>.</p> <note> <p>This parameter is not supported for Windows containers or tasks run on Fargate.</p> </note>',
    ),
  ),
  'ipcMode?': type(IpcModeSchema).and(
    type('unknown').describe(
      '<p>The IPC resource namespace to use for the containers in the task. The valid values are <code>host</code>, <code>task</code>, or <code>none</code>. If <code>host</code> is specified, then all containers within the tasks that specified the <code>host</code> IPC mode on the same container instance share the same IPC resources with the host Amazon EC2 instance. If <code>task</code> is specified, all containers within the specified task share the same IPC resources. If <code>none</code> is specified, then IPC resources within the containers of a task are private and not shared with other containers in a task or on the container instance. If no value is specified, then the IPC resource namespace sharing depends on the Docker daemon setting on the container instance. For more information, see <a href="https://docs.docker.com/engine/reference/run/#ipc-settings---ipc">IPC settings</a> in the <i>Docker run reference</i>.</p> <p>If the <code>host</code> IPC mode is used, be aware that there is a heightened risk of undesired IPC namespace expose. For more information, see <a href="https://docs.docker.com/engine/security/security/">Docker security</a>.</p> <p>If you are setting namespaced kernel parameters using <code>systemControls</code> for the containers in the task, the following will apply to your IPC resource namespace. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html">System Controls</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <ul> <li> <p>For tasks that use the <code>host</code> IPC mode, IPC namespace related <code>systemControls</code> are not supported.</p> </li> <li> <p>For tasks that use the <code>task</code> IPC mode, IPC namespace related <code>systemControls</code> will apply to all containers within a task.</p> </li> </ul> <note> <p>This parameter is not supported for Windows containers or tasks run on Fargate.</p> </note>',
    ),
  ),
  'proxyConfiguration?': type(ProxyConfigurationSchema).and(
    type('unknown').describe(
      '<p>The configuration details for the App Mesh proxy.</p> <p>For tasks hosted on Amazon EC2 instances, the container instances require at least version <code>1.26.0</code> of the container agent and at least version <code>1.26.0-1</code> of the <code>ecs-init</code> package to use a proxy configuration. If your container instances are launched from the Amazon ECS-optimized AMI version <code>20190301</code> or later, then they contain the required versions of the container agent and <code>ecs-init</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-ami-versions.html">Amazon ECS-optimized AMI versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    ),
  ),
  'inferenceAccelerators?': type(InferenceAcceleratorsSchema).and(
    type('unknown').describe(
      'The Elastic Inference accelerators to use for the containers in the task.',
    ),
  ),
  'ephemeralStorage?': type(EphemeralStorageSchema).and(
    type('unknown').describe(
      '<p>The amount of ephemeral storage to allocate for the task. This parameter is used to expand the total amount of ephemeral storage available, beyond the default amount, for tasks hosted on Fargate. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/userguide/using_data_volumes.html">Fargate task storage</a> in the <i>Amazon ECS User Guide for Fargate</i>.</p> <note> <p>For tasks using the Fargate launch type, the task requires the following platforms:</p> <ul> <li> <p>Linux platform version <code>1.4.0</code> or later.</p> </li> <li> <p>Windows platform version <code>1.0.0</code> or later.</p> </li> </ul> </note>',
    ),
  ),
  'runtimePlatform?': type(RuntimePlatformSchema).and(
    type('unknown').describe(
      '<p>The operating system that your tasks definitions run on. A platform family is specified only for tasks using the Fargate launch type. </p> <p>When you specify a task definition in a service, this value must match the <code>runtimePlatform</code> value of the service.</p>',
    ),
  ),
})

export type RegisterTaskDefinitionRequest = typeof RegisterTaskDefinitionRequestSchema.infer

export const RunTaskResponseSchema = type({
  'tasks?': type(TasksSchema).and(
    type('unknown').describe(
      'A full description of the tasks that were run. The tasks that were successfully placed on your cluster are described here.',
    ),
  ),
  'failures?': type(FailuresSchema).and(
    type('unknown').describe('Any failures associated with the call.'),
  ),
})

export type RunTaskResponse = typeof RunTaskResponseSchema.infer

export const RunTaskRequestSchema = type({
  'capacityProviderStrategy?': type(CapacityProviderStrategySchema).and(
    type('unknown').describe(
      '<p>The capacity provider strategy to use for the task.</p> <p>If a <code>capacityProviderStrategy</code> is specified, the <code>launchType</code> parameter must be omitted. If no <code>capacityProviderStrategy</code> or <code>launchType</code> is specified, the <code>defaultCapacityProviderStrategy</code> for the cluster is used.</p> <p>When you use cluster auto scaling, you must specify <code>capacityProviderStrategy</code> and not <code>launchType</code>. </p> <p>A capacity provider strategy may contain a maximum of 6 capacity providers.</p>',
    ),
  ),
  'cluster?': type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster to run your task on. If you do not specify a cluster, the default cluster is assumed.',
    ),
  ),
  'count?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      'The number of instantiations of the specified task to place on your cluster. You can specify up to 10 tasks for each call.',
    ),
  ),
  'enableECSManagedTags?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether to use Amazon ECS managed tags for the task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-using-tags.html">Tagging Your Amazon ECS Resources</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  'enableExecuteCommand?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Determines whether to use the execute command functionality for the containers in this task. If <code>true</code>, this enables execute command functionality on all containers in the task.</p> <p>If <code>true</code>, then the task definition must have a task role, or you must provide one as an override.</p>',
    ),
  ),
  'group?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the task group to associate with the task. The default value is the family name of the task definition (for example, <code>family:my-family-name</code>).',
    ),
  ),
  'launchType?': type(LaunchTypeSchema).and(
    type('unknown').describe(
      '<p>The infrastructure to run your standalone task on. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html">Amazon ECS launch types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>The <code>FARGATE</code> launch type runs your tasks on Fargate On-Demand infrastructure.</p> <note> <p>Fargate Spot infrastructure is available for use but a capacity provider strategy must be used. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/userguide/fargate-capacity-providers.html">Fargate capacity providers</a> in the <i>Amazon ECS User Guide for Fargate</i>.</p> </note> <p>The <code>EC2</code> launch type runs your tasks on Amazon EC2 instances registered to your cluster.</p> <p>The <code>EXTERNAL</code> launch type runs your tasks on your on-premises server or virtual machine (VM) capacity registered to your cluster.</p> <p>A task can use either a launch type or a capacity provider strategy. If a <code>launchType</code> is specified, the <code>capacityProviderStrategy</code> parameter must be omitted.</p> <p>When you use cluster auto scaling, you must specify <code>capacityProviderStrategy</code> and not <code>launchType</code>. </p>',
    ),
  ),
  'networkConfiguration?': type(NetworkConfigurationSchema).and(
    type('unknown').describe(
      'The network configuration for the task. This parameter is required for task definitions that use the <code>awsvpc</code> network mode to receive their own elastic network interface, and it isn\'t supported for other network modes. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-networking.html">Task networking</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  'overrides?': type(TaskOverrideSchema).and(
    type('unknown').describe(
      "<p>A list of container overrides in JSON format that specify the name of a container in the specified task definition and the overrides it should receive. You can override the default command for a container (that's specified in the task definition or Docker image) with a <code>command</code> override. You can also override existing environment variables (that are specified in the task definition or Docker image) on a container or add new environment variables to it with an <code>environment</code> override.</p> <p>A total of 8192 characters are allowed for overrides. This limit includes the JSON formatting characters of the override structure.</p>",
    ),
  ),
  'placementConstraints?': type(PlacementConstraintsSchema).and(
    type('unknown').describe(
      'An array of placement constraint objects to use for the task. You can specify up to 10 constraints for each task (including constraints in the task definition and those specified at runtime).',
    ),
  ),
  'placementStrategy?': type(PlacementStrategiesSchema).and(
    type('unknown').describe(
      'The placement strategy objects to use for the task. You can specify a maximum of 5 strategy rules for each task.',
    ),
  ),
  'platformVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The platform version the task uses. A platform version is only specified for tasks hosted on Fargate. If one isn\'t specified, the <code>LATEST</code> platform version is used. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate platform versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  'propagateTags?': type(PropagateTagsSchema).and(
    type('unknown').describe(
      "<p>Specifies whether to propagate the tags from the task definition to the task. If no value is specified, the tags aren't propagated. Tags can only be propagated to the task during task creation. To add tags to a task after task creation, use the <a>TagResource</a> API action.</p> <note> <p>An error will be received if you specify the <code>SERVICE</code> option when running a task.</p> </note>",
    ),
  ),
  'referenceId?': type(StringSchema).and(
    type('unknown').describe(
      'The reference ID to use for the task. The reference ID can have a maximum length of 1024 characters.',
    ),
  ),
  'startedBy?': type(StringSchema).and(
    type('unknown').describe(
      '<p>An optional tag specified when a task is started. For example, if you automatically trigger a task to run a batch process job, you could apply a unique identifier for that job to your task with the <code>startedBy</code> parameter. You can then identify which tasks belong to that job by filtering the results of a <a>ListTasks</a> call with the <code>startedBy</code> value. Up to 36 letters (uppercase and lowercase), numbers, hyphens (-), and underscores (_) are allowed.</p> <p>If a task is started by an Amazon ECS service, then the <code>startedBy</code> parameter contains the deployment ID of the service that starts it.</p>',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>The metadata that you apply to the task to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
    ),
  ),
  taskDefinition: type(StringSchema).and(
    type('unknown').describe(
      '<p>The <code>family</code> and <code>revision</code> (<code>family:revision</code>) or full ARN of the task definition to run. If a <code>revision</code> isn\'t specified, the latest <code>ACTIVE</code> revision is used.</p> <p>When you create a policy for run-task, you can set the resource to be the latest task definition revision, or a specific revision.</p> <p>The full ARN value must match the value that you specified as the <code>Resource</code> of the principal\'s permissions policy.</p> <p>When you specify the policy resource as the latest task definition version (by setting the <code>Resource</code> in the policy to <code>arn:aws:ecs:us-east-1:111122223333:task-definition/TaskFamilyName</code>), then set this value to <code>arn:aws:ecs:us-east-1:111122223333:task-definition/TaskFamilyName</code>.</p> <p>When you specify the policy resource as a specific task definition version (by setting the <code>Resource</code> in the policy to <code>arn:aws:ecs:us-east-1:111122223333:task-definition/TaskFamilyName:1</code> or <code>arn:aws:ecs:us-east-1:111122223333:task-definition/TaskFamilyName:*</code>), then set this value to <code>arn:aws:ecs:us-east-1:111122223333:task-definition/TaskFamilyName:1</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/security_iam_service-with-iam.html#security_iam_service-with-iam-id-based-policies-resources">Policy Resources for Amazon ECS</a> in the Amazon Elastic Container Service developer Guide.</p>',
    ),
  ),
})

export type RunTaskRequest = typeof RunTaskRequestSchema.infer

export const BlockedExceptionSchema = type('unknown')

export type BlockedException = typeof BlockedExceptionSchema.infer

export const StartTaskResponseSchema = type({
  'tasks?': type(TasksSchema).and(
    type('unknown').describe(
      'A full description of the tasks that were started. Each task that was successfully placed on your container instances is described.',
    ),
  ),
  'failures?': type(FailuresSchema).and(
    type('unknown').describe('Any failures associated with the call.'),
  ),
})

export type StartTaskResponse = typeof StartTaskResponseSchema.infer

export const StartTaskRequestSchema = type({
  'cluster?': type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster where to start your task. If you do not specify a cluster, the default cluster is assumed.',
    ),
  ),
  containerInstances: type(StringListSchema).and(
    type('unknown').describe(
      'The container instance IDs or full ARN entries for the container instances where you would like to place your task. You can specify up to 10 container instances.',
    ),
  ),
  'enableECSManagedTags?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether to use Amazon ECS managed tags for the task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-using-tags.html">Tagging Your Amazon ECS Resources</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  'enableExecuteCommand?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether or not the execute command functionality is turned on for the task. If <code>true</code>, this turns on the execute command functionality on all containers in the task.',
    ),
  ),
  'group?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the task group to associate with the task. The default value is the family name of the task definition (for example, family:my-family-name).',
    ),
  ),
  'networkConfiguration?': type(NetworkConfigurationSchema).and(
    type('unknown').describe(
      'The VPC subnet and security group configuration for tasks that receive their own elastic network interface by using the <code>awsvpc</code> networking mode.',
    ),
  ),
  'overrides?': type(TaskOverrideSchema).and(
    type('unknown').describe(
      "<p>A list of container overrides in JSON format that specify the name of a container in the specified task definition and the overrides it receives. You can override the default command for a container (that's specified in the task definition or Docker image) with a <code>command</code> override. You can also override existing environment variables (that are specified in the task definition or Docker image) on a container or add new environment variables to it with an <code>environment</code> override.</p> <note> <p>A total of 8192 characters are allowed for overrides. This limit includes the JSON formatting characters of the override structure.</p> </note>",
    ),
  ),
  'propagateTags?': type(PropagateTagsSchema).and(
    type('unknown').describe(
      "Specifies whether to propagate the tags from the task definition or the service to the task. If no value is specified, the tags aren't propagated.",
    ),
  ),
  'referenceId?': type(StringSchema).and(
    type('unknown').describe('The reference ID to use for the task.'),
  ),
  'startedBy?': type(StringSchema).and(
    type('unknown').describe(
      '<p>An optional tag specified when a task is started. For example, if you automatically trigger a task to run a batch process job, you could apply a unique identifier for that job to your task with the <code>startedBy</code> parameter. You can then identify which tasks belong to that job by filtering the results of a <a>ListTasks</a> call with the <code>startedBy</code> value. Up to 36 letters (uppercase and lowercase), numbers, hyphens (-), and underscores (_) are allowed.</p> <p>If a task is started by an Amazon ECS service, the <code>startedBy</code> parameter contains the deployment ID of the service that starts it.</p>',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>The metadata that you apply to the task to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
    ),
  ),
  taskDefinition: type(StringSchema).and(
    type('unknown').describe(
      "The <code>family</code> and <code>revision</code> (<code>family:revision</code>) or full ARN of the task definition to start. If a <code>revision</code> isn't specified, the latest <code>ACTIVE</code> revision is used.",
    ),
  ),
})

export type StartTaskRequest = typeof StartTaskRequestSchema.infer

export const StopTaskResponseSchema = type({
  'task?': type(TaskSchema).and(type('unknown').describe('The task that was stopped.')),
})

export type StopTaskResponse = typeof StopTaskResponseSchema.infer

export const StopTaskRequestSchema = type({
  'cluster?': type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the task to stop. If you do not specify a cluster, the default cluster is assumed.',
    ),
  ),
  task: type(StringSchema).and(type('unknown').describe('The task ID of the task to stop.')),
  'reason?': type(StringSchema).and(
    type('unknown').describe(
      "An optional message specified when a task is stopped. For example, if you're using a custom scheduler, you can use this parameter to specify the reason for stopping the task here, and the message appears in subsequent <a>DescribeTasks</a> API operations on this task. Up to 255 characters are allowed in this message.",
    ),
  ),
})

export type StopTaskRequest = typeof StopTaskRequestSchema.infer

export const SubmitAttachmentStateChangesResponseSchema = type({
  'acknowledgment?': type(StringSchema).and(
    type('unknown').describe('Acknowledgement of the state change.'),
  ),
})

export type SubmitAttachmentStateChangesResponse =
  typeof SubmitAttachmentStateChangesResponseSchema.infer

export const AttachmentStateChangeSchema = type({
  attachmentArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the attachment.'),
  ),
  status: type(StringSchema).and(type('unknown').describe('The status of the attachment.')),
}).describe('An object representing a change in state for a task attachment.')

export type AttachmentStateChange = typeof AttachmentStateChangeSchema.infer

export const AttachmentStateChangesSchema = type(AttachmentStateChangeSchema).array()

export type AttachmentStateChanges = typeof AttachmentStateChangesSchema.infer

export const SubmitAttachmentStateChangesRequestSchema = type({
  'cluster?': type(StringSchema).and(
    type('unknown').describe(
      'The short name or full ARN of the cluster that hosts the container instance the attachment belongs to.',
    ),
  ),
  attachments: type(AttachmentStateChangesSchema).and(
    type('unknown').describe('Any attachments associated with the state change request.'),
  ),
})

export type SubmitAttachmentStateChangesRequest =
  typeof SubmitAttachmentStateChangesRequestSchema.infer

export const SubmitContainerStateChangeResponseSchema = type({
  'acknowledgment?': type(StringSchema).and(
    type('unknown').describe('Acknowledgement of the state change.'),
  ),
})

export type SubmitContainerStateChangeResponse =
  typeof SubmitContainerStateChangeResponseSchema.infer

export const SubmitContainerStateChangeRequestSchema = type({
  'cluster?': type(StringSchema).and(
    type('unknown').describe('The short name or full ARN of the cluster that hosts the container.'),
  ),
  'task?': type(StringSchema).and(
    type('unknown').describe(
      'The task ID or full Amazon Resource Name (ARN) of the task that hosts the container.',
    ),
  ),
  'containerName?': type(StringSchema).and(type('unknown').describe('The name of the container.')),
  'runtimeId?': type(StringSchema).and(type('unknown').describe('The ID of the Docker container.')),
  'status?': type(StringSchema).and(
    type('unknown').describe('The status of the state change request.'),
  ),
  'exitCode?': type(BoxedIntegerSchema).and(
    type('unknown').describe("The exit code that's returned for the state change request."),
  ),
  'reason?': type(StringSchema).and(
    type('unknown').describe('The reason for the state change request.'),
  ),
  'networkBindings?': type(NetworkBindingsSchema).and(
    type('unknown').describe('The network bindings of the container.'),
  ),
})

export type SubmitContainerStateChangeRequest = typeof SubmitContainerStateChangeRequestSchema.infer

export const SubmitTaskStateChangeResponseSchema = type({
  'acknowledgment?': type(StringSchema).and(
    type('unknown').describe('Acknowledgement of the state change.'),
  ),
})

export type SubmitTaskStateChangeResponse = typeof SubmitTaskStateChangeResponseSchema.infer

export const ContainerStateChangeSchema = type({
  'containerName?': type(StringSchema).and(type('unknown').describe('The name of the container.')),
  'imageDigest?': type(StringSchema).and(
    type('unknown').describe('The container image SHA 256 digest.'),
  ),
  'runtimeId?': type(StringSchema).and(type('unknown').describe('The ID of the Docker container.')),
  'exitCode?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      'The exit code for the container, if the state change is a result of the container exiting.',
    ),
  ),
  'networkBindings?': type(NetworkBindingsSchema).and(
    type('unknown').describe('Any network bindings that are associated with the container.'),
  ),
  'reason?': type(StringSchema).and(type('unknown').describe('The reason for the state change.')),
  'status?': type(StringSchema).and(type('unknown').describe('The status of the container.')),
}).describe('An object that represents a change in state for a container.')

export type ContainerStateChange = typeof ContainerStateChangeSchema.infer

export const ContainerStateChangesSchema = type(ContainerStateChangeSchema).array()

export type ContainerStateChanges = typeof ContainerStateChangesSchema.infer

export const ManagedAgentStateChangeSchema = type({
  containerName: type(StringSchema).and(
    type('unknown').describe("The name of the container that's associated with the managed agent."),
  ),
  managedAgentName: type(ManagedAgentNameSchema).and(
    type('unknown').describe('The name of the managed agent.'),
  ),
  status: type(StringSchema).and(type('unknown').describe('The status of the managed agent.')),
  'reason?': type(StringSchema).and(
    type('unknown').describe('The reason for the status of the managed agent.'),
  ),
}).describe('An object representing a change in state for a managed agent.')

export type ManagedAgentStateChange = typeof ManagedAgentStateChangeSchema.infer

export const ManagedAgentStateChangesSchema = type(ManagedAgentStateChangeSchema).array()

export type ManagedAgentStateChanges = typeof ManagedAgentStateChangesSchema.infer

export const SubmitTaskStateChangeRequestSchema = type({
  'cluster?': type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the task.',
    ),
  ),
  'task?': type(StringSchema).and(
    type('unknown').describe('The task ID or full ARN of the task in the state change request.'),
  ),
  'status?': type(StringSchema).and(
    type('unknown').describe('The status of the state change request.'),
  ),
  'reason?': type(StringSchema).and(
    type('unknown').describe('The reason for the state change request.'),
  ),
  'containers?': type(ContainerStateChangesSchema).and(
    type('unknown').describe("Any containers that's associated with the state change request."),
  ),
  'attachments?': type(AttachmentStateChangesSchema).and(
    type('unknown').describe('Any attachments associated with the state change request.'),
  ),
  'managedAgents?': type(ManagedAgentStateChangesSchema).and(
    type('unknown').describe("The details for the managed agent that's associated with the task."),
  ),
  'pullStartedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix timestamp for the time when the container image pull started.',
    ),
  ),
  'pullStoppedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix timestamp for the time when the container image pull completed.',
    ),
  ),
  'executionStoppedAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp for the time when the task execution stopped.'),
  ),
})

export type SubmitTaskStateChangeRequest = typeof SubmitTaskStateChangeRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  resourceArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource to add tags to. Currently, the supported resources are Amazon ECS capacity providers, tasks, services, task definitions, clusters, and container instances.',
    ),
  ),
  tags: type(TagsSchema).and(
    type('unknown').describe(
      '<p>The tags to add to the resource. A tag is an array of key-value pairs.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeysSchema = type(TagKeySchema).array()

export type TagKeys = typeof TagKeysSchema.infer

export const UntagResourceRequestSchema = type({
  resourceArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource to delete tags from. Currently, the supported resources are Amazon ECS capacity providers, tasks, services, task definitions, clusters, and container instances.',
    ),
  ),
  tagKeys: type(TagKeysSchema).and(type('unknown').describe('The keys of the tags to be removed.')),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateCapacityProviderResponseSchema = type({
  'capacityProvider?': type(CapacityProviderSchema).and(
    type('unknown').describe('Details about the capacity provider.'),
  ),
})

export type UpdateCapacityProviderResponse = typeof UpdateCapacityProviderResponseSchema.infer

export const AutoScalingGroupProviderUpdateSchema = type({
  'managedScaling?': type(ManagedScalingSchema).and(
    type('unknown').describe(
      'The managed scaling settings for the Auto Scaling group capacity provider.',
    ),
  ),
  'managedTerminationProtection?': type(ManagedTerminationProtectionSchema).and(
    type('unknown').describe(
      '<p>The managed termination protection setting to use for the Auto Scaling group capacity provider. This determines whether the Auto Scaling group has managed termination protection.</p> <important> <p>When using managed termination protection, managed scaling must also be used otherwise managed termination protection doesn\'t work.</p> </important> <p>When managed termination protection is on, Amazon ECS prevents the Amazon EC2 instances in an Auto Scaling group that contain tasks from being terminated during a scale-in action. The Auto Scaling group and each instance in the Auto Scaling group must have instance protection from scale-in actions on. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-instance-termination.html#instance-protection">Instance Protection</a> in the <i>Auto Scaling User Guide</i>.</p> <p>When managed termination protection is off, your Amazon EC2 instances aren\'t protected from termination when the Auto Scaling group scales in.</p>',
    ),
  ),
}).describe('The details of the Auto Scaling group capacity provider to update.')

export type AutoScalingGroupProviderUpdate = typeof AutoScalingGroupProviderUpdateSchema.infer

export const UpdateCapacityProviderRequestSchema = type({
  name: type(StringSchema).and(
    type('unknown').describe('The name of the capacity provider to update.'),
  ),
  autoScalingGroupProvider: type(AutoScalingGroupProviderUpdateSchema).and(
    type('unknown').describe(
      'An object that represent the parameters to update for the Auto Scaling group capacity provider.',
    ),
  ),
})

export type UpdateCapacityProviderRequest = typeof UpdateCapacityProviderRequestSchema.infer

export const UpdateClusterResponseSchema = type({
  'cluster?': type(ClusterSchema).and(type('unknown').describe('Details about the cluster.')),
})

export type UpdateClusterResponse = typeof UpdateClusterResponseSchema.infer

export const UpdateClusterRequestSchema = type({
  cluster: type(StringSchema).and(
    type('unknown').describe('The name of the cluster to modify the settings for.'),
  ),
  'settings?': type(ClusterSettingsSchema).and(
    type('unknown').describe('The cluster settings for your cluster.'),
  ),
  'configuration?': type(ClusterConfigurationSchema).and(
    type('unknown').describe('The execute command configuration for the cluster.'),
  ),
  'serviceConnectDefaults?': type(ClusterServiceConnectDefaultsRequestSchema).and(
    type('unknown').describe(
      '<p>Use this parameter to set a default Service Connect namespace. After you set a default Service Connect namespace, any new services with Service Connect turned on that are created in the cluster are added as client services in the namespace. This setting only applies to new services that set the <code>enabled</code> parameter to <code>true</code> in the <code>ServiceConnectConfiguration</code>. You can set the namespace of each service individually in the <code>ServiceConnectConfiguration</code> to override this default parameter.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    ),
  ),
})

export type UpdateClusterRequest = typeof UpdateClusterRequestSchema.infer

export const UpdateClusterSettingsResponseSchema = type({
  'cluster?': type(ClusterSchema).and(type('unknown').describe('Details about the cluster')),
})

export type UpdateClusterSettingsResponse = typeof UpdateClusterSettingsResponseSchema.infer

export const UpdateClusterSettingsRequestSchema = type({
  cluster: type(StringSchema).and(
    type('unknown').describe('The name of the cluster to modify the settings for.'),
  ),
  settings: type(ClusterSettingsSchema).and(
    type('unknown').describe(
      '<p>The setting to use by default for a cluster. This parameter is used to turn on CloudWatch Container Insights for a cluster. If this value is specified, it overrides the <code>containerInsights</code> value set with <a>PutAccountSetting</a> or <a>PutAccountSettingDefault</a>.</p> <important> <p>Currently, if you delete an existing cluster that does not have Container Insights turned on, and then create a new cluster with the same name with Container Insights tuned on, Container Insights will not actually be turned on. If you want to preserve the same name for your existing cluster and turn on Container Insights, you must wait 7 days before you can re-create it.</p> </important>',
    ),
  ),
})

export type UpdateClusterSettingsRequest = typeof UpdateClusterSettingsRequestSchema.infer

export const UpdateContainerAgentResponseSchema = type({
  'containerInstance?': type(ContainerInstanceSchema).and(
    type('unknown').describe('The container instance that the container agent was updated for.'),
  ),
})

export type UpdateContainerAgentResponse = typeof UpdateContainerAgentResponseSchema.infer

export const UpdateContainerAgentRequestSchema = type({
  'cluster?': type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster that your container instance is running on. If you do not specify a cluster, the default cluster is assumed.',
    ),
  ),
  containerInstance: type(StringSchema).and(
    type('unknown').describe(
      'The container instance ID or full ARN entries for the container instance where you would like to update the Amazon ECS container agent.',
    ),
  ),
})

export type UpdateContainerAgentRequest = typeof UpdateContainerAgentRequestSchema.infer

export const NoUpdateAvailableExceptionSchema = type('unknown')

export type NoUpdateAvailableException = typeof NoUpdateAvailableExceptionSchema.infer

export const MissingVersionExceptionSchema = type('unknown')

export type MissingVersionException = typeof MissingVersionExceptionSchema.infer

export const UpdateContainerInstancesStateResponseSchema = type({
  'containerInstances?': type(ContainerInstancesSchema).and(
    type('unknown').describe('The list of container instances.'),
  ),
  'failures?': type(FailuresSchema).and(
    type('unknown').describe('Any failures associated with the call.'),
  ),
})

export type UpdateContainerInstancesStateResponse =
  typeof UpdateContainerInstancesStateResponseSchema.infer

export const UpdateContainerInstancesStateRequestSchema = type({
  'cluster?': type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the container instance to update. If you do not specify a cluster, the default cluster is assumed.',
    ),
  ),
  containerInstances: type(StringListSchema).and(
    type('unknown').describe('A list of up to 10 container instance IDs or full ARN entries.'),
  ),
  status: type(ContainerInstanceStatusSchema).and(
    type('unknown').describe(
      "The container instance state to update the container instance with. The only valid values for this action are <code>ACTIVE</code> and <code>DRAINING</code>. A container instance can only be updated to <code>DRAINING</code> status once it has reached an <code>ACTIVE</code> state. If a container instance is in <code>REGISTERING</code>, <code>DEREGISTERING</code>, or <code>REGISTRATION_FAILED</code> state you can describe the container instance but can't update the container instance state.",
    ),
  ),
})

export type UpdateContainerInstancesStateRequest =
  typeof UpdateContainerInstancesStateRequestSchema.infer

export const UpdateServiceResponseSchema = type({
  'service?': type(ServiceSchema).and(
    type('unknown').describe('The full description of your service following the update call.'),
  ),
})

export type UpdateServiceResponse = typeof UpdateServiceResponseSchema.infer

export const UpdateServiceRequestSchema = type({
  'cluster?': type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster that your service runs on. If you do not specify a cluster, the default cluster is assumed.',
    ),
  ),
  service: type(StringSchema).and(type('unknown').describe('The name of the service to update.')),
  'desiredCount?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      'The number of instantiations of the task to place and keep running in your service.',
    ),
  ),
  'taskDefinition?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>family</code> and <code>revision</code> (<code>family:revision</code>) or full ARN of the task definition to run in your service. If a <code>revision</code> is not specified, the latest <code>ACTIVE</code> revision is used. If you modify the task definition with <code>UpdateService</code>, Amazon ECS spawns a task with the new version of the task definition and then stops an old task after the new version is running.',
    ),
  ),
  'capacityProviderStrategy?': type(CapacityProviderStrategySchema).and(
    type('unknown').describe(
      "<p>The capacity provider strategy to update the service to use.</p> <p>if the service uses the default capacity provider strategy for the cluster, the service can be updated to use one or more capacity providers as opposed to the default capacity provider strategy. However, when a service is using a capacity provider strategy that's not the default capacity provider strategy, the service can't be updated to use the cluster's default capacity provider strategy.</p> <p>A capacity provider strategy consists of one or more capacity providers along with the <code>base</code> and <code>weight</code> to assign to them. A capacity provider must be associated with the cluster to be used in a capacity provider strategy. The <a>PutClusterCapacityProviders</a> API is used to associate a capacity provider with a cluster. Only capacity providers with an <code>ACTIVE</code> or <code>UPDATING</code> status can be used.</p> <p>If specifying a capacity provider that uses an Auto Scaling group, the capacity provider must already be created. New capacity providers can be created with the <a>CreateCapacityProvider</a> API operation.</p> <p>To use a Fargate capacity provider, specify either the <code>FARGATE</code> or <code>FARGATE_SPOT</code> capacity providers. The Fargate capacity providers are available to all accounts and only need to be associated with a cluster to be used.</p> <p>The <a>PutClusterCapacityProviders</a> API operation is used to update the list of available capacity providers for a cluster after the cluster is created.</p> <p/>",
    ),
  ),
  'deploymentConfiguration?': type(DeploymentConfigurationSchema).and(
    type('unknown').describe(
      'Optional deployment parameters that control how many tasks run during the deployment and the ordering of stopping and starting tasks.',
    ),
  ),
  'networkConfiguration?': type(NetworkConfigurationSchema).and(
    type('unknown').describe('An object representing the network configuration for the service.'),
  ),
  'placementConstraints?': type(PlacementConstraintsSchema).and(
    type('unknown').describe(
      '<p>An array of task placement constraint objects to update the service to use. If no value is specified, the existing placement constraints for the service will remain unchanged. If this value is specified, it will override any existing placement constraints defined for the service. To remove all existing placement constraints, specify an empty array.</p> <p>You can specify a maximum of 10 constraints for each task. This limit includes constraints in the task definition and those specified at runtime.</p>',
    ),
  ),
  'placementStrategy?': type(PlacementStrategiesSchema).and(
    type('unknown').describe(
      '<p>The task placement strategy objects to update the service to use. If no value is specified, the existing placement strategy for the service will remain unchanged. If this value is specified, it will override the existing placement strategy defined for the service. To remove an existing placement strategy, specify an empty object.</p> <p>You can specify a maximum of five strategy rules for each service.</p>',
    ),
  ),
  'platformVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The platform version that your tasks in the service run on. A platform version is only specified for tasks using the Fargate launch type. If a platform version is not specified, the <code>LATEST</code> platform version is used. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate Platform Versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  'forceNewDeployment?': type(BooleanSchema).and(
    type('unknown').describe(
      "Determines whether to force a new deployment of the service. By default, deployments aren't forced. You can use this option to start a new deployment with no service definition changes. For example, you can update a service's tasks to use a newer Docker image with the same image/tag combination (<code>my_image:latest</code>) or to roll Fargate tasks onto a newer platform version.",
    ),
  ),
  'healthCheckGracePeriodSeconds?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      "The period of time, in seconds, that the Amazon ECS service scheduler ignores unhealthy Elastic Load Balancing target health checks after a task has first started. This is only valid if your service is configured to use a load balancer. If your service's tasks take a while to start and respond to Elastic Load Balancing health checks, you can specify a health check grace period of up to 2,147,483,647 seconds. During that time, the Amazon ECS service scheduler ignores the Elastic Load Balancing health check status. This grace period can prevent the ECS service scheduler from marking tasks as unhealthy and stopping them before they have time to come up.",
    ),
  ),
  'enableExecuteCommand?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      '<p>If <code>true</code>, this enables execute command functionality on all task containers.</p> <p>If you do not want to override the value that was set when the service was created, you can set this to <code>null</code> when performing this action.</p>',
    ),
  ),
  'enableECSManagedTags?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      '<p>Determines whether to turn on Amazon ECS managed tags for the tasks in the service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-using-tags.html">Tagging Your Amazon ECS Resources</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>Only tasks launched after the update will reflect the update. To update the tags on all tasks, set <code>forceNewDeployment</code> to <code>true</code>, so that Amazon ECS starts new tasks with the updated tags.</p>',
    ),
  ),
  'loadBalancers?': type(LoadBalancersSchema).and(
    type('unknown').describe(
      '<p>A list of Elastic Load Balancing load balancer objects. It contains the load balancer name, the container name, and the container port to access from the load balancer. The container name is as it appears in a container definition.</p> <p>When you add, update, or remove a load balancer configuration, Amazon ECS starts new tasks with the updated Elastic Load Balancing configuration, and then stops the old tasks when the new tasks are running.</p> <p>For services that use rolling updates, you can add, update, or remove Elastic Load Balancing target groups. You can update from a single target group to multiple target groups and from multiple target groups to a single target group.</p> <p>For services that use blue/green deployments, you can update Elastic Load Balancing target groups by using <code> <a href="https://docs.aws.amazon.com/codedeploy/latest/APIReference/API_CreateDeployment.html">CreateDeployment</a> </code> through CodeDeploy. Note that multiple target groups are not supported for blue/green deployments. For more information see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/register-multiple-targetgroups.html">Register multiple target groups with a service</a> in the <i>Amazon Elastic Container Service Developer Guide</i>. </p> <p>For services that use the external deployment controller, you can add, update, or remove load balancers by using <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_CreateTaskSet.html">CreateTaskSet</a>. Note that multiple target groups are not supported for external deployments. For more information see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/register-multiple-targetgroups.html">Register multiple target groups with a service</a> in the <i>Amazon Elastic Container Service Developer Guide</i>. </p> <p>You can remove existing <code>loadBalancers</code> by passing an empty list.</p>',
    ),
  ),
  'propagateTags?': type(PropagateTagsSchema).and(
    type('unknown').describe(
      "<p>Determines whether to propagate the tags from the task definition or the service to the task. If no value is specified, the tags aren't propagated.</p> <p>Only tasks launched after the update will reflect the update. To update the tags on all tasks, set <code>forceNewDeployment</code> to <code>true</code>, so that Amazon ECS starts new tasks with the updated tags.</p>",
    ),
  ),
  'serviceRegistries?': type(ServiceRegistriesSchema).and(
    type('unknown').describe(
      '<p>The details for the service discovery registries to assign to this service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-discovery.html">Service Discovery</a>.</p> <p>When you add, update, or remove the service registries configuration, Amazon ECS starts new tasks with the updated service registries configuration, and then stops the old tasks when the new tasks are running.</p> <p>You can remove existing <code>serviceRegistries</code> by passing an empty list.</p>',
    ),
  ),
  'serviceConnectConfiguration?': type(ServiceConnectConfigurationSchema).and(
    type('unknown').describe(
      '<p>The configuration for this service to discover and connect to services, and be discovered by, and connected from, other services within a namespace.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    ),
  ),
})

export type UpdateServiceRequest = typeof UpdateServiceRequestSchema.infer

export const UpdateServicePrimaryTaskSetResponseSchema = type({
  'taskSet?': type(TaskSetSchema).and(type('unknown').describe('The details about the task set.')),
})

export type UpdateServicePrimaryTaskSetResponse =
  typeof UpdateServicePrimaryTaskSetResponseSchema.infer

export const UpdateServicePrimaryTaskSetRequestSchema = type({
  cluster: type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service that the task set exists in.',
    ),
  ),
  service: type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the service that the task set exists in.',
    ),
  ),
  primaryTaskSet: type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the task set to set as the primary task set in the deployment.',
    ),
  ),
})

export type UpdateServicePrimaryTaskSetRequest =
  typeof UpdateServicePrimaryTaskSetRequestSchema.infer

export const UpdateTaskProtectionResponseSchema = type({
  'protectedTasks?': type(ProtectedTasksSchema).and(
    type('unknown').describe(
      '<p>A list of tasks with the following information.</p> <ul> <li> <p> <code>taskArn</code>: The task ARN.</p> </li> <li> <p> <code>protectionEnabled</code>: The protection status of the task. If scale-in protection is turned on for a task, the value is <code>true</code>. Otherwise, it is <code>false</code>.</p> </li> <li> <p> <code>expirationDate</code>: The epoch time when protection for the task will expire.</p> </li> </ul>',
    ),
  ),
  'failures?': type(FailuresSchema).and(
    type('unknown').describe('Any failures associated with the call.'),
  ),
})

export type UpdateTaskProtectionResponse = typeof UpdateTaskProtectionResponseSchema.infer

export const UpdateTaskProtectionRequestSchema = type({
  cluster: type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service that the task sets exist in.',
    ),
  ),
  tasks: type(StringListSchema).and(
    type('unknown').describe('A list of up to 10 task IDs or full ARN entries.'),
  ),
  protectionEnabled: type(BooleanSchema).and(
    type('unknown').describe(
      'Specify <code>true</code> to mark a task for protection and <code>false</code> to unset protection, making it eligible for termination.',
    ),
  ),
  'expiresInMinutes?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      '<p>If you set <code>protectionEnabled</code> to <code>true</code>, you can specify the duration for task protection in minutes. You can specify a value from 1 minute to up to 2,880 minutes (48 hours). During this time, your task will not be terminated by scale-in events from Service Auto Scaling or deployments. After this time period lapses, <code>protectionEnabled</code> will be reset to <code>false</code>.</p> <p>If you don’t specify the time, then the task is automatically protected for 120 minutes (2 hours).</p>',
    ),
  ),
})

export type UpdateTaskProtectionRequest = typeof UpdateTaskProtectionRequestSchema.infer

export const UpdateTaskSetResponseSchema = type({
  'taskSet?': type(TaskSetSchema).and(type('unknown').describe('Details about the task set.')),
})

export type UpdateTaskSetResponse = typeof UpdateTaskSetResponseSchema.infer

export const UpdateTaskSetRequestSchema = type({
  cluster: type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service that the task set is found in.',
    ),
  ),
  service: type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the service that the task set is found in.',
    ),
  ),
  taskSet: type(StringSchema).and(
    type('unknown').describe(
      'The short name or full Amazon Resource Name (ARN) of the task set to update.',
    ),
  ),
  scale: type(ScaleSchema).and(
    type('unknown').describe(
      'A floating-point percentage of the desired number of tasks to place and keep running in the task set.',
    ),
  ),
})

export type UpdateTaskSetRequest = typeof UpdateTaskSetRequestSchema.infer

export const ProxyConfigurationPropertiesSchema = type(KeyValuePairSchema).array()

export type ProxyConfigurationProperties = typeof ProxyConfigurationPropertiesSchema.infer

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

export const postXAmzTargetAmazonEC2ContainerServiceV20141113CreateCapacityProviderHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.CreateCapacityProvider'",
      })['~standard'],
    },
    json: { '~standard': CreateCapacityProviderRequestSchema['~standard'] },
    response: { '~standard': CreateCapacityProviderResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113CreateClusterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonEC2ContainerServiceV20141113.CreateCluster'",
    })['~standard'],
  },
  json: { '~standard': CreateClusterRequestSchema['~standard'] },
  response: { '~standard': CreateClusterResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonEC2ContainerServiceV20141113CreateServiceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonEC2ContainerServiceV20141113.CreateService'",
    })['~standard'],
  },
  json: { '~standard': CreateServiceRequestSchema['~standard'] },
  response: { '~standard': CreateServiceResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonEC2ContainerServiceV20141113CreateTaskSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonEC2ContainerServiceV20141113.CreateTaskSet'",
    })['~standard'],
  },
  json: { '~standard': CreateTaskSetRequestSchema['~standard'] },
  response: { '~standard': CreateTaskSetResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteAccountSettingHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.DeleteAccountSetting'",
      })['~standard'],
    },
    json: { '~standard': DeleteAccountSettingRequestSchema['~standard'] },
    response: { '~standard': DeleteAccountSettingResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteAttributesHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.DeleteAttributes'",
      })['~standard'],
    },
    json: { '~standard': DeleteAttributesRequestSchema['~standard'] },
    response: { '~standard': DeleteAttributesResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteCapacityProviderHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.DeleteCapacityProvider'",
      })['~standard'],
    },
    json: { '~standard': DeleteCapacityProviderRequestSchema['~standard'] },
    response: { '~standard': DeleteCapacityProviderResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteClusterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonEC2ContainerServiceV20141113.DeleteCluster'",
    })['~standard'],
  },
  json: { '~standard': DeleteClusterRequestSchema['~standard'] },
  response: { '~standard': DeleteClusterResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteServiceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonEC2ContainerServiceV20141113.DeleteService'",
    })['~standard'],
  },
  json: { '~standard': DeleteServiceRequestSchema['~standard'] },
  response: { '~standard': DeleteServiceResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteTaskDefinitionsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.DeleteTaskDefinitions'",
      })['~standard'],
    },
    json: { '~standard': DeleteTaskDefinitionsRequestSchema['~standard'] },
    response: { '~standard': DeleteTaskDefinitionsResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteTaskSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonEC2ContainerServiceV20141113.DeleteTaskSet'",
    })['~standard'],
  },
  json: { '~standard': DeleteTaskSetRequestSchema['~standard'] },
  response: { '~standard': DeleteTaskSetResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DeregisterContainerInstanceHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.DeregisterContainerInstance'",
      })['~standard'],
    },
    json: { '~standard': DeregisterContainerInstanceRequestSchema['~standard'] },
    response: { '~standard': DeregisterContainerInstanceResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DeregisterTaskDefinitionHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.DeregisterTaskDefinition'",
      })['~standard'],
    },
    json: { '~standard': DeregisterTaskDefinitionRequestSchema['~standard'] },
    response: { '~standard': DeregisterTaskDefinitionResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeCapacityProvidersHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.DescribeCapacityProviders'",
      })['~standard'],
    },
    json: { '~standard': DescribeCapacityProvidersRequestSchema['~standard'] },
    response: { '~standard': DescribeCapacityProvidersResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeClustersHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.DescribeClusters'",
      })['~standard'],
    },
    json: { '~standard': DescribeClustersRequestSchema['~standard'] },
    response: { '~standard': DescribeClustersResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeContainerInstancesHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.DescribeContainerInstances'",
      })['~standard'],
    },
    json: { '~standard': DescribeContainerInstancesRequestSchema['~standard'] },
    response: { '~standard': DescribeContainerInstancesResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeServicesHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.DescribeServices'",
      })['~standard'],
    },
    json: { '~standard': DescribeServicesRequestSchema['~standard'] },
    response: { '~standard': DescribeServicesResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeTaskDefinitionHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.DescribeTaskDefinition'",
      })['~standard'],
    },
    json: { '~standard': DescribeTaskDefinitionRequestSchema['~standard'] },
    response: { '~standard': DescribeTaskDefinitionResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeTaskSetsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.DescribeTaskSets'",
      })['~standard'],
    },
    json: { '~standard': DescribeTaskSetsRequestSchema['~standard'] },
    response: { '~standard': DescribeTaskSetsResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeTasksHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonEC2ContainerServiceV20141113.DescribeTasks'",
    })['~standard'],
  },
  json: { '~standard': DescribeTasksRequestSchema['~standard'] },
  response: { '~standard': DescribeTasksResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DiscoverPollEndpointHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.DiscoverPollEndpoint'",
      })['~standard'],
    },
    json: { '~standard': DiscoverPollEndpointRequestSchema['~standard'] },
    response: { '~standard': DiscoverPollEndpointResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113ExecuteCommandHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonEC2ContainerServiceV20141113.ExecuteCommand'",
    })['~standard'],
  },
  json: { '~standard': ExecuteCommandRequestSchema['~standard'] },
  response: { '~standard': ExecuteCommandResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonEC2ContainerServiceV20141113GetTaskProtectionHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.GetTaskProtection'",
      })['~standard'],
    },
    json: { '~standard': GetTaskProtectionRequestSchema['~standard'] },
    response: { '~standard': GetTaskProtectionResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113ListAccountSettingsHandler =
  defineHandler({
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
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.ListAccountSettings'",
      })['~standard'],
    },
    json: { '~standard': ListAccountSettingsRequestSchema['~standard'] },
    response: { '~standard': ListAccountSettingsResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113ListAttributesHandler = defineHandler({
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
      'x-amz-target': "'AmazonEC2ContainerServiceV20141113.ListAttributes'",
    })['~standard'],
  },
  json: { '~standard': ListAttributesRequestSchema['~standard'] },
  response: { '~standard': ListAttributesResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonEC2ContainerServiceV20141113ListClustersHandler = defineHandler({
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
      'x-amz-target': "'AmazonEC2ContainerServiceV20141113.ListClusters'",
    })['~standard'],
  },
  json: { '~standard': ListClustersRequestSchema['~standard'] },
  response: { '~standard': ListClustersResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonEC2ContainerServiceV20141113ListContainerInstancesHandler =
  defineHandler({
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
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.ListContainerInstances'",
      })['~standard'],
    },
    json: { '~standard': ListContainerInstancesRequestSchema['~standard'] },
    response: { '~standard': ListContainerInstancesResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113ListServicesHandler = defineHandler({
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
      'x-amz-target': "'AmazonEC2ContainerServiceV20141113.ListServices'",
    })['~standard'],
  },
  json: { '~standard': ListServicesRequestSchema['~standard'] },
  response: { '~standard': ListServicesResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonEC2ContainerServiceV20141113ListServicesByNamespaceHandler =
  defineHandler({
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
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.ListServicesByNamespace'",
      })['~standard'],
    },
    json: { '~standard': ListServicesByNamespaceRequestSchema['~standard'] },
    response: { '~standard': ListServicesByNamespaceResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113ListTagsForResourceHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.ListTagsForResource'",
      })['~standard'],
    },
    json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
    response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113ListTaskDefinitionFamiliesHandler =
  defineHandler({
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
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.ListTaskDefinitionFamilies'",
      })['~standard'],
    },
    json: { '~standard': ListTaskDefinitionFamiliesRequestSchema['~standard'] },
    response: { '~standard': ListTaskDefinitionFamiliesResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113ListTaskDefinitionsHandler =
  defineHandler({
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
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.ListTaskDefinitions'",
      })['~standard'],
    },
    json: { '~standard': ListTaskDefinitionsRequestSchema['~standard'] },
    response: { '~standard': ListTaskDefinitionsResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113ListTasksHandler = defineHandler({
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
      'x-amz-target': "'AmazonEC2ContainerServiceV20141113.ListTasks'",
    })['~standard'],
  },
  json: { '~standard': ListTasksRequestSchema['~standard'] },
  response: { '~standard': ListTasksResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonEC2ContainerServiceV20141113PutAccountSettingHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.PutAccountSetting'",
      })['~standard'],
    },
    json: { '~standard': PutAccountSettingRequestSchema['~standard'] },
    response: { '~standard': PutAccountSettingResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113PutAccountSettingDefaultHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.PutAccountSettingDefault'",
      })['~standard'],
    },
    json: { '~standard': PutAccountSettingDefaultRequestSchema['~standard'] },
    response: { '~standard': PutAccountSettingDefaultResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113PutAttributesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonEC2ContainerServiceV20141113.PutAttributes'",
    })['~standard'],
  },
  json: { '~standard': PutAttributesRequestSchema['~standard'] },
  response: { '~standard': PutAttributesResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonEC2ContainerServiceV20141113PutClusterCapacityProvidersHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.PutClusterCapacityProviders'",
      })['~standard'],
    },
    json: { '~standard': PutClusterCapacityProvidersRequestSchema['~standard'] },
    response: { '~standard': PutClusterCapacityProvidersResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113RegisterContainerInstanceHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.RegisterContainerInstance'",
      })['~standard'],
    },
    json: { '~standard': RegisterContainerInstanceRequestSchema['~standard'] },
    response: { '~standard': RegisterContainerInstanceResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113RegisterTaskDefinitionHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.RegisterTaskDefinition'",
      })['~standard'],
    },
    json: { '~standard': RegisterTaskDefinitionRequestSchema['~standard'] },
    response: { '~standard': RegisterTaskDefinitionResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113RunTaskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonEC2ContainerServiceV20141113.RunTask'",
    })['~standard'],
  },
  json: { '~standard': RunTaskRequestSchema['~standard'] },
  response: { '~standard': RunTaskResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonEC2ContainerServiceV20141113StartTaskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonEC2ContainerServiceV20141113.StartTask'",
    })['~standard'],
  },
  json: { '~standard': StartTaskRequestSchema['~standard'] },
  response: { '~standard': StartTaskResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonEC2ContainerServiceV20141113StopTaskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonEC2ContainerServiceV20141113.StopTask'",
    })['~standard'],
  },
  json: { '~standard': StopTaskRequestSchema['~standard'] },
  response: { '~standard': StopTaskResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonEC2ContainerServiceV20141113SubmitAttachmentStateChangesHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.SubmitAttachmentStateChanges'",
      })['~standard'],
    },
    json: { '~standard': SubmitAttachmentStateChangesRequestSchema['~standard'] },
    response: { '~standard': SubmitAttachmentStateChangesResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113SubmitContainerStateChangeHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.SubmitContainerStateChange'",
      })['~standard'],
    },
    json: { '~standard': SubmitContainerStateChangeRequestSchema['~standard'] },
    response: { '~standard': SubmitContainerStateChangeResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113SubmitTaskStateChangeHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.SubmitTaskStateChange'",
      })['~standard'],
    },
    json: { '~standard': SubmitTaskStateChangeRequestSchema['~standard'] },
    response: { '~standard': SubmitTaskStateChangeResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113TagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonEC2ContainerServiceV20141113.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonEC2ContainerServiceV20141113UntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonEC2ContainerServiceV20141113.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateCapacityProviderHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.UpdateCapacityProvider'",
      })['~standard'],
    },
    json: { '~standard': UpdateCapacityProviderRequestSchema['~standard'] },
    response: { '~standard': UpdateCapacityProviderResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateClusterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonEC2ContainerServiceV20141113.UpdateCluster'",
    })['~standard'],
  },
  json: { '~standard': UpdateClusterRequestSchema['~standard'] },
  response: { '~standard': UpdateClusterResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateClusterSettingsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.UpdateClusterSettings'",
      })['~standard'],
    },
    json: { '~standard': UpdateClusterSettingsRequestSchema['~standard'] },
    response: { '~standard': UpdateClusterSettingsResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateContainerAgentHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.UpdateContainerAgent'",
      })['~standard'],
    },
    json: { '~standard': UpdateContainerAgentRequestSchema['~standard'] },
    response: { '~standard': UpdateContainerAgentResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateContainerInstancesStateHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.UpdateContainerInstancesState'",
      })['~standard'],
    },
    json: { '~standard': UpdateContainerInstancesStateRequestSchema['~standard'] },
    response: { '~standard': UpdateContainerInstancesStateResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateServiceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonEC2ContainerServiceV20141113.UpdateService'",
    })['~standard'],
  },
  json: { '~standard': UpdateServiceRequestSchema['~standard'] },
  response: { '~standard': UpdateServiceResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateServicePrimaryTaskSetHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.UpdateServicePrimaryTaskSet'",
      })['~standard'],
    },
    json: { '~standard': UpdateServicePrimaryTaskSetRequestSchema['~standard'] },
    response: { '~standard': UpdateServicePrimaryTaskSetResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateTaskProtectionHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.UpdateTaskProtection'",
      })['~standard'],
    },
    json: { '~standard': UpdateTaskProtectionRequestSchema['~standard'] },
    response: { '~standard': UpdateTaskProtectionResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateTaskSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonEC2ContainerServiceV20141113.UpdateTaskSet'",
    })['~standard'],
  },
  json: { '~standard': UpdateTaskSetRequestSchema['~standard'] },
  response: { '~standard': UpdateTaskSetResponseSchema['~standard'] },
})
