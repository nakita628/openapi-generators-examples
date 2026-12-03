import { t } from 'elysia'

export const DeleteScalingPolicyResponseSchema = t.Object({}, { example: {} })

export const ResourceIdMaxLen1600Schema = t.String({ minLength: 1, maxLength: 1600 })

export const ServiceNamespaceSchema = t.UnionEnum(
  [
    'ecs',
    'elasticmapreduce',
    'ec2',
    'appstream',
    'dynamodb',
    'rds',
    'sagemaker',
    'custom-resource',
    'comprehend',
    'lambda',
    'cassandra',
    'kafka',
    'elasticache',
    'neptune',
  ],
  { default: undefined },
)

export const ScalableDimensionSchema = t.UnionEnum(
  [
    'ecs:service:DesiredCount',
    'ec2:spot-fleet-request:TargetCapacity',
    'elasticmapreduce:instancegroup:InstanceCount',
    'appstream:fleet:DesiredCapacity',
    'dynamodb:table:ReadCapacityUnits',
    'dynamodb:table:WriteCapacityUnits',
    'dynamodb:index:ReadCapacityUnits',
    'dynamodb:index:WriteCapacityUnits',
    'rds:cluster:ReadReplicaCount',
    'sagemaker:variant:DesiredInstanceCount',
    'custom-resource:ResourceType:Property',
    'comprehend:document-classifier-endpoint:DesiredInferenceUnits',
    'comprehend:entity-recognizer-endpoint:DesiredInferenceUnits',
    'lambda:function:ProvisionedConcurrency',
    'cassandra:table:ReadCapacityUnits',
    'cassandra:table:WriteCapacityUnits',
    'kafka:broker-storage:VolumeSize',
    'elasticache:replication-group:NodeGroups',
    'elasticache:replication-group:Replicas',
    'neptune:cluster:ReadReplicaCount',
  ],
  { default: undefined },
)

export const DeleteScalingPolicyRequestSchema = t.Object(
  {
    PolicyName: t.Intersect([ResourceIdMaxLen1600Schema, t.Unknown()]),
    ServiceNamespace: t.Intersect([ServiceNamespaceSchema, t.Unknown()]),
    ResourceId: t.Intersect([ResourceIdMaxLen1600Schema, t.Unknown()]),
    ScalableDimension: t.Intersect([ScalableDimensionSchema, t.Unknown()]),
  },
  { title: 'DeleteScalingPolicyRequest' },
)

export const ValidationExceptionSchema = t.Unknown()

export const ObjectNotFoundExceptionSchema = t.Unknown()

export const ConcurrentUpdateExceptionSchema = t.Unknown()

export const InternalServiceExceptionSchema = t.Unknown()

export const DeleteScheduledActionResponseSchema = t.Object({}, { example: {} })

export const DeleteScheduledActionRequestSchema = t.Object(
  {
    ServiceNamespace: t.Intersect([ServiceNamespaceSchema, t.Unknown()]),
    ScheduledActionName: t.Intersect([ResourceIdMaxLen1600Schema, t.Unknown()]),
    ResourceId: t.Intersect([ResourceIdMaxLen1600Schema, t.Unknown()]),
    ScalableDimension: t.Intersect([ScalableDimensionSchema, t.Unknown()]),
  },
  { title: 'DeleteScheduledActionRequest' },
)

export const DeregisterScalableTargetResponseSchema = t.Object({}, { example: {} })

export const DeregisterScalableTargetRequestSchema = t.Object(
  {
    ServiceNamespace: t.Intersect([ServiceNamespaceSchema, t.Unknown()]),
    ResourceId: t.Intersect([ResourceIdMaxLen1600Schema, t.Unknown()]),
    ScalableDimension: t.Intersect([ScalableDimensionSchema, t.Unknown()]),
  },
  { title: 'DeregisterScalableTargetRequest' },
)

export const ResourceCapacitySchema = t.Integer({ maximum: 9007199254740991 })

export const TimestampTypeSchema = t.Date()

export const ScalingSuspendedSchema = t.Boolean()

export const SuspendedStateSchema = t.Object(
  {
    DynamicScalingInSuspended: t.Optional(t.Intersect([ScalingSuspendedSchema, t.Unknown()])),
    DynamicScalingOutSuspended: t.Optional(t.Intersect([ScalingSuspendedSchema, t.Unknown()])),
    ScheduledScalingSuspended: t.Optional(t.Intersect([ScalingSuspendedSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies whether the scaling activities for a scalable target are in a suspended state. ',
  },
)

export const XmlStringSchema = t.String()

export const ScalableTargetSchema = t.Object(
  {
    ServiceNamespace: t.Intersect([ServiceNamespaceSchema, t.Unknown()]),
    ResourceId: t.Intersect([ResourceIdMaxLen1600Schema, t.Unknown()]),
    ScalableDimension: t.Intersect([ScalableDimensionSchema, t.Unknown()]),
    MinCapacity: t.Intersect([ResourceCapacitySchema, t.Unknown()]),
    MaxCapacity: t.Intersect([ResourceCapacitySchema, t.Unknown()]),
    RoleARN: t.Intersect([ResourceIdMaxLen1600Schema, t.Unknown()]),
    CreationTime: t.Intersect([TimestampTypeSchema, t.Unknown()]),
    SuspendedState: t.Optional(t.Intersect([SuspendedStateSchema, t.Unknown()])),
    ScalableTargetARN: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  { description: 'Represents a scalable target.' },
)

export const ScalableTargetsSchema = t.Array(ScalableTargetSchema)

export const DescribeScalableTargetsResponseSchema = t.Object(
  {
    ScalableTargets: t.Optional(t.Intersect([ScalableTargetsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  {
    example: {
      ScalableTargets: [
        {
          CreationTime: '2019-05-06T11:21:46.199Z',
          MaxCapacity: 10,
          MinCapacity: 1,
          ResourceId: 'service/default/web-app',
          RoleARN:
            'arn:aws:iam::012345678910:role/aws-service-role/ecs.application-autoscaling.amazonaws.com/AWSServiceRoleForApplicationAutoScaling_ECSService',
          ScalableDimension: 'ecs:service:DesiredCount',
          ServiceNamespace: 'ecs',
          SuspendedState: {
            DynamicScalingInSuspended: false,
            DynamicScalingOutSuspended: false,
            ScheduledScalingSuspended: false,
          },
        },
      ],
    },
  },
)

export const ResourceIdsMaxLen1600Schema = t.Array(ResourceIdMaxLen1600Schema, { maxItems: 50 })

export const MaxResultsSchema = t.Integer({ maximum: 9007199254740991 })

export const DescribeScalableTargetsRequestSchema = t.Object(
  {
    ServiceNamespace: t.Intersect([ServiceNamespaceSchema, t.Unknown()]),
    ResourceIds: t.Optional(t.Intersect([ResourceIdsMaxLen1600Schema, t.Unknown()])),
    ScalableDimension: t.Optional(t.Intersect([ScalableDimensionSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  { title: 'DescribeScalableTargetsRequest' },
)

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const ResourceIdSchema = t.String()

export const ScalingActivityStatusCodeSchema = t.UnionEnum(
  ['Pending', 'InProgress', 'Successful', 'Overridden', 'Unfulfilled', 'Failed'],
  { default: undefined },
)

export const NotScaledReasonSchema = t.Object(
  {
    Code: t.Intersect([XmlStringSchema, t.Unknown()]),
    MaxCapacity: t.Optional(t.Intersect([ResourceCapacitySchema, t.Unknown()])),
    MinCapacity: t.Optional(t.Intersect([ResourceCapacitySchema, t.Unknown()])),
    CurrentCapacity: t.Optional(t.Intersect([ResourceCapacitySchema, t.Unknown()])),
  },
  {
    description:
      'Describes the reason for an activity that isn\'t scaled (<i>not scaled activity</i>), in machine-readable format. For help interpreting the not scaled reason details, see <a href="https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-scaling-activities.html">Scaling activities for Application Auto Scaling</a>.',
  },
)

export const NotScaledReasonsSchema = t.Array(NotScaledReasonSchema)

export const ScalingActivitySchema = t.Object(
  {
    ActivityId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ServiceNamespace: t.Intersect([ServiceNamespaceSchema, t.Unknown()]),
    ResourceId: t.Intersect([ResourceIdMaxLen1600Schema, t.Unknown()]),
    ScalableDimension: t.Intersect([ScalableDimensionSchema, t.Unknown()]),
    Description: t.Intersect([XmlStringSchema, t.Unknown()]),
    Cause: t.Intersect([XmlStringSchema, t.Unknown()]),
    StartTime: t.Intersect([TimestampTypeSchema, t.Unknown()]),
    EndTime: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    StatusCode: t.Intersect([ScalingActivityStatusCodeSchema, t.Unknown()]),
    StatusMessage: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    Details: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    NotScaledReasons: t.Optional(t.Intersect([NotScaledReasonsSchema, t.Unknown()])),
  },
  { description: 'Represents a scaling activity.' },
)

export const ScalingActivitiesSchema = t.Array(ScalingActivitySchema)

export const DescribeScalingActivitiesResponseSchema = t.Object(
  {
    ScalingActivities: t.Optional(t.Intersect([ScalingActivitiesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  {
    example: {
      ScalingActivities: [
        {
          ActivityId: 'e6c5f7d1-dbbb-4a3f-89b2-51f33e766399',
          Cause:
            'monitor alarm web-app-cpu-lt-25 in state ALARM triggered policy web-app-cpu-lt-25',
          Description: 'Setting desired count to 1.',
          EndTime: '2019-05-06T16:04:32.111Z',
          ResourceId: 'service/default/web-app',
          ScalableDimension: 'ecs:service:DesiredCount',
          ServiceNamespace: 'ecs',
          StartTime: '2019-05-06T16:03:58.171Z',
          StatusCode: 'Successful',
          StatusMessage:
            'Successfully set desired count to 1. Change successfully fulfilled by ecs.',
        },
      ],
    },
  },
)

export const IncludeNotScaledActivitiesSchema = t.Boolean()

export const DescribeScalingActivitiesRequestSchema = t.Object(
  {
    ServiceNamespace: t.Intersect([ServiceNamespaceSchema, t.Unknown()]),
    ResourceId: t.Optional(t.Intersect([ResourceIdMaxLen1600Schema, t.Unknown()])),
    ScalableDimension: t.Optional(t.Intersect([ScalableDimensionSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    IncludeNotScaledActivities: t.Optional(
      t.Intersect([IncludeNotScaledActivitiesSchema, t.Unknown()]),
    ),
  },
  { title: 'DescribeScalingActivitiesRequest' },
)

export const PolicyNameSchema = t.String({ pattern: '\\p{Print}+', minLength: 1, maxLength: 256 })

export const PolicyTypeSchema = t.UnionEnum(['StepScaling', 'TargetTrackingScaling'], {
  default: undefined,
})

export const AdjustmentTypeSchema = t.UnionEnum(
  ['ChangeInCapacity', 'PercentChangeInCapacity', 'ExactCapacity'],
  { default: undefined },
)

export const MetricScaleSchema = t.Number({ format: 'double' })

export const ScalingAdjustmentSchema = t.Integer({ maximum: 9007199254740991 })

export const StepAdjustmentSchema = t.Object(
  {
    MetricIntervalLowerBound: t.Optional(t.Intersect([MetricScaleSchema, t.Unknown()])),
    MetricIntervalUpperBound: t.Optional(t.Intersect([MetricScaleSchema, t.Unknown()])),
    ScalingAdjustment: t.Intersect([ScalingAdjustmentSchema, t.Unknown()]),
  },
  {
    description:
      "<p>Represents a step adjustment for a <a href=\"https://docs.aws.amazon.com/autoscaling/application/APIReference/API_StepScalingPolicyConfiguration.html\">StepScalingPolicyConfiguration</a>. Describes an adjustment based on the difference between the value of the aggregated CloudWatch metric and the breach threshold that you've defined for the alarm. </p> <p>For the following examples, suppose that you have an alarm with a breach threshold of 50:</p> <ul> <li> <p>To initiate the adjustment when the metric is greater than or equal to 50 and less than 60, specify a lower bound of <code>0</code> and an upper bound of <code>10</code>.</p> </li> <li> <p>To initiate the adjustment when the metric is greater than 40 and less than or equal to 50, specify a lower bound of <code>-10</code> and an upper bound of <code>0</code>.</p> </li> </ul> <p>There are a few rules for the step adjustments for your step policy:</p> <ul> <li> <p>The ranges of your step adjustments can't overlap or have a gap.</p> </li> <li> <p>At most one step adjustment can have a null lower bound. If one step adjustment has a negative lower bound, then there must be a step adjustment with a null lower bound.</p> </li> <li> <p>At most one step adjustment can have a null upper bound. If one step adjustment has a positive upper bound, then there must be a step adjustment with a null upper bound.</p> </li> <li> <p>The upper and lower bound can't be null in the same step adjustment.</p> </li> </ul>",
  },
)

export const StepAdjustmentsSchema = t.Array(StepAdjustmentSchema)

export const MinAdjustmentMagnitudeSchema = t.Integer({ maximum: 9007199254740991 })

export const CooldownSchema = t.Integer({ maximum: 9007199254740991 })

export const MetricAggregationTypeSchema = t.UnionEnum(['Average', 'Minimum', 'Maximum'], {
  default: undefined,
})

export const StepScalingPolicyConfigurationSchema = t.Object(
  {
    AdjustmentType: t.Optional(t.Intersect([AdjustmentTypeSchema, t.Unknown()])),
    StepAdjustments: t.Optional(t.Intersect([StepAdjustmentsSchema, t.Unknown()])),
    MinAdjustmentMagnitude: t.Optional(t.Intersect([MinAdjustmentMagnitudeSchema, t.Unknown()])),
    Cooldown: t.Optional(t.Intersect([CooldownSchema, t.Unknown()])),
    MetricAggregationType: t.Optional(t.Intersect([MetricAggregationTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a step scaling policy configuration to use with Application Auto Scaling.',
  },
)

export const MetricTypeSchema = t.UnionEnum(
  [
    'DynamoDBReadCapacityUtilization',
    'DynamoDBWriteCapacityUtilization',
    'ALBRequestCountPerTarget',
    'RDSReaderAverageCPUUtilization',
    'RDSReaderAverageDatabaseConnections',
    'EC2SpotFleetRequestAverageCPUUtilization',
    'EC2SpotFleetRequestAverageNetworkIn',
    'EC2SpotFleetRequestAverageNetworkOut',
    'SageMakerVariantInvocationsPerInstance',
    'ECSServiceAverageCPUUtilization',
    'ECSServiceAverageMemoryUtilization',
    'AppStreamAverageCapacityUtilization',
    'ComprehendInferenceUtilization',
    'LambdaProvisionedConcurrencyUtilization',
    'CassandraReadCapacityUtilization',
    'CassandraWriteCapacityUtilization',
    'KafkaBrokerStorageUtilization',
    'ElastiCachePrimaryEngineCPUUtilization',
    'ElastiCacheReplicaEngineCPUUtilization',
    'ElastiCacheDatabaseMemoryUsageCountedForEvictPercentage',
    'NeptuneReaderAverageCPUUtilization',
  ],
  { default: undefined },
)

export const ResourceLabelSchema = t.String({ minLength: 1, maxLength: 1023 })

export const PredefinedMetricSpecificationSchema = t.Object(
  {
    PredefinedMetricType: t.Intersect([MetricTypeSchema, t.Unknown()]),
    ResourceLabel: t.Optional(t.Intersect([ResourceLabelSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents a predefined metric for a target tracking scaling policy to use with Application Auto Scaling.</p> <p>Only the Amazon Web Services that you\'re using send metrics to Amazon CloudWatch. To determine whether a desired metric already exists by looking up its namespace and dimension using the CloudWatch metrics dashboard in the console, follow the procedure in <a href="https://docs.aws.amazon.com/autoscaling/application/userguide/monitoring-cloudwatch.html">Building dashboards with CloudWatch</a> in the <i>Application Auto Scaling User Guide</i>.</p>',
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
  { description: 'Describes the dimension names and values associated with a metric.' },
)

export const MetricDimensionsSchema = t.Array(MetricDimensionSchema)

export const MetricStatisticSchema = t.UnionEnum(
  ['Average', 'Minimum', 'Maximum', 'SampleCount', 'Sum'],
  { default: undefined },
)

export const MetricUnitSchema = t.String()

export const ExpressionSchema = t.String({ minLength: 1, maxLength: 2048 })

export const IdSchema = t.String({ minLength: 1, maxLength: 255 })

export const TargetTrackingMetricDimensionNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const TargetTrackingMetricDimensionValueSchema = t.String({ minLength: 1, maxLength: 1024 })

export const TargetTrackingMetricDimensionSchema = t.Object(
  {
    Name: t.Intersect([TargetTrackingMetricDimensionNameSchema, t.Unknown()]),
    Value: t.Intersect([TargetTrackingMetricDimensionValueSchema, t.Unknown()]),
  },
  { description: 'Describes the dimension of a metric.' },
)

export const TargetTrackingMetricDimensionsSchema = t.Array(TargetTrackingMetricDimensionSchema)

export const TargetTrackingMetricNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const TargetTrackingMetricNamespaceSchema = t.String({ minLength: 1, maxLength: 255 })

export const TargetTrackingMetricSchema = t.Object(
  {
    Dimensions: t.Optional(t.Intersect([TargetTrackingMetricDimensionsSchema, t.Unknown()])),
    MetricName: t.Optional(t.Intersect([TargetTrackingMetricNameSchema, t.Unknown()])),
    Namespace: t.Optional(t.Intersect([TargetTrackingMetricNamespaceSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents a specific metric.</p> <p>Metric is a property of the <a>TargetTrackingMetricStat</a> object.</p>',
  },
)

export const TargetTrackingMetricUnitSchema = t.String({ minLength: 1, maxLength: 1023 })

export const TargetTrackingMetricStatSchema = t.Object(
  {
    Metric: t.Intersect([TargetTrackingMetricSchema, t.Unknown()]),
    Stat: t.Intersect([XmlStringSchema, t.Unknown()]),
    Unit: t.Optional(t.Intersect([TargetTrackingMetricUnitSchema, t.Unknown()])),
  },
  {
    description:
      '<p>This structure defines the CloudWatch metric to return, along with the statistic, period, and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
  },
)

export const ReturnDataSchema = t.Boolean()

export const TargetTrackingMetricDataQuerySchema = t.Object(
  {
    Expression: t.Optional(t.Intersect([ExpressionSchema, t.Unknown()])),
    Id: t.Intersect([IdSchema, t.Unknown()]),
    Label: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    MetricStat: t.Optional(t.Intersect([TargetTrackingMetricStatSchema, t.Unknown()])),
    ReturnData: t.Optional(t.Intersect([ReturnDataSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.</p> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-target-tracking-metric-math.html">Create a target tracking scaling policy for Application Auto Scaling using metric math</a> in the <i>Application Auto Scaling User Guide</i>.</p>',
  },
)

export const TargetTrackingMetricDataQueriesSchema = t.Array(TargetTrackingMetricDataQuerySchema)

export const CustomizedMetricSpecificationSchema = t.Object(
  {
    MetricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
    Namespace: t.Optional(t.Intersect([MetricNamespaceSchema, t.Unknown()])),
    Dimensions: t.Optional(t.Intersect([MetricDimensionsSchema, t.Unknown()])),
    Statistic: t.Optional(t.Intersect([MetricStatisticSchema, t.Unknown()])),
    Unit: t.Optional(t.Intersect([MetricUnitSchema, t.Unknown()])),
    Metrics: t.Optional(t.Intersect([TargetTrackingMetricDataQueriesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents a CloudWatch metric of your choosing for a target tracking scaling policy to use with Application Auto Scaling.</p> <p>For information about the available metrics for a service, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>To create your customized metric specification:</p> <ul> <li> <p>Add values for each required parameter from CloudWatch. You can use an existing metric, or a new metric that you create. To use your own metric, you must first publish the metric to CloudWatch. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html">Publish custom metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </li> <li> <p>Choose a metric that changes proportionally with capacity. The value of the metric should increase or decrease in inverse proportion to the number of capacity units. That is, the value of the metric should decrease when capacity increases, and increase when capacity decreases. </p> </li> </ul> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>. </p>',
  },
)

export const DisableScaleInSchema = t.Boolean()

export const TargetTrackingScalingPolicyConfigurationSchema = t.Object(
  {
    TargetValue: t.Intersect([MetricScaleSchema, t.Unknown()]),
    PredefinedMetricSpecification: t.Optional(
      t.Intersect([PredefinedMetricSpecificationSchema, t.Unknown()]),
    ),
    CustomizedMetricSpecification: t.Optional(
      t.Intersect([CustomizedMetricSpecificationSchema, t.Unknown()]),
    ),
    ScaleOutCooldown: t.Optional(t.Intersect([CooldownSchema, t.Unknown()])),
    ScaleInCooldown: t.Optional(t.Intersect([CooldownSchema, t.Unknown()])),
    DisableScaleIn: t.Optional(t.Intersect([DisableScaleInSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a target tracking scaling policy configuration to use with Application Auto Scaling.',
  },
)

export const AlarmSchema = t.Object(
  {
    AlarmName: t.Intersect([ResourceIdSchema, t.Unknown()]),
    AlarmARN: t.Intersect([ResourceIdSchema, t.Unknown()]),
  },
  { description: 'Represents a CloudWatch alarm associated with a scaling policy.' },
)

export const AlarmsSchema = t.Array(AlarmSchema)

export const ScalingPolicySchema = t.Object(
  {
    PolicyARN: t.Intersect([ResourceIdMaxLen1600Schema, t.Unknown()]),
    PolicyName: t.Intersect([PolicyNameSchema, t.Unknown()]),
    ServiceNamespace: t.Intersect([ServiceNamespaceSchema, t.Unknown()]),
    ResourceId: t.Intersect([ResourceIdMaxLen1600Schema, t.Unknown()]),
    ScalableDimension: t.Intersect([ScalableDimensionSchema, t.Unknown()]),
    PolicyType: t.Intersect([PolicyTypeSchema, t.Unknown()]),
    StepScalingPolicyConfiguration: t.Optional(
      t.Intersect([StepScalingPolicyConfigurationSchema, t.Unknown()]),
    ),
    TargetTrackingScalingPolicyConfiguration: t.Optional(
      t.Intersect([TargetTrackingScalingPolicyConfigurationSchema, t.Unknown()]),
    ),
    Alarms: t.Optional(t.Intersect([AlarmsSchema, t.Unknown()])),
    CreationTime: t.Intersect([TimestampTypeSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Represents a scaling policy to use with Application Auto Scaling.</p> <p>For more information about configuring scaling policies for a specific service, see <a href="https://docs.aws.amazon.com/autoscaling/application/userguide/integrated-services-list.html">Amazon Web Services services that you can use with Application Auto Scaling</a> in the <i>Application Auto Scaling User Guide</i>.</p>',
  },
)

export const ScalingPoliciesSchema = t.Array(ScalingPolicySchema)

export const DescribeScalingPoliciesResponseSchema = t.Object(
  {
    ScalingPolicies: t.Optional(t.Intersect([ScalingPoliciesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  {
    example: {
      NextToken: '',
      ScalingPolicies: [
        {
          Alarms: [
            {
              AlarmARN: 'arn:aws:cloudwatch:us-west-2:012345678910:alarm:web-app-cpu-gt-75',
              AlarmName: 'web-app-cpu-gt-75',
            },
          ],
          CreationTime: '2019-05-06T12:11:39.230Z',
          PolicyARN:
            'arn:aws:autoscaling:us-west-2:012345678910:scalingPolicy:6d8972f3-efc8-437c-92d1-6270f29a66e7:resource/ecs/service/default/web-app:policyName/web-app-cpu-gt-75',
          PolicyName: 'web-app-cpu-gt-75',
          PolicyType: 'StepScaling',
          ResourceId: 'service/default/web-app',
          ScalableDimension: 'ecs:service:DesiredCount',
          ServiceNamespace: 'ecs',
          StepScalingPolicyConfiguration: {
            AdjustmentType: 'PercentChangeInCapacity',
            Cooldown: 60,
            StepAdjustments: [{ MetricIntervalLowerBound: 0, ScalingAdjustment: 200 }],
          },
        },
      ],
    },
  },
)

export const DescribeScalingPoliciesRequestSchema = t.Object(
  {
    PolicyNames: t.Optional(t.Intersect([ResourceIdsMaxLen1600Schema, t.Unknown()])),
    ServiceNamespace: t.Intersect([ServiceNamespaceSchema, t.Unknown()]),
    ResourceId: t.Optional(t.Intersect([ResourceIdMaxLen1600Schema, t.Unknown()])),
    ScalableDimension: t.Optional(t.Intersect([ScalableDimensionSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  { title: 'DescribeScalingPoliciesRequest' },
)

export const FailedResourceAccessExceptionSchema = t.Unknown()

export const ScheduledActionNameSchema = t.String({
  pattern: '(?!((^[ ]+.*)|(.*([\\u0000-\\u001f]|[\\u007f-\\u009f]|[:/|])+.*)|(.*[ ]+$))).+',
  minLength: 1,
  maxLength: 256,
})

export const ScalableTargetActionSchema = t.Object(
  {
    MinCapacity: t.Optional(t.Intersect([ResourceCapacitySchema, t.Unknown()])),
    MaxCapacity: t.Optional(t.Intersect([ResourceCapacitySchema, t.Unknown()])),
  },
  { description: 'Represents the minimum and maximum capacity for a scheduled action.' },
)

export const ScheduledActionSchema = t.Object(
  {
    ScheduledActionName: t.Intersect([ScheduledActionNameSchema, t.Unknown()]),
    ScheduledActionARN: t.Intersect([ResourceIdMaxLen1600Schema, t.Unknown()]),
    ServiceNamespace: t.Intersect([ServiceNamespaceSchema, t.Unknown()]),
    Schedule: t.Intersect([ResourceIdMaxLen1600Schema, t.Unknown()]),
    Timezone: t.Optional(t.Intersect([ResourceIdMaxLen1600Schema, t.Unknown()])),
    ResourceId: t.Intersect([ResourceIdMaxLen1600Schema, t.Unknown()]),
    ScalableDimension: t.Optional(t.Intersect([ScalableDimensionSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    ScalableTargetAction: t.Optional(t.Intersect([ScalableTargetActionSchema, t.Unknown()])),
    CreationTime: t.Intersect([TimestampTypeSchema, t.Unknown()]),
  },
  { description: 'Represents a scheduled action.' },
)

export const ScheduledActionsSchema = t.Array(ScheduledActionSchema)

export const DescribeScheduledActionsResponseSchema = t.Object(
  {
    ScheduledActions: t.Optional(t.Intersect([ScheduledActionsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  {
    example: {
      ScheduledActions: [
        {
          CreationTime: 1561571888.361,
          ResourceId: 'table/my-table',
          ScalableDimension: 'dynamodb:table:WriteCapacityUnits',
          ScalableTargetAction: { MaxCapacity: 20, MinCapacity: 15 },
          Schedule: 'at(2019-05-20T18:35:00)',
          ScheduledActionARN:
            'arn:aws:autoscaling:us-west-2:123456789012:scheduledAction:2d36aa3b-cdf9-4565-b290-81db519b227d:resource/dynamodb/table/my-table:scheduledActionName/my-first-scheduled-action',
          ScheduledActionName: 'my-first-scheduled-action',
          ServiceNamespace: 'dynamodb',
        },
        {
          CreationTime: 1561571946.021,
          ResourceId: 'table/my-table',
          ScalableDimension: 'dynamodb:table:WriteCapacityUnits',
          ScalableTargetAction: { MaxCapacity: 10, MinCapacity: 5 },
          Schedule: 'at(2019-05-20T18:40:00)',
          ScheduledActionARN:
            'arn:aws:autoscaling:us-west-2:123456789012:scheduledAction:2d36aa3b-cdf9-4565-b290-81db519b227d:resource/dynamodb/table/my-table:scheduledActionName/my-second-scheduled-action',
          ScheduledActionName: 'my-second-scheduled-action',
          ServiceNamespace: 'dynamodb',
        },
      ],
    },
  },
)

export const DescribeScheduledActionsRequestSchema = t.Object(
  {
    ScheduledActionNames: t.Optional(t.Intersect([ResourceIdsMaxLen1600Schema, t.Unknown()])),
    ServiceNamespace: t.Intersect([ServiceNamespaceSchema, t.Unknown()]),
    ResourceId: t.Optional(t.Intersect([ResourceIdMaxLen1600Schema, t.Unknown()])),
    ScalableDimension: t.Optional(t.Intersect([ScalableDimensionSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  { title: 'DescribeScheduledActionsRequest' },
)

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagMapSchema = t.Record(t.String(), TagValueSchema)

export const ListTagsForResourceResponseSchema = t.Object(
  { Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])) },
  { example: { Tags: { environment: 'production' } } },
)

export const AmazonResourceNameSchema = t.String({
  pattern: '^arn:.+:application-autoscaling:.+:[0-9]+:scalable-target\\/[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 1011,
})

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const PutScalingPolicyResponseSchema = t.Object(
  {
    PolicyARN: t.Intersect([ResourceIdMaxLen1600Schema, t.Unknown()]),
    Alarms: t.Optional(t.Intersect([AlarmsSchema, t.Unknown()])),
  },
  {
    example: {
      Alarms: [
        {
          AlarmARN:
            'arn:aws:cloudwatch:us-west-2:012345678910:alarm:TargetTracking-service/default/web-app-AlarmHigh-d4f0770c-b46e-434a-a60f-3b36d653feca',
          AlarmName:
            'TargetTracking-service/default/web-app-AlarmHigh-d4f0770c-b46e-434a-a60f-3b36d653feca',
        },
        {
          AlarmARN:
            'arn:aws:cloudwatch:us-west-2:012345678910:alarm:TargetTracking-service/default/web-app-AlarmLow-1b437334-d19b-4a63-a812-6c67aaf2910d',
          AlarmName:
            'TargetTracking-service/default/web-app-AlarmLow-1b437334-d19b-4a63-a812-6c67aaf2910d',
        },
      ],
      PolicyARN:
        'arn:aws:autoscaling:us-west-2:012345678910:scalingPolicy:6d8972f3-efc8-437c-92d1-6270f29a66e7:resource/ecs/service/default/web-app:policyName/cpu75-target-tracking-scaling-policy',
    },
  },
)

export const PutScalingPolicyRequestSchema = t.Object(
  {
    PolicyName: t.Intersect([PolicyNameSchema, t.Unknown()]),
    ServiceNamespace: t.Intersect([ServiceNamespaceSchema, t.Unknown()]),
    ResourceId: t.Intersect([ResourceIdMaxLen1600Schema, t.Unknown()]),
    ScalableDimension: t.Intersect([ScalableDimensionSchema, t.Unknown()]),
    PolicyType: t.Optional(t.Intersect([PolicyTypeSchema, t.Unknown()])),
    StepScalingPolicyConfiguration: t.Optional(
      t.Intersect([StepScalingPolicyConfigurationSchema, t.Unknown()]),
    ),
    TargetTrackingScalingPolicyConfiguration: t.Optional(
      t.Intersect([TargetTrackingScalingPolicyConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'PutScalingPolicyRequest' },
)

export const LimitExceededExceptionSchema = t.Unknown()

export const PutScheduledActionResponseSchema = t.Object({}, { example: {} })

export const PutScheduledActionRequestSchema = t.Object(
  {
    ServiceNamespace: t.Intersect([ServiceNamespaceSchema, t.Unknown()]),
    Schedule: t.Optional(t.Intersect([ResourceIdMaxLen1600Schema, t.Unknown()])),
    Timezone: t.Optional(t.Intersect([ResourceIdMaxLen1600Schema, t.Unknown()])),
    ScheduledActionName: t.Intersect([ScheduledActionNameSchema, t.Unknown()]),
    ResourceId: t.Intersect([ResourceIdMaxLen1600Schema, t.Unknown()]),
    ScalableDimension: t.Intersect([ScalableDimensionSchema, t.Unknown()]),
    StartTime: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    ScalableTargetAction: t.Optional(t.Intersect([ScalableTargetActionSchema, t.Unknown()])),
  },
  { title: 'PutScheduledActionRequest' },
)

export const RegisterScalableTargetResponseSchema = t.Object({
  ScalableTargetARN: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
})

export const RegisterScalableTargetRequestSchema = t.Object(
  {
    ServiceNamespace: t.Intersect([ServiceNamespaceSchema, t.Unknown()]),
    ResourceId: t.Intersect([ResourceIdMaxLen1600Schema, t.Unknown()]),
    ScalableDimension: t.Intersect([ScalableDimensionSchema, t.Unknown()]),
    MinCapacity: t.Optional(t.Intersect([ResourceCapacitySchema, t.Unknown()])),
    MaxCapacity: t.Optional(t.Intersect([ResourceCapacitySchema, t.Unknown()])),
    RoleARN: t.Optional(t.Intersect([ResourceIdMaxLen1600Schema, t.Unknown()])),
    SuspendedState: t.Optional(t.Intersect([SuspendedStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'RegisterScalableTargetRequest' },
)

export const TagResourceResponseSchema = t.Object({}, { example: {} })

export const TagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    Tags: t.Intersect([TagMapSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const TooManyTagsExceptionSchema = t.Unknown()

export const UntagResourceResponseSchema = t.Object({}, { example: {} })

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)
