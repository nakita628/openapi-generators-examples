import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ScalingPlanVersionSchema = type('number.integer')

export type ScalingPlanVersion = typeof ScalingPlanVersionSchema.infer

export const CreateScalingPlanResponseSchema = type({
  ScalingPlanVersion: type(ScalingPlanVersionSchema).and(
    type('unknown').describe(
      'The version number of the scaling plan. This value is always <code>1</code>. Currently, you cannot have multiple scaling plan versions.',
    ),
  ),
})

export type CreateScalingPlanResponse = typeof CreateScalingPlanResponseSchema.infer

export const ScalingPlanNameSchema = type('string')
  .and(/[\p{Print}&&[^|:\/]]+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ScalingPlanName = typeof ScalingPlanNameSchema.infer

export const XmlStringSchema = type('string')

export type XmlString = typeof XmlStringSchema.infer

export const XmlStringMaxLen128Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type XmlStringMaxLen128 = typeof XmlStringMaxLen128Schema.infer

export const XmlStringMaxLen256Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type XmlStringMaxLen256 = typeof XmlStringMaxLen256Schema.infer

export const TagValuesSchema = type(XmlStringMaxLen256Schema).array()

export type TagValues = typeof TagValuesSchema.infer

export const TagFilterSchema = type({
  'Key?': type(XmlStringMaxLen128Schema).and(type('unknown').describe('The tag key.')),
  'Values?': type(TagValuesSchema).and(type('unknown').describe('The tag values (0 to 20).')),
}).describe('Represents a tag.')

export type TagFilter = typeof TagFilterSchema.infer

export const TagFiltersSchema = type(TagFilterSchema).array()

export type TagFilters = typeof TagFiltersSchema.infer

export const ApplicationSourceSchema = type({
  'CloudFormationStackARN?': type(XmlStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of a AWS CloudFormation stack.'),
  ),
  'TagFilters?': type(TagFiltersSchema).and(type('unknown').describe('A set of tags (up to 50).')),
}).describe('Represents an application source.')

export type ApplicationSource = typeof ApplicationSourceSchema.infer

export const ServiceNamespaceSchema = type("'autoscaling' | 'ecs' | 'ec2' | 'rds' | 'dynamodb'")

export type ServiceNamespace = typeof ServiceNamespaceSchema.infer

export const ResourceIdMaxLen1600Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type ResourceIdMaxLen1600 = typeof ResourceIdMaxLen1600Schema.infer

export const ScalableDimensionSchema = type(
  "'autoscaling:autoScalingGroup:DesiredCapacity' | 'ecs:service:DesiredCount' | 'ec2:spot-fleet-request:TargetCapacity' | 'rds:cluster:ReadReplicaCount' | 'dynamodb:table:ReadCapacityUnits' | 'dynamodb:table:WriteCapacityUnits' | 'dynamodb:index:ReadCapacityUnits' | 'dynamodb:index:WriteCapacityUnits'",
)

export type ScalableDimension = typeof ScalableDimensionSchema.infer

export const ResourceCapacitySchema = type('number.integer')

export type ResourceCapacity = typeof ResourceCapacitySchema.infer

export const ScalingMetricTypeSchema = type(
  "'ASGAverageCPUUtilization' | 'ASGAverageNetworkIn' | 'ASGAverageNetworkOut' | 'DynamoDBReadCapacityUtilization' | 'DynamoDBWriteCapacityUtilization' | 'ECSServiceAverageCPUUtilization' | 'ECSServiceAverageMemoryUtilization' | 'ALBRequestCountPerTarget' | 'RDSReaderAverageCPUUtilization' | 'RDSReaderAverageDatabaseConnections' | 'EC2SpotFleetRequestAverageCPUUtilization' | 'EC2SpotFleetRequestAverageNetworkIn' | 'EC2SpotFleetRequestAverageNetworkOut'",
)

export type ScalingMetricType = typeof ScalingMetricTypeSchema.infer

export const ResourceLabelSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1023 || ctx.mustBe('at most 1023 characters'))

export type ResourceLabel = typeof ResourceLabelSchema.infer

export const PredefinedScalingMetricSpecificationSchema = type({
  PredefinedScalingMetricType: type(ScalingMetricTypeSchema).and(
    type('unknown').describe(
      'The metric type. The <code>ALBRequestCountPerTarget</code> metric type applies only to Auto Scaling groups, Spot Fleet requests, and ECS services.',
    ),
  ),
  'ResourceLabel?': type(ResourceLabelSchema).and(
    type('unknown').describe(
      '<p>Identifies the resource associated with the metric type. You can\'t specify a resource label unless the metric type is <code>ALBRequestCountPerTarget</code> and there is a target group for an Application Load Balancer attached to the Auto Scaling group, Spot Fleet request, or ECS service.</p> <p>You create the resource label by appending the final portion of the load balancer ARN and the final portion of the target group ARN into a single value, separated by a forward slash (/). The format is app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt;/targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt;, where:</p> <ul> <li> <p>app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt; is the final portion of the load balancer ARN</p> </li> <li> <p>targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt; is the final portion of the target group ARN.</p> </li> </ul> <p>This is an example: app/EC2Co-EcsEl-1TKLTMITMM0EO/f37c06a68c1748aa/targetgroup/EC2Co-Defau-LDNM7Q3ZH1ZN/6d4ea56ca2d6a18d.</p> <p>To find the ARN for an Application Load Balancer, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operation. To find the ARN for the target group, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.</p>',
    ),
  ),
}).describe(
  'Represents a predefined metric that can be used for dynamic scaling as part of a target tracking scaling policy.',
)

export type PredefinedScalingMetricSpecification =
  typeof PredefinedScalingMetricSpecificationSchema.infer

export const MetricNameSchema = type('string')

export type MetricName = typeof MetricNameSchema.infer

export const MetricNamespaceSchema = type('string')

export type MetricNamespace = typeof MetricNamespaceSchema.infer

export const MetricDimensionNameSchema = type('string')

export type MetricDimensionName = typeof MetricDimensionNameSchema.infer

export const MetricDimensionValueSchema = type('string')

export type MetricDimensionValue = typeof MetricDimensionValueSchema.infer

export const MetricDimensionSchema = type({
  Name: type(MetricDimensionNameSchema).and(type('unknown').describe('The name of the dimension.')),
  Value: type(MetricDimensionValueSchema).and(
    type('unknown').describe('The value of the dimension.'),
  ),
}).describe('Represents a dimension for a customized metric.')

export type MetricDimension = typeof MetricDimensionSchema.infer

export const MetricDimensionsSchema = type(MetricDimensionSchema).array()

export type MetricDimensions = typeof MetricDimensionsSchema.infer

export const MetricStatisticSchema = type(
  "'Average' | 'Minimum' | 'Maximum' | 'SampleCount' | 'Sum'",
)

export type MetricStatistic = typeof MetricStatisticSchema.infer

export const MetricUnitSchema = type('string')

export type MetricUnit = typeof MetricUnitSchema.infer

export const CustomizedScalingMetricSpecificationSchema = type({
  MetricName: type(MetricNameSchema).and(type('unknown').describe('The name of the metric.')),
  Namespace: type(MetricNamespaceSchema).and(
    type('unknown').describe('The namespace of the metric.'),
  ),
  'Dimensions?': type(MetricDimensionsSchema).and(
    type('unknown').describe(
      '<p>The dimensions of the metric.</p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your customized scaling metric specification.</p>',
    ),
  ),
  Statistic: type(MetricStatisticSchema).and(
    type('unknown').describe('The statistic of the metric.'),
  ),
  'Unit?': type(MetricUnitSchema).and(type('unknown').describe('The unit of the metric. ')),
}).describe(
  '<p>Represents a CloudWatch metric of your choosing that can be used for dynamic scaling as part of a target tracking scaling policy. </p> <p>To create your customized scaling metric specification:</p> <ul> <li> <p>Add values for each required parameter from CloudWatch. You can use an existing metric, or a new metric that you create. To use your own metric, you must first publish the metric to CloudWatch. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html">Publish Custom Metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </li> <li> <p>Choose a metric that changes proportionally with capacity. The value of the metric should increase or decrease in inverse proportion to the number of capacity units. That is, the value of the metric should decrease when capacity increases. </p> </li> </ul> <p>For information about terminology, available metrics, or how to publish new metrics, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch Concepts</a> in the <i>Amazon CloudWatch User Guide</i>. </p>',
)

export type CustomizedScalingMetricSpecification =
  typeof CustomizedScalingMetricSpecificationSchema.infer

export const MetricScaleSchema = type('number')

export type MetricScale = typeof MetricScaleSchema.infer

export const DisableScaleInSchema = type('boolean')

export type DisableScaleIn = typeof DisableScaleInSchema.infer

export const CooldownSchema = type('number.integer')

export type Cooldown = typeof CooldownSchema.infer

export const TargetTrackingConfigurationSchema = type({
  'PredefinedScalingMetricSpecification?': type(PredefinedScalingMetricSpecificationSchema).and(
    type('unknown').describe(
      'A predefined metric. You can specify either a predefined metric or a customized metric.',
    ),
  ),
  'CustomizedScalingMetricSpecification?': type(CustomizedScalingMetricSpecificationSchema).and(
    type('unknown').describe(
      'A customized metric. You can specify either a predefined metric or a customized metric. ',
    ),
  ),
  TargetValue: type(MetricScaleSchema).and(
    type('unknown').describe(
      "The target value for the metric. Although this property accepts numbers of type Double, it won't accept values that are either too small or too large. Values must be in the range of -2^360 to 2^360.",
    ),
  ),
  'DisableScaleIn?': type(DisableScaleInSchema).and(
    type('unknown').describe(
      "<p>Indicates whether scale in by the target tracking scaling policy is disabled. If the value is <code>true</code>, scale in is disabled and the target tracking scaling policy doesn't remove capacity from the scalable resource. Otherwise, scale in is enabled and the target tracking scaling policy can remove capacity from the scalable resource. </p> <p>The default value is <code>false</code>.</p>",
    ),
  ),
  'ScaleOutCooldown?': type(CooldownSchema).and(
    type('unknown').describe(
      "<p>The amount of time, in seconds, to wait for a previous scale-out activity to take effect. This property is not used if the scalable resource is an Auto Scaling group.</p> <p>With the <i>scale-out cooldown period</i>, the intention is to continuously (but not excessively) scale out. After Auto Scaling successfully scales out using a target tracking scaling policy, it starts to calculate the cooldown time. The scaling policy won't increase the desired capacity again unless either a larger scale out is triggered or the cooldown period ends.</p>",
    ),
  ),
  'ScaleInCooldown?': type(CooldownSchema).and(
    type('unknown').describe(
      "<p>The amount of time, in seconds, after a scale-in activity completes before another scale-in activity can start. This property is not used if the scalable resource is an Auto Scaling group.</p> <p>With the <i>scale-in cooldown period</i>, the intention is to scale in conservatively to protect your application’s availability, so scale-in activities are blocked until the cooldown period has expired. However, if another alarm triggers a scale-out activity during the scale-in cooldown period, Auto Scaling scales out the target immediately. In this case, the scale-in cooldown period stops and doesn't complete.</p>",
    ),
  ),
  'EstimatedInstanceWarmup?': type(CooldownSchema).and(
    type('unknown').describe(
      'The estimated time, in seconds, until a newly launched instance can contribute to the CloudWatch metrics. This value is used only if the resource is an Auto Scaling group.',
    ),
  ),
}).describe(
  'Describes a target tracking configuration to use with AWS Auto Scaling. Used with <a>ScalingInstruction</a> and <a>ScalingPolicy</a>.',
)

export type TargetTrackingConfiguration = typeof TargetTrackingConfigurationSchema.infer

export const TargetTrackingConfigurationsSchema = type(TargetTrackingConfigurationSchema).array()

export type TargetTrackingConfigurations = typeof TargetTrackingConfigurationsSchema.infer

export const LoadMetricTypeSchema = type(
  "'ASGTotalCPUUtilization' | 'ASGTotalNetworkIn' | 'ASGTotalNetworkOut' | 'ALBTargetGroupRequestCount'",
)

export type LoadMetricType = typeof LoadMetricTypeSchema.infer

export const PredefinedLoadMetricSpecificationSchema = type({
  PredefinedLoadMetricType: type(LoadMetricTypeSchema).and(
    type('unknown').describe('The metric type.'),
  ),
  'ResourceLabel?': type(ResourceLabelSchema).and(
    type('unknown').describe(
      '<p>Identifies the resource associated with the metric type. You can\'t specify a resource label unless the metric type is <code>ALBTargetGroupRequestCount</code> and there is a target group for an Application Load Balancer attached to the Auto Scaling group.</p> <p>You create the resource label by appending the final portion of the load balancer ARN and the final portion of the target group ARN into a single value, separated by a forward slash (/). The format is app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt;/targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt;, where:</p> <ul> <li> <p>app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt; is the final portion of the load balancer ARN</p> </li> <li> <p>targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt; is the final portion of the target group ARN.</p> </li> </ul> <p>This is an example: app/EC2Co-EcsEl-1TKLTMITMM0EO/f37c06a68c1748aa/targetgroup/EC2Co-Defau-LDNM7Q3ZH1ZN/6d4ea56ca2d6a18d.</p> <p>To find the ARN for an Application Load Balancer, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operation. To find the ARN for the target group, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.</p>',
    ),
  ),
}).describe(
  '<p>Represents a predefined metric that can be used for predictive scaling.</p> <p>After creating your scaling plan, you can use the AWS Auto Scaling console to visualize forecasts for the specified metric. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/userguide/gs-create-scaling-plan.html#gs-view-resource">View Scaling Information for a Resource</a> in the <i>AWS Auto Scaling User Guide</i>.</p>',
)

export type PredefinedLoadMetricSpecification = typeof PredefinedLoadMetricSpecificationSchema.infer

export const CustomizedLoadMetricSpecificationSchema = type({
  MetricName: type(MetricNameSchema).and(type('unknown').describe('The name of the metric.')),
  Namespace: type(MetricNamespaceSchema).and(
    type('unknown').describe('The namespace of the metric.'),
  ),
  'Dimensions?': type(MetricDimensionsSchema).and(
    type('unknown').describe(
      '<p>The dimensions of the metric.</p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your customized load metric specification.</p>',
    ),
  ),
  Statistic: type(MetricStatisticSchema).and(
    type('unknown').describe(
      'The statistic of the metric. The only valid value is <code>Sum</code>.',
    ),
  ),
  'Unit?': type(MetricUnitSchema).and(type('unknown').describe('The unit of the metric.')),
}).describe(
  '<p>Represents a CloudWatch metric of your choosing that can be used for predictive scaling. </p> <p>For predictive scaling to work with a customized load metric specification, AWS Auto Scaling needs access to the <code>Sum</code> and <code>Average</code> statistics that CloudWatch computes from metric data.</p> <p>When you choose a load metric, make sure that the required <code>Sum</code> and <code>Average</code> statistics for your metric are available in CloudWatch and that they provide relevant data for predictive scaling. The <code>Sum</code> statistic must represent the total load on the resource, and the <code>Average</code> statistic must represent the average load per capacity unit of the resource. For example, there is a metric that counts the number of requests processed by your Auto Scaling group. If the <code>Sum</code> statistic represents the total request count processed by the group, then the <code>Average</code> statistic for the specified metric must represent the average request count processed by each instance of the group. </p> <p>If you publish your own metrics, you can aggregate the data points at a given interval and then publish the aggregated data points to CloudWatch. Before AWS Auto Scaling generates the forecast, it sums up all the metric data points that occurred within each hour to match the granularity period that is used in the forecast (60 minutes).</p> <p>For information about terminology, available metrics, or how to publish new metrics, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch Concepts</a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>After creating your scaling plan, you can use the AWS Auto Scaling console to visualize forecasts for the specified metric. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/userguide/gs-create-scaling-plan.html#gs-view-resource">View Scaling Information for a Resource</a> in the <i>AWS Auto Scaling User Guide</i>.</p>',
)

export type CustomizedLoadMetricSpecification = typeof CustomizedLoadMetricSpecificationSchema.infer

export const ScheduledActionBufferTimeSchema = type('number.integer >= 0')

export type ScheduledActionBufferTime = typeof ScheduledActionBufferTimeSchema.infer

export const PredictiveScalingMaxCapacityBehaviorSchema = type(
  "'SetForecastCapacityToMaxCapacity' | 'SetMaxCapacityToForecastCapacity' | 'SetMaxCapacityAboveForecastCapacity'",
)

export type PredictiveScalingMaxCapacityBehavior =
  typeof PredictiveScalingMaxCapacityBehaviorSchema.infer

export const PredictiveScalingModeSchema = type("'ForecastAndScale' | 'ForecastOnly'")

export type PredictiveScalingMode = typeof PredictiveScalingModeSchema.infer

export const ScalingPolicyUpdateBehaviorSchema = type(
  "'KeepExternalPolicies' | 'ReplaceExternalPolicies'",
)

export type ScalingPolicyUpdateBehavior = typeof ScalingPolicyUpdateBehaviorSchema.infer

export const DisableDynamicScalingSchema = type('boolean')

export type DisableDynamicScaling = typeof DisableDynamicScalingSchema.infer

export const ScalingInstructionSchema = type({
  ServiceNamespace: type(ServiceNamespaceSchema).and(
    type('unknown').describe('The namespace of the AWS service.'),
  ),
  ResourceId: type(ResourceIdMaxLen1600Schema).and(
    type('unknown').describe(
      '<p>The ID of the resource. This string consists of the resource type and unique identifier.</p> <ul> <li> <p>Auto Scaling group - The resource type is <code>autoScalingGroup</code> and the unique identifier is the name of the Auto Scaling group. Example: <code>autoScalingGroup/my-asg</code>.</p> </li> <li> <p>ECS service - The resource type is <code>service</code> and the unique identifier is the cluster name and service name. Example: <code>service/default/sample-webapp</code>.</p> </li> <li> <p>Spot Fleet request - The resource type is <code>spot-fleet-request</code> and the unique identifier is the Spot Fleet request ID. Example: <code>spot-fleet-request/sfr-73fbd2ce-aa30-494c-8788-1cee4EXAMPLE</code>.</p> </li> <li> <p>DynamoDB table - The resource type is <code>table</code> and the unique identifier is the resource ID. Example: <code>table/my-table</code>.</p> </li> <li> <p>DynamoDB global secondary index - The resource type is <code>index</code> and the unique identifier is the resource ID. Example: <code>table/my-table/index/my-table-index</code>.</p> </li> <li> <p>Aurora DB cluster - The resource type is <code>cluster</code> and the unique identifier is the cluster name. Example: <code>cluster:my-db-cluster</code>.</p> </li> </ul>',
    ),
  ),
  ScalableDimension: type(ScalableDimensionSchema).and(
    type('unknown').describe(
      '<p>The scalable dimension associated with the resource.</p> <ul> <li> <p> <code>autoscaling:autoScalingGroup:DesiredCapacity</code> - The desired capacity of an Auto Scaling group.</p> </li> <li> <p> <code>ecs:service:DesiredCount</code> - The desired task count of an ECS service.</p> </li> <li> <p> <code>ec2:spot-fleet-request:TargetCapacity</code> - The target capacity of a Spot Fleet request.</p> </li> <li> <p> <code>dynamodb:table:ReadCapacityUnits</code> - The provisioned read capacity for a DynamoDB table.</p> </li> <li> <p> <code>dynamodb:table:WriteCapacityUnits</code> - The provisioned write capacity for a DynamoDB table.</p> </li> <li> <p> <code>dynamodb:index:ReadCapacityUnits</code> - The provisioned read capacity for a DynamoDB global secondary index.</p> </li> <li> <p> <code>dynamodb:index:WriteCapacityUnits</code> - The provisioned write capacity for a DynamoDB global secondary index.</p> </li> <li> <p> <code>rds:cluster:ReadReplicaCount</code> - The count of Aurora Replicas in an Aurora DB cluster. Available for Aurora MySQL-compatible edition and Aurora PostgreSQL-compatible edition.</p> </li> </ul>',
    ),
  ),
  MinCapacity: type(ResourceCapacitySchema).and(
    type('unknown').describe('The minimum capacity of the resource. '),
  ),
  MaxCapacity: type(ResourceCapacitySchema).and(
    type('unknown').describe(
      'The maximum capacity of the resource. The exception to this upper limit is if you specify a non-default setting for <b>PredictiveScalingMaxCapacityBehavior</b>. ',
    ),
  ),
  TargetTrackingConfigurations: type(TargetTrackingConfigurationsSchema).and(
    type('unknown').describe(
      'The target tracking configurations (up to 10). Each of these structures must specify a unique scaling metric and a target value for the metric. ',
    ),
  ),
  'PredefinedLoadMetricSpecification?': type(PredefinedLoadMetricSpecificationSchema).and(
    type('unknown').describe(
      'The predefined load metric to use for predictive scaling. This parameter or a <b>CustomizedLoadMetricSpecification</b> is required when configuring predictive scaling, and cannot be used otherwise. ',
    ),
  ),
  'CustomizedLoadMetricSpecification?': type(CustomizedLoadMetricSpecificationSchema).and(
    type('unknown').describe(
      'The customized load metric to use for predictive scaling. This parameter or a <b>PredefinedLoadMetricSpecification</b> is required when configuring predictive scaling, and cannot be used otherwise. ',
    ),
  ),
  'ScheduledActionBufferTime?': type(ScheduledActionBufferTimeSchema).and(
    type('unknown').describe(
      '<p>The amount of time, in seconds, to buffer the run time of scheduled scaling actions when scaling out. For example, if the forecast says to add capacity at 10:00 AM, and the buffer time is 5 minutes, then the run time of the corresponding scheduled scaling action will be 9:55 AM. The intention is to give resources time to be provisioned. For example, it can take a few minutes to launch an EC2 instance. The actual amount of time required depends on several factors, such as the size of the instance and whether there are startup scripts to complete. </p> <p>The value must be less than the forecast interval duration of 3600 seconds (60 minutes). The default is 300 seconds. </p> <p>Only valid when configuring predictive scaling. </p>',
    ),
  ),
  'PredictiveScalingMaxCapacityBehavior?': type(PredictiveScalingMaxCapacityBehaviorSchema).and(
    type('unknown').describe(
      '<p>Defines the behavior that should be applied if the forecast capacity approaches or exceeds the maximum capacity specified for the resource. The default value is <code>SetForecastCapacityToMaxCapacity</code>.</p> <p>The following are possible values:</p> <ul> <li> <p> <code>SetForecastCapacityToMaxCapacity</code> - AWS Auto Scaling cannot scale resource capacity higher than the maximum capacity. The maximum capacity is enforced as a hard limit. </p> </li> <li> <p> <code>SetMaxCapacityToForecastCapacity</code> - AWS Auto Scaling may scale resource capacity higher than the maximum capacity to equal but not exceed forecast capacity.</p> </li> <li> <p> <code>SetMaxCapacityAboveForecastCapacity</code> - AWS Auto Scaling may scale resource capacity higher than the maximum capacity by a specified buffer value. The intention is to give the target tracking scaling policy extra capacity if unexpected traffic occurs. </p> </li> </ul> <p>Only valid when configuring predictive scaling.</p>',
    ),
  ),
  'PredictiveScalingMaxCapacityBuffer?': type(ResourceCapacitySchema).and(
    type('unknown').describe(
      '<p>The size of the capacity buffer to use when the forecast capacity is close to or exceeds the maximum capacity. The value is specified as a percentage relative to the forecast capacity. For example, if the buffer is 10, this means a 10 percent buffer, such that if the forecast capacity is 50, and the maximum capacity is 40, then the effective maximum capacity is 55.</p> <p>Only valid when configuring predictive scaling. Required if the <b>PredictiveScalingMaxCapacityBehavior</b> is set to <code>SetMaxCapacityAboveForecastCapacity</code>, and cannot be used otherwise.</p> <p>The range is 1-100.</p>',
    ),
  ),
  'PredictiveScalingMode?': type(PredictiveScalingModeSchema).and(
    type('unknown').describe(
      'The predictive scaling mode. The default value is <code>ForecastAndScale</code>. Otherwise, AWS Auto Scaling forecasts capacity but does not create any scheduled scaling actions based on the capacity forecast. ',
    ),
  ),
  'ScalingPolicyUpdateBehavior?': type(ScalingPolicyUpdateBehaviorSchema).and(
    type('unknown').describe(
      "<p>Controls whether a resource's externally created scaling policies are kept or replaced. </p> <p>The default value is <code>KeepExternalPolicies</code>. If the parameter is set to <code>ReplaceExternalPolicies</code>, any scaling policies that are external to AWS Auto Scaling are deleted and new target tracking scaling policies created. </p> <p>Only valid when configuring dynamic scaling. </p> <p>Condition: The number of existing policies to be replaced must be less than or equal to 50. If there are more than 50 policies to be replaced, AWS Auto Scaling keeps all existing policies and does not create new ones.</p>",
    ),
  ),
  'DisableDynamicScaling?': type(DisableDynamicScalingSchema).and(
    type('unknown').describe(
      '<p>Controls whether dynamic scaling by AWS Auto Scaling is disabled. When dynamic scaling is enabled, AWS Auto Scaling creates target tracking scaling policies based on the specified target tracking configurations. </p> <p>The default is enabled (<code>false</code>). </p>',
    ),
  ),
}).describe(
  '<p>Describes a scaling instruction for a scalable resource in a scaling plan. Each scaling instruction applies to one resource.</p> <p>AWS Auto Scaling creates target tracking scaling policies based on the scaling instructions. Target tracking scaling policies adjust the capacity of your scalable resource as required to maintain resource utilization at the target value that you specified. </p> <p>AWS Auto Scaling also configures predictive scaling for your Amazon EC2 Auto Scaling groups using a subset of parameters, including the load metric, the scaling metric, the target value for the scaling metric, the predictive scaling mode (forecast and scale or forecast only), and the desired behavior when the forecast capacity exceeds the maximum capacity of the resource. With predictive scaling, AWS Auto Scaling generates forecasts with traffic predictions for the two days ahead and schedules scaling actions that proactively add and remove resource capacity to match the forecast. </p> <important> <p>We recommend waiting a minimum of 24 hours after creating an Auto Scaling group to configure predictive scaling. At minimum, there must be 24 hours of historical data to generate a forecast. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/userguide/gs-best-practices.html">Best Practices for AWS Auto Scaling</a> in the <i>AWS Auto Scaling User Guide</i>.</p> </important>',
)

export type ScalingInstruction = typeof ScalingInstructionSchema.infer

export const ScalingInstructionsSchema = type(ScalingInstructionSchema).array()

export type ScalingInstructions = typeof ScalingInstructionsSchema.infer

export const CreateScalingPlanRequestSchema = type({
  ScalingPlanName: type(ScalingPlanNameSchema).and(
    type('unknown').describe(
      'The name of the scaling plan. Names cannot contain vertical bars, colons, or forward slashes.',
    ),
  ),
  ApplicationSource: type(ApplicationSourceSchema).and(
    type('unknown').describe(
      '<p>A CloudFormation stack or set of tags. You can create one scaling plan per application source.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/APIReference/API_ApplicationSource.html">ApplicationSource</a> in the <i>AWS Auto Scaling API Reference</i>.</p>',
    ),
  ),
  ScalingInstructions: type(ScalingInstructionsSchema).and(
    type('unknown').describe(
      '<p>The scaling instructions.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/APIReference/API_ScalingInstruction.html">ScalingInstruction</a> in the <i>AWS Auto Scaling API Reference</i>.</p>',
    ),
  ),
})

export type CreateScalingPlanRequest = typeof CreateScalingPlanRequestSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const ConcurrentUpdateExceptionSchema = type('unknown')

export type ConcurrentUpdateException = typeof ConcurrentUpdateExceptionSchema.infer

export const InternalServiceExceptionSchema = type('unknown')

export type InternalServiceException = typeof InternalServiceExceptionSchema.infer

export const DeleteScalingPlanResponseSchema = type({})

export type DeleteScalingPlanResponse = typeof DeleteScalingPlanResponseSchema.infer

export const DeleteScalingPlanRequestSchema = type({
  ScalingPlanName: type(ScalingPlanNameSchema).and(
    type('unknown').describe('The name of the scaling plan.'),
  ),
  ScalingPlanVersion: type(ScalingPlanVersionSchema).and(
    type('unknown').describe(
      'The version number of the scaling plan. Currently, the only valid value is <code>1</code>.',
    ),
  ),
})

export type DeleteScalingPlanRequest = typeof DeleteScalingPlanRequestSchema.infer

export const ObjectNotFoundExceptionSchema = type('unknown')

export type ObjectNotFoundException = typeof ObjectNotFoundExceptionSchema.infer

export const PolicyNameSchema = type('string')
  .and(/\p{Print}+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type PolicyName = typeof PolicyNameSchema.infer

export const PolicyTypeSchema = type("'TargetTrackingScaling'")

export type PolicyType = typeof PolicyTypeSchema.infer

export const ScalingPolicySchema = type({
  PolicyName: type(PolicyNameSchema).and(
    type('unknown').describe('The name of the scaling policy.'),
  ),
  PolicyType: type(PolicyTypeSchema).and(type('unknown').describe('The type of scaling policy.')),
  'TargetTrackingConfiguration?': type(TargetTrackingConfigurationSchema).and(
    type('unknown').describe(
      'The target tracking scaling policy. Includes support for predefined or customized metrics.',
    ),
  ),
}).describe('Represents a scaling policy.')

export type ScalingPolicy = typeof ScalingPolicySchema.infer

export const ScalingPoliciesSchema = type(ScalingPolicySchema).array()

export type ScalingPolicies = typeof ScalingPoliciesSchema.infer

export const ScalingStatusCodeSchema = type("'Inactive' | 'PartiallyActive' | 'Active'")

export type ScalingStatusCode = typeof ScalingStatusCodeSchema.infer

export const ScalingPlanResourceSchema = type({
  ScalingPlanName: type(ScalingPlanNameSchema).and(
    type('unknown').describe('The name of the scaling plan.'),
  ),
  ScalingPlanVersion: type(ScalingPlanVersionSchema).and(
    type('unknown').describe('The version number of the scaling plan.'),
  ),
  ServiceNamespace: type(ServiceNamespaceSchema).and(
    type('unknown').describe('The namespace of the AWS service.'),
  ),
  ResourceId: type(ResourceIdMaxLen1600Schema).and(
    type('unknown').describe(
      '<p>The ID of the resource. This string consists of the resource type and unique identifier.</p> <ul> <li> <p>Auto Scaling group - The resource type is <code>autoScalingGroup</code> and the unique identifier is the name of the Auto Scaling group. Example: <code>autoScalingGroup/my-asg</code>.</p> </li> <li> <p>ECS service - The resource type is <code>service</code> and the unique identifier is the cluster name and service name. Example: <code>service/default/sample-webapp</code>.</p> </li> <li> <p>Spot Fleet request - The resource type is <code>spot-fleet-request</code> and the unique identifier is the Spot Fleet request ID. Example: <code>spot-fleet-request/sfr-73fbd2ce-aa30-494c-8788-1cee4EXAMPLE</code>.</p> </li> <li> <p>DynamoDB table - The resource type is <code>table</code> and the unique identifier is the resource ID. Example: <code>table/my-table</code>.</p> </li> <li> <p>DynamoDB global secondary index - The resource type is <code>index</code> and the unique identifier is the resource ID. Example: <code>table/my-table/index/my-table-index</code>.</p> </li> <li> <p>Aurora DB cluster - The resource type is <code>cluster</code> and the unique identifier is the cluster name. Example: <code>cluster:my-db-cluster</code>.</p> </li> </ul>',
    ),
  ),
  ScalableDimension: type(ScalableDimensionSchema).and(
    type('unknown').describe(
      '<p>The scalable dimension for the resource.</p> <ul> <li> <p> <code>autoscaling:autoScalingGroup:DesiredCapacity</code> - The desired capacity of an Auto Scaling group.</p> </li> <li> <p> <code>ecs:service:DesiredCount</code> - The desired task count of an ECS service.</p> </li> <li> <p> <code>ec2:spot-fleet-request:TargetCapacity</code> - The target capacity of a Spot Fleet request.</p> </li> <li> <p> <code>dynamodb:table:ReadCapacityUnits</code> - The provisioned read capacity for a DynamoDB table.</p> </li> <li> <p> <code>dynamodb:table:WriteCapacityUnits</code> - The provisioned write capacity for a DynamoDB table.</p> </li> <li> <p> <code>dynamodb:index:ReadCapacityUnits</code> - The provisioned read capacity for a DynamoDB global secondary index.</p> </li> <li> <p> <code>dynamodb:index:WriteCapacityUnits</code> - The provisioned write capacity for a DynamoDB global secondary index.</p> </li> <li> <p> <code>rds:cluster:ReadReplicaCount</code> - The count of Aurora Replicas in an Aurora DB cluster. Available for Aurora MySQL-compatible edition and Aurora PostgreSQL-compatible edition.</p> </li> </ul>',
    ),
  ),
  'ScalingPolicies?': type(ScalingPoliciesSchema).and(
    type('unknown').describe('The scaling policies.'),
  ),
  ScalingStatusCode: type(ScalingStatusCodeSchema).and(
    type('unknown').describe(
      '<p>The scaling status of the resource.</p> <ul> <li> <p> <code>Active</code> - The scaling configuration is active.</p> </li> <li> <p> <code>Inactive</code> - The scaling configuration is not active because the scaling plan is being created or the scaling configuration could not be applied. Check the status message for more information.</p> </li> <li> <p> <code>PartiallyActive</code> - The scaling configuration is partially active because the scaling plan is being created or deleted or the scaling configuration could not be fully applied. Check the status message for more information.</p> </li> </ul>',
    ),
  ),
  'ScalingStatusMessage?': type(XmlStringSchema).and(
    type('unknown').describe('A simple message about the current scaling status of the resource.'),
  ),
}).describe('Represents a scalable resource.')

export type ScalingPlanResource = typeof ScalingPlanResourceSchema.infer

export const ScalingPlanResourcesSchema = type(ScalingPlanResourceSchema).array()

export type ScalingPlanResources = typeof ScalingPlanResourcesSchema.infer

export const NextTokenSchema = type('string')

export type NextToken = typeof NextTokenSchema.infer

export const DescribeScalingPlanResourcesResponseSchema = type({
  'ScalingPlanResources?': type(ScalingPlanResourcesSchema).and(
    type('unknown').describe('Information about the scalable resources.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token required to get the next set of results. This value is <code>null</code> if there are no more results to return.',
    ),
  ),
})

export type DescribeScalingPlanResourcesResponse =
  typeof DescribeScalingPlanResourcesResponseSchema.infer

export const MaxResultsSchema = type('number.integer')

export type MaxResults = typeof MaxResultsSchema.infer

export const DescribeScalingPlanResourcesRequestSchema = type({
  ScalingPlanName: type(ScalingPlanNameSchema).and(
    type('unknown').describe('The name of the scaling plan.'),
  ),
  ScalingPlanVersion: type(ScalingPlanVersionSchema).and(
    type('unknown').describe(
      'The version number of the scaling plan. Currently, the only valid value is <code>1</code>.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of scalable resources to return. The value must be between 1 and 50. The default value is 50.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next set of results.'),
  ),
})

export type DescribeScalingPlanResourcesRequest =
  typeof DescribeScalingPlanResourcesRequestSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown')

export type InvalidNextTokenException = typeof InvalidNextTokenExceptionSchema.infer

export const ScalingPlanStatusCodeSchema = type(
  "'Active' | 'ActiveWithProblems' | 'CreationInProgress' | 'CreationFailed' | 'DeletionInProgress' | 'DeletionFailed' | 'UpdateInProgress' | 'UpdateFailed'",
)

export type ScalingPlanStatusCode = typeof ScalingPlanStatusCodeSchema.infer

export const TimestampTypeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampType = typeof TimestampTypeSchema.infer

export const ScalingPlanSchema = type({
  ScalingPlanName: type(ScalingPlanNameSchema).and(
    type('unknown').describe('The name of the scaling plan.'),
  ),
  ScalingPlanVersion: type(ScalingPlanVersionSchema).and(
    type('unknown').describe('The version number of the scaling plan.'),
  ),
  ApplicationSource: type(ApplicationSourceSchema).and(
    type('unknown').describe(
      'A CloudFormation stack or a set of tags. You can create one scaling plan per application source.',
    ),
  ),
  ScalingInstructions: type(ScalingInstructionsSchema).and(
    type('unknown').describe('The scaling instructions.'),
  ),
  StatusCode: type(ScalingPlanStatusCodeSchema).and(
    type('unknown').describe(
      '<p>The status of the scaling plan.</p> <ul> <li> <p> <code>Active</code> - The scaling plan is active.</p> </li> <li> <p> <code>ActiveWithProblems</code> - The scaling plan is active, but the scaling configuration for one or more resources could not be applied.</p> </li> <li> <p> <code>CreationInProgress</code> - The scaling plan is being created.</p> </li> <li> <p> <code>CreationFailed</code> - The scaling plan could not be created.</p> </li> <li> <p> <code>DeletionInProgress</code> - The scaling plan is being deleted.</p> </li> <li> <p> <code>DeletionFailed</code> - The scaling plan could not be deleted.</p> </li> <li> <p> <code>UpdateInProgress</code> - The scaling plan is being updated.</p> </li> <li> <p> <code>UpdateFailed</code> - The scaling plan could not be updated.</p> </li> </ul>',
    ),
  ),
  'StatusMessage?': type(XmlStringSchema).and(
    type('unknown').describe('A simple message about the current status of the scaling plan.'),
  ),
  'StatusStartTime?': type(TimestampTypeSchema).and(
    type('unknown').describe(
      'The Unix time stamp when the scaling plan entered the current status.',
    ),
  ),
  'CreationTime?': type(TimestampTypeSchema).and(
    type('unknown').describe('The Unix time stamp when the scaling plan was created.'),
  ),
}).describe('Represents a scaling plan.')

export type ScalingPlan = typeof ScalingPlanSchema.infer

export const ScalingPlansSchema = type(ScalingPlanSchema).array()

export type ScalingPlans = typeof ScalingPlansSchema.infer

export const DescribeScalingPlansResponseSchema = type({
  'ScalingPlans?': type(ScalingPlansSchema).and(
    type('unknown').describe('Information about the scaling plans.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token required to get the next set of results. This value is <code>null</code> if there are no more results to return.',
    ),
  ),
})

export type DescribeScalingPlansResponse = typeof DescribeScalingPlansResponseSchema.infer

export const ScalingPlanNamesSchema = type(ScalingPlanNameSchema).array()

export type ScalingPlanNames = typeof ScalingPlanNamesSchema.infer

export const ApplicationSourcesSchema = type(ApplicationSourceSchema).array()

export type ApplicationSources = typeof ApplicationSourcesSchema.infer

export const DescribeScalingPlansRequestSchema = type({
  'ScalingPlanNames?': type(ScalingPlanNamesSchema).and(
    type('unknown').describe(
      'The names of the scaling plans (up to 10). If you specify application sources, you cannot specify scaling plan names.',
    ),
  ),
  'ScalingPlanVersion?': type(ScalingPlanVersionSchema).and(
    type('unknown').describe(
      '<p>The version number of the scaling plan. Currently, the only valid value is <code>1</code>.</p> <note> <p>If you specify a scaling plan version, you must also specify a scaling plan name.</p> </note>',
    ),
  ),
  'ApplicationSources?': type(ApplicationSourcesSchema).and(
    type('unknown').describe(
      'The sources for the applications (up to 10). If you specify scaling plan names, you cannot specify application sources.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of scalable resources to return. This value can be between 1 and 50. The default value is 50.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next set of results.'),
  ),
})

export type DescribeScalingPlansRequest = typeof DescribeScalingPlansRequestSchema.infer

export const DatapointSchema = type({
  'Timestamp?': type(TimestampTypeSchema).and(
    type('unknown').describe('The time stamp for the data point in UTC format.'),
  ),
  'Value?': type(MetricScaleSchema).and(type('unknown').describe('The value of the data point.')),
}).describe('Represents a single value in the forecast data used for predictive scaling.')

export type Datapoint = typeof DatapointSchema.infer

export const DatapointsSchema = type(DatapointSchema).array()

export type Datapoints = typeof DatapointsSchema.infer

export const GetScalingPlanResourceForecastDataResponseSchema = type({
  Datapoints: type(DatapointsSchema).and(type('unknown').describe('The data points to return.')),
})

export type GetScalingPlanResourceForecastDataResponse =
  typeof GetScalingPlanResourceForecastDataResponseSchema.infer

export const ForecastDataTypeSchema = type(
  "'CapacityForecast' | 'LoadForecast' | 'ScheduledActionMinCapacity' | 'ScheduledActionMaxCapacity'",
)

export type ForecastDataType = typeof ForecastDataTypeSchema.infer

export const GetScalingPlanResourceForecastDataRequestSchema = type({
  ScalingPlanName: type(ScalingPlanNameSchema).and(
    type('unknown').describe('The name of the scaling plan.'),
  ),
  ScalingPlanVersion: type(ScalingPlanVersionSchema).and(
    type('unknown').describe(
      'The version number of the scaling plan. Currently, the only valid value is <code>1</code>.',
    ),
  ),
  ServiceNamespace: type(ServiceNamespaceSchema).and(
    type('unknown').describe(
      'The namespace of the AWS service. The only valid value is <code>autoscaling</code>. ',
    ),
  ),
  ResourceId: type(XmlStringSchema).and(
    type('unknown').describe(
      'The ID of the resource. This string consists of a prefix (<code>autoScalingGroup</code>) followed by the name of a specified Auto Scaling group (<code>my-asg</code>). Example: <code>autoScalingGroup/my-asg</code>. ',
    ),
  ),
  ScalableDimension: type(ScalableDimensionSchema).and(
    type('unknown').describe(
      'The scalable dimension for the resource. The only valid value is <code>autoscaling:autoScalingGroup:DesiredCapacity</code>. ',
    ),
  ),
  ForecastDataType: type(ForecastDataTypeSchema).and(
    type('unknown').describe(
      '<p>The type of forecast data to get.</p> <ul> <li> <p> <code>LoadForecast</code>: The load metric forecast. </p> </li> <li> <p> <code>CapacityForecast</code>: The capacity forecast. </p> </li> <li> <p> <code>ScheduledActionMinCapacity</code>: The minimum capacity for each scheduled scaling action. This data is calculated as the larger of two values: the capacity forecast or the minimum capacity in the scaling instruction.</p> </li> <li> <p> <code>ScheduledActionMaxCapacity</code>: The maximum capacity for each scheduled scaling action. The calculation used is determined by the predictive scaling maximum capacity behavior setting in the scaling instruction.</p> </li> </ul>',
    ),
  ),
  StartTime: type(TimestampTypeSchema).and(
    type('unknown').describe(
      'The inclusive start time of the time range for the forecast data to get. The date and time can be at most 56 days before the current date and time. ',
    ),
  ),
  EndTime: type(TimestampTypeSchema).and(
    type('unknown').describe(
      '<p>The exclusive end time of the time range for the forecast data to get. The maximum time duration between the start and end time is seven days. </p> <p>Although this parameter can accept a date and time that is more than two days in the future, the availability of forecast data has limits. AWS Auto Scaling only issues forecasts for periods of two days in advance.</p>',
    ),
  ),
})

export type GetScalingPlanResourceForecastDataRequest =
  typeof GetScalingPlanResourceForecastDataRequestSchema.infer

export const UpdateScalingPlanResponseSchema = type({})

export type UpdateScalingPlanResponse = typeof UpdateScalingPlanResponseSchema.infer

export const UpdateScalingPlanRequestSchema = type({
  ScalingPlanName: type(ScalingPlanNameSchema).and(
    type('unknown').describe('The name of the scaling plan.'),
  ),
  ScalingPlanVersion: type(ScalingPlanVersionSchema).and(
    type('unknown').describe(
      'The version number of the scaling plan. The only valid value is <code>1</code>. Currently, you cannot have multiple scaling plan versions.',
    ),
  ),
  'ApplicationSource?': type(ApplicationSourceSchema).and(
    type('unknown').describe(
      '<p>A CloudFormation stack or set of tags.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/APIReference/API_ApplicationSource.html">ApplicationSource</a> in the <i>AWS Auto Scaling API Reference</i>.</p>',
    ),
  ),
  'ScalingInstructions?': type(ScalingInstructionsSchema).and(
    type('unknown').describe(
      '<p>The scaling instructions.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/APIReference/API_ScalingInstruction.html">ScalingInstruction</a> in the <i>AWS Auto Scaling API Reference</i>.</p>',
    ),
  ),
})

export type UpdateScalingPlanRequest = typeof UpdateScalingPlanRequestSchema.infer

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

export const postXAmzTargetAnyScaleScalingPlannerFrontendServiceCreateScalingPlanHandler =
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
        'x-amz-target': "'AnyScaleScalingPlannerFrontendService.CreateScalingPlan'",
      })['~standard'],
    },
    json: { '~standard': CreateScalingPlanRequestSchema['~standard'] },
    response: { '~standard': CreateScalingPlanResponseSchema['~standard'] },
  })

export const postXAmzTargetAnyScaleScalingPlannerFrontendServiceDeleteScalingPlanHandler =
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
        'x-amz-target': "'AnyScaleScalingPlannerFrontendService.DeleteScalingPlan'",
      })['~standard'],
    },
    json: { '~standard': DeleteScalingPlanRequestSchema['~standard'] },
    response: { '~standard': DeleteScalingPlanResponseSchema['~standard'] },
  })

export const postXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlanResourcesHandler =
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
        'x-amz-target': "'AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources'",
      })['~standard'],
    },
    json: { '~standard': DescribeScalingPlanResourcesRequestSchema['~standard'] },
    response: { '~standard': DescribeScalingPlanResourcesResponseSchema['~standard'] },
  })

export const postXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlansHandler =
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
        'x-amz-target': "'AnyScaleScalingPlannerFrontendService.DescribeScalingPlans'",
      })['~standard'],
    },
    json: { '~standard': DescribeScalingPlansRequestSchema['~standard'] },
    response: { '~standard': DescribeScalingPlansResponseSchema['~standard'] },
  })

export const postXAmzTargetAnyScaleScalingPlannerFrontendServiceGetScalingPlanResourceForecastDataHandler =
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
        'x-amz-target':
          "'AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData'",
      })['~standard'],
    },
    json: { '~standard': GetScalingPlanResourceForecastDataRequestSchema['~standard'] },
    response: { '~standard': GetScalingPlanResourceForecastDataResponseSchema['~standard'] },
  })

export const postXAmzTargetAnyScaleScalingPlannerFrontendServiceUpdateScalingPlanHandler =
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
        'x-amz-target': "'AnyScaleScalingPlannerFrontendService.UpdateScalingPlan'",
      })['~standard'],
    },
    json: { '~standard': UpdateScalingPlanRequestSchema['~standard'] },
    response: { '~standard': UpdateScalingPlanResponseSchema['~standard'] },
  })
