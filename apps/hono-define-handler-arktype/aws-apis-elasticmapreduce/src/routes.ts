import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const XmlStringMaxLen256Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type XmlStringMaxLen256 = typeof XmlStringMaxLen256Schema.infer

export const InstanceFleetIdSchema = type('string')

export type InstanceFleetId = typeof InstanceFleetIdSchema.infer

export const ArnTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ArnType = typeof ArnTypeSchema.infer

export const AddInstanceFleetOutputSchema = type({
  'ClusterId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The unique identifier of the cluster.'),
  ),
  'InstanceFleetId?': type(InstanceFleetIdSchema).and(
    type('unknown').describe('The unique identifier of the instance fleet.'),
  ),
  'ClusterArn?': type(ArnTypeSchema).and(
    type('unknown').describe('The Amazon Resource Name of the cluster.'),
  ),
})

export type AddInstanceFleetOutput = typeof AddInstanceFleetOutputSchema.infer

export const InstanceFleetTypeSchema = type("'MASTER' | 'CORE' | 'TASK'")

export type InstanceFleetType = typeof InstanceFleetTypeSchema.infer

export const WholeNumberSchema = type('number.integer >= 0')

export type WholeNumber = typeof WholeNumberSchema.infer

export const InstanceTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type InstanceType = typeof InstanceTypeSchema.infer

export const NonNegativeDoubleSchema = type('number >= 0')

export type NonNegativeDouble = typeof NonNegativeDoubleSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const ThroughputValSchema = type('number.integer >= 0')

export type ThroughputVal = typeof ThroughputValSchema.infer

export const VolumeSpecificationSchema = type({
  VolumeType: type(StringSchema).and(
    type('unknown').describe(
      'The volume type. Volume types supported are gp3, gp2, io1, st1, sc1, and standard.',
    ),
  ),
  'Iops?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of I/O operations per second (IOPS) that the volume supports.',
    ),
  ),
  SizeInGB: type(IntegerSchema).and(
    type('unknown').describe(
      'The volume size, in gibibytes (GiB). This can be a number from 1 - 1024. If the volume type is EBS-optimized, the minimum value is 10.',
    ),
  ),
  'Throughput?': type(ThroughputValSchema).and(
    type('unknown').describe(
      'The throughput, in mebibyte per second (MiB/s). This optional parameter can be a number from 125 - 1000 and is valid only for gp3 volumes.',
    ),
  ),
}).describe(
  'EBS volume specifications such as volume type, IOPS, size (GiB) and throughput (MiB/s) that are requested for the EBS volume attached to an EC2 instance in the cluster.',
)

export type VolumeSpecification = typeof VolumeSpecificationSchema.infer

export const EbsBlockDeviceConfigSchema = type({
  VolumeSpecification: type(VolumeSpecificationSchema).and(
    type('unknown').describe(
      'EBS volume specifications such as volume type, IOPS, size (GiB) and throughput (MiB/s) that are requested for the EBS volume attached to an EC2 instance in the cluster.',
    ),
  ),
  'VolumesPerInstance?': type(IntegerSchema).and(
    type('unknown').describe(
      'Number of EBS volumes with a specific volume configuration that are associated with every instance in the instance group',
    ),
  ),
}).describe(
  'Configuration of requested EBS block device associated with the instance group with count of volumes that are associated to every instance.',
)

export type EbsBlockDeviceConfig = typeof EbsBlockDeviceConfigSchema.infer

export const EbsBlockDeviceConfigListSchema = type(EbsBlockDeviceConfigSchema).array()

export type EbsBlockDeviceConfigList = typeof EbsBlockDeviceConfigListSchema.infer

export const BooleanObjectSchema = type('boolean')

export type BooleanObject = typeof BooleanObjectSchema.infer

export const EbsConfigurationSchema = type({
  'EbsBlockDeviceConfigs?': type(EbsBlockDeviceConfigListSchema).and(
    type('unknown').describe(
      'An array of Amazon EBS volume specifications attached to a cluster instance.',
    ),
  ),
  'EbsOptimized?': type(BooleanObjectSchema).and(
    type('unknown').describe('Indicates whether an Amazon EBS volume is EBS-optimized.'),
  ),
}).describe('The Amazon EBS configuration of a cluster instance.')

export type EbsConfiguration = typeof EbsConfigurationSchema.infer

export const StringMapSchema = type({ '[string]': StringSchema })

export type StringMap = typeof StringMapSchema.infer

export const ConfigurationListSchema = scope({
  StringSchema: StringSchema,
  StringMapSchema: StringMapSchema,
  ConfigurationSchema: [
    {
      'Classification?': [
        'StringSchema',
        '&',
        ['unknown', '@', 'The classification within a configuration.'],
      ],
      'Configurations?': [
        'ConfigurationListSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of additional configurations to apply within a configuration object.',
        ],
      ],
      'Properties?': [
        'StringMapSchema',
        '&',
        ['unknown', '@', 'A set of properties specified within a configuration classification.'],
      ],
    },
    '@',
    '<note> <p>Amazon EMR releases 4.x or later.</p> </note> <p>An optional configuration specification to be used when provisioning cluster instances, which can include configurations for applications and software bundled with Amazon EMR. A configuration consists of a classification, properties, and optional nested configurations. A classification refers to an application-specific configuration file. Properties are the settings you want to change in that file. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-configure-apps.html">Configuring Applications</a>.</p>',
  ],
  ConfigurationListSchema: 'ConfigurationSchema[]',
}).export().ConfigurationListSchema

export type ConfigurationList = typeof ConfigurationListSchema.infer

export const ConfigurationSchema = scope({
  StringSchema: StringSchema,
  StringMapSchema: StringMapSchema,
  ConfigurationSchema: [
    {
      'Classification?': [
        'StringSchema',
        '&',
        ['unknown', '@', 'The classification within a configuration.'],
      ],
      'Configurations?': [
        'ConfigurationListSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of additional configurations to apply within a configuration object.',
        ],
      ],
      'Properties?': [
        'StringMapSchema',
        '&',
        ['unknown', '@', 'A set of properties specified within a configuration classification.'],
      ],
    },
    '@',
    '<note> <p>Amazon EMR releases 4.x or later.</p> </note> <p>An optional configuration specification to be used when provisioning cluster instances, which can include configurations for applications and software bundled with Amazon EMR. A configuration consists of a classification, properties, and optional nested configurations. A classification refers to an application-specific configuration file. Properties are the settings you want to change in that file. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-configure-apps.html">Configuring Applications</a>.</p>',
  ],
  ConfigurationListSchema: 'ConfigurationSchema[]',
}).export().ConfigurationSchema

export type Configuration = typeof ConfigurationSchema.infer

export const InstanceTypeConfigSchema = type({
  InstanceType: type(InstanceTypeSchema).and(
    type('unknown').describe('An EC2 instance type, such as <code>m3.xlarge</code>. '),
  ),
  'WeightedCapacity?': type(WholeNumberSchema).and(
    type('unknown').describe(
      'The number of units that a provisioned instance of this type provides toward fulfilling the target capacities defined in <a>InstanceFleetConfig</a>. This value is 1 for a master instance fleet, and must be 1 or greater for core and task instance fleets. Defaults to 1 if not specified. ',
    ),
  ),
  'BidPrice?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The bid price for each EC2 Spot Instance type as defined by <code>InstanceType</code>. Expressed in USD. If neither <code>BidPrice</code> nor <code>BidPriceAsPercentageOfOnDemandPrice</code> is provided, <code>BidPriceAsPercentageOfOnDemandPrice</code> defaults to 100%. ',
    ),
  ),
  'BidPriceAsPercentageOfOnDemandPrice?': type(NonNegativeDoubleSchema).and(
    type('unknown').describe(
      'The bid price, as a percentage of On-Demand price, for each EC2 Spot Instance as defined by <code>InstanceType</code>. Expressed as a number (for example, 20 specifies 20%). If neither <code>BidPrice</code> nor <code>BidPriceAsPercentageOfOnDemandPrice</code> is provided, <code>BidPriceAsPercentageOfOnDemandPrice</code> defaults to 100%.',
    ),
  ),
  'EbsConfiguration?': type(EbsConfigurationSchema).and(
    type('unknown').describe(
      'The configuration of Amazon Elastic Block Store (Amazon EBS) attached to each instance as defined by <code>InstanceType</code>. ',
    ),
  ),
  'Configurations?': type(ConfigurationListSchema).and(
    type('unknown').describe(
      'A configuration classification that applies when provisioning cluster instances, which can include configurations for applications and software that run on the cluster.',
    ),
  ),
  'CustomAmiId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The custom AMI ID to use for the instance type.'),
  ),
}).describe(
  '<p>An instance type configuration for each instance type in an instance fleet, which determines the EC2 instances Amazon EMR attempts to provision to fulfill On-Demand and Spot target capacities. When you use an allocation strategy, you can include a maximum of 30 instance type configurations for a fleet. For more information about how to use an allocation strategy, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-instance-fleet.html">Configure Instance Fleets</a>. Without an allocation strategy, you may specify a maximum of five instance type configurations for a fleet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
)

export type InstanceTypeConfig = typeof InstanceTypeConfigSchema.infer

export const InstanceTypeConfigListSchema = type(InstanceTypeConfigSchema).array()

export type InstanceTypeConfigList = typeof InstanceTypeConfigListSchema.infer

export const SpotProvisioningTimeoutActionSchema = type(
  "'SWITCH_TO_ON_DEMAND' | 'TERMINATE_CLUSTER'",
)

export type SpotProvisioningTimeoutAction = typeof SpotProvisioningTimeoutActionSchema.infer

export const SpotProvisioningAllocationStrategySchema = type("'capacity-optimized'")

export type SpotProvisioningAllocationStrategy =
  typeof SpotProvisioningAllocationStrategySchema.infer

export const SpotProvisioningSpecificationSchema = type({
  TimeoutDurationMinutes: type(WholeNumberSchema).and(
    type('unknown').describe(
      'The Spot provisioning timeout period in minutes. If Spot Instances are not provisioned within this time period, the <code>TimeOutAction</code> is taken. Minimum value is 5 and maximum value is 1440. The timeout applies only during initial provisioning, when the cluster is first created.',
    ),
  ),
  TimeoutAction: type(SpotProvisioningTimeoutActionSchema).and(
    type('unknown').describe(
      'The action to take when <code>TargetSpotCapacity</code> has not been fulfilled when the <code>TimeoutDurationMinutes</code> has expired; that is, when all Spot Instances could not be provisioned within the Spot provisioning timeout. Valid values are <code>TERMINATE_CLUSTER</code> and <code>SWITCH_TO_ON_DEMAND</code>. SWITCH_TO_ON_DEMAND specifies that if no Spot Instances are available, On-Demand Instances should be provisioned to fulfill any remaining Spot capacity.',
    ),
  ),
  'BlockDurationMinutes?': type(WholeNumberSchema).and(
    type('unknown').describe(
      '<p>The defined duration for Spot Instances (also known as Spot blocks) in minutes. When specified, the Spot Instance does not terminate before the defined duration expires, and defined duration pricing for Spot Instances applies. Valid values are 60, 120, 180, 240, 300, or 360. The duration period starts as soon as a Spot Instance receives its instance ID. At the end of the duration, Amazon EC2 marks the Spot Instance for termination and provides a Spot Instance termination notice, which gives the instance a two-minute warning before it terminates. </p> <note> <p>Spot Instances with a defined duration (also known as Spot blocks) are no longer available to new customers from July 1, 2021. For customers who have previously used the feature, we will continue to support Spot Instances with a defined duration until December 31, 2022. </p> </note>',
    ),
  ),
  'AllocationStrategy?': type(SpotProvisioningAllocationStrategySchema).and(
    type('unknown').describe(
      ' Specifies the strategy to use in launching Spot Instance fleets. Currently, the only option is capacity-optimized (the default), which launches instances from Spot Instance pools with optimal capacity for the number of instances that are launching. ',
    ),
  ),
}).describe(
  '<p>The launch specification for Spot Instances in the instance fleet, which determines the defined duration, provisioning timeout behavior, and allocation strategy.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions. Spot Instance allocation strategy is available in Amazon EMR version 5.12.1 and later.</p> </note> <note> <p>Spot Instances with a defined duration (also known as Spot blocks) are no longer available to new customers from July 1, 2021. For customers who have previously used the feature, we will continue to support Spot Instances with a defined duration until December 31, 2022. </p> </note>',
)

export type SpotProvisioningSpecification = typeof SpotProvisioningSpecificationSchema.infer

export const OnDemandProvisioningAllocationStrategySchema = type("'lowest-price'")

export type OnDemandProvisioningAllocationStrategy =
  typeof OnDemandProvisioningAllocationStrategySchema.infer

export const OnDemandCapacityReservationUsageStrategySchema = type(
  "'use-capacity-reservations-first'",
)

export type OnDemandCapacityReservationUsageStrategy =
  typeof OnDemandCapacityReservationUsageStrategySchema.infer

export const OnDemandCapacityReservationPreferenceSchema = type("'open' | 'none'")

export type OnDemandCapacityReservationPreference =
  typeof OnDemandCapacityReservationPreferenceSchema.infer

export const OnDemandCapacityReservationOptionsSchema = type({
  'UsageStrategy?': type(OnDemandCapacityReservationUsageStrategySchema).and(
    type('unknown').describe(
      '<p>Indicates whether to use unused Capacity Reservations for fulfilling On-Demand capacity.</p> <p>If you specify <code>use-capacity-reservations-first</code>, the fleet uses unused Capacity Reservations to fulfill On-Demand capacity up to the target On-Demand capacity. If multiple instance pools have unused Capacity Reservations, the On-Demand allocation strategy (<code>lowest-price</code>) is applied. If the number of unused Capacity Reservations is less than the On-Demand target capacity, the remaining On-Demand target capacity is launched according to the On-Demand allocation strategy (<code>lowest-price</code>).</p> <p>If you do not specify a value, the fleet fulfills the On-Demand capacity according to the chosen On-Demand allocation strategy.</p>',
    ),
  ),
  'CapacityReservationPreference?': type(OnDemandCapacityReservationPreferenceSchema).and(
    type('unknown').describe(
      "<p>Indicates the instance's Capacity Reservation preferences. Possible preferences include:</p> <ul> <li> <p> <code>open</code> - The instance can run in any open Capacity Reservation that has matching attributes (instance type, platform, Availability Zone).</p> </li> <li> <p> <code>none</code> - The instance avoids running in a Capacity Reservation even if one is available. The instance runs as an On-Demand Instance.</p> </li> </ul>",
    ),
  ),
  'CapacityReservationResourceGroupArn?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The ARN of the Capacity Reservation resource group in which to run the instance.',
    ),
  ),
}).describe(
  'Describes the strategy for using unused Capacity Reservations for fulfilling On-Demand capacity.',
)

export type OnDemandCapacityReservationOptions =
  typeof OnDemandCapacityReservationOptionsSchema.infer

export const OnDemandProvisioningSpecificationSchema = type({
  AllocationStrategy: type(OnDemandProvisioningAllocationStrategySchema).and(
    type('unknown').describe(
      'Specifies the strategy to use in launching On-Demand instance fleets. Currently, the only option is <code>lowest-price</code> (the default), which launches the lowest price first.',
    ),
  ),
  'CapacityReservationOptions?': type(OnDemandCapacityReservationOptionsSchema).and(
    type('unknown').describe(
      'The launch specification for On-Demand instances in the instance fleet, which determines the allocation strategy.',
    ),
  ),
}).describe(
  '<p> The launch specification for On-Demand Instances in the instance fleet, which determines the allocation strategy. </p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions. On-Demand Instances allocation strategy is available in Amazon EMR version 5.12.1 and later.</p> </note>',
)

export type OnDemandProvisioningSpecification = typeof OnDemandProvisioningSpecificationSchema.infer

export const InstanceFleetProvisioningSpecificationsSchema = type({
  'SpotSpecification?': type(SpotProvisioningSpecificationSchema).and(
    type('unknown').describe(
      'The launch specification for Spot instances in the fleet, which determines the defined duration, provisioning timeout behavior, and allocation strategy.',
    ),
  ),
  'OnDemandSpecification?': type(OnDemandProvisioningSpecificationSchema).and(
    type('unknown').describe(
      '<p> The launch specification for On-Demand Instances in the instance fleet, which determines the allocation strategy. </p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions. On-Demand Instances allocation strategy is available in Amazon EMR version 5.12.1 and later.</p> </note>',
    ),
  ),
}).describe(
  '<p>The launch specification for Spot Instances in the fleet, which determines the defined duration, provisioning timeout behavior, and allocation strategy.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions. On-Demand and Spot instance allocation strategies are available in Amazon EMR version 5.12.1 and later.</p> </note>',
)

export type InstanceFleetProvisioningSpecifications =
  typeof InstanceFleetProvisioningSpecificationsSchema.infer

export const SpotResizingSpecificationSchema = type({
  TimeoutDurationMinutes: type(WholeNumberSchema).and(
    type('unknown').describe(
      'Spot resize timeout in minutes. If Spot Instances are not provisioned within this time, the resize workflow will stop provisioning of Spot instances. Minimum value is 5 minutes and maximum value is 10,080 minutes (7 days). The timeout applies to all resize workflows on the Instance Fleet. The resize could be triggered by Amazon EMR Managed Scaling or by the customer (via Amazon EMR Console, Amazon EMR CLI modify-instance-fleet or Amazon EMR SDK ModifyInstanceFleet API) or by Amazon EMR due to Amazon EC2 Spot Reclamation.',
    ),
  ),
}).describe(
  'The resize specification for Spot Instances in the instance fleet, which contains the resize timeout period. ',
)

export type SpotResizingSpecification = typeof SpotResizingSpecificationSchema.infer

export const OnDemandResizingSpecificationSchema = type({
  TimeoutDurationMinutes: type(WholeNumberSchema).and(
    type('unknown').describe(
      'On-Demand resize timeout in minutes. If On-Demand Instances are not provisioned within this time, the resize workflow stops. The minimum value is 5 minutes, and the maximum value is 10,080 minutes (7 days). The timeout applies to all resize workflows on the Instance Fleet. The resize could be triggered by Amazon EMR Managed Scaling or by the customer (via Amazon EMR Console, Amazon EMR CLI modify-instance-fleet or Amazon EMR SDK ModifyInstanceFleet API) or by Amazon EMR due to Amazon EC2 Spot Reclamation.',
    ),
  ),
}).describe(
  'The resize specification for On-Demand Instances in the instance fleet, which contains the resize timeout period. ',
)

export type OnDemandResizingSpecification = typeof OnDemandResizingSpecificationSchema.infer

export const InstanceFleetResizingSpecificationsSchema = type({
  'SpotResizeSpecification?': type(SpotResizingSpecificationSchema).and(
    type('unknown').describe(
      'The resize specification for Spot Instances in the instance fleet, which contains the resize timeout period. ',
    ),
  ),
  'OnDemandResizeSpecification?': type(OnDemandResizingSpecificationSchema).and(
    type('unknown').describe(
      'The resize specification for On-Demand Instances in the instance fleet, which contains the resize timeout period. ',
    ),
  ),
}).describe('The resize specification for On-Demand and Spot Instances in the fleet.')

export type InstanceFleetResizingSpecifications =
  typeof InstanceFleetResizingSpecificationsSchema.infer

export const InstanceFleetConfigSchema = type({
  'Name?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The friendly name of the instance fleet.'),
  ),
  InstanceFleetType: type(InstanceFleetTypeSchema).and(
    type('unknown').describe(
      'The node type that the instance fleet hosts. Valid values are MASTER, CORE, and TASK.',
    ),
  ),
  'TargetOnDemandCapacity?': type(WholeNumberSchema).and(
    type('unknown').describe(
      '<p>The target capacity of On-Demand units for the instance fleet, which determines how many On-Demand Instances to provision. When the instance fleet launches, Amazon EMR tries to provision On-Demand Instances as specified by <a>InstanceTypeConfig</a>. Each instance configuration has a specified <code>WeightedCapacity</code>. When an On-Demand Instance is provisioned, the <code>WeightedCapacity</code> units count toward the target capacity. Amazon EMR provisions instances until the target capacity is totally fulfilled, even if this results in an overage. For example, if there are 2 units remaining to fulfill capacity, and Amazon EMR can only provision an instance with a <code>WeightedCapacity</code> of 5 units, the instance is provisioned, and the target capacity is exceeded by 3 units.</p> <note> <p>If not specified or set to 0, only Spot Instances are provisioned for the instance fleet using <code>TargetSpotCapacity</code>. At least one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> should be greater than 0. For a master instance fleet, only one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> can be specified, and its value must be 1.</p> </note>',
    ),
  ),
  'TargetSpotCapacity?': type(WholeNumberSchema).and(
    type('unknown').describe(
      '<p>The target capacity of Spot units for the instance fleet, which determines how many Spot Instances to provision. When the instance fleet launches, Amazon EMR tries to provision Spot Instances as specified by <a>InstanceTypeConfig</a>. Each instance configuration has a specified <code>WeightedCapacity</code>. When a Spot Instance is provisioned, the <code>WeightedCapacity</code> units count toward the target capacity. Amazon EMR provisions instances until the target capacity is totally fulfilled, even if this results in an overage. For example, if there are 2 units remaining to fulfill capacity, and Amazon EMR can only provision an instance with a <code>WeightedCapacity</code> of 5 units, the instance is provisioned, and the target capacity is exceeded by 3 units.</p> <note> <p>If not specified or set to 0, only On-Demand Instances are provisioned for the instance fleet. At least one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> should be greater than 0. For a master instance fleet, only one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> can be specified, and its value must be 1.</p> </note>',
    ),
  ),
  'InstanceTypeConfigs?': type(InstanceTypeConfigListSchema).and(
    type('unknown').describe(
      'The instance type configurations that define the EC2 instances in the instance fleet.',
    ),
  ),
  'LaunchSpecifications?': type(InstanceFleetProvisioningSpecificationsSchema).and(
    type('unknown').describe('The launch specification for the instance fleet.'),
  ),
  'ResizeSpecifications?': type(InstanceFleetResizingSpecificationsSchema).and(
    type('unknown').describe('The resize specification for the instance fleet.'),
  ),
}).describe(
  '<p>The configuration that defines an instance fleet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
)

export type InstanceFleetConfig = typeof InstanceFleetConfigSchema.infer

export const AddInstanceFleetInputSchema = type({
  ClusterId: type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The unique identifier of the cluster.'),
  ),
  InstanceFleet: type(InstanceFleetConfigSchema).and(
    type('unknown').describe('Specifies the configuration of the instance fleet.'),
  ),
})

export type AddInstanceFleetInput = typeof AddInstanceFleetInputSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const InstanceGroupIdsListSchema = type(XmlStringMaxLen256Schema).array()

export type InstanceGroupIdsList = typeof InstanceGroupIdsListSchema.infer

export const AddInstanceGroupsOutputSchema = type({
  'JobFlowId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The job flow ID in which the instance groups are added.'),
  ),
  'InstanceGroupIds?': type(InstanceGroupIdsListSchema).and(
    type('unknown').describe('Instance group IDs of the newly created instance groups.'),
  ),
  'ClusterArn?': type(ArnTypeSchema).and(
    type('unknown').describe('The Amazon Resource Name of the cluster.'),
  ),
}).describe('Output from an AddInstanceGroups call.')

export type AddInstanceGroupsOutput = typeof AddInstanceGroupsOutputSchema.infer

export const MarketTypeSchema = type("'ON_DEMAND' | 'SPOT'")

export type MarketType = typeof MarketTypeSchema.infer

export const InstanceRoleTypeSchema = type("'MASTER' | 'CORE' | 'TASK'")

export type InstanceRoleType = typeof InstanceRoleTypeSchema.infer

export const ScalingConstraintsSchema = type({
  MinCapacity: type(IntegerSchema).and(
    type('unknown').describe(
      'The lower boundary of EC2 instances in an instance group below which scaling activities are not allowed to shrink. Scale-in activities will not terminate instances below this boundary.',
    ),
  ),
  MaxCapacity: type(IntegerSchema).and(
    type('unknown').describe(
      'The upper boundary of EC2 instances in an instance group beyond which scaling activities are not allowed to grow. Scale-out activities will not add instances beyond this boundary.',
    ),
  ),
}).describe(
  'The upper and lower EC2 instance limits for an automatic scaling policy. Automatic scaling activities triggered by automatic scaling rules will not cause an instance group to grow above or below these limits.',
)

export type ScalingConstraints = typeof ScalingConstraintsSchema.infer

export const AdjustmentTypeSchema = type(
  "'CHANGE_IN_CAPACITY' | 'PERCENT_CHANGE_IN_CAPACITY' | 'EXACT_CAPACITY'",
)

export type AdjustmentType = typeof AdjustmentTypeSchema.infer

export const SimpleScalingPolicyConfigurationSchema = type({
  'AdjustmentType?': type(AdjustmentTypeSchema).and(
    type('unknown').describe(
      'The way in which EC2 instances are added (if <code>ScalingAdjustment</code> is a positive number) or terminated (if <code>ScalingAdjustment</code> is a negative number) each time the scaling activity is triggered. <code>CHANGE_IN_CAPACITY</code> is the default. <code>CHANGE_IN_CAPACITY</code> indicates that the EC2 instance count increments or decrements by <code>ScalingAdjustment</code>, which should be expressed as an integer. <code>PERCENT_CHANGE_IN_CAPACITY</code> indicates the instance count increments or decrements by the percentage specified by <code>ScalingAdjustment</code>, which should be expressed as an integer. For example, 20 indicates an increase in 20% increments of cluster capacity. <code>EXACT_CAPACITY</code> indicates the scaling activity results in an instance group with the number of EC2 instances specified by <code>ScalingAdjustment</code>, which should be expressed as a positive integer.',
    ),
  ),
  ScalingAdjustment: type(IntegerSchema).and(
    type('unknown').describe(
      "The amount by which to scale in or scale out, based on the specified <code>AdjustmentType</code>. A positive value adds to the instance group's EC2 instance count while a negative number removes instances. If <code>AdjustmentType</code> is set to <code>EXACT_CAPACITY</code>, the number should only be a positive integer. If <code>AdjustmentType</code> is set to <code>PERCENT_CHANGE_IN_CAPACITY</code>, the value should express the percentage as an integer. For example, -20 indicates a decrease in 20% increments of cluster capacity.",
    ),
  ),
  'CoolDown?': type(IntegerSchema).and(
    type('unknown').describe(
      'The amount of time, in seconds, after a scaling activity completes before any further trigger-related scaling activities can start. The default value is 0.',
    ),
  ),
}).describe(
  'An automatic scaling configuration, which describes how the policy adds or removes instances, the cooldown period, and the number of EC2 instances that will be added each time the CloudWatch metric alarm condition is satisfied.',
)

export type SimpleScalingPolicyConfiguration = typeof SimpleScalingPolicyConfigurationSchema.infer

export const ScalingActionSchema = type({
  'Market?': type(MarketTypeSchema).and(
    type('unknown').describe(
      'Not available for instance groups. Instance groups use the market type specified for the group.',
    ),
  ),
  SimpleScalingPolicyConfiguration: type(SimpleScalingPolicyConfigurationSchema).and(
    type('unknown').describe(
      'The type of adjustment the automatic scaling activity makes when triggered, and the periodicity of the adjustment.',
    ),
  ),
}).describe(
  'The type of adjustment the automatic scaling activity makes when triggered, and the periodicity of the adjustment.',
)

export type ScalingAction = typeof ScalingActionSchema.infer

export const ComparisonOperatorSchema = type(
  "'GREATER_THAN_OR_EQUAL' | 'GREATER_THAN' | 'LESS_THAN' | 'LESS_THAN_OR_EQUAL'",
)

export type ComparisonOperator = typeof ComparisonOperatorSchema.infer

export const StatisticSchema = type("'SAMPLE_COUNT' | 'AVERAGE' | 'SUM' | 'MINIMUM' | 'MAXIMUM'")

export type Statistic = typeof StatisticSchema.infer

export const UnitSchema = type.enumerated(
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
)

export type Unit = typeof UnitSchema.infer

export const MetricDimensionSchema = type({
  'Key?': type(StringSchema).and(type('unknown').describe('The dimension name.')),
  'Value?': type(StringSchema).and(type('unknown').describe('The dimension value.')),
}).describe(
  'A CloudWatch dimension, which is specified using a <code>Key</code> (known as a <code>Name</code> in CloudWatch), <code>Value</code> pair. By default, Amazon EMR uses one dimension whose <code>Key</code> is <code>JobFlowID</code> and <code>Value</code> is a variable representing the cluster ID, which is <code>${emr.clusterId}</code>. This enables the rule to bootstrap when the cluster ID becomes available.',
)

export type MetricDimension = typeof MetricDimensionSchema.infer

export const MetricDimensionListSchema = type(MetricDimensionSchema).array()

export type MetricDimensionList = typeof MetricDimensionListSchema.infer

export const CloudWatchAlarmDefinitionSchema = type({
  ComparisonOperator: type(ComparisonOperatorSchema).and(
    type('unknown').describe(
      'Determines how the metric specified by <code>MetricName</code> is compared to the value specified by <code>Threshold</code>.',
    ),
  ),
  'EvaluationPeriods?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of periods, in five-minute increments, during which the alarm condition must exist before the alarm triggers automatic scaling activity. The default value is <code>1</code>.',
    ),
  ),
  MetricName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the CloudWatch metric that is watched to determine an alarm condition.',
    ),
  ),
  'Namespace?': type(StringSchema).and(
    type('unknown').describe(
      'The namespace for the CloudWatch metric. The default is <code>AWS/ElasticMapReduce</code>.',
    ),
  ),
  Period: type(IntegerSchema).and(
    type('unknown').describe(
      'The period, in seconds, over which the statistic is applied. EMR CloudWatch metrics are emitted every five minutes (300 seconds), so if an EMR CloudWatch metric is specified, specify <code>300</code>.',
    ),
  ),
  'Statistic?': type(StatisticSchema).and(
    type('unknown').describe(
      'The statistic to apply to the metric associated with the alarm. The default is <code>AVERAGE</code>.',
    ),
  ),
  Threshold: type(NonNegativeDoubleSchema).and(
    type('unknown').describe('The value against which the specified statistic is compared.'),
  ),
  'Unit?': type(UnitSchema).and(
    type('unknown').describe(
      'The unit of measure associated with the CloudWatch metric being watched. The value specified for <code>Unit</code> must correspond to the units specified in the CloudWatch metric.',
    ),
  ),
  'Dimensions?': type(MetricDimensionListSchema).and(
    type('unknown').describe('A CloudWatch metric dimension.'),
  ),
}).describe(
  'The definition of a CloudWatch metric alarm, which determines when an automatic scaling activity is triggered. When the defined alarm conditions are satisfied, scaling activity begins.',
)

export type CloudWatchAlarmDefinition = typeof CloudWatchAlarmDefinitionSchema.infer

export const ScalingTriggerSchema = type({
  CloudWatchAlarmDefinition: type(CloudWatchAlarmDefinitionSchema).and(
    type('unknown').describe(
      'The definition of a CloudWatch metric alarm. When the defined alarm conditions are met along with other trigger parameters, scaling activity begins.',
    ),
  ),
}).describe('The conditions that trigger an automatic scaling activity.')

export type ScalingTrigger = typeof ScalingTriggerSchema.infer

export const ScalingRuleSchema = type({
  Name: type(StringSchema).and(
    type('unknown').describe(
      'The name used to identify an automatic scaling rule. Rule names must be unique within a scaling policy.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A friendly, more verbose description of the automatic scaling rule.'),
  ),
  Action: type(ScalingActionSchema).and(
    type('unknown').describe('The conditions that trigger an automatic scaling activity.'),
  ),
  Trigger: type(ScalingTriggerSchema).and(
    type('unknown').describe(
      'The CloudWatch alarm definition that determines when automatic scaling activity is triggered.',
    ),
  ),
}).describe(
  'A scale-in or scale-out rule that defines scaling activity, including the CloudWatch metric alarm that triggers activity, how EC2 instances are added or removed, and the periodicity of adjustments. The automatic scaling policy for an instance group can comprise one or more automatic scaling rules.',
)

export type ScalingRule = typeof ScalingRuleSchema.infer

export const ScalingRuleListSchema = type(ScalingRuleSchema).array()

export type ScalingRuleList = typeof ScalingRuleListSchema.infer

export const AutoScalingPolicySchema = type({
  Constraints: type(ScalingConstraintsSchema).and(
    type('unknown').describe(
      'The upper and lower EC2 instance limits for an automatic scaling policy. Automatic scaling activity will not cause an instance group to grow above or below these limits.',
    ),
  ),
  Rules: type(ScalingRuleListSchema).and(
    type('unknown').describe(
      'The scale-in and scale-out rules that comprise the automatic scaling policy.',
    ),
  ),
}).describe(
  'An automatic scaling policy for a core instance group or task instance group in an Amazon EMR cluster. An automatic scaling policy defines how an instance group dynamically adds and terminates EC2 instances in response to the value of a CloudWatch metric. See <a>PutAutoScalingPolicy</a>.',
)

export type AutoScalingPolicy = typeof AutoScalingPolicySchema.infer

export const InstanceGroupConfigSchema = type({
  'Name?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('Friendly name given to the instance group.'),
  ),
  'Market?': type(MarketTypeSchema).and(
    type('unknown').describe('Market type of the EC2 instances used to create a cluster node.'),
  ),
  InstanceRole: type(InstanceRoleTypeSchema).and(
    type('unknown').describe('The role of the instance group in the cluster.'),
  ),
  'BidPrice?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'If specified, indicates that the instance group uses Spot Instances. This is the maximum price you are willing to pay for Spot Instances. Specify <code>OnDemandPrice</code> to set the amount equal to the On-Demand price, or specify an amount in USD.',
    ),
  ),
  InstanceType: type(InstanceTypeSchema).and(
    type('unknown').describe('The EC2 instance type for all instances in the instance group.'),
  ),
  InstanceCount: type(IntegerSchema).and(
    type('unknown').describe('Target number of instances for the instance group.'),
  ),
  'Configurations?': type(ConfigurationListSchema).and(
    type('unknown').describe(
      '<note> <p>Amazon EMR releases 4.x or later.</p> </note> <p>The list of configurations supplied for an EMR cluster instance group. You can specify a separate configuration for each instance group (master, core, and task).</p>',
    ),
  ),
  'EbsConfiguration?': type(EbsConfigurationSchema).and(
    type('unknown').describe(
      'EBS configurations that will be attached to each EC2 instance in the instance group.',
    ),
  ),
  'AutoScalingPolicy?': type(AutoScalingPolicySchema).and(
    type('unknown').describe(
      'An automatic scaling policy for a core instance group or task instance group in an Amazon EMR cluster. The automatic scaling policy defines how an instance group dynamically adds and terminates EC2 instances in response to the value of a CloudWatch metric. See <a>PutAutoScalingPolicy</a>.',
    ),
  ),
  'CustomAmiId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The custom AMI ID to use for the provisioned instance group.'),
  ),
}).describe('Configuration defining a new instance group.')

export type InstanceGroupConfig = typeof InstanceGroupConfigSchema.infer

export const InstanceGroupConfigListSchema = type(InstanceGroupConfigSchema).array()

export type InstanceGroupConfigList = typeof InstanceGroupConfigListSchema.infer

export const AddInstanceGroupsInputSchema = type({
  InstanceGroups: type(InstanceGroupConfigListSchema).and(
    type('unknown').describe('Instance groups to add.'),
  ),
  JobFlowId: type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('Job flow in which to add the instance groups.'),
  ),
}).describe('Input to an AddInstanceGroups call.')

export type AddInstanceGroupsInput = typeof AddInstanceGroupsInputSchema.infer

export const InternalServerErrorSchema = type('unknown')

export type InternalServerError = typeof InternalServerErrorSchema.infer

export const StepIdsListSchema = type(XmlStringMaxLen256Schema).array()

export type StepIdsList = typeof StepIdsListSchema.infer

export const AddJobFlowStepsOutputSchema = type({
  'StepIds?': type(StepIdsListSchema).and(
    type('unknown').describe('The identifiers of the list of steps added to the job flow.'),
  ),
}).describe(' The output for the <a>AddJobFlowSteps</a> operation. ')

export type AddJobFlowStepsOutput = typeof AddJobFlowStepsOutputSchema.infer

export const ActionOnFailureSchema = type(
  "'TERMINATE_JOB_FLOW' | 'TERMINATE_CLUSTER' | 'CANCEL_AND_WAIT' | 'CONTINUE'",
)

export type ActionOnFailure = typeof ActionOnFailureSchema.infer

export const XmlStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 10280 || ctx.mustBe('at most 10280 characters'))

export type XmlString = typeof XmlStringSchema.infer

export const KeyValueSchema = type({
  'Key?': type(XmlStringSchema).and(
    type('unknown').describe('The unique identifier of a key-value pair.'),
  ),
  'Value?': type(XmlStringSchema).and(
    type('unknown').describe('The value part of the identified key.'),
  ),
}).describe('A key-value pair.')

export type KeyValue = typeof KeyValueSchema.infer

export const KeyValueListSchema = type(KeyValueSchema).array()

export type KeyValueList = typeof KeyValueListSchema.infer

export const XmlStringListSchema = type(XmlStringSchema).array()

export type XmlStringList = typeof XmlStringListSchema.infer

export const HadoopJarStepConfigSchema = type({
  'Properties?': type(KeyValueListSchema).and(
    type('unknown').describe(
      'A list of Java properties that are set when the step runs. You can use these properties to pass key-value pairs to your main function.',
    ),
  ),
  Jar: type(XmlStringSchema).and(
    type('unknown').describe('A path to a JAR file run during the step.'),
  ),
  'MainClass?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The name of the main class in the specified Java file. If not specified, the JAR file should specify a Main-Class in its manifest file.',
    ),
  ),
  'Args?': type(XmlStringListSchema).and(
    type('unknown').describe(
      "A list of command line arguments passed to the JAR file's main function when executed.",
    ),
  ),
}).describe(
  'A job flow step consisting of a JAR file whose main function will be executed. The main function submits a job for Hadoop to execute and waits for the job to finish or fail.',
)

export type HadoopJarStepConfig = typeof HadoopJarStepConfigSchema.infer

export const StepConfigSchema = type({
  Name: type(XmlStringMaxLen256Schema).and(type('unknown').describe('The name of the step.')),
  'ActionOnFailure?': type(ActionOnFailureSchema).and(
    type('unknown').describe(
      "<p>The action to take when the step fails. Use one of the following values:</p> <ul> <li> <p> <code>TERMINATE_CLUSTER</code> - Shuts down the cluster.</p> </li> <li> <p> <code>CANCEL_AND_WAIT</code> - Cancels any pending steps and returns the cluster to the <code>WAITING</code> state.</p> </li> <li> <p> <code>CONTINUE</code> - Continues to the next step in the queue.</p> </li> <li> <p> <code>TERMINATE_JOB_FLOW</code> - Shuts down the cluster. <code>TERMINATE_JOB_FLOW</code> is provided for backward compatibility. We recommend using <code>TERMINATE_CLUSTER</code> instead.</p> </li> </ul> <p>If a cluster's <code>StepConcurrencyLevel</code> is greater than <code>1</code>, do not use <code>AddJobFlowSteps</code> to submit a step with this parameter set to <code>CANCEL_AND_WAIT</code> or <code>TERMINATE_CLUSTER</code>. The step is not submitted and the action fails with a message that the <code>ActionOnFailure</code> setting is not valid.</p> <p>If you change a cluster's <code>StepConcurrencyLevel</code> to be greater than 1 while a step is running, the <code>ActionOnFailure</code> parameter may not behave as you expect. In this case, for a step that fails with this parameter set to <code>CANCEL_AND_WAIT</code>, pending steps and the running step are not canceled; for a step that fails with this parameter set to <code>TERMINATE_CLUSTER</code>, the cluster does not terminate.</p>",
    ),
  ),
  HadoopJarStep: type(HadoopJarStepConfigSchema).and(
    type('unknown').describe('The JAR file used for the step.'),
  ),
}).describe('Specification for a cluster (job flow) step.')

export type StepConfig = typeof StepConfigSchema.infer

export const StepConfigListSchema = type(StepConfigSchema).array()

export type StepConfigList = typeof StepConfigListSchema.infer

export const AddJobFlowStepsInputSchema = type({
  JobFlowId: type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'A string that uniquely identifies the job flow. This identifier is returned by <a>RunJobFlow</a> and can also be obtained from <a>ListClusters</a>. ',
    ),
  ),
  Steps: type(StepConfigListSchema).and(
    type('unknown').describe(' A list of <a>StepConfig</a> to be executed by the job flow. '),
  ),
  'ExecutionRoleArn?': type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the runtime role for a step on the cluster. The runtime role can be a cross-account IAM role. The runtime role ARN is a combination of account ID, role name, and role type using the following format: <code>arn:partition:service:region:account:resource</code>. </p> <p>For example, <code>arn:aws:iam::1234567890:role/ReadOnly</code> is a correctly formatted runtime role ARN.</p>',
    ),
  ),
}).describe(' The input argument to the <a>AddJobFlowSteps</a> operation. ')

export type AddJobFlowStepsInput = typeof AddJobFlowStepsInputSchema.infer

export const AddTagsOutputSchema = type({}).describe(
  'This output indicates the result of adding tags to a resource.',
)

export type AddTagsOutput = typeof AddTagsOutputSchema.infer

export const ResourceIdSchema = type('string')

export type ResourceId = typeof ResourceIdSchema.infer

export const TagSchema = type({
  'Key?': type(StringSchema).and(
    type('unknown').describe(
      'A user-defined key, which is the minimum required information for a valid tag. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-tags.html">Tag</a>. ',
    ),
  ),
  'Value?': type(StringSchema).and(
    type('unknown').describe(
      'A user-defined value, which is optional in a tag. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-tags.html">Tag Clusters</a>. ',
    ),
  ),
}).describe(
  'A key-value pair containing user-defined metadata that you can associate with an Amazon EMR resource. Tags make it easier to associate clusters in various ways, such as grouping clusters to track your Amazon EMR resource allocation costs. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-tags.html">Tag Clusters</a>. ',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(TagSchema).array()

export type TagList = typeof TagListSchema.infer

export const AddTagsInputSchema = type({
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The Amazon EMR resource identifier to which tags will be added. For example, a cluster identifier or an Amazon EMR Studio ID.',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      'A list of tags to associate with a resource. Tags are user-defined key-value pairs that consist of a required key string with a maximum of 128 characters, and an optional value string with a maximum of 256 characters.',
    ),
  ),
}).describe('This input identifies an Amazon EMR resource and a list of tags to attach.')

export type AddTagsInput = typeof AddTagsInputSchema.infer

export const StepIdSchema = type('string')

export type StepId = typeof StepIdSchema.infer

export const CancelStepsRequestStatusSchema = type("'SUBMITTED' | 'FAILED'")

export type CancelStepsRequestStatus = typeof CancelStepsRequestStatusSchema.infer

export const CancelStepsInfoSchema = type({
  'StepId?': type(StepIdSchema).and(type('unknown').describe('The encrypted StepId of a step.')),
  'Status?': type(CancelStepsRequestStatusSchema).and(
    type('unknown').describe(
      'The status of a CancelSteps Request. The value may be SUBMITTED or FAILED.',
    ),
  ),
  'Reason?': type(StringSchema).and(
    type('unknown').describe('The reason for the failure if the CancelSteps request fails.'),
  ),
}).describe(
  'Specification of the status of a CancelSteps request. Available only in Amazon EMR version 4.8.0 and later, excluding version 5.0.0.',
)

export type CancelStepsInfo = typeof CancelStepsInfoSchema.infer

export const CancelStepsInfoListSchema = type(CancelStepsInfoSchema).array()

export type CancelStepsInfoList = typeof CancelStepsInfoListSchema.infer

export const CancelStepsOutputSchema = type({
  'CancelStepsInfoList?': type(CancelStepsInfoListSchema).and(
    type('unknown').describe(
      'A list of <a>CancelStepsInfo</a>, which shows the status of specified cancel requests for each <code>StepID</code> specified.',
    ),
  ),
}).describe(' The output for the <a>CancelSteps</a> operation. ')

export type CancelStepsOutput = typeof CancelStepsOutputSchema.infer

export const StepCancellationOptionSchema = type("'SEND_INTERRUPT' | 'TERMINATE_PROCESS'")

export type StepCancellationOption = typeof StepCancellationOptionSchema.infer

export const CancelStepsInputSchema = type({
  ClusterId: type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The <code>ClusterID</code> for the specified steps that will be canceled. Use <a>RunJobFlow</a> and <a>ListClusters</a> to get ClusterIDs. ',
    ),
  ),
  StepIds: type(StepIdsListSchema).and(
    type('unknown').describe(
      'The list of <code>StepIDs</code> to cancel. Use <a>ListSteps</a> to get steps and their states for the specified cluster.',
    ),
  ),
  'StepCancellationOption?': type(StepCancellationOptionSchema).and(
    type('unknown').describe(
      'The option to choose to cancel <code>RUNNING</code> steps. By default, the value is <code>SEND_INTERRUPT</code>.',
    ),
  ),
}).describe('The input argument to the <a>CancelSteps</a> operation.')

export type CancelStepsInput = typeof CancelStepsInputSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Date = typeof DateSchema.infer

export const CreateSecurityConfigurationOutputSchema = type({
  Name: type(XmlStringSchema).and(
    type('unknown').describe('The name of the security configuration.'),
  ),
  CreationDateTime: type(DateSchema).and(
    type('unknown').describe('The date and time the security configuration was created.'),
  ),
})

export type CreateSecurityConfigurationOutput = typeof CreateSecurityConfigurationOutputSchema.infer

export const CreateSecurityConfigurationInputSchema = type({
  Name: type(XmlStringSchema).and(
    type('unknown').describe('The name of the security configuration.'),
  ),
  SecurityConfiguration: type(StringSchema).and(
    type('unknown').describe(
      'The security configuration details in JSON format. For JSON parameters and examples, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-security-configurations.html">Use Security Configurations to Set Up Cluster Security</a> in the <i>Amazon EMR Management Guide</i>.',
    ),
  ),
})

export type CreateSecurityConfigurationInput = typeof CreateSecurityConfigurationInputSchema.infer

export const CreateStudioOutputSchema = type({
  'StudioId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The ID of the Amazon EMR Studio.'),
  ),
  'Url?': type(XmlStringSchema).and(type('unknown').describe('The unique Studio access URL.')),
})

export type CreateStudioOutput = typeof CreateStudioOutputSchema.infer

export const AuthModeSchema = type("'SSO' | 'IAM'")

export type AuthMode = typeof AuthModeSchema.infer

export const SubnetIdListSchema = type(StringSchema).array()

export type SubnetIdList = typeof SubnetIdListSchema.infer

export const CreateStudioInputSchema = type({
  Name: type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('A descriptive name for the Amazon EMR Studio.'),
  ),
  'Description?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('A detailed description of the Amazon EMR Studio.'),
  ),
  AuthMode: type(AuthModeSchema).and(
    type('unknown').describe(
      'Specifies whether the Studio authenticates users using IAM or IAM Identity Center.',
    ),
  ),
  VpcId: type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The ID of the Amazon Virtual Private Cloud (Amazon VPC) to associate with the Studio.',
    ),
  ),
  SubnetIds: type(SubnetIdListSchema).and(
    type('unknown').describe(
      'A list of subnet IDs to associate with the Amazon EMR Studio. A Studio can have a maximum of 5 subnets. The subnets must belong to the VPC specified by <code>VpcId</code>. Studio users can create a Workspace in any of the specified subnets.',
    ),
  ),
  ServiceRole: type(XmlStringSchema).and(
    type('unknown').describe(
      'The IAM role that the Amazon EMR Studio assumes. The service role provides a way for Amazon EMR Studio to interoperate with other Amazon Web Services services.',
    ),
  ),
  'UserRole?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The IAM user role that users and groups assume when logged in to an Amazon EMR Studio. Only specify a <code>UserRole</code> when you use IAM Identity Center authentication. The permissions attached to the <code>UserRole</code> can be scoped down for each user or group using session policies.',
    ),
  ),
  WorkspaceSecurityGroupId: type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The ID of the Amazon EMR Studio Workspace security group. The Workspace security group allows outbound network traffic to resources in the Engine security group, and it must be in the same VPC specified by <code>VpcId</code>.',
    ),
  ),
  EngineSecurityGroupId: type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The ID of the Amazon EMR Studio Engine security group. The Engine security group allows inbound network traffic from the Workspace security group, and it must be in the same VPC specified by <code>VpcId</code>.',
    ),
  ),
  DefaultS3Location: type(XmlStringSchema).and(
    type('unknown').describe(
      'The Amazon S3 location to back up Amazon EMR Studio Workspaces and notebook files.',
    ),
  ),
  'IdpAuthUrl?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The authentication endpoint of your identity provider (IdP). Specify this value when you use IAM authentication and want to let federated users log in to a Studio with the Studio URL and credentials from your IdP. Amazon EMR Studio redirects users to this endpoint to enter credentials.',
    ),
  ),
  'IdpRelayStateParameterName?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The name that your identity provider (IdP) uses for its <code>RelayState</code> parameter. For example, <code>RelayState</code> or <code>TargetSource</code>. Specify this value when you use IAM authentication and want to let federated users log in to a Studio using the Studio URL. The <code>RelayState</code> parameter differs by IdP.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of tags to associate with the Amazon EMR Studio. Tags are user-defined key-value pairs that consist of a required key string with a maximum of 128 characters, and an optional value string with a maximum of 256 characters.',
    ),
  ),
})

export type CreateStudioInput = typeof CreateStudioInputSchema.infer

export const IdentityTypeSchema = type("'USER' | 'GROUP'")

export type IdentityType = typeof IdentityTypeSchema.infer

export const CreateStudioSessionMappingInputSchema = type({
  StudioId: type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The ID of the Amazon EMR Studio to which the user or group will be mapped.',
    ),
  ),
  'IdentityId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The globally unique identifier (GUID) of the user or group from the IAM Identity Center Identity Store. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserId">UserId</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-GroupId">GroupId</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified, but not both.',
    ),
  ),
  'IdentityName?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The name of the user or group. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserName">UserName</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-DisplayName">DisplayName</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified, but not both.',
    ),
  ),
  IdentityType: type(IdentityTypeSchema).and(
    type('unknown').describe(
      'Specifies whether the identity to map to the Amazon EMR Studio is a user or a group.',
    ),
  ),
  SessionPolicyArn: type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the session policy that will be applied to the user or group. You should specify the ARN for the session policy that you want to apply, not the ARN of your user role. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-studio-user-role.html">Create an EMR Studio User Role with Session Policies</a>.',
    ),
  ),
})

export type CreateStudioSessionMappingInput = typeof CreateStudioSessionMappingInputSchema.infer

export const DeleteSecurityConfigurationOutputSchema = type({})

export type DeleteSecurityConfigurationOutput = typeof DeleteSecurityConfigurationOutputSchema.infer

export const DeleteSecurityConfigurationInputSchema = type({
  Name: type(XmlStringSchema).and(
    type('unknown').describe('The name of the security configuration.'),
  ),
})

export type DeleteSecurityConfigurationInput = typeof DeleteSecurityConfigurationInputSchema.infer

export const DeleteStudioInputSchema = type({
  StudioId: type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The ID of the Amazon EMR Studio.'),
  ),
})

export type DeleteStudioInput = typeof DeleteStudioInputSchema.infer

export const DeleteStudioSessionMappingInputSchema = type({
  StudioId: type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The ID of the Amazon EMR Studio.'),
  ),
  'IdentityId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The globally unique identifier (GUID) of the user or group to remove from the Amazon EMR Studio. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserId">UserId</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-GroupId">GroupId</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified.',
    ),
  ),
  'IdentityName?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The name of the user name or group to remove from the Amazon EMR Studio. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserName">UserName</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-DisplayName">DisplayName</a> in the <i>IAM Identity Center Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified.',
    ),
  ),
  IdentityType: type(IdentityTypeSchema).and(
    type('unknown').describe(
      'Specifies whether the identity to delete from the Amazon EMR Studio is a user or a group.',
    ),
  ),
})

export type DeleteStudioSessionMappingInput = typeof DeleteStudioSessionMappingInputSchema.infer

export const ClusterIdSchema = type('string')

export type ClusterId = typeof ClusterIdSchema.infer

export const ClusterStateSchema = type(
  "'STARTING' | 'BOOTSTRAPPING' | 'RUNNING' | 'WAITING' | 'TERMINATING' | 'TERMINATED' | 'TERMINATED_WITH_ERRORS'",
)

export type ClusterState = typeof ClusterStateSchema.infer

export const ClusterStateChangeReasonCodeSchema = type(
  "'INTERNAL_ERROR' | 'VALIDATION_ERROR' | 'INSTANCE_FAILURE' | 'INSTANCE_FLEET_TIMEOUT' | 'BOOTSTRAP_FAILURE' | 'USER_REQUEST' | 'STEP_FAILURE' | 'ALL_STEPS_COMPLETED'",
)

export type ClusterStateChangeReasonCode = typeof ClusterStateChangeReasonCodeSchema.infer

export const ClusterStateChangeReasonSchema = type({
  'Code?': type(ClusterStateChangeReasonCodeSchema).and(
    type('unknown').describe('The programmatic code for the state change reason.'),
  ),
  'Message?': type(StringSchema).and(
    type('unknown').describe('The descriptive message for the state change reason.'),
  ),
}).describe('The reason that the cluster changed to its current state.')

export type ClusterStateChangeReason = typeof ClusterStateChangeReasonSchema.infer

export const ClusterTimelineSchema = type({
  'CreationDateTime?': type(DateSchema).and(
    type('unknown').describe('The creation date and time of the cluster.'),
  ),
  'ReadyDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time when the cluster was ready to run steps.'),
  ),
  'EndDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time when the cluster was terminated.'),
  ),
}).describe("Represents the timeline of the cluster's lifecycle.")

export type ClusterTimeline = typeof ClusterTimelineSchema.infer

export const ErrorDataSchema = type(StringMapSchema).array()

export type ErrorData = typeof ErrorDataSchema.infer

export const ErrorDetailSchema = type({
  'ErrorCode?': type(StringSchema).and(
    type('unknown').describe("The name or code that's associated with the error."),
  ),
  'ErrorData?': type(ErrorDataSchema).and(
    type('unknown').describe(
      'A list of key value pairs that provide contextual information to explain why the error may have occured.',
    ),
  ),
  'ErrorMessage?': type(StringSchema).and(
    type('unknown').describe('A message describing the error that occured.'),
  ),
}).describe('A tuple that provides information about an error that caused a cluster to terminate.')

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorDetailListSchema = type(ErrorDetailSchema).array()

export type ErrorDetailList = typeof ErrorDetailListSchema.infer

export const ClusterStatusSchema = type({
  'State?': type(ClusterStateSchema).and(
    type('unknown').describe('The current state of the cluster.'),
  ),
  'StateChangeReason?': type(ClusterStateChangeReasonSchema).and(
    type('unknown').describe('The reason for the cluster status change.'),
  ),
  'Timeline?': type(ClusterTimelineSchema).and(
    type('unknown').describe(
      'A timeline that represents the status of a cluster over the lifetime of the cluster.',
    ),
  ),
  'ErrorDetails?': type(ErrorDetailListSchema).and(
    type('unknown').describe(
      'A list of tuples that provide information about the errors that caused a cluster termination. This structure may have up to 10 different <code>ErrorDetail</code> tuples.',
    ),
  ),
}).describe('The detailed status of the cluster.')

export type ClusterStatus = typeof ClusterStatusSchema.infer

export const XmlStringMaxLen256ListSchema = type(XmlStringMaxLen256Schema).array()

export type XmlStringMaxLen256List = typeof XmlStringMaxLen256ListSchema.infer

export const StringListSchema = type(StringSchema).array()

export type StringList = typeof StringListSchema.infer

export const Ec2InstanceAttributesSchema = type({
  'Ec2KeyName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the Amazon EC2 key pair to use when connecting with SSH into the master node as a user named "hadoop".',
    ),
  ),
  'Ec2SubnetId?': type(StringSchema).and(
    type('unknown').describe(
      'Set this parameter to the identifier of the Amazon VPC subnet where you want the cluster to launch. If you do not specify this value, and your account supports EC2-Classic, the cluster launches in EC2-Classic.',
    ),
  ),
  'RequestedEc2SubnetIds?': type(XmlStringMaxLen256ListSchema).and(
    type('unknown').describe(
      'Applies to clusters configured with the instance fleets option. Specifies the unique identifier of one or more Amazon EC2 subnets in which to launch EC2 cluster instances. Subnets must exist within the same VPC. Amazon EMR chooses the EC2 subnet with the best fit from among the list of <code>RequestedEc2SubnetIds</code>, and then launches all cluster instances within that Subnet. If this value is not specified, and the account and Region support EC2-Classic networks, the cluster launches instances in the EC2-Classic network and uses <code>RequestedEc2AvailabilityZones</code> instead of this setting. If EC2-Classic is not supported, and no Subnet is specified, Amazon EMR chooses the subnet for you. <code>RequestedEc2SubnetIDs</code> and <code>RequestedEc2AvailabilityZones</code> cannot be specified together.',
    ),
  ),
  'Ec2AvailabilityZone?': type(StringSchema).and(
    type('unknown').describe('The Availability Zone in which the cluster will run. '),
  ),
  'RequestedEc2AvailabilityZones?': type(XmlStringMaxLen256ListSchema).and(
    type('unknown').describe(
      'Applies to clusters configured with the instance fleets option. Specifies one or more Availability Zones in which to launch EC2 cluster instances when the EC2-Classic network configuration is supported. Amazon EMR chooses the Availability Zone with the best fit from among the list of <code>RequestedEc2AvailabilityZones</code>, and then launches all cluster instances within that Availability Zone. If you do not specify this value, Amazon EMR chooses the Availability Zone for you. <code>RequestedEc2SubnetIDs</code> and <code>RequestedEc2AvailabilityZones</code> cannot be specified together.',
    ),
  ),
  'IamInstanceProfile?': type(StringSchema).and(
    type('unknown').describe(
      'The IAM role that was specified when the cluster was launched. The EC2 instances of the cluster assume this role.',
    ),
  ),
  'EmrManagedMasterSecurityGroup?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon EC2 security group for the master node.',
    ),
  ),
  'EmrManagedSlaveSecurityGroup?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon EC2 security group for the core and task nodes.',
    ),
  ),
  'ServiceAccessSecurityGroup?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon EC2 security group for the Amazon EMR service to access clusters in VPC private subnets.',
    ),
  ),
  'AdditionalMasterSecurityGroups?': type(StringListSchema).and(
    type('unknown').describe(
      'A list of additional Amazon EC2 security group IDs for the master node.',
    ),
  ),
  'AdditionalSlaveSecurityGroups?': type(StringListSchema).and(
    type('unknown').describe(
      'A list of additional Amazon EC2 security group IDs for the core and task nodes.',
    ),
  ),
}).describe(
  'Provides information about the EC2 instances in a cluster grouped by category. For example, key name, subnet ID, IAM instance profile, and so on.',
)

export type Ec2InstanceAttributes = typeof Ec2InstanceAttributesSchema.infer

export const InstanceCollectionTypeSchema = type("'INSTANCE_FLEET' | 'INSTANCE_GROUP'")

export type InstanceCollectionType = typeof InstanceCollectionTypeSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const ApplicationSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the application.')),
  'Version?': type(StringSchema).and(type('unknown').describe('The version of the application.')),
  'Args?': type(StringListSchema).and(
    type('unknown').describe('Arguments for Amazon EMR to pass to the application.'),
  ),
  'AdditionalInfo?': type(StringMapSchema).and(
    type('unknown').describe(
      'This option is for advanced users only. This is meta information about third-party applications that third-party vendors use for testing purposes.',
    ),
  ),
}).describe(
  '<p>With Amazon EMR release version 4.0 and later, the only accepted parameter is the application name. To pass arguments to applications, you use configuration classifications specified using configuration JSON objects. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-configure-apps.html">Configuring Applications</a>.</p> <p>With earlier Amazon EMR releases, the application is any Amazon or third-party software that you can add to the cluster. This structure contains a list of strings that indicates the software to use with the cluster and accepts a user argument list. Amazon EMR accepts and forwards the argument list to the corresponding installation script as bootstrap action argument.</p>',
)

export type Application = typeof ApplicationSchema.infer

export const ApplicationListSchema = type(ApplicationSchema).array()

export type ApplicationList = typeof ApplicationListSchema.infer

export const ScaleDownBehaviorSchema = type(
  "'TERMINATE_AT_INSTANCE_HOUR' | 'TERMINATE_AT_TASK_COMPLETION'",
)

export type ScaleDownBehavior = typeof ScaleDownBehaviorSchema.infer

export const RepoUpgradeOnBootSchema = type("'SECURITY' | 'NONE'")

export type RepoUpgradeOnBoot = typeof RepoUpgradeOnBootSchema.infer

export const KerberosAttributesSchema = type({
  Realm: type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The name of the Kerberos realm to which all nodes in a cluster belong. For example, <code>EC2.INTERNAL</code>. ',
    ),
  ),
  KdcAdminPassword: type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The password used within the cluster for the kadmin service on the cluster-dedicated KDC, which maintains Kerberos principals, password policies, and keytabs for the cluster.',
    ),
  ),
  'CrossRealmTrustPrincipalPassword?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'Required only when establishing a cross-realm trust with a KDC in a different realm. The cross-realm principal password, which must be identical across realms.',
    ),
  ),
  'ADDomainJoinUser?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'Required only when establishing a cross-realm trust with an Active Directory domain. A user with sufficient privileges to join resources to the domain.',
    ),
  ),
  'ADDomainJoinPassword?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The Active Directory password for <code>ADDomainJoinUser</code>.'),
  ),
}).describe(
  'Attributes for Kerberos configuration when Kerberos authentication is enabled using a security configuration. For more information see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-kerberos.html">Use Kerberos Authentication</a> in the <i>Amazon EMR Management Guide</i>.',
)

export type KerberosAttributes = typeof KerberosAttributesSchema.infer

export const OptionalArnTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type OptionalArnType = typeof OptionalArnTypeSchema.infer

export const PlacementGroupStrategySchema = type("'SPREAD' | 'PARTITION' | 'CLUSTER' | 'NONE'")

export type PlacementGroupStrategy = typeof PlacementGroupStrategySchema.infer

export const PlacementGroupConfigSchema = type({
  InstanceRole: type(InstanceRoleTypeSchema).and(
    type('unknown').describe(
      '<p>Role of the instance in the cluster.</p> <p>Starting with Amazon EMR version 5.23.0, the only supported instance role is <code>MASTER</code>.</p>',
    ),
  ),
  'PlacementStrategy?': type(PlacementGroupStrategySchema).and(
    type('unknown').describe(
      '<p>EC2 Placement Group strategy associated with instance role.</p> <p>Starting with Amazon EMR version 5.23.0, the only supported placement strategy is <code>SPREAD</code> for the <code>MASTER</code> instance role.</p>',
    ),
  ),
}).describe(
  '<p>Placement group configuration for an Amazon EMR cluster. The configuration specifies the placement strategy that can be applied to instance roles during cluster creation.</p> <p>To use this configuration, consider attaching managed policy AmazonElasticMapReducePlacementGroupPolicy to the EMR role.</p>',
)

export type PlacementGroupConfig = typeof PlacementGroupConfigSchema.infer

export const PlacementGroupConfigListSchema = type(PlacementGroupConfigSchema).array()

export type PlacementGroupConfigList = typeof PlacementGroupConfigListSchema.infer

export const ClusterSchema = type({
  'Id?': type(ClusterIdSchema).and(
    type('unknown').describe('The unique identifier for the cluster.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the cluster.')),
  'Status?': type(ClusterStatusSchema).and(
    type('unknown').describe('The current status details about the cluster.'),
  ),
  'Ec2InstanceAttributes?': type(Ec2InstanceAttributesSchema).and(
    type('unknown').describe(
      'Provides information about the EC2 instances in a cluster grouped by category. For example, key name, subnet ID, IAM instance profile, and so on.',
    ),
  ),
  'InstanceCollectionType?': type(InstanceCollectionTypeSchema).and(
    type('unknown').describe(
      '<note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note> <p>The instance group configuration of the cluster. A value of <code>INSTANCE_GROUP</code> indicates a uniform instance group configuration. A value of <code>INSTANCE_FLEET</code> indicates an instance fleets configuration.</p>',
    ),
  ),
  'LogUri?': type(StringSchema).and(
    type('unknown').describe(
      'The path to the Amazon S3 location where logs for this cluster are stored.',
    ),
  ),
  'LogEncryptionKmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      ' The KMS key used for encrypting log files. This attribute is only available with EMR version 5.30.0 and later, excluding EMR 6.0.0. ',
    ),
  ),
  'RequestedAmiVersion?': type(StringSchema).and(
    type('unknown').describe('The AMI version requested for this cluster.'),
  ),
  'RunningAmiVersion?': type(StringSchema).and(
    type('unknown').describe('The AMI version running on this cluster.'),
  ),
  'ReleaseLabel?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon EMR release label, which determines the version of open-source application packages installed on the cluster. Release labels are in the form <code>emr-x.x.x</code>, where x.x.x is an Amazon EMR release version such as <code>emr-5.14.0</code>. For more information about Amazon EMR release versions and included application versions and features, see <a href="https://docs.aws.amazon.com/emr/latest/ReleaseGuide/">https://docs.aws.amazon.com/emr/latest/ReleaseGuide/</a>. The release label applies only to Amazon EMR releases version 4.0 and later. Earlier versions use <code>AmiVersion</code>.',
    ),
  ),
  'AutoTerminate?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the cluster should terminate after completing all steps.',
    ),
  ),
  'TerminationProtected?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether Amazon EMR will lock the cluster to prevent the EC2 instances from being terminated by an API call or user intervention, or in the event of a cluster error.',
    ),
  ),
  'VisibleToAllUsers?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the cluster is visible to IAM principals in the Amazon Web Services account associated with the cluster. When <code>true</code>, IAM principals in the Amazon Web Services account can perform EMR cluster actions on the cluster that their IAM policies allow. When <code>false</code>, only the IAM principal that created the cluster and the Amazon Web Services account root user can perform EMR actions, regardless of IAM permissions policies attached to other IAM principals.</p> <p>The default value is <code>true</code> if a value is not provided when creating a cluster using the EMR API <a>RunJobFlow</a> command, the CLI <a href="https://docs.aws.amazon.com/cli/latest/reference/emr/create-cluster.html">create-cluster</a> command, or the Amazon Web Services Management Console.</p>',
    ),
  ),
  'Applications?': type(ApplicationListSchema).and(
    type('unknown').describe('The applications installed on this cluster.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('A list of tags associated with a cluster.'),
  ),
  'ServiceRole?': type(StringSchema).and(
    type('unknown').describe(
      'The IAM role that Amazon EMR assumes in order to access Amazon Web Services resources on your behalf.',
    ),
  ),
  'NormalizedInstanceHours?': type(IntegerSchema).and(
    type('unknown').describe(
      'An approximation of the cost of the cluster, represented in m1.small/hours. This value is incremented one time for every hour an m1.small instance runs. Larger instances are weighted more, so an EC2 instance that is roughly four times more expensive would result in the normalized instance hours being incremented by four. This result is only an approximation and does not reflect the actual billing rate.',
    ),
  ),
  'MasterPublicDnsName?': type(StringSchema).and(
    type('unknown').describe(
      'The DNS name of the master node. If the cluster is on a private subnet, this is the private DNS name. On a public subnet, this is the public DNS name.',
    ),
  ),
  'Configurations?': type(ConfigurationListSchema).and(
    type('unknown').describe(
      'Applies only to Amazon EMR releases 4.x and later. The list of Configurations supplied to the EMR cluster.',
    ),
  ),
  'SecurityConfiguration?': type(XmlStringSchema).and(
    type('unknown').describe('The name of the security configuration applied to the cluster.'),
  ),
  'AutoScalingRole?': type(XmlStringSchema).and(
    type('unknown').describe(
      'An IAM role for automatic scaling policies. The default role is <code>EMR_AutoScaling_DefaultRole</code>. The IAM role provides permissions that the automatic scaling feature requires to launch and terminate EC2 instances in an instance group.',
    ),
  ),
  'ScaleDownBehavior?': type(ScaleDownBehaviorSchema).and(
    type('unknown').describe(
      'The way that individual Amazon EC2 instances terminate when an automatic scale-in activity occurs or an instance group is resized. <code>TERMINATE_AT_INSTANCE_HOUR</code> indicates that Amazon EMR terminates nodes at the instance-hour boundary, regardless of when the request to terminate the instance was submitted. This option is only available with Amazon EMR 5.1.0 and later and is the default for clusters created using that version. <code>TERMINATE_AT_TASK_COMPLETION</code> indicates that Amazon EMR adds nodes to a deny list and drains tasks from nodes before terminating the Amazon EC2 instances, regardless of the instance-hour boundary. With either behavior, Amazon EMR removes the least active nodes first and blocks instance termination if it could lead to HDFS corruption. <code>TERMINATE_AT_TASK_COMPLETION</code> is available only in Amazon EMR version 4.1.0 and later, and is the default for versions of Amazon EMR earlier than 5.1.0.',
    ),
  ),
  'CustomAmiId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'Available only in Amazon EMR version 5.7.0 and later. The ID of a custom Amazon EBS-backed Linux AMI if the cluster uses a custom AMI.',
    ),
  ),
  'EbsRootVolumeSize?': type(IntegerSchema).and(
    type('unknown').describe(
      'The size, in GiB, of the Amazon EBS root device volume of the Linux AMI that is used for each EC2 instance. Available in Amazon EMR version 4.x and later.',
    ),
  ),
  'RepoUpgradeOnBoot?': type(RepoUpgradeOnBootSchema).and(
    type('unknown').describe(
      'Applies only when <code>CustomAmiID</code> is used. Specifies the type of updates that are applied from the Amazon Linux AMI package repositories when an instance boots using the AMI.',
    ),
  ),
  'KerberosAttributes?': type(KerberosAttributesSchema).and(
    type('unknown').describe(
      'Attributes for Kerberos configuration when Kerberos authentication is enabled using a security configuration. For more information see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-kerberos.html">Use Kerberos Authentication</a> in the <i>Amazon EMR Management Guide</i>.',
    ),
  ),
  'ClusterArn?': type(ArnTypeSchema).and(
    type('unknown').describe('The Amazon Resource Name of the cluster.'),
  ),
  'OutpostArn?': type(OptionalArnTypeSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the Outpost where the cluster is launched. ',
    ),
  ),
  'StepConcurrencyLevel?': type(IntegerSchema).and(
    type('unknown').describe('Specifies the number of steps that can be executed concurrently.'),
  ),
  'PlacementGroups?': type(PlacementGroupConfigListSchema).and(
    type('unknown').describe('Placement group configured for an Amazon EMR cluster.'),
  ),
  'OSReleaseLabel?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Linux release specified in a cluster launch RunJobFlow request. If no Amazon Linux release was specified, the default Amazon Linux release is shown in the response.',
    ),
  ),
}).describe('The detailed description of the cluster.')

export type Cluster = typeof ClusterSchema.infer

export const DescribeClusterOutputSchema = type({
  'Cluster?': type(ClusterSchema).and(
    type('unknown').describe('This output contains the details for the requested cluster.'),
  ),
}).describe('This output contains the description of the cluster.')

export type DescribeClusterOutput = typeof DescribeClusterOutputSchema.infer

export const DescribeClusterInputSchema = type({
  ClusterId: type(ClusterIdSchema).and(
    type('unknown').describe('The identifier of the cluster to describe.'),
  ),
}).describe('This input determines which cluster to describe.')

export type DescribeClusterInput = typeof DescribeClusterInputSchema.infer

export const JobFlowExecutionStateSchema = type(
  "'STARTING' | 'BOOTSTRAPPING' | 'RUNNING' | 'WAITING' | 'SHUTTING_DOWN' | 'TERMINATED' | 'COMPLETED' | 'FAILED'",
).describe('The type of instance.')

export type JobFlowExecutionState = typeof JobFlowExecutionStateSchema.infer

export const JobFlowExecutionStatusDetailSchema = type({
  State: type(JobFlowExecutionStateSchema).and(
    type('unknown').describe('The state of the job flow.'),
  ),
  CreationDateTime: type(DateSchema).and(
    type('unknown').describe('The creation date and time of the job flow.'),
  ),
  'StartDateTime?': type(DateSchema).and(
    type('unknown').describe('The start date and time of the job flow.'),
  ),
  'ReadyDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time when the job flow was ready to start running bootstrap actions.',
    ),
  ),
  'EndDateTime?': type(DateSchema).and(
    type('unknown').describe('The completion date and time of the job flow.'),
  ),
  'LastStateChangeReason?': type(XmlStringSchema).and(
    type('unknown').describe('Description of the job flow last changed state.'),
  ),
}).describe('Describes the status of the cluster (job flow).')

export type JobFlowExecutionStatusDetail = typeof JobFlowExecutionStatusDetailSchema.infer

export const InstanceGroupStateSchema = type(
  "'PROVISIONING' | 'BOOTSTRAPPING' | 'RUNNING' | 'RECONFIGURING' | 'RESIZING' | 'SUSPENDED' | 'TERMINATING' | 'TERMINATED' | 'ARRESTED' | 'SHUTTING_DOWN' | 'ENDED'",
)

export type InstanceGroupState = typeof InstanceGroupStateSchema.infer

export const InstanceGroupDetailSchema = type({
  'InstanceGroupId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('Unique identifier for the instance group.'),
  ),
  'Name?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('Friendly name for the instance group.'),
  ),
  Market: type(MarketTypeSchema).and(
    type('unknown').describe('Market type of the EC2 instances used to create a cluster node.'),
  ),
  InstanceRole: type(InstanceRoleTypeSchema).and(
    type('unknown').describe('Instance group role in the cluster'),
  ),
  'BidPrice?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'If specified, indicates that the instance group uses Spot Instances. This is the maximum price you are willing to pay for Spot Instances. Specify <code>OnDemandPrice</code> to set the amount equal to the On-Demand price, or specify an amount in USD.',
    ),
  ),
  InstanceType: type(InstanceTypeSchema).and(type('unknown').describe('EC2 instance type.')),
  InstanceRequestCount: type(IntegerSchema).and(
    type('unknown').describe('Target number of instances to run in the instance group.'),
  ),
  InstanceRunningCount: type(IntegerSchema).and(
    type('unknown').describe('Actual count of running instances.'),
  ),
  State: type(InstanceGroupStateSchema).and(
    type('unknown').describe(
      'State of instance group. The following values are no longer supported: STARTING, TERMINATED, and FAILED.',
    ),
  ),
  'LastStateChangeReason?': type(XmlStringSchema).and(
    type('unknown').describe('Details regarding the state of the instance group.'),
  ),
  CreationDateTime: type(DateSchema).and(
    type('unknown').describe('The date/time the instance group was created.'),
  ),
  'StartDateTime?': type(DateSchema).and(
    type('unknown').describe('The date/time the instance group was started.'),
  ),
  'ReadyDateTime?': type(DateSchema).and(
    type('unknown').describe('The date/time the instance group was available to the cluster.'),
  ),
  'EndDateTime?': type(DateSchema).and(
    type('unknown').describe('The date/time the instance group was terminated.'),
  ),
  'CustomAmiId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The custom AMI ID to use for the provisioned instance group.'),
  ),
}).describe('Detailed information about an instance group.')

export type InstanceGroupDetail = typeof InstanceGroupDetailSchema.infer

export const InstanceGroupDetailListSchema = type(InstanceGroupDetailSchema).array()

export type InstanceGroupDetailList = typeof InstanceGroupDetailListSchema.infer

export const PlacementTypeSchema = type({
  'AvailabilityZone?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The Amazon EC2 Availability Zone for the cluster. <code>AvailabilityZone</code> is used for uniform instance groups, while <code>AvailabilityZones</code> (plural) is used for instance fleets.',
    ),
  ),
  'AvailabilityZones?': type(XmlStringMaxLen256ListSchema).and(
    type('unknown').describe(
      '<p>When multiple Availability Zones are specified, Amazon EMR evaluates them and launches instances in the optimal Availability Zone. <code>AvailabilityZones</code> is used for instance fleets, while <code>AvailabilityZone</code> (singular) is used for uniform instance groups.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
    ),
  ),
}).describe('The Amazon EC2 Availability Zone configuration of the cluster (job flow).')

export type PlacementType = typeof PlacementTypeSchema.infer

export const JobFlowInstancesDetailSchema = type({
  MasterInstanceType: type(InstanceTypeSchema).and(
    type('unknown').describe('The Amazon EC2 master node instance type.'),
  ),
  'MasterPublicDnsName?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The DNS name of the master node. If the cluster is on a private subnet, this is the private DNS name. On a public subnet, this is the public DNS name.',
    ),
  ),
  'MasterInstanceId?': type(XmlStringSchema).and(
    type('unknown').describe('The Amazon EC2 instance identifier of the master node.'),
  ),
  SlaveInstanceType: type(InstanceTypeSchema).and(
    type('unknown').describe('The Amazon EC2 core and task node instance type.'),
  ),
  InstanceCount: type(IntegerSchema).and(
    type('unknown').describe(
      'The number of Amazon EC2 instances in the cluster. If the value is 1, the same instance serves as both the master and core and task node. If the value is greater than 1, one instance is the master node and all others are core and task nodes.',
    ),
  ),
  'InstanceGroups?': type(InstanceGroupDetailListSchema).and(
    type('unknown').describe('Details about the instance groups in a cluster.'),
  ),
  'NormalizedInstanceHours?': type(IntegerSchema).and(
    type('unknown').describe(
      'An approximation of the cost of the cluster, represented in m1.small/hours. This value is increased one time for every hour that an m1.small instance runs. Larger instances are weighted more heavily, so an Amazon EC2 instance that is roughly four times more expensive would result in the normalized instance hours being increased incrementally four times. This result is only an approximation and does not reflect the actual billing rate.',
    ),
  ),
  'Ec2KeyName?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The name of an Amazon EC2 key pair that can be used to connect to the master node using SSH.',
    ),
  ),
  'Ec2SubnetId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'For clusters launched within Amazon Virtual Private Cloud, this is the identifier of the subnet where the cluster was launched.',
    ),
  ),
  'Placement?': type(PlacementTypeSchema).and(
    type('unknown').describe('The Amazon EC2 Availability Zone for the cluster.'),
  ),
  'KeepJobFlowAliveWhenNoSteps?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the cluster should remain available after completing all steps.',
    ),
  ),
  'TerminationProtected?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the Amazon EC2 instances in the cluster are protected from termination by API calls, user intervention, or in the event of a job-flow error.',
    ),
  ),
  'HadoopVersion?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The Hadoop version for the cluster.'),
  ),
}).describe('Specify the type of Amazon EC2 instances that the cluster (job flow) runs on.')

export type JobFlowInstancesDetail = typeof JobFlowInstancesDetailSchema.infer

export const StepExecutionStateSchema = type(
  "'PENDING' | 'RUNNING' | 'CONTINUE' | 'COMPLETED' | 'CANCELLED' | 'FAILED' | 'INTERRUPTED'",
)

export type StepExecutionState = typeof StepExecutionStateSchema.infer

export const StepExecutionStatusDetailSchema = type({
  State: type(StepExecutionStateSchema).and(type('unknown').describe('The state of the step.')),
  CreationDateTime: type(DateSchema).and(
    type('unknown').describe('The creation date and time of the step.'),
  ),
  'StartDateTime?': type(DateSchema).and(
    type('unknown').describe('The start date and time of the step.'),
  ),
  'EndDateTime?': type(DateSchema).and(
    type('unknown').describe('The completion date and time of the step.'),
  ),
  'LastStateChangeReason?': type(XmlStringSchema).and(
    type('unknown').describe("A description of the step's current state."),
  ),
}).describe('The execution state of a step.')

export type StepExecutionStatusDetail = typeof StepExecutionStatusDetailSchema.infer

export const StepDetailSchema = type({
  StepConfig: type(StepConfigSchema).and(type('unknown').describe('The step configuration.')),
  ExecutionStatusDetail: type(StepExecutionStatusDetailSchema).and(
    type('unknown').describe('The description of the step status.'),
  ),
}).describe('Combines the execution state and configuration of a step.')

export type StepDetail = typeof StepDetailSchema.infer

export const StepDetailListSchema = type(StepDetailSchema).array()

export type StepDetailList = typeof StepDetailListSchema.infer

export const ScriptBootstrapActionConfigSchema = type({
  Path: type(XmlStringSchema).and(
    type('unknown').describe(
      'Location in Amazon S3 of the script to run during a bootstrap action.',
    ),
  ),
  'Args?': type(XmlStringListSchema).and(
    type('unknown').describe(
      'A list of command line arguments to pass to the bootstrap action script.',
    ),
  ),
}).describe('Configuration of the script to run during a bootstrap action.')

export type ScriptBootstrapActionConfig = typeof ScriptBootstrapActionConfigSchema.infer

export const BootstrapActionConfigSchema = type({
  Name: type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The name of the bootstrap action.'),
  ),
  ScriptBootstrapAction: type(ScriptBootstrapActionConfigSchema).and(
    type('unknown').describe('The script run by the bootstrap action.'),
  ),
}).describe('Configuration of a bootstrap action.')

export type BootstrapActionConfig = typeof BootstrapActionConfigSchema.infer

export const BootstrapActionDetailSchema = type({
  'BootstrapActionConfig?': type(BootstrapActionConfigSchema).and(
    type('unknown').describe('A description of the bootstrap action.'),
  ),
}).describe('Reports the configuration of a bootstrap action in a cluster (job flow).')

export type BootstrapActionDetail = typeof BootstrapActionDetailSchema.infer

export const BootstrapActionDetailListSchema = type(BootstrapActionDetailSchema).array()

export type BootstrapActionDetailList = typeof BootstrapActionDetailListSchema.infer

export const SupportedProductsListSchema = type(XmlStringMaxLen256Schema).array()

export type SupportedProductsList = typeof SupportedProductsListSchema.infer

export const JobFlowDetailSchema = type({
  JobFlowId: type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The job flow identifier.'),
  ),
  Name: type(XmlStringMaxLen256Schema).and(type('unknown').describe('The name of the job flow.')),
  'LogUri?': type(XmlStringSchema).and(
    type('unknown').describe('The location in Amazon S3 where log files for the job are stored.'),
  ),
  'LogEncryptionKmsKeyId?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The KMS key used for encrypting log files. This attribute is only available with EMR version 5.30.0 and later, excluding EMR 6.0.0.',
    ),
  ),
  'AmiVersion?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'Applies only to Amazon EMR AMI versions 3.x and 2.x. For Amazon EMR releases 4.0 and later, <code>ReleaseLabel</code> is used. To specify a custom AMI, use <code>CustomAmiID</code>.',
    ),
  ),
  ExecutionStatusDetail: type(JobFlowExecutionStatusDetailSchema).and(
    type('unknown').describe('Describes the execution status of the job flow.'),
  ),
  Instances: type(JobFlowInstancesDetailSchema).and(
    type('unknown').describe('Describes the Amazon EC2 instances of the job flow.'),
  ),
  'Steps?': type(StepDetailListSchema).and(
    type('unknown').describe('A list of steps run by the job flow.'),
  ),
  'BootstrapActions?': type(BootstrapActionDetailListSchema).and(
    type('unknown').describe('A list of the bootstrap actions run by the job flow.'),
  ),
  'SupportedProducts?': type(SupportedProductsListSchema).and(
    type('unknown').describe(
      'A list of strings set by third-party software when the job flow is launched. If you are not using third-party software to manage the job flow, this value is empty.',
    ),
  ),
  'VisibleToAllUsers?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the cluster is visible to IAM principals in the Amazon Web Services account associated with the cluster. When <code>true</code>, IAM principals in the Amazon Web Services account can perform EMR cluster actions that their IAM policies allow. When <code>false</code>, only the IAM principal that created the cluster and the Amazon Web Services account root user can perform EMR actions, regardless of IAM permissions policies attached to other IAM principals.</p> <p>The default value is <code>true</code> if a value is not provided when creating a cluster using the EMR API <a>RunJobFlow</a> command, the CLI <a href="https://docs.aws.amazon.com/cli/latest/reference/emr/create-cluster.html">create-cluster</a> command, or the Amazon Web Services Management Console.</p>',
    ),
  ),
  'JobFlowRole?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The IAM role that was specified when the job flow was launched. The EC2 instances of the job flow assume this role.',
    ),
  ),
  'ServiceRole?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The IAM role that is assumed by the Amazon EMR service to access Amazon Web Services resources on your behalf.',
    ),
  ),
  'AutoScalingRole?': type(XmlStringSchema).and(
    type('unknown').describe(
      'An IAM role for automatic scaling policies. The default role is <code>EMR_AutoScaling_DefaultRole</code>. The IAM role provides a way for the automatic scaling feature to get the required permissions it needs to launch and terminate EC2 instances in an instance group.',
    ),
  ),
  'ScaleDownBehavior?': type(ScaleDownBehaviorSchema).and(
    type('unknown').describe(
      'The way that individual Amazon EC2 instances terminate when an automatic scale-in activity occurs or an instance group is resized. <code>TERMINATE_AT_INSTANCE_HOUR</code> indicates that Amazon EMR terminates nodes at the instance-hour boundary, regardless of when the request to terminate the instance was submitted. This option is only available with Amazon EMR 5.1.0 and later and is the default for clusters created using that version. <code>TERMINATE_AT_TASK_COMPLETION</code> indicates that Amazon EMR adds nodes to a deny list and drains tasks from nodes before terminating the Amazon EC2 instances, regardless of the instance-hour boundary. With either behavior, Amazon EMR removes the least active nodes first and blocks instance termination if it could lead to HDFS corruption. <code>TERMINATE_AT_TASK_COMPLETION</code> available only in Amazon EMR version 4.1.0 and later, and is the default for versions of Amazon EMR earlier than 5.1.0.',
    ),
  ),
}).describe('A description of a cluster (job flow).')

export type JobFlowDetail = typeof JobFlowDetailSchema.infer

export const JobFlowDetailListSchema = type(JobFlowDetailSchema).array()

export type JobFlowDetailList = typeof JobFlowDetailListSchema.infer

export const DescribeJobFlowsOutputSchema = type({
  'JobFlows?': type(JobFlowDetailListSchema).and(
    type('unknown').describe('A list of job flows matching the parameters supplied.'),
  ),
}).describe(' The output for the <a>DescribeJobFlows</a> operation. ')

export type DescribeJobFlowsOutput = typeof DescribeJobFlowsOutputSchema.infer

export const JobFlowExecutionStateListSchema = type(JobFlowExecutionStateSchema).array()

export type JobFlowExecutionStateList = typeof JobFlowExecutionStateListSchema.infer

export const DescribeJobFlowsInputSchema = type({
  'CreatedAfter?': type(DateSchema).and(
    type('unknown').describe('Return only job flows created after this date and time.'),
  ),
  'CreatedBefore?': type(DateSchema).and(
    type('unknown').describe('Return only job flows created before this date and time.'),
  ),
  'JobFlowIds?': type(XmlStringListSchema).and(
    type('unknown').describe('Return only job flows whose job flow ID is contained in this list.'),
  ),
  'JobFlowStates?': type(JobFlowExecutionStateListSchema).and(
    type('unknown').describe('Return only job flows whose state is contained in this list.'),
  ),
}).describe(' The input for the <a>DescribeJobFlows</a> operation. ')

export type DescribeJobFlowsInput = typeof DescribeJobFlowsInputSchema.infer

export const ExecutionEngineTypeSchema = type("'EMR'")

export type ExecutionEngineType = typeof ExecutionEngineTypeSchema.infer

export const ExecutionEngineConfigSchema = type({
  Id: type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The unique identifier of the execution engine. For an EMR cluster, this is the cluster ID.',
    ),
  ),
  'Type?': type(ExecutionEngineTypeSchema).and(
    type('unknown').describe(
      'The type of execution engine. A value of <code>EMR</code> specifies an EMR cluster.',
    ),
  ),
  'MasterInstanceSecurityGroupId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'An optional unique ID of an EC2 security group to associate with the master instance of the EMR cluster for this notebook execution. For more information see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-managed-notebooks-security-groups.html">Specifying EC2 Security Groups for EMR Notebooks</a> in the <i>EMR Management Guide</i>.',
    ),
  ),
}).describe(
  'Specifies the execution engine (cluster) to run the notebook and perform the notebook execution, for example, an EMR cluster.',
)

export type ExecutionEngineConfig = typeof ExecutionEngineConfigSchema.infer

export const NotebookExecutionStatusSchema = type(
  "'START_PENDING' | 'STARTING' | 'RUNNING' | 'FINISHING' | 'FINISHED' | 'FAILING' | 'FAILED' | 'STOP_PENDING' | 'STOPPING' | 'STOPPED'",
)

export type NotebookExecutionStatus = typeof NotebookExecutionStatusSchema.infer

export const NotebookExecutionSchema = type({
  'NotebookExecutionId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The unique identifier of a notebook execution.'),
  ),
  'EditorId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The unique identifier of the EMR Notebook that is used for the notebook execution.',
    ),
  ),
  'ExecutionEngine?': type(ExecutionEngineConfigSchema).and(
    type('unknown').describe(
      'The execution engine, such as an EMR cluster, used to run the EMR notebook and perform the notebook execution.',
    ),
  ),
  'NotebookExecutionName?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('A name for the notebook execution.'),
  ),
  'NotebookParams?': type(XmlStringSchema).and(
    type('unknown').describe(
      'Input parameters in JSON format passed to the EMR Notebook at runtime for execution.',
    ),
  ),
  'Status?': type(NotebookExecutionStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the notebook execution.</p> <ul> <li> <p> <code>START_PENDING</code> indicates that the cluster has received the execution request but execution has not begun.</p> </li> <li> <p> <code>STARTING</code> indicates that the execution is starting on the cluster.</p> </li> <li> <p> <code>RUNNING</code> indicates that the execution is being processed by the cluster.</p> </li> <li> <p> <code>FINISHING</code> indicates that execution processing is in the final stages.</p> </li> <li> <p> <code>FINISHED</code> indicates that the execution has completed without error.</p> </li> <li> <p> <code>FAILING</code> indicates that the execution is failing and will not finish successfully.</p> </li> <li> <p> <code>FAILED</code> indicates that the execution failed.</p> </li> <li> <p> <code>STOP_PENDING</code> indicates that the cluster has received a <code>StopNotebookExecution</code> request and the stop is pending.</p> </li> <li> <p> <code>STOPPING</code> indicates that the cluster is in the process of stopping the execution as a result of a <code>StopNotebookExecution</code> request.</p> </li> <li> <p> <code>STOPPED</code> indicates that the execution stopped because of a <code>StopNotebookExecution</code> request.</p> </li> </ul>',
    ),
  ),
  'StartTime?': type(DateSchema).and(
    type('unknown').describe('The timestamp when notebook execution started.'),
  ),
  'EndTime?': type(DateSchema).and(
    type('unknown').describe('The timestamp when notebook execution ended.'),
  ),
  'Arn?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the notebook execution.'),
  ),
  'OutputNotebookURI?': type(XmlStringSchema).and(
    type('unknown').describe("The location of the notebook execution's output file in Amazon S3."),
  ),
  'LastStateChangeReason?': type(XmlStringSchema).and(
    type('unknown').describe('The reason for the latest status change of the notebook execution.'),
  ),
  'NotebookInstanceSecurityGroupId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The unique identifier of the EC2 security group associated with the EMR Notebook instance. For more information see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-managed-notebooks-security-groups.html">Specifying EC2 Security Groups for EMR Notebooks</a> in the <i>EMR Management Guide</i>.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of tags associated with a notebook execution. Tags are user-defined key-value pairs that consist of a required key string with a maximum of 128 characters and an optional value string with a maximum of 256 characters.',
    ),
  ),
}).describe(
  'A notebook execution. An execution is a specific instance that an EMR Notebook is run using the <code>StartNotebookExecution</code> action.',
)

export type NotebookExecution = typeof NotebookExecutionSchema.infer

export const DescribeNotebookExecutionOutputSchema = type({
  'NotebookExecution?': type(NotebookExecutionSchema).and(
    type('unknown').describe('Properties of the notebook execution.'),
  ),
})

export type DescribeNotebookExecutionOutput = typeof DescribeNotebookExecutionOutputSchema.infer

export const DescribeNotebookExecutionInputSchema = type({
  NotebookExecutionId: type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The unique identifier of the notebook execution.'),
  ),
})

export type DescribeNotebookExecutionInput = typeof DescribeNotebookExecutionInputSchema.infer

export const SimplifiedApplicationSchema = type({
  'Name?': type(StringSchema).and(
    type('unknown').describe(
      'The returned release label application name. For example, <code>hadoop</code>.',
    ),
  ),
  'Version?': type(StringSchema).and(
    type('unknown').describe(
      'The returned release label application version. For example, <code>3.2.1</code>.',
    ),
  ),
}).describe('The returned release label application names or versions.')

export type SimplifiedApplication = typeof SimplifiedApplicationSchema.infer

export const SimplifiedApplicationListSchema = type(SimplifiedApplicationSchema).array()

export type SimplifiedApplicationList = typeof SimplifiedApplicationListSchema.infer

export const OSReleaseSchema = type({
  'Label?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Linux release specified for a cluster in the RunJobFlow request. The format is as shown in <a href="https://docs.aws.amazon.com/AL2/latest/relnotes/relnotes-20220218.html"> <i>Amazon Linux 2 Release Notes</i> </a>. For example, 2.0.20220218.1.',
    ),
  ),
}).describe('The Amazon Linux release specified for a cluster in the RunJobFlow request.')

export type OSRelease = typeof OSReleaseSchema.infer

export const OSReleaseListSchema = type(OSReleaseSchema).array()

export type OSReleaseList = typeof OSReleaseListSchema.infer

export const DescribeReleaseLabelOutputSchema = type({
  'ReleaseLabel?': type(StringSchema).and(
    type('unknown').describe('The target release label described in the response.'),
  ),
  'Applications?': type(SimplifiedApplicationListSchema).and(
    type('unknown').describe(
      'The list of applications available for the target release label. <code>Name</code> is the name of the application. <code>Version</code> is the concise version of the application.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token. Reserved for future use. Currently set to null.',
    ),
  ),
  'AvailableOSReleases?': type(OSReleaseListSchema).and(
    type('unknown').describe(
      'The list of available Amazon Linux release versions for an Amazon EMR release. Contains a Label field that is formatted as shown in <a href="https://docs.aws.amazon.com/AL2/latest/relnotes/relnotes-al2.html"> <i>Amazon Linux 2 Release Notes</i> </a>. For example, <a href="https://docs.aws.amazon.com/AL2/latest/relnotes/relnotes-20220218.html">2.0.20220218.1</a>.',
    ),
  ),
})

export type DescribeReleaseLabelOutput = typeof DescribeReleaseLabelOutputSchema.infer

export const MaxResultsNumberSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResultsNumber = typeof MaxResultsNumberSchema.infer

export const DescribeReleaseLabelInputSchema = type({
  'ReleaseLabel?': type(StringSchema).and(
    type('unknown').describe('The target release label to be described.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token. Reserved for future use. Currently set to null.',
    ),
  ),
  'MaxResults?': type(MaxResultsNumberSchema).and(
    type('unknown').describe('Reserved for future use. Currently set to null.'),
  ),
})

export type DescribeReleaseLabelInput = typeof DescribeReleaseLabelInputSchema.infer

export const DescribeSecurityConfigurationOutputSchema = type({
  'Name?': type(XmlStringSchema).and(
    type('unknown').describe('The name of the security configuration.'),
  ),
  'SecurityConfiguration?': type(StringSchema).and(
    type('unknown').describe('The security configuration details in JSON format.'),
  ),
  'CreationDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time the security configuration was created'),
  ),
})

export type DescribeSecurityConfigurationOutput =
  typeof DescribeSecurityConfigurationOutputSchema.infer

export const DescribeSecurityConfigurationInputSchema = type({
  Name: type(XmlStringSchema).and(
    type('unknown').describe('The name of the security configuration.'),
  ),
})

export type DescribeSecurityConfigurationInput =
  typeof DescribeSecurityConfigurationInputSchema.infer

export const HadoopStepConfigSchema = type({
  'Jar?': type(StringSchema).and(
    type('unknown').describe('The path to the JAR file that runs during the step.'),
  ),
  'Properties?': type(StringMapSchema).and(
    type('unknown').describe(
      'The list of Java properties that are set when the step runs. You can use these properties to pass key-value pairs to your main function.',
    ),
  ),
  'MainClass?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the main class in the specified Java file. If not specified, the JAR file should specify a main class in its manifest file.',
    ),
  ),
  'Args?': type(StringListSchema).and(
    type('unknown').describe(
      "The list of command line arguments to pass to the JAR file's main function for execution.",
    ),
  ),
}).describe(
  'A cluster step consisting of a JAR file whose main function will be executed. The main function submits a job for Hadoop to execute and waits for the job to finish or fail.',
)

export type HadoopStepConfig = typeof HadoopStepConfigSchema.infer

export const StepStateSchema = type(
  "'PENDING' | 'CANCEL_PENDING' | 'RUNNING' | 'COMPLETED' | 'CANCELLED' | 'FAILED' | 'INTERRUPTED'",
)

export type StepState = typeof StepStateSchema.infer

export const StepStateChangeReasonCodeSchema = type("'NONE'")

export type StepStateChangeReasonCode = typeof StepStateChangeReasonCodeSchema.infer

export const StepStateChangeReasonSchema = type({
  'Code?': type(StepStateChangeReasonCodeSchema).and(
    type('unknown').describe(
      'The programmable code for the state change reason. Note: Currently, the service provides no code for the state change.',
    ),
  ),
  'Message?': type(StringSchema).and(
    type('unknown').describe('The descriptive message for the state change reason.'),
  ),
}).describe('The details of the step state change reason.')

export type StepStateChangeReason = typeof StepStateChangeReasonSchema.infer

export const FailureDetailsSchema = type({
  'Reason?': type(StringSchema).and(
    type('unknown').describe(
      'The reason for the step failure. In the case where the service cannot successfully determine the root cause of the failure, it returns "Unknown Error" as a reason.',
    ),
  ),
  'Message?': type(StringSchema).and(
    type('unknown').describe(
      'The descriptive message including the error the Amazon EMR service has identified as the cause of step failure. This is text from an error log that describes the root cause of the failure.',
    ),
  ),
  'LogFile?': type(StringSchema).and(
    type('unknown').describe(
      'The path to the log file where the step failure root cause was originally recorded.',
    ),
  ),
}).describe(
  'The details of the step failure. The service attempts to detect the root cause for many common failures.',
)

export type FailureDetails = typeof FailureDetailsSchema.infer

export const StepTimelineSchema = type({
  'CreationDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time when the cluster step was created.'),
  ),
  'StartDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time when the cluster step execution started.'),
  ),
  'EndDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time when the cluster step execution completed or failed.',
    ),
  ),
}).describe('The timeline of the cluster step lifecycle.')

export type StepTimeline = typeof StepTimelineSchema.infer

export const StepStatusSchema = type({
  'State?': type(StepStateSchema).and(
    type('unknown').describe('The execution state of the cluster step.'),
  ),
  'StateChangeReason?': type(StepStateChangeReasonSchema).and(
    type('unknown').describe('The reason for the step execution status change.'),
  ),
  'FailureDetails?': type(FailureDetailsSchema).and(
    type('unknown').describe(
      'The details for the step failure including reason, message, and log file path where the root cause was identified.',
    ),
  ),
  'Timeline?': type(StepTimelineSchema).and(
    type('unknown').describe('The timeline of the cluster step status over time.'),
  ),
}).describe('The execution status details of the cluster step.')

export type StepStatus = typeof StepStatusSchema.infer

export const StepSchema = type({
  'Id?': type(StepIdSchema).and(type('unknown').describe('The identifier of the cluster step.')),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the cluster step.')),
  'Config?': type(HadoopStepConfigSchema).and(
    type('unknown').describe('The Hadoop job configuration of the cluster step.'),
  ),
  'ActionOnFailure?': type(ActionOnFailureSchema).and(
    type('unknown').describe(
      "<p>The action to take when the cluster step fails. Possible values are <code>TERMINATE_CLUSTER</code>, <code>CANCEL_AND_WAIT</code>, and <code>CONTINUE</code>. <code>TERMINATE_JOB_FLOW</code> is provided for backward compatibility. We recommend using <code>TERMINATE_CLUSTER</code> instead.</p> <p>If a cluster's <code>StepConcurrencyLevel</code> is greater than <code>1</code>, do not use <code>AddJobFlowSteps</code> to submit a step with this parameter set to <code>CANCEL_AND_WAIT</code> or <code>TERMINATE_CLUSTER</code>. The step is not submitted and the action fails with a message that the <code>ActionOnFailure</code> setting is not valid.</p> <p>If you change a cluster's <code>StepConcurrencyLevel</code> to be greater than 1 while a step is running, the <code>ActionOnFailure</code> parameter may not behave as you expect. In this case, for a step that fails with this parameter set to <code>CANCEL_AND_WAIT</code>, pending steps and the running step are not canceled; for a step that fails with this parameter set to <code>TERMINATE_CLUSTER</code>, the cluster does not terminate.</p>",
    ),
  ),
  'Status?': type(StepStatusSchema).and(
    type('unknown').describe('The current execution status details of the cluster step.'),
  ),
  'ExecutionRoleArn?': type(OptionalArnTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the runtime role for a step on the cluster. The runtime role can be a cross-account IAM role. The runtime role ARN is a combination of account ID, role name, and role type using the following format: <code>arn:partition:service:region:account:resource</code>. </p> <p>For example, <code>arn:aws:iam::1234567890:role/ReadOnly</code> is a correctly formatted runtime role ARN.</p>',
    ),
  ),
}).describe('This represents a step in a cluster.')

export type Step = typeof StepSchema.infer

export const DescribeStepOutputSchema = type({
  'Step?': type(StepSchema).and(
    type('unknown').describe('The step details for the requested step identifier.'),
  ),
}).describe('This output contains the description of the cluster step.')

export type DescribeStepOutput = typeof DescribeStepOutputSchema.infer

export const DescribeStepInputSchema = type({
  ClusterId: type(ClusterIdSchema).and(
    type('unknown').describe('The identifier of the cluster with steps to describe.'),
  ),
  StepId: type(StepIdSchema).and(
    type('unknown').describe('The identifier of the step to describe.'),
  ),
}).describe('This input determines which step to describe.')

export type DescribeStepInput = typeof DescribeStepInputSchema.infer

export const StudioSchema = type({
  'StudioId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The ID of the Amazon EMR Studio.'),
  ),
  'StudioArn?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Amazon EMR Studio.'),
  ),
  'Name?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The name of the Amazon EMR Studio.'),
  ),
  'Description?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The detailed description of the Amazon EMR Studio.'),
  ),
  'AuthMode?': type(AuthModeSchema).and(
    type('unknown').describe(
      'Specifies whether the Amazon EMR Studio authenticates users using IAM or IAM Identity Center.',
    ),
  ),
  'VpcId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The ID of the VPC associated with the Amazon EMR Studio.'),
  ),
  'SubnetIds?': type(SubnetIdListSchema).and(
    type('unknown').describe(
      'The list of IDs of the subnets associated with the Amazon EMR Studio.',
    ),
  ),
  'ServiceRole?': type(XmlStringSchema).and(
    type('unknown').describe('The name of the IAM role assumed by the Amazon EMR Studio.'),
  ),
  'UserRole?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The name of the IAM role assumed by users logged in to the Amazon EMR Studio. A Studio only requires a <code>UserRole</code> when you use IAM authentication.',
    ),
  ),
  'WorkspaceSecurityGroupId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The ID of the Workspace security group associated with the Amazon EMR Studio. The Workspace security group allows outbound network traffic to resources in the Engine security group and to the internet.',
    ),
  ),
  'EngineSecurityGroupId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The ID of the Engine security group associated with the Amazon EMR Studio. The Engine security group allows inbound network traffic from resources in the Workspace security group.',
    ),
  ),
  'Url?': type(XmlStringSchema).and(
    type('unknown').describe('The unique access URL of the Amazon EMR Studio.'),
  ),
  'CreationTime?': type(DateSchema).and(
    type('unknown').describe('The time the Amazon EMR Studio was created.'),
  ),
  'DefaultS3Location?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The Amazon S3 location to back up Amazon EMR Studio Workspaces and notebook files.',
    ),
  ),
  'IdpAuthUrl?': type(XmlStringSchema).and(
    type('unknown').describe(
      "Your identity provider's authentication endpoint. Amazon EMR Studio redirects federated users to this endpoint for authentication when logging in to a Studio with the Studio URL.",
    ),
  ),
  'IdpRelayStateParameterName?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      "The name of your identity provider's <code>RelayState</code> parameter.",
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('A list of tags associated with the Amazon EMR Studio.'),
  ),
}).describe('Details for an Amazon EMR Studio including ID, creation time, name, and so on.')

export type Studio = typeof StudioSchema.infer

export const DescribeStudioOutputSchema = type({
  'Studio?': type(StudioSchema).and(type('unknown').describe('The Amazon EMR Studio details.')),
})

export type DescribeStudioOutput = typeof DescribeStudioOutputSchema.infer

export const DescribeStudioInputSchema = type({
  StudioId: type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The Amazon EMR Studio ID.'),
  ),
})

export type DescribeStudioInput = typeof DescribeStudioInputSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const AutoTerminationPolicySchema = type({
  'IdleTimeout?': type(LongSchema).and(
    type('unknown').describe(
      'Specifies the amount of idle time in seconds after which the cluster automatically terminates. You can specify a minimum of 60 seconds and a maximum of 604800 seconds (seven days).',
    ),
  ),
}).describe(
  'An auto-termination policy for an Amazon EMR cluster. An auto-termination policy defines the amount of idle time in seconds after which a cluster automatically terminates. For alternative cluster termination options, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-termination.html">Control cluster termination</a>.',
)

export type AutoTerminationPolicy = typeof AutoTerminationPolicySchema.infer

export const GetAutoTerminationPolicyOutputSchema = type({
  'AutoTerminationPolicy?': type(AutoTerminationPolicySchema).and(
    type('unknown').describe(
      'Specifies the auto-termination policy that is attached to an Amazon EMR cluster. ',
    ),
  ),
})

export type GetAutoTerminationPolicyOutput = typeof GetAutoTerminationPolicyOutputSchema.infer

export const GetAutoTerminationPolicyInputSchema = type({
  ClusterId: type(ClusterIdSchema).and(
    type('unknown').describe(
      'Specifies the ID of the Amazon EMR cluster for which the auto-termination policy will be fetched.',
    ),
  ),
})

export type GetAutoTerminationPolicyInput = typeof GetAutoTerminationPolicyInputSchema.infer

export const PortSchema = type('number.integer >= -1 & number.integer <= 65535')

export type Port = typeof PortSchema.infer

export const PortRangeSchema = type({
  MinRange: type(PortSchema).and(
    type('unknown').describe('The smallest port number in a specified range of port numbers.'),
  ),
  'MaxRange?': type(PortSchema).and(
    type('unknown').describe('The smallest port number in a specified range of port numbers.'),
  ),
}).describe(
  'A list of port ranges that are permitted to allow inbound traffic from all public IP addresses. To specify a single port, use the same value for <code>MinRange</code> and <code>MaxRange</code>.',
)

export type PortRange = typeof PortRangeSchema.infer

export const PortRangesSchema = type(PortRangeSchema).array()

export type PortRanges = typeof PortRangesSchema.infer

export const BlockPublicAccessConfigurationSchema = type({
  BlockPublicSecurityGroupRules: type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether Amazon EMR block public access is enabled (<code>true</code>) or disabled (<code>false</code>). By default, the value is <code>false</code> for accounts that have created EMR clusters before July 2019. For accounts created after this, the default is <code>true</code>.',
    ),
  ),
  'PermittedPublicSecurityGroupRuleRanges?': type(PortRangesSchema).and(
    type('unknown').describe(
      '<p>Specifies ports and port ranges that are permitted to have security group rules that allow inbound traffic from all public sources. For example, if Port 23 (Telnet) is specified for <code>PermittedPublicSecurityGroupRuleRanges</code>, Amazon EMR allows cluster creation if a security group associated with the cluster has a rule that allows inbound traffic on Port 23 from IPv4 0.0.0.0/0 or IPv6 port ::/0 as the source.</p> <p>By default, Port 22, which is used for SSH access to the cluster EC2 instances, is in the list of <code>PermittedPublicSecurityGroupRuleRanges</code>.</p>',
    ),
  ),
}).describe(
  "A configuration for Amazon EMR block public access. When <code>BlockPublicSecurityGroupRules</code> is set to <code>true</code>, Amazon EMR prevents cluster creation if one of the cluster's security groups has a rule that allows inbound traffic from 0.0.0.0/0 or ::/0 on a port, unless the port is specified as an exception using <code>PermittedPublicSecurityGroupRuleRanges</code>.",
)

export type BlockPublicAccessConfiguration = typeof BlockPublicAccessConfigurationSchema.infer

export const BlockPublicAccessConfigurationMetadataSchema = type({
  CreationDateTime: type(DateSchema).and(
    type('unknown').describe('The date and time that the configuration was created.'),
  ),
  CreatedByArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name that created or last modified the configuration.',
    ),
  ),
}).describe(
  'Properties that describe the Amazon Web Services principal that created the <code>BlockPublicAccessConfiguration</code> using the <code>PutBlockPublicAccessConfiguration</code> action as well as the date and time that the configuration was created. Each time a configuration for block public access is updated, Amazon EMR updates this metadata.',
)

export type BlockPublicAccessConfigurationMetadata =
  typeof BlockPublicAccessConfigurationMetadataSchema.infer

export const GetBlockPublicAccessConfigurationOutputSchema = type({
  BlockPublicAccessConfiguration: type(BlockPublicAccessConfigurationSchema).and(
    type('unknown').describe(
      '<p>A configuration for Amazon EMR block public access. The configuration applies to all clusters created in your account for the current Region. The configuration specifies whether block public access is enabled. If block public access is enabled, security groups associated with the cluster cannot have rules that allow inbound traffic from 0.0.0.0/0 or ::/0 on a port, unless the port is specified as an exception using <code>PermittedPublicSecurityGroupRuleRanges</code> in the <code>BlockPublicAccessConfiguration</code>. By default, Port 22 (SSH) is an exception, and public access is allowed on this port. You can change this by updating the block public access configuration to remove the exception.</p> <note> <p>For accounts that created clusters in a Region before November 25, 2019, block public access is disabled by default in that Region. To use this feature, you must manually enable and configure it. For accounts that did not create an EMR cluster in a Region before this date, block public access is enabled by default in that Region.</p> </note>',
    ),
  ),
  BlockPublicAccessConfigurationMetadata: type(BlockPublicAccessConfigurationMetadataSchema).and(
    type('unknown').describe(
      'Properties that describe the Amazon Web Services principal that created the <code>BlockPublicAccessConfiguration</code> using the <code>PutBlockPublicAccessConfiguration</code> action as well as the date and time that the configuration was created. Each time a configuration for block public access is updated, Amazon EMR updates this metadata.',
    ),
  ),
})

export type GetBlockPublicAccessConfigurationOutput =
  typeof GetBlockPublicAccessConfigurationOutputSchema.infer

export const GetBlockPublicAccessConfigurationInputSchema = type({})

export type GetBlockPublicAccessConfigurationInput =
  typeof GetBlockPublicAccessConfigurationInputSchema.infer

export const UsernamePasswordSchema = type({
  'Username?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The username associated with the temporary credentials that you use to connect to cluster endpoints.',
    ),
  ),
  'Password?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The password associated with the temporary credentials that you use to connect to cluster endpoints.',
    ),
  ),
}).describe('The username and password that you use to connect to cluster endpoints.')

export type UsernamePassword = typeof UsernamePasswordSchema.infer

export const CredentialsSchema = type({
  'UsernamePassword?': type(UsernamePasswordSchema).and(
    type('unknown').describe(
      'The username and password that you use to connect to cluster endpoints.',
    ),
  ),
}).describe(
  'The credentials that you can use to connect to cluster endpoints. Credentials consist of a username and a password.',
)

export type Credentials = typeof CredentialsSchema.infer

export const GetClusterSessionCredentialsOutputSchema = type({
  'Credentials?': type(CredentialsSchema).and(
    type('unknown').describe(
      'The credentials that you can use to connect to cluster endpoints that support username and password authentication.',
    ),
  ),
  'ExpiresAt?': type(DateSchema).and(
    type('unknown').describe(
      'The time when the credentials that are returned by the <code>GetClusterSessionCredentials</code> API expire.',
    ),
  ),
})

export type GetClusterSessionCredentialsOutput =
  typeof GetClusterSessionCredentialsOutputSchema.infer

export const GetClusterSessionCredentialsInputSchema = type({
  ClusterId: type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The unique identifier of the cluster.'),
  ),
  ExecutionRoleArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the runtime role for interactive workload submission on the cluster. The runtime role can be a cross-account IAM role. The runtime role ARN is a combination of account ID, role name, and role type using the following format: <code>arn:partition:service:region:account:resource</code>.',
    ),
  ),
})

export type GetClusterSessionCredentialsInput = typeof GetClusterSessionCredentialsInputSchema.infer

export const ComputeLimitsUnitTypeSchema = type("'InstanceFleetUnits' | 'Instances' | 'VCPU'")

export type ComputeLimitsUnitType = typeof ComputeLimitsUnitTypeSchema.infer

export const ComputeLimitsSchema = type({
  UnitType: type(ComputeLimitsUnitTypeSchema).and(
    type('unknown').describe(' The unit type used for specifying a managed scaling policy. '),
  ),
  MinimumCapacityUnits: type(IntegerSchema).and(
    type('unknown').describe(
      ' The lower boundary of EC2 units. It is measured through vCPU cores or instances for instance groups and measured through units for instance fleets. Managed scaling activities are not allowed beyond this boundary. The limit only applies to the core and task nodes. The master node cannot be scaled after initial configuration. ',
    ),
  ),
  MaximumCapacityUnits: type(IntegerSchema).and(
    type('unknown').describe(
      ' The upper boundary of EC2 units. It is measured through vCPU cores or instances for instance groups and measured through units for instance fleets. Managed scaling activities are not allowed beyond this boundary. The limit only applies to the core and task nodes. The master node cannot be scaled after initial configuration. ',
    ),
  ),
  'MaximumOnDemandCapacityUnits?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The upper boundary of On-Demand EC2 units. It is measured through vCPU cores or instances for instance groups and measured through units for instance fleets. The On-Demand units are not allowed to scale beyond this boundary. The parameter is used to split capacity allocation between On-Demand and Spot Instances. ',
    ),
  ),
  'MaximumCoreCapacityUnits?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The upper boundary of EC2 units for core node type in a cluster. It is measured through vCPU cores or instances for instance groups and measured through units for instance fleets. The core units are not allowed to scale beyond this boundary. The parameter is used to split capacity allocation between core and task nodes. ',
    ),
  ),
}).describe(
  ' The EC2 unit limits for a managed scaling policy. The managed scaling activity of a cluster can not be above or below these limits. The limit only applies to the core and task nodes. The master node cannot be scaled after initial configuration. ',
)

export type ComputeLimits = typeof ComputeLimitsSchema.infer

export const ManagedScalingPolicySchema = type({
  'ComputeLimits?': type(ComputeLimitsSchema).and(
    type('unknown').describe(
      'The EC2 unit limits for a managed scaling policy. The managed scaling activity of a cluster is not allowed to go above or below these limits. The limit only applies to the core and task nodes. The master node cannot be scaled after initial configuration.',
    ),
  ),
}).describe(
  ' Managed scaling policy for an Amazon EMR cluster. The policy specifies the limits for resources that can be added or terminated from a cluster. The policy only applies to the core and task nodes. The master node cannot be scaled after initial configuration. ',
)

export type ManagedScalingPolicy = typeof ManagedScalingPolicySchema.infer

export const GetManagedScalingPolicyOutputSchema = type({
  'ManagedScalingPolicy?': type(ManagedScalingPolicySchema).and(
    type('unknown').describe(
      'Specifies the managed scaling policy that is attached to an Amazon EMR cluster. ',
    ),
  ),
})

export type GetManagedScalingPolicyOutput = typeof GetManagedScalingPolicyOutputSchema.infer

export const GetManagedScalingPolicyInputSchema = type({
  ClusterId: type(ClusterIdSchema).and(
    type('unknown').describe(
      'Specifies the ID of the cluster for which the managed scaling policy will be fetched. ',
    ),
  ),
})

export type GetManagedScalingPolicyInput = typeof GetManagedScalingPolicyInputSchema.infer

export const SessionMappingDetailSchema = type({
  'StudioId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The ID of the Amazon EMR Studio.'),
  ),
  'IdentityId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The globally unique identifier (GUID) of the user or group.'),
  ),
  'IdentityName?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The name of the user or group. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserName">UserName</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-DisplayName">DisplayName</a> in the <i>IAM Identity Center Identity Store API Reference</i>.',
    ),
  ),
  'IdentityType?': type(IdentityTypeSchema).and(
    type('unknown').describe(
      'Specifies whether the identity mapped to the Amazon EMR Studio is a user or a group.',
    ),
  ),
  'SessionPolicyArn?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the session policy associated with the user or group.',
    ),
  ),
  'CreationTime?': type(DateSchema).and(
    type('unknown').describe('The time the session mapping was created.'),
  ),
  'LastModifiedTime?': type(DateSchema).and(
    type('unknown').describe('The time the session mapping was last modified.'),
  ),
}).describe(
  'Details for an Amazon EMR Studio session mapping including creation time, user or group ID, Studio ID, and so on.',
)

export type SessionMappingDetail = typeof SessionMappingDetailSchema.infer

export const GetStudioSessionMappingOutputSchema = type({
  'SessionMapping?': type(SessionMappingDetailSchema).and(
    type('unknown').describe(
      'The session mapping details for the specified Amazon EMR Studio and identity, including session policy ARN and creation time.',
    ),
  ),
})

export type GetStudioSessionMappingOutput = typeof GetStudioSessionMappingOutputSchema.infer

export const GetStudioSessionMappingInputSchema = type({
  StudioId: type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The ID of the Amazon EMR Studio.'),
  ),
  'IdentityId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The globally unique identifier (GUID) of the user or group. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserId">UserId</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-GroupId">GroupId</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified.',
    ),
  ),
  'IdentityName?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The name of the user or group to fetch. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserName">UserName</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-DisplayName">DisplayName</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified.',
    ),
  ),
  IdentityType: type(IdentityTypeSchema).and(
    type('unknown').describe('Specifies whether the identity to fetch is a user or a group.'),
  ),
})

export type GetStudioSessionMappingInput = typeof GetStudioSessionMappingInputSchema.infer

export const CommandSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the command.')),
  'ScriptPath?': type(StringSchema).and(
    type('unknown').describe('The Amazon S3 location of the command script.'),
  ),
  'Args?': type(StringListSchema).and(
    type('unknown').describe('Arguments for Amazon EMR to pass to the command for execution.'),
  ),
}).describe('An entity describing an executable that runs on a cluster.')

export type Command = typeof CommandSchema.infer

export const CommandListSchema = type(CommandSchema).array()

export type CommandList = typeof CommandListSchema.infer

export const MarkerSchema = type('string')

export type Marker = typeof MarkerSchema.infer

export const ListBootstrapActionsOutputSchema = type({
  'BootstrapActions?': type(CommandListSchema).and(
    type('unknown').describe('The bootstrap actions associated with the cluster.'),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The pagination token that indicates the next set of results to retrieve.',
    ),
  ),
}).describe('This output contains the bootstrap actions detail.')

export type ListBootstrapActionsOutput = typeof ListBootstrapActionsOutputSchema.infer

export const ListBootstrapActionsInputSchema = type({
  ClusterId: type(ClusterIdSchema).and(
    type('unknown').describe('The cluster identifier for the bootstrap actions to list.'),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The pagination token that indicates the next set of results to retrieve.',
    ),
  ),
}).describe('This input determines which bootstrap actions to retrieve.')

export type ListBootstrapActionsInput = typeof ListBootstrapActionsInputSchema.infer

export const ClusterSummarySchema = type({
  'Id?': type(ClusterIdSchema).and(
    type('unknown').describe('The unique identifier for the cluster.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the cluster.')),
  'Status?': type(ClusterStatusSchema).and(
    type('unknown').describe('The details about the current status of the cluster.'),
  ),
  'NormalizedInstanceHours?': type(IntegerSchema).and(
    type('unknown').describe(
      'An approximation of the cost of the cluster, represented in m1.small/hours. This value is incremented one time for every hour an m1.small instance runs. Larger instances are weighted more, so an EC2 instance that is roughly four times more expensive would result in the normalized instance hours being incremented by four. This result is only an approximation and does not reflect the actual billing rate.',
    ),
  ),
  'ClusterArn?': type(ArnTypeSchema).and(
    type('unknown').describe('The Amazon Resource Name of the cluster.'),
  ),
  'OutpostArn?': type(OptionalArnTypeSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the Outpost where the cluster is launched. ',
    ),
  ),
}).describe('The summary description of the cluster.')

export type ClusterSummary = typeof ClusterSummarySchema.infer

export const ClusterSummaryListSchema = type(ClusterSummarySchema).array()

export type ClusterSummaryList = typeof ClusterSummaryListSchema.infer

export const ListClustersOutputSchema = type({
  'Clusters?': type(ClusterSummaryListSchema).and(
    type('unknown').describe('The list of clusters for the account based on the given filters.'),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The pagination token that indicates the next set of results to retrieve.',
    ),
  ),
}).describe(
  'This contains a ClusterSummaryList with the cluster details; for example, the cluster IDs, names, and status.',
)

export type ListClustersOutput = typeof ListClustersOutputSchema.infer

export const ClusterStateListSchema = type(ClusterStateSchema).array()

export type ClusterStateList = typeof ClusterStateListSchema.infer

export const ListClustersInputSchema = type({
  'CreatedAfter?': type(DateSchema).and(
    type('unknown').describe(
      'The creation date and time beginning value filter for listing clusters.',
    ),
  ),
  'CreatedBefore?': type(DateSchema).and(
    type('unknown').describe('The creation date and time end value filter for listing clusters.'),
  ),
  'ClusterStates?': type(ClusterStateListSchema).and(
    type('unknown').describe(
      'The cluster state filters to apply when listing clusters. Clusters that change state while this action runs may be not be returned as expected in the list of clusters.',
    ),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The pagination token that indicates the next set of results to retrieve.',
    ),
  ),
}).describe(
  'This input determines how the ListClusters action filters the list of clusters that it returns.',
)

export type ListClustersInput = typeof ListClustersInputSchema.infer

export const InstanceFleetStateSchema = type(
  "'PROVISIONING' | 'BOOTSTRAPPING' | 'RUNNING' | 'RESIZING' | 'SUSPENDED' | 'TERMINATING' | 'TERMINATED'",
)

export type InstanceFleetState = typeof InstanceFleetStateSchema.infer

export const InstanceFleetStateChangeReasonCodeSchema = type(
  "'INTERNAL_ERROR' | 'VALIDATION_ERROR' | 'INSTANCE_FAILURE' | 'CLUSTER_TERMINATED'",
)

export type InstanceFleetStateChangeReasonCode =
  typeof InstanceFleetStateChangeReasonCodeSchema.infer

export const InstanceFleetStateChangeReasonSchema = type({
  'Code?': type(InstanceFleetStateChangeReasonCodeSchema).and(
    type('unknown').describe('A code corresponding to the reason the state change occurred.'),
  ),
  'Message?': type(StringSchema).and(type('unknown').describe('An explanatory message.')),
}).describe(
  '<p>Provides status change reason details for the instance fleet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
)

export type InstanceFleetStateChangeReason = typeof InstanceFleetStateChangeReasonSchema.infer

export const InstanceFleetTimelineSchema = type({
  'CreationDateTime?': type(DateSchema).and(
    type('unknown').describe('The time and date the instance fleet was created.'),
  ),
  'ReadyDateTime?': type(DateSchema).and(
    type('unknown').describe('The time and date the instance fleet was ready to run jobs.'),
  ),
  'EndDateTime?': type(DateSchema).and(
    type('unknown').describe('The time and date the instance fleet terminated.'),
  ),
}).describe(
  '<p>Provides historical timestamps for the instance fleet, including the time of creation, the time it became ready to run jobs, and the time of termination.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
)

export type InstanceFleetTimeline = typeof InstanceFleetTimelineSchema.infer

export const InstanceFleetStatusSchema = type({
  'State?': type(InstanceFleetStateSchema).and(
    type('unknown').describe(
      "<p>A code representing the instance fleet status.</p> <ul> <li> <p> <code>PROVISIONING</code>—The instance fleet is provisioning EC2 resources and is not yet ready to run jobs.</p> </li> <li> <p> <code>BOOTSTRAPPING</code>—EC2 instances and other resources have been provisioned and the bootstrap actions specified for the instances are underway.</p> </li> <li> <p> <code>RUNNING</code>—EC2 instances and other resources are running. They are either executing jobs or waiting to execute jobs.</p> </li> <li> <p> <code>RESIZING</code>—A resize operation is underway. EC2 instances are either being added or removed.</p> </li> <li> <p> <code>SUSPENDED</code>—A resize operation could not complete. Existing EC2 instances are running, but instances can't be added or removed.</p> </li> <li> <p> <code>TERMINATING</code>—The instance fleet is terminating EC2 instances.</p> </li> <li> <p> <code>TERMINATED</code>—The instance fleet is no longer active, and all EC2 instances have been terminated.</p> </li> </ul>",
    ),
  ),
  'StateChangeReason?': type(InstanceFleetStateChangeReasonSchema).and(
    type('unknown').describe('Provides status change reason details for the instance fleet.'),
  ),
  'Timeline?': type(InstanceFleetTimelineSchema).and(
    type('unknown').describe(
      'Provides historical timestamps for the instance fleet, including the time of creation, the time it became ready to run jobs, and the time of termination.',
    ),
  ),
}).describe(
  '<p>The status of the instance fleet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
)

export type InstanceFleetStatus = typeof InstanceFleetStatusSchema.infer

export const EbsBlockDeviceSchema = type({
  'VolumeSpecification?': type(VolumeSpecificationSchema).and(
    type('unknown').describe(
      'EBS volume specifications such as volume type, IOPS, size (GiB) and throughput (MiB/s) that are requested for the EBS volume attached to an EC2 instance in the cluster.',
    ),
  ),
  'Device?': type(StringSchema).and(
    type('unknown').describe('The device name that is exposed to the instance, such as /dev/sdh.'),
  ),
}).describe('Configuration of requested EBS block device associated with the instance group.')

export type EbsBlockDevice = typeof EbsBlockDeviceSchema.infer

export const EbsBlockDeviceListSchema = type(EbsBlockDeviceSchema).array()

export type EbsBlockDeviceList = typeof EbsBlockDeviceListSchema.infer

export const InstanceTypeSpecificationSchema = type({
  'InstanceType?': type(InstanceTypeSchema).and(
    type('unknown').describe('The EC2 instance type, for example <code>m3.xlarge</code>.'),
  ),
  'WeightedCapacity?': type(WholeNumberSchema).and(
    type('unknown').describe(
      'The number of units that a provisioned instance of this type provides toward fulfilling the target capacities defined in <a>InstanceFleetConfig</a>. Capacity values represent performance characteristics such as vCPUs, memory, or I/O. If not specified, the default value is 1.',
    ),
  ),
  'BidPrice?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The bid price for each EC2 Spot Instance type as defined by <code>InstanceType</code>. Expressed in USD.',
    ),
  ),
  'BidPriceAsPercentageOfOnDemandPrice?': type(NonNegativeDoubleSchema).and(
    type('unknown').describe(
      'The bid price, as a percentage of On-Demand price, for each EC2 Spot Instance as defined by <code>InstanceType</code>. Expressed as a number (for example, 20 specifies 20%).',
    ),
  ),
  'Configurations?': type(ConfigurationListSchema).and(
    type('unknown').describe(
      'A configuration classification that applies when provisioning cluster instances, which can include configurations for applications and software bundled with Amazon EMR.',
    ),
  ),
  'EbsBlockDevices?': type(EbsBlockDeviceListSchema).and(
    type('unknown').describe(
      'The configuration of Amazon Elastic Block Store (Amazon EBS) attached to each instance as defined by <code>InstanceType</code>.',
    ),
  ),
  'EbsOptimized?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      'Evaluates to <code>TRUE</code> when the specified <code>InstanceType</code> is EBS-optimized.',
    ),
  ),
  'CustomAmiId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The custom AMI ID to use for the instance type.'),
  ),
}).describe(
  '<p>The configuration specification for each instance type in an instance fleet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
)

export type InstanceTypeSpecification = typeof InstanceTypeSpecificationSchema.infer

export const InstanceTypeSpecificationListSchema = type(InstanceTypeSpecificationSchema).array()

export type InstanceTypeSpecificationList = typeof InstanceTypeSpecificationListSchema.infer

export const InstanceFleetSchema = type({
  'Id?': type(InstanceFleetIdSchema).and(
    type('unknown').describe('The unique identifier of the instance fleet.'),
  ),
  'Name?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('A friendly name for the instance fleet.'),
  ),
  'Status?': type(InstanceFleetStatusSchema).and(
    type('unknown').describe('The current status of the instance fleet. '),
  ),
  'InstanceFleetType?': type(InstanceFleetTypeSchema).and(
    type('unknown').describe(
      'The node type that the instance fleet hosts. Valid values are MASTER, CORE, or TASK. ',
    ),
  ),
  'TargetOnDemandCapacity?': type(WholeNumberSchema).and(
    type('unknown').describe(
      '<p>The target capacity of On-Demand units for the instance fleet, which determines how many On-Demand Instances to provision. When the instance fleet launches, Amazon EMR tries to provision On-Demand Instances as specified by <a>InstanceTypeConfig</a>. Each instance configuration has a specified <code>WeightedCapacity</code>. When an On-Demand Instance is provisioned, the <code>WeightedCapacity</code> units count toward the target capacity. Amazon EMR provisions instances until the target capacity is totally fulfilled, even if this results in an overage. For example, if there are 2 units remaining to fulfill capacity, and Amazon EMR can only provision an instance with a <code>WeightedCapacity</code> of 5 units, the instance is provisioned, and the target capacity is exceeded by 3 units. You can use <a>InstanceFleet$ProvisionedOnDemandCapacity</a> to determine the Spot capacity units that have been provisioned for the instance fleet.</p> <note> <p>If not specified or set to 0, only Spot Instances are provisioned for the instance fleet using <code>TargetSpotCapacity</code>. At least one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> should be greater than 0. For a master instance fleet, only one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> can be specified, and its value must be 1.</p> </note>',
    ),
  ),
  'TargetSpotCapacity?': type(WholeNumberSchema).and(
    type('unknown').describe(
      '<p>The target capacity of Spot units for the instance fleet, which determines how many Spot Instances to provision. When the instance fleet launches, Amazon EMR tries to provision Spot Instances as specified by <a>InstanceTypeConfig</a>. Each instance configuration has a specified <code>WeightedCapacity</code>. When a Spot instance is provisioned, the <code>WeightedCapacity</code> units count toward the target capacity. Amazon EMR provisions instances until the target capacity is totally fulfilled, even if this results in an overage. For example, if there are 2 units remaining to fulfill capacity, and Amazon EMR can only provision an instance with a <code>WeightedCapacity</code> of 5 units, the instance is provisioned, and the target capacity is exceeded by 3 units. You can use <a>InstanceFleet$ProvisionedSpotCapacity</a> to determine the Spot capacity units that have been provisioned for the instance fleet.</p> <note> <p>If not specified or set to 0, only On-Demand Instances are provisioned for the instance fleet. At least one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> should be greater than 0. For a master instance fleet, only one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> can be specified, and its value must be 1.</p> </note>',
    ),
  ),
  'ProvisionedOnDemandCapacity?': type(WholeNumberSchema).and(
    type('unknown').describe(
      'The number of On-Demand units that have been provisioned for the instance fleet to fulfill <code>TargetOnDemandCapacity</code>. This provisioned capacity might be less than or greater than <code>TargetOnDemandCapacity</code>.',
    ),
  ),
  'ProvisionedSpotCapacity?': type(WholeNumberSchema).and(
    type('unknown').describe(
      'The number of Spot units that have been provisioned for this instance fleet to fulfill <code>TargetSpotCapacity</code>. This provisioned capacity might be less than or greater than <code>TargetSpotCapacity</code>.',
    ),
  ),
  'InstanceTypeSpecifications?': type(InstanceTypeSpecificationListSchema).and(
    type('unknown').describe(
      'An array of specifications for the instance types that comprise an instance fleet.',
    ),
  ),
  'LaunchSpecifications?': type(InstanceFleetProvisioningSpecificationsSchema).and(
    type('unknown').describe('Describes the launch specification for an instance fleet. '),
  ),
  'ResizeSpecifications?': type(InstanceFleetResizingSpecificationsSchema).and(
    type('unknown').describe('The resize specification for the instance fleet.'),
  ),
}).describe(
  '<p>Describes an instance fleet, which is a group of EC2 instances that host a particular node type (master, core, or task) in an Amazon EMR cluster. Instance fleets can consist of a mix of instance types and On-Demand and Spot Instances, which are provisioned to meet a defined target capacity. </p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
)

export type InstanceFleet = typeof InstanceFleetSchema.infer

export const InstanceFleetListSchema = type(InstanceFleetSchema).array()

export type InstanceFleetList = typeof InstanceFleetListSchema.infer

export const ListInstanceFleetsOutputSchema = type({
  'InstanceFleets?': type(InstanceFleetListSchema).and(
    type('unknown').describe('The list of instance fleets for the cluster and given filters.'),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The pagination token that indicates the next set of results to retrieve.',
    ),
  ),
})

export type ListInstanceFleetsOutput = typeof ListInstanceFleetsOutputSchema.infer

export const ListInstanceFleetsInputSchema = type({
  ClusterId: type(ClusterIdSchema).and(
    type('unknown').describe('The unique identifier of the cluster.'),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The pagination token that indicates the next set of results to retrieve.',
    ),
  ),
})

export type ListInstanceFleetsInput = typeof ListInstanceFleetsInputSchema.infer

export const InstanceGroupIdSchema = type('string')

export type InstanceGroupId = typeof InstanceGroupIdSchema.infer

export const InstanceGroupTypeSchema = type("'MASTER' | 'CORE' | 'TASK'")

export type InstanceGroupType = typeof InstanceGroupTypeSchema.infer

export const InstanceGroupStateChangeReasonCodeSchema = type(
  "'INTERNAL_ERROR' | 'VALIDATION_ERROR' | 'INSTANCE_FAILURE' | 'CLUSTER_TERMINATED'",
)

export type InstanceGroupStateChangeReasonCode =
  typeof InstanceGroupStateChangeReasonCodeSchema.infer

export const InstanceGroupStateChangeReasonSchema = type({
  'Code?': type(InstanceGroupStateChangeReasonCodeSchema).and(
    type('unknown').describe('The programmable code for the state change reason.'),
  ),
  'Message?': type(StringSchema).and(
    type('unknown').describe('The status change reason description.'),
  ),
}).describe('The status change reason details for the instance group.')

export type InstanceGroupStateChangeReason = typeof InstanceGroupStateChangeReasonSchema.infer

export const InstanceGroupTimelineSchema = type({
  'CreationDateTime?': type(DateSchema).and(
    type('unknown').describe('The creation date and time of the instance group.'),
  ),
  'ReadyDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time when the instance group became ready to perform tasks.',
    ),
  ),
  'EndDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time when the instance group terminated.'),
  ),
}).describe('The timeline of the instance group lifecycle.')

export type InstanceGroupTimeline = typeof InstanceGroupTimelineSchema.infer

export const InstanceGroupStatusSchema = type({
  'State?': type(InstanceGroupStateSchema).and(
    type('unknown').describe('The current state of the instance group.'),
  ),
  'StateChangeReason?': type(InstanceGroupStateChangeReasonSchema).and(
    type('unknown').describe('The status change reason details for the instance group.'),
  ),
  'Timeline?': type(InstanceGroupTimelineSchema).and(
    type('unknown').describe('The timeline of the instance group status over time.'),
  ),
}).describe('The details of the instance group status.')

export type InstanceGroupStatus = typeof InstanceGroupStatusSchema.infer

export const InstanceIdSchema = type('string')

export type InstanceId = typeof InstanceIdSchema.infer

export const EC2InstanceIdsListSchema = type(InstanceIdSchema).array()

export type EC2InstanceIdsList = typeof EC2InstanceIdsListSchema.infer

export const InstanceResizePolicySchema = type({
  'InstancesToTerminate?': type(EC2InstanceIdsListSchema).and(
    type('unknown').describe(
      'Specific list of instances to be terminated when shrinking an instance group.',
    ),
  ),
  'InstancesToProtect?': type(EC2InstanceIdsListSchema).and(
    type('unknown').describe(
      'Specific list of instances to be protected when shrinking an instance group.',
    ),
  ),
  'InstanceTerminationTimeout?': type(IntegerSchema).and(
    type('unknown').describe(
      'Decommissioning timeout override for the specific list of instances to be terminated.',
    ),
  ),
}).describe(
  'Custom policy for requesting termination protection or termination of specific instances when shrinking an instance group.',
)

export type InstanceResizePolicy = typeof InstanceResizePolicySchema.infer

export const ShrinkPolicySchema = type({
  'DecommissionTimeout?': type(IntegerSchema).and(
    type('unknown').describe(
      'The desired timeout for decommissioning an instance. Overrides the default YARN decommissioning timeout.',
    ),
  ),
  'InstanceResizePolicy?': type(InstanceResizePolicySchema).and(
    type('unknown').describe(
      'Custom policy for requesting termination protection or termination of specific instances when shrinking an instance group.',
    ),
  ),
}).describe(
  'Policy for customizing shrink operations. Allows configuration of decommissioning timeout and targeted instance shrinking.',
)

export type ShrinkPolicy = typeof ShrinkPolicySchema.infer

export const AutoScalingPolicyStateSchema = type(
  "'PENDING' | 'ATTACHING' | 'ATTACHED' | 'DETACHING' | 'DETACHED' | 'FAILED'",
)

export type AutoScalingPolicyState = typeof AutoScalingPolicyStateSchema.infer

export const AutoScalingPolicyStateChangeReasonCodeSchema = type(
  "'USER_REQUEST' | 'PROVISION_FAILURE' | 'CLEANUP_FAILURE'",
)

export type AutoScalingPolicyStateChangeReasonCode =
  typeof AutoScalingPolicyStateChangeReasonCodeSchema.infer

export const AutoScalingPolicyStateChangeReasonSchema = type({
  'Code?': type(AutoScalingPolicyStateChangeReasonCodeSchema).and(
    type('unknown').describe(
      'The code indicating the reason for the change in status.<code>USER_REQUEST</code> indicates that the scaling policy status was changed by a user. <code>PROVISION_FAILURE</code> indicates that the status change was because the policy failed to provision. <code>CLEANUP_FAILURE</code> indicates an error.',
    ),
  ),
  'Message?': type(StringSchema).and(
    type('unknown').describe(
      'A friendly, more verbose message that accompanies an automatic scaling policy state change.',
    ),
  ),
}).describe('The reason for an <a>AutoScalingPolicyStatus</a> change.')

export type AutoScalingPolicyStateChangeReason =
  typeof AutoScalingPolicyStateChangeReasonSchema.infer

export const AutoScalingPolicyStatusSchema = type({
  'State?': type(AutoScalingPolicyStateSchema).and(
    type('unknown').describe('Indicates the status of the automatic scaling policy.'),
  ),
  'StateChangeReason?': type(AutoScalingPolicyStateChangeReasonSchema).and(
    type('unknown').describe('The reason for a change in status.'),
  ),
}).describe('The status of an automatic scaling policy. ')

export type AutoScalingPolicyStatus = typeof AutoScalingPolicyStatusSchema.infer

export const AutoScalingPolicyDescriptionSchema = type({
  'Status?': type(AutoScalingPolicyStatusSchema).and(
    type('unknown').describe('The status of an automatic scaling policy. '),
  ),
  'Constraints?': type(ScalingConstraintsSchema).and(
    type('unknown').describe(
      'The upper and lower EC2 instance limits for an automatic scaling policy. Automatic scaling activity will not cause an instance group to grow above or below these limits.',
    ),
  ),
  'Rules?': type(ScalingRuleListSchema).and(
    type('unknown').describe(
      'The scale-in and scale-out rules that comprise the automatic scaling policy.',
    ),
  ),
}).describe(
  'An automatic scaling policy for a core instance group or task instance group in an Amazon EMR cluster. The automatic scaling policy defines how an instance group dynamically adds and terminates EC2 instances in response to the value of a CloudWatch metric. See <a>PutAutoScalingPolicy</a>.',
)

export type AutoScalingPolicyDescription = typeof AutoScalingPolicyDescriptionSchema.infer

export const InstanceGroupSchema = type({
  'Id?': type(InstanceGroupIdSchema).and(
    type('unknown').describe('The identifier of the instance group.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the instance group.')),
  'Market?': type(MarketTypeSchema).and(
    type('unknown').describe(
      'The marketplace to provision instances for this group. Valid values are ON_DEMAND or SPOT.',
    ),
  ),
  'InstanceGroupType?': type(InstanceGroupTypeSchema).and(
    type('unknown').describe(
      'The type of the instance group. Valid values are MASTER, CORE or TASK.',
    ),
  ),
  'BidPrice?': type(StringSchema).and(
    type('unknown').describe(
      'If specified, indicates that the instance group uses Spot Instances. This is the maximum price you are willing to pay for Spot Instances. Specify <code>OnDemandPrice</code> to set the amount equal to the On-Demand price, or specify an amount in USD.',
    ),
  ),
  'InstanceType?': type(InstanceTypeSchema).and(
    type('unknown').describe('The EC2 instance type for all instances in the instance group.'),
  ),
  'RequestedInstanceCount?': type(IntegerSchema).and(
    type('unknown').describe('The target number of instances for the instance group.'),
  ),
  'RunningInstanceCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of instances currently running in this instance group.'),
  ),
  'Status?': type(InstanceGroupStatusSchema).and(
    type('unknown').describe('The current status of the instance group.'),
  ),
  'Configurations?': type(ConfigurationListSchema).and(
    type('unknown').describe(
      '<note> <p>Amazon EMR releases 4.x or later.</p> </note> <p>The list of configurations supplied for an Amazon EMR cluster instance group. You can specify a separate configuration for each instance group (master, core, and task).</p>',
    ),
  ),
  'ConfigurationsVersion?': type(LongSchema).and(
    type('unknown').describe(
      'The version number of the requested configuration specification for this instance group.',
    ),
  ),
  'LastSuccessfullyAppliedConfigurations?': type(ConfigurationListSchema).and(
    type('unknown').describe(
      'A list of configurations that were successfully applied for an instance group last time.',
    ),
  ),
  'LastSuccessfullyAppliedConfigurationsVersion?': type(LongSchema).and(
    type('unknown').describe(
      'The version number of a configuration specification that was successfully applied for an instance group last time. ',
    ),
  ),
  'EbsBlockDevices?': type(EbsBlockDeviceListSchema).and(
    type('unknown').describe('The EBS block devices that are mapped to this instance group.'),
  ),
  'EbsOptimized?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      'If the instance group is EBS-optimized. An Amazon EBS-optimized instance uses an optimized configuration stack and provides additional, dedicated capacity for Amazon EBS I/O.',
    ),
  ),
  'ShrinkPolicy?': type(ShrinkPolicySchema).and(
    type('unknown').describe('Policy for customizing shrink operations.'),
  ),
  'AutoScalingPolicy?': type(AutoScalingPolicyDescriptionSchema).and(
    type('unknown').describe(
      'An automatic scaling policy for a core instance group or task instance group in an Amazon EMR cluster. The automatic scaling policy defines how an instance group dynamically adds and terminates EC2 instances in response to the value of a CloudWatch metric. See PutAutoScalingPolicy.',
    ),
  ),
  'CustomAmiId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The custom AMI ID to use for the provisioned instance group.'),
  ),
}).describe(
  'This entity represents an instance group, which is a group of instances that have common purpose. For example, CORE instance group is used for HDFS.',
)

export type InstanceGroup = typeof InstanceGroupSchema.infer

export const InstanceGroupListSchema = type(InstanceGroupSchema).array()

export type InstanceGroupList = typeof InstanceGroupListSchema.infer

export const ListInstanceGroupsOutputSchema = type({
  'InstanceGroups?': type(InstanceGroupListSchema).and(
    type('unknown').describe('The list of instance groups for the cluster and given filters.'),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The pagination token that indicates the next set of results to retrieve.',
    ),
  ),
}).describe('This input determines which instance groups to retrieve.')

export type ListInstanceGroupsOutput = typeof ListInstanceGroupsOutputSchema.infer

export const ListInstanceGroupsInputSchema = type({
  ClusterId: type(ClusterIdSchema).and(
    type('unknown').describe(
      'The identifier of the cluster for which to list the instance groups.',
    ),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The pagination token that indicates the next set of results to retrieve.',
    ),
  ),
}).describe('This input determines which instance groups to retrieve.')

export type ListInstanceGroupsInput = typeof ListInstanceGroupsInputSchema.infer

export const InstanceStateSchema = type(
  "'AWAITING_FULFILLMENT' | 'PROVISIONING' | 'BOOTSTRAPPING' | 'RUNNING' | 'TERMINATED'",
)

export type InstanceState = typeof InstanceStateSchema.infer

export const InstanceStateChangeReasonCodeSchema = type(
  "'INTERNAL_ERROR' | 'VALIDATION_ERROR' | 'INSTANCE_FAILURE' | 'BOOTSTRAP_FAILURE' | 'CLUSTER_TERMINATED'",
)

export type InstanceStateChangeReasonCode = typeof InstanceStateChangeReasonCodeSchema.infer

export const InstanceStateChangeReasonSchema = type({
  'Code?': type(InstanceStateChangeReasonCodeSchema).and(
    type('unknown').describe('The programmable code for the state change reason.'),
  ),
  'Message?': type(StringSchema).and(
    type('unknown').describe('The status change reason description.'),
  ),
}).describe('The details of the status change reason for the instance.')

export type InstanceStateChangeReason = typeof InstanceStateChangeReasonSchema.infer

export const InstanceTimelineSchema = type({
  'CreationDateTime?': type(DateSchema).and(
    type('unknown').describe('The creation date and time of the instance.'),
  ),
  'ReadyDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time when the instance was ready to perform tasks.'),
  ),
  'EndDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time when the instance was terminated.'),
  ),
}).describe('The timeline of the instance lifecycle.')

export type InstanceTimeline = typeof InstanceTimelineSchema.infer

export const InstanceStatusSchema = type({
  'State?': type(InstanceStateSchema).and(
    type('unknown').describe('The current state of the instance.'),
  ),
  'StateChangeReason?': type(InstanceStateChangeReasonSchema).and(
    type('unknown').describe('The details of the status change reason for the instance.'),
  ),
  'Timeline?': type(InstanceTimelineSchema).and(
    type('unknown').describe('The timeline of the instance status over time.'),
  ),
}).describe('The instance status details.')

export type InstanceStatus = typeof InstanceStatusSchema.infer

export const EbsVolumeSchema = type({
  'Device?': type(StringSchema).and(
    type('unknown').describe('The device name that is exposed to the instance, such as /dev/sdh.'),
  ),
  'VolumeId?': type(StringSchema).and(
    type('unknown').describe('The volume identifier of the EBS volume.'),
  ),
}).describe("EBS block device that's attached to an EC2 instance.")

export type EbsVolume = typeof EbsVolumeSchema.infer

export const EbsVolumeListSchema = type(EbsVolumeSchema).array()

export type EbsVolumeList = typeof EbsVolumeListSchema.infer

export const InstanceSchema = type({
  'Id?': type(InstanceIdSchema).and(
    type('unknown').describe('The unique identifier for the instance in Amazon EMR.'),
  ),
  'Ec2InstanceId?': type(InstanceIdSchema).and(
    type('unknown').describe('The unique identifier of the instance in Amazon EC2.'),
  ),
  'PublicDnsName?': type(StringSchema).and(
    type('unknown').describe('The public DNS name of the instance.'),
  ),
  'PublicIpAddress?': type(StringSchema).and(
    type('unknown').describe('The public IP address of the instance.'),
  ),
  'PrivateDnsName?': type(StringSchema).and(
    type('unknown').describe('The private DNS name of the instance.'),
  ),
  'PrivateIpAddress?': type(StringSchema).and(
    type('unknown').describe('The private IP address of the instance.'),
  ),
  'Status?': type(InstanceStatusSchema).and(
    type('unknown').describe('The current status of the instance.'),
  ),
  'InstanceGroupId?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the instance group to which this instance belongs.',
    ),
  ),
  'InstanceFleetId?': type(InstanceFleetIdSchema).and(
    type('unknown').describe(
      'The unique identifier of the instance fleet to which an EC2 instance belongs.',
    ),
  ),
  'Market?': type(MarketTypeSchema).and(
    type('unknown').describe(
      'The instance purchasing option. Valid values are <code>ON_DEMAND</code> or <code>SPOT</code>. ',
    ),
  ),
  'InstanceType?': type(InstanceTypeSchema).and(
    type('unknown').describe('The EC2 instance type, for example <code>m3.xlarge</code>.'),
  ),
  'EbsVolumes?': type(EbsVolumeListSchema).and(
    type('unknown').describe('The list of Amazon EBS volumes that are attached to this instance.'),
  ),
}).describe('Represents an EC2 instance provisioned as part of cluster.')

export type Instance = typeof InstanceSchema.infer

export const InstanceListSchema = type(InstanceSchema).array()

export type InstanceList = typeof InstanceListSchema.infer

export const ListInstancesOutputSchema = type({
  'Instances?': type(InstanceListSchema).and(
    type('unknown').describe('The list of instances for the cluster and given filters.'),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The pagination token that indicates the next set of results to retrieve.',
    ),
  ),
}).describe('This output contains the list of instances.')

export type ListInstancesOutput = typeof ListInstancesOutputSchema.infer

export const InstanceGroupTypeListSchema = type(InstanceGroupTypeSchema).array()

export type InstanceGroupTypeList = typeof InstanceGroupTypeListSchema.infer

export const InstanceStateListSchema = type(InstanceStateSchema).array()

export type InstanceStateList = typeof InstanceStateListSchema.infer

export const ListInstancesInputSchema = type({
  ClusterId: type(ClusterIdSchema).and(
    type('unknown').describe('The identifier of the cluster for which to list the instances.'),
  ),
  'InstanceGroupId?': type(InstanceGroupIdSchema).and(
    type('unknown').describe(
      'The identifier of the instance group for which to list the instances.',
    ),
  ),
  'InstanceGroupTypes?': type(InstanceGroupTypeListSchema).and(
    type('unknown').describe('The type of instance group for which to list the instances.'),
  ),
  'InstanceFleetId?': type(InstanceFleetIdSchema).and(
    type('unknown').describe('The unique identifier of the instance fleet.'),
  ),
  'InstanceFleetType?': type(InstanceFleetTypeSchema).and(
    type('unknown').describe(
      'The node type of the instance fleet. For example MASTER, CORE, or TASK.',
    ),
  ),
  'InstanceStates?': type(InstanceStateListSchema).and(
    type('unknown').describe(
      'A list of instance states that will filter the instances returned with this request.',
    ),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The pagination token that indicates the next set of results to retrieve.',
    ),
  ),
}).describe('This input determines which instances to list.')

export type ListInstancesInput = typeof ListInstancesInputSchema.infer

export const NotebookExecutionSummarySchema = type({
  'NotebookExecutionId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The unique identifier of the notebook execution.'),
  ),
  'EditorId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The unique identifier of the editor associated with the notebook execution.',
    ),
  ),
  'NotebookExecutionName?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The name of the notebook execution.'),
  ),
  'Status?': type(NotebookExecutionStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the notebook execution.</p> <ul> <li> <p> <code>START_PENDING</code> indicates that the cluster has received the execution request but execution has not begun.</p> </li> <li> <p> <code>STARTING</code> indicates that the execution is starting on the cluster.</p> </li> <li> <p> <code>RUNNING</code> indicates that the execution is being processed by the cluster.</p> </li> <li> <p> <code>FINISHING</code> indicates that execution processing is in the final stages.</p> </li> <li> <p> <code>FINISHED</code> indicates that the execution has completed without error.</p> </li> <li> <p> <code>FAILING</code> indicates that the execution is failing and will not finish successfully.</p> </li> <li> <p> <code>FAILED</code> indicates that the execution failed.</p> </li> <li> <p> <code>STOP_PENDING</code> indicates that the cluster has received a <code>StopNotebookExecution</code> request and the stop is pending.</p> </li> <li> <p> <code>STOPPING</code> indicates that the cluster is in the process of stopping the execution as a result of a <code>StopNotebookExecution</code> request.</p> </li> <li> <p> <code>STOPPED</code> indicates that the execution stopped because of a <code>StopNotebookExecution</code> request.</p> </li> </ul>',
    ),
  ),
  'StartTime?': type(DateSchema).and(
    type('unknown').describe('The timestamp when notebook execution started.'),
  ),
  'EndTime?': type(DateSchema).and(
    type('unknown').describe('The timestamp when notebook execution started.'),
  ),
}).describe(
  'Details for a notebook execution. The details include information such as the unique ID and status of the notebook execution.',
)

export type NotebookExecutionSummary = typeof NotebookExecutionSummarySchema.infer

export const NotebookExecutionSummaryListSchema = type(NotebookExecutionSummarySchema).array()

export type NotebookExecutionSummaryList = typeof NotebookExecutionSummaryListSchema.infer

export const ListNotebookExecutionsOutputSchema = type({
  'NotebookExecutions?': type(NotebookExecutionSummaryListSchema).and(
    type('unknown').describe('A list of notebook executions.'),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'A pagination token that a subsequent <code>ListNotebookExecutions</code> can use to determine the next set of results to retrieve.',
    ),
  ),
})

export type ListNotebookExecutionsOutput = typeof ListNotebookExecutionsOutputSchema.infer

export const ListNotebookExecutionsInputSchema = type({
  'EditorId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The unique ID of the editor associated with the notebook execution.'),
  ),
  'Status?': type(NotebookExecutionStatusSchema).and(
    type('unknown').describe(
      '<p>The status filter for listing notebook executions.</p> <ul> <li> <p> <code>START_PENDING</code> indicates that the cluster has received the execution request but execution has not begun.</p> </li> <li> <p> <code>STARTING</code> indicates that the execution is starting on the cluster.</p> </li> <li> <p> <code>RUNNING</code> indicates that the execution is being processed by the cluster.</p> </li> <li> <p> <code>FINISHING</code> indicates that execution processing is in the final stages.</p> </li> <li> <p> <code>FINISHED</code> indicates that the execution has completed without error.</p> </li> <li> <p> <code>FAILING</code> indicates that the execution is failing and will not finish successfully.</p> </li> <li> <p> <code>FAILED</code> indicates that the execution failed.</p> </li> <li> <p> <code>STOP_PENDING</code> indicates that the cluster has received a <code>StopNotebookExecution</code> request and the stop is pending.</p> </li> <li> <p> <code>STOPPING</code> indicates that the cluster is in the process of stopping the execution as a result of a <code>StopNotebookExecution</code> request.</p> </li> <li> <p> <code>STOPPED</code> indicates that the execution stopped because of a <code>StopNotebookExecution</code> request.</p> </li> </ul>',
    ),
  ),
  'From?': type(DateSchema).and(
    type('unknown').describe(
      'The beginning of time range filter for listing notebook executions. The default is the timestamp of 30 days ago.',
    ),
  ),
  'To?': type(DateSchema).and(
    type('unknown').describe(
      'The end of time range filter for listing notebook executions. The default is the current timestamp.',
    ),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The pagination token, returned by a previous <code>ListNotebookExecutions</code> call, that indicates the start of the list for this <code>ListNotebookExecutions</code> call.',
    ),
  ),
})

export type ListNotebookExecutionsInput = typeof ListNotebookExecutionsInputSchema.infer

export const ListReleaseLabelsOutputSchema = type({
  'ReleaseLabels?': type(StringListSchema).and(
    type('unknown').describe('The returned release labels.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'Used to paginate the next page of results if specified in the next <code>ListReleaseLabels</code> request.',
    ),
  ),
})

export type ListReleaseLabelsOutput = typeof ListReleaseLabelsOutputSchema.infer

export const ReleaseLabelFilterSchema = type({
  'Prefix?': type(StringSchema).and(
    type('unknown').describe(
      'Optional release label version prefix filter. For example, <code>emr-5</code>.',
    ),
  ),
  'Application?': type(StringSchema).and(
    type('unknown').describe(
      'Optional release label application filter. For example, <code>spark@2.1.0</code>.',
    ),
  ),
}).describe('The release label filters by application or version prefix.')

export type ReleaseLabelFilter = typeof ReleaseLabelFilterSchema.infer

export const ListReleaseLabelsInputSchema = type({
  'Filters?': type(ReleaseLabelFilterSchema).and(
    type('unknown').describe(
      'Filters the results of the request. <code>Prefix</code> specifies the prefix of release labels to return. <code>Application</code> specifies the application (with/without version) of release labels to return.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the next page of results. If <code>NextToken</code> is not specified, which is usually the case for the first request of ListReleaseLabels, the first page of results are determined by other filtering parameters or by the latest version. The <code>ListReleaseLabels</code> request fails if the identity (Amazon Web Services account ID) and all filtering parameters are different from the original request, or if the <code>NextToken</code> is expired or tampered with.',
    ),
  ),
  'MaxResults?': type(MaxResultsNumberSchema).and(
    type('unknown').describe(
      'Defines the maximum number of release labels to return in a single response. The default is <code>100</code>.',
    ),
  ),
})

export type ListReleaseLabelsInput = typeof ListReleaseLabelsInputSchema.infer

export const SecurityConfigurationSummarySchema = type({
  'Name?': type(XmlStringSchema).and(
    type('unknown').describe('The name of the security configuration.'),
  ),
  'CreationDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time the security configuration was created.'),
  ),
}).describe('The creation date and time, and name, of a security configuration.')

export type SecurityConfigurationSummary = typeof SecurityConfigurationSummarySchema.infer

export const SecurityConfigurationListSchema = type(SecurityConfigurationSummarySchema).array()

export type SecurityConfigurationList = typeof SecurityConfigurationListSchema.infer

export const ListSecurityConfigurationsOutputSchema = type({
  'SecurityConfigurations?': type(SecurityConfigurationListSchema).and(
    type('unknown').describe(
      'The creation date and time, and name, of each security configuration.',
    ),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'A pagination token that indicates the next set of results to retrieve. Include the marker in the next ListSecurityConfiguration call to retrieve the next page of results, if required.',
    ),
  ),
})

export type ListSecurityConfigurationsOutput = typeof ListSecurityConfigurationsOutputSchema.infer

export const ListSecurityConfigurationsInputSchema = type({
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe('The pagination token that indicates the set of results to retrieve.'),
  ),
})

export type ListSecurityConfigurationsInput = typeof ListSecurityConfigurationsInputSchema.infer

export const StepSummarySchema = type({
  'Id?': type(StepIdSchema).and(type('unknown').describe('The identifier of the cluster step.')),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the cluster step.')),
  'Config?': type(HadoopStepConfigSchema).and(
    type('unknown').describe('The Hadoop job configuration of the cluster step.'),
  ),
  'ActionOnFailure?': type(ActionOnFailureSchema).and(
    type('unknown').describe(
      'The action to take when the cluster step fails. Possible values are TERMINATE_CLUSTER, CANCEL_AND_WAIT, and CONTINUE. TERMINATE_JOB_FLOW is available for backward compatibility.',
    ),
  ),
  'Status?': type(StepStatusSchema).and(
    type('unknown').describe('The current execution status details of the cluster step.'),
  ),
}).describe('The summary of the cluster step.')

export type StepSummary = typeof StepSummarySchema.infer

export const StepSummaryListSchema = type(StepSummarySchema).array()

export type StepSummaryList = typeof StepSummaryListSchema.infer

export const ListStepsOutputSchema = type({
  'Steps?': type(StepSummaryListSchema).and(
    type('unknown').describe('The filtered list of steps for the cluster.'),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The maximum number of steps that a single <code>ListSteps</code> action returns is 50. To return a longer list of steps, use multiple <code>ListSteps</code> actions along with the <code>Marker</code> parameter, which is a pagination token that indicates the next set of results to retrieve.',
    ),
  ),
}).describe(
  'This output contains the list of steps returned in reverse order. This means that the last step is the first element in the list.',
)

export type ListStepsOutput = typeof ListStepsOutputSchema.infer

export const StepStateListSchema = type(StepStateSchema).array()

export type StepStateList = typeof StepStateListSchema.infer

export const ListStepsInputSchema = type({
  ClusterId: type(ClusterIdSchema).and(
    type('unknown').describe('The identifier of the cluster for which to list the steps.'),
  ),
  'StepStates?': type(StepStateListSchema).and(
    type('unknown').describe('The filter to limit the step list based on certain states.'),
  ),
  'StepIds?': type(XmlStringListSchema).and(
    type('unknown').describe(
      'The filter to limit the step list based on the identifier of the steps. You can specify a maximum of ten Step IDs. The character constraint applies to the overall length of the array.',
    ),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The maximum number of steps that a single <code>ListSteps</code> action returns is 50. To return a longer list of steps, use multiple <code>ListSteps</code> actions along with the <code>Marker</code> parameter, which is a pagination token that indicates the next set of results to retrieve.',
    ),
  ),
}).describe('This input determines which steps to list.')

export type ListStepsInput = typeof ListStepsInputSchema.infer

export const SessionMappingSummarySchema = type({
  'StudioId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The ID of the Amazon EMR Studio.'),
  ),
  'IdentityId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The globally unique identifier (GUID) of the user or group from the IAM Identity Center Identity Store.',
    ),
  ),
  'IdentityName?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The name of the user or group. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserName">UserName</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-DisplayName">DisplayName</a> in the <i>IAM Identity Center Identity Store API Reference</i>.',
    ),
  ),
  'IdentityType?': type(IdentityTypeSchema).and(
    type('unknown').describe(
      'Specifies whether the identity mapped to the Amazon EMR Studio is a user or a group.',
    ),
  ),
  'SessionPolicyArn?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the session policy associated with the user or group.',
    ),
  ),
  'CreationTime?': type(DateSchema).and(
    type('unknown').describe('The time the session mapping was created.'),
  ),
}).describe(
  'Details for an Amazon EMR Studio session mapping. The details do not include the time the session mapping was last modified.',
)

export type SessionMappingSummary = typeof SessionMappingSummarySchema.infer

export const SessionMappingSummaryListSchema = type(SessionMappingSummarySchema).array()

export type SessionMappingSummaryList = typeof SessionMappingSummaryListSchema.infer

export const ListStudioSessionMappingsOutputSchema = type({
  'SessionMappings?': type(SessionMappingSummaryListSchema).and(
    type('unknown').describe(
      'A list of session mapping summary objects. Each object includes session mapping details such as creation time, identity type (user or group), and Amazon EMR Studio ID.',
    ),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The pagination token that indicates the next set of results to retrieve.',
    ),
  ),
})

export type ListStudioSessionMappingsOutput = typeof ListStudioSessionMappingsOutputSchema.infer

export const ListStudioSessionMappingsInputSchema = type({
  'StudioId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The ID of the Amazon EMR Studio.'),
  ),
  'IdentityType?': type(IdentityTypeSchema).and(
    type('unknown').describe(
      'Specifies whether to return session mappings for users or groups. If not specified, the results include session mapping details for both users and groups.',
    ),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe('The pagination token that indicates the set of results to retrieve.'),
  ),
})

export type ListStudioSessionMappingsInput = typeof ListStudioSessionMappingsInputSchema.infer

export const StudioSummarySchema = type({
  'StudioId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The ID of the Amazon EMR Studio.'),
  ),
  'Name?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The name of the Amazon EMR Studio.'),
  ),
  'VpcId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The ID of the Virtual Private Cloud (Amazon VPC) associated with the Amazon EMR Studio.',
    ),
  ),
  'Description?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The detailed description of the Amazon EMR Studio.'),
  ),
  'Url?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The unique access URL of the Amazon EMR Studio.'),
  ),
  'AuthMode?': type(AuthModeSchema).and(
    type('unknown').describe(
      'Specifies whether the Studio authenticates users using IAM or IAM Identity Center.',
    ),
  ),
  'CreationTime?': type(DateSchema).and(
    type('unknown').describe('The time when the Amazon EMR Studio was created.'),
  ),
}).describe(
  'Details for an Amazon EMR Studio, including ID, Name, VPC, and Description. The details do not include subnets, IAM roles, security groups, or tags associated with the Studio.',
)

export type StudioSummary = typeof StudioSummarySchema.infer

export const StudioSummaryListSchema = type(StudioSummarySchema).array()

export type StudioSummaryList = typeof StudioSummaryListSchema.infer

export const ListStudiosOutputSchema = type({
  'Studios?': type(StudioSummaryListSchema).and(
    type('unknown').describe('The list of Studio summary objects.'),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The pagination token that indicates the next set of results to retrieve.',
    ),
  ),
})

export type ListStudiosOutput = typeof ListStudiosOutputSchema.infer

export const ListStudiosInputSchema = type({
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe('The pagination token that indicates the set of results to retrieve.'),
  ),
})

export type ListStudiosInput = typeof ListStudiosInputSchema.infer

export const ModifyClusterOutputSchema = type({
  'StepConcurrencyLevel?': type(IntegerSchema).and(
    type('unknown').describe('The number of steps that can be executed concurrently.'),
  ),
})

export type ModifyClusterOutput = typeof ModifyClusterOutputSchema.infer

export const ModifyClusterInputSchema = type({
  ClusterId: type(StringSchema).and(
    type('unknown').describe('The unique identifier of the cluster.'),
  ),
  'StepConcurrencyLevel?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of steps that can be executed concurrently. You can specify a minimum of 1 step and a maximum of 256 steps. We recommend that you do not change this parameter while steps are running or the <code>ActionOnFailure</code> setting may not behave as expected. For more information see <a>Step$ActionOnFailure</a>.',
    ),
  ),
})

export type ModifyClusterInput = typeof ModifyClusterInputSchema.infer

export const InstanceFleetModifyConfigSchema = type({
  InstanceFleetId: type(InstanceFleetIdSchema).and(
    type('unknown').describe('A unique identifier for the instance fleet.'),
  ),
  'TargetOnDemandCapacity?': type(WholeNumberSchema).and(
    type('unknown').describe(
      'The target capacity of On-Demand units for the instance fleet. For more information see <a>InstanceFleetConfig$TargetOnDemandCapacity</a>.',
    ),
  ),
  'TargetSpotCapacity?': type(WholeNumberSchema).and(
    type('unknown').describe(
      'The target capacity of Spot units for the instance fleet. For more information, see <a>InstanceFleetConfig$TargetSpotCapacity</a>.',
    ),
  ),
  'ResizeSpecifications?': type(InstanceFleetResizingSpecificationsSchema).and(
    type('unknown').describe('The resize specification for the instance fleet.'),
  ),
}).describe(
  '<p>Configuration parameters for an instance fleet modification request.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
)

export type InstanceFleetModifyConfig = typeof InstanceFleetModifyConfigSchema.infer

export const ModifyInstanceFleetInputSchema = type({
  ClusterId: type(ClusterIdSchema).and(
    type('unknown').describe('The unique identifier of the cluster.'),
  ),
  InstanceFleet: type(InstanceFleetModifyConfigSchema).and(
    type('unknown').describe('The configuration parameters of the instance fleet.'),
  ),
})

export type ModifyInstanceFleetInput = typeof ModifyInstanceFleetInputSchema.infer

export const EC2InstanceIdsToTerminateListSchema = type(InstanceIdSchema).array()

export type EC2InstanceIdsToTerminateList = typeof EC2InstanceIdsToTerminateListSchema.infer

export const ReconfigurationTypeSchema = type("'OVERWRITE' | 'MERGE'")

export type ReconfigurationType = typeof ReconfigurationTypeSchema.infer

export const InstanceGroupModifyConfigSchema = type({
  InstanceGroupId: type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('Unique ID of the instance group to modify.'),
  ),
  'InstanceCount?': type(IntegerSchema).and(
    type('unknown').describe('Target size for the instance group.'),
  ),
  'EC2InstanceIdsToTerminate?': type(EC2InstanceIdsToTerminateListSchema).and(
    type('unknown').describe(
      'The EC2 InstanceIds to terminate. After you terminate the instances, the instance group will not return to its original requested size.',
    ),
  ),
  'ShrinkPolicy?': type(ShrinkPolicySchema).and(
    type('unknown').describe('Policy for customizing shrink operations.'),
  ),
  'ReconfigurationType?': type(ReconfigurationTypeSchema).and(
    type('unknown').describe(
      'Type of reconfiguration requested. Valid values are MERGE and OVERWRITE.',
    ),
  ),
  'Configurations?': type(ConfigurationListSchema).and(
    type('unknown').describe(
      'A list of new or modified configurations to apply for an instance group.',
    ),
  ),
}).describe('Modify the size or configurations of an instance group.')

export type InstanceGroupModifyConfig = typeof InstanceGroupModifyConfigSchema.infer

export const InstanceGroupModifyConfigListSchema = type(InstanceGroupModifyConfigSchema).array()

export type InstanceGroupModifyConfigList = typeof InstanceGroupModifyConfigListSchema.infer

export const ModifyInstanceGroupsInputSchema = type({
  'ClusterId?': type(ClusterIdSchema).and(
    type('unknown').describe('The ID of the cluster to which the instance group belongs.'),
  ),
  'InstanceGroups?': type(InstanceGroupModifyConfigListSchema).and(
    type('unknown').describe('Instance groups to change.'),
  ),
}).describe('Change the size of some instance groups.')

export type ModifyInstanceGroupsInput = typeof ModifyInstanceGroupsInputSchema.infer

export const PutAutoScalingPolicyOutputSchema = type({
  'ClusterId?': type(ClusterIdSchema).and(
    type('unknown').describe(
      'Specifies the ID of a cluster. The instance group to which the automatic scaling policy is applied is within this cluster.',
    ),
  ),
  'InstanceGroupId?': type(InstanceGroupIdSchema).and(
    type('unknown').describe(
      'Specifies the ID of the instance group to which the scaling policy is applied.',
    ),
  ),
  'AutoScalingPolicy?': type(AutoScalingPolicyDescriptionSchema).and(
    type('unknown').describe('The automatic scaling policy definition.'),
  ),
  'ClusterArn?': type(ArnTypeSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the cluster.'),
  ),
})

export type PutAutoScalingPolicyOutput = typeof PutAutoScalingPolicyOutputSchema.infer

export const PutAutoScalingPolicyInputSchema = type({
  ClusterId: type(ClusterIdSchema).and(
    type('unknown').describe(
      'Specifies the ID of a cluster. The instance group to which the automatic scaling policy is applied is within this cluster.',
    ),
  ),
  InstanceGroupId: type(InstanceGroupIdSchema).and(
    type('unknown').describe(
      'Specifies the ID of the instance group to which the automatic scaling policy is applied.',
    ),
  ),
  AutoScalingPolicy: type(AutoScalingPolicySchema).and(
    type('unknown').describe('Specifies the definition of the automatic scaling policy.'),
  ),
})

export type PutAutoScalingPolicyInput = typeof PutAutoScalingPolicyInputSchema.infer

export const PutAutoTerminationPolicyOutputSchema = type({})

export type PutAutoTerminationPolicyOutput = typeof PutAutoTerminationPolicyOutputSchema.infer

export const PutAutoTerminationPolicyInputSchema = type({
  ClusterId: type(ClusterIdSchema).and(
    type('unknown').describe(
      'Specifies the ID of the Amazon EMR cluster to which the auto-termination policy will be attached.',
    ),
  ),
  'AutoTerminationPolicy?': type(AutoTerminationPolicySchema).and(
    type('unknown').describe('Specifies the auto-termination policy to attach to the cluster.'),
  ),
})

export type PutAutoTerminationPolicyInput = typeof PutAutoTerminationPolicyInputSchema.infer

export const PutBlockPublicAccessConfigurationOutputSchema = type({})

export type PutBlockPublicAccessConfigurationOutput =
  typeof PutBlockPublicAccessConfigurationOutputSchema.infer

export const PutBlockPublicAccessConfigurationInputSchema = type({
  BlockPublicAccessConfiguration: type(BlockPublicAccessConfigurationSchema).and(
    type('unknown').describe(
      '<p>A configuration for Amazon EMR block public access. The configuration applies to all clusters created in your account for the current Region. The configuration specifies whether block public access is enabled. If block public access is enabled, security groups associated with the cluster cannot have rules that allow inbound traffic from 0.0.0.0/0 or ::/0 on a port, unless the port is specified as an exception using <code>PermittedPublicSecurityGroupRuleRanges</code> in the <code>BlockPublicAccessConfiguration</code>. By default, Port 22 (SSH) is an exception, and public access is allowed on this port. You can change this by updating <code>BlockPublicSecurityGroupRules</code> to remove the exception.</p> <note> <p>For accounts that created clusters in a Region before November 25, 2019, block public access is disabled by default in that Region. To use this feature, you must manually enable and configure it. For accounts that did not create an EMR cluster in a Region before this date, block public access is enabled by default in that Region.</p> </note>',
    ),
  ),
})

export type PutBlockPublicAccessConfigurationInput =
  typeof PutBlockPublicAccessConfigurationInputSchema.infer

export const PutManagedScalingPolicyOutputSchema = type({})

export type PutManagedScalingPolicyOutput = typeof PutManagedScalingPolicyOutputSchema.infer

export const PutManagedScalingPolicyInputSchema = type({
  ClusterId: type(ClusterIdSchema).and(
    type('unknown').describe(
      'Specifies the ID of an EMR cluster where the managed scaling policy is attached. ',
    ),
  ),
  ManagedScalingPolicy: type(ManagedScalingPolicySchema).and(
    type('unknown').describe('Specifies the constraints for the managed scaling policy. '),
  ),
})

export type PutManagedScalingPolicyInput = typeof PutManagedScalingPolicyInputSchema.infer

export const RemoveAutoScalingPolicyOutputSchema = type({})

export type RemoveAutoScalingPolicyOutput = typeof RemoveAutoScalingPolicyOutputSchema.infer

export const RemoveAutoScalingPolicyInputSchema = type({
  ClusterId: type(ClusterIdSchema).and(
    type('unknown').describe(
      'Specifies the ID of a cluster. The instance group to which the automatic scaling policy is applied is within this cluster.',
    ),
  ),
  InstanceGroupId: type(InstanceGroupIdSchema).and(
    type('unknown').describe(
      'Specifies the ID of the instance group to which the scaling policy is applied.',
    ),
  ),
})

export type RemoveAutoScalingPolicyInput = typeof RemoveAutoScalingPolicyInputSchema.infer

export const RemoveAutoTerminationPolicyOutputSchema = type({})

export type RemoveAutoTerminationPolicyOutput = typeof RemoveAutoTerminationPolicyOutputSchema.infer

export const RemoveAutoTerminationPolicyInputSchema = type({
  ClusterId: type(ClusterIdSchema).and(
    type('unknown').describe(
      'Specifies the ID of the Amazon EMR cluster from which the auto-termination policy will be removed.',
    ),
  ),
})

export type RemoveAutoTerminationPolicyInput = typeof RemoveAutoTerminationPolicyInputSchema.infer

export const RemoveManagedScalingPolicyOutputSchema = type({})

export type RemoveManagedScalingPolicyOutput = typeof RemoveManagedScalingPolicyOutputSchema.infer

export const RemoveManagedScalingPolicyInputSchema = type({
  ClusterId: type(ClusterIdSchema).and(
    type('unknown').describe(
      ' Specifies the ID of the cluster from which the managed scaling policy will be removed. ',
    ),
  ),
})

export type RemoveManagedScalingPolicyInput = typeof RemoveManagedScalingPolicyInputSchema.infer

export const RemoveTagsOutputSchema = type({}).describe(
  'This output indicates the result of removing tags from the resource.',
)

export type RemoveTagsOutput = typeof RemoveTagsOutputSchema.infer

export const RemoveTagsInputSchema = type({
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The Amazon EMR resource identifier from which tags will be removed. For example, a cluster identifier or an Amazon EMR Studio ID.',
    ),
  ),
  TagKeys: type(StringListSchema).and(
    type('unknown').describe('A list of tag keys to remove from the resource.'),
  ),
}).describe('This input identifies an Amazon EMR resource and a list of tags to remove.')

export type RemoveTagsInput = typeof RemoveTagsInputSchema.infer

export const RunJobFlowOutputSchema = type({
  'JobFlowId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('A unique identifier for the job flow.'),
  ),
  'ClusterArn?': type(ArnTypeSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the cluster.'),
  ),
}).describe(' The result of the <a>RunJobFlow</a> operation. ')

export type RunJobFlowOutput = typeof RunJobFlowOutputSchema.infer

export const InstanceFleetConfigListSchema = type(InstanceFleetConfigSchema).array()

export type InstanceFleetConfigList = typeof InstanceFleetConfigListSchema.infer

export const SecurityGroupsListSchema = type(XmlStringMaxLen256Schema).array()

export type SecurityGroupsList = typeof SecurityGroupsListSchema.infer

export const JobFlowInstancesConfigSchema = type({
  'MasterInstanceType?': type(InstanceTypeSchema).and(
    type('unknown').describe('The EC2 instance type of the master node.'),
  ),
  'SlaveInstanceType?': type(InstanceTypeSchema).and(
    type('unknown').describe('The EC2 instance type of the core and task nodes.'),
  ),
  'InstanceCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of EC2 instances in the cluster.'),
  ),
  'InstanceGroups?': type(InstanceGroupConfigListSchema).and(
    type('unknown').describe('Configuration for the instance groups in a cluster.'),
  ),
  'InstanceFleets?': type(InstanceFleetConfigListSchema).and(
    type('unknown').describe(
      '<note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note> <p>Describes the EC2 instances and instance configurations for clusters that use the instance fleet configuration.</p>',
    ),
  ),
  'Ec2KeyName?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The name of the EC2 key pair that can be used to connect to the master node using SSH as the user called "hadoop."',
    ),
  ),
  'Placement?': type(PlacementTypeSchema).and(
    type('unknown').describe('The Availability Zone in which the cluster runs.'),
  ),
  'KeepJobFlowAliveWhenNoSteps?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the cluster should remain available after completing all steps. Defaults to <code>true</code>. For more information about configuring cluster termination, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-termination.html">Control Cluster Termination</a> in the <i>EMR Management Guide</i>.',
    ),
  ),
  'TerminationProtected?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether to lock the cluster to prevent the Amazon EC2 instances from being terminated by API call, user intervention, or in the event of a job-flow error.',
    ),
  ),
  'HadoopVersion?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'Applies only to Amazon EMR release versions earlier than 4.0. The Hadoop version for the cluster. Valid inputs are "0.18" (no longer maintained), "0.20" (no longer maintained), "0.20.205" (no longer maintained), "1.0.3", "2.2.0", or "2.4.0". If you do not set this value, the default of 0.18 is used, unless the <code>AmiVersion</code> parameter is set in the RunJobFlow call, in which case the default version of Hadoop for that AMI version is used.',
    ),
  ),
  'Ec2SubnetId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'Applies to clusters that use the uniform instance group configuration. To launch the cluster in Amazon Virtual Private Cloud (Amazon VPC), set this parameter to the identifier of the Amazon VPC subnet where you want the cluster to launch. If you do not specify this value and your account supports EC2-Classic, the cluster launches in EC2-Classic.',
    ),
  ),
  'Ec2SubnetIds?': type(XmlStringMaxLen256ListSchema).and(
    type('unknown').describe(
      '<p>Applies to clusters that use the instance fleet configuration. When multiple EC2 subnet IDs are specified, Amazon EMR evaluates them and launches instances in the optimal subnet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
    ),
  ),
  'EmrManagedMasterSecurityGroup?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The identifier of the Amazon EC2 security group for the master node. If you specify <code>EmrManagedMasterSecurityGroup</code>, you must also specify <code>EmrManagedSlaveSecurityGroup</code>.',
    ),
  ),
  'EmrManagedSlaveSecurityGroup?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The identifier of the Amazon EC2 security group for the core and task nodes. If you specify <code>EmrManagedSlaveSecurityGroup</code>, you must also specify <code>EmrManagedMasterSecurityGroup</code>.',
    ),
  ),
  'ServiceAccessSecurityGroup?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The identifier of the Amazon EC2 security group for the Amazon EMR service to access clusters in VPC private subnets.',
    ),
  ),
  'AdditionalMasterSecurityGroups?': type(SecurityGroupsListSchema).and(
    type('unknown').describe(
      'A list of additional Amazon EC2 security group IDs for the master node.',
    ),
  ),
  'AdditionalSlaveSecurityGroups?': type(SecurityGroupsListSchema).and(
    type('unknown').describe(
      'A list of additional Amazon EC2 security group IDs for the core and task nodes.',
    ),
  ),
}).describe(
  "A description of the Amazon EC2 instance on which the cluster (job flow) runs. A valid JobFlowInstancesConfig must contain either InstanceGroups or InstanceFleets. They cannot be used together. You may also have MasterInstanceType, SlaveInstanceType, and InstanceCount (all three must be present), but we don't recommend this configuration.",
)

export type JobFlowInstancesConfig = typeof JobFlowInstancesConfigSchema.infer

export const BootstrapActionConfigListSchema = type(BootstrapActionConfigSchema).array()

export type BootstrapActionConfigList = typeof BootstrapActionConfigListSchema.infer

export const SupportedProductConfigSchema = type({
  'Name?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The name of the product configuration.'),
  ),
  'Args?': type(XmlStringListSchema).and(
    type('unknown').describe('The list of user-supplied arguments.'),
  ),
}).describe(
  'The list of supported product configurations that allow user-supplied arguments. EMR accepts these arguments and forwards them to the corresponding installation script as bootstrap action arguments.',
)

export type SupportedProductConfig = typeof SupportedProductConfigSchema.infer

export const NewSupportedProductsListSchema = type(SupportedProductConfigSchema).array()

export type NewSupportedProductsList = typeof NewSupportedProductsListSchema.infer

export const RunJobFlowInputSchema = type({
  Name: type(XmlStringMaxLen256Schema).and(type('unknown').describe('The name of the job flow.')),
  'LogUri?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The location in Amazon S3 to write the log files of the job flow. If a value is not provided, logs are not created.',
    ),
  ),
  'LogEncryptionKmsKeyId?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The KMS key used for encrypting log files. If a value is not provided, the logs remain encrypted by AES-256. This attribute is only available with Amazon EMR version 5.30.0 and later, excluding Amazon EMR 6.0.0.',
    ),
  ),
  'AdditionalInfo?': type(XmlStringSchema).and(
    type('unknown').describe('A JSON string for selecting additional features.'),
  ),
  'AmiVersion?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'Applies only to Amazon EMR AMI versions 3.x and 2.x. For Amazon EMR releases 4.0 and later, <code>ReleaseLabel</code> is used. To specify a custom AMI, use <code>CustomAmiID</code>.',
    ),
  ),
  'ReleaseLabel?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The Amazon EMR release label, which determines the version of open-source application packages installed on the cluster. Release labels are in the form <code>emr-x.x.x</code>, where x.x.x is an Amazon EMR release version such as <code>emr-5.14.0</code>. For more information about Amazon EMR release versions and included application versions and features, see <a href="https://docs.aws.amazon.com/emr/latest/ReleaseGuide/">https://docs.aws.amazon.com/emr/latest/ReleaseGuide/</a>. The release label applies only to Amazon EMR releases version 4.0 and later. Earlier versions use <code>AmiVersion</code>.',
    ),
  ),
  Instances: type(JobFlowInstancesConfigSchema).and(
    type('unknown').describe('A specification of the number and type of Amazon EC2 instances.'),
  ),
  'Steps?': type(StepConfigListSchema).and(type('unknown').describe('A list of steps to run.')),
  'BootstrapActions?': type(BootstrapActionConfigListSchema).and(
    type('unknown').describe(
      'A list of bootstrap actions to run before Hadoop starts on the cluster nodes.',
    ),
  ),
  'SupportedProducts?': type(SupportedProductsListSchema).and(
    type('unknown').describe(
      '<note> <p>For Amazon EMR releases 3.x and 2.x. For Amazon EMR releases 4.x and later, use Applications.</p> </note> <p>A list of strings that indicates third-party software to use. For more information, see the <a href="https://docs.aws.amazon.com/emr/latest/DeveloperGuide/emr-dg.pdf">Amazon EMR Developer Guide</a>. Currently supported values are:</p> <ul> <li> <p>"mapr-m3" - launch the job flow using MapR M3 Edition.</p> </li> <li> <p>"mapr-m5" - launch the job flow using MapR M5 Edition.</p> </li> </ul>',
    ),
  ),
  'NewSupportedProducts?': type(NewSupportedProductsListSchema).and(
    type('unknown').describe(
      '<note> <p>For Amazon EMR releases 3.x and 2.x. For Amazon EMR releases 4.x and later, use Applications.</p> </note> <p>A list of strings that indicates third-party software to use with the job flow that accepts a user argument list. EMR accepts and forwards the argument list to the corresponding installation script as bootstrap action arguments. For more information, see "Launch a Job Flow on the MapR Distribution for Hadoop" in the <a href="https://docs.aws.amazon.com/emr/latest/DeveloperGuide/emr-dg.pdf">Amazon EMR Developer Guide</a>. Supported values are:</p> <ul> <li> <p>"mapr-m3" - launch the cluster using MapR M3 Edition.</p> </li> <li> <p>"mapr-m5" - launch the cluster using MapR M5 Edition.</p> </li> <li> <p>"mapr" with the user arguments specifying "--edition,m3" or "--edition,m5" - launch the job flow using MapR M3 or M5 Edition respectively.</p> </li> <li> <p>"mapr-m7" - launch the cluster using MapR M7 Edition.</p> </li> <li> <p>"hunk" - launch the cluster with the Hunk Big Data Analytics Platform.</p> </li> <li> <p>"hue"- launch the cluster with Hue installed.</p> </li> <li> <p>"spark" - launch the cluster with Apache Spark installed.</p> </li> <li> <p>"ganglia" - launch the cluster with the Ganglia Monitoring System installed.</p> </li> </ul>',
    ),
  ),
  'Applications?': type(ApplicationListSchema).and(
    type('unknown').describe(
      'Applies to Amazon EMR releases 4.0 and later. A case-insensitive list of applications for Amazon EMR to install and configure when launching the cluster. For a list of applications available for each Amazon EMR release version, see the <a href="https://docs.aws.amazon.com/emr/latest/ReleaseGuide/">Amazon EMRRelease Guide</a>.',
    ),
  ),
  'Configurations?': type(ConfigurationListSchema).and(
    type('unknown').describe(
      'For Amazon EMR releases 4.0 and later. The list of configurations supplied for the EMR cluster you are creating.',
    ),
  ),
  'VisibleToAllUsers?': type(BooleanSchema).and(
    type('unknown').describe(
      '<important> <p>The VisibleToAllUsers parameter is no longer supported. By default, the value is set to <code>true</code>. Setting it to <code>false</code> now has no effect.</p> </important> <p>Set this value to <code>true</code> so that IAM principals in the Amazon Web Services account associated with the cluster can perform EMR actions on the cluster that their IAM policies allow. This value defaults to <code>true</code> for clusters created using the EMR API or the CLI <a href="https://docs.aws.amazon.com/cli/latest/reference/emr/create-cluster.html">create-cluster</a> command.</p> <p>When set to <code>false</code>, only the IAM principal that created the cluster and the Amazon Web Services account root user can perform EMR actions for the cluster, regardless of the IAM permissions policies attached to other IAM principals. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/security_iam_emr-with-iam.html#security_set_visible_to_all_users">Understanding the EMR Cluster VisibleToAllUsers Setting</a> in the <i>Amazon EMRManagement Guide</i>.</p>',
    ),
  ),
  'JobFlowRole?': type(XmlStringSchema).and(
    type('unknown').describe(
      'Also called instance profile and EC2 role. An IAM role for an EMR cluster. The EC2 instances of the cluster assume this role. The default role is <code>EMR_EC2_DefaultRole</code>. In order to use the default role, you must have already created it using the CLI or console.',
    ),
  ),
  'ServiceRole?': type(XmlStringSchema).and(
    type('unknown').describe(
      "The IAM role that Amazon EMR assumes in order to access Amazon Web Services resources on your behalf. If you've created a custom service role path, you must specify it for the service role when you launch your cluster.",
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of tags to associate with a cluster and propagate to Amazon EC2 instances.',
    ),
  ),
  'SecurityConfiguration?': type(XmlStringSchema).and(
    type('unknown').describe('The name of a security configuration to apply to the cluster.'),
  ),
  'AutoScalingRole?': type(XmlStringSchema).and(
    type('unknown').describe(
      'An IAM role for automatic scaling policies. The default role is <code>EMR_AutoScaling_DefaultRole</code>. The IAM role provides permissions that the automatic scaling feature requires to launch and terminate EC2 instances in an instance group.',
    ),
  ),
  'ScaleDownBehavior?': type(ScaleDownBehaviorSchema).and(
    type('unknown').describe(
      'Specifies the way that individual Amazon EC2 instances terminate when an automatic scale-in activity occurs or an instance group is resized. <code>TERMINATE_AT_INSTANCE_HOUR</code> indicates that Amazon EMR terminates nodes at the instance-hour boundary, regardless of when the request to terminate the instance was submitted. This option is only available with Amazon EMR 5.1.0 and later and is the default for clusters created using that version. <code>TERMINATE_AT_TASK_COMPLETION</code> indicates that Amazon EMR adds nodes to a deny list and drains tasks from nodes before terminating the Amazon EC2 instances, regardless of the instance-hour boundary. With either behavior, Amazon EMR removes the least active nodes first and blocks instance termination if it could lead to HDFS corruption. <code>TERMINATE_AT_TASK_COMPLETION</code> available only in Amazon EMR version 4.1.0 and later, and is the default for versions of Amazon EMR earlier than 5.1.0.',
    ),
  ),
  'CustomAmiId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      '<p>Available only in Amazon EMR version 5.7.0 and later. The ID of a custom Amazon EBS-backed Linux AMI. If specified, Amazon EMR uses this AMI when it launches cluster EC2 instances. For more information about custom AMIs in Amazon EMR, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-custom-ami.html">Using a Custom AMI</a> in the <i>Amazon EMR Management Guide</i>. If omitted, the cluster uses the base Linux AMI for the <code>ReleaseLabel</code> specified. For Amazon EMR versions 2.x and 3.x, use <code>AmiVersion</code> instead.</p> <p>For information about creating a custom AMI, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/creating-an-ami-ebs.html">Creating an Amazon EBS-Backed Linux AMI</a> in the <i>Amazon Elastic Compute Cloud User Guide for Linux Instances</i>. For information about finding an AMI ID, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/finding-an-ami.html">Finding a Linux AMI</a>. </p>',
    ),
  ),
  'EbsRootVolumeSize?': type(IntegerSchema).and(
    type('unknown').describe(
      'The size, in GiB, of the Amazon EBS root device volume of the Linux AMI that is used for each EC2 instance. Available in Amazon EMR version 4.x and later.',
    ),
  ),
  'RepoUpgradeOnBoot?': type(RepoUpgradeOnBootSchema).and(
    type('unknown').describe(
      'Applies only when <code>CustomAmiID</code> is used. Specifies which updates from the Amazon Linux AMI package repositories to apply automatically when the instance boots using the AMI. If omitted, the default is <code>SECURITY</code>, which indicates that only security updates are applied. If <code>NONE</code> is specified, no updates are applied, and all updates must be applied manually.',
    ),
  ),
  'KerberosAttributes?': type(KerberosAttributesSchema).and(
    type('unknown').describe(
      'Attributes for Kerberos configuration when Kerberos authentication is enabled using a security configuration. For more information see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-kerberos.html">Use Kerberos Authentication</a> in the <i>Amazon EMR Management Guide</i>.',
    ),
  ),
  'StepConcurrencyLevel?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies the number of steps that can be executed concurrently. The default value is <code>1</code>. The maximum value is <code>256</code>.',
    ),
  ),
  'ManagedScalingPolicy?': type(ManagedScalingPolicySchema).and(
    type('unknown').describe(' The specified managed scaling policy for an Amazon EMR cluster. '),
  ),
  'PlacementGroupConfigs?': type(PlacementGroupConfigListSchema).and(
    type('unknown').describe(
      'The specified placement group configuration for an Amazon EMR cluster.',
    ),
  ),
  'AutoTerminationPolicy?': AutoTerminationPolicySchema,
  'OSReleaseLabel?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'Specifies a particular Amazon Linux release for all nodes in a cluster launch RunJobFlow request. If a release is not specified, Amazon EMR uses the latest validated Amazon Linux release for cluster launch.',
    ),
  ),
}).describe(' Input to the <a>RunJobFlow</a> operation. ')

export type RunJobFlowInput = typeof RunJobFlowInputSchema.infer

export const SetTerminationProtectionInputSchema = type({
  JobFlowIds: type(XmlStringListSchema).and(
    type('unknown').describe(
      ' A list of strings that uniquely identify the clusters to protect. This identifier is returned by <a>RunJobFlow</a> and can also be obtained from <a>DescribeJobFlows</a> . ',
    ),
  ),
  TerminationProtected: type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean that indicates whether to protect the cluster and prevent the Amazon EC2 instances in the cluster from shutting down due to API calls, user intervention, or job-flow error.',
    ),
  ),
}).describe(' The input argument to the <a>TerminationProtection</a> operation. ')

export type SetTerminationProtectionInput = typeof SetTerminationProtectionInputSchema.infer

export const SetVisibleToAllUsersInputSchema = type({
  JobFlowIds: type(XmlStringListSchema).and(
    type('unknown').describe('The unique identifier of the job flow (cluster).'),
  ),
  VisibleToAllUsers: type(BooleanSchema).and(
    type('unknown').describe(
      'A value of <code>true</code> indicates that an IAM principal in the Amazon Web Services account can perform EMR actions on the cluster that the IAM policies attached to the principal allow. A value of <code>false</code> indicates that only the IAM principal that created the cluster and the Amazon Web Services root user can perform EMR actions on the cluster.',
    ),
  ),
}).describe('The input to the SetVisibleToAllUsers action.')

export type SetVisibleToAllUsersInput = typeof SetVisibleToAllUsersInputSchema.infer

export const StartNotebookExecutionOutputSchema = type({
  'NotebookExecutionId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The unique identifier of the notebook execution.'),
  ),
})

export type StartNotebookExecutionOutput = typeof StartNotebookExecutionOutputSchema.infer

export const StartNotebookExecutionInputSchema = type({
  EditorId: type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The unique identifier of the EMR Notebook to use for notebook execution.',
    ),
  ),
  RelativePath: type(XmlStringSchema).and(
    type('unknown').describe(
      'The path and file name of the notebook file for this execution, relative to the path specified for the EMR Notebook. For example, if you specify a path of <code>s3://MyBucket/MyNotebooks</code> when you create an EMR Notebook for a notebook with an ID of <code>e-ABCDEFGHIJK1234567890ABCD</code> (the <code>EditorID</code> of this request), and you specify a <code>RelativePath</code> of <code>my_notebook_executions/notebook_execution.ipynb</code>, the location of the file for the notebook execution is <code>s3://MyBucket/MyNotebooks/e-ABCDEFGHIJK1234567890ABCD/my_notebook_executions/notebook_execution.ipynb</code>.',
    ),
  ),
  'NotebookExecutionName?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('An optional name for the notebook execution.'),
  ),
  'NotebookParams?': type(XmlStringSchema).and(
    type('unknown').describe(
      'Input parameters in JSON format passed to the EMR Notebook at runtime for execution.',
    ),
  ),
  ExecutionEngine: type(ExecutionEngineConfigSchema).and(
    type('unknown').describe(
      'Specifies the execution engine (cluster) that runs the notebook execution.',
    ),
  ),
  ServiceRole: type(XmlStringSchema).and(
    type('unknown').describe(
      'The name or ARN of the IAM role that is used as the service role for Amazon EMR (the EMR role) for the notebook execution.',
    ),
  ),
  'NotebookInstanceSecurityGroupId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The unique identifier of the Amazon EC2 security group to associate with the EMR Notebook for this notebook execution.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of tags associated with a notebook execution. Tags are user-defined key-value pairs that consist of a required key string with a maximum of 128 characters and an optional value string with a maximum of 256 characters.',
    ),
  ),
})

export type StartNotebookExecutionInput = typeof StartNotebookExecutionInputSchema.infer

export const StopNotebookExecutionInputSchema = type({
  NotebookExecutionId: type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The unique identifier of the notebook execution.'),
  ),
})

export type StopNotebookExecutionInput = typeof StopNotebookExecutionInputSchema.infer

export const TerminateJobFlowsInputSchema = type({
  JobFlowIds: type(XmlStringListSchema).and(
    type('unknown').describe('A list of job flows to be shut down.'),
  ),
}).describe(' Input to the <a>TerminateJobFlows</a> operation. ')

export type TerminateJobFlowsInput = typeof TerminateJobFlowsInputSchema.infer

export const UpdateStudioInputSchema = type({
  StudioId: type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The ID of the Amazon EMR Studio to update.'),
  ),
  'Name?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('A descriptive name for the Amazon EMR Studio.'),
  ),
  'Description?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('A detailed description to assign to the Amazon EMR Studio.'),
  ),
  'SubnetIds?': type(SubnetIdListSchema).and(
    type('unknown').describe(
      'A list of subnet IDs to associate with the Amazon EMR Studio. The list can include new subnet IDs, but must also include all of the subnet IDs previously associated with the Studio. The list order does not matter. A Studio can have a maximum of 5 subnets. The subnets must belong to the same VPC as the Studio. ',
    ),
  ),
  'DefaultS3Location?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The Amazon S3 location to back up Workspaces and notebook files for the Amazon EMR Studio.',
    ),
  ),
})

export type UpdateStudioInput = typeof UpdateStudioInputSchema.infer

export const UpdateStudioSessionMappingInputSchema = type({
  StudioId: type(XmlStringMaxLen256Schema).and(
    type('unknown').describe('The ID of the Amazon EMR Studio.'),
  ),
  'IdentityId?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The globally unique identifier (GUID) of the user or group. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserId">UserId</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-GroupId">GroupId</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified.',
    ),
  ),
  'IdentityName?': type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The name of the user or group to update. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserName">UserName</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-DisplayName">DisplayName</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified.',
    ),
  ),
  IdentityType: type(IdentityTypeSchema).and(
    type('unknown').describe('Specifies whether the identity to update is a user or a group.'),
  ),
  SessionPolicyArn: type(XmlStringMaxLen256Schema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the session policy to associate with the specified user or group.',
    ),
  ),
})

export type UpdateStudioSessionMappingInput = typeof UpdateStudioSessionMappingInputSchema.infer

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

export const postXAmzTargetElasticMapReduceAddInstanceFleetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.AddInstanceFleet'",
    })['~standard'],
  },
  json: { '~standard': AddInstanceFleetInputSchema['~standard'] },
  response: { '~standard': AddInstanceFleetOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceAddInstanceGroupsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.AddInstanceGroups'",
    })['~standard'],
  },
  json: { '~standard': AddInstanceGroupsInputSchema['~standard'] },
  response: { '~standard': AddInstanceGroupsOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceAddJobFlowStepsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.AddJobFlowSteps'",
    })['~standard'],
  },
  json: { '~standard': AddJobFlowStepsInputSchema['~standard'] },
  response: { '~standard': AddJobFlowStepsOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceAddTagsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.AddTags'",
    })['~standard'],
  },
  json: { '~standard': AddTagsInputSchema['~standard'] },
  response: { '~standard': AddTagsOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceCancelStepsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.CancelSteps'",
    })['~standard'],
  },
  json: { '~standard': CancelStepsInputSchema['~standard'] },
  response: { '~standard': CancelStepsOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceCreateSecurityConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.CreateSecurityConfiguration'",
    })['~standard'],
  },
  json: { '~standard': CreateSecurityConfigurationInputSchema['~standard'] },
  response: { '~standard': CreateSecurityConfigurationOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceCreateStudioHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.CreateStudio'",
    })['~standard'],
  },
  json: { '~standard': CreateStudioInputSchema['~standard'] },
  response: { '~standard': CreateStudioOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceCreateStudioSessionMappingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.CreateStudioSessionMapping'",
    })['~standard'],
  },
  json: { '~standard': CreateStudioSessionMappingInputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceDeleteSecurityConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.DeleteSecurityConfiguration'",
    })['~standard'],
  },
  json: { '~standard': DeleteSecurityConfigurationInputSchema['~standard'] },
  response: { '~standard': DeleteSecurityConfigurationOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceDeleteStudioHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.DeleteStudio'",
    })['~standard'],
  },
  json: { '~standard': DeleteStudioInputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceDeleteStudioSessionMappingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.DeleteStudioSessionMapping'",
    })['~standard'],
  },
  json: { '~standard': DeleteStudioSessionMappingInputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceDescribeClusterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.DescribeCluster'",
    })['~standard'],
  },
  json: { '~standard': DescribeClusterInputSchema['~standard'] },
  response: { '~standard': DescribeClusterOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceDescribeJobFlowsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.DescribeJobFlows'",
    })['~standard'],
  },
  json: { '~standard': DescribeJobFlowsInputSchema['~standard'] },
  response: { '~standard': DescribeJobFlowsOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceDescribeNotebookExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.DescribeNotebookExecution'",
    })['~standard'],
  },
  json: { '~standard': DescribeNotebookExecutionInputSchema['~standard'] },
  response: { '~standard': DescribeNotebookExecutionOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceDescribeReleaseLabelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.DescribeReleaseLabel'",
    })['~standard'],
  },
  json: { '~standard': DescribeReleaseLabelInputSchema['~standard'] },
  response: { '~standard': DescribeReleaseLabelOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceDescribeSecurityConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.DescribeSecurityConfiguration'",
    })['~standard'],
  },
  json: { '~standard': DescribeSecurityConfigurationInputSchema['~standard'] },
  response: { '~standard': DescribeSecurityConfigurationOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceDescribeStepHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.DescribeStep'",
    })['~standard'],
  },
  json: { '~standard': DescribeStepInputSchema['~standard'] },
  response: { '~standard': DescribeStepOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceDescribeStudioHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.DescribeStudio'",
    })['~standard'],
  },
  json: { '~standard': DescribeStudioInputSchema['~standard'] },
  response: { '~standard': DescribeStudioOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceGetAutoTerminationPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.GetAutoTerminationPolicy'",
    })['~standard'],
  },
  json: { '~standard': GetAutoTerminationPolicyInputSchema['~standard'] },
  response: { '~standard': GetAutoTerminationPolicyOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceGetBlockPublicAccessConfigurationHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ElasticMapReduce.GetBlockPublicAccessConfiguration'",
      })['~standard'],
    },
    json: { '~standard': GetBlockPublicAccessConfigurationInputSchema['~standard'] },
    response: { '~standard': GetBlockPublicAccessConfigurationOutputSchema['~standard'] },
  },
)

export const postXAmzTargetElasticMapReduceGetClusterSessionCredentialsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.GetClusterSessionCredentials'",
    })['~standard'],
  },
  json: { '~standard': GetClusterSessionCredentialsInputSchema['~standard'] },
  response: { '~standard': GetClusterSessionCredentialsOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceGetManagedScalingPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.GetManagedScalingPolicy'",
    })['~standard'],
  },
  json: { '~standard': GetManagedScalingPolicyInputSchema['~standard'] },
  response: { '~standard': GetManagedScalingPolicyOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceGetStudioSessionMappingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.GetStudioSessionMapping'",
    })['~standard'],
  },
  json: { '~standard': GetStudioSessionMappingInputSchema['~standard'] },
  response: { '~standard': GetStudioSessionMappingOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceListBootstrapActionsHandler = defineHandler({
  query: { '~standard': type({ 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.ListBootstrapActions'",
    })['~standard'],
  },
  json: { '~standard': ListBootstrapActionsInputSchema['~standard'] },
  response: { '~standard': ListBootstrapActionsOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceListClustersHandler = defineHandler({
  query: { '~standard': type({ 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.ListClusters'",
    })['~standard'],
  },
  json: { '~standard': ListClustersInputSchema['~standard'] },
  response: { '~standard': ListClustersOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceListInstanceFleetsHandler = defineHandler({
  query: { '~standard': type({ 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.ListInstanceFleets'",
    })['~standard'],
  },
  json: { '~standard': ListInstanceFleetsInputSchema['~standard'] },
  response: { '~standard': ListInstanceFleetsOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceListInstanceGroupsHandler = defineHandler({
  query: { '~standard': type({ 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.ListInstanceGroups'",
    })['~standard'],
  },
  json: { '~standard': ListInstanceGroupsInputSchema['~standard'] },
  response: { '~standard': ListInstanceGroupsOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceListInstancesHandler = defineHandler({
  query: { '~standard': type({ 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.ListInstances'",
    })['~standard'],
  },
  json: { '~standard': ListInstancesInputSchema['~standard'] },
  response: { '~standard': ListInstancesOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceListNotebookExecutionsHandler = defineHandler({
  query: { '~standard': type({ 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.ListNotebookExecutions'",
    })['~standard'],
  },
  json: { '~standard': ListNotebookExecutionsInputSchema['~standard'] },
  response: { '~standard': ListNotebookExecutionsOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceListReleaseLabelsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.ListReleaseLabels'",
    })['~standard'],
  },
  json: { '~standard': ListReleaseLabelsInputSchema['~standard'] },
  response: { '~standard': ListReleaseLabelsOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceListSecurityConfigurationsHandler = defineHandler({
  query: { '~standard': type({ 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.ListSecurityConfigurations'",
    })['~standard'],
  },
  json: { '~standard': ListSecurityConfigurationsInputSchema['~standard'] },
  response: { '~standard': ListSecurityConfigurationsOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceListStepsHandler = defineHandler({
  query: { '~standard': type({ 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.ListSteps'",
    })['~standard'],
  },
  json: { '~standard': ListStepsInputSchema['~standard'] },
  response: { '~standard': ListStepsOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceListStudioSessionMappingsHandler = defineHandler({
  query: { '~standard': type({ 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.ListStudioSessionMappings'",
    })['~standard'],
  },
  json: { '~standard': ListStudioSessionMappingsInputSchema['~standard'] },
  response: { '~standard': ListStudioSessionMappingsOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceListStudiosHandler = defineHandler({
  query: { '~standard': type({ 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.ListStudios'",
    })['~standard'],
  },
  json: { '~standard': ListStudiosInputSchema['~standard'] },
  response: { '~standard': ListStudiosOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceModifyClusterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.ModifyCluster'",
    })['~standard'],
  },
  json: { '~standard': ModifyClusterInputSchema['~standard'] },
  response: { '~standard': ModifyClusterOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceModifyInstanceFleetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.ModifyInstanceFleet'",
    })['~standard'],
  },
  json: { '~standard': ModifyInstanceFleetInputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceModifyInstanceGroupsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.ModifyInstanceGroups'",
    })['~standard'],
  },
  json: { '~standard': ModifyInstanceGroupsInputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReducePutAutoScalingPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.PutAutoScalingPolicy'",
    })['~standard'],
  },
  json: { '~standard': PutAutoScalingPolicyInputSchema['~standard'] },
  response: { '~standard': PutAutoScalingPolicyOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReducePutAutoTerminationPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.PutAutoTerminationPolicy'",
    })['~standard'],
  },
  json: { '~standard': PutAutoTerminationPolicyInputSchema['~standard'] },
  response: { '~standard': PutAutoTerminationPolicyOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReducePutBlockPublicAccessConfigurationHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ElasticMapReduce.PutBlockPublicAccessConfiguration'",
      })['~standard'],
    },
    json: { '~standard': PutBlockPublicAccessConfigurationInputSchema['~standard'] },
    response: { '~standard': PutBlockPublicAccessConfigurationOutputSchema['~standard'] },
  },
)

export const postXAmzTargetElasticMapReducePutManagedScalingPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.PutManagedScalingPolicy'",
    })['~standard'],
  },
  json: { '~standard': PutManagedScalingPolicyInputSchema['~standard'] },
  response: { '~standard': PutManagedScalingPolicyOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceRemoveAutoScalingPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.RemoveAutoScalingPolicy'",
    })['~standard'],
  },
  json: { '~standard': RemoveAutoScalingPolicyInputSchema['~standard'] },
  response: { '~standard': RemoveAutoScalingPolicyOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceRemoveAutoTerminationPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.RemoveAutoTerminationPolicy'",
    })['~standard'],
  },
  json: { '~standard': RemoveAutoTerminationPolicyInputSchema['~standard'] },
  response: { '~standard': RemoveAutoTerminationPolicyOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceRemoveManagedScalingPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.RemoveManagedScalingPolicy'",
    })['~standard'],
  },
  json: { '~standard': RemoveManagedScalingPolicyInputSchema['~standard'] },
  response: { '~standard': RemoveManagedScalingPolicyOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceRemoveTagsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.RemoveTags'",
    })['~standard'],
  },
  json: { '~standard': RemoveTagsInputSchema['~standard'] },
  response: { '~standard': RemoveTagsOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceRunJobFlowHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.RunJobFlow'",
    })['~standard'],
  },
  json: { '~standard': RunJobFlowInputSchema['~standard'] },
  response: { '~standard': RunJobFlowOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceSetTerminationProtectionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.SetTerminationProtection'",
    })['~standard'],
  },
  json: { '~standard': SetTerminationProtectionInputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceSetVisibleToAllUsersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.SetVisibleToAllUsers'",
    })['~standard'],
  },
  json: { '~standard': SetVisibleToAllUsersInputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceStartNotebookExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.StartNotebookExecution'",
    })['~standard'],
  },
  json: { '~standard': StartNotebookExecutionInputSchema['~standard'] },
  response: { '~standard': StartNotebookExecutionOutputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceStopNotebookExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.StopNotebookExecution'",
    })['~standard'],
  },
  json: { '~standard': StopNotebookExecutionInputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceTerminateJobFlowsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.TerminateJobFlows'",
    })['~standard'],
  },
  json: { '~standard': TerminateJobFlowsInputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceUpdateStudioHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.UpdateStudio'",
    })['~standard'],
  },
  json: { '~standard': UpdateStudioInputSchema['~standard'] },
})

export const postXAmzTargetElasticMapReduceUpdateStudioSessionMappingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.UpdateStudioSessionMapping'",
    })['~standard'],
  },
  json: { '~standard': UpdateStudioSessionMappingInputSchema['~standard'] },
})
