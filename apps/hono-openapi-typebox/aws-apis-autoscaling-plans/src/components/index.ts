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

export const ScalingPlanVersionSchema = Type.Integer({ ref: 'ScalingPlanVersion' })

export type ScalingPlanVersion = Static<typeof ScalingPlanVersionSchema>

export const CreateScalingPlanResponseSchema = Type.Object(
  {
    ScalingPlanVersion: Type.Intersect([
      ScalingPlanVersionSchema,
      Type.Any({
        description:
          'The version number of the scaling plan. This value is always <code>1</code>. Currently, you cannot have multiple scaling plan versions.',
      }),
    ]),
  },
  { ref: 'CreateScalingPlanResponse' },
)

export type CreateScalingPlanResponse = Static<typeof CreateScalingPlanResponseSchema>

export const ScalingPlanNameSchema = Type.String({
  ref: 'ScalingPlanName',
  pattern: '[\\p{Print}&&[^|:/]]+',
  minLength: 1,
  maxLength: 128,
})

export type ScalingPlanName = Static<typeof ScalingPlanNameSchema>

export const XmlStringSchema = Type.String({ ref: 'XmlString' })

export type XmlString = Static<typeof XmlStringSchema>

export const XmlStringMaxLen128Schema = Type.String({
  ref: 'XmlStringMaxLen128',
  minLength: 1,
  maxLength: 128,
})

export type XmlStringMaxLen128 = Static<typeof XmlStringMaxLen128Schema>

export const XmlStringMaxLen256Schema = Type.String({
  ref: 'XmlStringMaxLen256',
  minLength: 1,
  maxLength: 256,
})

export type XmlStringMaxLen256 = Static<typeof XmlStringMaxLen256Schema>

export const TagValuesSchema = Type.Array(XmlStringMaxLen256Schema, { ref: 'TagValues' })

export type TagValues = Static<typeof TagValuesSchema>

export const TagFilterSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([XmlStringMaxLen128Schema, Type.Any({ description: 'The tag key.' })]),
    ),
    Values: Type.Optional(
      Type.Intersect([TagValuesSchema, Type.Any({ description: 'The tag values (0 to 20).' })]),
    ),
  },
  { ref: 'TagFilter', description: 'Represents a tag.' },
)

export type TagFilter = Static<typeof TagFilterSchema>

export const TagFiltersSchema = Type.Array(TagFilterSchema, { ref: 'TagFilters' })

export type TagFilters = Static<typeof TagFiltersSchema>

export const ApplicationSourceSchema = Type.Object(
  {
    CloudFormationStackARN: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of a AWS CloudFormation stack.' }),
      ]),
    ),
    TagFilters: Type.Optional(
      Type.Intersect([TagFiltersSchema, Type.Any({ description: 'A set of tags (up to 50).' })]),
    ),
  },
  { ref: 'ApplicationSource', description: 'Represents an application source.' },
)

export type ApplicationSource = Static<typeof ApplicationSourceSchema>

export const ServiceNamespaceSchema = Type.Union(
  [
    Type.Literal('autoscaling'),
    Type.Literal('ecs'),
    Type.Literal('ec2'),
    Type.Literal('rds'),
    Type.Literal('dynamodb'),
  ],
  { ref: 'ServiceNamespace' },
)

export type ServiceNamespace = Static<typeof ServiceNamespaceSchema>

export const ResourceIdMaxLen1600Schema = Type.String({
  ref: 'ResourceIdMaxLen1600',
  minLength: 1,
  maxLength: 1600,
})

export type ResourceIdMaxLen1600 = Static<typeof ResourceIdMaxLen1600Schema>

export const ScalableDimensionSchema = Type.Union(
  [
    Type.Literal('autoscaling:autoScalingGroup:DesiredCapacity'),
    Type.Literal('ecs:service:DesiredCount'),
    Type.Literal('ec2:spot-fleet-request:TargetCapacity'),
    Type.Literal('rds:cluster:ReadReplicaCount'),
    Type.Literal('dynamodb:table:ReadCapacityUnits'),
    Type.Literal('dynamodb:table:WriteCapacityUnits'),
    Type.Literal('dynamodb:index:ReadCapacityUnits'),
    Type.Literal('dynamodb:index:WriteCapacityUnits'),
  ],
  { ref: 'ScalableDimension' },
)

export type ScalableDimension = Static<typeof ScalableDimensionSchema>

export const ResourceCapacitySchema = Type.Integer({ ref: 'ResourceCapacity' })

export type ResourceCapacity = Static<typeof ResourceCapacitySchema>

export const ScalingMetricTypeSchema = Type.Union(
  [
    Type.Literal('ASGAverageCPUUtilization'),
    Type.Literal('ASGAverageNetworkIn'),
    Type.Literal('ASGAverageNetworkOut'),
    Type.Literal('DynamoDBReadCapacityUtilization'),
    Type.Literal('DynamoDBWriteCapacityUtilization'),
    Type.Literal('ECSServiceAverageCPUUtilization'),
    Type.Literal('ECSServiceAverageMemoryUtilization'),
    Type.Literal('ALBRequestCountPerTarget'),
    Type.Literal('RDSReaderAverageCPUUtilization'),
    Type.Literal('RDSReaderAverageDatabaseConnections'),
    Type.Literal('EC2SpotFleetRequestAverageCPUUtilization'),
    Type.Literal('EC2SpotFleetRequestAverageNetworkIn'),
    Type.Literal('EC2SpotFleetRequestAverageNetworkOut'),
  ],
  { ref: 'ScalingMetricType' },
)

export type ScalingMetricType = Static<typeof ScalingMetricTypeSchema>

export const ResourceLabelSchema = Type.String({
  ref: 'ResourceLabel',
  minLength: 1,
  maxLength: 1023,
})

export type ResourceLabel = Static<typeof ResourceLabelSchema>

export const PredefinedScalingMetricSpecificationSchema = Type.Object(
  {
    PredefinedScalingMetricType: Type.Intersect([
      ScalingMetricTypeSchema,
      Type.Any({
        description:
          'The metric type. The <code>ALBRequestCountPerTarget</code> metric type applies only to Auto Scaling groups, Spot Fleet requests, and ECS services.',
      }),
    ]),
    ResourceLabel: Type.Optional(
      Type.Intersect([
        ResourceLabelSchema,
        Type.Any({
          description:
            '<p>Identifies the resource associated with the metric type. You can\'t specify a resource label unless the metric type is <code>ALBRequestCountPerTarget</code> and there is a target group for an Application Load Balancer attached to the Auto Scaling group, Spot Fleet request, or ECS service.</p> <p>You create the resource label by appending the final portion of the load balancer ARN and the final portion of the target group ARN into a single value, separated by a forward slash (/). The format is app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt;/targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt;, where:</p> <ul> <li> <p>app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt; is the final portion of the load balancer ARN</p> </li> <li> <p>targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt; is the final portion of the target group ARN.</p> </li> </ul> <p>This is an example: app/EC2Co-EcsEl-1TKLTMITMM0EO/f37c06a68c1748aa/targetgroup/EC2Co-Defau-LDNM7Q3ZH1ZN/6d4ea56ca2d6a18d.</p> <p>To find the ARN for an Application Load Balancer, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operation. To find the ARN for the target group, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'PredefinedScalingMetricSpecification',
    description:
      'Represents a predefined metric that can be used for dynamic scaling as part of a target tracking scaling policy.',
  },
)

export type PredefinedScalingMetricSpecification = Static<
  typeof PredefinedScalingMetricSpecificationSchema
>

export const MetricNameSchema = Type.String({ ref: 'MetricName' })

export type MetricName = Static<typeof MetricNameSchema>

export const MetricNamespaceSchema = Type.String({ ref: 'MetricNamespace' })

export type MetricNamespace = Static<typeof MetricNamespaceSchema>

export const MetricDimensionNameSchema = Type.String({ ref: 'MetricDimensionName' })

export type MetricDimensionName = Static<typeof MetricDimensionNameSchema>

export const MetricDimensionValueSchema = Type.String({ ref: 'MetricDimensionValue' })

export type MetricDimensionValue = Static<typeof MetricDimensionValueSchema>

export const MetricDimensionSchema = Type.Object(
  {
    Name: Type.Intersect([
      MetricDimensionNameSchema,
      Type.Any({ description: 'The name of the dimension.' }),
    ]),
    Value: Type.Intersect([
      MetricDimensionValueSchema,
      Type.Any({ description: 'The value of the dimension.' }),
    ]),
  },
  { ref: 'MetricDimension', description: 'Represents a dimension for a customized metric.' },
)

export type MetricDimension = Static<typeof MetricDimensionSchema>

export const MetricDimensionsSchema = Type.Array(MetricDimensionSchema, { ref: 'MetricDimensions' })

export type MetricDimensions = Static<typeof MetricDimensionsSchema>

export const MetricStatisticSchema = Type.Union(
  [
    Type.Literal('Average'),
    Type.Literal('Minimum'),
    Type.Literal('Maximum'),
    Type.Literal('SampleCount'),
    Type.Literal('Sum'),
  ],
  { ref: 'MetricStatistic' },
)

export type MetricStatistic = Static<typeof MetricStatisticSchema>

export const MetricUnitSchema = Type.String({ ref: 'MetricUnit' })

export type MetricUnit = Static<typeof MetricUnitSchema>

export const CustomizedScalingMetricSpecificationSchema = Type.Object(
  {
    MetricName: Type.Intersect([
      MetricNameSchema,
      Type.Any({ description: 'The name of the metric.' }),
    ]),
    Namespace: Type.Intersect([
      MetricNamespaceSchema,
      Type.Any({ description: 'The namespace of the metric.' }),
    ]),
    Dimensions: Type.Optional(
      Type.Intersect([
        MetricDimensionsSchema,
        Type.Any({
          description:
            '<p>The dimensions of the metric.</p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your customized scaling metric specification.</p>',
        }),
      ]),
    ),
    Statistic: Type.Intersect([
      MetricStatisticSchema,
      Type.Any({ description: 'The statistic of the metric.' }),
    ]),
    Unit: Type.Optional(
      Type.Intersect([MetricUnitSchema, Type.Any({ description: 'The unit of the metric. ' })]),
    ),
  },
  {
    ref: 'CustomizedScalingMetricSpecification',
    description:
      '<p>Represents a CloudWatch metric of your choosing that can be used for dynamic scaling as part of a target tracking scaling policy. </p> <p>To create your customized scaling metric specification:</p> <ul> <li> <p>Add values for each required parameter from CloudWatch. You can use an existing metric, or a new metric that you create. To use your own metric, you must first publish the metric to CloudWatch. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html">Publish Custom Metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </li> <li> <p>Choose a metric that changes proportionally with capacity. The value of the metric should increase or decrease in inverse proportion to the number of capacity units. That is, the value of the metric should decrease when capacity increases. </p> </li> </ul> <p>For information about terminology, available metrics, or how to publish new metrics, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch Concepts</a> in the <i>Amazon CloudWatch User Guide</i>. </p>',
  },
)

export type CustomizedScalingMetricSpecification = Static<
  typeof CustomizedScalingMetricSpecificationSchema
>

export const MetricScaleSchema = Type.Number({ ref: 'MetricScale' })

export type MetricScale = Static<typeof MetricScaleSchema>

export const DisableScaleInSchema = Type.Boolean({ ref: 'DisableScaleIn' })

export type DisableScaleIn = Static<typeof DisableScaleInSchema>

export const CooldownSchema = Type.Integer({ ref: 'Cooldown' })

export type Cooldown = Static<typeof CooldownSchema>

export const TargetTrackingConfigurationSchema = Type.Object(
  {
    PredefinedScalingMetricSpecification: Type.Optional(
      Type.Intersect([
        PredefinedScalingMetricSpecificationSchema,
        Type.Any({
          description:
            'A predefined metric. You can specify either a predefined metric or a customized metric.',
        }),
      ]),
    ),
    CustomizedScalingMetricSpecification: Type.Optional(
      Type.Intersect([
        CustomizedScalingMetricSpecificationSchema,
        Type.Any({
          description:
            'A customized metric. You can specify either a predefined metric or a customized metric. ',
        }),
      ]),
    ),
    TargetValue: Type.Intersect([
      MetricScaleSchema,
      Type.Any({
        description:
          "The target value for the metric. Although this property accepts numbers of type Double, it won't accept values that are either too small or too large. Values must be in the range of -2^360 to 2^360.",
      }),
    ]),
    DisableScaleIn: Type.Optional(
      Type.Intersect([
        DisableScaleInSchema,
        Type.Any({
          description:
            "<p>Indicates whether scale in by the target tracking scaling policy is disabled. If the value is <code>true</code>, scale in is disabled and the target tracking scaling policy doesn't remove capacity from the scalable resource. Otherwise, scale in is enabled and the target tracking scaling policy can remove capacity from the scalable resource. </p> <p>The default value is <code>false</code>.</p>",
        }),
      ]),
    ),
    ScaleOutCooldown: Type.Optional(
      Type.Intersect([
        CooldownSchema,
        Type.Any({
          description:
            "<p>The amount of time, in seconds, to wait for a previous scale-out activity to take effect. This property is not used if the scalable resource is an Auto Scaling group.</p> <p>With the <i>scale-out cooldown period</i>, the intention is to continuously (but not excessively) scale out. After Auto Scaling successfully scales out using a target tracking scaling policy, it starts to calculate the cooldown time. The scaling policy won't increase the desired capacity again unless either a larger scale out is triggered or the cooldown period ends.</p>",
        }),
      ]),
    ),
    ScaleInCooldown: Type.Optional(
      Type.Intersect([
        CooldownSchema,
        Type.Any({
          description:
            "<p>The amount of time, in seconds, after a scale-in activity completes before another scale-in activity can start. This property is not used if the scalable resource is an Auto Scaling group.</p> <p>With the <i>scale-in cooldown period</i>, the intention is to scale in conservatively to protect your application’s availability, so scale-in activities are blocked until the cooldown period has expired. However, if another alarm triggers a scale-out activity during the scale-in cooldown period, Auto Scaling scales out the target immediately. In this case, the scale-in cooldown period stops and doesn't complete.</p>",
        }),
      ]),
    ),
    EstimatedInstanceWarmup: Type.Optional(
      Type.Intersect([
        CooldownSchema,
        Type.Any({
          description:
            'The estimated time, in seconds, until a newly launched instance can contribute to the CloudWatch metrics. This value is used only if the resource is an Auto Scaling group.',
        }),
      ]),
    ),
  },
  {
    ref: 'TargetTrackingConfiguration',
    description:
      'Describes a target tracking configuration to use with AWS Auto Scaling. Used with <a>ScalingInstruction</a> and <a>ScalingPolicy</a>.',
  },
)

export type TargetTrackingConfiguration = Static<typeof TargetTrackingConfigurationSchema>

export const TargetTrackingConfigurationsSchema = Type.Array(TargetTrackingConfigurationSchema, {
  ref: 'TargetTrackingConfigurations',
})

export type TargetTrackingConfigurations = Static<typeof TargetTrackingConfigurationsSchema>

export const LoadMetricTypeSchema = Type.Union(
  [
    Type.Literal('ASGTotalCPUUtilization'),
    Type.Literal('ASGTotalNetworkIn'),
    Type.Literal('ASGTotalNetworkOut'),
    Type.Literal('ALBTargetGroupRequestCount'),
  ],
  { ref: 'LoadMetricType' },
)

export type LoadMetricType = Static<typeof LoadMetricTypeSchema>

export const PredefinedLoadMetricSpecificationSchema = Type.Object(
  {
    PredefinedLoadMetricType: Type.Intersect([
      LoadMetricTypeSchema,
      Type.Any({ description: 'The metric type.' }),
    ]),
    ResourceLabel: Type.Optional(
      Type.Intersect([
        ResourceLabelSchema,
        Type.Any({
          description:
            '<p>Identifies the resource associated with the metric type. You can\'t specify a resource label unless the metric type is <code>ALBTargetGroupRequestCount</code> and there is a target group for an Application Load Balancer attached to the Auto Scaling group.</p> <p>You create the resource label by appending the final portion of the load balancer ARN and the final portion of the target group ARN into a single value, separated by a forward slash (/). The format is app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt;/targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt;, where:</p> <ul> <li> <p>app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt; is the final portion of the load balancer ARN</p> </li> <li> <p>targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt; is the final portion of the target group ARN.</p> </li> </ul> <p>This is an example: app/EC2Co-EcsEl-1TKLTMITMM0EO/f37c06a68c1748aa/targetgroup/EC2Co-Defau-LDNM7Q3ZH1ZN/6d4ea56ca2d6a18d.</p> <p>To find the ARN for an Application Load Balancer, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operation. To find the ARN for the target group, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'PredefinedLoadMetricSpecification',
    description:
      '<p>Represents a predefined metric that can be used for predictive scaling.</p> <p>After creating your scaling plan, you can use the AWS Auto Scaling console to visualize forecasts for the specified metric. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/userguide/gs-create-scaling-plan.html#gs-view-resource">View Scaling Information for a Resource</a> in the <i>AWS Auto Scaling User Guide</i>.</p>',
  },
)

export type PredefinedLoadMetricSpecification = Static<
  typeof PredefinedLoadMetricSpecificationSchema
>

export const CustomizedLoadMetricSpecificationSchema = Type.Object(
  {
    MetricName: Type.Intersect([
      MetricNameSchema,
      Type.Any({ description: 'The name of the metric.' }),
    ]),
    Namespace: Type.Intersect([
      MetricNamespaceSchema,
      Type.Any({ description: 'The namespace of the metric.' }),
    ]),
    Dimensions: Type.Optional(
      Type.Intersect([
        MetricDimensionsSchema,
        Type.Any({
          description:
            '<p>The dimensions of the metric.</p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your customized load metric specification.</p>',
        }),
      ]),
    ),
    Statistic: Type.Intersect([
      MetricStatisticSchema,
      Type.Any({
        description: 'The statistic of the metric. The only valid value is <code>Sum</code>.',
      }),
    ]),
    Unit: Type.Optional(
      Type.Intersect([MetricUnitSchema, Type.Any({ description: 'The unit of the metric.' })]),
    ),
  },
  {
    ref: 'CustomizedLoadMetricSpecification',
    description:
      '<p>Represents a CloudWatch metric of your choosing that can be used for predictive scaling. </p> <p>For predictive scaling to work with a customized load metric specification, AWS Auto Scaling needs access to the <code>Sum</code> and <code>Average</code> statistics that CloudWatch computes from metric data.</p> <p>When you choose a load metric, make sure that the required <code>Sum</code> and <code>Average</code> statistics for your metric are available in CloudWatch and that they provide relevant data for predictive scaling. The <code>Sum</code> statistic must represent the total load on the resource, and the <code>Average</code> statistic must represent the average load per capacity unit of the resource. For example, there is a metric that counts the number of requests processed by your Auto Scaling group. If the <code>Sum</code> statistic represents the total request count processed by the group, then the <code>Average</code> statistic for the specified metric must represent the average request count processed by each instance of the group. </p> <p>If you publish your own metrics, you can aggregate the data points at a given interval and then publish the aggregated data points to CloudWatch. Before AWS Auto Scaling generates the forecast, it sums up all the metric data points that occurred within each hour to match the granularity period that is used in the forecast (60 minutes).</p> <p>For information about terminology, available metrics, or how to publish new metrics, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch Concepts</a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>After creating your scaling plan, you can use the AWS Auto Scaling console to visualize forecasts for the specified metric. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/userguide/gs-create-scaling-plan.html#gs-view-resource">View Scaling Information for a Resource</a> in the <i>AWS Auto Scaling User Guide</i>.</p>',
  },
)

export type CustomizedLoadMetricSpecification = Static<
  typeof CustomizedLoadMetricSpecificationSchema
>

export const ScheduledActionBufferTimeSchema = Type.Integer({
  ref: 'ScheduledActionBufferTime',
  minimum: 0,
})

export type ScheduledActionBufferTime = Static<typeof ScheduledActionBufferTimeSchema>

export const PredictiveScalingMaxCapacityBehaviorSchema = Type.Union(
  [
    Type.Literal('SetForecastCapacityToMaxCapacity'),
    Type.Literal('SetMaxCapacityToForecastCapacity'),
    Type.Literal('SetMaxCapacityAboveForecastCapacity'),
  ],
  { ref: 'PredictiveScalingMaxCapacityBehavior' },
)

export type PredictiveScalingMaxCapacityBehavior = Static<
  typeof PredictiveScalingMaxCapacityBehaviorSchema
>

export const PredictiveScalingModeSchema = Type.Union(
  [Type.Literal('ForecastAndScale'), Type.Literal('ForecastOnly')],
  { ref: 'PredictiveScalingMode' },
)

export type PredictiveScalingMode = Static<typeof PredictiveScalingModeSchema>

export const ScalingPolicyUpdateBehaviorSchema = Type.Union(
  [Type.Literal('KeepExternalPolicies'), Type.Literal('ReplaceExternalPolicies')],
  { ref: 'ScalingPolicyUpdateBehavior' },
)

export type ScalingPolicyUpdateBehavior = Static<typeof ScalingPolicyUpdateBehaviorSchema>

export const DisableDynamicScalingSchema = Type.Boolean({ ref: 'DisableDynamicScaling' })

export type DisableDynamicScaling = Static<typeof DisableDynamicScalingSchema>

export const ScalingInstructionSchema = Type.Object(
  {
    ServiceNamespace: Type.Intersect([
      ServiceNamespaceSchema,
      Type.Any({ description: 'The namespace of the AWS service.' }),
    ]),
    ResourceId: Type.Intersect([
      ResourceIdMaxLen1600Schema,
      Type.Any({
        description:
          '<p>The ID of the resource. This string consists of the resource type and unique identifier.</p> <ul> <li> <p>Auto Scaling group - The resource type is <code>autoScalingGroup</code> and the unique identifier is the name of the Auto Scaling group. Example: <code>autoScalingGroup/my-asg</code>.</p> </li> <li> <p>ECS service - The resource type is <code>service</code> and the unique identifier is the cluster name and service name. Example: <code>service/default/sample-webapp</code>.</p> </li> <li> <p>Spot Fleet request - The resource type is <code>spot-fleet-request</code> and the unique identifier is the Spot Fleet request ID. Example: <code>spot-fleet-request/sfr-73fbd2ce-aa30-494c-8788-1cee4EXAMPLE</code>.</p> </li> <li> <p>DynamoDB table - The resource type is <code>table</code> and the unique identifier is the resource ID. Example: <code>table/my-table</code>.</p> </li> <li> <p>DynamoDB global secondary index - The resource type is <code>index</code> and the unique identifier is the resource ID. Example: <code>table/my-table/index/my-table-index</code>.</p> </li> <li> <p>Aurora DB cluster - The resource type is <code>cluster</code> and the unique identifier is the cluster name. Example: <code>cluster:my-db-cluster</code>.</p> </li> </ul>',
      }),
    ]),
    ScalableDimension: Type.Intersect([
      ScalableDimensionSchema,
      Type.Any({
        description:
          '<p>The scalable dimension associated with the resource.</p> <ul> <li> <p> <code>autoscaling:autoScalingGroup:DesiredCapacity</code> - The desired capacity of an Auto Scaling group.</p> </li> <li> <p> <code>ecs:service:DesiredCount</code> - The desired task count of an ECS service.</p> </li> <li> <p> <code>ec2:spot-fleet-request:TargetCapacity</code> - The target capacity of a Spot Fleet request.</p> </li> <li> <p> <code>dynamodb:table:ReadCapacityUnits</code> - The provisioned read capacity for a DynamoDB table.</p> </li> <li> <p> <code>dynamodb:table:WriteCapacityUnits</code> - The provisioned write capacity for a DynamoDB table.</p> </li> <li> <p> <code>dynamodb:index:ReadCapacityUnits</code> - The provisioned read capacity for a DynamoDB global secondary index.</p> </li> <li> <p> <code>dynamodb:index:WriteCapacityUnits</code> - The provisioned write capacity for a DynamoDB global secondary index.</p> </li> <li> <p> <code>rds:cluster:ReadReplicaCount</code> - The count of Aurora Replicas in an Aurora DB cluster. Available for Aurora MySQL-compatible edition and Aurora PostgreSQL-compatible edition.</p> </li> </ul>',
      }),
    ]),
    MinCapacity: Type.Intersect([
      ResourceCapacitySchema,
      Type.Any({ description: 'The minimum capacity of the resource. ' }),
    ]),
    MaxCapacity: Type.Intersect([
      ResourceCapacitySchema,
      Type.Any({
        description:
          'The maximum capacity of the resource. The exception to this upper limit is if you specify a non-default setting for <b>PredictiveScalingMaxCapacityBehavior</b>. ',
      }),
    ]),
    TargetTrackingConfigurations: Type.Intersect([
      TargetTrackingConfigurationsSchema,
      Type.Any({
        description:
          'The target tracking configurations (up to 10). Each of these structures must specify a unique scaling metric and a target value for the metric. ',
      }),
    ]),
    PredefinedLoadMetricSpecification: Type.Optional(
      Type.Intersect([
        PredefinedLoadMetricSpecificationSchema,
        Type.Any({
          description:
            'The predefined load metric to use for predictive scaling. This parameter or a <b>CustomizedLoadMetricSpecification</b> is required when configuring predictive scaling, and cannot be used otherwise. ',
        }),
      ]),
    ),
    CustomizedLoadMetricSpecification: Type.Optional(
      Type.Intersect([
        CustomizedLoadMetricSpecificationSchema,
        Type.Any({
          description:
            'The customized load metric to use for predictive scaling. This parameter or a <b>PredefinedLoadMetricSpecification</b> is required when configuring predictive scaling, and cannot be used otherwise. ',
        }),
      ]),
    ),
    ScheduledActionBufferTime: Type.Optional(
      Type.Intersect([
        ScheduledActionBufferTimeSchema,
        Type.Any({
          description:
            '<p>The amount of time, in seconds, to buffer the run time of scheduled scaling actions when scaling out. For example, if the forecast says to add capacity at 10:00 AM, and the buffer time is 5 minutes, then the run time of the corresponding scheduled scaling action will be 9:55 AM. The intention is to give resources time to be provisioned. For example, it can take a few minutes to launch an EC2 instance. The actual amount of time required depends on several factors, such as the size of the instance and whether there are startup scripts to complete. </p> <p>The value must be less than the forecast interval duration of 3600 seconds (60 minutes). The default is 300 seconds. </p> <p>Only valid when configuring predictive scaling. </p>',
        }),
      ]),
    ),
    PredictiveScalingMaxCapacityBehavior: Type.Optional(
      Type.Intersect([
        PredictiveScalingMaxCapacityBehaviorSchema,
        Type.Any({
          description:
            '<p>Defines the behavior that should be applied if the forecast capacity approaches or exceeds the maximum capacity specified for the resource. The default value is <code>SetForecastCapacityToMaxCapacity</code>.</p> <p>The following are possible values:</p> <ul> <li> <p> <code>SetForecastCapacityToMaxCapacity</code> - AWS Auto Scaling cannot scale resource capacity higher than the maximum capacity. The maximum capacity is enforced as a hard limit. </p> </li> <li> <p> <code>SetMaxCapacityToForecastCapacity</code> - AWS Auto Scaling may scale resource capacity higher than the maximum capacity to equal but not exceed forecast capacity.</p> </li> <li> <p> <code>SetMaxCapacityAboveForecastCapacity</code> - AWS Auto Scaling may scale resource capacity higher than the maximum capacity by a specified buffer value. The intention is to give the target tracking scaling policy extra capacity if unexpected traffic occurs. </p> </li> </ul> <p>Only valid when configuring predictive scaling.</p>',
        }),
      ]),
    ),
    PredictiveScalingMaxCapacityBuffer: Type.Optional(
      Type.Intersect([
        ResourceCapacitySchema,
        Type.Any({
          description:
            '<p>The size of the capacity buffer to use when the forecast capacity is close to or exceeds the maximum capacity. The value is specified as a percentage relative to the forecast capacity. For example, if the buffer is 10, this means a 10 percent buffer, such that if the forecast capacity is 50, and the maximum capacity is 40, then the effective maximum capacity is 55.</p> <p>Only valid when configuring predictive scaling. Required if the <b>PredictiveScalingMaxCapacityBehavior</b> is set to <code>SetMaxCapacityAboveForecastCapacity</code>, and cannot be used otherwise.</p> <p>The range is 1-100.</p>',
        }),
      ]),
    ),
    PredictiveScalingMode: Type.Optional(
      Type.Intersect([
        PredictiveScalingModeSchema,
        Type.Any({
          description:
            'The predictive scaling mode. The default value is <code>ForecastAndScale</code>. Otherwise, AWS Auto Scaling forecasts capacity but does not create any scheduled scaling actions based on the capacity forecast. ',
        }),
      ]),
    ),
    ScalingPolicyUpdateBehavior: Type.Optional(
      Type.Intersect([
        ScalingPolicyUpdateBehaviorSchema,
        Type.Any({
          description:
            "<p>Controls whether a resource's externally created scaling policies are kept or replaced. </p> <p>The default value is <code>KeepExternalPolicies</code>. If the parameter is set to <code>ReplaceExternalPolicies</code>, any scaling policies that are external to AWS Auto Scaling are deleted and new target tracking scaling policies created. </p> <p>Only valid when configuring dynamic scaling. </p> <p>Condition: The number of existing policies to be replaced must be less than or equal to 50. If there are more than 50 policies to be replaced, AWS Auto Scaling keeps all existing policies and does not create new ones.</p>",
        }),
      ]),
    ),
    DisableDynamicScaling: Type.Optional(
      Type.Intersect([
        DisableDynamicScalingSchema,
        Type.Any({
          description:
            '<p>Controls whether dynamic scaling by AWS Auto Scaling is disabled. When dynamic scaling is enabled, AWS Auto Scaling creates target tracking scaling policies based on the specified target tracking configurations. </p> <p>The default is enabled (<code>false</code>). </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ScalingInstruction',
    description:
      '<p>Describes a scaling instruction for a scalable resource in a scaling plan. Each scaling instruction applies to one resource.</p> <p>AWS Auto Scaling creates target tracking scaling policies based on the scaling instructions. Target tracking scaling policies adjust the capacity of your scalable resource as required to maintain resource utilization at the target value that you specified. </p> <p>AWS Auto Scaling also configures predictive scaling for your Amazon EC2 Auto Scaling groups using a subset of parameters, including the load metric, the scaling metric, the target value for the scaling metric, the predictive scaling mode (forecast and scale or forecast only), and the desired behavior when the forecast capacity exceeds the maximum capacity of the resource. With predictive scaling, AWS Auto Scaling generates forecasts with traffic predictions for the two days ahead and schedules scaling actions that proactively add and remove resource capacity to match the forecast. </p> <important> <p>We recommend waiting a minimum of 24 hours after creating an Auto Scaling group to configure predictive scaling. At minimum, there must be 24 hours of historical data to generate a forecast. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/userguide/gs-best-practices.html">Best Practices for AWS Auto Scaling</a> in the <i>AWS Auto Scaling User Guide</i>.</p> </important>',
  },
)

export type ScalingInstruction = Static<typeof ScalingInstructionSchema>

export const ScalingInstructionsSchema = Type.Array(ScalingInstructionSchema, {
  ref: 'ScalingInstructions',
})

export type ScalingInstructions = Static<typeof ScalingInstructionsSchema>

export const CreateScalingPlanRequestSchema = Type.Object(
  {
    ScalingPlanName: Type.Intersect([
      ScalingPlanNameSchema,
      Type.Any({
        description:
          'The name of the scaling plan. Names cannot contain vertical bars, colons, or forward slashes.',
      }),
    ]),
    ApplicationSource: Type.Intersect([
      ApplicationSourceSchema,
      Type.Any({
        description:
          '<p>A CloudFormation stack or set of tags. You can create one scaling plan per application source.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/APIReference/API_ApplicationSource.html">ApplicationSource</a> in the <i>AWS Auto Scaling API Reference</i>.</p>',
      }),
    ]),
    ScalingInstructions: Type.Intersect([
      ScalingInstructionsSchema,
      Type.Any({
        description:
          '<p>The scaling instructions.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/APIReference/API_ScalingInstruction.html">ScalingInstruction</a> in the <i>AWS Auto Scaling API Reference</i>.</p>',
      }),
    ]),
  },
  { ref: 'CreateScalingPlanRequest' },
)

export type CreateScalingPlanRequest = Static<typeof CreateScalingPlanRequestSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ConcurrentUpdateExceptionSchema = Type.Any({ ref: 'ConcurrentUpdateException' })

export type ConcurrentUpdateException = Static<typeof ConcurrentUpdateExceptionSchema>

export const InternalServiceExceptionSchema = Type.Any({ ref: 'InternalServiceException' })

export type InternalServiceException = Static<typeof InternalServiceExceptionSchema>

export const DeleteScalingPlanResponseSchema = Type.Object({}, { ref: 'DeleteScalingPlanResponse' })

export type DeleteScalingPlanResponse = Static<typeof DeleteScalingPlanResponseSchema>

export const DeleteScalingPlanRequestSchema = Type.Object(
  {
    ScalingPlanName: Type.Intersect([
      ScalingPlanNameSchema,
      Type.Any({ description: 'The name of the scaling plan.' }),
    ]),
    ScalingPlanVersion: Type.Intersect([
      ScalingPlanVersionSchema,
      Type.Any({
        description:
          'The version number of the scaling plan. Currently, the only valid value is <code>1</code>.',
      }),
    ]),
  },
  { ref: 'DeleteScalingPlanRequest' },
)

export type DeleteScalingPlanRequest = Static<typeof DeleteScalingPlanRequestSchema>

export const ObjectNotFoundExceptionSchema = Type.Any({ ref: 'ObjectNotFoundException' })

export type ObjectNotFoundException = Static<typeof ObjectNotFoundExceptionSchema>

export const PolicyNameSchema = Type.String({
  ref: 'PolicyName',
  pattern: '\\p{Print}+',
  minLength: 1,
  maxLength: 256,
})

export type PolicyName = Static<typeof PolicyNameSchema>

export const PolicyTypeSchema = Type.Literal('TargetTrackingScaling', { ref: 'PolicyType' })

export type PolicyType = Static<typeof PolicyTypeSchema>

export const ScalingPolicySchema = Type.Object(
  {
    PolicyName: Type.Intersect([
      PolicyNameSchema,
      Type.Any({ description: 'The name of the scaling policy.' }),
    ]),
    PolicyType: Type.Intersect([
      PolicyTypeSchema,
      Type.Any({ description: 'The type of scaling policy.' }),
    ]),
    TargetTrackingConfiguration: Type.Optional(
      Type.Intersect([
        TargetTrackingConfigurationSchema,
        Type.Any({
          description:
            'The target tracking scaling policy. Includes support for predefined or customized metrics.',
        }),
      ]),
    ),
  },
  { ref: 'ScalingPolicy', description: 'Represents a scaling policy.' },
)

export type ScalingPolicy = Static<typeof ScalingPolicySchema>

export const ScalingPoliciesSchema = Type.Array(ScalingPolicySchema, { ref: 'ScalingPolicies' })

export type ScalingPolicies = Static<typeof ScalingPoliciesSchema>

export const ScalingStatusCodeSchema = Type.Union(
  [Type.Literal('Inactive'), Type.Literal('PartiallyActive'), Type.Literal('Active')],
  { ref: 'ScalingStatusCode' },
)

export type ScalingStatusCode = Static<typeof ScalingStatusCodeSchema>

export const ScalingPlanResourceSchema = Type.Object(
  {
    ScalingPlanName: Type.Intersect([
      ScalingPlanNameSchema,
      Type.Any({ description: 'The name of the scaling plan.' }),
    ]),
    ScalingPlanVersion: Type.Intersect([
      ScalingPlanVersionSchema,
      Type.Any({ description: 'The version number of the scaling plan.' }),
    ]),
    ServiceNamespace: Type.Intersect([
      ServiceNamespaceSchema,
      Type.Any({ description: 'The namespace of the AWS service.' }),
    ]),
    ResourceId: Type.Intersect([
      ResourceIdMaxLen1600Schema,
      Type.Any({
        description:
          '<p>The ID of the resource. This string consists of the resource type and unique identifier.</p> <ul> <li> <p>Auto Scaling group - The resource type is <code>autoScalingGroup</code> and the unique identifier is the name of the Auto Scaling group. Example: <code>autoScalingGroup/my-asg</code>.</p> </li> <li> <p>ECS service - The resource type is <code>service</code> and the unique identifier is the cluster name and service name. Example: <code>service/default/sample-webapp</code>.</p> </li> <li> <p>Spot Fleet request - The resource type is <code>spot-fleet-request</code> and the unique identifier is the Spot Fleet request ID. Example: <code>spot-fleet-request/sfr-73fbd2ce-aa30-494c-8788-1cee4EXAMPLE</code>.</p> </li> <li> <p>DynamoDB table - The resource type is <code>table</code> and the unique identifier is the resource ID. Example: <code>table/my-table</code>.</p> </li> <li> <p>DynamoDB global secondary index - The resource type is <code>index</code> and the unique identifier is the resource ID. Example: <code>table/my-table/index/my-table-index</code>.</p> </li> <li> <p>Aurora DB cluster - The resource type is <code>cluster</code> and the unique identifier is the cluster name. Example: <code>cluster:my-db-cluster</code>.</p> </li> </ul>',
      }),
    ]),
    ScalableDimension: Type.Intersect([
      ScalableDimensionSchema,
      Type.Any({
        description:
          '<p>The scalable dimension for the resource.</p> <ul> <li> <p> <code>autoscaling:autoScalingGroup:DesiredCapacity</code> - The desired capacity of an Auto Scaling group.</p> </li> <li> <p> <code>ecs:service:DesiredCount</code> - The desired task count of an ECS service.</p> </li> <li> <p> <code>ec2:spot-fleet-request:TargetCapacity</code> - The target capacity of a Spot Fleet request.</p> </li> <li> <p> <code>dynamodb:table:ReadCapacityUnits</code> - The provisioned read capacity for a DynamoDB table.</p> </li> <li> <p> <code>dynamodb:table:WriteCapacityUnits</code> - The provisioned write capacity for a DynamoDB table.</p> </li> <li> <p> <code>dynamodb:index:ReadCapacityUnits</code> - The provisioned read capacity for a DynamoDB global secondary index.</p> </li> <li> <p> <code>dynamodb:index:WriteCapacityUnits</code> - The provisioned write capacity for a DynamoDB global secondary index.</p> </li> <li> <p> <code>rds:cluster:ReadReplicaCount</code> - The count of Aurora Replicas in an Aurora DB cluster. Available for Aurora MySQL-compatible edition and Aurora PostgreSQL-compatible edition.</p> </li> </ul>',
      }),
    ]),
    ScalingPolicies: Type.Optional(
      Type.Intersect([ScalingPoliciesSchema, Type.Any({ description: 'The scaling policies.' })]),
    ),
    ScalingStatusCode: Type.Intersect([
      ScalingStatusCodeSchema,
      Type.Any({
        description:
          '<p>The scaling status of the resource.</p> <ul> <li> <p> <code>Active</code> - The scaling configuration is active.</p> </li> <li> <p> <code>Inactive</code> - The scaling configuration is not active because the scaling plan is being created or the scaling configuration could not be applied. Check the status message for more information.</p> </li> <li> <p> <code>PartiallyActive</code> - The scaling configuration is partially active because the scaling plan is being created or deleted or the scaling configuration could not be fully applied. Check the status message for more information.</p> </li> </ul>',
      }),
    ]),
    ScalingStatusMessage: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description: 'A simple message about the current scaling status of the resource.',
        }),
      ]),
    ),
  },
  { ref: 'ScalingPlanResource', description: 'Represents a scalable resource.' },
)

export type ScalingPlanResource = Static<typeof ScalingPlanResourceSchema>

export const ScalingPlanResourcesSchema = Type.Array(ScalingPlanResourceSchema, {
  ref: 'ScalingPlanResources',
})

export type ScalingPlanResources = Static<typeof ScalingPlanResourcesSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const DescribeScalingPlanResourcesResponseSchema = Type.Object(
  {
    ScalingPlanResources: Type.Optional(
      Type.Intersect([
        ScalingPlanResourcesSchema,
        Type.Any({ description: 'Information about the scalable resources.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token required to get the next set of results. This value is <code>null</code> if there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeScalingPlanResourcesResponse' },
)

export type DescribeScalingPlanResourcesResponse = Static<
  typeof DescribeScalingPlanResourcesResponseSchema
>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults' })

export type MaxResults = Static<typeof MaxResultsSchema>

export const DescribeScalingPlanResourcesRequestSchema = Type.Object(
  {
    ScalingPlanName: Type.Intersect([
      ScalingPlanNameSchema,
      Type.Any({ description: 'The name of the scaling plan.' }),
    ]),
    ScalingPlanVersion: Type.Intersect([
      ScalingPlanVersionSchema,
      Type.Any({
        description:
          'The version number of the scaling plan. Currently, the only valid value is <code>1</code>.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of scalable resources to return. The value must be between 1 and 50. The default value is 50.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'DescribeScalingPlanResourcesRequest' },
)

export type DescribeScalingPlanResourcesRequest = Static<
  typeof DescribeScalingPlanResourcesRequestSchema
>

export const InvalidNextTokenExceptionSchema = Type.Any({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = Static<typeof InvalidNextTokenExceptionSchema>

export const ScalingPlanStatusCodeSchema = Type.Union(
  [
    Type.Literal('Active'),
    Type.Literal('ActiveWithProblems'),
    Type.Literal('CreationInProgress'),
    Type.Literal('CreationFailed'),
    Type.Literal('DeletionInProgress'),
    Type.Literal('DeletionFailed'),
    Type.Literal('UpdateInProgress'),
    Type.Literal('UpdateFailed'),
  ],
  { ref: 'ScalingPlanStatusCode' },
)

export type ScalingPlanStatusCode = Static<typeof ScalingPlanStatusCodeSchema>

export const TimestampTypeSchema = Type.String({ ref: 'TimestampType', format: 'date-time' })

export type TimestampType = Static<typeof TimestampTypeSchema>

export const ScalingPlanSchema = Type.Object(
  {
    ScalingPlanName: Type.Intersect([
      ScalingPlanNameSchema,
      Type.Any({ description: 'The name of the scaling plan.' }),
    ]),
    ScalingPlanVersion: Type.Intersect([
      ScalingPlanVersionSchema,
      Type.Any({ description: 'The version number of the scaling plan.' }),
    ]),
    ApplicationSource: Type.Intersect([
      ApplicationSourceSchema,
      Type.Any({
        description:
          'A CloudFormation stack or a set of tags. You can create one scaling plan per application source.',
      }),
    ]),
    ScalingInstructions: Type.Intersect([
      ScalingInstructionsSchema,
      Type.Any({ description: 'The scaling instructions.' }),
    ]),
    StatusCode: Type.Intersect([
      ScalingPlanStatusCodeSchema,
      Type.Any({
        description:
          '<p>The status of the scaling plan.</p> <ul> <li> <p> <code>Active</code> - The scaling plan is active.</p> </li> <li> <p> <code>ActiveWithProblems</code> - The scaling plan is active, but the scaling configuration for one or more resources could not be applied.</p> </li> <li> <p> <code>CreationInProgress</code> - The scaling plan is being created.</p> </li> <li> <p> <code>CreationFailed</code> - The scaling plan could not be created.</p> </li> <li> <p> <code>DeletionInProgress</code> - The scaling plan is being deleted.</p> </li> <li> <p> <code>DeletionFailed</code> - The scaling plan could not be deleted.</p> </li> <li> <p> <code>UpdateInProgress</code> - The scaling plan is being updated.</p> </li> <li> <p> <code>UpdateFailed</code> - The scaling plan could not be updated.</p> </li> </ul>',
      }),
    ]),
    StatusMessage: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({ description: 'A simple message about the current status of the scaling plan.' }),
      ]),
    ),
    StatusStartTime: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({
          description: 'The Unix time stamp when the scaling plan entered the current status.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({ description: 'The Unix time stamp when the scaling plan was created.' }),
      ]),
    ),
  },
  { ref: 'ScalingPlan', description: 'Represents a scaling plan.' },
)

export type ScalingPlan = Static<typeof ScalingPlanSchema>

export const ScalingPlansSchema = Type.Array(ScalingPlanSchema, { ref: 'ScalingPlans' })

export type ScalingPlans = Static<typeof ScalingPlansSchema>

export const DescribeScalingPlansResponseSchema = Type.Object(
  {
    ScalingPlans: Type.Optional(
      Type.Intersect([
        ScalingPlansSchema,
        Type.Any({ description: 'Information about the scaling plans.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token required to get the next set of results. This value is <code>null</code> if there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeScalingPlansResponse' },
)

export type DescribeScalingPlansResponse = Static<typeof DescribeScalingPlansResponseSchema>

export const ScalingPlanNamesSchema = Type.Array(ScalingPlanNameSchema, { ref: 'ScalingPlanNames' })

export type ScalingPlanNames = Static<typeof ScalingPlanNamesSchema>

export const ApplicationSourcesSchema = Type.Array(ApplicationSourceSchema, {
  ref: 'ApplicationSources',
})

export type ApplicationSources = Static<typeof ApplicationSourcesSchema>

export const DescribeScalingPlansRequestSchema = Type.Object(
  {
    ScalingPlanNames: Type.Optional(
      Type.Intersect([
        ScalingPlanNamesSchema,
        Type.Any({
          description:
            'The names of the scaling plans (up to 10). If you specify application sources, you cannot specify scaling plan names.',
        }),
      ]),
    ),
    ScalingPlanVersion: Type.Optional(
      Type.Intersect([
        ScalingPlanVersionSchema,
        Type.Any({
          description:
            '<p>The version number of the scaling plan. Currently, the only valid value is <code>1</code>.</p> <note> <p>If you specify a scaling plan version, you must also specify a scaling plan name.</p> </note>',
        }),
      ]),
    ),
    ApplicationSources: Type.Optional(
      Type.Intersect([
        ApplicationSourcesSchema,
        Type.Any({
          description:
            'The sources for the applications (up to 10). If you specify scaling plan names, you cannot specify application sources.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of scalable resources to return. This value can be between 1 and 50. The default value is 50.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'DescribeScalingPlansRequest' },
)

export type DescribeScalingPlansRequest = Static<typeof DescribeScalingPlansRequestSchema>

export const DatapointSchema = Type.Object(
  {
    Timestamp: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({ description: 'The time stamp for the data point in UTC format.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        MetricScaleSchema,
        Type.Any({ description: 'The value of the data point.' }),
      ]),
    ),
  },
  {
    ref: 'Datapoint',
    description: 'Represents a single value in the forecast data used for predictive scaling.',
  },
)

export type Datapoint = Static<typeof DatapointSchema>

export const DatapointsSchema = Type.Array(DatapointSchema, { ref: 'Datapoints' })

export type Datapoints = Static<typeof DatapointsSchema>

export const GetScalingPlanResourceForecastDataResponseSchema = Type.Object(
  {
    Datapoints: Type.Intersect([
      DatapointsSchema,
      Type.Any({ description: 'The data points to return.' }),
    ]),
  },
  { ref: 'GetScalingPlanResourceForecastDataResponse' },
)

export type GetScalingPlanResourceForecastDataResponse = Static<
  typeof GetScalingPlanResourceForecastDataResponseSchema
>

export const ForecastDataTypeSchema = Type.Union(
  [
    Type.Literal('CapacityForecast'),
    Type.Literal('LoadForecast'),
    Type.Literal('ScheduledActionMinCapacity'),
    Type.Literal('ScheduledActionMaxCapacity'),
  ],
  { ref: 'ForecastDataType' },
)

export type ForecastDataType = Static<typeof ForecastDataTypeSchema>

export const GetScalingPlanResourceForecastDataRequestSchema = Type.Object(
  {
    ScalingPlanName: Type.Intersect([
      ScalingPlanNameSchema,
      Type.Any({ description: 'The name of the scaling plan.' }),
    ]),
    ScalingPlanVersion: Type.Intersect([
      ScalingPlanVersionSchema,
      Type.Any({
        description:
          'The version number of the scaling plan. Currently, the only valid value is <code>1</code>.',
      }),
    ]),
    ServiceNamespace: Type.Intersect([
      ServiceNamespaceSchema,
      Type.Any({
        description:
          'The namespace of the AWS service. The only valid value is <code>autoscaling</code>. ',
      }),
    ]),
    ResourceId: Type.Intersect([
      XmlStringSchema,
      Type.Any({
        description:
          'The ID of the resource. This string consists of a prefix (<code>autoScalingGroup</code>) followed by the name of a specified Auto Scaling group (<code>my-asg</code>). Example: <code>autoScalingGroup/my-asg</code>. ',
      }),
    ]),
    ScalableDimension: Type.Intersect([
      ScalableDimensionSchema,
      Type.Any({
        description:
          'The scalable dimension for the resource. The only valid value is <code>autoscaling:autoScalingGroup:DesiredCapacity</code>. ',
      }),
    ]),
    ForecastDataType: Type.Intersect([
      ForecastDataTypeSchema,
      Type.Any({
        description:
          '<p>The type of forecast data to get.</p> <ul> <li> <p> <code>LoadForecast</code>: The load metric forecast. </p> </li> <li> <p> <code>CapacityForecast</code>: The capacity forecast. </p> </li> <li> <p> <code>ScheduledActionMinCapacity</code>: The minimum capacity for each scheduled scaling action. This data is calculated as the larger of two values: the capacity forecast or the minimum capacity in the scaling instruction.</p> </li> <li> <p> <code>ScheduledActionMaxCapacity</code>: The maximum capacity for each scheduled scaling action. The calculation used is determined by the predictive scaling maximum capacity behavior setting in the scaling instruction.</p> </li> </ul>',
      }),
    ]),
    StartTime: Type.Intersect([
      TimestampTypeSchema,
      Type.Any({
        description:
          'The inclusive start time of the time range for the forecast data to get. The date and time can be at most 56 days before the current date and time. ',
      }),
    ]),
    EndTime: Type.Intersect([
      TimestampTypeSchema,
      Type.Any({
        description:
          '<p>The exclusive end time of the time range for the forecast data to get. The maximum time duration between the start and end time is seven days. </p> <p>Although this parameter can accept a date and time that is more than two days in the future, the availability of forecast data has limits. AWS Auto Scaling only issues forecasts for periods of two days in advance.</p>',
      }),
    ]),
  },
  { ref: 'GetScalingPlanResourceForecastDataRequest' },
)

export type GetScalingPlanResourceForecastDataRequest = Static<
  typeof GetScalingPlanResourceForecastDataRequestSchema
>

export const UpdateScalingPlanResponseSchema = Type.Object({}, { ref: 'UpdateScalingPlanResponse' })

export type UpdateScalingPlanResponse = Static<typeof UpdateScalingPlanResponseSchema>

export const UpdateScalingPlanRequestSchema = Type.Object(
  {
    ScalingPlanName: Type.Intersect([
      ScalingPlanNameSchema,
      Type.Any({ description: 'The name of the scaling plan.' }),
    ]),
    ScalingPlanVersion: Type.Intersect([
      ScalingPlanVersionSchema,
      Type.Any({
        description:
          'The version number of the scaling plan. The only valid value is <code>1</code>. Currently, you cannot have multiple scaling plan versions.',
      }),
    ]),
    ApplicationSource: Type.Optional(
      Type.Intersect([
        ApplicationSourceSchema,
        Type.Any({
          description:
            '<p>A CloudFormation stack or set of tags.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/APIReference/API_ApplicationSource.html">ApplicationSource</a> in the <i>AWS Auto Scaling API Reference</i>.</p>',
        }),
      ]),
    ),
    ScalingInstructions: Type.Optional(
      Type.Intersect([
        ScalingInstructionsSchema,
        Type.Any({
          description:
            '<p>The scaling instructions.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/APIReference/API_ScalingInstruction.html">ScalingInstruction</a> in the <i>AWS Auto Scaling API Reference</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateScalingPlanRequest' },
)

export type UpdateScalingPlanRequest = Static<typeof UpdateScalingPlanRequestSchema>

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
