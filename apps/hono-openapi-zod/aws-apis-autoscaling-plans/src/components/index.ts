import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ScalingPlanVersionSchema = z.int().meta({ ref: 'ScalingPlanVersion' })

export type ScalingPlanVersion = z.infer<typeof ScalingPlanVersionSchema>

export const CreateScalingPlanResponseSchema = z
  .object({
    ScalingPlanVersion: z.intersection(
      ScalingPlanVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version number of the scaling plan. This value is always <code>1</code>. Currently, you cannot have multiple scaling plan versions.',
        }),
    ),
  })
  .meta({ ref: 'CreateScalingPlanResponse' })

export type CreateScalingPlanResponse = z.infer<typeof CreateScalingPlanResponseSchema>

export const ScalingPlanNameSchema = z
  .string()
  .regex(/[\p{Print}&&[^|:\/]]+/u)
  .min(1)
  .max(128)
  .meta({ ref: 'ScalingPlanName' })

export type ScalingPlanName = z.infer<typeof ScalingPlanNameSchema>

export const XmlStringSchema = z.string().meta({ ref: 'XmlString' })

export type XmlString = z.infer<typeof XmlStringSchema>

export const XmlStringMaxLen128Schema = z
  .string()
  .min(1)
  .max(128)
  .meta({ ref: 'XmlStringMaxLen128' })

export type XmlStringMaxLen128 = z.infer<typeof XmlStringMaxLen128Schema>

export const XmlStringMaxLen256Schema = z
  .string()
  .min(1)
  .max(256)
  .meta({ ref: 'XmlStringMaxLen256' })

export type XmlStringMaxLen256 = z.infer<typeof XmlStringMaxLen256Schema>

export const TagValuesSchema = z.array(XmlStringMaxLen256Schema).meta({ ref: 'TagValues' })

export type TagValues = z.infer<typeof TagValuesSchema>

export const TagFilterSchema = z
  .object({
    Key: z
      .intersection(XmlStringMaxLen128Schema, z.any().meta({ description: 'The tag key.' }))
      .exactOptional(),
    Values: z
      .intersection(TagValuesSchema, z.any().meta({ description: 'The tag values (0 to 20).' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents a tag.' })
  .meta({ ref: 'TagFilter' })

export type TagFilter = z.infer<typeof TagFilterSchema>

export const TagFiltersSchema = z.array(TagFilterSchema).meta({ ref: 'TagFilters' })

export type TagFilters = z.infer<typeof TagFiltersSchema>

export const ApplicationSourceSchema = z
  .object({
    CloudFormationStackARN: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of a AWS CloudFormation stack.' }),
      )
      .exactOptional(),
    TagFilters: z
      .intersection(TagFiltersSchema, z.any().meta({ description: 'A set of tags (up to 50).' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents an application source.' })
  .meta({ ref: 'ApplicationSource' })

export type ApplicationSource = z.infer<typeof ApplicationSourceSchema>

export const ServiceNamespaceSchema = z
  .enum(['autoscaling', 'ecs', 'ec2', 'rds', 'dynamodb'])
  .meta({ ref: 'ServiceNamespace' })

export type ServiceNamespace = z.infer<typeof ServiceNamespaceSchema>

export const ResourceIdMaxLen1600Schema = z
  .string()
  .min(1)
  .max(1600)
  .meta({ ref: 'ResourceIdMaxLen1600' })

export type ResourceIdMaxLen1600 = z.infer<typeof ResourceIdMaxLen1600Schema>

export const ScalableDimensionSchema = z
  .enum([
    'autoscaling:autoScalingGroup:DesiredCapacity',
    'ecs:service:DesiredCount',
    'ec2:spot-fleet-request:TargetCapacity',
    'rds:cluster:ReadReplicaCount',
    'dynamodb:table:ReadCapacityUnits',
    'dynamodb:table:WriteCapacityUnits',
    'dynamodb:index:ReadCapacityUnits',
    'dynamodb:index:WriteCapacityUnits',
  ])
  .meta({ ref: 'ScalableDimension' })

export type ScalableDimension = z.infer<typeof ScalableDimensionSchema>

export const ResourceCapacitySchema = z.int().meta({ ref: 'ResourceCapacity' })

export type ResourceCapacity = z.infer<typeof ResourceCapacitySchema>

export const ScalingMetricTypeSchema = z
  .enum([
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
  ])
  .meta({ ref: 'ScalingMetricType' })

export type ScalingMetricType = z.infer<typeof ScalingMetricTypeSchema>

export const ResourceLabelSchema = z.string().min(1).max(1023).meta({ ref: 'ResourceLabel' })

export type ResourceLabel = z.infer<typeof ResourceLabelSchema>

export const PredefinedScalingMetricSpecificationSchema = z
  .object({
    PredefinedScalingMetricType: z.intersection(
      ScalingMetricTypeSchema,
      z
        .any()
        .meta({
          description:
            'The metric type. The <code>ALBRequestCountPerTarget</code> metric type applies only to Auto Scaling groups, Spot Fleet requests, and ECS services.',
        }),
    ),
    ResourceLabel: z
      .intersection(
        ResourceLabelSchema,
        z
          .any()
          .meta({
            description:
              '<p>Identifies the resource associated with the metric type. You can\'t specify a resource label unless the metric type is <code>ALBRequestCountPerTarget</code> and there is a target group for an Application Load Balancer attached to the Auto Scaling group, Spot Fleet request, or ECS service.</p> <p>You create the resource label by appending the final portion of the load balancer ARN and the final portion of the target group ARN into a single value, separated by a forward slash (/). The format is app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt;/targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt;, where:</p> <ul> <li> <p>app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt; is the final portion of the load balancer ARN</p> </li> <li> <p>targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt; is the final portion of the target group ARN.</p> </li> </ul> <p>This is an example: app/EC2Co-EcsEl-1TKLTMITMM0EO/f37c06a68c1748aa/targetgroup/EC2Co-Defau-LDNM7Q3ZH1ZN/6d4ea56ca2d6a18d.</p> <p>To find the ARN for an Application Load Balancer, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operation. To find the ARN for the target group, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a predefined metric that can be used for dynamic scaling as part of a target tracking scaling policy.',
  })
  .meta({ ref: 'PredefinedScalingMetricSpecification' })

export type PredefinedScalingMetricSpecification = z.infer<
  typeof PredefinedScalingMetricSpecificationSchema
>

export const MetricNameSchema = z.string().meta({ ref: 'MetricName' })

export type MetricName = z.infer<typeof MetricNameSchema>

export const MetricNamespaceSchema = z.string().meta({ ref: 'MetricNamespace' })

export type MetricNamespace = z.infer<typeof MetricNamespaceSchema>

export const MetricDimensionNameSchema = z.string().meta({ ref: 'MetricDimensionName' })

export type MetricDimensionName = z.infer<typeof MetricDimensionNameSchema>

export const MetricDimensionValueSchema = z.string().meta({ ref: 'MetricDimensionValue' })

export type MetricDimensionValue = z.infer<typeof MetricDimensionValueSchema>

export const MetricDimensionSchema = z
  .object({
    Name: z.intersection(
      MetricDimensionNameSchema,
      z.any().meta({ description: 'The name of the dimension.' }),
    ),
    Value: z.intersection(
      MetricDimensionValueSchema,
      z.any().meta({ description: 'The value of the dimension.' }),
    ),
  })
  .meta({ description: 'Represents a dimension for a customized metric.' })
  .meta({ ref: 'MetricDimension' })

export type MetricDimension = z.infer<typeof MetricDimensionSchema>

export const MetricDimensionsSchema = z
  .array(MetricDimensionSchema)
  .meta({ ref: 'MetricDimensions' })

export type MetricDimensions = z.infer<typeof MetricDimensionsSchema>

export const MetricStatisticSchema = z
  .enum(['Average', 'Minimum', 'Maximum', 'SampleCount', 'Sum'])
  .meta({ ref: 'MetricStatistic' })

export type MetricStatistic = z.infer<typeof MetricStatisticSchema>

export const MetricUnitSchema = z.string().meta({ ref: 'MetricUnit' })

export type MetricUnit = z.infer<typeof MetricUnitSchema>

export const CustomizedScalingMetricSpecificationSchema = z
  .object({
    MetricName: z.intersection(
      MetricNameSchema,
      z.any().meta({ description: 'The name of the metric.' }),
    ),
    Namespace: z.intersection(
      MetricNamespaceSchema,
      z.any().meta({ description: 'The namespace of the metric.' }),
    ),
    Dimensions: z
      .intersection(
        MetricDimensionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The dimensions of the metric.</p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your customized scaling metric specification.</p>',
          }),
      )
      .exactOptional(),
    Statistic: z.intersection(
      MetricStatisticSchema,
      z.any().meta({ description: 'The statistic of the metric.' }),
    ),
    Unit: z
      .intersection(MetricUnitSchema, z.any().meta({ description: 'The unit of the metric. ' }))
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents a CloudWatch metric of your choosing that can be used for dynamic scaling as part of a target tracking scaling policy. </p> <p>To create your customized scaling metric specification:</p> <ul> <li> <p>Add values for each required parameter from CloudWatch. You can use an existing metric, or a new metric that you create. To use your own metric, you must first publish the metric to CloudWatch. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html">Publish Custom Metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </li> <li> <p>Choose a metric that changes proportionally with capacity. The value of the metric should increase or decrease in inverse proportion to the number of capacity units. That is, the value of the metric should decrease when capacity increases. </p> </li> </ul> <p>For information about terminology, available metrics, or how to publish new metrics, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch Concepts</a> in the <i>Amazon CloudWatch User Guide</i>. </p>',
  })
  .meta({ ref: 'CustomizedScalingMetricSpecification' })

export type CustomizedScalingMetricSpecification = z.infer<
  typeof CustomizedScalingMetricSpecificationSchema
>

export const MetricScaleSchema = z.number().meta({ ref: 'MetricScale' })

export type MetricScale = z.infer<typeof MetricScaleSchema>

export const DisableScaleInSchema = z.boolean().meta({ ref: 'DisableScaleIn' })

export type DisableScaleIn = z.infer<typeof DisableScaleInSchema>

export const CooldownSchema = z.int().meta({ ref: 'Cooldown' })

export type Cooldown = z.infer<typeof CooldownSchema>

export const TargetTrackingConfigurationSchema = z
  .object({
    PredefinedScalingMetricSpecification: z
      .intersection(
        PredefinedScalingMetricSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'A predefined metric. You can specify either a predefined metric or a customized metric.',
          }),
      )
      .exactOptional(),
    CustomizedScalingMetricSpecification: z
      .intersection(
        CustomizedScalingMetricSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'A customized metric. You can specify either a predefined metric or a customized metric. ',
          }),
      )
      .exactOptional(),
    TargetValue: z.intersection(
      MetricScaleSchema,
      z
        .any()
        .meta({
          description:
            "The target value for the metric. Although this property accepts numbers of type Double, it won't accept values that are either too small or too large. Values must be in the range of -2^360 to 2^360.",
        }),
    ),
    DisableScaleIn: z
      .intersection(
        DisableScaleInSchema,
        z
          .any()
          .meta({
            description:
              "<p>Indicates whether scale in by the target tracking scaling policy is disabled. If the value is <code>true</code>, scale in is disabled and the target tracking scaling policy doesn't remove capacity from the scalable resource. Otherwise, scale in is enabled and the target tracking scaling policy can remove capacity from the scalable resource. </p> <p>The default value is <code>false</code>.</p>",
          }),
      )
      .exactOptional(),
    ScaleOutCooldown: z
      .intersection(
        CooldownSchema,
        z
          .any()
          .meta({
            description:
              "<p>The amount of time, in seconds, to wait for a previous scale-out activity to take effect. This property is not used if the scalable resource is an Auto Scaling group.</p> <p>With the <i>scale-out cooldown period</i>, the intention is to continuously (but not excessively) scale out. After Auto Scaling successfully scales out using a target tracking scaling policy, it starts to calculate the cooldown time. The scaling policy won't increase the desired capacity again unless either a larger scale out is triggered or the cooldown period ends.</p>",
          }),
      )
      .exactOptional(),
    ScaleInCooldown: z
      .intersection(
        CooldownSchema,
        z
          .any()
          .meta({
            description:
              "<p>The amount of time, in seconds, after a scale-in activity completes before another scale-in activity can start. This property is not used if the scalable resource is an Auto Scaling group.</p> <p>With the <i>scale-in cooldown period</i>, the intention is to scale in conservatively to protect your application’s availability, so scale-in activities are blocked until the cooldown period has expired. However, if another alarm triggers a scale-out activity during the scale-in cooldown period, Auto Scaling scales out the target immediately. In this case, the scale-in cooldown period stops and doesn't complete.</p>",
          }),
      )
      .exactOptional(),
    EstimatedInstanceWarmup: z
      .intersection(
        CooldownSchema,
        z
          .any()
          .meta({
            description:
              'The estimated time, in seconds, until a newly launched instance can contribute to the CloudWatch metrics. This value is used only if the resource is an Auto Scaling group.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a target tracking configuration to use with AWS Auto Scaling. Used with <a>ScalingInstruction</a> and <a>ScalingPolicy</a>.',
  })
  .meta({ ref: 'TargetTrackingConfiguration' })

export type TargetTrackingConfiguration = z.infer<typeof TargetTrackingConfigurationSchema>

export const TargetTrackingConfigurationsSchema = z
  .array(TargetTrackingConfigurationSchema)
  .meta({ ref: 'TargetTrackingConfigurations' })

export type TargetTrackingConfigurations = z.infer<typeof TargetTrackingConfigurationsSchema>

export const LoadMetricTypeSchema = z
  .enum([
    'ASGTotalCPUUtilization',
    'ASGTotalNetworkIn',
    'ASGTotalNetworkOut',
    'ALBTargetGroupRequestCount',
  ])
  .meta({ ref: 'LoadMetricType' })

export type LoadMetricType = z.infer<typeof LoadMetricTypeSchema>

export const PredefinedLoadMetricSpecificationSchema = z
  .object({
    PredefinedLoadMetricType: z.intersection(
      LoadMetricTypeSchema,
      z.any().meta({ description: 'The metric type.' }),
    ),
    ResourceLabel: z
      .intersection(
        ResourceLabelSchema,
        z
          .any()
          .meta({
            description:
              '<p>Identifies the resource associated with the metric type. You can\'t specify a resource label unless the metric type is <code>ALBTargetGroupRequestCount</code> and there is a target group for an Application Load Balancer attached to the Auto Scaling group.</p> <p>You create the resource label by appending the final portion of the load balancer ARN and the final portion of the target group ARN into a single value, separated by a forward slash (/). The format is app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt;/targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt;, where:</p> <ul> <li> <p>app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt; is the final portion of the load balancer ARN</p> </li> <li> <p>targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt; is the final portion of the target group ARN.</p> </li> </ul> <p>This is an example: app/EC2Co-EcsEl-1TKLTMITMM0EO/f37c06a68c1748aa/targetgroup/EC2Co-Defau-LDNM7Q3ZH1ZN/6d4ea56ca2d6a18d.</p> <p>To find the ARN for an Application Load Balancer, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operation. To find the ARN for the target group, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents a predefined metric that can be used for predictive scaling.</p> <p>After creating your scaling plan, you can use the AWS Auto Scaling console to visualize forecasts for the specified metric. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/userguide/gs-create-scaling-plan.html#gs-view-resource">View Scaling Information for a Resource</a> in the <i>AWS Auto Scaling User Guide</i>.</p>',
  })
  .meta({ ref: 'PredefinedLoadMetricSpecification' })

export type PredefinedLoadMetricSpecification = z.infer<
  typeof PredefinedLoadMetricSpecificationSchema
>

export const CustomizedLoadMetricSpecificationSchema = z
  .object({
    MetricName: z.intersection(
      MetricNameSchema,
      z.any().meta({ description: 'The name of the metric.' }),
    ),
    Namespace: z.intersection(
      MetricNamespaceSchema,
      z.any().meta({ description: 'The namespace of the metric.' }),
    ),
    Dimensions: z
      .intersection(
        MetricDimensionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The dimensions of the metric.</p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your customized load metric specification.</p>',
          }),
      )
      .exactOptional(),
    Statistic: z.intersection(
      MetricStatisticSchema,
      z
        .any()
        .meta({
          description: 'The statistic of the metric. The only valid value is <code>Sum</code>.',
        }),
    ),
    Unit: z
      .intersection(MetricUnitSchema, z.any().meta({ description: 'The unit of the metric.' }))
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents a CloudWatch metric of your choosing that can be used for predictive scaling. </p> <p>For predictive scaling to work with a customized load metric specification, AWS Auto Scaling needs access to the <code>Sum</code> and <code>Average</code> statistics that CloudWatch computes from metric data.</p> <p>When you choose a load metric, make sure that the required <code>Sum</code> and <code>Average</code> statistics for your metric are available in CloudWatch and that they provide relevant data for predictive scaling. The <code>Sum</code> statistic must represent the total load on the resource, and the <code>Average</code> statistic must represent the average load per capacity unit of the resource. For example, there is a metric that counts the number of requests processed by your Auto Scaling group. If the <code>Sum</code> statistic represents the total request count processed by the group, then the <code>Average</code> statistic for the specified metric must represent the average request count processed by each instance of the group. </p> <p>If you publish your own metrics, you can aggregate the data points at a given interval and then publish the aggregated data points to CloudWatch. Before AWS Auto Scaling generates the forecast, it sums up all the metric data points that occurred within each hour to match the granularity period that is used in the forecast (60 minutes).</p> <p>For information about terminology, available metrics, or how to publish new metrics, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch Concepts</a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>After creating your scaling plan, you can use the AWS Auto Scaling console to visualize forecasts for the specified metric. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/userguide/gs-create-scaling-plan.html#gs-view-resource">View Scaling Information for a Resource</a> in the <i>AWS Auto Scaling User Guide</i>.</p>',
  })
  .meta({ ref: 'CustomizedLoadMetricSpecification' })

export type CustomizedLoadMetricSpecification = z.infer<
  typeof CustomizedLoadMetricSpecificationSchema
>

export const ScheduledActionBufferTimeSchema = z
  .int()
  .min(0)
  .meta({ ref: 'ScheduledActionBufferTime' })

export type ScheduledActionBufferTime = z.infer<typeof ScheduledActionBufferTimeSchema>

export const PredictiveScalingMaxCapacityBehaviorSchema = z
  .enum([
    'SetForecastCapacityToMaxCapacity',
    'SetMaxCapacityToForecastCapacity',
    'SetMaxCapacityAboveForecastCapacity',
  ])
  .meta({ ref: 'PredictiveScalingMaxCapacityBehavior' })

export type PredictiveScalingMaxCapacityBehavior = z.infer<
  typeof PredictiveScalingMaxCapacityBehaviorSchema
>

export const PredictiveScalingModeSchema = z
  .enum(['ForecastAndScale', 'ForecastOnly'])
  .meta({ ref: 'PredictiveScalingMode' })

export type PredictiveScalingMode = z.infer<typeof PredictiveScalingModeSchema>

export const ScalingPolicyUpdateBehaviorSchema = z
  .enum(['KeepExternalPolicies', 'ReplaceExternalPolicies'])
  .meta({ ref: 'ScalingPolicyUpdateBehavior' })

export type ScalingPolicyUpdateBehavior = z.infer<typeof ScalingPolicyUpdateBehaviorSchema>

export const DisableDynamicScalingSchema = z.boolean().meta({ ref: 'DisableDynamicScaling' })

export type DisableDynamicScaling = z.infer<typeof DisableDynamicScalingSchema>

export const ScalingInstructionSchema = z
  .object({
    ServiceNamespace: z.intersection(
      ServiceNamespaceSchema,
      z.any().meta({ description: 'The namespace of the AWS service.' }),
    ),
    ResourceId: z.intersection(
      ResourceIdMaxLen1600Schema,
      z
        .any()
        .meta({
          description:
            '<p>The ID of the resource. This string consists of the resource type and unique identifier.</p> <ul> <li> <p>Auto Scaling group - The resource type is <code>autoScalingGroup</code> and the unique identifier is the name of the Auto Scaling group. Example: <code>autoScalingGroup/my-asg</code>.</p> </li> <li> <p>ECS service - The resource type is <code>service</code> and the unique identifier is the cluster name and service name. Example: <code>service/default/sample-webapp</code>.</p> </li> <li> <p>Spot Fleet request - The resource type is <code>spot-fleet-request</code> and the unique identifier is the Spot Fleet request ID. Example: <code>spot-fleet-request/sfr-73fbd2ce-aa30-494c-8788-1cee4EXAMPLE</code>.</p> </li> <li> <p>DynamoDB table - The resource type is <code>table</code> and the unique identifier is the resource ID. Example: <code>table/my-table</code>.</p> </li> <li> <p>DynamoDB global secondary index - The resource type is <code>index</code> and the unique identifier is the resource ID. Example: <code>table/my-table/index/my-table-index</code>.</p> </li> <li> <p>Aurora DB cluster - The resource type is <code>cluster</code> and the unique identifier is the cluster name. Example: <code>cluster:my-db-cluster</code>.</p> </li> </ul>',
        }),
    ),
    ScalableDimension: z.intersection(
      ScalableDimensionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The scalable dimension associated with the resource.</p> <ul> <li> <p> <code>autoscaling:autoScalingGroup:DesiredCapacity</code> - The desired capacity of an Auto Scaling group.</p> </li> <li> <p> <code>ecs:service:DesiredCount</code> - The desired task count of an ECS service.</p> </li> <li> <p> <code>ec2:spot-fleet-request:TargetCapacity</code> - The target capacity of a Spot Fleet request.</p> </li> <li> <p> <code>dynamodb:table:ReadCapacityUnits</code> - The provisioned read capacity for a DynamoDB table.</p> </li> <li> <p> <code>dynamodb:table:WriteCapacityUnits</code> - The provisioned write capacity for a DynamoDB table.</p> </li> <li> <p> <code>dynamodb:index:ReadCapacityUnits</code> - The provisioned read capacity for a DynamoDB global secondary index.</p> </li> <li> <p> <code>dynamodb:index:WriteCapacityUnits</code> - The provisioned write capacity for a DynamoDB global secondary index.</p> </li> <li> <p> <code>rds:cluster:ReadReplicaCount</code> - The count of Aurora Replicas in an Aurora DB cluster. Available for Aurora MySQL-compatible edition and Aurora PostgreSQL-compatible edition.</p> </li> </ul>',
        }),
    ),
    MinCapacity: z.intersection(
      ResourceCapacitySchema,
      z.any().meta({ description: 'The minimum capacity of the resource. ' }),
    ),
    MaxCapacity: z.intersection(
      ResourceCapacitySchema,
      z
        .any()
        .meta({
          description:
            'The maximum capacity of the resource. The exception to this upper limit is if you specify a non-default setting for <b>PredictiveScalingMaxCapacityBehavior</b>. ',
        }),
    ),
    TargetTrackingConfigurations: z.intersection(
      TargetTrackingConfigurationsSchema,
      z
        .any()
        .meta({
          description:
            'The target tracking configurations (up to 10). Each of these structures must specify a unique scaling metric and a target value for the metric. ',
        }),
    ),
    PredefinedLoadMetricSpecification: z
      .intersection(
        PredefinedLoadMetricSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'The predefined load metric to use for predictive scaling. This parameter or a <b>CustomizedLoadMetricSpecification</b> is required when configuring predictive scaling, and cannot be used otherwise. ',
          }),
      )
      .exactOptional(),
    CustomizedLoadMetricSpecification: z
      .intersection(
        CustomizedLoadMetricSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'The customized load metric to use for predictive scaling. This parameter or a <b>PredefinedLoadMetricSpecification</b> is required when configuring predictive scaling, and cannot be used otherwise. ',
          }),
      )
      .exactOptional(),
    ScheduledActionBufferTime: z
      .intersection(
        ScheduledActionBufferTimeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The amount of time, in seconds, to buffer the run time of scheduled scaling actions when scaling out. For example, if the forecast says to add capacity at 10:00 AM, and the buffer time is 5 minutes, then the run time of the corresponding scheduled scaling action will be 9:55 AM. The intention is to give resources time to be provisioned. For example, it can take a few minutes to launch an EC2 instance. The actual amount of time required depends on several factors, such as the size of the instance and whether there are startup scripts to complete. </p> <p>The value must be less than the forecast interval duration of 3600 seconds (60 minutes). The default is 300 seconds. </p> <p>Only valid when configuring predictive scaling. </p>',
          }),
      )
      .exactOptional(),
    PredictiveScalingMaxCapacityBehavior: z
      .intersection(
        PredictiveScalingMaxCapacityBehaviorSchema,
        z
          .any()
          .meta({
            description:
              '<p>Defines the behavior that should be applied if the forecast capacity approaches or exceeds the maximum capacity specified for the resource. The default value is <code>SetForecastCapacityToMaxCapacity</code>.</p> <p>The following are possible values:</p> <ul> <li> <p> <code>SetForecastCapacityToMaxCapacity</code> - AWS Auto Scaling cannot scale resource capacity higher than the maximum capacity. The maximum capacity is enforced as a hard limit. </p> </li> <li> <p> <code>SetMaxCapacityToForecastCapacity</code> - AWS Auto Scaling may scale resource capacity higher than the maximum capacity to equal but not exceed forecast capacity.</p> </li> <li> <p> <code>SetMaxCapacityAboveForecastCapacity</code> - AWS Auto Scaling may scale resource capacity higher than the maximum capacity by a specified buffer value. The intention is to give the target tracking scaling policy extra capacity if unexpected traffic occurs. </p> </li> </ul> <p>Only valid when configuring predictive scaling.</p>',
          }),
      )
      .exactOptional(),
    PredictiveScalingMaxCapacityBuffer: z
      .intersection(
        ResourceCapacitySchema,
        z
          .any()
          .meta({
            description:
              '<p>The size of the capacity buffer to use when the forecast capacity is close to or exceeds the maximum capacity. The value is specified as a percentage relative to the forecast capacity. For example, if the buffer is 10, this means a 10 percent buffer, such that if the forecast capacity is 50, and the maximum capacity is 40, then the effective maximum capacity is 55.</p> <p>Only valid when configuring predictive scaling. Required if the <b>PredictiveScalingMaxCapacityBehavior</b> is set to <code>SetMaxCapacityAboveForecastCapacity</code>, and cannot be used otherwise.</p> <p>The range is 1-100.</p>',
          }),
      )
      .exactOptional(),
    PredictiveScalingMode: z
      .intersection(
        PredictiveScalingModeSchema,
        z
          .any()
          .meta({
            description:
              'The predictive scaling mode. The default value is <code>ForecastAndScale</code>. Otherwise, AWS Auto Scaling forecasts capacity but does not create any scheduled scaling actions based on the capacity forecast. ',
          }),
      )
      .exactOptional(),
    ScalingPolicyUpdateBehavior: z
      .intersection(
        ScalingPolicyUpdateBehaviorSchema,
        z
          .any()
          .meta({
            description:
              "<p>Controls whether a resource's externally created scaling policies are kept or replaced. </p> <p>The default value is <code>KeepExternalPolicies</code>. If the parameter is set to <code>ReplaceExternalPolicies</code>, any scaling policies that are external to AWS Auto Scaling are deleted and new target tracking scaling policies created. </p> <p>Only valid when configuring dynamic scaling. </p> <p>Condition: The number of existing policies to be replaced must be less than or equal to 50. If there are more than 50 policies to be replaced, AWS Auto Scaling keeps all existing policies and does not create new ones.</p>",
          }),
      )
      .exactOptional(),
    DisableDynamicScaling: z
      .intersection(
        DisableDynamicScalingSchema,
        z
          .any()
          .meta({
            description:
              '<p>Controls whether dynamic scaling by AWS Auto Scaling is disabled. When dynamic scaling is enabled, AWS Auto Scaling creates target tracking scaling policies based on the specified target tracking configurations. </p> <p>The default is enabled (<code>false</code>). </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a scaling instruction for a scalable resource in a scaling plan. Each scaling instruction applies to one resource.</p> <p>AWS Auto Scaling creates target tracking scaling policies based on the scaling instructions. Target tracking scaling policies adjust the capacity of your scalable resource as required to maintain resource utilization at the target value that you specified. </p> <p>AWS Auto Scaling also configures predictive scaling for your Amazon EC2 Auto Scaling groups using a subset of parameters, including the load metric, the scaling metric, the target value for the scaling metric, the predictive scaling mode (forecast and scale or forecast only), and the desired behavior when the forecast capacity exceeds the maximum capacity of the resource. With predictive scaling, AWS Auto Scaling generates forecasts with traffic predictions for the two days ahead and schedules scaling actions that proactively add and remove resource capacity to match the forecast. </p> <important> <p>We recommend waiting a minimum of 24 hours after creating an Auto Scaling group to configure predictive scaling. At minimum, there must be 24 hours of historical data to generate a forecast. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/userguide/gs-best-practices.html">Best Practices for AWS Auto Scaling</a> in the <i>AWS Auto Scaling User Guide</i>.</p> </important>',
  })
  .meta({ ref: 'ScalingInstruction' })

export type ScalingInstruction = z.infer<typeof ScalingInstructionSchema>

export const ScalingInstructionsSchema = z
  .array(ScalingInstructionSchema)
  .meta({ ref: 'ScalingInstructions' })

export type ScalingInstructions = z.infer<typeof ScalingInstructionsSchema>

export const CreateScalingPlanRequestSchema = z
  .object({
    ScalingPlanName: z.intersection(
      ScalingPlanNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the scaling plan. Names cannot contain vertical bars, colons, or forward slashes.',
        }),
    ),
    ApplicationSource: z.intersection(
      ApplicationSourceSchema,
      z
        .any()
        .meta({
          description:
            '<p>A CloudFormation stack or set of tags. You can create one scaling plan per application source.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/APIReference/API_ApplicationSource.html">ApplicationSource</a> in the <i>AWS Auto Scaling API Reference</i>.</p>',
        }),
    ),
    ScalingInstructions: z.intersection(
      ScalingInstructionsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The scaling instructions.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/APIReference/API_ScalingInstruction.html">ScalingInstruction</a> in the <i>AWS Auto Scaling API Reference</i>.</p>',
        }),
    ),
  })
  .meta({ ref: 'CreateScalingPlanRequest' })

export type CreateScalingPlanRequest = z.infer<typeof CreateScalingPlanRequestSchema>

export const ValidationExceptionSchema = z.any().meta({ ref: 'ValidationException' })

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const LimitExceededExceptionSchema = z.any().meta({ ref: 'LimitExceededException' })

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const ConcurrentUpdateExceptionSchema = z.any().meta({ ref: 'ConcurrentUpdateException' })

export type ConcurrentUpdateException = z.infer<typeof ConcurrentUpdateExceptionSchema>

export const InternalServiceExceptionSchema = z.any().meta({ ref: 'InternalServiceException' })

export type InternalServiceException = z.infer<typeof InternalServiceExceptionSchema>

export const DeleteScalingPlanResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteScalingPlanResponse' })

export type DeleteScalingPlanResponse = z.infer<typeof DeleteScalingPlanResponseSchema>

export const DeleteScalingPlanRequestSchema = z
  .object({
    ScalingPlanName: z.intersection(
      ScalingPlanNameSchema,
      z.any().meta({ description: 'The name of the scaling plan.' }),
    ),
    ScalingPlanVersion: z.intersection(
      ScalingPlanVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version number of the scaling plan. Currently, the only valid value is <code>1</code>.',
        }),
    ),
  })
  .meta({ ref: 'DeleteScalingPlanRequest' })

export type DeleteScalingPlanRequest = z.infer<typeof DeleteScalingPlanRequestSchema>

export const ObjectNotFoundExceptionSchema = z.any().meta({ ref: 'ObjectNotFoundException' })

export type ObjectNotFoundException = z.infer<typeof ObjectNotFoundExceptionSchema>

export const PolicyNameSchema = z
  .string()
  .regex(/\p{Print}+/u)
  .min(1)
  .max(256)
  .meta({ ref: 'PolicyName' })

export type PolicyName = z.infer<typeof PolicyNameSchema>

export const PolicyTypeSchema = z.literal('TargetTrackingScaling').meta({ ref: 'PolicyType' })

export type PolicyType = z.infer<typeof PolicyTypeSchema>

export const ScalingPolicySchema = z
  .object({
    PolicyName: z.intersection(
      PolicyNameSchema,
      z.any().meta({ description: 'The name of the scaling policy.' }),
    ),
    PolicyType: z.intersection(
      PolicyTypeSchema,
      z.any().meta({ description: 'The type of scaling policy.' }),
    ),
    TargetTrackingConfiguration: z
      .intersection(
        TargetTrackingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The target tracking scaling policy. Includes support for predefined or customized metrics.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a scaling policy.' })
  .meta({ ref: 'ScalingPolicy' })

export type ScalingPolicy = z.infer<typeof ScalingPolicySchema>

export const ScalingPoliciesSchema = z.array(ScalingPolicySchema).meta({ ref: 'ScalingPolicies' })

export type ScalingPolicies = z.infer<typeof ScalingPoliciesSchema>

export const ScalingStatusCodeSchema = z
  .enum(['Inactive', 'PartiallyActive', 'Active'])
  .meta({ ref: 'ScalingStatusCode' })

export type ScalingStatusCode = z.infer<typeof ScalingStatusCodeSchema>

export const ScalingPlanResourceSchema = z
  .object({
    ScalingPlanName: z.intersection(
      ScalingPlanNameSchema,
      z.any().meta({ description: 'The name of the scaling plan.' }),
    ),
    ScalingPlanVersion: z.intersection(
      ScalingPlanVersionSchema,
      z.any().meta({ description: 'The version number of the scaling plan.' }),
    ),
    ServiceNamespace: z.intersection(
      ServiceNamespaceSchema,
      z.any().meta({ description: 'The namespace of the AWS service.' }),
    ),
    ResourceId: z.intersection(
      ResourceIdMaxLen1600Schema,
      z
        .any()
        .meta({
          description:
            '<p>The ID of the resource. This string consists of the resource type and unique identifier.</p> <ul> <li> <p>Auto Scaling group - The resource type is <code>autoScalingGroup</code> and the unique identifier is the name of the Auto Scaling group. Example: <code>autoScalingGroup/my-asg</code>.</p> </li> <li> <p>ECS service - The resource type is <code>service</code> and the unique identifier is the cluster name and service name. Example: <code>service/default/sample-webapp</code>.</p> </li> <li> <p>Spot Fleet request - The resource type is <code>spot-fleet-request</code> and the unique identifier is the Spot Fleet request ID. Example: <code>spot-fleet-request/sfr-73fbd2ce-aa30-494c-8788-1cee4EXAMPLE</code>.</p> </li> <li> <p>DynamoDB table - The resource type is <code>table</code> and the unique identifier is the resource ID. Example: <code>table/my-table</code>.</p> </li> <li> <p>DynamoDB global secondary index - The resource type is <code>index</code> and the unique identifier is the resource ID. Example: <code>table/my-table/index/my-table-index</code>.</p> </li> <li> <p>Aurora DB cluster - The resource type is <code>cluster</code> and the unique identifier is the cluster name. Example: <code>cluster:my-db-cluster</code>.</p> </li> </ul>',
        }),
    ),
    ScalableDimension: z.intersection(
      ScalableDimensionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The scalable dimension for the resource.</p> <ul> <li> <p> <code>autoscaling:autoScalingGroup:DesiredCapacity</code> - The desired capacity of an Auto Scaling group.</p> </li> <li> <p> <code>ecs:service:DesiredCount</code> - The desired task count of an ECS service.</p> </li> <li> <p> <code>ec2:spot-fleet-request:TargetCapacity</code> - The target capacity of a Spot Fleet request.</p> </li> <li> <p> <code>dynamodb:table:ReadCapacityUnits</code> - The provisioned read capacity for a DynamoDB table.</p> </li> <li> <p> <code>dynamodb:table:WriteCapacityUnits</code> - The provisioned write capacity for a DynamoDB table.</p> </li> <li> <p> <code>dynamodb:index:ReadCapacityUnits</code> - The provisioned read capacity for a DynamoDB global secondary index.</p> </li> <li> <p> <code>dynamodb:index:WriteCapacityUnits</code> - The provisioned write capacity for a DynamoDB global secondary index.</p> </li> <li> <p> <code>rds:cluster:ReadReplicaCount</code> - The count of Aurora Replicas in an Aurora DB cluster. Available for Aurora MySQL-compatible edition and Aurora PostgreSQL-compatible edition.</p> </li> </ul>',
        }),
    ),
    ScalingPolicies: z
      .intersection(ScalingPoliciesSchema, z.any().meta({ description: 'The scaling policies.' }))
      .exactOptional(),
    ScalingStatusCode: z.intersection(
      ScalingStatusCodeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The scaling status of the resource.</p> <ul> <li> <p> <code>Active</code> - The scaling configuration is active.</p> </li> <li> <p> <code>Inactive</code> - The scaling configuration is not active because the scaling plan is being created or the scaling configuration could not be applied. Check the status message for more information.</p> </li> <li> <p> <code>PartiallyActive</code> - The scaling configuration is partially active because the scaling plan is being created or deleted or the scaling configuration could not be fully applied. Check the status message for more information.</p> </li> </ul>',
        }),
    ),
    ScalingStatusMessage: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description: 'A simple message about the current scaling status of the resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a scalable resource.' })
  .meta({ ref: 'ScalingPlanResource' })

export type ScalingPlanResource = z.infer<typeof ScalingPlanResourceSchema>

export const ScalingPlanResourcesSchema = z
  .array(ScalingPlanResourceSchema)
  .meta({ ref: 'ScalingPlanResources' })

export type ScalingPlanResources = z.infer<typeof ScalingPlanResourcesSchema>

export const NextTokenSchema = z.string().meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const DescribeScalingPlanResourcesResponseSchema = z
  .object({
    ScalingPlanResources: z
      .intersection(
        ScalingPlanResourcesSchema,
        z.any().meta({ description: 'Information about the scalable resources.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token required to get the next set of results. This value is <code>null</code> if there are no more results to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeScalingPlanResourcesResponse' })

export type DescribeScalingPlanResourcesResponse = z.infer<
  typeof DescribeScalingPlanResourcesResponseSchema
>

export const MaxResultsSchema = z.int().meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const DescribeScalingPlanResourcesRequestSchema = z
  .object({
    ScalingPlanName: z.intersection(
      ScalingPlanNameSchema,
      z.any().meta({ description: 'The name of the scaling plan.' }),
    ),
    ScalingPlanVersion: z.intersection(
      ScalingPlanVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version number of the scaling plan. Currently, the only valid value is <code>1</code>.',
        }),
    ),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of scalable resources to return. The value must be between 1 and 50. The default value is 50.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z.any().meta({ description: 'The token for the next set of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeScalingPlanResourcesRequest' })

export type DescribeScalingPlanResourcesRequest = z.infer<
  typeof DescribeScalingPlanResourcesRequestSchema
>

export const InvalidNextTokenExceptionSchema = z.any().meta({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = z.infer<typeof InvalidNextTokenExceptionSchema>

export const ScalingPlanStatusCodeSchema = z
  .enum([
    'Active',
    'ActiveWithProblems',
    'CreationInProgress',
    'CreationFailed',
    'DeletionInProgress',
    'DeletionFailed',
    'UpdateInProgress',
    'UpdateFailed',
  ])
  .meta({ ref: 'ScalingPlanStatusCode' })

export type ScalingPlanStatusCode = z.infer<typeof ScalingPlanStatusCodeSchema>

export const TimestampTypeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'TimestampType' })

export type TimestampType = z.infer<typeof TimestampTypeSchema>

export const ScalingPlanSchema = z
  .object({
    ScalingPlanName: z.intersection(
      ScalingPlanNameSchema,
      z.any().meta({ description: 'The name of the scaling plan.' }),
    ),
    ScalingPlanVersion: z.intersection(
      ScalingPlanVersionSchema,
      z.any().meta({ description: 'The version number of the scaling plan.' }),
    ),
    ApplicationSource: z.intersection(
      ApplicationSourceSchema,
      z
        .any()
        .meta({
          description:
            'A CloudFormation stack or a set of tags. You can create one scaling plan per application source.',
        }),
    ),
    ScalingInstructions: z.intersection(
      ScalingInstructionsSchema,
      z.any().meta({ description: 'The scaling instructions.' }),
    ),
    StatusCode: z.intersection(
      ScalingPlanStatusCodeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the scaling plan.</p> <ul> <li> <p> <code>Active</code> - The scaling plan is active.</p> </li> <li> <p> <code>ActiveWithProblems</code> - The scaling plan is active, but the scaling configuration for one or more resources could not be applied.</p> </li> <li> <p> <code>CreationInProgress</code> - The scaling plan is being created.</p> </li> <li> <p> <code>CreationFailed</code> - The scaling plan could not be created.</p> </li> <li> <p> <code>DeletionInProgress</code> - The scaling plan is being deleted.</p> </li> <li> <p> <code>DeletionFailed</code> - The scaling plan could not be deleted.</p> </li> <li> <p> <code>UpdateInProgress</code> - The scaling plan is being updated.</p> </li> <li> <p> <code>UpdateFailed</code> - The scaling plan could not be updated.</p> </li> </ul>',
        }),
    ),
    StatusMessage: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({ description: 'A simple message about the current status of the scaling plan.' }),
      )
      .exactOptional(),
    StatusStartTime: z
      .intersection(
        TimestampTypeSchema,
        z
          .any()
          .meta({
            description: 'The Unix time stamp when the scaling plan entered the current status.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The Unix time stamp when the scaling plan was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a scaling plan.' })
  .meta({ ref: 'ScalingPlan' })

export type ScalingPlan = z.infer<typeof ScalingPlanSchema>

export const ScalingPlansSchema = z.array(ScalingPlanSchema).meta({ ref: 'ScalingPlans' })

export type ScalingPlans = z.infer<typeof ScalingPlansSchema>

export const DescribeScalingPlansResponseSchema = z
  .object({
    ScalingPlans: z
      .intersection(
        ScalingPlansSchema,
        z.any().meta({ description: 'Information about the scaling plans.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token required to get the next set of results. This value is <code>null</code> if there are no more results to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeScalingPlansResponse' })

export type DescribeScalingPlansResponse = z.infer<typeof DescribeScalingPlansResponseSchema>

export const ScalingPlanNamesSchema = z
  .array(ScalingPlanNameSchema)
  .meta({ ref: 'ScalingPlanNames' })

export type ScalingPlanNames = z.infer<typeof ScalingPlanNamesSchema>

export const ApplicationSourcesSchema = z
  .array(ApplicationSourceSchema)
  .meta({ ref: 'ApplicationSources' })

export type ApplicationSources = z.infer<typeof ApplicationSourcesSchema>

export const DescribeScalingPlansRequestSchema = z
  .object({
    ScalingPlanNames: z
      .intersection(
        ScalingPlanNamesSchema,
        z
          .any()
          .meta({
            description:
              'The names of the scaling plans (up to 10). If you specify application sources, you cannot specify scaling plan names.',
          }),
      )
      .exactOptional(),
    ScalingPlanVersion: z
      .intersection(
        ScalingPlanVersionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The version number of the scaling plan. Currently, the only valid value is <code>1</code>.</p> <note> <p>If you specify a scaling plan version, you must also specify a scaling plan name.</p> </note>',
          }),
      )
      .exactOptional(),
    ApplicationSources: z
      .intersection(
        ApplicationSourcesSchema,
        z
          .any()
          .meta({
            description:
              'The sources for the applications (up to 10). If you specify scaling plan names, you cannot specify application sources.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of scalable resources to return. This value can be between 1 and 50. The default value is 50.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z.any().meta({ description: 'The token for the next set of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeScalingPlansRequest' })

export type DescribeScalingPlansRequest = z.infer<typeof DescribeScalingPlansRequestSchema>

export const DatapointSchema = z
  .object({
    Timestamp: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The time stamp for the data point in UTC format.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        MetricScaleSchema,
        z.any().meta({ description: 'The value of the data point.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents a single value in the forecast data used for predictive scaling.',
  })
  .meta({ ref: 'Datapoint' })

export type Datapoint = z.infer<typeof DatapointSchema>

export const DatapointsSchema = z.array(DatapointSchema).meta({ ref: 'Datapoints' })

export type Datapoints = z.infer<typeof DatapointsSchema>

export const GetScalingPlanResourceForecastDataResponseSchema = z
  .object({
    Datapoints: z.intersection(
      DatapointsSchema,
      z.any().meta({ description: 'The data points to return.' }),
    ),
  })
  .meta({ ref: 'GetScalingPlanResourceForecastDataResponse' })

export type GetScalingPlanResourceForecastDataResponse = z.infer<
  typeof GetScalingPlanResourceForecastDataResponseSchema
>

export const ForecastDataTypeSchema = z
  .enum([
    'CapacityForecast',
    'LoadForecast',
    'ScheduledActionMinCapacity',
    'ScheduledActionMaxCapacity',
  ])
  .meta({ ref: 'ForecastDataType' })

export type ForecastDataType = z.infer<typeof ForecastDataTypeSchema>

export const GetScalingPlanResourceForecastDataRequestSchema = z
  .object({
    ScalingPlanName: z.intersection(
      ScalingPlanNameSchema,
      z.any().meta({ description: 'The name of the scaling plan.' }),
    ),
    ScalingPlanVersion: z.intersection(
      ScalingPlanVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version number of the scaling plan. Currently, the only valid value is <code>1</code>.',
        }),
    ),
    ServiceNamespace: z.intersection(
      ServiceNamespaceSchema,
      z
        .any()
        .meta({
          description:
            'The namespace of the AWS service. The only valid value is <code>autoscaling</code>. ',
        }),
    ),
    ResourceId: z.intersection(
      XmlStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the resource. This string consists of a prefix (<code>autoScalingGroup</code>) followed by the name of a specified Auto Scaling group (<code>my-asg</code>). Example: <code>autoScalingGroup/my-asg</code>. ',
        }),
    ),
    ScalableDimension: z.intersection(
      ScalableDimensionSchema,
      z
        .any()
        .meta({
          description:
            'The scalable dimension for the resource. The only valid value is <code>autoscaling:autoScalingGroup:DesiredCapacity</code>. ',
        }),
    ),
    ForecastDataType: z.intersection(
      ForecastDataTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of forecast data to get.</p> <ul> <li> <p> <code>LoadForecast</code>: The load metric forecast. </p> </li> <li> <p> <code>CapacityForecast</code>: The capacity forecast. </p> </li> <li> <p> <code>ScheduledActionMinCapacity</code>: The minimum capacity for each scheduled scaling action. This data is calculated as the larger of two values: the capacity forecast or the minimum capacity in the scaling instruction.</p> </li> <li> <p> <code>ScheduledActionMaxCapacity</code>: The maximum capacity for each scheduled scaling action. The calculation used is determined by the predictive scaling maximum capacity behavior setting in the scaling instruction.</p> </li> </ul>',
        }),
    ),
    StartTime: z.intersection(
      TimestampTypeSchema,
      z
        .any()
        .meta({
          description:
            'The inclusive start time of the time range for the forecast data to get. The date and time can be at most 56 days before the current date and time. ',
        }),
    ),
    EndTime: z.intersection(
      TimestampTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The exclusive end time of the time range for the forecast data to get. The maximum time duration between the start and end time is seven days. </p> <p>Although this parameter can accept a date and time that is more than two days in the future, the availability of forecast data has limits. AWS Auto Scaling only issues forecasts for periods of two days in advance.</p>',
        }),
    ),
  })
  .meta({ ref: 'GetScalingPlanResourceForecastDataRequest' })

export type GetScalingPlanResourceForecastDataRequest = z.infer<
  typeof GetScalingPlanResourceForecastDataRequestSchema
>

export const UpdateScalingPlanResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateScalingPlanResponse' })

export type UpdateScalingPlanResponse = z.infer<typeof UpdateScalingPlanResponseSchema>

export const UpdateScalingPlanRequestSchema = z
  .object({
    ScalingPlanName: z.intersection(
      ScalingPlanNameSchema,
      z.any().meta({ description: 'The name of the scaling plan.' }),
    ),
    ScalingPlanVersion: z.intersection(
      ScalingPlanVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version number of the scaling plan. The only valid value is <code>1</code>. Currently, you cannot have multiple scaling plan versions.',
        }),
    ),
    ApplicationSource: z
      .intersection(
        ApplicationSourceSchema,
        z
          .any()
          .meta({
            description:
              '<p>A CloudFormation stack or set of tags.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/APIReference/API_ApplicationSource.html">ApplicationSource</a> in the <i>AWS Auto Scaling API Reference</i>.</p>',
          }),
      )
      .exactOptional(),
    ScalingInstructions: z
      .intersection(
        ScalingInstructionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The scaling instructions.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/APIReference/API_ScalingInstruction.html">ScalingInstruction</a> in the <i>AWS Auto Scaling API Reference</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateScalingPlanRequest' })

export type UpdateScalingPlanRequest = z.infer<typeof UpdateScalingPlanRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
