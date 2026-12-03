import { t } from 'elysia'

export const XmlStringMaxLen19Schema = t.String({ minLength: 1, maxLength: 19 })

export const ResourceContentionFaultSchema = t.Unknown()

export const ServiceLinkedRoleFailureSchema = t.Unknown()

export const AttachLoadBalancerTargetGroupsResultTypeSchema = t.Object({})

export const XmlStringMaxLen511Schema = t.String({ minLength: 1, maxLength: 511 })

export const AttachLoadBalancersResultTypeSchema = t.Object({})

export const XmlStringMaxLen255Schema = t.String({ minLength: 1, maxLength: 255 })

export const AttachTrafficSourcesResultTypeSchema = t.Object({}, { example: {} })

export const TrafficSourceIdentifierSchema = t.Object(
  {
    Identifier: t.Intersect([XmlStringMaxLen511Schema, t.Unknown()]),
    Type: t.Optional(t.Intersect([XmlStringMaxLen511Schema, t.Unknown()])),
  },
  { description: 'Identifying information for a traffic source.' },
)

export const XmlStringMaxLen64Schema = t.String({ minLength: 1, maxLength: 64 })

export const XmlStringSchema = t.String()

export const FailedScheduledUpdateGroupActionRequestSchema = t.Object(
  {
    ScheduledActionName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    ErrorCode: t.Optional(t.Intersect([XmlStringMaxLen64Schema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  { description: 'Describes a scheduled action that could not be created, updated, or deleted.' },
)

export const FailedScheduledUpdateGroupActionRequestsSchema = t.Array(
  FailedScheduledUpdateGroupActionRequestSchema,
)

export const BatchDeleteScheduledActionAnswerSchema = t.Object({
  FailedScheduledActions: t.Optional(
    t.Intersect([FailedScheduledUpdateGroupActionRequestsSchema, t.Unknown()]),
  ),
})

export const BatchPutScheduledUpdateGroupActionAnswerSchema = t.Object({
  FailedScheduledUpdateGroupActions: t.Optional(
    t.Intersect([FailedScheduledUpdateGroupActionRequestsSchema, t.Unknown()]),
  ),
})

export const TimestampTypeSchema = t.Date()

export const AutoScalingGroupMinSizeSchema = t.Integer({ maximum: 9007199254740991 })

export const AutoScalingGroupMaxSizeSchema = t.Integer({ maximum: 9007199254740991 })

export const AutoScalingGroupDesiredCapacitySchema = t.Integer({ maximum: 9007199254740991 })

export const ScheduledUpdateGroupActionRequestSchema = t.Object(
  {
    ScheduledActionName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    StartTime: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    Recurrence: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    MinSize: t.Optional(t.Intersect([AutoScalingGroupMinSizeSchema, t.Unknown()])),
    MaxSize: t.Optional(t.Intersect([AutoScalingGroupMaxSizeSchema, t.Unknown()])),
    DesiredCapacity: t.Optional(t.Intersect([AutoScalingGroupDesiredCapacitySchema, t.Unknown()])),
    TimeZone: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
  },
  {
    description:
      'Describes information used for one or more scheduled scaling action updates in a <a>BatchPutScheduledUpdateGroupAction</a> operation.',
  },
)

export const AlreadyExistsFaultSchema = t.Unknown()

export const LimitExceededFaultSchema = t.Unknown()

export const CancelInstanceRefreshAnswerSchema = t.Object(
  { InstanceRefreshId: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])) },
  { example: { InstanceRefreshId: '08b91cf7-8fa6-48af-b6a6-d227f40f1b9b' } },
)

export const ActiveInstanceRefreshNotFoundFaultSchema = t.Unknown()

export const CompleteLifecycleActionAnswerSchema = t.Object({})

export const LaunchTemplateNameSchema = t.String({
  pattern: '[a-zA-Z0-9\\(\\)\\.\\-/_]+',
  minLength: 3,
  maxLength: 128,
})

export const LaunchTemplateSpecificationSchema = t.Object(
  {
    LaunchTemplateId: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    LaunchTemplateName: t.Optional(t.Intersect([LaunchTemplateNameSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
  },
  {
    description:
      'Describes the launch template and the version of the launch template that Amazon EC2 Auto Scaling uses to launch Amazon EC2 instances. For more information about launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchTemplates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
  },
)

export const XmlStringMaxLen32Schema = t.String({ minLength: 1, maxLength: 32 })

export const NullablePositiveIntegerSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const VCpuCountRequestSchema = t.Object(
  {
    Min: t.Intersect([NullablePositiveIntegerSchema, t.Unknown()]),
    Max: t.Optional(t.Intersect([NullablePositiveIntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the minimum and maximum for the <code>VCpuCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  },
)

export const MemoryMiBRequestSchema = t.Object(
  {
    Min: t.Intersect([NullablePositiveIntegerSchema, t.Unknown()]),
    Max: t.Optional(t.Intersect([NullablePositiveIntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the minimum and maximum for the <code>MemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  },
)

export const CpuManufacturerSchema = t.UnionEnum(['intel', 'amd', 'amazon-web-services'], {
  default: undefined,
})

export const CpuManufacturersSchema = t.Array(CpuManufacturerSchema)

export const NullablePositiveDoubleSchema = t.Number({ format: 'double', minimum: 0 })

export const MemoryGiBPerVCpuRequestSchema = t.Object(
  {
    Min: t.Optional(t.Intersect([NullablePositiveDoubleSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([NullablePositiveDoubleSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the minimum and maximum for the <code>MemoryGiBPerVCpu</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  },
)

export const ExcludedInstanceSchema = t.String({
  pattern: '[a-zA-Z0-9\\.\\*\\-]+',
  minLength: 1,
  maxLength: 30,
})

export const ExcludedInstanceTypesSchema = t.Array(ExcludedInstanceSchema, { maxItems: 400 })

export const InstanceGenerationSchema = t.UnionEnum(['current', 'previous'], { default: undefined })

export const InstanceGenerationsSchema = t.Array(InstanceGenerationSchema)

export const BareMetalSchema = t.UnionEnum(['included', 'excluded', 'required'], {
  default: undefined,
})

export const BurstablePerformanceSchema = t.UnionEnum(['included', 'excluded', 'required'], {
  default: undefined,
})

export const NullableBooleanSchema = t.Boolean()

export const NetworkInterfaceCountRequestSchema = t.Object(
  {
    Min: t.Optional(t.Intersect([NullablePositiveIntegerSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([NullablePositiveIntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the minimum and maximum for the <code>NetworkInterfaceCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  },
)

export const LocalStorageSchema = t.UnionEnum(['included', 'excluded', 'required'], {
  default: undefined,
})

export const LocalStorageTypeSchema = t.UnionEnum(['hdd', 'ssd'], { default: undefined })

export const LocalStorageTypesSchema = t.Array(LocalStorageTypeSchema)

export const TotalLocalStorageGBRequestSchema = t.Object(
  {
    Min: t.Optional(t.Intersect([NullablePositiveDoubleSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([NullablePositiveDoubleSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the minimum and maximum for the <code>TotalLocalStorageGB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  },
)

export const BaselineEbsBandwidthMbpsRequestSchema = t.Object(
  {
    Min: t.Optional(t.Intersect([NullablePositiveIntegerSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([NullablePositiveIntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the minimum and maximum for the <code>BaselineEbsBandwidthMbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  },
)

export const AcceleratorTypeSchema = t.UnionEnum(['gpu', 'fpga', 'inference'], {
  default: undefined,
})

export const AcceleratorTypesSchema = t.Array(AcceleratorTypeSchema)

export const AcceleratorCountRequestSchema = t.Object(
  {
    Min: t.Optional(t.Intersect([NullablePositiveIntegerSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([NullablePositiveIntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the minimum and maximum for the <code>AcceleratorCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  },
)

export const AcceleratorManufacturerSchema = t.UnionEnum(
  ['nvidia', 'amd', 'amazon-web-services', 'xilinx'],
  { default: undefined },
)

export const AcceleratorManufacturersSchema = t.Array(AcceleratorManufacturerSchema)

export const AcceleratorNameSchema = t.UnionEnum(
  ['a100', 'v100', 'k80', 't4', 'm60', 'radeon-pro-v520', 'vu9p'],
  { default: undefined },
)

export const AcceleratorNamesSchema = t.Array(AcceleratorNameSchema)

export const AcceleratorTotalMemoryMiBRequestSchema = t.Object(
  {
    Min: t.Optional(t.Intersect([NullablePositiveIntegerSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([NullablePositiveIntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the minimum and maximum for the <code>AcceleratorTotalMemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  },
)

export const NetworkBandwidthGbpsRequestSchema = t.Object(
  {
    Min: t.Optional(t.Intersect([NullablePositiveDoubleSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([NullablePositiveDoubleSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Specifies the minimum and maximum for the <code>NetworkBandwidthGbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.</p> <note> <p>Setting the minimum bandwidth does not guarantee that your instance will achieve the minimum bandwidth. Amazon EC2 will identify instance types that support the specified minimum bandwidth, but the actual bandwidth of your instance might go below the specified minimum at times. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html#available-instance-bandwidth">Available instance bandwidth</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
  },
)

export const AllowedInstanceTypeSchema = t.String({
  pattern: '[a-zA-Z0-9\\.\\*\\-]+',
  minLength: 1,
  maxLength: 30,
})

export const AllowedInstanceTypesSchema = t.Array(AllowedInstanceTypeSchema, { maxItems: 400 })

export const InstanceRequirementsSchema = t.Object(
  {
    VCpuCount: t.Intersect([VCpuCountRequestSchema, t.Unknown()]),
    MemoryMiB: t.Intersect([MemoryMiBRequestSchema, t.Unknown()]),
    CpuManufacturers: t.Optional(t.Intersect([CpuManufacturersSchema, t.Unknown()])),
    MemoryGiBPerVCpu: t.Optional(t.Intersect([MemoryGiBPerVCpuRequestSchema, t.Unknown()])),
    ExcludedInstanceTypes: t.Optional(t.Intersect([ExcludedInstanceTypesSchema, t.Unknown()])),
    InstanceGenerations: t.Optional(t.Intersect([InstanceGenerationsSchema, t.Unknown()])),
    SpotMaxPricePercentageOverLowestPrice: t.Optional(
      t.Intersect([NullablePositiveIntegerSchema, t.Unknown()]),
    ),
    OnDemandMaxPricePercentageOverLowestPrice: t.Optional(
      t.Intersect([NullablePositiveIntegerSchema, t.Unknown()]),
    ),
    BareMetal: t.Optional(t.Intersect([BareMetalSchema, t.Unknown()])),
    BurstablePerformance: t.Optional(t.Intersect([BurstablePerformanceSchema, t.Unknown()])),
    RequireHibernateSupport: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    NetworkInterfaceCount: t.Optional(
      t.Intersect([NetworkInterfaceCountRequestSchema, t.Unknown()]),
    ),
    LocalStorage: t.Optional(t.Intersect([LocalStorageSchema, t.Unknown()])),
    LocalStorageTypes: t.Optional(t.Intersect([LocalStorageTypesSchema, t.Unknown()])),
    TotalLocalStorageGB: t.Optional(t.Intersect([TotalLocalStorageGBRequestSchema, t.Unknown()])),
    BaselineEbsBandwidthMbps: t.Optional(
      t.Intersect([BaselineEbsBandwidthMbpsRequestSchema, t.Unknown()]),
    ),
    AcceleratorTypes: t.Optional(t.Intersect([AcceleratorTypesSchema, t.Unknown()])),
    AcceleratorCount: t.Optional(t.Intersect([AcceleratorCountRequestSchema, t.Unknown()])),
    AcceleratorManufacturers: t.Optional(
      t.Intersect([AcceleratorManufacturersSchema, t.Unknown()]),
    ),
    AcceleratorNames: t.Optional(t.Intersect([AcceleratorNamesSchema, t.Unknown()])),
    AcceleratorTotalMemoryMiB: t.Optional(
      t.Intersect([AcceleratorTotalMemoryMiBRequestSchema, t.Unknown()]),
    ),
    NetworkBandwidthGbps: t.Optional(t.Intersect([NetworkBandwidthGbpsRequestSchema, t.Unknown()])),
    AllowedInstanceTypes: t.Optional(t.Intersect([AllowedInstanceTypesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The attributes for the instance types for a mixed instances policy. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>When you specify multiple attributes, you get instance types that satisfy all of the specified attributes. If you specify multiple values for an attribute, you get instance types that satisfy any of the specified values.</p> <p>To limit the list of instance types from which Amazon EC2 Auto Scaling can identify matching instance types, you can use one of the following parameters, but not both in the same request:</p> <ul> <li> <p> <code>AllowedInstanceTypes</code> - The instance types to include in the list. All other instance types are ignored, even if they match your specified attributes.</p> </li> <li> <p> <code>ExcludedInstanceTypes</code> - The instance types to exclude from the list, even if they match your specified attributes.</p> </li> </ul> <note> <p>You must specify <code>VCpuCount</code> and <code>MemoryMiB</code>. All other attributes are optional. Any unspecified optional attribute is set to its default.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-instance-type-requirements.html">Creating an Auto Scaling group using attribute-based instance type selection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. For help determining which instance types match your attributes before you apply them to your Auto Scaling group, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html#ec2fleet-get-instance-types-from-instance-requirements">Preview instance types with specified attributes</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p>',
  },
)

export const LaunchTemplateOverridesSchema = t.Object(
  {
    InstanceType: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    WeightedCapacity: t.Optional(t.Intersect([XmlStringMaxLen32Schema, t.Unknown()])),
    LaunchTemplateSpecification: t.Optional(
      t.Intersect([LaunchTemplateSpecificationSchema, t.Unknown()]),
    ),
    InstanceRequirements: t.Optional(t.Intersect([InstanceRequirementsSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Use this structure to let Amazon EC2 Auto Scaling do the following when the Auto Scaling group has a mixed instances policy:</p> <ul> <li> <p>Override the instance type that is specified in the launch template.</p> </li> <li> <p>Use multiple instance types.</p> </li> </ul> <p>Specify the instance types that you want, or define your instance requirements instead and let Amazon EC2 Auto Scaling provision the available instance types that meet your requirements. This can provide Amazon EC2 Auto Scaling with a larger selection of instance types to choose from when fulfilling Spot and On-Demand capacities. You can view which instance types are matched before you apply the instance requirements to your Auto Scaling group.</p> <p>After you define your instance requirements, you don't have to keep updating these settings to get new EC2 instance types automatically. Amazon EC2 Auto Scaling uses the instance requirements of the Auto Scaling group to determine whether a new EC2 instance type can be used.</p>",
  },
)

export const OverridesSchema = t.Array(LaunchTemplateOverridesSchema)

export const LaunchTemplateSchema = t.Object(
  {
    LaunchTemplateSpecification: t.Optional(
      t.Intersect([LaunchTemplateSpecificationSchema, t.Unknown()]),
    ),
    Overrides: t.Optional(t.Intersect([OverridesSchema, t.Unknown()])),
  },
  {
    description:
      'Use this structure to specify the launch templates and instance types (overrides) for a mixed instances policy.',
  },
)

export const OnDemandBaseCapacitySchema = t.Integer({ maximum: 9007199254740991 })

export const OnDemandPercentageAboveBaseCapacitySchema = t.Integer({ maximum: 9007199254740991 })

export const SpotInstancePoolsSchema = t.Integer({ maximum: 9007199254740991 })

export const MixedInstanceSpotPriceSchema = t.String({ minLength: 0, maxLength: 255 })

export const InstancesDistributionSchema = t.Object(
  {
    OnDemandAllocationStrategy: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    OnDemandBaseCapacity: t.Optional(t.Intersect([OnDemandBaseCapacitySchema, t.Unknown()])),
    OnDemandPercentageAboveBaseCapacity: t.Optional(
      t.Intersect([OnDemandPercentageAboveBaseCapacitySchema, t.Unknown()]),
    ),
    SpotAllocationStrategy: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    SpotInstancePools: t.Optional(t.Intersect([SpotInstancePoolsSchema, t.Unknown()])),
    SpotMaxPrice: t.Optional(t.Intersect([MixedInstanceSpotPriceSchema, t.Unknown()])),
  },
  {
    description:
      'Use this structure to specify the distribution of On-Demand Instances and Spot Instances and the allocation strategies used to fulfill On-Demand and Spot capacities for a mixed instances policy.',
  },
)

export const XmlStringMaxLen1600Schema = t.String({ minLength: 1, maxLength: 1600 })

export const AsciiStringMaxLen255Schema = t.String({
  pattern: '[A-Za-z0-9\\-_\\/]+',
  minLength: 1,
  maxLength: 255,
})

export const LifecycleTransitionSchema = t.String()

export const XmlStringMaxLen1023Schema = t.String({ minLength: 1, maxLength: 1023 })

export const HeartbeatTimeoutSchema = t.Integer({ maximum: 9007199254740991 })

export const LifecycleActionResultSchema = t.String()

export const NotificationTargetResourceNameSchema = t.String({ minLength: 0, maxLength: 255 })

export const LifecycleHookSpecificationSchema = t.Object(
  {
    LifecycleHookName: t.Intersect([AsciiStringMaxLen255Schema, t.Unknown()]),
    LifecycleTransition: t.Intersect([LifecycleTransitionSchema, t.Unknown()]),
    NotificationMetadata: t.Optional(t.Intersect([XmlStringMaxLen1023Schema, t.Unknown()])),
    HeartbeatTimeout: t.Optional(t.Intersect([HeartbeatTimeoutSchema, t.Unknown()])),
    DefaultResult: t.Optional(t.Intersect([LifecycleActionResultSchema, t.Unknown()])),
    NotificationTargetARN: t.Optional(
      t.Intersect([NotificationTargetResourceNameSchema, t.Unknown()]),
    ),
    RoleARN: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes information used to specify a lifecycle hook for an Auto Scaling group.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/lifecycle-hooks.html">Amazon EC2 Auto Scaling lifecycle hooks</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  },
)

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const PropagateAtLaunchSchema = t.Boolean()

export const TagSchema = t.Object(
  {
    ResourceId: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
    PropagateAtLaunch: t.Optional(t.Intersect([PropagateAtLaunchSchema, t.Unknown()])),
  },
  { description: 'Describes a tag for an Auto Scaling group.' },
)

export const BlockDeviceEbsVolumeSizeSchema = t.Integer({ minimum: 1, maximum: 16384 })

export const BlockDeviceEbsVolumeTypeSchema = t.String({ minLength: 1, maxLength: 255 })

export const BlockDeviceEbsDeleteOnTerminationSchema = t.Boolean()

export const BlockDeviceEbsIopsSchema = t.Integer({ minimum: 100, maximum: 20000 })

export const BlockDeviceEbsEncryptedSchema = t.Boolean()

export const BlockDeviceEbsThroughputSchema = t.Integer({ minimum: 125, maximum: 1000 })

export const EbsSchema = t.Object(
  {
    SnapshotId: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    VolumeSize: t.Optional(t.Intersect([BlockDeviceEbsVolumeSizeSchema, t.Unknown()])),
    VolumeType: t.Optional(t.Intersect([BlockDeviceEbsVolumeTypeSchema, t.Unknown()])),
    DeleteOnTermination: t.Optional(
      t.Intersect([BlockDeviceEbsDeleteOnTerminationSchema, t.Unknown()]),
    ),
    Iops: t.Optional(t.Intersect([BlockDeviceEbsIopsSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([BlockDeviceEbsEncryptedSchema, t.Unknown()])),
    Throughput: t.Optional(t.Intersect([BlockDeviceEbsThroughputSchema, t.Unknown()])),
  },
  {
    description:
      'Describes information used to set up an Amazon EBS volume specified in a block device mapping.',
  },
)

export const NoDeviceSchema = t.Boolean()

export const BlockDeviceMappingSchema = t.Object(
  {
    VirtualName: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    DeviceName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    Ebs: t.Optional(t.Intersect([EbsSchema, t.Unknown()])),
    NoDevice: t.Optional(t.Intersect([NoDeviceSchema, t.Unknown()])),
  },
  { description: 'Describes a block device mapping.' },
)

export const MonitoringEnabledSchema = t.Boolean()

export const InstanceMetadataHttpTokensStateSchema = t.UnionEnum(['optional', 'required'], {
  default: undefined,
})

export const InstanceMetadataHttpPutResponseHopLimitSchema = t.Integer({ minimum: 1, maximum: 64 })

export const InstanceMetadataEndpointStateSchema = t.UnionEnum(['disabled', 'enabled'], {
  default: undefined,
})

export const ResourceInUseFaultSchema = t.Unknown()

export const ScalingActivityInProgressFaultSchema = t.Unknown()

export const DeleteLifecycleHookAnswerSchema = t.Object({})

export const DeleteWarmPoolAnswerSchema = t.Object({})

export const MaxNumberOfAutoScalingGroupsSchema = t.Integer({ maximum: 9007199254740991 })

export const MaxNumberOfLaunchConfigurationsSchema = t.Integer({ maximum: 9007199254740991 })

export const NumberOfAutoScalingGroupsSchema = t.Integer({ maximum: 9007199254740991 })

export const NumberOfLaunchConfigurationsSchema = t.Integer({ maximum: 9007199254740991 })

export const DescribeAccountLimitsAnswerSchema = t.Object(
  {
    MaxNumberOfAutoScalingGroups: t.Optional(
      t.Intersect([MaxNumberOfAutoScalingGroupsSchema, t.Unknown()]),
    ),
    MaxNumberOfLaunchConfigurations: t.Optional(
      t.Intersect([MaxNumberOfLaunchConfigurationsSchema, t.Unknown()]),
    ),
    NumberOfAutoScalingGroups: t.Optional(
      t.Intersect([NumberOfAutoScalingGroupsSchema, t.Unknown()]),
    ),
    NumberOfLaunchConfigurations: t.Optional(
      t.Intersect([NumberOfLaunchConfigurationsSchema, t.Unknown()]),
    ),
  },
  {
    example: {
      MaxNumberOfAutoScalingGroups: 20,
      MaxNumberOfLaunchConfigurations: 100,
      NumberOfAutoScalingGroups: 3,
      NumberOfLaunchConfigurations: 5,
    },
  },
)

export const AdjustmentTypeSchema = t.Object(
  { AdjustmentType: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])) },
  { description: 'Describes a policy adjustment type.' },
)

export const AdjustmentTypesSchema = t.Array(AdjustmentTypeSchema)

export const DescribeAdjustmentTypesAnswerSchema = t.Object(
  { AdjustmentTypes: t.Optional(t.Intersect([AdjustmentTypesSchema, t.Unknown()])) },
  {
    example: {
      AdjustmentTypes: [
        { AdjustmentType: 'ChangeInCapacity' },
        { AdjustmentType: 'ExactCapcity' },
        { AdjustmentType: 'PercentChangeInCapacity' },
      ],
    },
  },
)

export const ResourceNameSchema = t.String({ minLength: 1, maxLength: 1600 })

export const MixedInstancesPolicySchema = t.Object(
  {
    LaunchTemplate: t.Optional(t.Intersect([LaunchTemplateSchema, t.Unknown()])),
    InstancesDistribution: t.Optional(t.Intersect([InstancesDistributionSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  },
)

export const AutoScalingGroupPredictedCapacitySchema = t.Integer({ maximum: 9007199254740991 })

export const CooldownSchema = t.Integer({ maximum: 9007199254740991 })

export const AvailabilityZonesSchema = t.Array(XmlStringMaxLen255Schema)

export const LoadBalancerNamesSchema = t.Array(XmlStringMaxLen255Schema)

export const TargetGroupARNsSchema = t.Array(XmlStringMaxLen511Schema)

export const HealthCheckGracePeriodSchema = t.Integer({ maximum: 9007199254740991 })

export const LifecycleStateSchema = t.UnionEnum(
  [
    'Pending',
    'Pending:Wait',
    'Pending:Proceed',
    'Quarantined',
    'InService',
    'Terminating',
    'Terminating:Wait',
    'Terminating:Proceed',
    'Terminated',
    'Detaching',
    'Detached',
    'EnteringStandby',
    'Standby',
    'Warmed:Pending',
    'Warmed:Pending:Wait',
    'Warmed:Pending:Proceed',
    'Warmed:Terminating',
    'Warmed:Terminating:Wait',
    'Warmed:Terminating:Proceed',
    'Warmed:Terminated',
    'Warmed:Stopped',
    'Warmed:Running',
    'Warmed:Hibernated',
  ],
  { default: undefined },
)

export const InstanceProtectedSchema = t.Boolean()

export const InstanceSchema = t.Object(
  {
    InstanceId: t.Intersect([XmlStringMaxLen19Schema, t.Unknown()]),
    InstanceType: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    AvailabilityZone: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    LifecycleState: t.Intersect([LifecycleStateSchema, t.Unknown()]),
    HealthStatus: t.Intersect([XmlStringMaxLen32Schema, t.Unknown()]),
    LaunchConfigurationName: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    LaunchTemplate: t.Optional(t.Intersect([LaunchTemplateSpecificationSchema, t.Unknown()])),
    ProtectedFromScaleIn: t.Intersect([InstanceProtectedSchema, t.Unknown()]),
    WeightedCapacity: t.Optional(t.Intersect([XmlStringMaxLen32Schema, t.Unknown()])),
  },
  { description: 'Describes an EC2 instance.' },
)

export const InstancesSchema = t.Array(InstanceSchema)

export const SuspendedProcessSchema = t.Object(
  {
    ProcessName: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    SuspensionReason: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes an auto scaling process that has been suspended.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-suspend-resume-processes.html#process-types">Scaling processes</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  },
)

export const SuspendedProcessesSchema = t.Array(SuspendedProcessSchema)

export const XmlStringMaxLen2047Schema = t.String({ minLength: 1, maxLength: 2047 })

export const EnabledMetricSchema = t.Object(
  {
    Metric: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    Granularity: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
  },
  { description: 'Describes an enabled Auto Scaling group metric.' },
)

export const EnabledMetricsSchema = t.Array(EnabledMetricSchema)

export const TagDescriptionSchema = t.Object(
  {
    ResourceId: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    Key: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
    PropagateAtLaunch: t.Optional(t.Intersect([PropagateAtLaunchSchema, t.Unknown()])),
  },
  { description: 'Describes a tag for an Auto Scaling group.' },
)

export const TagDescriptionListSchema = t.Array(TagDescriptionSchema)

export const TerminationPoliciesSchema = t.Array(XmlStringMaxLen1600Schema)

export const MaxInstanceLifetimeSchema = t.Integer({ maximum: 9007199254740991 })

export const CapacityRebalanceEnabledSchema = t.Boolean()

export const MaxGroupPreparedCapacitySchema = t.Integer({ minimum: -1, maximum: 9007199254740991 })

export const WarmPoolMinSizeSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const WarmPoolStateSchema = t.UnionEnum(['Stopped', 'Running', 'Hibernated'], {
  default: undefined,
})

export const WarmPoolStatusSchema = t.Literal('PendingDelete')

export const ReuseOnScaleInSchema = t.Boolean()

export const InstanceReusePolicySchema = t.Object(
  { ReuseOnScaleIn: t.Optional(t.Intersect([ReuseOnScaleInSchema, t.Unknown()])) },
  {
    description:
      '<p>Describes an instance reuse policy for a warm pool. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html">Warm pools for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  },
)

export const WarmPoolConfigurationSchema = t.Object(
  {
    MaxGroupPreparedCapacity: t.Optional(
      t.Intersect([MaxGroupPreparedCapacitySchema, t.Unknown()]),
    ),
    MinSize: t.Optional(t.Intersect([WarmPoolMinSizeSchema, t.Unknown()])),
    PoolState: t.Optional(t.Intersect([WarmPoolStateSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([WarmPoolStatusSchema, t.Unknown()])),
    InstanceReusePolicy: t.Optional(t.Intersect([InstanceReusePolicySchema, t.Unknown()])),
  },
  { description: 'Describes a warm pool configuration. ' },
)

export const WarmPoolSizeSchema = t.Integer({ maximum: 9007199254740991 })

export const ContextSchema = t.String()

export const DefaultInstanceWarmupSchema = t.Integer({ maximum: 9007199254740991 })

export const TrafficSourcesSchema = t.Array(TrafficSourceIdentifierSchema)

export const AutoScalingGroupSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    AutoScalingGroupARN: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    LaunchConfigurationName: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    LaunchTemplate: t.Optional(t.Intersect([LaunchTemplateSpecificationSchema, t.Unknown()])),
    MixedInstancesPolicy: t.Optional(t.Intersect([MixedInstancesPolicySchema, t.Unknown()])),
    MinSize: t.Intersect([AutoScalingGroupMinSizeSchema, t.Unknown()]),
    MaxSize: t.Intersect([AutoScalingGroupMaxSizeSchema, t.Unknown()]),
    DesiredCapacity: t.Intersect([AutoScalingGroupDesiredCapacitySchema, t.Unknown()]),
    PredictedCapacity: t.Optional(
      t.Intersect([AutoScalingGroupPredictedCapacitySchema, t.Unknown()]),
    ),
    DefaultCooldown: t.Intersect([CooldownSchema, t.Unknown()]),
    AvailabilityZones: t.Intersect([AvailabilityZonesSchema, t.Unknown()]),
    LoadBalancerNames: t.Optional(t.Intersect([LoadBalancerNamesSchema, t.Unknown()])),
    TargetGroupARNs: t.Optional(t.Intersect([TargetGroupARNsSchema, t.Unknown()])),
    HealthCheckType: t.Intersect([XmlStringMaxLen32Schema, t.Unknown()]),
    HealthCheckGracePeriod: t.Optional(t.Intersect([HealthCheckGracePeriodSchema, t.Unknown()])),
    Instances: t.Optional(t.Intersect([InstancesSchema, t.Unknown()])),
    CreatedTime: t.Intersect([TimestampTypeSchema, t.Unknown()]),
    SuspendedProcesses: t.Optional(t.Intersect([SuspendedProcessesSchema, t.Unknown()])),
    PlacementGroup: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    VPCZoneIdentifier: t.Optional(t.Intersect([XmlStringMaxLen2047Schema, t.Unknown()])),
    EnabledMetrics: t.Optional(t.Intersect([EnabledMetricsSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagDescriptionListSchema, t.Unknown()])),
    TerminationPolicies: t.Optional(t.Intersect([TerminationPoliciesSchema, t.Unknown()])),
    NewInstancesProtectedFromScaleIn: t.Optional(
      t.Intersect([InstanceProtectedSchema, t.Unknown()]),
    ),
    ServiceLinkedRoleARN: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    MaxInstanceLifetime: t.Optional(t.Intersect([MaxInstanceLifetimeSchema, t.Unknown()])),
    CapacityRebalance: t.Optional(t.Intersect([CapacityRebalanceEnabledSchema, t.Unknown()])),
    WarmPoolConfiguration: t.Optional(t.Intersect([WarmPoolConfigurationSchema, t.Unknown()])),
    WarmPoolSize: t.Optional(t.Intersect([WarmPoolSizeSchema, t.Unknown()])),
    Context: t.Optional(t.Intersect([ContextSchema, t.Unknown()])),
    DesiredCapacityType: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    DefaultInstanceWarmup: t.Optional(t.Intersect([DefaultInstanceWarmupSchema, t.Unknown()])),
    TrafficSources: t.Optional(t.Intersect([TrafficSourcesSchema, t.Unknown()])),
  },
  { description: 'Describes an Auto Scaling group.' },
)

export const AutoScalingGroupsSchema = t.Array(AutoScalingGroupSchema)

export const AutoScalingGroupsTypeSchema = t.Object(
  {
    AutoScalingGroups: t.Intersect([AutoScalingGroupsSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  {
    example: {
      AutoScalingGroups: [
        {
          AutoScalingGroupARN:
            'arn:aws:autoscaling:us-west-1:123456789012:autoScalingGroup:12345678-1234-1234-1234-123456789012:autoScalingGroupName/my-auto-scaling-group',
          AutoScalingGroupName: 'my-auto-scaling-group',
          AvailabilityZones: ['us-west-2a', 'us-west-2b', 'us-west-2c'],
          CreatedTime: '2023-03-09T22:15:11.611Z',
          DefaultCooldown: 300,
          DesiredCapacity: 2,
          EnabledMetrics: [],
          HealthCheckGracePeriod: 300,
          HealthCheckType: 'EC2',
          Instances: [
            {
              AvailabilityZone: 'us-west-2c',
              HealthStatus: 'Healthy',
              InstanceId: 'i-05b4f7d5be44822a6',
              InstanceType: 't3.micro',
              LaunchConfigurationName: 'my-launch-config',
              LifecycleState: 'InService',
              ProtectedFromScaleIn: false,
            },
            {
              AvailabilityZone: 'us-west-2b',
              HealthStatus: 'Healthy',
              InstanceId: 'i-0c20ac468fa3049e8',
              InstanceType: 't3.micro',
              LaunchConfigurationName: 'my-launch-config',
              LifecycleState: 'InService',
              ProtectedFromScaleIn: false,
            },
          ],
          LaunchConfigurationName: 'my-launch-config',
          LoadBalancerNames: [],
          MaxSize: 5,
          MinSize: 1,
          NewInstancesProtectedFromScaleIn: false,
          ServiceLinkedRoleARN:
            'arn:aws:iam::123456789012:role/aws-service-role/autoscaling.amazonaws.com/AWSServiceRoleForAutoScaling',
          SuspendedProcesses: [],
          Tags: [],
          TargetGroupARNs: [],
          TerminationPolicies: ['Default'],
          TrafficSources: [],
          VPCZoneIdentifier: 'subnet-5ea0c127,subnet-6194ea3b,subnet-c934b782',
        },
      ],
    },
  },
)

export const ValuesSchema = t.Array(XmlStringSchema)

export const FilterSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([ValuesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes a filter that is used to return a more specific list of results from a describe operation.</p> <p>If you specify multiple filters, the filters are automatically logically joined with an <code>AND</code>, and the request returns only the results that match all of the specified filters. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-tagging.html">Tag Auto Scaling groups and instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  },
)

export const InvalidNextTokenSchema = t.Unknown()

export const AutoScalingInstanceDetailsSchema = t.Object(
  {
    InstanceId: t.Intersect([XmlStringMaxLen19Schema, t.Unknown()]),
    InstanceType: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    AvailabilityZone: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    LifecycleState: t.Intersect([XmlStringMaxLen32Schema, t.Unknown()]),
    HealthStatus: t.Intersect([XmlStringMaxLen32Schema, t.Unknown()]),
    LaunchConfigurationName: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    LaunchTemplate: t.Optional(t.Intersect([LaunchTemplateSpecificationSchema, t.Unknown()])),
    ProtectedFromScaleIn: t.Intersect([InstanceProtectedSchema, t.Unknown()]),
    WeightedCapacity: t.Optional(t.Intersect([XmlStringMaxLen32Schema, t.Unknown()])),
  },
  { description: 'Describes an EC2 instance associated with an Auto Scaling group.' },
)

export const AutoScalingInstancesSchema = t.Array(AutoScalingInstanceDetailsSchema)

export const AutoScalingInstancesTypeSchema = t.Object(
  {
    AutoScalingInstances: t.Optional(t.Intersect([AutoScalingInstancesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  {
    example: {
      AutoScalingInstances: [
        {
          AutoScalingGroupName: 'my-auto-scaling-group',
          AvailabilityZone: 'us-west-2c',
          HealthStatus: 'HEALTHY',
          InstanceId: 'i-05b4f7d5be44822a6',
          InstanceType: 't3.micro',
          LaunchConfigurationName: 'my-launch-config',
          LifecycleState: 'InService',
          ProtectedFromScaleIn: false,
        },
      ],
    },
  },
)

export const AutoScalingNotificationTypesSchema = t.Array(XmlStringMaxLen255Schema)

export const DescribeAutoScalingNotificationTypesAnswerSchema = t.Object(
  {
    AutoScalingNotificationTypes: t.Optional(
      t.Intersect([AutoScalingNotificationTypesSchema, t.Unknown()]),
    ),
  },
  {
    example: {
      AutoScalingNotificationTypes: [
        'autoscaling:EC2_INSTANCE_LAUNCH',
        'autoscaling:EC2_INSTANCE_LAUNCH_ERROR',
        'autoscaling:EC2_INSTANCE_TERMINATE',
        'autoscaling:EC2_INSTANCE_TERMINATE_ERROR',
        'autoscaling:TEST_NOTIFICATION',
      ],
    },
  },
)

export const InstanceRefreshStatusSchema = t.UnionEnum(
  [
    'Pending',
    'InProgress',
    'Successful',
    'Failed',
    'Cancelling',
    'Cancelled',
    'RollbackInProgress',
    'RollbackFailed',
    'RollbackSuccessful',
  ],
  { default: undefined },
)

export const IntPercentSchema = t.Integer({ minimum: 0, maximum: 100 })

export const InstancesToUpdateSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const InstanceRefreshLivePoolProgressSchema = t.Object(
  {
    PercentageComplete: t.Optional(t.Intersect([IntPercentSchema, t.Unknown()])),
    InstancesToUpdate: t.Optional(t.Intersect([InstancesToUpdateSchema, t.Unknown()])),
  },
  { description: 'Reports progress on replacing instances that are in the Auto Scaling group.' },
)

export const InstanceRefreshWarmPoolProgressSchema = t.Object(
  {
    PercentageComplete: t.Optional(t.Intersect([IntPercentSchema, t.Unknown()])),
    InstancesToUpdate: t.Optional(t.Intersect([InstancesToUpdateSchema, t.Unknown()])),
  },
  { description: 'Reports progress on replacing instances that are in the warm pool.' },
)

export const InstanceRefreshProgressDetailsSchema = t.Object(
  {
    LivePoolProgress: t.Optional(t.Intersect([InstanceRefreshLivePoolProgressSchema, t.Unknown()])),
    WarmPoolProgress: t.Optional(t.Intersect([InstanceRefreshWarmPoolProgressSchema, t.Unknown()])),
  },
  {
    description:
      'Reports progress on replacing instances in an Auto Scaling group that has a warm pool. This includes separate details for instances in the warm pool and instances in the Auto Scaling group (the live pool).',
  },
)

export const RefreshInstanceWarmupSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const NonZeroIntPercentSchema = t.Integer({ minimum: 1, maximum: 100 })

export const CheckpointPercentagesSchema = t.Array(NonZeroIntPercentSchema)

export const CheckpointDelaySchema = t.Integer({ minimum: 0, maximum: 172800 })

export const SkipMatchingSchema = t.Boolean()

export const AutoRollbackSchema = t.Boolean()

export const ScaleInProtectedInstancesSchema = t.UnionEnum(['Refresh', 'Ignore', 'Wait'], {
  default: undefined,
})

export const StandbyInstancesSchema = t.UnionEnum(['Terminate', 'Ignore', 'Wait'], {
  default: undefined,
})

export const AlarmListSchema = t.Array(XmlStringMaxLen255Schema)

export const AlarmSpecificationSchema = t.Object(
  { Alarms: t.Optional(t.Intersect([AlarmListSchema, t.Unknown()])) },
  { description: 'Specifies the CloudWatch alarm specification to use in an instance refresh.' },
)

export const RefreshPreferencesSchema = t.Object(
  {
    MinHealthyPercentage: t.Optional(t.Intersect([IntPercentSchema, t.Unknown()])),
    InstanceWarmup: t.Optional(t.Intersect([RefreshInstanceWarmupSchema, t.Unknown()])),
    CheckpointPercentages: t.Optional(t.Intersect([CheckpointPercentagesSchema, t.Unknown()])),
    CheckpointDelay: t.Optional(t.Intersect([CheckpointDelaySchema, t.Unknown()])),
    SkipMatching: t.Optional(t.Intersect([SkipMatchingSchema, t.Unknown()])),
    AutoRollback: t.Optional(t.Intersect([AutoRollbackSchema, t.Unknown()])),
    ScaleInProtectedInstances: t.Optional(
      t.Intersect([ScaleInProtectedInstancesSchema, t.Unknown()]),
    ),
    StandbyInstances: t.Optional(t.Intersect([StandbyInstancesSchema, t.Unknown()])),
    AlarmSpecification: t.Optional(t.Intersect([AlarmSpecificationSchema, t.Unknown()])),
  },
  { description: 'Describes the preferences for an instance refresh.' },
)

export const DesiredConfigurationSchema = t.Object(
  {
    LaunchTemplate: t.Optional(t.Intersect([LaunchTemplateSpecificationSchema, t.Unknown()])),
    MixedInstancesPolicy: t.Optional(t.Intersect([MixedInstancesPolicySchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the desired configuration for an instance refresh. </p> <p>If you specify a desired configuration, you must specify either a <code>LaunchTemplate</code> or a <code>MixedInstancesPolicy</code>. </p>',
  },
)

export const RollbackDetailsSchema = t.Object(
  {
    RollbackReason: t.Optional(t.Intersect([XmlStringMaxLen1023Schema, t.Unknown()])),
    RollbackStartTime: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    PercentageCompleteOnRollback: t.Optional(t.Intersect([IntPercentSchema, t.Unknown()])),
    InstancesToUpdateOnRollback: t.Optional(t.Intersect([InstancesToUpdateSchema, t.Unknown()])),
    ProgressDetailsOnRollback: t.Optional(
      t.Intersect([InstanceRefreshProgressDetailsSchema, t.Unknown()]),
    ),
  },
  { description: 'Details about an instance refresh rollback.' },
)

export const InstanceRefreshSchema = t.Object(
  {
    InstanceRefreshId: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    AutoScalingGroupName: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    Status: t.Optional(t.Intersect([InstanceRefreshStatusSchema, t.Unknown()])),
    StatusReason: t.Optional(t.Intersect([XmlStringMaxLen1023Schema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    PercentageComplete: t.Optional(t.Intersect([IntPercentSchema, t.Unknown()])),
    InstancesToUpdate: t.Optional(t.Intersect([InstancesToUpdateSchema, t.Unknown()])),
    ProgressDetails: t.Optional(t.Intersect([InstanceRefreshProgressDetailsSchema, t.Unknown()])),
    Preferences: t.Optional(t.Intersect([RefreshPreferencesSchema, t.Unknown()])),
    DesiredConfiguration: t.Optional(t.Intersect([DesiredConfigurationSchema, t.Unknown()])),
    RollbackDetails: t.Optional(t.Intersect([RollbackDetailsSchema, t.Unknown()])),
  },
  { description: 'Describes an instance refresh for an Auto Scaling group. ' },
)

export const InstanceRefreshesSchema = t.Array(InstanceRefreshSchema)

export const DescribeInstanceRefreshesAnswerSchema = t.Object(
  {
    InstanceRefreshes: t.Optional(t.Intersect([InstanceRefreshesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  {
    example: {
      InstanceRefreshes: [
        {
          AutoScalingGroupName: 'my-auto-scaling-group',
          InstanceRefreshId: '08b91cf7-8fa6-48af-b6a6-d227f40f1b9b',
          InstancesToUpdate: 0,
          PercentageComplete: 50,
          Preferences: {
            AlarmSpecification: { Alarms: ['my-alarm'] },
            AutoRollback: true,
            InstanceWarmup: 200,
            MinHealthyPercentage: 90,
            ScaleInProtectedInstances: 'Ignore',
            SkipMatching: false,
            StandbyInstances: 'Ignore',
          },
          StartTime: '2023-06-13T16:46:52+00:00',
          Status: 'InProgress',
          StatusReason:
            'Waiting for instances to warm up before continuing. For example: i-0645704820a8e83ff is warming up.',
        },
        {
          AutoScalingGroupName: 'my-auto-scaling-group',
          EndTime: '2023-06-02T13:59:45+00:00',
          InstanceRefreshId: '0e151305-1e57-4a32-a256-1fd14157c5ec',
          InstancesToUpdate: 0,
          PercentageComplete: 100,
          Preferences: {
            AlarmSpecification: { Alarms: ['my-alarm'] },
            AutoRollback: true,
            InstanceWarmup: 200,
            MinHealthyPercentage: 90,
            ScaleInProtectedInstances: 'Ignore',
            SkipMatching: false,
            StandbyInstances: 'Ignore',
          },
          StartTime: '2023-06-02T13:53:37+00:00',
          Status: 'Successful',
        },
      ],
    },
  },
)

export const SecurityGroupsSchema = t.Array(XmlStringSchema)

export const ClassicLinkVPCSecurityGroupsSchema = t.Array(XmlStringMaxLen255Schema)

export const XmlStringUserDataSchema = t.String({ maxLength: 21847 })

export const BlockDeviceMappingsSchema = t.Array(BlockDeviceMappingSchema)

export const InstanceMonitoringSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([MonitoringEnabledSchema, t.Unknown()])) },
  {
    description: 'Describes whether detailed monitoring is enabled for the Auto Scaling instances.',
  },
)

export const SpotPriceSchema = t.String({ minLength: 1, maxLength: 255 })

export const EbsOptimizedSchema = t.Boolean()

export const AssociatePublicIpAddressSchema = t.Boolean()

export const InstanceMetadataOptionsSchema = t.Object(
  {
    HttpTokens: t.Optional(t.Intersect([InstanceMetadataHttpTokensStateSchema, t.Unknown()])),
    HttpPutResponseHopLimit: t.Optional(
      t.Intersect([InstanceMetadataHttpPutResponseHopLimitSchema, t.Unknown()]),
    ),
    HttpEndpoint: t.Optional(t.Intersect([InstanceMetadataEndpointStateSchema, t.Unknown()])),
  },
  {
    description:
      'The metadata options for the instances. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-config.html#launch-configurations-imds">Configuring the Instance Metadata Options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
  },
)

export const LaunchConfigurationSchema = t.Object(
  {
    LaunchConfigurationName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    LaunchConfigurationARN: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    ImageId: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    KeyName: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([SecurityGroupsSchema, t.Unknown()])),
    ClassicLinkVPCId: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    ClassicLinkVPCSecurityGroups: t.Optional(
      t.Intersect([ClassicLinkVPCSecurityGroupsSchema, t.Unknown()]),
    ),
    UserData: t.Optional(t.Intersect([XmlStringUserDataSchema, t.Unknown()])),
    InstanceType: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    KernelId: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    RamdiskId: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    BlockDeviceMappings: t.Optional(t.Intersect([BlockDeviceMappingsSchema, t.Unknown()])),
    InstanceMonitoring: t.Optional(t.Intersect([InstanceMonitoringSchema, t.Unknown()])),
    SpotPrice: t.Optional(t.Intersect([SpotPriceSchema, t.Unknown()])),
    IamInstanceProfile: t.Optional(t.Intersect([XmlStringMaxLen1600Schema, t.Unknown()])),
    CreatedTime: t.Intersect([TimestampTypeSchema, t.Unknown()]),
    EbsOptimized: t.Optional(t.Intersect([EbsOptimizedSchema, t.Unknown()])),
    AssociatePublicIpAddress: t.Optional(
      t.Intersect([AssociatePublicIpAddressSchema, t.Unknown()]),
    ),
    PlacementTenancy: t.Optional(t.Intersect([XmlStringMaxLen64Schema, t.Unknown()])),
    MetadataOptions: t.Optional(t.Intersect([InstanceMetadataOptionsSchema, t.Unknown()])),
  },
  { description: 'Describes a launch configuration.' },
)

export const LaunchConfigurationsSchema = t.Array(LaunchConfigurationSchema)

export const LaunchConfigurationsTypeSchema = t.Object(
  {
    LaunchConfigurations: t.Intersect([LaunchConfigurationsSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  {
    example: {
      LaunchConfigurations: [
        {
          AssociatePublicIpAddress: true,
          BlockDeviceMappings: [],
          CreatedTime: '2014-05-07T17:39:28.599Z',
          EbsOptimized: false,
          ImageId: 'ami-043a5034',
          InstanceMonitoring: { Enabled: true },
          InstanceType: 't1.micro',
          LaunchConfigurationARN:
            'arn:aws:autoscaling:us-west-2:123456789012:launchConfiguration:98d3b196-4cf9-4e88-8ca1-8547c24ced8b:launchConfigurationName/my-launch-config',
          LaunchConfigurationName: 'my-launch-config',
          SecurityGroups: ['sg-67ef0308'],
        },
      ],
    },
  },
)

export const DescribeLifecycleHookTypesAnswerSchema = t.Object(
  {
    LifecycleHookTypes: t.Optional(t.Intersect([AutoScalingNotificationTypesSchema, t.Unknown()])),
  },
  {
    example: {
      LifecycleHookTypes: [
        'autoscaling:EC2_INSTANCE_LAUNCHING',
        'autoscaling:EC2_INSTANCE_TERMINATING',
      ],
    },
  },
)

export const GlobalTimeoutSchema = t.Integer({ maximum: 9007199254740991 })

export const LifecycleHookSchema = t.Object(
  {
    LifecycleHookName: t.Optional(t.Intersect([AsciiStringMaxLen255Schema, t.Unknown()])),
    AutoScalingGroupName: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    LifecycleTransition: t.Optional(t.Intersect([LifecycleTransitionSchema, t.Unknown()])),
    NotificationTargetARN: t.Optional(
      t.Intersect([NotificationTargetResourceNameSchema, t.Unknown()]),
    ),
    RoleARN: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    NotificationMetadata: t.Optional(t.Intersect([XmlStringMaxLen1023Schema, t.Unknown()])),
    HeartbeatTimeout: t.Optional(t.Intersect([HeartbeatTimeoutSchema, t.Unknown()])),
    GlobalTimeout: t.Optional(t.Intersect([GlobalTimeoutSchema, t.Unknown()])),
    DefaultResult: t.Optional(t.Intersect([LifecycleActionResultSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a lifecycle hook. A lifecycle hook lets you create solutions that are aware of events in the Auto Scaling instance lifecycle, and then perform a custom action on instances when the corresponding lifecycle event occurs.',
  },
)

export const LifecycleHooksSchema = t.Array(LifecycleHookSchema)

export const DescribeLifecycleHooksAnswerSchema = t.Object(
  { LifecycleHooks: t.Optional(t.Intersect([LifecycleHooksSchema, t.Unknown()])) },
  {
    example: {
      LifecycleHooks: [
        {
          AutoScalingGroupName: 'my-auto-scaling-group',
          DefaultResult: 'ABANDON',
          GlobalTimeout: 172800,
          HeartbeatTimeout: 3600,
          LifecycleHookName: 'my-lifecycle-hook',
          LifecycleTransition: 'autoscaling:EC2_INSTANCE_LAUNCHING',
          NotificationTargetARN: 'arn:aws:sns:us-west-2:123456789012:my-sns-topic',
          RoleARN: 'arn:aws:iam::123456789012:role/my-auto-scaling-role',
        },
      ],
    },
  },
)

export const LoadBalancerTargetGroupStateSchema = t.Object(
  {
    LoadBalancerTargetGroupARN: t.Optional(t.Intersect([XmlStringMaxLen511Schema, t.Unknown()])),
    State: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
  },
  { description: 'Describes the state of a target group.' },
)

export const LoadBalancerTargetGroupStatesSchema = t.Array(LoadBalancerTargetGroupStateSchema)

export const DescribeLoadBalancerTargetGroupsResponseSchema = t.Object(
  {
    LoadBalancerTargetGroups: t.Optional(
      t.Intersect([LoadBalancerTargetGroupStatesSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  {
    example: {
      LoadBalancerTargetGroups: [
        {
          LoadBalancerTargetGroupARN:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-targets/73e2d6bc24d8a067',
          State: 'Added',
        },
      ],
    },
  },
)

export const LoadBalancerStateSchema = t.Object(
  {
    LoadBalancerName: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    State: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
  },
  { description: 'Describes the state of a Classic Load Balancer.' },
)

export const LoadBalancerStatesSchema = t.Array(LoadBalancerStateSchema)

export const DescribeLoadBalancersResponseSchema = t.Object(
  {
    LoadBalancers: t.Optional(t.Intersect([LoadBalancerStatesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  { example: { LoadBalancers: [{ LoadBalancerName: 'my-load-balancer', State: 'Added' }] } },
)

export const MetricCollectionTypeSchema = t.Object(
  { Metric: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])) },
  { description: 'Describes a metric.' },
)

export const MetricCollectionTypesSchema = t.Array(MetricCollectionTypeSchema)

export const MetricGranularityTypeSchema = t.Object(
  { Granularity: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])) },
  { description: 'Describes a granularity of a metric.' },
)

export const MetricGranularityTypesSchema = t.Array(MetricGranularityTypeSchema)

export const DescribeMetricCollectionTypesAnswerSchema = t.Object(
  {
    Metrics: t.Optional(t.Intersect([MetricCollectionTypesSchema, t.Unknown()])),
    Granularities: t.Optional(t.Intersect([MetricGranularityTypesSchema, t.Unknown()])),
  },
  {
    example: {
      Granularities: [{ Granularity: '1Minute' }],
      Metrics: [
        { Metric: 'GroupMinSize' },
        { Metric: 'GroupMaxSize' },
        { Metric: 'GroupDesiredCapacity' },
        { Metric: 'GroupInServiceInstances' },
        { Metric: 'GroupPendingInstances' },
        { Metric: 'GroupTerminatingInstances' },
        { Metric: 'GroupStandbyInstances' },
        { Metric: 'GroupTotalInstances' },
      ],
    },
  },
)

export const NotificationConfigurationSchema = t.Object(
  {
    AutoScalingGroupName: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    TopicARN: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    NotificationType: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
  },
  { description: 'Describes a notification.' },
)

export const NotificationConfigurationsSchema = t.Array(NotificationConfigurationSchema)

export const DescribeNotificationConfigurationsAnswerSchema = t.Object(
  {
    NotificationConfigurations: t.Intersect([NotificationConfigurationsSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  {
    example: {
      NotificationConfigurations: [
        {
          AutoScalingGroupName: 'my-auto-scaling-group',
          NotificationType: 'autoscaling:TEST_NOTIFICATION',
          TopicARN: 'arn:aws:sns:us-west-2:123456789012:my-sns-topic-2',
        },
        {
          AutoScalingGroupName: 'my-auto-scaling-group',
          NotificationType: 'autoscaling:TEST_NOTIFICATION',
          TopicARN: 'arn:aws:sns:us-west-2:123456789012:my-sns-topic',
        },
      ],
    },
  },
)

export const MinAdjustmentStepSchema = t.Integer({ maximum: 9007199254740991, deprecated: true })

export const MinAdjustmentMagnitudeSchema = t.Integer({ maximum: 9007199254740991 })

export const PolicyIncrementSchema = t.Integer({ maximum: 9007199254740991 })

export const MetricScaleSchema = t.Number({ format: 'double' })

export const StepAdjustmentSchema = t.Object(
  {
    MetricIntervalLowerBound: t.Optional(t.Intersect([MetricScaleSchema, t.Unknown()])),
    MetricIntervalUpperBound: t.Optional(t.Intersect([MetricScaleSchema, t.Unknown()])),
    ScalingAdjustment: t.Intersect([PolicyIncrementSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Describes information used to create a step adjustment for a step scaling policy.</p> <p>For the following examples, suppose that you have an alarm with a breach threshold of 50:</p> <ul> <li> <p>To trigger the adjustment when the metric is greater than or equal to 50 and less than 60, specify a lower bound of 0 and an upper bound of 10.</p> </li> <li> <p>To trigger the adjustment when the metric is greater than 40 and less than or equal to 50, specify a lower bound of -10 and an upper bound of 0.</p> </li> </ul> <p>There are a few rules for the step adjustments for your step policy:</p> <ul> <li> <p>The ranges of your step adjustments can\'t overlap or have a gap.</p> </li> <li> <p>At most, one step adjustment can have a null lower bound. If one step adjustment has a negative lower bound, then there must be a step adjustment with a null lower bound.</p> </li> <li> <p>At most, one step adjustment can have a null upper bound. If one step adjustment has a positive upper bound, then there must be a step adjustment with a null upper bound.</p> </li> <li> <p>The upper and lower bound can\'t be null in the same step adjustment.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html#as-scaling-steps">Step adjustments</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  },
)

export const StepAdjustmentsSchema = t.Array(StepAdjustmentSchema)

export const EstimatedInstanceWarmupSchema = t.Integer({ maximum: 9007199254740991 })

export const AlarmSchema = t.Object(
  {
    AlarmName: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    AlarmARN: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  },
  { description: 'Describes an alarm.' },
)

export const AlarmsSchema = t.Array(AlarmSchema)

export const MetricTypeSchema = t.UnionEnum(
  [
    'ASGAverageCPUUtilization',
    'ASGAverageNetworkIn',
    'ASGAverageNetworkOut',
    'ALBRequestCountPerTarget',
  ],
  { default: undefined },
)

export const PredefinedMetricSpecificationSchema = t.Object(
  {
    PredefinedMetricType: t.Intersect([MetricTypeSchema, t.Unknown()]),
    ResourceLabel: t.Optional(t.Intersect([XmlStringMaxLen1023Schema, t.Unknown()])),
  },
  {
    description:
      'Represents a predefined metric for a target tracking scaling policy to use with Amazon EC2 Auto Scaling.',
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
  { description: 'Describes the dimension of a metric.' },
)

export const MetricDimensionsSchema = t.Array(MetricDimensionSchema)

export const MetricStatisticSchema = t.UnionEnum(
  ['Average', 'Minimum', 'Maximum', 'SampleCount', 'Sum'],
  { default: undefined },
)

export const MetricUnitSchema = t.String()

export const MetricSchema = t.Object(
  {
    Namespace: t.Intersect([MetricNamespaceSchema, t.Unknown()]),
    MetricName: t.Intersect([MetricNameSchema, t.Unknown()]),
    Dimensions: t.Optional(t.Intersect([MetricDimensionsSchema, t.Unknown()])),
  },
  { description: 'Represents a specific metric. ' },
)

export const XmlStringMetricStatSchema = t.String({ minLength: 1, maxLength: 100 })

export const TargetTrackingMetricStatSchema = t.Object(
  {
    Metric: t.Intersect([MetricSchema, t.Unknown()]),
    Stat: t.Intersect([XmlStringMetricStatSchema, t.Unknown()]),
    Unit: t.Optional(t.Intersect([MetricUnitSchema, t.Unknown()])),
  },
  {
    description:
      '<p>This structure defines the CloudWatch metric to return, along with the statistic and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
  },
)

export const XmlStringMetricLabelSchema = t.String({ maxLength: 2047 })

export const ReturnDataSchema = t.Boolean()

export const TargetTrackingMetricDataQuerySchema = t.Object(
  {
    Id: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    Expression: t.Optional(t.Intersect([XmlStringMaxLen2047Schema, t.Unknown()])),
    MetricStat: t.Optional(t.Intersect([TargetTrackingMetricStatSchema, t.Unknown()])),
    Label: t.Optional(t.Intersect([XmlStringMetricLabelSchema, t.Unknown()])),
    ReturnData: t.Optional(t.Intersect([ReturnDataSchema, t.Unknown()])),
  },
  {
    description:
      'The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.',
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
      '<p>Represents a CloudWatch metric of your choosing for a target tracking scaling policy to use with Amazon EC2 Auto Scaling.</p> <p>To create your customized metric specification:</p> <ul> <li> <p>Add values for each required property from CloudWatch. You can use an existing metric, or a new metric that you create. To use your own metric, you must first publish the metric to CloudWatch. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html">Publish custom metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </li> <li> <p>Choose a metric that changes proportionally with capacity. The value of the metric should increase or decrease in inverse proportion to the number of capacity units. That is, the value of the metric should decrease when capacity increases.</p> </li> </ul> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a>.</p> <note> <p>Each individual service provides information about the metrics, namespace, and dimensions they use. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </note>',
  },
)

export const DisableScaleInSchema = t.Boolean()

export const TargetTrackingConfigurationSchema = t.Object(
  {
    PredefinedMetricSpecification: t.Optional(
      t.Intersect([PredefinedMetricSpecificationSchema, t.Unknown()]),
    ),
    CustomizedMetricSpecification: t.Optional(
      t.Intersect([CustomizedMetricSpecificationSchema, t.Unknown()]),
    ),
    TargetValue: t.Intersect([MetricScaleSchema, t.Unknown()]),
    DisableScaleIn: t.Optional(t.Intersect([DisableScaleInSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a target tracking scaling policy configuration to use with Amazon EC2 Auto Scaling.',
  },
)

export const ScalingPolicyEnabledSchema = t.Boolean()

export const PredefinedMetricPairTypeSchema = t.UnionEnum(
  ['ASGCPUUtilization', 'ASGNetworkIn', 'ASGNetworkOut', 'ALBRequestCount'],
  { default: undefined },
)

export const PredictiveScalingPredefinedMetricPairSchema = t.Object(
  {
    PredefinedMetricType: t.Intersect([PredefinedMetricPairTypeSchema, t.Unknown()]),
    ResourceLabel: t.Optional(t.Intersect([XmlStringMaxLen1023Schema, t.Unknown()])),
  },
  { description: 'Represents a metric pair for a predictive scaling policy. ' },
)

export const PredefinedScalingMetricTypeSchema = t.UnionEnum(
  [
    'ASGAverageCPUUtilization',
    'ASGAverageNetworkIn',
    'ASGAverageNetworkOut',
    'ALBRequestCountPerTarget',
  ],
  { default: undefined },
)

export const PredictiveScalingPredefinedScalingMetricSchema = t.Object(
  {
    PredefinedMetricType: t.Intersect([PredefinedScalingMetricTypeSchema, t.Unknown()]),
    ResourceLabel: t.Optional(t.Intersect([XmlStringMaxLen1023Schema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes a scaling metric for a predictive scaling policy.</p> <p>When returned in the output of <code>DescribePolicies</code>, it indicates that a predictive scaling policy uses individually specified load and scaling metrics instead of a metric pair.</p>',
  },
)

export const PredefinedLoadMetricTypeSchema = t.UnionEnum(
  [
    'ASGTotalCPUUtilization',
    'ASGTotalNetworkIn',
    'ASGTotalNetworkOut',
    'ALBTargetGroupRequestCount',
  ],
  { default: undefined },
)

export const PredictiveScalingPredefinedLoadMetricSchema = t.Object(
  {
    PredefinedMetricType: t.Intersect([PredefinedLoadMetricTypeSchema, t.Unknown()]),
    ResourceLabel: t.Optional(t.Intersect([XmlStringMaxLen1023Schema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes a load metric for a predictive scaling policy.</p> <p>When returned in the output of <code>DescribePolicies</code>, it indicates that a predictive scaling policy uses individually specified load and scaling metrics instead of a metric pair.</p>',
  },
)

export const MetricStatSchema = t.Object(
  {
    Metric: t.Intersect([MetricSchema, t.Unknown()]),
    Stat: t.Intersect([XmlStringMetricStatSchema, t.Unknown()]),
    Unit: t.Optional(t.Intersect([MetricUnitSchema, t.Unknown()])),
  },
  {
    description:
      '<p>This structure defines the CloudWatch metric to return, along with the statistic, period, and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
  },
)

export const MetricDataQuerySchema = t.Object(
  {
    Id: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    Expression: t.Optional(t.Intersect([XmlStringMaxLen1023Schema, t.Unknown()])),
    MetricStat: t.Optional(t.Intersect([MetricStatSchema, t.Unknown()])),
    Label: t.Optional(t.Intersect([XmlStringMetricLabelSchema, t.Unknown()])),
    ReturnData: t.Optional(t.Intersect([ReturnDataSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.</p> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  },
)

export const MetricDataQueriesSchema = t.Array(MetricDataQuerySchema)

export const PredictiveScalingCustomizedScalingMetricSchema = t.Object(
  { MetricDataQueries: t.Intersect([MetricDataQueriesSchema, t.Unknown()]) },
  { description: 'Describes a custom scaling metric for a predictive scaling policy.' },
)

export const PredictiveScalingCustomizedLoadMetricSchema = t.Object(
  { MetricDataQueries: t.Intersect([MetricDataQueriesSchema, t.Unknown()]) },
  { description: 'Describes a custom load metric for a predictive scaling policy.' },
)

export const PredictiveScalingCustomizedCapacityMetricSchema = t.Object(
  { MetricDataQueries: t.Intersect([MetricDataQueriesSchema, t.Unknown()]) },
  { description: 'Describes a customized capacity metric for a predictive scaling policy.' },
)

export const PredictiveScalingMetricSpecificationSchema = t.Object(
  {
    TargetValue: t.Intersect([MetricScaleSchema, t.Unknown()]),
    PredefinedMetricPairSpecification: t.Optional(
      t.Intersect([PredictiveScalingPredefinedMetricPairSchema, t.Unknown()]),
    ),
    PredefinedScalingMetricSpecification: t.Optional(
      t.Intersect([PredictiveScalingPredefinedScalingMetricSchema, t.Unknown()]),
    ),
    PredefinedLoadMetricSpecification: t.Optional(
      t.Intersect([PredictiveScalingPredefinedLoadMetricSchema, t.Unknown()]),
    ),
    CustomizedScalingMetricSpecification: t.Optional(
      t.Intersect([PredictiveScalingCustomizedScalingMetricSchema, t.Unknown()]),
    ),
    CustomizedLoadMetricSpecification: t.Optional(
      t.Intersect([PredictiveScalingCustomizedLoadMetricSchema, t.Unknown()]),
    ),
    CustomizedCapacityMetricSpecification: t.Optional(
      t.Intersect([PredictiveScalingCustomizedCapacityMetricSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>This structure specifies the metrics and target utilization settings for a predictive scaling policy. </p> <p>You must specify either a metric pair, or a load metric and a scaling metric individually. Specifying a metric pair instead of individual metrics provides a simpler way to configure metrics for a scaling policy. You choose the metric pair, and the policy automatically knows the correct sum and average statistics to use for the load metric and the scaling metric.</p> <p>Example</p> <ul> <li> <p>You create a predictive scaling policy and specify <code>ALBRequestCount</code> as the value for the metric pair and <code>1000.0</code> as the target value. For this type of metric, you must provide the metric dimension for the corresponding target group, so you also provide a resource label for the Application Load Balancer target group that is attached to your Auto Scaling group.</p> </li> <li> <p>The number of requests the target group receives per minute provides the load metric, and the request count averaged between the members of the target group provides the scaling metric. In CloudWatch, this refers to the <code>RequestCount</code> and <code>RequestCountPerTarget</code> metrics, respectively.</p> </li> <li> <p>For optimal use of predictive scaling, you adhere to the best practice of using a dynamic scaling policy to automatically scale between the minimum capacity and maximum capacity in response to real-time changes in resource utilization.</p> </li> <li> <p>Amazon EC2 Auto Scaling consumes data points for the load metric over the last 14 days and creates an hourly load forecast for predictive scaling. (A minimum of 24 hours of data is required.)</p> </li> <li> <p>After creating the load forecast, Amazon EC2 Auto Scaling determines when to reduce or increase the capacity of your Auto Scaling group in each hour of the forecast period so that the average number of requests received by each instance is as close to 1000 requests per minute as possible at all times.</p> </li> </ul> <p>For information about using custom metrics with predictive scaling, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  },
)

export const PredictiveScalingMetricSpecificationsSchema = t.Array(
  PredictiveScalingMetricSpecificationSchema,
)

export const PredictiveScalingModeSchema = t.UnionEnum(['ForecastAndScale', 'ForecastOnly'], {
  default: undefined,
})

export const PredictiveScalingSchedulingBufferTimeSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
})

export const PredictiveScalingMaxCapacityBreachBehaviorSchema = t.UnionEnum(
  ['HonorMaxCapacity', 'IncreaseMaxCapacity'],
  { default: undefined },
)

export const PredictiveScalingMaxCapacityBufferSchema = t.Integer({ minimum: 0, maximum: 100 })

export const PredictiveScalingConfigurationSchema = t.Object(
  {
    MetricSpecifications: t.Intersect([PredictiveScalingMetricSpecificationsSchema, t.Unknown()]),
    Mode: t.Optional(t.Intersect([PredictiveScalingModeSchema, t.Unknown()])),
    SchedulingBufferTime: t.Optional(
      t.Intersect([PredictiveScalingSchedulingBufferTimeSchema, t.Unknown()]),
    ),
    MaxCapacityBreachBehavior: t.Optional(
      t.Intersect([PredictiveScalingMaxCapacityBreachBehaviorSchema, t.Unknown()]),
    ),
    MaxCapacityBuffer: t.Optional(
      t.Intersect([PredictiveScalingMaxCapacityBufferSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Represents a predictive scaling policy configuration to use with Amazon EC2 Auto Scaling.',
  },
)

export const ScalingPolicySchema = t.Object(
  {
    AutoScalingGroupName: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    PolicyName: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    PolicyARN: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    PolicyType: t.Optional(t.Intersect([XmlStringMaxLen64Schema, t.Unknown()])),
    AdjustmentType: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    MinAdjustmentStep: t.Optional(t.Intersect([MinAdjustmentStepSchema, t.Unknown()])),
    MinAdjustmentMagnitude: t.Optional(t.Intersect([MinAdjustmentMagnitudeSchema, t.Unknown()])),
    ScalingAdjustment: t.Optional(t.Intersect([PolicyIncrementSchema, t.Unknown()])),
    Cooldown: t.Optional(t.Intersect([CooldownSchema, t.Unknown()])),
    StepAdjustments: t.Optional(t.Intersect([StepAdjustmentsSchema, t.Unknown()])),
    MetricAggregationType: t.Optional(t.Intersect([XmlStringMaxLen32Schema, t.Unknown()])),
    EstimatedInstanceWarmup: t.Optional(t.Intersect([EstimatedInstanceWarmupSchema, t.Unknown()])),
    Alarms: t.Optional(t.Intersect([AlarmsSchema, t.Unknown()])),
    TargetTrackingConfiguration: t.Optional(
      t.Intersect([TargetTrackingConfigurationSchema, t.Unknown()]),
    ),
    Enabled: t.Optional(t.Intersect([ScalingPolicyEnabledSchema, t.Unknown()])),
    PredictiveScalingConfiguration: t.Optional(
      t.Intersect([PredictiveScalingConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a scaling policy.' },
)

export const ScalingPoliciesSchema = t.Array(ScalingPolicySchema)

export const PoliciesTypeSchema = t.Object(
  {
    ScalingPolicies: t.Optional(t.Intersect([ScalingPoliciesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  {
    example: {
      ScalingPolicies: [
        {
          AdjustmentType: 'ChangeInCapacity',
          Alarms: [],
          AutoScalingGroupName: 'my-auto-scaling-group',
          PolicyARN:
            'arn:aws:autoscaling:us-west-2:123456789012:scalingPolicy:2233f3d7-6290-403b-b632-93c553560106:autoScalingGroupName/my-auto-scaling-group:policyName/ScaleIn',
          PolicyName: 'ScaleIn',
          ScalingAdjustment: -1,
        },
        {
          AdjustmentType: 'PercentChangeInCapacity',
          Alarms: [],
          AutoScalingGroupName: 'my-auto-scaling-group',
          Cooldown: 60,
          MinAdjustmentStep: 2,
          PolicyARN:
            'arn:aws:autoscaling:us-west-2:123456789012:scalingPolicy:2b435159-cf77-4e89-8c0e-d63b497baad7:autoScalingGroupName/my-auto-scaling-group:policyName/ScalePercentChange',
          PolicyName: 'ScalePercentChange',
          ScalingAdjustment: 25,
        },
      ],
    },
  },
)

export const ScalingActivityStatusCodeSchema = t.UnionEnum(
  [
    'PendingSpotBidPlacement',
    'WaitingForSpotInstanceRequestId',
    'WaitingForSpotInstanceId',
    'WaitingForInstanceId',
    'PreInService',
    'InProgress',
    'WaitingForELBConnectionDraining',
    'MidLifecycleAction',
    'WaitingForInstanceWarmup',
    'Successful',
    'Failed',
    'Cancelled',
    'WaitingForConnectionDraining',
  ],
  { default: undefined },
)

export const ProgressSchema = t.Integer({ maximum: 9007199254740991 })

export const AutoScalingGroupStateSchema = t.String({ minLength: 1, maxLength: 32 })

export const ActivitySchema = t.Object(
  {
    ActivityId: t.Intersect([XmlStringSchema, t.Unknown()]),
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    Description: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    Cause: t.Intersect([XmlStringMaxLen1023Schema, t.Unknown()]),
    StartTime: t.Intersect([TimestampTypeSchema, t.Unknown()]),
    EndTime: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    StatusCode: t.Intersect([ScalingActivityStatusCodeSchema, t.Unknown()]),
    StatusMessage: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    Progress: t.Optional(t.Intersect([ProgressSchema, t.Unknown()])),
    Details: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    AutoScalingGroupState: t.Optional(t.Intersect([AutoScalingGroupStateSchema, t.Unknown()])),
    AutoScalingGroupARN: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  },
  {
    description:
      'Describes scaling activity, which is a long-running process that represents a change to your Auto Scaling group, such as changing its size or replacing an instance.',
  },
)

export const ActivitiesSchema = t.Array(ActivitySchema)

export const ActivitiesTypeSchema = t.Object(
  {
    Activities: t.Intersect([ActivitiesSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  {
    example: {
      Activities: [
        {
          ActivityId: 'f9f2d65b-f1f2-43e7-b46d-d86756459699',
          AutoScalingGroupARN:
            'arn:aws:autoscaling:us-east-1:123456789012:autoScalingGroup:12345678-1234-1234-1234-123456789012:autoScalingGroupName/my-auto-scaling-group',
          AutoScalingGroupName: 'my-auto-scaling-group',
          Cause:
            'At 2013-08-19T20:53:25Z a user request created an AutoScalingGroup changing the desired capacity from 0 to 1.  At 2013-08-19T20:53:29Z an instance was started in response to a difference between desired and actual capacity, increasing the capacity from 0 to 1.',
          Description: 'Launching a new EC2 instance: i-4ba0837f',
          Details: 'details',
          EndTime: '2013-08-19T20:54:02Z',
          Progress: 100,
          StartTime: '2013-08-19T20:53:29.930Z',
          StatusCode: 'Successful',
        },
      ],
    },
  },
)

export const ProcessTypeSchema = t.Object(
  { ProcessName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]) },
  {
    description:
      '<p>Describes a process type.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-suspend-resume-processes.html#process-types">Scaling processes</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  },
)

export const ProcessesSchema = t.Array(ProcessTypeSchema)

export const ProcessesTypeSchema = t.Object(
  { Processes: t.Optional(t.Intersect([ProcessesSchema, t.Unknown()])) },
  {
    example: {
      Processes: [
        { ProcessName: 'AZRebalance' },
        { ProcessName: 'AddToLoadBalancer' },
        { ProcessName: 'AlarmNotification' },
        { ProcessName: 'HealthCheck' },
        { ProcessName: 'Launch' },
        { ProcessName: 'ReplaceUnhealthy' },
        { ProcessName: 'ScheduledActions' },
        { ProcessName: 'Terminate' },
      ],
    },
  },
)

export const ScheduledUpdateGroupActionSchema = t.Object(
  {
    AutoScalingGroupName: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    ScheduledActionName: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    ScheduledActionARN: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    Time: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    Recurrence: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    MinSize: t.Optional(t.Intersect([AutoScalingGroupMinSizeSchema, t.Unknown()])),
    MaxSize: t.Optional(t.Intersect([AutoScalingGroupMaxSizeSchema, t.Unknown()])),
    DesiredCapacity: t.Optional(t.Intersect([AutoScalingGroupDesiredCapacitySchema, t.Unknown()])),
    TimeZone: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
  },
  { description: 'Describes a scheduled scaling action.' },
)

export const ScheduledUpdateGroupActionsSchema = t.Array(ScheduledUpdateGroupActionSchema)

export const ScheduledActionsTypeSchema = t.Object(
  {
    ScheduledUpdateGroupActions: t.Optional(
      t.Intersect([ScheduledUpdateGroupActionsSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  {
    example: {
      ScheduledUpdateGroupActions: [
        {
          AutoScalingGroupName: 'my-auto-scaling-group',
          DesiredCapacity: 4,
          MaxSize: 6,
          MinSize: 2,
          Recurrence: '30 0 1 12 0',
          ScheduledActionARN:
            'arn:aws:autoscaling:us-west-2:123456789012:scheduledUpdateGroupAction:8e86b655-b2e6-4410-8f29-b4f094d6871c:autoScalingGroupName/my-auto-scaling-group:scheduledActionName/my-scheduled-action',
          ScheduledActionName: 'my-scheduled-action',
          StartTime: '2016-12-01T00:30:00Z',
          Time: '2016-12-01T00:30:00Z',
        },
      ],
    },
  },
)

export const TagsTypeSchema = t.Object(
  {
    Tags: t.Optional(t.Intersect([TagDescriptionListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  {
    example: {
      Tags: [
        {
          Key: 'Dept',
          PropagateAtLaunch: true,
          ResourceId: 'my-auto-scaling-group',
          ResourceType: 'auto-scaling-group',
          Value: 'Research',
        },
        {
          Key: 'Role',
          PropagateAtLaunch: true,
          ResourceId: 'my-auto-scaling-group',
          ResourceType: 'auto-scaling-group',
          Value: 'WebServer',
        },
      ],
    },
  },
)

export const DescribeTerminationPolicyTypesAnswerSchema = t.Object(
  { TerminationPolicyTypes: t.Optional(t.Intersect([TerminationPoliciesSchema, t.Unknown()])) },
  {
    example: {
      TerminationPolicyTypes: [
        'ClosestToNextInstanceHour',
        'Default',
        'NewestInstance',
        'OldestInstance',
        'OldestLaunchConfiguration',
      ],
    },
  },
)

export const TrafficSourceStateSchema = t.Object(
  {
    TrafficSource: t.Optional(t.Intersect([XmlStringMaxLen511Schema, t.Unknown()])),
    State: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    Identifier: t.Optional(t.Intersect([XmlStringMaxLen511Schema, t.Unknown()])),
    Type: t.Optional(t.Intersect([XmlStringMaxLen511Schema, t.Unknown()])),
  },
  { description: 'Describes the state of a traffic source.' },
)

export const TrafficSourceStatesSchema = t.Array(TrafficSourceStateSchema)

export const DescribeTrafficSourcesResponseSchema = t.Object(
  {
    TrafficSources: t.Optional(t.Intersect([TrafficSourceStatesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  {
    example: {
      NextToken: '',
      TrafficSources: [
        {
          Identifier: 'arn:aws:vpc-lattice:us-west-2:123456789012:targetgroup/tg-0e2f2665eEXAMPLE',
          State: 'InService',
          Type: 'vpc-lattice',
        },
      ],
    },
  },
)

export const DescribeWarmPoolAnswerSchema = t.Object({
  WarmPoolConfiguration: t.Optional(t.Intersect([WarmPoolConfigurationSchema, t.Unknown()])),
  Instances: t.Optional(t.Intersect([InstancesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
})

export const DetachInstancesAnswerSchema = t.Object(
  { Activities: t.Optional(t.Intersect([ActivitiesSchema, t.Unknown()])) },
  {
    example: {
      Activities: [
        {
          ActivityId: '5091cb52-547a-47ce-a236-c9ccbc2cb2c9',
          AutoScalingGroupName: 'my-auto-scaling-group',
          Cause:
            'At 2015-04-12T15:02:16Z instance i-93633f9b was detached in response to a user request, shrinking the capacity from 2 to 1.',
          Description: 'Detaching EC2 instance: i-93633f9b',
          Details: 'details',
          Progress: 50,
          StartTime: '2015-04-12T15:02:16.179Z',
          StatusCode: 'InProgress',
        },
      ],
    },
  },
)

export const DetachLoadBalancerTargetGroupsResultTypeSchema = t.Object({})

export const DetachLoadBalancersResultTypeSchema = t.Object({})

export const DetachTrafficSourcesResultTypeSchema = t.Object({}, { example: {} })

export const EnterStandbyAnswerSchema = t.Object(
  { Activities: t.Optional(t.Intersect([ActivitiesSchema, t.Unknown()])) },
  {
    example: {
      Activities: [
        {
          ActivityId: 'ffa056b4-6ed3-41ba-ae7c-249dfae6eba1',
          AutoScalingGroupName: 'my-auto-scaling-group',
          Cause:
            'At 2015-04-12T15:10:23Z instance i-93633f9b was moved to standby in response to a user request, shrinking the capacity from 2 to 1.',
          Description: 'Moving EC2 instance to Standby: i-93633f9b',
          Details: 'details',
          Progress: 50,
          StartTime: '2015-04-12T15:10:23.640Z',
          StatusCode: 'InProgress',
        },
      ],
    },
  },
)

export const ExitStandbyAnswerSchema = t.Object(
  { Activities: t.Optional(t.Intersect([ActivitiesSchema, t.Unknown()])) },
  {
    example: {
      Activities: [
        {
          ActivityId: '142928e1-a2dc-453a-9b24-b85ad6735928',
          AutoScalingGroupName: 'my-auto-scaling-group',
          Cause:
            'At 2015-04-12T15:14:29Z instance i-93633f9b was moved out of standby in response to a user request, increasing the capacity from 1 to 2.',
          Description: 'Moving EC2 instance out of Standby: i-93633f9b',
          Details: 'details',
          Progress: 30,
          StartTime: '2015-04-12T15:14:29.886Z',
          StatusCode: 'PreInService',
        },
      ],
    },
  },
)

export const PredictiveScalingForecastTimestampsSchema = t.Array(TimestampTypeSchema)

export const PredictiveScalingForecastValuesSchema = t.Array(MetricScaleSchema)

export const LoadForecastSchema = t.Object(
  {
    Timestamps: t.Intersect([PredictiveScalingForecastTimestampsSchema, t.Unknown()]),
    Values: t.Intersect([PredictiveScalingForecastValuesSchema, t.Unknown()]),
    MetricSpecification: t.Intersect([PredictiveScalingMetricSpecificationSchema, t.Unknown()]),
  },
  {
    description:
      'A <code>GetPredictiveScalingForecast</code> call returns the load forecast for a predictive scaling policy. This structure includes the data points for that load forecast, along with the timestamps of those data points and the metric specification. ',
  },
)

export const LoadForecastsSchema = t.Array(LoadForecastSchema)

export const CapacityForecastSchema = t.Object(
  {
    Timestamps: t.Intersect([PredictiveScalingForecastTimestampsSchema, t.Unknown()]),
    Values: t.Intersect([PredictiveScalingForecastValuesSchema, t.Unknown()]),
  },
  {
    description:
      'A <code>GetPredictiveScalingForecast</code> call returns the capacity forecast for a predictive scaling policy. This structure includes the data points for that capacity forecast, along with the timestamps of those data points. ',
  },
)

export const GetPredictiveScalingForecastAnswerSchema = t.Object({
  LoadForecast: t.Intersect([LoadForecastsSchema, t.Unknown()]),
  CapacityForecast: t.Intersect([CapacityForecastSchema, t.Unknown()]),
  UpdateTime: t.Intersect([TimestampTypeSchema, t.Unknown()]),
})

export const PutLifecycleHookAnswerSchema = t.Object({})

export const PolicyARNTypeSchema = t.Object(
  {
    PolicyARN: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    Alarms: t.Optional(t.Intersect([AlarmsSchema, t.Unknown()])),
  },
  {
    example: {
      Alarms: [
        {
          AlarmARN:
            'arn:aws:cloudwatch:us-west-2:123456789012:alarm:TargetTracking-my-asg-AlarmHigh-fc0e4183-23ac-497e-9992-691c9980c38e',
          AlarmName: 'TargetTracking-my-asg-AlarmHigh-fc0e4183-23ac-497e-9992-691c9980c38e',
        },
        {
          AlarmARN:
            'arn:aws:cloudwatch:us-west-2:123456789012:alarm:TargetTracking-my-asg-AlarmLow-61a39305-ed0c-47af-bd9e-471a352ee1a2',
          AlarmName: 'TargetTracking-my-asg-AlarmLow-61a39305-ed0c-47af-bd9e-471a352ee1a2',
        },
      ],
      PolicyARN:
        'arn:aws:autoscaling:us-west-2:123456789012:scalingPolicy:228f02c2-c665-4bfd-aaac-8b04080bea3c:autoScalingGroupName/my-auto-scaling-group:policyName/alb1000-target-tracking-scaling-policy',
    },
    description: 'Contains the output of PutScalingPolicy.',
  },
)

export const PutWarmPoolAnswerSchema = t.Object({})

export const RecordLifecycleActionHeartbeatAnswerSchema = t.Object({})

export const RollbackInstanceRefreshAnswerSchema = t.Object({
  InstanceRefreshId: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
})

export const IrreversibleInstanceRefreshFaultSchema = t.Unknown()

export const SetInstanceProtectionAnswerSchema = t.Object({})

export const StartInstanceRefreshAnswerSchema = t.Object(
  { InstanceRefreshId: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])) },
  { example: { InstanceRefreshId: '08b91cf7-8fa6-48af-b6a6-d227f40f1b9b' } },
)

export const InstanceRefreshInProgressFaultSchema = t.Unknown()

export const ActivityTypeSchema = t.Object({
  Activity: t.Optional(t.Intersect([ActivitySchema, t.Unknown()])),
})

export const ActivityIdsSchema = t.Array(XmlStringSchema)

export const InstanceIdsSchema = t.Array(XmlStringMaxLen19Schema)

export const AttachInstancesQuerySchema = t.Object(
  {
    InstanceIds: t.Optional(t.Intersect([InstanceIdsSchema, t.Unknown()])),
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
  },
  { title: 'AttachInstancesQuery' },
)

export const AttachLoadBalancerTargetGroupsTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    TargetGroupARNs: t.Intersect([TargetGroupARNsSchema, t.Unknown()]),
  },
  { title: 'AttachLoadBalancerTargetGroupsType' },
)

export const AttachLoadBalancersTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    LoadBalancerNames: t.Intersect([LoadBalancerNamesSchema, t.Unknown()]),
  },
  { title: 'AttachLoadBalancersType' },
)

export const AttachTrafficSourcesTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    TrafficSources: t.Intersect([TrafficSourcesSchema, t.Unknown()]),
  },
  { title: 'AttachTrafficSourcesType' },
)

export const AutoScalingGroupNamesSchema = t.Array(XmlStringMaxLen255Schema)

export const MaxRecordsSchema = t.Integer({ maximum: 9007199254740991 })

export const FiltersSchema = t.Array(FilterSchema)

export const AutoScalingGroupNamesTypeSchema = t.Object(
  {
    AutoScalingGroupNames: t.Optional(t.Intersect([AutoScalingGroupNamesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([MaxRecordsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'AutoScalingGroupNamesType' },
)

export const ScheduledActionNamesSchema = t.Array(XmlStringMaxLen255Schema)

export const BatchDeleteScheduledActionTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    ScheduledActionNames: t.Intersect([ScheduledActionNamesSchema, t.Unknown()]),
  },
  { title: 'BatchDeleteScheduledActionType' },
)

export const ScheduledUpdateGroupActionRequestsSchema = t.Array(
  ScheduledUpdateGroupActionRequestSchema,
)

export const BatchPutScheduledUpdateGroupActionTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    ScheduledUpdateGroupActions: t.Intersect([
      ScheduledUpdateGroupActionRequestsSchema,
      t.Unknown(),
    ]),
  },
  { title: 'BatchPutScheduledUpdateGroupActionType' },
)

export const CancelInstanceRefreshTypeSchema = t.Object(
  { AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]) },
  { title: 'CancelInstanceRefreshType' },
)

export const LifecycleActionTokenSchema = t.String({ minLength: 36, maxLength: 36 })

export const CompleteLifecycleActionTypeSchema = t.Object(
  {
    LifecycleHookName: t.Intersect([AsciiStringMaxLen255Schema, t.Unknown()]),
    AutoScalingGroupName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    LifecycleActionToken: t.Optional(t.Intersect([LifecycleActionTokenSchema, t.Unknown()])),
    LifecycleActionResult: t.Intersect([LifecycleActionResultSchema, t.Unknown()]),
    InstanceId: t.Optional(t.Intersect([XmlStringMaxLen19Schema, t.Unknown()])),
  },
  { title: 'CompleteLifecycleActionType' },
)

export const LifecycleHookSpecificationsSchema = t.Array(LifecycleHookSpecificationSchema)

export const TagsSchema = t.Array(TagSchema)

export const CreateAutoScalingGroupTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    LaunchConfigurationName: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    LaunchTemplate: t.Optional(t.Intersect([LaunchTemplateSpecificationSchema, t.Unknown()])),
    MixedInstancesPolicy: t.Optional(t.Intersect([MixedInstancesPolicySchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([XmlStringMaxLen19Schema, t.Unknown()])),
    MinSize: t.Intersect([AutoScalingGroupMinSizeSchema, t.Unknown()]),
    MaxSize: t.Intersect([AutoScalingGroupMaxSizeSchema, t.Unknown()]),
    DesiredCapacity: t.Optional(t.Intersect([AutoScalingGroupDesiredCapacitySchema, t.Unknown()])),
    DefaultCooldown: t.Optional(t.Intersect([CooldownSchema, t.Unknown()])),
    AvailabilityZones: t.Optional(t.Intersect([AvailabilityZonesSchema, t.Unknown()])),
    LoadBalancerNames: t.Optional(t.Intersect([LoadBalancerNamesSchema, t.Unknown()])),
    TargetGroupARNs: t.Optional(t.Intersect([TargetGroupARNsSchema, t.Unknown()])),
    HealthCheckType: t.Optional(t.Intersect([XmlStringMaxLen32Schema, t.Unknown()])),
    HealthCheckGracePeriod: t.Optional(t.Intersect([HealthCheckGracePeriodSchema, t.Unknown()])),
    PlacementGroup: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    VPCZoneIdentifier: t.Optional(t.Intersect([XmlStringMaxLen2047Schema, t.Unknown()])),
    TerminationPolicies: t.Optional(t.Intersect([TerminationPoliciesSchema, t.Unknown()])),
    NewInstancesProtectedFromScaleIn: t.Optional(
      t.Intersect([InstanceProtectedSchema, t.Unknown()]),
    ),
    CapacityRebalance: t.Optional(t.Intersect([CapacityRebalanceEnabledSchema, t.Unknown()])),
    LifecycleHookSpecificationList: t.Optional(
      t.Intersect([LifecycleHookSpecificationsSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    ServiceLinkedRoleARN: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    MaxInstanceLifetime: t.Optional(t.Intersect([MaxInstanceLifetimeSchema, t.Unknown()])),
    Context: t.Optional(t.Intersect([ContextSchema, t.Unknown()])),
    DesiredCapacityType: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    DefaultInstanceWarmup: t.Optional(t.Intersect([DefaultInstanceWarmupSchema, t.Unknown()])),
    TrafficSources: t.Optional(t.Intersect([TrafficSourcesSchema, t.Unknown()])),
  },
  { title: 'CreateAutoScalingGroupType' },
)

export const CreateLaunchConfigurationTypeSchema = t.Object(
  {
    LaunchConfigurationName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    ImageId: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    KeyName: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([SecurityGroupsSchema, t.Unknown()])),
    ClassicLinkVPCId: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    ClassicLinkVPCSecurityGroups: t.Optional(
      t.Intersect([ClassicLinkVPCSecurityGroupsSchema, t.Unknown()]),
    ),
    UserData: t.Optional(t.Intersect([XmlStringUserDataSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([XmlStringMaxLen19Schema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    KernelId: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    RamdiskId: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    BlockDeviceMappings: t.Optional(t.Intersect([BlockDeviceMappingsSchema, t.Unknown()])),
    InstanceMonitoring: t.Optional(t.Intersect([InstanceMonitoringSchema, t.Unknown()])),
    SpotPrice: t.Optional(t.Intersect([SpotPriceSchema, t.Unknown()])),
    IamInstanceProfile: t.Optional(t.Intersect([XmlStringMaxLen1600Schema, t.Unknown()])),
    EbsOptimized: t.Optional(t.Intersect([EbsOptimizedSchema, t.Unknown()])),
    AssociatePublicIpAddress: t.Optional(
      t.Intersect([AssociatePublicIpAddressSchema, t.Unknown()]),
    ),
    PlacementTenancy: t.Optional(t.Intersect([XmlStringMaxLen64Schema, t.Unknown()])),
    MetadataOptions: t.Optional(t.Intersect([InstanceMetadataOptionsSchema, t.Unknown()])),
  },
  { title: 'CreateLaunchConfigurationType' },
)

export const CreateOrUpdateTagsTypeSchema = t.Object(
  { Tags: t.Intersect([TagsSchema, t.Unknown()]) },
  { title: 'CreateOrUpdateTagsType' },
)

export const ForceDeleteSchema = t.Boolean()

export const DeleteAutoScalingGroupTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    ForceDelete: t.Optional(t.Intersect([ForceDeleteSchema, t.Unknown()])),
  },
  { title: 'DeleteAutoScalingGroupType' },
)

export const DeleteLifecycleHookTypeSchema = t.Object(
  {
    LifecycleHookName: t.Intersect([AsciiStringMaxLen255Schema, t.Unknown()]),
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
  },
  { title: 'DeleteLifecycleHookType' },
)

export const DeleteNotificationConfigurationTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    TopicARN: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
  },
  { title: 'DeleteNotificationConfigurationType' },
)

export const DeletePolicyTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    PolicyName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'DeletePolicyType' },
)

export const DeleteScheduledActionTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    ScheduledActionName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
  },
  { title: 'DeleteScheduledActionType' },
)

export const DeleteTagsTypeSchema = t.Object(
  { Tags: t.Intersect([TagsSchema, t.Unknown()]) },
  { title: 'DeleteTagsType' },
)

export const DeleteWarmPoolTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    ForceDelete: t.Optional(t.Intersect([ForceDeleteSchema, t.Unknown()])),
  },
  { title: 'DeleteWarmPoolType' },
)

export const DescribeAutoScalingInstancesTypeSchema = t.Object(
  {
    InstanceIds: t.Optional(t.Intersect([InstanceIdsSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([MaxRecordsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  { title: 'DescribeAutoScalingInstancesType' },
)

export const InstanceRefreshIdsSchema = t.Array(XmlStringMaxLen255Schema)

export const DescribeInstanceRefreshesTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    InstanceRefreshIds: t.Optional(t.Intersect([InstanceRefreshIdsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([MaxRecordsSchema, t.Unknown()])),
  },
  { title: 'DescribeInstanceRefreshesType' },
)

export const LifecycleHookNamesSchema = t.Array(AsciiStringMaxLen255Schema, { maxItems: 50 })

export const DescribeLifecycleHooksTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    LifecycleHookNames: t.Optional(t.Intersect([LifecycleHookNamesSchema, t.Unknown()])),
  },
  { title: 'DescribeLifecycleHooksType' },
)

export const DescribeLoadBalancerTargetGroupsRequestSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([MaxRecordsSchema, t.Unknown()])),
  },
  { title: 'DescribeLoadBalancerTargetGroupsRequest' },
)

export const DescribeLoadBalancersRequestSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([MaxRecordsSchema, t.Unknown()])),
  },
  { title: 'DescribeLoadBalancersRequest' },
)

export const DescribeNotificationConfigurationsTypeSchema = t.Object(
  {
    AutoScalingGroupNames: t.Optional(t.Intersect([AutoScalingGroupNamesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([MaxRecordsSchema, t.Unknown()])),
  },
  { title: 'DescribeNotificationConfigurationsType' },
)

export const PolicyNamesSchema = t.Array(ResourceNameSchema)

export const PolicyTypesSchema = t.Array(XmlStringMaxLen64Schema)

export const DescribePoliciesTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    PolicyNames: t.Optional(t.Intersect([PolicyNamesSchema, t.Unknown()])),
    PolicyTypes: t.Optional(t.Intersect([PolicyTypesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([MaxRecordsSchema, t.Unknown()])),
  },
  { title: 'DescribePoliciesType' },
)

export const IncludeDeletedGroupsSchema = t.Boolean()

export const DescribeScalingActivitiesTypeSchema = t.Object(
  {
    ActivityIds: t.Optional(t.Intersect([ActivityIdsSchema, t.Unknown()])),
    AutoScalingGroupName: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    IncludeDeletedGroups: t.Optional(t.Intersect([IncludeDeletedGroupsSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([MaxRecordsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  { title: 'DescribeScalingActivitiesType' },
)

export const DescribeScheduledActionsTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    ScheduledActionNames: t.Optional(t.Intersect([ScheduledActionNamesSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([MaxRecordsSchema, t.Unknown()])),
  },
  { title: 'DescribeScheduledActionsType' },
)

export const DescribeTagsTypeSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([MaxRecordsSchema, t.Unknown()])),
  },
  { title: 'DescribeTagsType' },
)

export const DescribeTrafficSourcesRequestSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    TrafficSourceType: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([MaxRecordsSchema, t.Unknown()])),
  },
  { title: 'DescribeTrafficSourcesRequest' },
)

export const DescribeWarmPoolTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    MaxRecords: t.Optional(t.Intersect([MaxRecordsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
  },
  { title: 'DescribeWarmPoolType' },
)

export const ShouldDecrementDesiredCapacitySchema = t.Boolean()

export const DetachInstancesQuerySchema = t.Object(
  {
    InstanceIds: t.Optional(t.Intersect([InstanceIdsSchema, t.Unknown()])),
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    ShouldDecrementDesiredCapacity: t.Intersect([
      ShouldDecrementDesiredCapacitySchema,
      t.Unknown(),
    ]),
  },
  { title: 'DetachInstancesQuery' },
)

export const DetachLoadBalancerTargetGroupsTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    TargetGroupARNs: t.Intersect([TargetGroupARNsSchema, t.Unknown()]),
  },
  { title: 'DetachLoadBalancerTargetGroupsType' },
)

export const DetachLoadBalancersTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    LoadBalancerNames: t.Intersect([LoadBalancerNamesSchema, t.Unknown()]),
  },
  { title: 'DetachLoadBalancersType' },
)

export const DetachTrafficSourcesTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    TrafficSources: t.Intersect([TrafficSourcesSchema, t.Unknown()]),
  },
  { title: 'DetachTrafficSourcesType' },
)

export const MetricsSchema = t.Array(XmlStringMaxLen255Schema)

export const DisableMetricsCollectionQuerySchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    Metrics: t.Optional(t.Intersect([MetricsSchema, t.Unknown()])),
  },
  { title: 'DisableMetricsCollectionQuery' },
)

export const EnableMetricsCollectionQuerySchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    Metrics: t.Optional(t.Intersect([MetricsSchema, t.Unknown()])),
    Granularity: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
  },
  { title: 'EnableMetricsCollectionQuery' },
)

export const EnterStandbyQuerySchema = t.Object(
  {
    InstanceIds: t.Optional(t.Intersect([InstanceIdsSchema, t.Unknown()])),
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    ShouldDecrementDesiredCapacity: t.Intersect([
      ShouldDecrementDesiredCapacitySchema,
      t.Unknown(),
    ]),
  },
  { title: 'EnterStandbyQuery' },
)

export const HonorCooldownSchema = t.Boolean()

export const ExecutePolicyTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    PolicyName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    HonorCooldown: t.Optional(t.Intersect([HonorCooldownSchema, t.Unknown()])),
    MetricValue: t.Optional(t.Intersect([MetricScaleSchema, t.Unknown()])),
    BreachThreshold: t.Optional(t.Intersect([MetricScaleSchema, t.Unknown()])),
  },
  { title: 'ExecutePolicyType' },
)

export const ExitStandbyQuerySchema = t.Object(
  {
    InstanceIds: t.Optional(t.Intersect([InstanceIdsSchema, t.Unknown()])),
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
  },
  { title: 'ExitStandbyQuery' },
)

export const GetPredictiveScalingForecastTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    PolicyName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    StartTime: t.Intersect([TimestampTypeSchema, t.Unknown()]),
    EndTime: t.Intersect([TimestampTypeSchema, t.Unknown()]),
  },
  { title: 'GetPredictiveScalingForecastType' },
)

export const LaunchConfigurationNameTypeSchema = t.Object(
  { LaunchConfigurationName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]) },
  { title: 'LaunchConfigurationNameType' },
)

export const LaunchConfigurationNamesSchema = t.Array(XmlStringMaxLen255Schema)

export const LaunchConfigurationNamesTypeSchema = t.Object(
  {
    LaunchConfigurationNames: t.Optional(
      t.Intersect([LaunchConfigurationNamesSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([XmlStringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([MaxRecordsSchema, t.Unknown()])),
  },
  { title: 'LaunchConfigurationNamesType' },
)

export const ProcessNamesSchema = t.Array(XmlStringMaxLen255Schema)

export const ProtectedFromScaleInSchema = t.Boolean()

export const PutLifecycleHookTypeSchema = t.Object(
  {
    LifecycleHookName: t.Intersect([AsciiStringMaxLen255Schema, t.Unknown()]),
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    LifecycleTransition: t.Optional(t.Intersect([LifecycleTransitionSchema, t.Unknown()])),
    RoleARN: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    NotificationTargetARN: t.Optional(
      t.Intersect([NotificationTargetResourceNameSchema, t.Unknown()]),
    ),
    NotificationMetadata: t.Optional(t.Intersect([XmlStringMaxLen1023Schema, t.Unknown()])),
    HeartbeatTimeout: t.Optional(t.Intersect([HeartbeatTimeoutSchema, t.Unknown()])),
    DefaultResult: t.Optional(t.Intersect([LifecycleActionResultSchema, t.Unknown()])),
  },
  { title: 'PutLifecycleHookType' },
)

export const PutNotificationConfigurationTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    TopicARN: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    NotificationTypes: t.Intersect([AutoScalingNotificationTypesSchema, t.Unknown()]),
  },
  { title: 'PutNotificationConfigurationType' },
)

export const PutScalingPolicyTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    PolicyName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    PolicyType: t.Optional(t.Intersect([XmlStringMaxLen64Schema, t.Unknown()])),
    AdjustmentType: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    MinAdjustmentStep: t.Optional(t.Intersect([MinAdjustmentStepSchema, t.Unknown()])),
    MinAdjustmentMagnitude: t.Optional(t.Intersect([MinAdjustmentMagnitudeSchema, t.Unknown()])),
    ScalingAdjustment: t.Optional(t.Intersect([PolicyIncrementSchema, t.Unknown()])),
    Cooldown: t.Optional(t.Intersect([CooldownSchema, t.Unknown()])),
    MetricAggregationType: t.Optional(t.Intersect([XmlStringMaxLen32Schema, t.Unknown()])),
    StepAdjustments: t.Optional(t.Intersect([StepAdjustmentsSchema, t.Unknown()])),
    EstimatedInstanceWarmup: t.Optional(t.Intersect([EstimatedInstanceWarmupSchema, t.Unknown()])),
    TargetTrackingConfiguration: t.Optional(
      t.Intersect([TargetTrackingConfigurationSchema, t.Unknown()]),
    ),
    Enabled: t.Optional(t.Intersect([ScalingPolicyEnabledSchema, t.Unknown()])),
    PredictiveScalingConfiguration: t.Optional(
      t.Intersect([PredictiveScalingConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'PutScalingPolicyType' },
)

export const PutScheduledUpdateGroupActionTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    ScheduledActionName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    Time: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    Recurrence: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    MinSize: t.Optional(t.Intersect([AutoScalingGroupMinSizeSchema, t.Unknown()])),
    MaxSize: t.Optional(t.Intersect([AutoScalingGroupMaxSizeSchema, t.Unknown()])),
    DesiredCapacity: t.Optional(t.Intersect([AutoScalingGroupDesiredCapacitySchema, t.Unknown()])),
    TimeZone: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
  },
  { title: 'PutScheduledUpdateGroupActionType' },
)

export const PutWarmPoolTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    MaxGroupPreparedCapacity: t.Optional(
      t.Intersect([MaxGroupPreparedCapacitySchema, t.Unknown()]),
    ),
    MinSize: t.Optional(t.Intersect([WarmPoolMinSizeSchema, t.Unknown()])),
    PoolState: t.Optional(t.Intersect([WarmPoolStateSchema, t.Unknown()])),
    InstanceReusePolicy: t.Optional(t.Intersect([InstanceReusePolicySchema, t.Unknown()])),
  },
  { title: 'PutWarmPoolType' },
)

export const RecordLifecycleActionHeartbeatTypeSchema = t.Object(
  {
    LifecycleHookName: t.Intersect([AsciiStringMaxLen255Schema, t.Unknown()]),
    AutoScalingGroupName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    LifecycleActionToken: t.Optional(t.Intersect([LifecycleActionTokenSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([XmlStringMaxLen19Schema, t.Unknown()])),
  },
  { title: 'RecordLifecycleActionHeartbeatType' },
)

export const RefreshStrategySchema = t.Literal('Rolling')

export const RollbackInstanceRefreshTypeSchema = t.Object(
  { AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]) },
  { title: 'RollbackInstanceRefreshType' },
)

export const ScalingProcessQuerySchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    ScalingProcesses: t.Optional(t.Intersect([ProcessNamesSchema, t.Unknown()])),
  },
  { title: 'ScalingProcessQuery' },
)

export const SetDesiredCapacityTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    DesiredCapacity: t.Intersect([AutoScalingGroupDesiredCapacitySchema, t.Unknown()]),
    HonorCooldown: t.Optional(t.Intersect([HonorCooldownSchema, t.Unknown()])),
  },
  { title: 'SetDesiredCapacityType' },
)

export const ShouldRespectGracePeriodSchema = t.Boolean()

export const SetInstanceHealthQuerySchema = t.Object(
  {
    InstanceId: t.Intersect([XmlStringMaxLen19Schema, t.Unknown()]),
    HealthStatus: t.Intersect([XmlStringMaxLen32Schema, t.Unknown()]),
    ShouldRespectGracePeriod: t.Optional(
      t.Intersect([ShouldRespectGracePeriodSchema, t.Unknown()]),
    ),
  },
  { title: 'SetInstanceHealthQuery' },
)

export const SetInstanceProtectionQuerySchema = t.Object(
  {
    InstanceIds: t.Intersect([InstanceIdsSchema, t.Unknown()]),
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    ProtectedFromScaleIn: t.Intersect([ProtectedFromScaleInSchema, t.Unknown()]),
  },
  { title: 'SetInstanceProtectionQuery' },
)

export const StartInstanceRefreshTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    Strategy: t.Optional(t.Intersect([RefreshStrategySchema, t.Unknown()])),
    DesiredConfiguration: t.Optional(t.Intersect([DesiredConfigurationSchema, t.Unknown()])),
    Preferences: t.Optional(t.Intersect([RefreshPreferencesSchema, t.Unknown()])),
  },
  { title: 'StartInstanceRefreshType' },
)

export const TerminateInstanceInAutoScalingGroupTypeSchema = t.Object(
  {
    InstanceId: t.Intersect([XmlStringMaxLen19Schema, t.Unknown()]),
    ShouldDecrementDesiredCapacity: t.Intersect([
      ShouldDecrementDesiredCapacitySchema,
      t.Unknown(),
    ]),
  },
  { title: 'TerminateInstanceInAutoScalingGroupType' },
)

export const UpdateAutoScalingGroupTypeSchema = t.Object(
  {
    AutoScalingGroupName: t.Intersect([XmlStringMaxLen255Schema, t.Unknown()]),
    LaunchConfigurationName: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    LaunchTemplate: t.Optional(t.Intersect([LaunchTemplateSpecificationSchema, t.Unknown()])),
    MixedInstancesPolicy: t.Optional(t.Intersect([MixedInstancesPolicySchema, t.Unknown()])),
    MinSize: t.Optional(t.Intersect([AutoScalingGroupMinSizeSchema, t.Unknown()])),
    MaxSize: t.Optional(t.Intersect([AutoScalingGroupMaxSizeSchema, t.Unknown()])),
    DesiredCapacity: t.Optional(t.Intersect([AutoScalingGroupDesiredCapacitySchema, t.Unknown()])),
    DefaultCooldown: t.Optional(t.Intersect([CooldownSchema, t.Unknown()])),
    AvailabilityZones: t.Optional(t.Intersect([AvailabilityZonesSchema, t.Unknown()])),
    HealthCheckType: t.Optional(t.Intersect([XmlStringMaxLen32Schema, t.Unknown()])),
    HealthCheckGracePeriod: t.Optional(t.Intersect([HealthCheckGracePeriodSchema, t.Unknown()])),
    PlacementGroup: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    VPCZoneIdentifier: t.Optional(t.Intersect([XmlStringMaxLen2047Schema, t.Unknown()])),
    TerminationPolicies: t.Optional(t.Intersect([TerminationPoliciesSchema, t.Unknown()])),
    NewInstancesProtectedFromScaleIn: t.Optional(
      t.Intersect([InstanceProtectedSchema, t.Unknown()]),
    ),
    ServiceLinkedRoleARN: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    MaxInstanceLifetime: t.Optional(t.Intersect([MaxInstanceLifetimeSchema, t.Unknown()])),
    CapacityRebalance: t.Optional(t.Intersect([CapacityRebalanceEnabledSchema, t.Unknown()])),
    Context: t.Optional(t.Intersect([ContextSchema, t.Unknown()])),
    DesiredCapacityType: t.Optional(t.Intersect([XmlStringMaxLen255Schema, t.Unknown()])),
    DefaultInstanceWarmup: t.Optional(t.Intersect([DefaultInstanceWarmupSchema, t.Unknown()])),
  },
  { title: 'UpdateAutoScalingGroupType' },
)
