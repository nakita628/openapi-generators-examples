import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ScalingPlanVersionSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'ScalingPlanVersion' }),
)

export type ScalingPlanVersion = v.InferOutput<typeof ScalingPlanVersionSchema>

export const CreateScalingPlanResponseSchema = v.pipe(
  v.object({
    ScalingPlanVersion: v.intersect([
      ScalingPlanVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version number of the scaling plan. This value is always <code>1</code>. Currently, you cannot have multiple scaling plan versions.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateScalingPlanResponse' }),
)

export type CreateScalingPlanResponse = v.InferOutput<typeof CreateScalingPlanResponseSchema>

export const ScalingPlanNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\p{Print}&&[^|:\/]]+/u), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'ScalingPlanName' }),
)

export type ScalingPlanName = v.InferOutput<typeof ScalingPlanNameSchema>

export const XmlStringSchema = v.pipe(v.string(), v.metadata({ ref: 'XmlString' }))

export type XmlString = v.InferOutput<typeof XmlStringSchema>

export const XmlStringMaxLen128Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'XmlStringMaxLen128' }),
)

export type XmlStringMaxLen128 = v.InferOutput<typeof XmlStringMaxLen128Schema>

export const XmlStringMaxLen256Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'XmlStringMaxLen256' }),
)

export type XmlStringMaxLen256 = v.InferOutput<typeof XmlStringMaxLen256Schema>

export const TagValuesSchema = v.pipe(
  v.array(XmlStringMaxLen256Schema),
  v.metadata({ ref: 'TagValues' }),
)

export type TagValues = v.InferOutput<typeof TagValuesSchema>

export const TagFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Key: v.intersect([
          XmlStringMaxLen128Schema,
          v.pipe(v.any(), v.description('The tag key.')),
        ]),
        Values: v.intersect([
          TagValuesSchema,
          v.pipe(v.any(), v.description('The tag values (0 to 20).')),
        ]),
      }),
    ),
    v.description('Represents a tag.'),
  ),
  v.metadata({ ref: 'TagFilter' }),
)

export type TagFilter = v.InferOutput<typeof TagFilterSchema>

export const TagFiltersSchema = v.pipe(v.array(TagFilterSchema), v.metadata({ ref: 'TagFilters' }))

export type TagFilters = v.InferOutput<typeof TagFiltersSchema>

export const ApplicationSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CloudFormationStackARN: v.intersect([
          XmlStringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of a AWS CloudFormation stack.'),
          ),
        ]),
        TagFilters: v.intersect([
          TagFiltersSchema,
          v.pipe(v.any(), v.description('A set of tags (up to 50).')),
        ]),
      }),
    ),
    v.description('Represents an application source.'),
  ),
  v.metadata({ ref: 'ApplicationSource' }),
)

export type ApplicationSource = v.InferOutput<typeof ApplicationSourceSchema>

export const ServiceNamespaceSchema = v.pipe(
  v.picklist(['autoscaling', 'ecs', 'ec2', 'rds', 'dynamodb']),
  v.metadata({ ref: 'ServiceNamespace' }),
)

export type ServiceNamespace = v.InferOutput<typeof ServiceNamespaceSchema>

export const ResourceIdMaxLen1600Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600)),
  v.metadata({ ref: 'ResourceIdMaxLen1600' }),
)

export type ResourceIdMaxLen1600 = v.InferOutput<typeof ResourceIdMaxLen1600Schema>

export const ScalableDimensionSchema = v.pipe(
  v.picklist([
    'autoscaling:autoScalingGroup:DesiredCapacity',
    'ecs:service:DesiredCount',
    'ec2:spot-fleet-request:TargetCapacity',
    'rds:cluster:ReadReplicaCount',
    'dynamodb:table:ReadCapacityUnits',
    'dynamodb:table:WriteCapacityUnits',
    'dynamodb:index:ReadCapacityUnits',
    'dynamodb:index:WriteCapacityUnits',
  ]),
  v.metadata({ ref: 'ScalableDimension' }),
)

export type ScalableDimension = v.InferOutput<typeof ScalableDimensionSchema>

export const ResourceCapacitySchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'ResourceCapacity' }),
)

export type ResourceCapacity = v.InferOutput<typeof ResourceCapacitySchema>

export const ScalingMetricTypeSchema = v.pipe(
  v.picklist([
    'ASGAverageCPUUtilization',
    'ASGAverageNetworkIn',
    'ASGAverageNetworkOut',
    'DynamoDBReadCapacityUtilization',
    'DynamoDBWriteCapacityUtilization',
    'ECSServiceAverageCPUUtilization',
    'ECSServiceAverageMemoryUtilization',
    'ALBRequestCountPerTarget',
    'RDSReaderAverageCPUUtilization',
    'RDSReaderAverageDatabaseConnections',
    'EC2SpotFleetRequestAverageCPUUtilization',
    'EC2SpotFleetRequestAverageNetworkIn',
    'EC2SpotFleetRequestAverageNetworkOut',
  ]),
  v.metadata({ ref: 'ScalingMetricType' }),
)

export type ScalingMetricType = v.InferOutput<typeof ScalingMetricTypeSchema>

export const ResourceLabelSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1023)),
  v.metadata({ ref: 'ResourceLabel' }),
)

export type ResourceLabel = v.InferOutput<typeof ResourceLabelSchema>

export const PredefinedScalingMetricSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      PredefinedScalingMetricType: v.intersect([
        ScalingMetricTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The metric type. The <code>ALBRequestCountPerTarget</code> metric type applies only to Auto Scaling groups, Spot Fleet requests, and ECS services.',
          ),
        ),
      ]),
      ResourceLabel: v.optional(
        v.intersect([
          ResourceLabelSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Identifies the resource associated with the metric type. You can\'t specify a resource label unless the metric type is <code>ALBRequestCountPerTarget</code> and there is a target group for an Application Load Balancer attached to the Auto Scaling group, Spot Fleet request, or ECS service.</p> <p>You create the resource label by appending the final portion of the load balancer ARN and the final portion of the target group ARN into a single value, separated by a forward slash (/). The format is app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt;/targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt;, where:</p> <ul> <li> <p>app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt; is the final portion of the load balancer ARN</p> </li> <li> <p>targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt; is the final portion of the target group ARN.</p> </li> </ul> <p>This is an example: app/EC2Co-EcsEl-1TKLTMITMM0EO/f37c06a68c1748aa/targetgroup/EC2Co-Defau-LDNM7Q3ZH1ZN/6d4ea56ca2d6a18d.</p> <p>To find the ARN for an Application Load Balancer, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operation. To find the ARN for the target group, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Represents a predefined metric that can be used for dynamic scaling as part of a target tracking scaling policy.',
    ),
  ),
  v.metadata({ ref: 'PredefinedScalingMetricSpecification' }),
)

export type PredefinedScalingMetricSpecification = v.InferOutput<
  typeof PredefinedScalingMetricSpecificationSchema
>

export const MetricNameSchema = v.pipe(v.string(), v.metadata({ ref: 'MetricName' }))

export type MetricName = v.InferOutput<typeof MetricNameSchema>

export const MetricNamespaceSchema = v.pipe(v.string(), v.metadata({ ref: 'MetricNamespace' }))

export type MetricNamespace = v.InferOutput<typeof MetricNamespaceSchema>

export const MetricDimensionNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'MetricDimensionName' }),
)

export type MetricDimensionName = v.InferOutput<typeof MetricDimensionNameSchema>

export const MetricDimensionValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'MetricDimensionValue' }),
)

export type MetricDimensionValue = v.InferOutput<typeof MetricDimensionValueSchema>

export const MetricDimensionSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        MetricDimensionNameSchema,
        v.pipe(v.any(), v.description('The name of the dimension.')),
      ]),
      Value: v.intersect([
        MetricDimensionValueSchema,
        v.pipe(v.any(), v.description('The value of the dimension.')),
      ]),
    }),
    v.description('Represents a dimension for a customized metric.'),
  ),
  v.metadata({ ref: 'MetricDimension' }),
)

export type MetricDimension = v.InferOutput<typeof MetricDimensionSchema>

export const MetricDimensionsSchema = v.pipe(
  v.array(MetricDimensionSchema),
  v.metadata({ ref: 'MetricDimensions' }),
)

export type MetricDimensions = v.InferOutput<typeof MetricDimensionsSchema>

export const MetricStatisticSchema = v.pipe(
  v.picklist(['Average', 'Minimum', 'Maximum', 'SampleCount', 'Sum']),
  v.metadata({ ref: 'MetricStatistic' }),
)

export type MetricStatistic = v.InferOutput<typeof MetricStatisticSchema>

export const MetricUnitSchema = v.pipe(v.string(), v.metadata({ ref: 'MetricUnit' }))

export type MetricUnit = v.InferOutput<typeof MetricUnitSchema>

export const CustomizedScalingMetricSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      MetricName: v.intersect([
        MetricNameSchema,
        v.pipe(v.any(), v.description('The name of the metric.')),
      ]),
      Namespace: v.intersect([
        MetricNamespaceSchema,
        v.pipe(v.any(), v.description('The namespace of the metric.')),
      ]),
      Dimensions: v.optional(
        v.intersect([
          MetricDimensionsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The dimensions of the metric.</p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your customized scaling metric specification.</p>',
            ),
          ),
        ]),
      ),
      Statistic: v.intersect([
        MetricStatisticSchema,
        v.pipe(v.any(), v.description('The statistic of the metric.')),
      ]),
      Unit: v.optional(
        v.intersect([MetricUnitSchema, v.pipe(v.any(), v.description('The unit of the metric. '))]),
      ),
    }),
    v.description(
      '<p>Represents a CloudWatch metric of your choosing that can be used for dynamic scaling as part of a target tracking scaling policy. </p> <p>To create your customized scaling metric specification:</p> <ul> <li> <p>Add values for each required parameter from CloudWatch. You can use an existing metric, or a new metric that you create. To use your own metric, you must first publish the metric to CloudWatch. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html">Publish Custom Metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </li> <li> <p>Choose a metric that changes proportionally with capacity. The value of the metric should increase or decrease in inverse proportion to the number of capacity units. That is, the value of the metric should decrease when capacity increases. </p> </li> </ul> <p>For information about terminology, available metrics, or how to publish new metrics, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch Concepts</a> in the <i>Amazon CloudWatch User Guide</i>. </p>',
    ),
  ),
  v.metadata({ ref: 'CustomizedScalingMetricSpecification' }),
)

export type CustomizedScalingMetricSpecification = v.InferOutput<
  typeof CustomizedScalingMetricSpecificationSchema
>

export const MetricScaleSchema = v.pipe(v.number(), v.metadata({ ref: 'MetricScale' }))

export type MetricScale = v.InferOutput<typeof MetricScaleSchema>

export const DisableScaleInSchema = v.pipe(v.boolean(), v.metadata({ ref: 'DisableScaleIn' }))

export type DisableScaleIn = v.InferOutput<typeof DisableScaleInSchema>

export const CooldownSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'Cooldown' }),
)

export type Cooldown = v.InferOutput<typeof CooldownSchema>

export const TargetTrackingConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      PredefinedScalingMetricSpecification: v.optional(
        v.intersect([
          PredefinedScalingMetricSpecificationSchema,
          v.pipe(
            v.any(),
            v.description(
              'A predefined metric. You can specify either a predefined metric or a customized metric.',
            ),
          ),
        ]),
      ),
      CustomizedScalingMetricSpecification: v.optional(
        v.intersect([
          CustomizedScalingMetricSpecificationSchema,
          v.pipe(
            v.any(),
            v.description(
              'A customized metric. You can specify either a predefined metric or a customized metric. ',
            ),
          ),
        ]),
      ),
      TargetValue: v.intersect([
        MetricScaleSchema,
        v.pipe(
          v.any(),
          v.description(
            "The target value for the metric. Although this property accepts numbers of type Double, it won't accept values that are either too small or too large. Values must be in the range of -2^360 to 2^360.",
          ),
        ),
      ]),
      DisableScaleIn: v.optional(
        v.intersect([
          DisableScaleInSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Indicates whether scale in by the target tracking scaling policy is disabled. If the value is <code>true</code>, scale in is disabled and the target tracking scaling policy doesn't remove capacity from the scalable resource. Otherwise, scale in is enabled and the target tracking scaling policy can remove capacity from the scalable resource. </p> <p>The default value is <code>false</code>.</p>",
            ),
          ),
        ]),
      ),
      ScaleOutCooldown: v.optional(
        v.intersect([
          CooldownSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The amount of time, in seconds, to wait for a previous scale-out activity to take effect. This property is not used if the scalable resource is an Auto Scaling group.</p> <p>With the <i>scale-out cooldown period</i>, the intention is to continuously (but not excessively) scale out. After Auto Scaling successfully scales out using a target tracking scaling policy, it starts to calculate the cooldown time. The scaling policy won't increase the desired capacity again unless either a larger scale out is triggered or the cooldown period ends.</p>",
            ),
          ),
        ]),
      ),
      ScaleInCooldown: v.optional(
        v.intersect([
          CooldownSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The amount of time, in seconds, after a scale-in activity completes before another scale-in activity can start. This property is not used if the scalable resource is an Auto Scaling group.</p> <p>With the <i>scale-in cooldown period</i>, the intention is to scale in conservatively to protect your application’s availability, so scale-in activities are blocked until the cooldown period has expired. However, if another alarm triggers a scale-out activity during the scale-in cooldown period, Auto Scaling scales out the target immediately. In this case, the scale-in cooldown period stops and doesn't complete.</p>",
            ),
          ),
        ]),
      ),
      EstimatedInstanceWarmup: v.optional(
        v.intersect([
          CooldownSchema,
          v.pipe(
            v.any(),
            v.description(
              'The estimated time, in seconds, until a newly launched instance can contribute to the CloudWatch metrics. This value is used only if the resource is an Auto Scaling group.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Describes a target tracking configuration to use with AWS Auto Scaling. Used with <a>ScalingInstruction</a> and <a>ScalingPolicy</a>.',
    ),
  ),
  v.metadata({ ref: 'TargetTrackingConfiguration' }),
)

export type TargetTrackingConfiguration = v.InferOutput<typeof TargetTrackingConfigurationSchema>

export const TargetTrackingConfigurationsSchema = v.pipe(
  v.array(TargetTrackingConfigurationSchema),
  v.metadata({ ref: 'TargetTrackingConfigurations' }),
)

export type TargetTrackingConfigurations = v.InferOutput<typeof TargetTrackingConfigurationsSchema>

export const LoadMetricTypeSchema = v.pipe(
  v.picklist([
    'ASGTotalCPUUtilization',
    'ASGTotalNetworkIn',
    'ASGTotalNetworkOut',
    'ALBTargetGroupRequestCount',
  ]),
  v.metadata({ ref: 'LoadMetricType' }),
)

export type LoadMetricType = v.InferOutput<typeof LoadMetricTypeSchema>

export const PredefinedLoadMetricSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      PredefinedLoadMetricType: v.intersect([
        LoadMetricTypeSchema,
        v.pipe(v.any(), v.description('The metric type.')),
      ]),
      ResourceLabel: v.optional(
        v.intersect([
          ResourceLabelSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Identifies the resource associated with the metric type. You can\'t specify a resource label unless the metric type is <code>ALBTargetGroupRequestCount</code> and there is a target group for an Application Load Balancer attached to the Auto Scaling group.</p> <p>You create the resource label by appending the final portion of the load balancer ARN and the final portion of the target group ARN into a single value, separated by a forward slash (/). The format is app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt;/targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt;, where:</p> <ul> <li> <p>app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt; is the final portion of the load balancer ARN</p> </li> <li> <p>targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt; is the final portion of the target group ARN.</p> </li> </ul> <p>This is an example: app/EC2Co-EcsEl-1TKLTMITMM0EO/f37c06a68c1748aa/targetgroup/EC2Co-Defau-LDNM7Q3ZH1ZN/6d4ea56ca2d6a18d.</p> <p>To find the ARN for an Application Load Balancer, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operation. To find the ARN for the target group, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>Represents a predefined metric that can be used for predictive scaling.</p> <p>After creating your scaling plan, you can use the AWS Auto Scaling console to visualize forecasts for the specified metric. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/userguide/gs-create-scaling-plan.html#gs-view-resource">View Scaling Information for a Resource</a> in the <i>AWS Auto Scaling User Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'PredefinedLoadMetricSpecification' }),
)

export type PredefinedLoadMetricSpecification = v.InferOutput<
  typeof PredefinedLoadMetricSpecificationSchema
>

export const CustomizedLoadMetricSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      MetricName: v.intersect([
        MetricNameSchema,
        v.pipe(v.any(), v.description('The name of the metric.')),
      ]),
      Namespace: v.intersect([
        MetricNamespaceSchema,
        v.pipe(v.any(), v.description('The namespace of the metric.')),
      ]),
      Dimensions: v.optional(
        v.intersect([
          MetricDimensionsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The dimensions of the metric.</p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your customized load metric specification.</p>',
            ),
          ),
        ]),
      ),
      Statistic: v.intersect([
        MetricStatisticSchema,
        v.pipe(
          v.any(),
          v.description('The statistic of the metric. The only valid value is <code>Sum</code>.'),
        ),
      ]),
      Unit: v.optional(
        v.intersect([MetricUnitSchema, v.pipe(v.any(), v.description('The unit of the metric.'))]),
      ),
    }),
    v.description(
      '<p>Represents a CloudWatch metric of your choosing that can be used for predictive scaling. </p> <p>For predictive scaling to work with a customized load metric specification, AWS Auto Scaling needs access to the <code>Sum</code> and <code>Average</code> statistics that CloudWatch computes from metric data.</p> <p>When you choose a load metric, make sure that the required <code>Sum</code> and <code>Average</code> statistics for your metric are available in CloudWatch and that they provide relevant data for predictive scaling. The <code>Sum</code> statistic must represent the total load on the resource, and the <code>Average</code> statistic must represent the average load per capacity unit of the resource. For example, there is a metric that counts the number of requests processed by your Auto Scaling group. If the <code>Sum</code> statistic represents the total request count processed by the group, then the <code>Average</code> statistic for the specified metric must represent the average request count processed by each instance of the group. </p> <p>If you publish your own metrics, you can aggregate the data points at a given interval and then publish the aggregated data points to CloudWatch. Before AWS Auto Scaling generates the forecast, it sums up all the metric data points that occurred within each hour to match the granularity period that is used in the forecast (60 minutes).</p> <p>For information about terminology, available metrics, or how to publish new metrics, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch Concepts</a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>After creating your scaling plan, you can use the AWS Auto Scaling console to visualize forecasts for the specified metric. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/userguide/gs-create-scaling-plan.html#gs-view-resource">View Scaling Information for a Resource</a> in the <i>AWS Auto Scaling User Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'CustomizedLoadMetricSpecification' }),
)

export type CustomizedLoadMetricSpecification = v.InferOutput<
  typeof CustomizedLoadMetricSpecificationSchema
>

export const ScheduledActionBufferTimeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'ScheduledActionBufferTime' }),
)

export type ScheduledActionBufferTime = v.InferOutput<typeof ScheduledActionBufferTimeSchema>

export const PredictiveScalingMaxCapacityBehaviorSchema = v.pipe(
  v.picklist([
    'SetForecastCapacityToMaxCapacity',
    'SetMaxCapacityToForecastCapacity',
    'SetMaxCapacityAboveForecastCapacity',
  ]),
  v.metadata({ ref: 'PredictiveScalingMaxCapacityBehavior' }),
)

export type PredictiveScalingMaxCapacityBehavior = v.InferOutput<
  typeof PredictiveScalingMaxCapacityBehaviorSchema
>

export const PredictiveScalingModeSchema = v.pipe(
  v.picklist(['ForecastAndScale', 'ForecastOnly']),
  v.metadata({ ref: 'PredictiveScalingMode' }),
)

export type PredictiveScalingMode = v.InferOutput<typeof PredictiveScalingModeSchema>

export const ScalingPolicyUpdateBehaviorSchema = v.pipe(
  v.picklist(['KeepExternalPolicies', 'ReplaceExternalPolicies']),
  v.metadata({ ref: 'ScalingPolicyUpdateBehavior' }),
)

export type ScalingPolicyUpdateBehavior = v.InferOutput<typeof ScalingPolicyUpdateBehaviorSchema>

export const DisableDynamicScalingSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'DisableDynamicScaling' }),
)

export type DisableDynamicScaling = v.InferOutput<typeof DisableDynamicScalingSchema>

export const ScalingInstructionSchema = v.pipe(
  v.pipe(
    v.object({
      ServiceNamespace: v.intersect([
        ServiceNamespaceSchema,
        v.pipe(v.any(), v.description('The namespace of the AWS service.')),
      ]),
      ResourceId: v.intersect([
        ResourceIdMaxLen1600Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the resource. This string consists of the resource type and unique identifier.</p> <ul> <li> <p>Auto Scaling group - The resource type is <code>autoScalingGroup</code> and the unique identifier is the name of the Auto Scaling group. Example: <code>autoScalingGroup/my-asg</code>.</p> </li> <li> <p>ECS service - The resource type is <code>service</code> and the unique identifier is the cluster name and service name. Example: <code>service/default/sample-webapp</code>.</p> </li> <li> <p>Spot Fleet request - The resource type is <code>spot-fleet-request</code> and the unique identifier is the Spot Fleet request ID. Example: <code>spot-fleet-request/sfr-73fbd2ce-aa30-494c-8788-1cee4EXAMPLE</code>.</p> </li> <li> <p>DynamoDB table - The resource type is <code>table</code> and the unique identifier is the resource ID. Example: <code>table/my-table</code>.</p> </li> <li> <p>DynamoDB global secondary index - The resource type is <code>index</code> and the unique identifier is the resource ID. Example: <code>table/my-table/index/my-table-index</code>.</p> </li> <li> <p>Aurora DB cluster - The resource type is <code>cluster</code> and the unique identifier is the cluster name. Example: <code>cluster:my-db-cluster</code>.</p> </li> </ul>',
          ),
        ),
      ]),
      ScalableDimension: v.intersect([
        ScalableDimensionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The scalable dimension associated with the resource.</p> <ul> <li> <p> <code>autoscaling:autoScalingGroup:DesiredCapacity</code> - The desired capacity of an Auto Scaling group.</p> </li> <li> <p> <code>ecs:service:DesiredCount</code> - The desired task count of an ECS service.</p> </li> <li> <p> <code>ec2:spot-fleet-request:TargetCapacity</code> - The target capacity of a Spot Fleet request.</p> </li> <li> <p> <code>dynamodb:table:ReadCapacityUnits</code> - The provisioned read capacity for a DynamoDB table.</p> </li> <li> <p> <code>dynamodb:table:WriteCapacityUnits</code> - The provisioned write capacity for a DynamoDB table.</p> </li> <li> <p> <code>dynamodb:index:ReadCapacityUnits</code> - The provisioned read capacity for a DynamoDB global secondary index.</p> </li> <li> <p> <code>dynamodb:index:WriteCapacityUnits</code> - The provisioned write capacity for a DynamoDB global secondary index.</p> </li> <li> <p> <code>rds:cluster:ReadReplicaCount</code> - The count of Aurora Replicas in an Aurora DB cluster. Available for Aurora MySQL-compatible edition and Aurora PostgreSQL-compatible edition.</p> </li> </ul>',
          ),
        ),
      ]),
      MinCapacity: v.intersect([
        ResourceCapacitySchema,
        v.pipe(v.any(), v.description('The minimum capacity of the resource. ')),
      ]),
      MaxCapacity: v.intersect([
        ResourceCapacitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum capacity of the resource. The exception to this upper limit is if you specify a non-default setting for <b>PredictiveScalingMaxCapacityBehavior</b>. ',
          ),
        ),
      ]),
      TargetTrackingConfigurations: v.intersect([
        TargetTrackingConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The target tracking configurations (up to 10). Each of these structures must specify a unique scaling metric and a target value for the metric. ',
          ),
        ),
      ]),
      PredefinedLoadMetricSpecification: v.optional(
        v.intersect([
          PredefinedLoadMetricSpecificationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The predefined load metric to use for predictive scaling. This parameter or a <b>CustomizedLoadMetricSpecification</b> is required when configuring predictive scaling, and cannot be used otherwise. ',
            ),
          ),
        ]),
      ),
      CustomizedLoadMetricSpecification: v.optional(
        v.intersect([
          CustomizedLoadMetricSpecificationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The customized load metric to use for predictive scaling. This parameter or a <b>PredefinedLoadMetricSpecification</b> is required when configuring predictive scaling, and cannot be used otherwise. ',
            ),
          ),
        ]),
      ),
      ScheduledActionBufferTime: v.optional(
        v.intersect([
          ScheduledActionBufferTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The amount of time, in seconds, to buffer the run time of scheduled scaling actions when scaling out. For example, if the forecast says to add capacity at 10:00 AM, and the buffer time is 5 minutes, then the run time of the corresponding scheduled scaling action will be 9:55 AM. The intention is to give resources time to be provisioned. For example, it can take a few minutes to launch an EC2 instance. The actual amount of time required depends on several factors, such as the size of the instance and whether there are startup scripts to complete. </p> <p>The value must be less than the forecast interval duration of 3600 seconds (60 minutes). The default is 300 seconds. </p> <p>Only valid when configuring predictive scaling. </p>',
            ),
          ),
        ]),
      ),
      PredictiveScalingMaxCapacityBehavior: v.optional(
        v.intersect([
          PredictiveScalingMaxCapacityBehaviorSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Defines the behavior that should be applied if the forecast capacity approaches or exceeds the maximum capacity specified for the resource. The default value is <code>SetForecastCapacityToMaxCapacity</code>.</p> <p>The following are possible values:</p> <ul> <li> <p> <code>SetForecastCapacityToMaxCapacity</code> - AWS Auto Scaling cannot scale resource capacity higher than the maximum capacity. The maximum capacity is enforced as a hard limit. </p> </li> <li> <p> <code>SetMaxCapacityToForecastCapacity</code> - AWS Auto Scaling may scale resource capacity higher than the maximum capacity to equal but not exceed forecast capacity.</p> </li> <li> <p> <code>SetMaxCapacityAboveForecastCapacity</code> - AWS Auto Scaling may scale resource capacity higher than the maximum capacity by a specified buffer value. The intention is to give the target tracking scaling policy extra capacity if unexpected traffic occurs. </p> </li> </ul> <p>Only valid when configuring predictive scaling.</p>',
            ),
          ),
        ]),
      ),
      PredictiveScalingMaxCapacityBuffer: v.optional(
        v.intersect([
          ResourceCapacitySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The size of the capacity buffer to use when the forecast capacity is close to or exceeds the maximum capacity. The value is specified as a percentage relative to the forecast capacity. For example, if the buffer is 10, this means a 10 percent buffer, such that if the forecast capacity is 50, and the maximum capacity is 40, then the effective maximum capacity is 55.</p> <p>Only valid when configuring predictive scaling. Required if the <b>PredictiveScalingMaxCapacityBehavior</b> is set to <code>SetMaxCapacityAboveForecastCapacity</code>, and cannot be used otherwise.</p> <p>The range is 1-100.</p>',
            ),
          ),
        ]),
      ),
      PredictiveScalingMode: v.optional(
        v.intersect([
          PredictiveScalingModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The predictive scaling mode. The default value is <code>ForecastAndScale</code>. Otherwise, AWS Auto Scaling forecasts capacity but does not create any scheduled scaling actions based on the capacity forecast. ',
            ),
          ),
        ]),
      ),
      ScalingPolicyUpdateBehavior: v.optional(
        v.intersect([
          ScalingPolicyUpdateBehaviorSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Controls whether a resource's externally created scaling policies are kept or replaced. </p> <p>The default value is <code>KeepExternalPolicies</code>. If the parameter is set to <code>ReplaceExternalPolicies</code>, any scaling policies that are external to AWS Auto Scaling are deleted and new target tracking scaling policies created. </p> <p>Only valid when configuring dynamic scaling. </p> <p>Condition: The number of existing policies to be replaced must be less than or equal to 50. If there are more than 50 policies to be replaced, AWS Auto Scaling keeps all existing policies and does not create new ones.</p>",
            ),
          ),
        ]),
      ),
      DisableDynamicScaling: v.optional(
        v.intersect([
          DisableDynamicScalingSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Controls whether dynamic scaling by AWS Auto Scaling is disabled. When dynamic scaling is enabled, AWS Auto Scaling creates target tracking scaling policies based on the specified target tracking configurations. </p> <p>The default is enabled (<code>false</code>). </p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>Describes a scaling instruction for a scalable resource in a scaling plan. Each scaling instruction applies to one resource.</p> <p>AWS Auto Scaling creates target tracking scaling policies based on the scaling instructions. Target tracking scaling policies adjust the capacity of your scalable resource as required to maintain resource utilization at the target value that you specified. </p> <p>AWS Auto Scaling also configures predictive scaling for your Amazon EC2 Auto Scaling groups using a subset of parameters, including the load metric, the scaling metric, the target value for the scaling metric, the predictive scaling mode (forecast and scale or forecast only), and the desired behavior when the forecast capacity exceeds the maximum capacity of the resource. With predictive scaling, AWS Auto Scaling generates forecasts with traffic predictions for the two days ahead and schedules scaling actions that proactively add and remove resource capacity to match the forecast. </p> <important> <p>We recommend waiting a minimum of 24 hours after creating an Auto Scaling group to configure predictive scaling. At minimum, there must be 24 hours of historical data to generate a forecast. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/userguide/gs-best-practices.html">Best Practices for AWS Auto Scaling</a> in the <i>AWS Auto Scaling User Guide</i>.</p> </important>',
    ),
  ),
  v.metadata({ ref: 'ScalingInstruction' }),
)

export type ScalingInstruction = v.InferOutput<typeof ScalingInstructionSchema>

export const ScalingInstructionsSchema = v.pipe(
  v.array(ScalingInstructionSchema),
  v.metadata({ ref: 'ScalingInstructions' }),
)

export type ScalingInstructions = v.InferOutput<typeof ScalingInstructionsSchema>

export const CreateScalingPlanRequestSchema = v.pipe(
  v.object({
    ScalingPlanName: v.intersect([
      ScalingPlanNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the scaling plan. Names cannot contain vertical bars, colons, or forward slashes.',
        ),
      ),
    ]),
    ApplicationSource: v.intersect([
      ApplicationSourceSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A CloudFormation stack or set of tags. You can create one scaling plan per application source.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/APIReference/API_ApplicationSource.html">ApplicationSource</a> in the <i>AWS Auto Scaling API Reference</i>.</p>',
        ),
      ),
    ]),
    ScalingInstructions: v.intersect([
      ScalingInstructionsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The scaling instructions.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/APIReference/API_ScalingInstruction.html">ScalingInstruction</a> in the <i>AWS Auto Scaling API Reference</i>.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateScalingPlanRequest' }),
)

export type CreateScalingPlanRequest = v.InferOutput<typeof CreateScalingPlanRequestSchema>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ConcurrentUpdateExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ConcurrentUpdateException' }),
)

export type ConcurrentUpdateException = v.InferOutput<typeof ConcurrentUpdateExceptionSchema>

export const InternalServiceExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServiceException' }),
)

export type InternalServiceException = v.InferOutput<typeof InternalServiceExceptionSchema>

export const DeleteScalingPlanResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteScalingPlanResponse' }),
)

export type DeleteScalingPlanResponse = v.InferOutput<typeof DeleteScalingPlanResponseSchema>

export const DeleteScalingPlanRequestSchema = v.pipe(
  v.object({
    ScalingPlanName: v.intersect([
      ScalingPlanNameSchema,
      v.pipe(v.any(), v.description('The name of the scaling plan.')),
    ]),
    ScalingPlanVersion: v.intersect([
      ScalingPlanVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version number of the scaling plan. Currently, the only valid value is <code>1</code>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteScalingPlanRequest' }),
)

export type DeleteScalingPlanRequest = v.InferOutput<typeof DeleteScalingPlanRequestSchema>

export const ObjectNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ObjectNotFoundException' }),
)

export type ObjectNotFoundException = v.InferOutput<typeof ObjectNotFoundExceptionSchema>

export const PolicyNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\p{Print}+/u), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'PolicyName' }),
)

export type PolicyName = v.InferOutput<typeof PolicyNameSchema>

export const PolicyTypeSchema = v.pipe(
  v.literal('TargetTrackingScaling'),
  v.metadata({ ref: 'PolicyType' }),
)

export type PolicyType = v.InferOutput<typeof PolicyTypeSchema>

export const ScalingPolicySchema = v.pipe(
  v.pipe(
    v.object({
      PolicyName: v.intersect([
        PolicyNameSchema,
        v.pipe(v.any(), v.description('The name of the scaling policy.')),
      ]),
      PolicyType: v.intersect([
        PolicyTypeSchema,
        v.pipe(v.any(), v.description('The type of scaling policy.')),
      ]),
      TargetTrackingConfiguration: v.optional(
        v.intersect([
          TargetTrackingConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The target tracking scaling policy. Includes support for predefined or customized metrics.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents a scaling policy.'),
  ),
  v.metadata({ ref: 'ScalingPolicy' }),
)

export type ScalingPolicy = v.InferOutput<typeof ScalingPolicySchema>

export const ScalingPoliciesSchema = v.pipe(
  v.array(ScalingPolicySchema),
  v.metadata({ ref: 'ScalingPolicies' }),
)

export type ScalingPolicies = v.InferOutput<typeof ScalingPoliciesSchema>

export const ScalingStatusCodeSchema = v.pipe(
  v.picklist(['Inactive', 'PartiallyActive', 'Active']),
  v.metadata({ ref: 'ScalingStatusCode' }),
)

export type ScalingStatusCode = v.InferOutput<typeof ScalingStatusCodeSchema>

export const ScalingPlanResourceSchema = v.pipe(
  v.pipe(
    v.object({
      ScalingPlanName: v.intersect([
        ScalingPlanNameSchema,
        v.pipe(v.any(), v.description('The name of the scaling plan.')),
      ]),
      ScalingPlanVersion: v.intersect([
        ScalingPlanVersionSchema,
        v.pipe(v.any(), v.description('The version number of the scaling plan.')),
      ]),
      ServiceNamespace: v.intersect([
        ServiceNamespaceSchema,
        v.pipe(v.any(), v.description('The namespace of the AWS service.')),
      ]),
      ResourceId: v.intersect([
        ResourceIdMaxLen1600Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the resource. This string consists of the resource type and unique identifier.</p> <ul> <li> <p>Auto Scaling group - The resource type is <code>autoScalingGroup</code> and the unique identifier is the name of the Auto Scaling group. Example: <code>autoScalingGroup/my-asg</code>.</p> </li> <li> <p>ECS service - The resource type is <code>service</code> and the unique identifier is the cluster name and service name. Example: <code>service/default/sample-webapp</code>.</p> </li> <li> <p>Spot Fleet request - The resource type is <code>spot-fleet-request</code> and the unique identifier is the Spot Fleet request ID. Example: <code>spot-fleet-request/sfr-73fbd2ce-aa30-494c-8788-1cee4EXAMPLE</code>.</p> </li> <li> <p>DynamoDB table - The resource type is <code>table</code> and the unique identifier is the resource ID. Example: <code>table/my-table</code>.</p> </li> <li> <p>DynamoDB global secondary index - The resource type is <code>index</code> and the unique identifier is the resource ID. Example: <code>table/my-table/index/my-table-index</code>.</p> </li> <li> <p>Aurora DB cluster - The resource type is <code>cluster</code> and the unique identifier is the cluster name. Example: <code>cluster:my-db-cluster</code>.</p> </li> </ul>',
          ),
        ),
      ]),
      ScalableDimension: v.intersect([
        ScalableDimensionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The scalable dimension for the resource.</p> <ul> <li> <p> <code>autoscaling:autoScalingGroup:DesiredCapacity</code> - The desired capacity of an Auto Scaling group.</p> </li> <li> <p> <code>ecs:service:DesiredCount</code> - The desired task count of an ECS service.</p> </li> <li> <p> <code>ec2:spot-fleet-request:TargetCapacity</code> - The target capacity of a Spot Fleet request.</p> </li> <li> <p> <code>dynamodb:table:ReadCapacityUnits</code> - The provisioned read capacity for a DynamoDB table.</p> </li> <li> <p> <code>dynamodb:table:WriteCapacityUnits</code> - The provisioned write capacity for a DynamoDB table.</p> </li> <li> <p> <code>dynamodb:index:ReadCapacityUnits</code> - The provisioned read capacity for a DynamoDB global secondary index.</p> </li> <li> <p> <code>dynamodb:index:WriteCapacityUnits</code> - The provisioned write capacity for a DynamoDB global secondary index.</p> </li> <li> <p> <code>rds:cluster:ReadReplicaCount</code> - The count of Aurora Replicas in an Aurora DB cluster. Available for Aurora MySQL-compatible edition and Aurora PostgreSQL-compatible edition.</p> </li> </ul>',
          ),
        ),
      ]),
      ScalingPolicies: v.optional(
        v.intersect([
          ScalingPoliciesSchema,
          v.pipe(v.any(), v.description('The scaling policies.')),
        ]),
      ),
      ScalingStatusCode: v.intersect([
        ScalingStatusCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The scaling status of the resource.</p> <ul> <li> <p> <code>Active</code> - The scaling configuration is active.</p> </li> <li> <p> <code>Inactive</code> - The scaling configuration is not active because the scaling plan is being created or the scaling configuration could not be applied. Check the status message for more information.</p> </li> <li> <p> <code>PartiallyActive</code> - The scaling configuration is partially active because the scaling plan is being created or deleted or the scaling configuration could not be fully applied. Check the status message for more information.</p> </li> </ul>',
          ),
        ),
      ]),
      ScalingStatusMessage: v.optional(
        v.intersect([
          XmlStringSchema,
          v.pipe(
            v.any(),
            v.description('A simple message about the current scaling status of the resource.'),
          ),
        ]),
      ),
    }),
    v.description('Represents a scalable resource.'),
  ),
  v.metadata({ ref: 'ScalingPlanResource' }),
)

export type ScalingPlanResource = v.InferOutput<typeof ScalingPlanResourceSchema>

export const ScalingPlanResourcesSchema = v.pipe(
  v.array(ScalingPlanResourceSchema),
  v.metadata({ ref: 'ScalingPlanResources' }),
)

export type ScalingPlanResources = v.InferOutput<typeof ScalingPlanResourcesSchema>

export const NextTokenSchema = v.pipe(v.string(), v.metadata({ ref: 'NextToken' }))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const DescribeScalingPlanResourcesResponseSchema = v.pipe(
  v.partial(
    v.object({
      ScalingPlanResources: v.intersect([
        ScalingPlanResourcesSchema,
        v.pipe(v.any(), v.description('Information about the scalable resources.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token required to get the next set of results. This value is <code>null</code> if there are no more results to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeScalingPlanResourcesResponse' }),
)

export type DescribeScalingPlanResourcesResponse = v.InferOutput<
  typeof DescribeScalingPlanResourcesResponseSchema
>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const DescribeScalingPlanResourcesRequestSchema = v.pipe(
  v.object({
    ScalingPlanName: v.intersect([
      ScalingPlanNameSchema,
      v.pipe(v.any(), v.description('The name of the scaling plan.')),
    ]),
    ScalingPlanVersion: v.intersect([
      ScalingPlanVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version number of the scaling plan. Currently, the only valid value is <code>1</code>.',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of scalable resources to return. The value must be between 1 and 50. The default value is 50.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next set of results.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeScalingPlanResourcesRequest' }),
)

export type DescribeScalingPlanResourcesRequest = v.InferOutput<
  typeof DescribeScalingPlanResourcesRequestSchema
>

export const InvalidNextTokenExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidNextTokenException' }),
)

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const ScalingPlanStatusCodeSchema = v.pipe(
  v.picklist([
    'Active',
    'ActiveWithProblems',
    'CreationInProgress',
    'CreationFailed',
    'DeletionInProgress',
    'DeletionFailed',
    'UpdateInProgress',
    'UpdateFailed',
  ]),
  v.metadata({ ref: 'ScalingPlanStatusCode' }),
)

export type ScalingPlanStatusCode = v.InferOutput<typeof ScalingPlanStatusCodeSchema>

export const TimestampTypeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'TimestampType' }),
)

export type TimestampType = v.InferOutput<typeof TimestampTypeSchema>

export const ScalingPlanSchema = v.pipe(
  v.pipe(
    v.object({
      ScalingPlanName: v.intersect([
        ScalingPlanNameSchema,
        v.pipe(v.any(), v.description('The name of the scaling plan.')),
      ]),
      ScalingPlanVersion: v.intersect([
        ScalingPlanVersionSchema,
        v.pipe(v.any(), v.description('The version number of the scaling plan.')),
      ]),
      ApplicationSource: v.intersect([
        ApplicationSourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'A CloudFormation stack or a set of tags. You can create one scaling plan per application source.',
          ),
        ),
      ]),
      ScalingInstructions: v.intersect([
        ScalingInstructionsSchema,
        v.pipe(v.any(), v.description('The scaling instructions.')),
      ]),
      StatusCode: v.intersect([
        ScalingPlanStatusCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the scaling plan.</p> <ul> <li> <p> <code>Active</code> - The scaling plan is active.</p> </li> <li> <p> <code>ActiveWithProblems</code> - The scaling plan is active, but the scaling configuration for one or more resources could not be applied.</p> </li> <li> <p> <code>CreationInProgress</code> - The scaling plan is being created.</p> </li> <li> <p> <code>CreationFailed</code> - The scaling plan could not be created.</p> </li> <li> <p> <code>DeletionInProgress</code> - The scaling plan is being deleted.</p> </li> <li> <p> <code>DeletionFailed</code> - The scaling plan could not be deleted.</p> </li> <li> <p> <code>UpdateInProgress</code> - The scaling plan is being updated.</p> </li> <li> <p> <code>UpdateFailed</code> - The scaling plan could not be updated.</p> </li> </ul>',
          ),
        ),
      ]),
      StatusMessage: v.optional(
        v.intersect([
          XmlStringSchema,
          v.pipe(
            v.any(),
            v.description('A simple message about the current status of the scaling plan.'),
          ),
        ]),
      ),
      StatusStartTime: v.optional(
        v.intersect([
          TimestampTypeSchema,
          v.pipe(
            v.any(),
            v.description('The Unix time stamp when the scaling plan entered the current status.'),
          ),
        ]),
      ),
      CreationTime: v.optional(
        v.intersect([
          TimestampTypeSchema,
          v.pipe(v.any(), v.description('The Unix time stamp when the scaling plan was created.')),
        ]),
      ),
    }),
    v.description('Represents a scaling plan.'),
  ),
  v.metadata({ ref: 'ScalingPlan' }),
)

export type ScalingPlan = v.InferOutput<typeof ScalingPlanSchema>

export const ScalingPlansSchema = v.pipe(
  v.array(ScalingPlanSchema),
  v.metadata({ ref: 'ScalingPlans' }),
)

export type ScalingPlans = v.InferOutput<typeof ScalingPlansSchema>

export const DescribeScalingPlansResponseSchema = v.pipe(
  v.partial(
    v.object({
      ScalingPlans: v.intersect([
        ScalingPlansSchema,
        v.pipe(v.any(), v.description('Information about the scaling plans.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token required to get the next set of results. This value is <code>null</code> if there are no more results to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeScalingPlansResponse' }),
)

export type DescribeScalingPlansResponse = v.InferOutput<typeof DescribeScalingPlansResponseSchema>

export const ScalingPlanNamesSchema = v.pipe(
  v.array(ScalingPlanNameSchema),
  v.metadata({ ref: 'ScalingPlanNames' }),
)

export type ScalingPlanNames = v.InferOutput<typeof ScalingPlanNamesSchema>

export const ApplicationSourcesSchema = v.pipe(
  v.array(ApplicationSourceSchema),
  v.metadata({ ref: 'ApplicationSources' }),
)

export type ApplicationSources = v.InferOutput<typeof ApplicationSourcesSchema>

export const DescribeScalingPlansRequestSchema = v.pipe(
  v.partial(
    v.object({
      ScalingPlanNames: v.intersect([
        ScalingPlanNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The names of the scaling plans (up to 10). If you specify application sources, you cannot specify scaling plan names.',
          ),
        ),
      ]),
      ScalingPlanVersion: v.intersect([
        ScalingPlanVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The version number of the scaling plan. Currently, the only valid value is <code>1</code>.</p> <note> <p>If you specify a scaling plan version, you must also specify a scaling plan name.</p> </note>',
          ),
        ),
      ]),
      ApplicationSources: v.intersect([
        ApplicationSourcesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The sources for the applications (up to 10). If you specify scaling plan names, you cannot specify application sources.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of scalable resources to return. This value can be between 1 and 50. The default value is 50.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next set of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeScalingPlansRequest' }),
)

export type DescribeScalingPlansRequest = v.InferOutput<typeof DescribeScalingPlansRequestSchema>

export const DatapointSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Timestamp: v.intersect([
          TimestampTypeSchema,
          v.pipe(v.any(), v.description('The time stamp for the data point in UTC format.')),
        ]),
        Value: v.intersect([
          MetricScaleSchema,
          v.pipe(v.any(), v.description('The value of the data point.')),
        ]),
      }),
    ),
    v.description('Represents a single value in the forecast data used for predictive scaling.'),
  ),
  v.metadata({ ref: 'Datapoint' }),
)

export type Datapoint = v.InferOutput<typeof DatapointSchema>

export const DatapointsSchema = v.pipe(v.array(DatapointSchema), v.metadata({ ref: 'Datapoints' }))

export type Datapoints = v.InferOutput<typeof DatapointsSchema>

export const GetScalingPlanResourceForecastDataResponseSchema = v.pipe(
  v.object({
    Datapoints: v.intersect([
      DatapointsSchema,
      v.pipe(v.any(), v.description('The data points to return.')),
    ]),
  }),
  v.metadata({ ref: 'GetScalingPlanResourceForecastDataResponse' }),
)

export type GetScalingPlanResourceForecastDataResponse = v.InferOutput<
  typeof GetScalingPlanResourceForecastDataResponseSchema
>

export const ForecastDataTypeSchema = v.pipe(
  v.picklist([
    'CapacityForecast',
    'LoadForecast',
    'ScheduledActionMinCapacity',
    'ScheduledActionMaxCapacity',
  ]),
  v.metadata({ ref: 'ForecastDataType' }),
)

export type ForecastDataType = v.InferOutput<typeof ForecastDataTypeSchema>

export const GetScalingPlanResourceForecastDataRequestSchema = v.pipe(
  v.object({
    ScalingPlanName: v.intersect([
      ScalingPlanNameSchema,
      v.pipe(v.any(), v.description('The name of the scaling plan.')),
    ]),
    ScalingPlanVersion: v.intersect([
      ScalingPlanVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version number of the scaling plan. Currently, the only valid value is <code>1</code>.',
        ),
      ),
    ]),
    ServiceNamespace: v.intersect([
      ServiceNamespaceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The namespace of the AWS service. The only valid value is <code>autoscaling</code>. ',
        ),
      ),
    ]),
    ResourceId: v.intersect([
      XmlStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the resource. This string consists of a prefix (<code>autoScalingGroup</code>) followed by the name of a specified Auto Scaling group (<code>my-asg</code>). Example: <code>autoScalingGroup/my-asg</code>. ',
        ),
      ),
    ]),
    ScalableDimension: v.intersect([
      ScalableDimensionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The scalable dimension for the resource. The only valid value is <code>autoscaling:autoScalingGroup:DesiredCapacity</code>. ',
        ),
      ),
    ]),
    ForecastDataType: v.intersect([
      ForecastDataTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of forecast data to get.</p> <ul> <li> <p> <code>LoadForecast</code>: The load metric forecast. </p> </li> <li> <p> <code>CapacityForecast</code>: The capacity forecast. </p> </li> <li> <p> <code>ScheduledActionMinCapacity</code>: The minimum capacity for each scheduled scaling action. This data is calculated as the larger of two values: the capacity forecast or the minimum capacity in the scaling instruction.</p> </li> <li> <p> <code>ScheduledActionMaxCapacity</code>: The maximum capacity for each scheduled scaling action. The calculation used is determined by the predictive scaling maximum capacity behavior setting in the scaling instruction.</p> </li> </ul>',
        ),
      ),
    ]),
    StartTime: v.intersect([
      TimestampTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The inclusive start time of the time range for the forecast data to get. The date and time can be at most 56 days before the current date and time. ',
        ),
      ),
    ]),
    EndTime: v.intersect([
      TimestampTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The exclusive end time of the time range for the forecast data to get. The maximum time duration between the start and end time is seven days. </p> <p>Although this parameter can accept a date and time that is more than two days in the future, the availability of forecast data has limits. AWS Auto Scaling only issues forecasts for periods of two days in advance.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetScalingPlanResourceForecastDataRequest' }),
)

export type GetScalingPlanResourceForecastDataRequest = v.InferOutput<
  typeof GetScalingPlanResourceForecastDataRequestSchema
>

export const UpdateScalingPlanResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateScalingPlanResponse' }),
)

export type UpdateScalingPlanResponse = v.InferOutput<typeof UpdateScalingPlanResponseSchema>

export const UpdateScalingPlanRequestSchema = v.pipe(
  v.object({
    ScalingPlanName: v.intersect([
      ScalingPlanNameSchema,
      v.pipe(v.any(), v.description('The name of the scaling plan.')),
    ]),
    ScalingPlanVersion: v.intersect([
      ScalingPlanVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version number of the scaling plan. The only valid value is <code>1</code>. Currently, you cannot have multiple scaling plan versions.',
        ),
      ),
    ]),
    ApplicationSource: v.optional(
      v.intersect([
        ApplicationSourceSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A CloudFormation stack or set of tags.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/APIReference/API_ApplicationSource.html">ApplicationSource</a> in the <i>AWS Auto Scaling API Reference</i>.</p>',
          ),
        ),
      ]),
    ),
    ScalingInstructions: v.optional(
      v.intersect([
        ScalingInstructionsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The scaling instructions.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/APIReference/API_ScalingInstruction.html">ScalingInstruction</a> in the <i>AWS Auto Scaling API Reference</i>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateScalingPlanRequest' }),
)

export type UpdateScalingPlanRequest = v.InferOutput<typeof UpdateScalingPlanRequestSchema>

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
