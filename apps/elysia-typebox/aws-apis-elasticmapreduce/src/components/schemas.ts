import { t } from 'elysia'

export const XmlStringMaxLen256Schema = t.String({ minLength: 0, maxLength: 256 })

export const InstanceFleetIdSchema = t.String()

export const ArnTypeSchema = t.String({ minLength: 20, maxLength: 2048 })

export const AddInstanceFleetOutputSchema = t.Object({
  ClusterId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
  InstanceFleetId: t.Optional(t.Intersect([InstanceFleetIdSchema, t.Unknown()])),
  ClusterArn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
})

export const InstanceFleetTypeSchema = t.UnionEnum(['MASTER', 'CORE', 'TASK'], {
  default: undefined,
})

export const WholeNumberSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const InstanceTypeSchema = t.String({ minLength: 1, maxLength: 256 })

export const NonNegativeDoubleSchema = t.Number({ format: 'double', minimum: 0 })

export const StringSchema = t.String()

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const ThroughputValSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const VolumeSpecificationSchema = t.Object(
  {
    VolumeType: t.Intersect([StringSchema, t.Unknown()]),
    Iops: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SizeInGB: t.Intersect([IntegerSchema, t.Unknown()]),
    Throughput: t.Optional(t.Intersect([ThroughputValSchema, t.Unknown()])),
  },
  {
    description:
      'EBS volume specifications such as volume type, IOPS, size (GiB) and throughput (MiB/s) that are requested for the EBS volume attached to an EC2 instance in the cluster.',
  },
)

export const EbsBlockDeviceConfigSchema = t.Object(
  {
    VolumeSpecification: t.Intersect([VolumeSpecificationSchema, t.Unknown()]),
    VolumesPerInstance: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Configuration of requested EBS block device associated with the instance group with count of volumes that are associated to every instance.',
  },
)

export const EbsBlockDeviceConfigListSchema = t.Array(EbsBlockDeviceConfigSchema)

export const BooleanObjectSchema = t.Boolean()

export const EbsConfigurationSchema = t.Object(
  {
    EbsBlockDeviceConfigs: t.Optional(t.Intersect([EbsBlockDeviceConfigListSchema, t.Unknown()])),
    EbsOptimized: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
  },
  { description: 'The Amazon EBS configuration of a cluster instance.' },
)

export const StringMapSchema = t.Record(t.String(), StringSchema)

export const ConfigurationSchema = t.Recursive((Self) =>
  t.Object(
    {
      Classification: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
      Configurations: t.Optional(t.Intersect([t.Array(Self), t.Unknown()])),
      Properties: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
    },
    {
      description:
        '<note> <p>Amazon EMR releases 4.x or later.</p> </note> <p>An optional configuration specification to be used when provisioning cluster instances, which can include configurations for applications and software bundled with Amazon EMR. A configuration consists of a classification, properties, and optional nested configurations. A classification refers to an application-specific configuration file. Properties are the settings you want to change in that file. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-configure-apps.html">Configuring Applications</a>.</p>',
    },
  ),
)

export const ConfigurationListSchema = t.Array(ConfigurationSchema)

export const InstanceTypeConfigSchema = t.Object(
  {
    InstanceType: t.Intersect([InstanceTypeSchema, t.Unknown()]),
    WeightedCapacity: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    BidPrice: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    BidPriceAsPercentageOfOnDemandPrice: t.Optional(
      t.Intersect([NonNegativeDoubleSchema, t.Unknown()]),
    ),
    EbsConfiguration: t.Optional(t.Intersect([EbsConfigurationSchema, t.Unknown()])),
    Configurations: t.Optional(t.Intersect([ConfigurationListSchema, t.Unknown()])),
    CustomAmiId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
  },
  {
    description:
      '<p>An instance type configuration for each instance type in an instance fleet, which determines the EC2 instances Amazon EMR attempts to provision to fulfill On-Demand and Spot target capacities. When you use an allocation strategy, you can include a maximum of 30 instance type configurations for a fleet. For more information about how to use an allocation strategy, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-instance-fleet.html">Configure Instance Fleets</a>. Without an allocation strategy, you may specify a maximum of five instance type configurations for a fleet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  },
)

export const InstanceTypeConfigListSchema = t.Array(InstanceTypeConfigSchema)

export const SpotProvisioningTimeoutActionSchema = t.UnionEnum(
  ['SWITCH_TO_ON_DEMAND', 'TERMINATE_CLUSTER'],
  { default: undefined },
)

export const SpotProvisioningAllocationStrategySchema = t.Literal('capacity-optimized')

export const SpotProvisioningSpecificationSchema = t.Object(
  {
    TimeoutDurationMinutes: t.Intersect([WholeNumberSchema, t.Unknown()]),
    TimeoutAction: t.Intersect([SpotProvisioningTimeoutActionSchema, t.Unknown()]),
    BlockDurationMinutes: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    AllocationStrategy: t.Optional(
      t.Intersect([SpotProvisioningAllocationStrategySchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The launch specification for Spot Instances in the instance fleet, which determines the defined duration, provisioning timeout behavior, and allocation strategy.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions. Spot Instance allocation strategy is available in Amazon EMR version 5.12.1 and later.</p> </note> <note> <p>Spot Instances with a defined duration (also known as Spot blocks) are no longer available to new customers from July 1, 2021. For customers who have previously used the feature, we will continue to support Spot Instances with a defined duration until December 31, 2022. </p> </note>',
  },
)

export const OnDemandProvisioningAllocationStrategySchema = t.Literal('lowest-price')

export const OnDemandCapacityReservationUsageStrategySchema = t.Literal(
  'use-capacity-reservations-first',
)

export const OnDemandCapacityReservationPreferenceSchema = t.UnionEnum(['open', 'none'], {
  default: undefined,
})

export const OnDemandCapacityReservationOptionsSchema = t.Object(
  {
    UsageStrategy: t.Optional(
      t.Intersect([OnDemandCapacityReservationUsageStrategySchema, t.Unknown()]),
    ),
    CapacityReservationPreference: t.Optional(
      t.Intersect([OnDemandCapacityReservationPreferenceSchema, t.Unknown()]),
    ),
    CapacityReservationResourceGroupArn: t.Optional(
      t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes the strategy for using unused Capacity Reservations for fulfilling On-Demand capacity.',
  },
)

export const OnDemandProvisioningSpecificationSchema = t.Object(
  {
    AllocationStrategy: t.Intersect([OnDemandProvisioningAllocationStrategySchema, t.Unknown()]),
    CapacityReservationOptions: t.Optional(
      t.Intersect([OnDemandCapacityReservationOptionsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p> The launch specification for On-Demand Instances in the instance fleet, which determines the allocation strategy. </p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions. On-Demand Instances allocation strategy is available in Amazon EMR version 5.12.1 and later.</p> </note>',
  },
)

export const InstanceFleetProvisioningSpecificationsSchema = t.Object(
  {
    SpotSpecification: t.Optional(t.Intersect([SpotProvisioningSpecificationSchema, t.Unknown()])),
    OnDemandSpecification: t.Optional(
      t.Intersect([OnDemandProvisioningSpecificationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The launch specification for Spot Instances in the fleet, which determines the defined duration, provisioning timeout behavior, and allocation strategy.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions. On-Demand and Spot instance allocation strategies are available in Amazon EMR version 5.12.1 and later.</p> </note>',
  },
)

export const SpotResizingSpecificationSchema = t.Object(
  { TimeoutDurationMinutes: t.Intersect([WholeNumberSchema, t.Unknown()]) },
  {
    description:
      'The resize specification for Spot Instances in the instance fleet, which contains the resize timeout period. ',
  },
)

export const OnDemandResizingSpecificationSchema = t.Object(
  { TimeoutDurationMinutes: t.Intersect([WholeNumberSchema, t.Unknown()]) },
  {
    description:
      'The resize specification for On-Demand Instances in the instance fleet, which contains the resize timeout period. ',
  },
)

export const InstanceFleetResizingSpecificationsSchema = t.Object(
  {
    SpotResizeSpecification: t.Optional(
      t.Intersect([SpotResizingSpecificationSchema, t.Unknown()]),
    ),
    OnDemandResizeSpecification: t.Optional(
      t.Intersect([OnDemandResizingSpecificationSchema, t.Unknown()]),
    ),
  },
  { description: 'The resize specification for On-Demand and Spot Instances in the fleet.' },
)

export const InstanceFleetConfigSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    InstanceFleetType: t.Intersect([InstanceFleetTypeSchema, t.Unknown()]),
    TargetOnDemandCapacity: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    TargetSpotCapacity: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    InstanceTypeConfigs: t.Optional(t.Intersect([InstanceTypeConfigListSchema, t.Unknown()])),
    LaunchSpecifications: t.Optional(
      t.Intersect([InstanceFleetProvisioningSpecificationsSchema, t.Unknown()]),
    ),
    ResizeSpecifications: t.Optional(
      t.Intersect([InstanceFleetResizingSpecificationsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The configuration that defines an instance fleet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  },
)

export const AddInstanceFleetInputSchema = t.Object(
  {
    ClusterId: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
    InstanceFleet: t.Intersect([InstanceFleetConfigSchema, t.Unknown()]),
  },
  { title: 'AddInstanceFleetInput' },
)

export const InternalServerExceptionSchema = t.Unknown()

export const InvalidRequestExceptionSchema = t.Unknown()

export const InstanceGroupIdsListSchema = t.Array(XmlStringMaxLen256Schema)

export const AddInstanceGroupsOutputSchema = t.Object(
  {
    JobFlowId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    InstanceGroupIds: t.Optional(t.Intersect([InstanceGroupIdsListSchema, t.Unknown()])),
    ClusterArn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
  },
  { description: 'Output from an AddInstanceGroups call.' },
)

export const MarketTypeSchema = t.UnionEnum(['ON_DEMAND', 'SPOT'], { default: undefined })

export const InstanceRoleTypeSchema = t.UnionEnum(['MASTER', 'CORE', 'TASK'], {
  default: undefined,
})

export const ScalingConstraintsSchema = t.Object(
  {
    MinCapacity: t.Intersect([IntegerSchema, t.Unknown()]),
    MaxCapacity: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  {
    description:
      'The upper and lower EC2 instance limits for an automatic scaling policy. Automatic scaling activities triggered by automatic scaling rules will not cause an instance group to grow above or below these limits.',
  },
)

export const AdjustmentTypeSchema = t.UnionEnum(
  ['CHANGE_IN_CAPACITY', 'PERCENT_CHANGE_IN_CAPACITY', 'EXACT_CAPACITY'],
  { default: undefined },
)

export const SimpleScalingPolicyConfigurationSchema = t.Object(
  {
    AdjustmentType: t.Optional(t.Intersect([AdjustmentTypeSchema, t.Unknown()])),
    ScalingAdjustment: t.Intersect([IntegerSchema, t.Unknown()]),
    CoolDown: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'An automatic scaling configuration, which describes how the policy adds or removes instances, the cooldown period, and the number of EC2 instances that will be added each time the CloudWatch metric alarm condition is satisfied.',
  },
)

export const ScalingActionSchema = t.Object(
  {
    Market: t.Optional(t.Intersect([MarketTypeSchema, t.Unknown()])),
    SimpleScalingPolicyConfiguration: t.Intersect([
      SimpleScalingPolicyConfigurationSchema,
      t.Unknown(),
    ]),
  },
  {
    description:
      'The type of adjustment the automatic scaling activity makes when triggered, and the periodicity of the adjustment.',
  },
)

export const ComparisonOperatorSchema = t.UnionEnum(
  ['GREATER_THAN_OR_EQUAL', 'GREATER_THAN', 'LESS_THAN', 'LESS_THAN_OR_EQUAL'],
  { default: undefined },
)

export const StatisticSchema = t.UnionEnum(
  ['SAMPLE_COUNT', 'AVERAGE', 'SUM', 'MINIMUM', 'MAXIMUM'],
  { default: undefined },
)

export const UnitSchema = t.UnionEnum(
  [
    'NONE',
    'SECONDS',
    'MICRO_SECONDS',
    'MILLI_SECONDS',
    'BYTES',
    'KILO_BYTES',
    'MEGA_BYTES',
    'GIGA_BYTES',
    'TERA_BYTES',
    'BITS',
    'KILO_BITS',
    'MEGA_BITS',
    'GIGA_BITS',
    'TERA_BITS',
    'PERCENT',
    'COUNT',
    'BYTES_PER_SECOND',
    'KILO_BYTES_PER_SECOND',
    'MEGA_BYTES_PER_SECOND',
    'GIGA_BYTES_PER_SECOND',
    'TERA_BYTES_PER_SECOND',
    'BITS_PER_SECOND',
    'KILO_BITS_PER_SECOND',
    'MEGA_BITS_PER_SECOND',
    'GIGA_BITS_PER_SECOND',
    'TERA_BITS_PER_SECOND',
    'COUNT_PER_SECOND',
  ],
  { default: undefined },
)

export const MetricDimensionSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'A CloudWatch dimension, which is specified using a <code>Key</code> (known as a <code>Name</code> in CloudWatch), <code>Value</code> pair. By default, Amazon EMR uses one dimension whose <code>Key</code> is <code>JobFlowID</code> and <code>Value</code> is a variable representing the cluster ID, which is <code>${emr.clusterId}</code>. This enables the rule to bootstrap when the cluster ID becomes available.',
  },
)

export const MetricDimensionListSchema = t.Array(MetricDimensionSchema)

export const CloudWatchAlarmDefinitionSchema = t.Object(
  {
    ComparisonOperator: t.Intersect([ComparisonOperatorSchema, t.Unknown()]),
    EvaluationPeriods: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MetricName: t.Intersect([StringSchema, t.Unknown()]),
    Namespace: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Period: t.Intersect([IntegerSchema, t.Unknown()]),
    Statistic: t.Optional(t.Intersect([StatisticSchema, t.Unknown()])),
    Threshold: t.Intersect([NonNegativeDoubleSchema, t.Unknown()]),
    Unit: t.Optional(t.Intersect([UnitSchema, t.Unknown()])),
    Dimensions: t.Optional(t.Intersect([MetricDimensionListSchema, t.Unknown()])),
  },
  {
    description:
      'The definition of a CloudWatch metric alarm, which determines when an automatic scaling activity is triggered. When the defined alarm conditions are satisfied, scaling activity begins.',
  },
)

export const ScalingTriggerSchema = t.Object(
  { CloudWatchAlarmDefinition: t.Intersect([CloudWatchAlarmDefinitionSchema, t.Unknown()]) },
  { description: 'The conditions that trigger an automatic scaling activity.' },
)

export const ScalingRuleSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Action: t.Intersect([ScalingActionSchema, t.Unknown()]),
    Trigger: t.Intersect([ScalingTriggerSchema, t.Unknown()]),
  },
  {
    description:
      'A scale-in or scale-out rule that defines scaling activity, including the CloudWatch metric alarm that triggers activity, how EC2 instances are added or removed, and the periodicity of adjustments. The automatic scaling policy for an instance group can comprise one or more automatic scaling rules.',
  },
)

export const ScalingRuleListSchema = t.Array(ScalingRuleSchema)

export const AutoScalingPolicySchema = t.Object(
  {
    Constraints: t.Intersect([ScalingConstraintsSchema, t.Unknown()]),
    Rules: t.Intersect([ScalingRuleListSchema, t.Unknown()]),
  },
  {
    description:
      'An automatic scaling policy for a core instance group or task instance group in an Amazon EMR cluster. An automatic scaling policy defines how an instance group dynamically adds and terminates EC2 instances in response to the value of a CloudWatch metric. See <a>PutAutoScalingPolicy</a>.',
  },
)

export const InstanceGroupConfigSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    Market: t.Optional(t.Intersect([MarketTypeSchema, t.Unknown()])),
    InstanceRole: t.Intersect([InstanceRoleTypeSchema, t.Unknown()]),
    BidPrice: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    InstanceType: t.Intersect([InstanceTypeSchema, t.Unknown()]),
    InstanceCount: t.Intersect([IntegerSchema, t.Unknown()]),
    Configurations: t.Optional(t.Intersect([ConfigurationListSchema, t.Unknown()])),
    EbsConfiguration: t.Optional(t.Intersect([EbsConfigurationSchema, t.Unknown()])),
    AutoScalingPolicy: t.Optional(t.Intersect([AutoScalingPolicySchema, t.Unknown()])),
    CustomAmiId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
  },
  { description: 'Configuration defining a new instance group.' },
)

export const InstanceGroupConfigListSchema = t.Array(InstanceGroupConfigSchema)

export const AddInstanceGroupsInputSchema = t.Object(
  {
    InstanceGroups: t.Intersect([InstanceGroupConfigListSchema, t.Unknown()]),
    JobFlowId: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
  },
  { title: 'AddInstanceGroupsInput', description: 'Input to an AddInstanceGroups call.' },
)

export const InternalServerErrorSchema = t.Unknown()

export const StepIdsListSchema = t.Array(XmlStringMaxLen256Schema)

export const AddJobFlowStepsOutputSchema = t.Object(
  { StepIds: t.Optional(t.Intersect([StepIdsListSchema, t.Unknown()])) },
  { description: ' The output for the <a>AddJobFlowSteps</a> operation. ' },
)

export const ActionOnFailureSchema = t.UnionEnum(
  ['TERMINATE_JOB_FLOW', 'TERMINATE_CLUSTER', 'CANCEL_AND_WAIT', 'CONTINUE'],
  { default: undefined },
)

export const XmlStringSchema = t.String({ minLength: 0, maxLength: 10280 })

export const KeyValueSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  { description: 'A key-value pair.' },
)

export const KeyValueListSchema = t.Array(KeyValueSchema)

export const XmlStringListSchema = t.Array(XmlStringSchema)

export const HadoopJarStepConfigSchema = t.Object(
  {
    Properties: t.Optional(t.Intersect([KeyValueListSchema, t.Unknown()])),
    Jar: t.Intersect([XmlStringSchema, t.Unknown()]),
    MainClass: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    Args: t.Optional(t.Intersect([XmlStringListSchema, t.Unknown()])),
  },
  {
    description:
      'A job flow step consisting of a JAR file whose main function will be executed. The main function submits a job for Hadoop to execute and waits for the job to finish or fail.',
  },
)

export const StepConfigSchema = t.Object(
  {
    Name: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
    ActionOnFailure: t.Optional(t.Intersect([ActionOnFailureSchema, t.Unknown()])),
    HadoopJarStep: t.Intersect([HadoopJarStepConfigSchema, t.Unknown()]),
  },
  { description: 'Specification for a cluster (job flow) step.' },
)

export const StepConfigListSchema = t.Array(StepConfigSchema)

export const AddJobFlowStepsInputSchema = t.Object(
  {
    JobFlowId: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
    Steps: t.Intersect([StepConfigListSchema, t.Unknown()]),
    ExecutionRoleArn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
  },
  {
    title: 'AddJobFlowStepsInput',
    description: ' The input argument to the <a>AddJobFlowSteps</a> operation. ',
  },
)

export const AddTagsOutputSchema = t.Object(
  {},
  { description: 'This output indicates the result of adding tags to a resource.' },
)

export const ResourceIdSchema = t.String()

export const TagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'A key-value pair containing user-defined metadata that you can associate with an Amazon EMR resource. Tags make it easier to associate clusters in various ways, such as grouping clusters to track your Amazon EMR resource allocation costs. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-tags.html">Tag Clusters</a>. ',
  },
)

export const TagListSchema = t.Array(TagSchema)

export const AddTagsInputSchema = t.Object(
  {
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  {
    title: 'AddTagsInput',
    description: 'This input identifies an Amazon EMR resource and a list of tags to attach.',
  },
)

export const StepIdSchema = t.String()

export const CancelStepsRequestStatusSchema = t.UnionEnum(['SUBMITTED', 'FAILED'], {
  default: undefined,
})

export const CancelStepsInfoSchema = t.Object(
  {
    StepId: t.Optional(t.Intersect([StepIdSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([CancelStepsRequestStatusSchema, t.Unknown()])),
    Reason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Specification of the status of a CancelSteps request. Available only in Amazon EMR version 4.8.0 and later, excluding version 5.0.0.',
  },
)

export const CancelStepsInfoListSchema = t.Array(CancelStepsInfoSchema)

export const CancelStepsOutputSchema = t.Object(
  { CancelStepsInfoList: t.Optional(t.Intersect([CancelStepsInfoListSchema, t.Unknown()])) },
  { description: ' The output for the <a>CancelSteps</a> operation. ' },
)

export const StepCancellationOptionSchema = t.UnionEnum(['SEND_INTERRUPT', 'TERMINATE_PROCESS'], {
  default: undefined,
})

export const CancelStepsInputSchema = t.Object(
  {
    ClusterId: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
    StepIds: t.Intersect([StepIdsListSchema, t.Unknown()]),
    StepCancellationOption: t.Optional(t.Intersect([StepCancellationOptionSchema, t.Unknown()])),
  },
  {
    title: 'CancelStepsInput',
    description: 'The input argument to the <a>CancelSteps</a> operation.',
  },
)

export const DateSchema = t.Date()

export const CreateSecurityConfigurationOutputSchema = t.Object({
  Name: t.Intersect([XmlStringSchema, t.Unknown()]),
  CreationDateTime: t.Intersect([DateSchema, t.Unknown()]),
})

export const CreateSecurityConfigurationInputSchema = t.Object(
  {
    Name: t.Intersect([XmlStringSchema, t.Unknown()]),
    SecurityConfiguration: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'CreateSecurityConfigurationInput' },
)

export const CreateStudioOutputSchema = t.Object({
  StudioId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
  Url: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
})

export const AuthModeSchema = t.UnionEnum(['SSO', 'IAM'], { default: undefined })

export const SubnetIdListSchema = t.Array(StringSchema)

export const CreateStudioInputSchema = t.Object(
  {
    Name: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
    Description: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    AuthMode: t.Intersect([AuthModeSchema, t.Unknown()]),
    VpcId: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
    SubnetIds: t.Intersect([SubnetIdListSchema, t.Unknown()]),
    ServiceRole: t.Intersect([XmlStringSchema, t.Unknown()]),
    UserRole: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    WorkspaceSecurityGroupId: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
    EngineSecurityGroupId: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
    DefaultS3Location: t.Intersect([XmlStringSchema, t.Unknown()]),
    IdpAuthUrl: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    IdpRelayStateParameterName: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateStudioInput' },
)

export const IdentityTypeSchema = t.UnionEnum(['USER', 'GROUP'], { default: undefined })

export const CreateStudioSessionMappingInputSchema = t.Object(
  {
    StudioId: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
    IdentityId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    IdentityName: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    IdentityType: t.Intersect([IdentityTypeSchema, t.Unknown()]),
    SessionPolicyArn: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
  },
  { title: 'CreateStudioSessionMappingInput' },
)

export const DeleteSecurityConfigurationOutputSchema = t.Object({})

export const DeleteSecurityConfigurationInputSchema = t.Object(
  { Name: t.Intersect([XmlStringSchema, t.Unknown()]) },
  { title: 'DeleteSecurityConfigurationInput' },
)

export const DeleteStudioInputSchema = t.Object(
  { StudioId: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]) },
  { title: 'DeleteStudioInput' },
)

export const DeleteStudioSessionMappingInputSchema = t.Object(
  {
    StudioId: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
    IdentityId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    IdentityName: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    IdentityType: t.Intersect([IdentityTypeSchema, t.Unknown()]),
  },
  { title: 'DeleteStudioSessionMappingInput' },
)

export const ClusterIdSchema = t.String()

export const ClusterStateSchema = t.UnionEnum(
  [
    'STARTING',
    'BOOTSTRAPPING',
    'RUNNING',
    'WAITING',
    'TERMINATING',
    'TERMINATED',
    'TERMINATED_WITH_ERRORS',
  ],
  { default: undefined },
)

export const ClusterStateChangeReasonCodeSchema = t.UnionEnum(
  [
    'INTERNAL_ERROR',
    'VALIDATION_ERROR',
    'INSTANCE_FAILURE',
    'INSTANCE_FLEET_TIMEOUT',
    'BOOTSTRAP_FAILURE',
    'USER_REQUEST',
    'STEP_FAILURE',
    'ALL_STEPS_COMPLETED',
  ],
  { default: undefined },
)

export const ClusterStateChangeReasonSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([ClusterStateChangeReasonCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The reason that the cluster changed to its current state.' },
)

export const ClusterTimelineSchema = t.Object(
  {
    CreationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    ReadyDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    EndDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: "Represents the timeline of the cluster's lifecycle." },
)

export const ErrorDataSchema = t.Array(StringMapSchema)

export const ErrorDetailSchema = t.Object(
  {
    ErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ErrorData: t.Optional(t.Intersect([ErrorDataSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'A tuple that provides information about an error that caused a cluster to terminate.',
  },
)

export const ErrorDetailListSchema = t.Array(ErrorDetailSchema)

export const ClusterStatusSchema = t.Object(
  {
    State: t.Optional(t.Intersect([ClusterStateSchema, t.Unknown()])),
    StateChangeReason: t.Optional(t.Intersect([ClusterStateChangeReasonSchema, t.Unknown()])),
    Timeline: t.Optional(t.Intersect([ClusterTimelineSchema, t.Unknown()])),
    ErrorDetails: t.Optional(t.Intersect([ErrorDetailListSchema, t.Unknown()])),
  },
  { description: 'The detailed status of the cluster.' },
)

export const XmlStringMaxLen256ListSchema = t.Array(XmlStringMaxLen256Schema)

export const StringListSchema = t.Array(StringSchema)

export const Ec2InstanceAttributesSchema = t.Object(
  {
    Ec2KeyName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Ec2SubnetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RequestedEc2SubnetIds: t.Optional(t.Intersect([XmlStringMaxLen256ListSchema, t.Unknown()])),
    Ec2AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RequestedEc2AvailabilityZones: t.Optional(
      t.Intersect([XmlStringMaxLen256ListSchema, t.Unknown()]),
    ),
    IamInstanceProfile: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EmrManagedMasterSecurityGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EmrManagedSlaveSecurityGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServiceAccessSecurityGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AdditionalMasterSecurityGroups: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    AdditionalSlaveSecurityGroups: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the EC2 instances in a cluster grouped by category. For example, key name, subnet ID, IAM instance profile, and so on.',
  },
)

export const InstanceCollectionTypeSchema = t.UnionEnum(['INSTANCE_FLEET', 'INSTANCE_GROUP'], {
  default: undefined,
})

export const BooleanSchema = t.Boolean()

export const ApplicationSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Args: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    AdditionalInfo: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
  },
  {
    description:
      '<p>With Amazon EMR release version 4.0 and later, the only accepted parameter is the application name. To pass arguments to applications, you use configuration classifications specified using configuration JSON objects. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-configure-apps.html">Configuring Applications</a>.</p> <p>With earlier Amazon EMR releases, the application is any Amazon or third-party software that you can add to the cluster. This structure contains a list of strings that indicates the software to use with the cluster and accepts a user argument list. Amazon EMR accepts and forwards the argument list to the corresponding installation script as bootstrap action argument.</p>',
  },
)

export const ApplicationListSchema = t.Array(ApplicationSchema)

export const ScaleDownBehaviorSchema = t.UnionEnum(
  ['TERMINATE_AT_INSTANCE_HOUR', 'TERMINATE_AT_TASK_COMPLETION'],
  { default: undefined },
)

export const RepoUpgradeOnBootSchema = t.UnionEnum(['SECURITY', 'NONE'], { default: undefined })

export const KerberosAttributesSchema = t.Object(
  {
    Realm: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
    KdcAdminPassword: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
    CrossRealmTrustPrincipalPassword: t.Optional(
      t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
    ),
    ADDomainJoinUser: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    ADDomainJoinPassword: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
  },
  {
    description:
      'Attributes for Kerberos configuration when Kerberos authentication is enabled using a security configuration. For more information see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-kerberos.html">Use Kerberos Authentication</a> in the <i>Amazon EMR Management Guide</i>.',
  },
)

export const OptionalArnTypeSchema = t.String({ minLength: 0, maxLength: 2048 })

export const PlacementGroupStrategySchema = t.UnionEnum(
  ['SPREAD', 'PARTITION', 'CLUSTER', 'NONE'],
  { default: undefined },
)

export const PlacementGroupConfigSchema = t.Object(
  {
    InstanceRole: t.Intersect([InstanceRoleTypeSchema, t.Unknown()]),
    PlacementStrategy: t.Optional(t.Intersect([PlacementGroupStrategySchema, t.Unknown()])),
  },
  {
    description:
      '<p>Placement group configuration for an Amazon EMR cluster. The configuration specifies the placement strategy that can be applied to instance roles during cluster creation.</p> <p>To use this configuration, consider attaching managed policy AmazonElasticMapReducePlacementGroupPolicy to the EMR role.</p>',
  },
)

export const PlacementGroupConfigListSchema = t.Array(PlacementGroupConfigSchema)

export const ClusterSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ClusterIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ClusterStatusSchema, t.Unknown()])),
    Ec2InstanceAttributes: t.Optional(t.Intersect([Ec2InstanceAttributesSchema, t.Unknown()])),
    InstanceCollectionType: t.Optional(t.Intersect([InstanceCollectionTypeSchema, t.Unknown()])),
    LogUri: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LogEncryptionKmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RequestedAmiVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RunningAmiVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReleaseLabel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutoTerminate: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TerminationProtected: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VisibleToAllUsers: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Applications: t.Optional(t.Intersect([ApplicationListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ServiceRole: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NormalizedInstanceHours: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MasterPublicDnsName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Configurations: t.Optional(t.Intersect([ConfigurationListSchema, t.Unknown()])),
    SecurityConfiguration: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    AutoScalingRole: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    ScaleDownBehavior: t.Optional(t.Intersect([ScaleDownBehaviorSchema, t.Unknown()])),
    CustomAmiId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    EbsRootVolumeSize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RepoUpgradeOnBoot: t.Optional(t.Intersect([RepoUpgradeOnBootSchema, t.Unknown()])),
    KerberosAttributes: t.Optional(t.Intersect([KerberosAttributesSchema, t.Unknown()])),
    ClusterArn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    OutpostArn: t.Optional(t.Intersect([OptionalArnTypeSchema, t.Unknown()])),
    StepConcurrencyLevel: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    PlacementGroups: t.Optional(t.Intersect([PlacementGroupConfigListSchema, t.Unknown()])),
    OSReleaseLabel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The detailed description of the cluster.' },
)

export const DescribeClusterOutputSchema = t.Object(
  { Cluster: t.Optional(t.Intersect([ClusterSchema, t.Unknown()])) },
  { description: 'This output contains the description of the cluster.' },
)

export const DescribeClusterInputSchema = t.Object(
  { ClusterId: t.Intersect([ClusterIdSchema, t.Unknown()]) },
  {
    title: 'DescribeClusterInput',
    description: 'This input determines which cluster to describe.',
  },
)

export const JobFlowExecutionStateSchema = t.UnionEnum(
  [
    'STARTING',
    'BOOTSTRAPPING',
    'RUNNING',
    'WAITING',
    'SHUTTING_DOWN',
    'TERMINATED',
    'COMPLETED',
    'FAILED',
  ],
  { description: 'The type of instance.', default: undefined },
)

export const JobFlowExecutionStatusDetailSchema = t.Object(
  {
    State: t.Intersect([JobFlowExecutionStateSchema, t.Unknown()]),
    CreationDateTime: t.Intersect([DateSchema, t.Unknown()]),
    StartDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    ReadyDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    EndDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LastStateChangeReason: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  { description: 'Describes the status of the cluster (job flow).' },
)

export const InstanceGroupStateSchema = t.UnionEnum(
  [
    'PROVISIONING',
    'BOOTSTRAPPING',
    'RUNNING',
    'RECONFIGURING',
    'RESIZING',
    'SUSPENDED',
    'TERMINATING',
    'TERMINATED',
    'ARRESTED',
    'SHUTTING_DOWN',
    'ENDED',
  ],
  { default: undefined },
)

export const InstanceGroupDetailSchema = t.Object(
  {
    InstanceGroupId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    Name: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    Market: t.Intersect([MarketTypeSchema, t.Unknown()]),
    InstanceRole: t.Intersect([InstanceRoleTypeSchema, t.Unknown()]),
    BidPrice: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    InstanceType: t.Intersect([InstanceTypeSchema, t.Unknown()]),
    InstanceRequestCount: t.Intersect([IntegerSchema, t.Unknown()]),
    InstanceRunningCount: t.Intersect([IntegerSchema, t.Unknown()]),
    State: t.Intersect([InstanceGroupStateSchema, t.Unknown()]),
    LastStateChangeReason: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    CreationDateTime: t.Intersect([DateSchema, t.Unknown()]),
    StartDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    ReadyDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    EndDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    CustomAmiId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
  },
  { description: 'Detailed information about an instance group.' },
)

export const InstanceGroupDetailListSchema = t.Array(InstanceGroupDetailSchema)

export const PlacementTypeSchema = t.Object(
  {
    AvailabilityZone: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    AvailabilityZones: t.Optional(t.Intersect([XmlStringMaxLen256ListSchema, t.Unknown()])),
  },
  { description: 'The Amazon EC2 Availability Zone configuration of the cluster (job flow).' },
)

export const JobFlowInstancesDetailSchema = t.Object(
  {
    MasterInstanceType: t.Intersect([InstanceTypeSchema, t.Unknown()]),
    MasterPublicDnsName: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    MasterInstanceId: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    SlaveInstanceType: t.Intersect([InstanceTypeSchema, t.Unknown()]),
    InstanceCount: t.Intersect([IntegerSchema, t.Unknown()]),
    InstanceGroups: t.Optional(t.Intersect([InstanceGroupDetailListSchema, t.Unknown()])),
    NormalizedInstanceHours: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Ec2KeyName: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    Ec2SubnetId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    Placement: t.Optional(t.Intersect([PlacementTypeSchema, t.Unknown()])),
    KeepJobFlowAliveWhenNoSteps: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TerminationProtected: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    HadoopVersion: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
  },
  { description: 'Specify the type of Amazon EC2 instances that the cluster (job flow) runs on.' },
)

export const StepExecutionStateSchema = t.UnionEnum(
  ['PENDING', 'RUNNING', 'CONTINUE', 'COMPLETED', 'CANCELLED', 'FAILED', 'INTERRUPTED'],
  { default: undefined },
)

export const StepExecutionStatusDetailSchema = t.Object(
  {
    State: t.Intersect([StepExecutionStateSchema, t.Unknown()]),
    CreationDateTime: t.Intersect([DateSchema, t.Unknown()]),
    StartDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    EndDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LastStateChangeReason: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  { description: 'The execution state of a step.' },
)

export const StepDetailSchema = t.Object(
  {
    StepConfig: t.Intersect([StepConfigSchema, t.Unknown()]),
    ExecutionStatusDetail: t.Intersect([StepExecutionStatusDetailSchema, t.Unknown()]),
  },
  { description: 'Combines the execution state and configuration of a step.' },
)

export const StepDetailListSchema = t.Array(StepDetailSchema)

export const ScriptBootstrapActionConfigSchema = t.Object(
  {
    Path: t.Intersect([XmlStringSchema, t.Unknown()]),
    Args: t.Optional(t.Intersect([XmlStringListSchema, t.Unknown()])),
  },
  { description: 'Configuration of the script to run during a bootstrap action.' },
)

export const BootstrapActionConfigSchema = t.Object(
  {
    Name: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
    ScriptBootstrapAction: t.Intersect([ScriptBootstrapActionConfigSchema, t.Unknown()]),
  },
  { description: 'Configuration of a bootstrap action.' },
)

export const BootstrapActionDetailSchema = t.Object(
  { BootstrapActionConfig: t.Optional(t.Intersect([BootstrapActionConfigSchema, t.Unknown()])) },
  { description: 'Reports the configuration of a bootstrap action in a cluster (job flow).' },
)

export const BootstrapActionDetailListSchema = t.Array(BootstrapActionDetailSchema)

export const SupportedProductsListSchema = t.Array(XmlStringMaxLen256Schema)

export const JobFlowDetailSchema = t.Object(
  {
    JobFlowId: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
    Name: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
    LogUri: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    LogEncryptionKmsKeyId: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    AmiVersion: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    ExecutionStatusDetail: t.Intersect([JobFlowExecutionStatusDetailSchema, t.Unknown()]),
    Instances: t.Intersect([JobFlowInstancesDetailSchema, t.Unknown()]),
    Steps: t.Optional(t.Intersect([StepDetailListSchema, t.Unknown()])),
    BootstrapActions: t.Optional(t.Intersect([BootstrapActionDetailListSchema, t.Unknown()])),
    SupportedProducts: t.Optional(t.Intersect([SupportedProductsListSchema, t.Unknown()])),
    VisibleToAllUsers: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    JobFlowRole: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    ServiceRole: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    AutoScalingRole: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    ScaleDownBehavior: t.Optional(t.Intersect([ScaleDownBehaviorSchema, t.Unknown()])),
  },
  { description: 'A description of a cluster (job flow).' },
)

export const JobFlowDetailListSchema = t.Array(JobFlowDetailSchema)

export const DescribeJobFlowsOutputSchema = t.Object(
  { JobFlows: t.Optional(t.Intersect([JobFlowDetailListSchema, t.Unknown()])) },
  { description: ' The output for the <a>DescribeJobFlows</a> operation. ' },
)

export const JobFlowExecutionStateListSchema = t.Array(JobFlowExecutionStateSchema)

export const DescribeJobFlowsInputSchema = t.Object(
  {
    CreatedAfter: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    CreatedBefore: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    JobFlowIds: t.Optional(t.Intersect([XmlStringListSchema, t.Unknown()])),
    JobFlowStates: t.Optional(t.Intersect([JobFlowExecutionStateListSchema, t.Unknown()])),
  },
  {
    title: 'DescribeJobFlowsInput',
    description: ' The input for the <a>DescribeJobFlows</a> operation. ',
  },
)

export const ExecutionEngineTypeSchema = t.Literal('EMR')

export const ExecutionEngineConfigSchema = t.Object(
  {
    Id: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
    Type: t.Optional(t.Intersect([ExecutionEngineTypeSchema, t.Unknown()])),
    MasterInstanceSecurityGroupId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
  },
  {
    description:
      'Specifies the execution engine (cluster) to run the notebook and perform the notebook execution, for example, an EMR cluster.',
  },
)

export const NotebookExecutionStatusSchema = t.UnionEnum(
  [
    'START_PENDING',
    'STARTING',
    'RUNNING',
    'FINISHING',
    'FINISHED',
    'FAILING',
    'FAILED',
    'STOP_PENDING',
    'STOPPING',
    'STOPPED',
  ],
  { default: undefined },
)

export const NotebookExecutionSchema = t.Object(
  {
    NotebookExecutionId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    EditorId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    ExecutionEngine: t.Optional(t.Intersect([ExecutionEngineConfigSchema, t.Unknown()])),
    NotebookExecutionName: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    NotebookParams: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NotebookExecutionStatusSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    OutputNotebookURI: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    LastStateChangeReason: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    NotebookInstanceSecurityGroupId: t.Optional(
      t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      'A notebook execution. An execution is a specific instance that an EMR Notebook is run using the <code>StartNotebookExecution</code> action.',
  },
)

export const DescribeNotebookExecutionOutputSchema = t.Object({
  NotebookExecution: t.Optional(t.Intersect([NotebookExecutionSchema, t.Unknown()])),
})

export const DescribeNotebookExecutionInputSchema = t.Object(
  { NotebookExecutionId: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]) },
  { title: 'DescribeNotebookExecutionInput' },
)

export const SimplifiedApplicationSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The returned release label application names or versions.' },
)

export const SimplifiedApplicationListSchema = t.Array(SimplifiedApplicationSchema)

export const OSReleaseSchema = t.Object(
  { Label: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'The Amazon Linux release specified for a cluster in the RunJobFlow request.' },
)

export const OSReleaseListSchema = t.Array(OSReleaseSchema)

export const DescribeReleaseLabelOutputSchema = t.Object({
  ReleaseLabel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Applications: t.Optional(t.Intersect([SimplifiedApplicationListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  AvailableOSReleases: t.Optional(t.Intersect([OSReleaseListSchema, t.Unknown()])),
})

export const MaxResultsNumberSchema = t.Integer({ minimum: 1, maximum: 100 })

export const DescribeReleaseLabelInputSchema = t.Object(
  {
    ReleaseLabel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsNumberSchema, t.Unknown()])),
  },
  { title: 'DescribeReleaseLabelInput' },
)

export const DescribeSecurityConfigurationOutputSchema = t.Object({
  Name: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  SecurityConfiguration: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
})

export const DescribeSecurityConfigurationInputSchema = t.Object(
  { Name: t.Intersect([XmlStringSchema, t.Unknown()]) },
  { title: 'DescribeSecurityConfigurationInput' },
)

export const HadoopStepConfigSchema = t.Object(
  {
    Jar: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Properties: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
    MainClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Args: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  {
    description:
      'A cluster step consisting of a JAR file whose main function will be executed. The main function submits a job for Hadoop to execute and waits for the job to finish or fail.',
  },
)

export const StepStateSchema = t.UnionEnum(
  ['PENDING', 'CANCEL_PENDING', 'RUNNING', 'COMPLETED', 'CANCELLED', 'FAILED', 'INTERRUPTED'],
  { default: undefined },
)

export const StepStateChangeReasonCodeSchema = t.Literal('NONE')

export const StepStateChangeReasonSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([StepStateChangeReasonCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The details of the step state change reason.' },
)

export const FailureDetailsSchema = t.Object(
  {
    Reason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LogFile: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The details of the step failure. The service attempts to detect the root cause for many common failures.',
  },
)

export const StepTimelineSchema = t.Object(
  {
    CreationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    StartDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    EndDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'The timeline of the cluster step lifecycle.' },
)

export const StepStatusSchema = t.Object(
  {
    State: t.Optional(t.Intersect([StepStateSchema, t.Unknown()])),
    StateChangeReason: t.Optional(t.Intersect([StepStateChangeReasonSchema, t.Unknown()])),
    FailureDetails: t.Optional(t.Intersect([FailureDetailsSchema, t.Unknown()])),
    Timeline: t.Optional(t.Intersect([StepTimelineSchema, t.Unknown()])),
  },
  { description: 'The execution status details of the cluster step.' },
)

export const StepSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([StepIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Config: t.Optional(t.Intersect([HadoopStepConfigSchema, t.Unknown()])),
    ActionOnFailure: t.Optional(t.Intersect([ActionOnFailureSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StepStatusSchema, t.Unknown()])),
    ExecutionRoleArn: t.Optional(t.Intersect([OptionalArnTypeSchema, t.Unknown()])),
  },
  { description: 'This represents a step in a cluster.' },
)

export const DescribeStepOutputSchema = t.Object(
  { Step: t.Optional(t.Intersect([StepSchema, t.Unknown()])) },
  { description: 'This output contains the description of the cluster step.' },
)

export const DescribeStepInputSchema = t.Object(
  {
    ClusterId: t.Intersect([ClusterIdSchema, t.Unknown()]),
    StepId: t.Intersect([StepIdSchema, t.Unknown()]),
  },
  { title: 'DescribeStepInput', description: 'This input determines which step to describe.' },
)

export const StudioSchema = t.Object(
  {
    StudioId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    StudioArn: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    Name: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    Description: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    AuthMode: t.Optional(t.Intersect([AuthModeSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    SubnetIds: t.Optional(t.Intersect([SubnetIdListSchema, t.Unknown()])),
    ServiceRole: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    UserRole: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    WorkspaceSecurityGroupId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    EngineSecurityGroupId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    Url: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    DefaultS3Location: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    IdpAuthUrl: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    IdpRelayStateParameterName: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Details for an Amazon EMR Studio including ID, creation time, name, and so on.' },
)

export const DescribeStudioOutputSchema = t.Object({
  Studio: t.Optional(t.Intersect([StudioSchema, t.Unknown()])),
})

export const DescribeStudioInputSchema = t.Object(
  { StudioId: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]) },
  { title: 'DescribeStudioInput' },
)

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const AutoTerminationPolicySchema = t.Object(
  { IdleTimeout: t.Optional(t.Intersect([LongSchema, t.Unknown()])) },
  {
    description:
      'An auto-termination policy for an Amazon EMR cluster. An auto-termination policy defines the amount of idle time in seconds after which a cluster automatically terminates. For alternative cluster termination options, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-termination.html">Control cluster termination</a>.',
  },
)

export const GetAutoTerminationPolicyOutputSchema = t.Object({
  AutoTerminationPolicy: t.Optional(t.Intersect([AutoTerminationPolicySchema, t.Unknown()])),
})

export const GetAutoTerminationPolicyInputSchema = t.Object(
  { ClusterId: t.Intersect([ClusterIdSchema, t.Unknown()]) },
  { title: 'GetAutoTerminationPolicyInput' },
)

export const PortSchema = t.Integer({ minimum: -1, maximum: 65535 })

export const PortRangeSchema = t.Object(
  {
    MinRange: t.Intersect([PortSchema, t.Unknown()]),
    MaxRange: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
  },
  {
    description:
      'A list of port ranges that are permitted to allow inbound traffic from all public IP addresses. To specify a single port, use the same value for <code>MinRange</code> and <code>MaxRange</code>.',
  },
)

export const PortRangesSchema = t.Array(PortRangeSchema)

export const BlockPublicAccessConfigurationSchema = t.Object(
  {
    BlockPublicSecurityGroupRules: t.Intersect([BooleanSchema, t.Unknown()]),
    PermittedPublicSecurityGroupRuleRanges: t.Optional(
      t.Intersect([PortRangesSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "A configuration for Amazon EMR block public access. When <code>BlockPublicSecurityGroupRules</code> is set to <code>true</code>, Amazon EMR prevents cluster creation if one of the cluster's security groups has a rule that allows inbound traffic from 0.0.0.0/0 or ::/0 on a port, unless the port is specified as an exception using <code>PermittedPublicSecurityGroupRuleRanges</code>.",
  },
)

export const BlockPublicAccessConfigurationMetadataSchema = t.Object(
  {
    CreationDateTime: t.Intersect([DateSchema, t.Unknown()]),
    CreatedByArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
  },
  {
    description:
      'Properties that describe the Amazon Web Services principal that created the <code>BlockPublicAccessConfiguration</code> using the <code>PutBlockPublicAccessConfiguration</code> action as well as the date and time that the configuration was created. Each time a configuration for block public access is updated, Amazon EMR updates this metadata.',
  },
)

export const GetBlockPublicAccessConfigurationOutputSchema = t.Object({
  BlockPublicAccessConfiguration: t.Intersect([BlockPublicAccessConfigurationSchema, t.Unknown()]),
  BlockPublicAccessConfigurationMetadata: t.Intersect([
    BlockPublicAccessConfigurationMetadataSchema,
    t.Unknown(),
  ]),
})

export const GetBlockPublicAccessConfigurationInputSchema = t.Object(
  {},
  { title: 'GetBlockPublicAccessConfigurationInput' },
)

export const UsernamePasswordSchema = t.Object(
  {
    Username: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    Password: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
  },
  { description: 'The username and password that you use to connect to cluster endpoints.' },
)

export const CredentialsSchema = t.Object(
  { UsernamePassword: t.Optional(t.Intersect([UsernamePasswordSchema, t.Unknown()])) },
  {
    description:
      'The credentials that you can use to connect to cluster endpoints. Credentials consist of a username and a password.',
  },
)

export const GetClusterSessionCredentialsOutputSchema = t.Object({
  Credentials: t.Optional(t.Intersect([CredentialsSchema, t.Unknown()])),
  ExpiresAt: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
})

export const GetClusterSessionCredentialsInputSchema = t.Object(
  {
    ClusterId: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
    ExecutionRoleArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
  },
  { title: 'GetClusterSessionCredentialsInput' },
)

export const ComputeLimitsUnitTypeSchema = t.UnionEnum(
  ['InstanceFleetUnits', 'Instances', 'VCPU'],
  { default: undefined },
)

export const ComputeLimitsSchema = t.Object(
  {
    UnitType: t.Intersect([ComputeLimitsUnitTypeSchema, t.Unknown()]),
    MinimumCapacityUnits: t.Intersect([IntegerSchema, t.Unknown()]),
    MaximumCapacityUnits: t.Intersect([IntegerSchema, t.Unknown()]),
    MaximumOnDemandCapacityUnits: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MaximumCoreCapacityUnits: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      ' The EC2 unit limits for a managed scaling policy. The managed scaling activity of a cluster can not be above or below these limits. The limit only applies to the core and task nodes. The master node cannot be scaled after initial configuration. ',
  },
)

export const ManagedScalingPolicySchema = t.Object(
  { ComputeLimits: t.Optional(t.Intersect([ComputeLimitsSchema, t.Unknown()])) },
  {
    description:
      ' Managed scaling policy for an Amazon EMR cluster. The policy specifies the limits for resources that can be added or terminated from a cluster. The policy only applies to the core and task nodes. The master node cannot be scaled after initial configuration. ',
  },
)

export const GetManagedScalingPolicyOutputSchema = t.Object({
  ManagedScalingPolicy: t.Optional(t.Intersect([ManagedScalingPolicySchema, t.Unknown()])),
})

export const GetManagedScalingPolicyInputSchema = t.Object(
  { ClusterId: t.Intersect([ClusterIdSchema, t.Unknown()]) },
  { title: 'GetManagedScalingPolicyInput' },
)

export const SessionMappingDetailSchema = t.Object(
  {
    StudioId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    IdentityId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    IdentityName: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    IdentityType: t.Optional(t.Intersect([IdentityTypeSchema, t.Unknown()])),
    SessionPolicyArn: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      'Details for an Amazon EMR Studio session mapping including creation time, user or group ID, Studio ID, and so on.',
  },
)

export const GetStudioSessionMappingOutputSchema = t.Object({
  SessionMapping: t.Optional(t.Intersect([SessionMappingDetailSchema, t.Unknown()])),
})

export const GetStudioSessionMappingInputSchema = t.Object(
  {
    StudioId: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
    IdentityId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    IdentityName: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    IdentityType: t.Intersect([IdentityTypeSchema, t.Unknown()]),
  },
  { title: 'GetStudioSessionMappingInput' },
)

export const CommandSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ScriptPath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Args: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { description: 'An entity describing an executable that runs on a cluster.' },
)

export const CommandListSchema = t.Array(CommandSchema)

export const MarkerSchema = t.String()

export const ListBootstrapActionsOutputSchema = t.Object(
  {
    BootstrapActions: t.Optional(t.Intersect([CommandListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  { description: 'This output contains the bootstrap actions detail.' },
)

export const ListBootstrapActionsInputSchema = t.Object(
  {
    ClusterId: t.Intersect([ClusterIdSchema, t.Unknown()]),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  {
    title: 'ListBootstrapActionsInput',
    description: 'This input determines which bootstrap actions to retrieve.',
  },
)

export const ClusterSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ClusterIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ClusterStatusSchema, t.Unknown()])),
    NormalizedInstanceHours: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ClusterArn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    OutpostArn: t.Optional(t.Intersect([OptionalArnTypeSchema, t.Unknown()])),
  },
  { description: 'The summary description of the cluster.' },
)

export const ClusterSummaryListSchema = t.Array(ClusterSummarySchema)

export const ListClustersOutputSchema = t.Object(
  {
    Clusters: t.Optional(t.Intersect([ClusterSummaryListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  {
    description:
      'This contains a ClusterSummaryList with the cluster details; for example, the cluster IDs, names, and status.',
  },
)

export const ClusterStateListSchema = t.Array(ClusterStateSchema)

export const ListClustersInputSchema = t.Object(
  {
    CreatedAfter: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    CreatedBefore: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    ClusterStates: t.Optional(t.Intersect([ClusterStateListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  {
    title: 'ListClustersInput',
    description:
      'This input determines how the ListClusters action filters the list of clusters that it returns.',
  },
)

export const InstanceFleetStateSchema = t.UnionEnum(
  [
    'PROVISIONING',
    'BOOTSTRAPPING',
    'RUNNING',
    'RESIZING',
    'SUSPENDED',
    'TERMINATING',
    'TERMINATED',
  ],
  { default: undefined },
)

export const InstanceFleetStateChangeReasonCodeSchema = t.UnionEnum(
  ['INTERNAL_ERROR', 'VALIDATION_ERROR', 'INSTANCE_FAILURE', 'CLUSTER_TERMINATED'],
  { default: undefined },
)

export const InstanceFleetStateChangeReasonSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([InstanceFleetStateChangeReasonCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Provides status change reason details for the instance fleet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  },
)

export const InstanceFleetTimelineSchema = t.Object(
  {
    CreationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    ReadyDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    EndDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Provides historical timestamps for the instance fleet, including the time of creation, the time it became ready to run jobs, and the time of termination.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  },
)

export const InstanceFleetStatusSchema = t.Object(
  {
    State: t.Optional(t.Intersect([InstanceFleetStateSchema, t.Unknown()])),
    StateChangeReason: t.Optional(t.Intersect([InstanceFleetStateChangeReasonSchema, t.Unknown()])),
    Timeline: t.Optional(t.Intersect([InstanceFleetTimelineSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The status of the instance fleet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  },
)

export const EbsBlockDeviceSchema = t.Object(
  {
    VolumeSpecification: t.Optional(t.Intersect([VolumeSpecificationSchema, t.Unknown()])),
    Device: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description: 'Configuration of requested EBS block device associated with the instance group.',
  },
)

export const EbsBlockDeviceListSchema = t.Array(EbsBlockDeviceSchema)

export const InstanceTypeSpecificationSchema = t.Object(
  {
    InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    WeightedCapacity: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    BidPrice: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    BidPriceAsPercentageOfOnDemandPrice: t.Optional(
      t.Intersect([NonNegativeDoubleSchema, t.Unknown()]),
    ),
    Configurations: t.Optional(t.Intersect([ConfigurationListSchema, t.Unknown()])),
    EbsBlockDevices: t.Optional(t.Intersect([EbsBlockDeviceListSchema, t.Unknown()])),
    EbsOptimized: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    CustomAmiId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
  },
  {
    description:
      '<p>The configuration specification for each instance type in an instance fleet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  },
)

export const InstanceTypeSpecificationListSchema = t.Array(InstanceTypeSpecificationSchema)

export const InstanceFleetSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([InstanceFleetIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    Status: t.Optional(t.Intersect([InstanceFleetStatusSchema, t.Unknown()])),
    InstanceFleetType: t.Optional(t.Intersect([InstanceFleetTypeSchema, t.Unknown()])),
    TargetOnDemandCapacity: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    TargetSpotCapacity: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    ProvisionedOnDemandCapacity: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    ProvisionedSpotCapacity: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    InstanceTypeSpecifications: t.Optional(
      t.Intersect([InstanceTypeSpecificationListSchema, t.Unknown()]),
    ),
    LaunchSpecifications: t.Optional(
      t.Intersect([InstanceFleetProvisioningSpecificationsSchema, t.Unknown()]),
    ),
    ResizeSpecifications: t.Optional(
      t.Intersect([InstanceFleetResizingSpecificationsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>Describes an instance fleet, which is a group of EC2 instances that host a particular node type (master, core, or task) in an Amazon EMR cluster. Instance fleets can consist of a mix of instance types and On-Demand and Spot Instances, which are provisioned to meet a defined target capacity. </p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  },
)

export const InstanceFleetListSchema = t.Array(InstanceFleetSchema)

export const ListInstanceFleetsOutputSchema = t.Object({
  InstanceFleets: t.Optional(t.Intersect([InstanceFleetListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
})

export const ListInstanceFleetsInputSchema = t.Object(
  {
    ClusterId: t.Intersect([ClusterIdSchema, t.Unknown()]),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  { title: 'ListInstanceFleetsInput' },
)

export const InstanceGroupIdSchema = t.String()

export const InstanceGroupTypeSchema = t.UnionEnum(['MASTER', 'CORE', 'TASK'], {
  default: undefined,
})

export const InstanceGroupStateChangeReasonCodeSchema = t.UnionEnum(
  ['INTERNAL_ERROR', 'VALIDATION_ERROR', 'INSTANCE_FAILURE', 'CLUSTER_TERMINATED'],
  { default: undefined },
)

export const InstanceGroupStateChangeReasonSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([InstanceGroupStateChangeReasonCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The status change reason details for the instance group.' },
)

export const InstanceGroupTimelineSchema = t.Object(
  {
    CreationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    ReadyDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    EndDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'The timeline of the instance group lifecycle.' },
)

export const InstanceGroupStatusSchema = t.Object(
  {
    State: t.Optional(t.Intersect([InstanceGroupStateSchema, t.Unknown()])),
    StateChangeReason: t.Optional(t.Intersect([InstanceGroupStateChangeReasonSchema, t.Unknown()])),
    Timeline: t.Optional(t.Intersect([InstanceGroupTimelineSchema, t.Unknown()])),
  },
  { description: 'The details of the instance group status.' },
)

export const InstanceIdSchema = t.String()

export const EC2InstanceIdsListSchema = t.Array(InstanceIdSchema)

export const InstanceResizePolicySchema = t.Object(
  {
    InstancesToTerminate: t.Optional(t.Intersect([EC2InstanceIdsListSchema, t.Unknown()])),
    InstancesToProtect: t.Optional(t.Intersect([EC2InstanceIdsListSchema, t.Unknown()])),
    InstanceTerminationTimeout: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Custom policy for requesting termination protection or termination of specific instances when shrinking an instance group.',
  },
)

export const ShrinkPolicySchema = t.Object(
  {
    DecommissionTimeout: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    InstanceResizePolicy: t.Optional(t.Intersect([InstanceResizePolicySchema, t.Unknown()])),
  },
  {
    description:
      'Policy for customizing shrink operations. Allows configuration of decommissioning timeout and targeted instance shrinking.',
  },
)

export const AutoScalingPolicyStateSchema = t.UnionEnum(
  ['PENDING', 'ATTACHING', 'ATTACHED', 'DETACHING', 'DETACHED', 'FAILED'],
  { default: undefined },
)

export const AutoScalingPolicyStateChangeReasonCodeSchema = t.UnionEnum(
  ['USER_REQUEST', 'PROVISION_FAILURE', 'CLEANUP_FAILURE'],
  { default: undefined },
)

export const AutoScalingPolicyStateChangeReasonSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([AutoScalingPolicyStateChangeReasonCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The reason for an <a>AutoScalingPolicyStatus</a> change.' },
)

export const AutoScalingPolicyStatusSchema = t.Object(
  {
    State: t.Optional(t.Intersect([AutoScalingPolicyStateSchema, t.Unknown()])),
    StateChangeReason: t.Optional(
      t.Intersect([AutoScalingPolicyStateChangeReasonSchema, t.Unknown()]),
    ),
  },
  { description: 'The status of an automatic scaling policy. ' },
)

export const AutoScalingPolicyDescriptionSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([AutoScalingPolicyStatusSchema, t.Unknown()])),
    Constraints: t.Optional(t.Intersect([ScalingConstraintsSchema, t.Unknown()])),
    Rules: t.Optional(t.Intersect([ScalingRuleListSchema, t.Unknown()])),
  },
  {
    description:
      'An automatic scaling policy for a core instance group or task instance group in an Amazon EMR cluster. The automatic scaling policy defines how an instance group dynamically adds and terminates EC2 instances in response to the value of a CloudWatch metric. See <a>PutAutoScalingPolicy</a>.',
  },
)

export const InstanceGroupSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([InstanceGroupIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Market: t.Optional(t.Intersect([MarketTypeSchema, t.Unknown()])),
    InstanceGroupType: t.Optional(t.Intersect([InstanceGroupTypeSchema, t.Unknown()])),
    BidPrice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    RequestedInstanceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RunningInstanceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([InstanceGroupStatusSchema, t.Unknown()])),
    Configurations: t.Optional(t.Intersect([ConfigurationListSchema, t.Unknown()])),
    ConfigurationsVersion: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    LastSuccessfullyAppliedConfigurations: t.Optional(
      t.Intersect([ConfigurationListSchema, t.Unknown()]),
    ),
    LastSuccessfullyAppliedConfigurationsVersion: t.Optional(
      t.Intersect([LongSchema, t.Unknown()]),
    ),
    EbsBlockDevices: t.Optional(t.Intersect([EbsBlockDeviceListSchema, t.Unknown()])),
    EbsOptimized: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    ShrinkPolicy: t.Optional(t.Intersect([ShrinkPolicySchema, t.Unknown()])),
    AutoScalingPolicy: t.Optional(t.Intersect([AutoScalingPolicyDescriptionSchema, t.Unknown()])),
    CustomAmiId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
  },
  {
    description:
      'This entity represents an instance group, which is a group of instances that have common purpose. For example, CORE instance group is used for HDFS.',
  },
)

export const InstanceGroupListSchema = t.Array(InstanceGroupSchema)

export const ListInstanceGroupsOutputSchema = t.Object(
  {
    InstanceGroups: t.Optional(t.Intersect([InstanceGroupListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  { description: 'This input determines which instance groups to retrieve.' },
)

export const ListInstanceGroupsInputSchema = t.Object(
  {
    ClusterId: t.Intersect([ClusterIdSchema, t.Unknown()]),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  {
    title: 'ListInstanceGroupsInput',
    description: 'This input determines which instance groups to retrieve.',
  },
)

export const InstanceStateSchema = t.UnionEnum(
  ['AWAITING_FULFILLMENT', 'PROVISIONING', 'BOOTSTRAPPING', 'RUNNING', 'TERMINATED'],
  { default: undefined },
)

export const InstanceStateChangeReasonCodeSchema = t.UnionEnum(
  [
    'INTERNAL_ERROR',
    'VALIDATION_ERROR',
    'INSTANCE_FAILURE',
    'BOOTSTRAP_FAILURE',
    'CLUSTER_TERMINATED',
  ],
  { default: undefined },
)

export const InstanceStateChangeReasonSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([InstanceStateChangeReasonCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The details of the status change reason for the instance.' },
)

export const InstanceTimelineSchema = t.Object(
  {
    CreationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    ReadyDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    EndDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'The timeline of the instance lifecycle.' },
)

export const InstanceStatusSchema = t.Object(
  {
    State: t.Optional(t.Intersect([InstanceStateSchema, t.Unknown()])),
    StateChangeReason: t.Optional(t.Intersect([InstanceStateChangeReasonSchema, t.Unknown()])),
    Timeline: t.Optional(t.Intersect([InstanceTimelineSchema, t.Unknown()])),
  },
  { description: 'The instance status details.' },
)

export const EbsVolumeSchema = t.Object(
  {
    Device: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VolumeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: "EBS block device that's attached to an EC2 instance." },
)

export const EbsVolumeListSchema = t.Array(EbsVolumeSchema)

export const InstanceSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    Ec2InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    PublicDnsName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PublicIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateDnsName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([InstanceStatusSchema, t.Unknown()])),
    InstanceGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceFleetId: t.Optional(t.Intersect([InstanceFleetIdSchema, t.Unknown()])),
    Market: t.Optional(t.Intersect([MarketTypeSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    EbsVolumes: t.Optional(t.Intersect([EbsVolumeListSchema, t.Unknown()])),
  },
  { description: 'Represents an EC2 instance provisioned as part of cluster.' },
)

export const InstanceListSchema = t.Array(InstanceSchema)

export const ListInstancesOutputSchema = t.Object(
  {
    Instances: t.Optional(t.Intersect([InstanceListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  { description: 'This output contains the list of instances.' },
)

export const InstanceGroupTypeListSchema = t.Array(InstanceGroupTypeSchema)

export const InstanceStateListSchema = t.Array(InstanceStateSchema)

export const ListInstancesInputSchema = t.Object(
  {
    ClusterId: t.Intersect([ClusterIdSchema, t.Unknown()]),
    InstanceGroupId: t.Optional(t.Intersect([InstanceGroupIdSchema, t.Unknown()])),
    InstanceGroupTypes: t.Optional(t.Intersect([InstanceGroupTypeListSchema, t.Unknown()])),
    InstanceFleetId: t.Optional(t.Intersect([InstanceFleetIdSchema, t.Unknown()])),
    InstanceFleetType: t.Optional(t.Intersect([InstanceFleetTypeSchema, t.Unknown()])),
    InstanceStates: t.Optional(t.Intersect([InstanceStateListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  { title: 'ListInstancesInput', description: 'This input determines which instances to list.' },
)

export const NotebookExecutionSummarySchema = t.Object(
  {
    NotebookExecutionId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    EditorId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    NotebookExecutionName: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NotebookExecutionStatusSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      'Details for a notebook execution. The details include information such as the unique ID and status of the notebook execution.',
  },
)

export const NotebookExecutionSummaryListSchema = t.Array(NotebookExecutionSummarySchema)

export const ListNotebookExecutionsOutputSchema = t.Object({
  NotebookExecutions: t.Optional(t.Intersect([NotebookExecutionSummaryListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
})

export const ListNotebookExecutionsInputSchema = t.Object(
  {
    EditorId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NotebookExecutionStatusSchema, t.Unknown()])),
    From: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    To: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  { title: 'ListNotebookExecutionsInput' },
)

export const ListReleaseLabelsOutputSchema = t.Object({
  ReleaseLabels: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ReleaseLabelFilterSchema = t.Object(
  {
    Prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Application: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The release label filters by application or version prefix.' },
)

export const ListReleaseLabelsInputSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([ReleaseLabelFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsNumberSchema, t.Unknown()])),
  },
  { title: 'ListReleaseLabelsInput' },
)

export const SecurityConfigurationSummarySchema = t.Object(
  {
    Name: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    CreationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'The creation date and time, and name, of a security configuration.' },
)

export const SecurityConfigurationListSchema = t.Array(SecurityConfigurationSummarySchema)

export const ListSecurityConfigurationsOutputSchema = t.Object({
  SecurityConfigurations: t.Optional(t.Intersect([SecurityConfigurationListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
})

export const ListSecurityConfigurationsInputSchema = t.Object(
  { Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])) },
  { title: 'ListSecurityConfigurationsInput' },
)

export const StepSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([StepIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Config: t.Optional(t.Intersect([HadoopStepConfigSchema, t.Unknown()])),
    ActionOnFailure: t.Optional(t.Intersect([ActionOnFailureSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StepStatusSchema, t.Unknown()])),
  },
  { description: 'The summary of the cluster step.' },
)

export const StepSummaryListSchema = t.Array(StepSummarySchema)

export const ListStepsOutputSchema = t.Object(
  {
    Steps: t.Optional(t.Intersect([StepSummaryListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  {
    description:
      'This output contains the list of steps returned in reverse order. This means that the last step is the first element in the list.',
  },
)

export const StepStateListSchema = t.Array(StepStateSchema)

export const ListStepsInputSchema = t.Object(
  {
    ClusterId: t.Intersect([ClusterIdSchema, t.Unknown()]),
    StepStates: t.Optional(t.Intersect([StepStateListSchema, t.Unknown()])),
    StepIds: t.Optional(t.Intersect([XmlStringListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  { title: 'ListStepsInput', description: 'This input determines which steps to list.' },
)

export const SessionMappingSummarySchema = t.Object(
  {
    StudioId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    IdentityId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    IdentityName: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    IdentityType: t.Optional(t.Intersect([IdentityTypeSchema, t.Unknown()])),
    SessionPolicyArn: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      'Details for an Amazon EMR Studio session mapping. The details do not include the time the session mapping was last modified.',
  },
)

export const SessionMappingSummaryListSchema = t.Array(SessionMappingSummarySchema)

export const ListStudioSessionMappingsOutputSchema = t.Object({
  SessionMappings: t.Optional(t.Intersect([SessionMappingSummaryListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
})

export const ListStudioSessionMappingsInputSchema = t.Object(
  {
    StudioId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    IdentityType: t.Optional(t.Intersect([IdentityTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  { title: 'ListStudioSessionMappingsInput' },
)

export const StudioSummarySchema = t.Object(
  {
    StudioId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    Name: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    Description: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    Url: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    AuthMode: t.Optional(t.Intersect([AuthModeSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      'Details for an Amazon EMR Studio, including ID, Name, VPC, and Description. The details do not include subnets, IAM roles, security groups, or tags associated with the Studio.',
  },
)

export const StudioSummaryListSchema = t.Array(StudioSummarySchema)

export const ListStudiosOutputSchema = t.Object({
  Studios: t.Optional(t.Intersect([StudioSummaryListSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
})

export const ListStudiosInputSchema = t.Object(
  { Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])) },
  { title: 'ListStudiosInput' },
)

export const ModifyClusterOutputSchema = t.Object({
  StepConcurrencyLevel: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
})

export const ModifyClusterInputSchema = t.Object(
  {
    ClusterId: t.Intersect([StringSchema, t.Unknown()]),
    StepConcurrencyLevel: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { title: 'ModifyClusterInput' },
)

export const InstanceFleetModifyConfigSchema = t.Object(
  {
    InstanceFleetId: t.Intersect([InstanceFleetIdSchema, t.Unknown()]),
    TargetOnDemandCapacity: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    TargetSpotCapacity: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    ResizeSpecifications: t.Optional(
      t.Intersect([InstanceFleetResizingSpecificationsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>Configuration parameters for an instance fleet modification request.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  },
)

export const ModifyInstanceFleetInputSchema = t.Object(
  {
    ClusterId: t.Intersect([ClusterIdSchema, t.Unknown()]),
    InstanceFleet: t.Intersect([InstanceFleetModifyConfigSchema, t.Unknown()]),
  },
  { title: 'ModifyInstanceFleetInput' },
)

export const EC2InstanceIdsToTerminateListSchema = t.Array(InstanceIdSchema)

export const ReconfigurationTypeSchema = t.UnionEnum(['OVERWRITE', 'MERGE'], { default: undefined })

export const InstanceGroupModifyConfigSchema = t.Object(
  {
    InstanceGroupId: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
    InstanceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EC2InstanceIdsToTerminate: t.Optional(
      t.Intersect([EC2InstanceIdsToTerminateListSchema, t.Unknown()]),
    ),
    ShrinkPolicy: t.Optional(t.Intersect([ShrinkPolicySchema, t.Unknown()])),
    ReconfigurationType: t.Optional(t.Intersect([ReconfigurationTypeSchema, t.Unknown()])),
    Configurations: t.Optional(t.Intersect([ConfigurationListSchema, t.Unknown()])),
  },
  { description: 'Modify the size or configurations of an instance group.' },
)

export const InstanceGroupModifyConfigListSchema = t.Array(InstanceGroupModifyConfigSchema)

export const ModifyInstanceGroupsInputSchema = t.Object(
  {
    ClusterId: t.Optional(t.Intersect([ClusterIdSchema, t.Unknown()])),
    InstanceGroups: t.Optional(t.Intersect([InstanceGroupModifyConfigListSchema, t.Unknown()])),
  },
  { title: 'ModifyInstanceGroupsInput', description: 'Change the size of some instance groups.' },
)

export const PutAutoScalingPolicyOutputSchema = t.Object({
  ClusterId: t.Optional(t.Intersect([ClusterIdSchema, t.Unknown()])),
  InstanceGroupId: t.Optional(t.Intersect([InstanceGroupIdSchema, t.Unknown()])),
  AutoScalingPolicy: t.Optional(t.Intersect([AutoScalingPolicyDescriptionSchema, t.Unknown()])),
  ClusterArn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
})

export const PutAutoScalingPolicyInputSchema = t.Object(
  {
    ClusterId: t.Intersect([ClusterIdSchema, t.Unknown()]),
    InstanceGroupId: t.Intersect([InstanceGroupIdSchema, t.Unknown()]),
    AutoScalingPolicy: t.Intersect([AutoScalingPolicySchema, t.Unknown()]),
  },
  { title: 'PutAutoScalingPolicyInput' },
)

export const PutAutoTerminationPolicyOutputSchema = t.Object({})

export const PutAutoTerminationPolicyInputSchema = t.Object(
  {
    ClusterId: t.Intersect([ClusterIdSchema, t.Unknown()]),
    AutoTerminationPolicy: t.Optional(t.Intersect([AutoTerminationPolicySchema, t.Unknown()])),
  },
  { title: 'PutAutoTerminationPolicyInput' },
)

export const PutBlockPublicAccessConfigurationOutputSchema = t.Object({})

export const PutBlockPublicAccessConfigurationInputSchema = t.Object(
  {
    BlockPublicAccessConfiguration: t.Intersect([
      BlockPublicAccessConfigurationSchema,
      t.Unknown(),
    ]),
  },
  { title: 'PutBlockPublicAccessConfigurationInput' },
)

export const PutManagedScalingPolicyOutputSchema = t.Object({})

export const PutManagedScalingPolicyInputSchema = t.Object(
  {
    ClusterId: t.Intersect([ClusterIdSchema, t.Unknown()]),
    ManagedScalingPolicy: t.Intersect([ManagedScalingPolicySchema, t.Unknown()]),
  },
  { title: 'PutManagedScalingPolicyInput' },
)

export const RemoveAutoScalingPolicyOutputSchema = t.Object({})

export const RemoveAutoScalingPolicyInputSchema = t.Object(
  {
    ClusterId: t.Intersect([ClusterIdSchema, t.Unknown()]),
    InstanceGroupId: t.Intersect([InstanceGroupIdSchema, t.Unknown()]),
  },
  { title: 'RemoveAutoScalingPolicyInput' },
)

export const RemoveAutoTerminationPolicyOutputSchema = t.Object({})

export const RemoveAutoTerminationPolicyInputSchema = t.Object(
  { ClusterId: t.Intersect([ClusterIdSchema, t.Unknown()]) },
  { title: 'RemoveAutoTerminationPolicyInput' },
)

export const RemoveManagedScalingPolicyOutputSchema = t.Object({})

export const RemoveManagedScalingPolicyInputSchema = t.Object(
  { ClusterId: t.Intersect([ClusterIdSchema, t.Unknown()]) },
  { title: 'RemoveManagedScalingPolicyInput' },
)

export const RemoveTagsOutputSchema = t.Object(
  {},
  { description: 'This output indicates the result of removing tags from the resource.' },
)

export const RemoveTagsInputSchema = t.Object(
  {
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    TagKeys: t.Intersect([StringListSchema, t.Unknown()]),
  },
  {
    title: 'RemoveTagsInput',
    description: 'This input identifies an Amazon EMR resource and a list of tags to remove.',
  },
)

export const RunJobFlowOutputSchema = t.Object(
  {
    JobFlowId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    ClusterArn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
  },
  { description: ' The result of the <a>RunJobFlow</a> operation. ' },
)

export const InstanceFleetConfigListSchema = t.Array(InstanceFleetConfigSchema)

export const SecurityGroupsListSchema = t.Array(XmlStringMaxLen256Schema)

export const JobFlowInstancesConfigSchema = t.Object(
  {
    MasterInstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    SlaveInstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    InstanceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    InstanceGroups: t.Optional(t.Intersect([InstanceGroupConfigListSchema, t.Unknown()])),
    InstanceFleets: t.Optional(t.Intersect([InstanceFleetConfigListSchema, t.Unknown()])),
    Ec2KeyName: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    Placement: t.Optional(t.Intersect([PlacementTypeSchema, t.Unknown()])),
    KeepJobFlowAliveWhenNoSteps: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TerminationProtected: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    HadoopVersion: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    Ec2SubnetId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    Ec2SubnetIds: t.Optional(t.Intersect([XmlStringMaxLen256ListSchema, t.Unknown()])),
    EmrManagedMasterSecurityGroup: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    EmrManagedSlaveSecurityGroup: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    ServiceAccessSecurityGroup: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    AdditionalMasterSecurityGroups: t.Optional(
      t.Intersect([SecurityGroupsListSchema, t.Unknown()]),
    ),
    AdditionalSlaveSecurityGroups: t.Optional(t.Intersect([SecurityGroupsListSchema, t.Unknown()])),
  },
  {
    description:
      "A description of the Amazon EC2 instance on which the cluster (job flow) runs. A valid JobFlowInstancesConfig must contain either InstanceGroups or InstanceFleets. They cannot be used together. You may also have MasterInstanceType, SlaveInstanceType, and InstanceCount (all three must be present), but we don't recommend this configuration.",
  },
)

export const BootstrapActionConfigListSchema = t.Array(BootstrapActionConfigSchema)

export const SupportedProductConfigSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    Args: t.Optional(t.Intersect([XmlStringListSchema, t.Unknown()])),
  },
  {
    description:
      'The list of supported product configurations that allow user-supplied arguments. EMR accepts these arguments and forwards them to the corresponding installation script as bootstrap action arguments.',
  },
)

export const NewSupportedProductsListSchema = t.Array(SupportedProductConfigSchema)

export const RunJobFlowInputSchema = t.Object(
  {
    Name: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
    LogUri: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    LogEncryptionKmsKeyId: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    AdditionalInfo: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    AmiVersion: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    ReleaseLabel: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    Instances: t.Intersect([JobFlowInstancesConfigSchema, t.Unknown()]),
    Steps: t.Optional(t.Intersect([StepConfigListSchema, t.Unknown()])),
    BootstrapActions: t.Optional(t.Intersect([BootstrapActionConfigListSchema, t.Unknown()])),
    SupportedProducts: t.Optional(t.Intersect([SupportedProductsListSchema, t.Unknown()])),
    NewSupportedProducts: t.Optional(t.Intersect([NewSupportedProductsListSchema, t.Unknown()])),
    Applications: t.Optional(t.Intersect([ApplicationListSchema, t.Unknown()])),
    Configurations: t.Optional(t.Intersect([ConfigurationListSchema, t.Unknown()])),
    VisibleToAllUsers: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    JobFlowRole: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    ServiceRole: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    SecurityConfiguration: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    AutoScalingRole: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    ScaleDownBehavior: t.Optional(t.Intersect([ScaleDownBehaviorSchema, t.Unknown()])),
    CustomAmiId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    EbsRootVolumeSize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RepoUpgradeOnBoot: t.Optional(t.Intersect([RepoUpgradeOnBootSchema, t.Unknown()])),
    KerberosAttributes: t.Optional(t.Intersect([KerberosAttributesSchema, t.Unknown()])),
    StepConcurrencyLevel: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ManagedScalingPolicy: t.Optional(t.Intersect([ManagedScalingPolicySchema, t.Unknown()])),
    PlacementGroupConfigs: t.Optional(t.Intersect([PlacementGroupConfigListSchema, t.Unknown()])),
    AutoTerminationPolicy: t.Optional(AutoTerminationPolicySchema),
    OSReleaseLabel: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
  },
  { title: 'RunJobFlowInput', description: ' Input to the <a>RunJobFlow</a> operation. ' },
)

export const SetTerminationProtectionInputSchema = t.Object(
  {
    JobFlowIds: t.Intersect([XmlStringListSchema, t.Unknown()]),
    TerminationProtected: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  {
    title: 'SetTerminationProtectionInput',
    description: ' The input argument to the <a>TerminationProtection</a> operation. ',
  },
)

export const SetVisibleToAllUsersInputSchema = t.Object(
  {
    JobFlowIds: t.Intersect([XmlStringListSchema, t.Unknown()]),
    VisibleToAllUsers: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  {
    title: 'SetVisibleToAllUsersInput',
    description: 'The input to the SetVisibleToAllUsers action.',
  },
)

export const StartNotebookExecutionOutputSchema = t.Object({
  NotebookExecutionId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
})

export const StartNotebookExecutionInputSchema = t.Object(
  {
    EditorId: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
    RelativePath: t.Intersect([XmlStringSchema, t.Unknown()]),
    NotebookExecutionName: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    NotebookParams: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    ExecutionEngine: t.Intersect([ExecutionEngineConfigSchema, t.Unknown()]),
    ServiceRole: t.Intersect([XmlStringSchema, t.Unknown()]),
    NotebookInstanceSecurityGroupId: t.Optional(
      t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'StartNotebookExecutionInput' },
)

export const StopNotebookExecutionInputSchema = t.Object(
  { NotebookExecutionId: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]) },
  { title: 'StopNotebookExecutionInput' },
)

export const TerminateJobFlowsInputSchema = t.Object(
  { JobFlowIds: t.Intersect([XmlStringListSchema, t.Unknown()]) },
  {
    title: 'TerminateJobFlowsInput',
    description: ' Input to the <a>TerminateJobFlows</a> operation. ',
  },
)

export const UpdateStudioInputSchema = t.Object(
  {
    StudioId: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
    Name: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    Description: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    SubnetIds: t.Optional(t.Intersect([SubnetIdListSchema, t.Unknown()])),
    DefaultS3Location: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  { title: 'UpdateStudioInput' },
)

export const UpdateStudioSessionMappingInputSchema = t.Object(
  {
    StudioId: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
    IdentityId: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    IdentityName: t.Optional(t.Intersect([XmlStringMaxLen256Schema, t.Unknown()])),
    IdentityType: t.Intersect([IdentityTypeSchema, t.Unknown()]),
    SessionPolicyArn: t.Intersect([XmlStringMaxLen256Schema, t.Unknown()]),
  },
  { title: 'UpdateStudioSessionMappingInput' },
)
