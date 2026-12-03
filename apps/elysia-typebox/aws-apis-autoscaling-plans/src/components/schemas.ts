import { t } from 'elysia'

export const ScalingPlanVersionSchema = t.Integer({ maximum: 9007199254740991 })

export const CreateScalingPlanResponseSchema = t.Object({
  ScalingPlanVersion: t.Intersect([ScalingPlanVersionSchema, t.Unknown()]),
})

export const ScalingPlanNameSchema = t.String({
  pattern: '[\\p{Print}&&[^|:/]]+',
  minLength: 1,
  maxLength: 128,
})

export const XmlStringSchema = t.String()

export const XmlStringMaxLen128Schema = t.String({ minLength: 1, maxLength: 128 })

export const XmlStringMaxLen256Schema = t.String({ minLength: 1, maxLength: 256 })

export const TagValuesSchema = t.Array(XmlStringMaxLen256Schema)

export const TagFilterSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([XmlStringMaxLen128Schema, t.Unknown()])),
    Values: t.Optional(t.Intersect([TagValuesSchema, t.Unknown()])),
  },
  { description: 'Represents a tag.' },
)

export const TagFiltersSchema = t.Array(TagFilterSchema)

export const ApplicationSourceSchema = t.Object(
  {
    CloudFormationStackARN: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    TagFilters: t.Optional(t.Intersect([TagFiltersSchema, t.Unknown()])),
  },
  { description: 'Represents an application source.' },
)

export const ServiceNamespaceSchema = t.UnionEnum(
  ['autoscaling', 'ecs', 'ec2', 'rds', 'dynamodb'],
  { default: undefined },
)

export const ResourceIdMaxLen1600Schema = t.String({ minLength: 1, maxLength: 1600 })

export const ScalableDimensionSchema = t.UnionEnum(
  [
    'autoscaling:autoScalingGroup:DesiredCapacity',
    'ecs:service:DesiredCount',
    'ec2:spot-fleet-request:TargetCapacity',
    'rds:cluster:ReadReplicaCount',
    'dynamodb:table:ReadCapacityUnits',
    'dynamodb:table:WriteCapacityUnits',
    'dynamodb:index:ReadCapacityUnits',
    'dynamodb:index:WriteCapacityUnits',
  ],
  { default: undefined },
)

export const ResourceCapacitySchema = t.Integer({ maximum: 9007199254740991 })

export const ScalingMetricTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ResourceLabelSchema = t.String({ minLength: 1, maxLength: 1023 })

export const PredefinedScalingMetricSpecificationSchema = t.Object(
  {
    PredefinedScalingMetricType: t.Intersect([ScalingMetricTypeSchema, t.Unknown()]),
    ResourceLabel: t.Optional(t.Intersect([ResourceLabelSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a predefined metric that can be used for dynamic scaling as part of a target tracking scaling policy.',
  },
)

export const MetricNameSchema = t.String()

export const MetricNamespaceSchema = t.String()

export const MetricDimensionNameSchema = t.String()

export const MetricDimensionValueSchema = t.String()

export const MetricDimensionSchema = t.Object(
  {
    Name: t.Intersect([MetricDimensionNameSchema, t.Unknown()]),
    Value: t.Intersect([MetricDimensionValueSchema, t.Unknown()]),
  },
  { description: 'Represents a dimension for a customized metric.' },
)

export const MetricDimensionsSchema = t.Array(MetricDimensionSchema)

export const MetricStatisticSchema = t.UnionEnum(
  ['Average', 'Minimum', 'Maximum', 'SampleCount', 'Sum'],
  { default: undefined },
)

export const MetricUnitSchema = t.String()

export const CustomizedScalingMetricSpecificationSchema = t.Object(
  {
    MetricName: t.Intersect([MetricNameSchema, t.Unknown()]),
    Namespace: t.Intersect([MetricNamespaceSchema, t.Unknown()]),
    Dimensions: t.Optional(t.Intersect([MetricDimensionsSchema, t.Unknown()])),
    Statistic: t.Intersect([MetricStatisticSchema, t.Unknown()]),
    Unit: t.Optional(t.Intersect([MetricUnitSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents a CloudWatch metric of your choosing that can be used for dynamic scaling as part of a target tracking scaling policy. </p> <p>To create your customized scaling metric specification:</p> <ul> <li> <p>Add values for each required parameter from CloudWatch. You can use an existing metric, or a new metric that you create. To use your own metric, you must first publish the metric to CloudWatch. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html">Publish Custom Metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </li> <li> <p>Choose a metric that changes proportionally with capacity. The value of the metric should increase or decrease in inverse proportion to the number of capacity units. That is, the value of the metric should decrease when capacity increases. </p> </li> </ul> <p>For information about terminology, available metrics, or how to publish new metrics, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch Concepts</a> in the <i>Amazon CloudWatch User Guide</i>. </p>',
  },
)

export const MetricScaleSchema = t.Number({ format: 'double' })

export const DisableScaleInSchema = t.Boolean()

export const CooldownSchema = t.Integer({ maximum: 9007199254740991 })

export const TargetTrackingConfigurationSchema = t.Object(
  {
    PredefinedScalingMetricSpecification: t.Optional(
      t.Intersect([PredefinedScalingMetricSpecificationSchema, t.Unknown()]),
    ),
    CustomizedScalingMetricSpecification: t.Optional(
      t.Intersect([CustomizedScalingMetricSpecificationSchema, t.Unknown()]),
    ),
    TargetValue: t.Intersect([MetricScaleSchema, t.Unknown()]),
    DisableScaleIn: t.Optional(t.Intersect([DisableScaleInSchema, t.Unknown()])),
    ScaleOutCooldown: t.Optional(t.Intersect([CooldownSchema, t.Unknown()])),
    ScaleInCooldown: t.Optional(t.Intersect([CooldownSchema, t.Unknown()])),
    EstimatedInstanceWarmup: t.Optional(t.Intersect([CooldownSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a target tracking configuration to use with AWS Auto Scaling. Used with <a>ScalingInstruction</a> and <a>ScalingPolicy</a>.',
  },
)

export const TargetTrackingConfigurationsSchema = t.Array(TargetTrackingConfigurationSchema)

export const LoadMetricTypeSchema = t.UnionEnum(
  [
    'ASGTotalCPUUtilization',
    'ASGTotalNetworkIn',
    'ASGTotalNetworkOut',
    'ALBTargetGroupRequestCount',
  ],
  { default: undefined },
)

export const PredefinedLoadMetricSpecificationSchema = t.Object(
  {
    PredefinedLoadMetricType: t.Intersect([LoadMetricTypeSchema, t.Unknown()]),
    ResourceLabel: t.Optional(t.Intersect([ResourceLabelSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents a predefined metric that can be used for predictive scaling.</p> <p>After creating your scaling plan, you can use the AWS Auto Scaling console to visualize forecasts for the specified metric. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/userguide/gs-create-scaling-plan.html#gs-view-resource">View Scaling Information for a Resource</a> in the <i>AWS Auto Scaling User Guide</i>.</p>',
  },
)

export const CustomizedLoadMetricSpecificationSchema = t.Object(
  {
    MetricName: t.Intersect([MetricNameSchema, t.Unknown()]),
    Namespace: t.Intersect([MetricNamespaceSchema, t.Unknown()]),
    Dimensions: t.Optional(t.Intersect([MetricDimensionsSchema, t.Unknown()])),
    Statistic: t.Intersect([MetricStatisticSchema, t.Unknown()]),
    Unit: t.Optional(t.Intersect([MetricUnitSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents a CloudWatch metric of your choosing that can be used for predictive scaling. </p> <p>For predictive scaling to work with a customized load metric specification, AWS Auto Scaling needs access to the <code>Sum</code> and <code>Average</code> statistics that CloudWatch computes from metric data.</p> <p>When you choose a load metric, make sure that the required <code>Sum</code> and <code>Average</code> statistics for your metric are available in CloudWatch and that they provide relevant data for predictive scaling. The <code>Sum</code> statistic must represent the total load on the resource, and the <code>Average</code> statistic must represent the average load per capacity unit of the resource. For example, there is a metric that counts the number of requests processed by your Auto Scaling group. If the <code>Sum</code> statistic represents the total request count processed by the group, then the <code>Average</code> statistic for the specified metric must represent the average request count processed by each instance of the group. </p> <p>If you publish your own metrics, you can aggregate the data points at a given interval and then publish the aggregated data points to CloudWatch. Before AWS Auto Scaling generates the forecast, it sums up all the metric data points that occurred within each hour to match the granularity period that is used in the forecast (60 minutes).</p> <p>For information about terminology, available metrics, or how to publish new metrics, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch Concepts</a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>After creating your scaling plan, you can use the AWS Auto Scaling console to visualize forecasts for the specified metric. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/userguide/gs-create-scaling-plan.html#gs-view-resource">View Scaling Information for a Resource</a> in the <i>AWS Auto Scaling User Guide</i>.</p>',
  },
)

export const ScheduledActionBufferTimeSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const PredictiveScalingMaxCapacityBehaviorSchema = t.UnionEnum(
  [
    'SetForecastCapacityToMaxCapacity',
    'SetMaxCapacityToForecastCapacity',
    'SetMaxCapacityAboveForecastCapacity',
  ],
  { default: undefined },
)

export const PredictiveScalingModeSchema = t.UnionEnum(['ForecastAndScale', 'ForecastOnly'], {
  default: undefined,
})

export const ScalingPolicyUpdateBehaviorSchema = t.UnionEnum(
  ['KeepExternalPolicies', 'ReplaceExternalPolicies'],
  { default: undefined },
)

export const DisableDynamicScalingSchema = t.Boolean()

export const ScalingInstructionSchema = t.Object(
  {
    ServiceNamespace: t.Intersect([ServiceNamespaceSchema, t.Unknown()]),
    ResourceId: t.Intersect([ResourceIdMaxLen1600Schema, t.Unknown()]),
    ScalableDimension: t.Intersect([ScalableDimensionSchema, t.Unknown()]),
    MinCapacity: t.Intersect([ResourceCapacitySchema, t.Unknown()]),
    MaxCapacity: t.Intersect([ResourceCapacitySchema, t.Unknown()]),
    TargetTrackingConfigurations: t.Intersect([TargetTrackingConfigurationsSchema, t.Unknown()]),
    PredefinedLoadMetricSpecification: t.Optional(
      t.Intersect([PredefinedLoadMetricSpecificationSchema, t.Unknown()]),
    ),
    CustomizedLoadMetricSpecification: t.Optional(
      t.Intersect([CustomizedLoadMetricSpecificationSchema, t.Unknown()]),
    ),
    ScheduledActionBufferTime: t.Optional(
      t.Intersect([ScheduledActionBufferTimeSchema, t.Unknown()]),
    ),
    PredictiveScalingMaxCapacityBehavior: t.Optional(
      t.Intersect([PredictiveScalingMaxCapacityBehaviorSchema, t.Unknown()]),
    ),
    PredictiveScalingMaxCapacityBuffer: t.Optional(
      t.Intersect([ResourceCapacitySchema, t.Unknown()]),
    ),
    PredictiveScalingMode: t.Optional(t.Intersect([PredictiveScalingModeSchema, t.Unknown()])),
    ScalingPolicyUpdateBehavior: t.Optional(
      t.Intersect([ScalingPolicyUpdateBehaviorSchema, t.Unknown()]),
    ),
    DisableDynamicScaling: t.Optional(t.Intersect([DisableDynamicScalingSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes a scaling instruction for a scalable resource in a scaling plan. Each scaling instruction applies to one resource.</p> <p>AWS Auto Scaling creates target tracking scaling policies based on the scaling instructions. Target tracking scaling policies adjust the capacity of your scalable resource as required to maintain resource utilization at the target value that you specified. </p> <p>AWS Auto Scaling also configures predictive scaling for your Amazon EC2 Auto Scaling groups using a subset of parameters, including the load metric, the scaling metric, the target value for the scaling metric, the predictive scaling mode (forecast and scale or forecast only), and the desired behavior when the forecast capacity exceeds the maximum capacity of the resource. With predictive scaling, AWS Auto Scaling generates forecasts with traffic predictions for the two days ahead and schedules scaling actions that proactively add and remove resource capacity to match the forecast. </p> <important> <p>We recommend waiting a minimum of 24 hours after creating an Auto Scaling group to configure predictive scaling. At minimum, there must be 24 hours of historical data to generate a forecast. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/plans/userguide/gs-best-practices.html">Best Practices for AWS Auto Scaling</a> in the <i>AWS Auto Scaling User Guide</i>.</p> </important>',
  },
)

export const ScalingInstructionsSchema = t.Array(ScalingInstructionSchema)

export const CreateScalingPlanRequestSchema = t.Object(
  {
    ScalingPlanName: t.Intersect([ScalingPlanNameSchema, t.Unknown()]),
    ApplicationSource: t.Intersect([ApplicationSourceSchema, t.Unknown()]),
    ScalingInstructions: t.Intersect([ScalingInstructionsSchema, t.Unknown()]),
  },
  { title: 'CreateScalingPlanRequest' },
)

export const ValidationExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const ConcurrentUpdateExceptionSchema = t.Unknown()

export const InternalServiceExceptionSchema = t.Unknown()

export const DeleteScalingPlanResponseSchema = t.Object({})

export const DeleteScalingPlanRequestSchema = t.Object(
  {
    ScalingPlanName: t.Intersect([ScalingPlanNameSchema, t.Unknown()]),
    ScalingPlanVersion: t.Intersect([ScalingPlanVersionSchema, t.Unknown()]),
  },
  { title: 'DeleteScalingPlanRequest' },
)

export const ObjectNotFoundExceptionSchema = t.Unknown()

export const PolicyNameSchema = t.String({ pattern: '\\p{Print}+', minLength: 1, maxLength: 256 })

export const PolicyTypeSchema = t.Literal('TargetTrackingScaling')

export const ScalingPolicySchema = t.Object(
  {
    PolicyName: t.Intersect([PolicyNameSchema, t.Unknown()]),
    PolicyType: t.Intersect([PolicyTypeSchema, t.Unknown()]),
    TargetTrackingConfiguration: t.Optional(
      t.Intersect([TargetTrackingConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Represents a scaling policy.' },
)

export const ScalingPoliciesSchema = t.Array(ScalingPolicySchema)

export const ScalingStatusCodeSchema = t.UnionEnum(['Inactive', 'PartiallyActive', 'Active'], {
  default: undefined,
})

export const ScalingPlanResourceSchema = t.Object(
  {
    ScalingPlanName: t.Intersect([ScalingPlanNameSchema, t.Unknown()]),
    ScalingPlanVersion: t.Intersect([ScalingPlanVersionSchema, t.Unknown()]),
    ServiceNamespace: t.Intersect([ServiceNamespaceSchema, t.Unknown()]),
    ResourceId: t.Intersect([ResourceIdMaxLen1600Schema, t.Unknown()]),
    ScalableDimension: t.Intersect([ScalableDimensionSchema, t.Unknown()]),
    ScalingPolicies: t.Optional(t.Intersect([ScalingPoliciesSchema, t.Unknown()])),
    ScalingStatusCode: t.Intersect([ScalingStatusCodeSchema, t.Unknown()]),
    ScalingStatusMessage: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  { description: 'Represents a scalable resource.' },
)

export const ScalingPlanResourcesSchema = t.Array(ScalingPlanResourceSchema)

export const NextTokenSchema = t.String()

export const DescribeScalingPlanResourcesResponseSchema = t.Object({
  ScalingPlanResources: t.Optional(t.Intersect([ScalingPlanResourcesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaxResultsSchema = t.Integer({ maximum: 9007199254740991 })

export const DescribeScalingPlanResourcesRequestSchema = t.Object(
  {
    ScalingPlanName: t.Intersect([ScalingPlanNameSchema, t.Unknown()]),
    ScalingPlanVersion: t.Intersect([ScalingPlanVersionSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeScalingPlanResourcesRequest' },
)

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const ScalingPlanStatusCodeSchema = t.UnionEnum(
  [
    'Active',
    'ActiveWithProblems',
    'CreationInProgress',
    'CreationFailed',
    'DeletionInProgress',
    'DeletionFailed',
    'UpdateInProgress',
    'UpdateFailed',
  ],
  { default: undefined },
)

export const TimestampTypeSchema = t.Date()

export const ScalingPlanSchema = t.Object(
  {
    ScalingPlanName: t.Intersect([ScalingPlanNameSchema, t.Unknown()]),
    ScalingPlanVersion: t.Intersect([ScalingPlanVersionSchema, t.Unknown()]),
    ApplicationSource: t.Intersect([ApplicationSourceSchema, t.Unknown()]),
    ScalingInstructions: t.Intersect([ScalingInstructionsSchema, t.Unknown()]),
    StatusCode: t.Intersect([ScalingPlanStatusCodeSchema, t.Unknown()]),
    StatusMessage: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    StatusStartTime: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
  },
  { description: 'Represents a scaling plan.' },
)

export const ScalingPlansSchema = t.Array(ScalingPlanSchema)

export const DescribeScalingPlansResponseSchema = t.Object({
  ScalingPlans: t.Optional(t.Intersect([ScalingPlansSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ScalingPlanNamesSchema = t.Array(ScalingPlanNameSchema)

export const ApplicationSourcesSchema = t.Array(ApplicationSourceSchema)

export const DescribeScalingPlansRequestSchema = t.Object(
  {
    ScalingPlanNames: t.Optional(t.Intersect([ScalingPlanNamesSchema, t.Unknown()])),
    ScalingPlanVersion: t.Optional(t.Intersect([ScalingPlanVersionSchema, t.Unknown()])),
    ApplicationSources: t.Optional(t.Intersect([ApplicationSourcesSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeScalingPlansRequest' },
)

export const DatapointSchema = t.Object(
  {
    Timestamp: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([MetricScaleSchema, t.Unknown()])),
  },
  { description: 'Represents a single value in the forecast data used for predictive scaling.' },
)

export const DatapointsSchema = t.Array(DatapointSchema)

export const GetScalingPlanResourceForecastDataResponseSchema = t.Object({
  Datapoints: t.Intersect([DatapointsSchema, t.Unknown()]),
})

export const ForecastDataTypeSchema = t.UnionEnum(
  ['CapacityForecast', 'LoadForecast', 'ScheduledActionMinCapacity', 'ScheduledActionMaxCapacity'],
  { default: undefined },
)

export const GetScalingPlanResourceForecastDataRequestSchema = t.Object(
  {
    ScalingPlanName: t.Intersect([ScalingPlanNameSchema, t.Unknown()]),
    ScalingPlanVersion: t.Intersect([ScalingPlanVersionSchema, t.Unknown()]),
    ServiceNamespace: t.Intersect([ServiceNamespaceSchema, t.Unknown()]),
    ResourceId: t.Intersect([XmlStringSchema, t.Unknown()]),
    ScalableDimension: t.Intersect([ScalableDimensionSchema, t.Unknown()]),
    ForecastDataType: t.Intersect([ForecastDataTypeSchema, t.Unknown()]),
    StartTime: t.Intersect([TimestampTypeSchema, t.Unknown()]),
    EndTime: t.Intersect([TimestampTypeSchema, t.Unknown()]),
  },
  { title: 'GetScalingPlanResourceForecastDataRequest' },
)

export const UpdateScalingPlanResponseSchema = t.Object({})

export const UpdateScalingPlanRequestSchema = t.Object(
  {
    ScalingPlanName: t.Intersect([ScalingPlanNameSchema, t.Unknown()]),
    ScalingPlanVersion: t.Intersect([ScalingPlanVersionSchema, t.Unknown()]),
    ApplicationSource: t.Optional(t.Intersect([ApplicationSourceSchema, t.Unknown()])),
    ScalingInstructions: t.Optional(t.Intersect([ScalingInstructionsSchema, t.Unknown()])),
  },
  { title: 'UpdateScalingPlanRequest' },
)
