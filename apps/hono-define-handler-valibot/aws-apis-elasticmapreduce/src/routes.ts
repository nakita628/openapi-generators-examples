import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const XmlStringMaxLen256Schema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type XmlStringMaxLen256 = v.InferOutput<typeof XmlStringMaxLen256Schema>

export const InstanceFleetIdSchema = v.string()

export type InstanceFleetId = v.InferOutput<typeof InstanceFleetIdSchema>

export const ArnTypeSchema = v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))

export type ArnType = v.InferOutput<typeof ArnTypeSchema>

export const AddInstanceFleetOutputSchema = v.partial(
  v.object({
    ClusterId: v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(v.any(), v.description('The unique identifier of the cluster.')),
    ]),
    InstanceFleetId: v.intersect([
      InstanceFleetIdSchema,
      v.pipe(v.any(), v.description('The unique identifier of the instance fleet.')),
    ]),
    ClusterArn: v.intersect([
      ArnTypeSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name of the cluster.')),
    ]),
  }),
)

export type AddInstanceFleetOutput = v.InferOutput<typeof AddInstanceFleetOutputSchema>

export const InstanceFleetTypeSchema = v.picklist(['MASTER', 'CORE', 'TASK'])

export type InstanceFleetType = v.InferOutput<typeof InstanceFleetTypeSchema>

export const WholeNumberSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type WholeNumber = v.InferOutput<typeof WholeNumberSchema>

export const InstanceTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type InstanceType = v.InferOutput<typeof InstanceTypeSchema>

export const NonNegativeDoubleSchema = v.pipe(v.number(), v.minValue(0))

export type NonNegativeDouble = v.InferOutput<typeof NonNegativeDoubleSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const ThroughputValSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type ThroughputVal = v.InferOutput<typeof ThroughputValSchema>

export const VolumeSpecificationSchema = v.pipe(
  v.object({
    VolumeType: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The volume type. Volume types supported are gp3, gp2, io1, st1, sc1, and standard.',
        ),
      ),
    ]),
    Iops: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of I/O operations per second (IOPS) that the volume supports.'),
        ),
      ]),
    ),
    SizeInGB: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The volume size, in gibibytes (GiB). This can be a number from 1 - 1024. If the volume type is EBS-optimized, the minimum value is 10.',
        ),
      ),
    ]),
    Throughput: v.optional(
      v.intersect([
        ThroughputValSchema,
        v.pipe(
          v.any(),
          v.description(
            'The throughput, in mebibyte per second (MiB/s). This optional parameter can be a number from 125 - 1000 and is valid only for gp3 volumes.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'EBS volume specifications such as volume type, IOPS, size (GiB) and throughput (MiB/s) that are requested for the EBS volume attached to an EC2 instance in the cluster.',
  ),
)

export type VolumeSpecification = v.InferOutput<typeof VolumeSpecificationSchema>

export const EbsBlockDeviceConfigSchema = v.pipe(
  v.object({
    VolumeSpecification: v.intersect([
      VolumeSpecificationSchema,
      v.pipe(
        v.any(),
        v.description(
          'EBS volume specifications such as volume type, IOPS, size (GiB) and throughput (MiB/s) that are requested for the EBS volume attached to an EC2 instance in the cluster.',
        ),
      ),
    ]),
    VolumesPerInstance: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Number of EBS volumes with a specific volume configuration that are associated with every instance in the instance group',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Configuration of requested EBS block device associated with the instance group with count of volumes that are associated to every instance.',
  ),
)

export type EbsBlockDeviceConfig = v.InferOutput<typeof EbsBlockDeviceConfigSchema>

export const EbsBlockDeviceConfigListSchema = v.array(EbsBlockDeviceConfigSchema)

export type EbsBlockDeviceConfigList = v.InferOutput<typeof EbsBlockDeviceConfigListSchema>

export const BooleanObjectSchema = v.boolean()

export type BooleanObject = v.InferOutput<typeof BooleanObjectSchema>

export const EbsConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      EbsBlockDeviceConfigs: v.intersect([
        EbsBlockDeviceConfigListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of Amazon EBS volume specifications attached to a cluster instance.',
          ),
        ),
      ]),
      EbsOptimized: v.intersect([
        BooleanObjectSchema,
        v.pipe(v.any(), v.description('Indicates whether an Amazon EBS volume is EBS-optimized.')),
      ]),
    }),
  ),
  v.description('The Amazon EBS configuration of a cluster instance.'),
)

export type EbsConfiguration = v.InferOutput<typeof EbsConfigurationSchema>

export const StringMapSchema = v.record(v.string(), StringSchema)

export type StringMap = v.InferOutput<typeof StringMapSchema>

type ConfigurationListType = v.InferOutput<typeof ConfigurationSchema>[]

export const ConfigurationListSchema: v.GenericSchema<ConfigurationListType> = v.array(
  v.lazy(() => ConfigurationSchema),
)

export type ConfigurationList = v.InferOutput<typeof ConfigurationListSchema>

type ConfigurationType = {
  Classification?: (v.InferOutput<typeof StringSchema> & { [key: string]: unknown }) | undefined
  Configurations?:
    | (v.InferOutput<typeof ConfigurationListSchema> & { [key: string]: unknown })
    | undefined
  Properties?: (v.InferOutput<typeof StringMapSchema> & { [key: string]: unknown }) | undefined
}

export const ConfigurationSchema: v.GenericSchema<ConfigurationType> = v.pipe(
  v.partial(
    v.object({
      Classification: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The classification within a configuration.')),
      ]),
      Configurations: v.intersect([
        v.lazy(() => ConfigurationListSchema),
        v.pipe(
          v.any(),
          v.description(
            'A list of additional configurations to apply within a configuration object.',
          ),
        ),
      ]),
      Properties: v.intersect([
        StringMapSchema,
        v.pipe(
          v.any(),
          v.description('A set of properties specified within a configuration classification.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<note> <p>Amazon EMR releases 4.x or later.</p> </note> <p>An optional configuration specification to be used when provisioning cluster instances, which can include configurations for applications and software bundled with Amazon EMR. A configuration consists of a classification, properties, and optional nested configurations. A classification refers to an application-specific configuration file. Properties are the settings you want to change in that file. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-configure-apps.html">Configuring Applications</a>.</p>',
  ),
)

export type Configuration = v.InferOutput<typeof ConfigurationSchema>

export const InstanceTypeConfigSchema = v.pipe(
  v.object({
    InstanceType: v.intersect([
      InstanceTypeSchema,
      v.pipe(v.any(), v.description('An EC2 instance type, such as <code>m3.xlarge</code>. ')),
    ]),
    WeightedCapacity: v.optional(
      v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of units that a provisioned instance of this type provides toward fulfilling the target capacities defined in <a>InstanceFleetConfig</a>. This value is 1 for a master instance fleet, and must be 1 or greater for core and task instance fleets. Defaults to 1 if not specified. ',
          ),
        ),
      ]),
    ),
    BidPrice: v.optional(
      v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The bid price for each EC2 Spot Instance type as defined by <code>InstanceType</code>. Expressed in USD. If neither <code>BidPrice</code> nor <code>BidPriceAsPercentageOfOnDemandPrice</code> is provided, <code>BidPriceAsPercentageOfOnDemandPrice</code> defaults to 100%. ',
          ),
        ),
      ]),
    ),
    BidPriceAsPercentageOfOnDemandPrice: v.optional(
      v.intersect([
        NonNegativeDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The bid price, as a percentage of On-Demand price, for each EC2 Spot Instance as defined by <code>InstanceType</code>. Expressed as a number (for example, 20 specifies 20%). If neither <code>BidPrice</code> nor <code>BidPriceAsPercentageOfOnDemandPrice</code> is provided, <code>BidPriceAsPercentageOfOnDemandPrice</code> defaults to 100%.',
          ),
        ),
      ]),
    ),
    EbsConfiguration: v.optional(
      v.intersect([
        EbsConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration of Amazon Elastic Block Store (Amazon EBS) attached to each instance as defined by <code>InstanceType</code>. ',
          ),
        ),
      ]),
    ),
    Configurations: v.optional(
      v.intersect([
        ConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A configuration classification that applies when provisioning cluster instances, which can include configurations for applications and software that run on the cluster.',
          ),
        ),
      ]),
    ),
    CustomAmiId: v.optional(
      v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(v.any(), v.description('The custom AMI ID to use for the instance type.')),
      ]),
    ),
  }),
  v.description(
    '<p>An instance type configuration for each instance type in an instance fleet, which determines the EC2 instances Amazon EMR attempts to provision to fulfill On-Demand and Spot target capacities. When you use an allocation strategy, you can include a maximum of 30 instance type configurations for a fleet. For more information about how to use an allocation strategy, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-instance-fleet.html">Configure Instance Fleets</a>. Without an allocation strategy, you may specify a maximum of five instance type configurations for a fleet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  ),
)

export type InstanceTypeConfig = v.InferOutput<typeof InstanceTypeConfigSchema>

export const InstanceTypeConfigListSchema = v.array(InstanceTypeConfigSchema)

export type InstanceTypeConfigList = v.InferOutput<typeof InstanceTypeConfigListSchema>

export const SpotProvisioningTimeoutActionSchema = v.picklist([
  'SWITCH_TO_ON_DEMAND',
  'TERMINATE_CLUSTER',
])

export type SpotProvisioningTimeoutAction = v.InferOutput<
  typeof SpotProvisioningTimeoutActionSchema
>

export const SpotProvisioningAllocationStrategySchema = v.literal('capacity-optimized')

export type SpotProvisioningAllocationStrategy = v.InferOutput<
  typeof SpotProvisioningAllocationStrategySchema
>

export const SpotProvisioningSpecificationSchema = v.pipe(
  v.object({
    TimeoutDurationMinutes: v.intersect([
      WholeNumberSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Spot provisioning timeout period in minutes. If Spot Instances are not provisioned within this time period, the <code>TimeOutAction</code> is taken. Minimum value is 5 and maximum value is 1440. The timeout applies only during initial provisioning, when the cluster is first created.',
        ),
      ),
    ]),
    TimeoutAction: v.intersect([
      SpotProvisioningTimeoutActionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The action to take when <code>TargetSpotCapacity</code> has not been fulfilled when the <code>TimeoutDurationMinutes</code> has expired; that is, when all Spot Instances could not be provisioned within the Spot provisioning timeout. Valid values are <code>TERMINATE_CLUSTER</code> and <code>SWITCH_TO_ON_DEMAND</code>. SWITCH_TO_ON_DEMAND specifies that if no Spot Instances are available, On-Demand Instances should be provisioned to fulfill any remaining Spot capacity.',
        ),
      ),
    ]),
    BlockDurationMinutes: v.optional(
      v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The defined duration for Spot Instances (also known as Spot blocks) in minutes. When specified, the Spot Instance does not terminate before the defined duration expires, and defined duration pricing for Spot Instances applies. Valid values are 60, 120, 180, 240, 300, or 360. The duration period starts as soon as a Spot Instance receives its instance ID. At the end of the duration, Amazon EC2 marks the Spot Instance for termination and provides a Spot Instance termination notice, which gives the instance a two-minute warning before it terminates. </p> <note> <p>Spot Instances with a defined duration (also known as Spot blocks) are no longer available to new customers from July 1, 2021. For customers who have previously used the feature, we will continue to support Spot Instances with a defined duration until December 31, 2022. </p> </note>',
          ),
        ),
      ]),
    ),
    AllocationStrategy: v.optional(
      v.intersect([
        SpotProvisioningAllocationStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies the strategy to use in launching Spot Instance fleets. Currently, the only option is capacity-optimized (the default), which launches instances from Spot Instance pools with optimal capacity for the number of instances that are launching. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>The launch specification for Spot Instances in the instance fleet, which determines the defined duration, provisioning timeout behavior, and allocation strategy.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions. Spot Instance allocation strategy is available in Amazon EMR version 5.12.1 and later.</p> </note> <note> <p>Spot Instances with a defined duration (also known as Spot blocks) are no longer available to new customers from July 1, 2021. For customers who have previously used the feature, we will continue to support Spot Instances with a defined duration until December 31, 2022. </p> </note>',
  ),
)

export type SpotProvisioningSpecification = v.InferOutput<
  typeof SpotProvisioningSpecificationSchema
>

export const OnDemandProvisioningAllocationStrategySchema = v.literal('lowest-price')

export type OnDemandProvisioningAllocationStrategy = v.InferOutput<
  typeof OnDemandProvisioningAllocationStrategySchema
>

export const OnDemandCapacityReservationUsageStrategySchema = v.literal(
  'use-capacity-reservations-first',
)

export type OnDemandCapacityReservationUsageStrategy = v.InferOutput<
  typeof OnDemandCapacityReservationUsageStrategySchema
>

export const OnDemandCapacityReservationPreferenceSchema = v.picklist(['open', 'none'])

export type OnDemandCapacityReservationPreference = v.InferOutput<
  typeof OnDemandCapacityReservationPreferenceSchema
>

export const OnDemandCapacityReservationOptionsSchema = v.pipe(
  v.partial(
    v.object({
      UsageStrategy: v.intersect([
        OnDemandCapacityReservationUsageStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether to use unused Capacity Reservations for fulfilling On-Demand capacity.</p> <p>If you specify <code>use-capacity-reservations-first</code>, the fleet uses unused Capacity Reservations to fulfill On-Demand capacity up to the target On-Demand capacity. If multiple instance pools have unused Capacity Reservations, the On-Demand allocation strategy (<code>lowest-price</code>) is applied. If the number of unused Capacity Reservations is less than the On-Demand target capacity, the remaining On-Demand target capacity is launched according to the On-Demand allocation strategy (<code>lowest-price</code>).</p> <p>If you do not specify a value, the fleet fulfills the On-Demand capacity according to the chosen On-Demand allocation strategy.</p>',
          ),
        ),
      ]),
      CapacityReservationPreference: v.intersect([
        OnDemandCapacityReservationPreferenceSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Indicates the instance's Capacity Reservation preferences. Possible preferences include:</p> <ul> <li> <p> <code>open</code> - The instance can run in any open Capacity Reservation that has matching attributes (instance type, platform, Availability Zone).</p> </li> <li> <p> <code>none</code> - The instance avoids running in a Capacity Reservation even if one is available. The instance runs as an On-Demand Instance.</p> </li> </ul>",
          ),
        ),
      ]),
      CapacityReservationResourceGroupArn: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the Capacity Reservation resource group in which to run the instance.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the strategy for using unused Capacity Reservations for fulfilling On-Demand capacity.',
  ),
)

export type OnDemandCapacityReservationOptions = v.InferOutput<
  typeof OnDemandCapacityReservationOptionsSchema
>

export const OnDemandProvisioningSpecificationSchema = v.pipe(
  v.object({
    AllocationStrategy: v.intersect([
      OnDemandProvisioningAllocationStrategySchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the strategy to use in launching On-Demand instance fleets. Currently, the only option is <code>lowest-price</code> (the default), which launches the lowest price first.',
        ),
      ),
    ]),
    CapacityReservationOptions: v.optional(
      v.intersect([
        OnDemandCapacityReservationOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The launch specification for On-Demand instances in the instance fleet, which determines the allocation strategy.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p> The launch specification for On-Demand Instances in the instance fleet, which determines the allocation strategy. </p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions. On-Demand Instances allocation strategy is available in Amazon EMR version 5.12.1 and later.</p> </note>',
  ),
)

export type OnDemandProvisioningSpecification = v.InferOutput<
  typeof OnDemandProvisioningSpecificationSchema
>

export const InstanceFleetProvisioningSpecificationsSchema = v.pipe(
  v.partial(
    v.object({
      SpotSpecification: v.intersect([
        SpotProvisioningSpecificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The launch specification for Spot instances in the fleet, which determines the defined duration, provisioning timeout behavior, and allocation strategy.',
          ),
        ),
      ]),
      OnDemandSpecification: v.intersect([
        OnDemandProvisioningSpecificationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The launch specification for On-Demand Instances in the instance fleet, which determines the allocation strategy. </p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions. On-Demand Instances allocation strategy is available in Amazon EMR version 5.12.1 and later.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The launch specification for Spot Instances in the fleet, which determines the defined duration, provisioning timeout behavior, and allocation strategy.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions. On-Demand and Spot instance allocation strategies are available in Amazon EMR version 5.12.1 and later.</p> </note>',
  ),
)

export type InstanceFleetProvisioningSpecifications = v.InferOutput<
  typeof InstanceFleetProvisioningSpecificationsSchema
>

export const SpotResizingSpecificationSchema = v.pipe(
  v.object({
    TimeoutDurationMinutes: v.intersect([
      WholeNumberSchema,
      v.pipe(
        v.any(),
        v.description(
          'Spot resize timeout in minutes. If Spot Instances are not provisioned within this time, the resize workflow will stop provisioning of Spot instances. Minimum value is 5 minutes and maximum value is 10,080 minutes (7 days). The timeout applies to all resize workflows on the Instance Fleet. The resize could be triggered by Amazon EMR Managed Scaling or by the customer (via Amazon EMR Console, Amazon EMR CLI modify-instance-fleet or Amazon EMR SDK ModifyInstanceFleet API) or by Amazon EMR due to Amazon EC2 Spot Reclamation.',
        ),
      ),
    ]),
  }),
  v.description(
    'The resize specification for Spot Instances in the instance fleet, which contains the resize timeout period. ',
  ),
)

export type SpotResizingSpecification = v.InferOutput<typeof SpotResizingSpecificationSchema>

export const OnDemandResizingSpecificationSchema = v.pipe(
  v.object({
    TimeoutDurationMinutes: v.intersect([
      WholeNumberSchema,
      v.pipe(
        v.any(),
        v.description(
          'On-Demand resize timeout in minutes. If On-Demand Instances are not provisioned within this time, the resize workflow stops. The minimum value is 5 minutes, and the maximum value is 10,080 minutes (7 days). The timeout applies to all resize workflows on the Instance Fleet. The resize could be triggered by Amazon EMR Managed Scaling or by the customer (via Amazon EMR Console, Amazon EMR CLI modify-instance-fleet or Amazon EMR SDK ModifyInstanceFleet API) or by Amazon EMR due to Amazon EC2 Spot Reclamation.',
        ),
      ),
    ]),
  }),
  v.description(
    'The resize specification for On-Demand Instances in the instance fleet, which contains the resize timeout period. ',
  ),
)

export type OnDemandResizingSpecification = v.InferOutput<
  typeof OnDemandResizingSpecificationSchema
>

export const InstanceFleetResizingSpecificationsSchema = v.pipe(
  v.partial(
    v.object({
      SpotResizeSpecification: v.intersect([
        SpotResizingSpecificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The resize specification for Spot Instances in the instance fleet, which contains the resize timeout period. ',
          ),
        ),
      ]),
      OnDemandResizeSpecification: v.intersect([
        OnDemandResizingSpecificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The resize specification for On-Demand Instances in the instance fleet, which contains the resize timeout period. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('The resize specification for On-Demand and Spot Instances in the fleet.'),
)

export type InstanceFleetResizingSpecifications = v.InferOutput<
  typeof InstanceFleetResizingSpecificationsSchema
>

export const InstanceFleetConfigSchema = v.pipe(
  v.object({
    Name: v.optional(
      v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(v.any(), v.description('The friendly name of the instance fleet.')),
      ]),
    ),
    InstanceFleetType: v.intersect([
      InstanceFleetTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The node type that the instance fleet hosts. Valid values are MASTER, CORE, and TASK.',
        ),
      ),
    ]),
    TargetOnDemandCapacity: v.optional(
      v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The target capacity of On-Demand units for the instance fleet, which determines how many On-Demand Instances to provision. When the instance fleet launches, Amazon EMR tries to provision On-Demand Instances as specified by <a>InstanceTypeConfig</a>. Each instance configuration has a specified <code>WeightedCapacity</code>. When an On-Demand Instance is provisioned, the <code>WeightedCapacity</code> units count toward the target capacity. Amazon EMR provisions instances until the target capacity is totally fulfilled, even if this results in an overage. For example, if there are 2 units remaining to fulfill capacity, and Amazon EMR can only provision an instance with a <code>WeightedCapacity</code> of 5 units, the instance is provisioned, and the target capacity is exceeded by 3 units.</p> <note> <p>If not specified or set to 0, only Spot Instances are provisioned for the instance fleet using <code>TargetSpotCapacity</code>. At least one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> should be greater than 0. For a master instance fleet, only one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> can be specified, and its value must be 1.</p> </note>',
          ),
        ),
      ]),
    ),
    TargetSpotCapacity: v.optional(
      v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The target capacity of Spot units for the instance fleet, which determines how many Spot Instances to provision. When the instance fleet launches, Amazon EMR tries to provision Spot Instances as specified by <a>InstanceTypeConfig</a>. Each instance configuration has a specified <code>WeightedCapacity</code>. When a Spot Instance is provisioned, the <code>WeightedCapacity</code> units count toward the target capacity. Amazon EMR provisions instances until the target capacity is totally fulfilled, even if this results in an overage. For example, if there are 2 units remaining to fulfill capacity, and Amazon EMR can only provision an instance with a <code>WeightedCapacity</code> of 5 units, the instance is provisioned, and the target capacity is exceeded by 3 units.</p> <note> <p>If not specified or set to 0, only On-Demand Instances are provisioned for the instance fleet. At least one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> should be greater than 0. For a master instance fleet, only one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> can be specified, and its value must be 1.</p> </note>',
          ),
        ),
      ]),
    ),
    InstanceTypeConfigs: v.optional(
      v.intersect([
        InstanceTypeConfigListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The instance type configurations that define the EC2 instances in the instance fleet.',
          ),
        ),
      ]),
    ),
    LaunchSpecifications: v.optional(
      v.intersect([
        InstanceFleetProvisioningSpecificationsSchema,
        v.pipe(v.any(), v.description('The launch specification for the instance fleet.')),
      ]),
    ),
    ResizeSpecifications: v.optional(
      v.intersect([
        InstanceFleetResizingSpecificationsSchema,
        v.pipe(v.any(), v.description('The resize specification for the instance fleet.')),
      ]),
    ),
  }),
  v.description(
    '<p>The configuration that defines an instance fleet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  ),
)

export type InstanceFleetConfig = v.InferOutput<typeof InstanceFleetConfigSchema>

export const AddInstanceFleetInputSchema = v.object({
  ClusterId: v.intersect([
    XmlStringMaxLen256Schema,
    v.pipe(v.any(), v.description('The unique identifier of the cluster.')),
  ]),
  InstanceFleet: v.intersect([
    InstanceFleetConfigSchema,
    v.pipe(v.any(), v.description('Specifies the configuration of the instance fleet.')),
  ]),
})

export type AddInstanceFleetInput = v.InferOutput<typeof AddInstanceFleetInputSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const InstanceGroupIdsListSchema = v.array(XmlStringMaxLen256Schema)

export type InstanceGroupIdsList = v.InferOutput<typeof InstanceGroupIdsListSchema>

export const AddInstanceGroupsOutputSchema = v.pipe(
  v.partial(
    v.object({
      JobFlowId: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(v.any(), v.description('The job flow ID in which the instance groups are added.')),
      ]),
      InstanceGroupIds: v.intersect([
        InstanceGroupIdsListSchema,
        v.pipe(v.any(), v.description('Instance group IDs of the newly created instance groups.')),
      ]),
      ClusterArn: v.intersect([
        ArnTypeSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name of the cluster.')),
      ]),
    }),
  ),
  v.description('Output from an AddInstanceGroups call.'),
)

export type AddInstanceGroupsOutput = v.InferOutput<typeof AddInstanceGroupsOutputSchema>

export const MarketTypeSchema = v.picklist(['ON_DEMAND', 'SPOT'])

export type MarketType = v.InferOutput<typeof MarketTypeSchema>

export const InstanceRoleTypeSchema = v.picklist(['MASTER', 'CORE', 'TASK'])

export type InstanceRoleType = v.InferOutput<typeof InstanceRoleTypeSchema>

export const ScalingConstraintsSchema = v.pipe(
  v.object({
    MinCapacity: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The lower boundary of EC2 instances in an instance group below which scaling activities are not allowed to shrink. Scale-in activities will not terminate instances below this boundary.',
        ),
      ),
    ]),
    MaxCapacity: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The upper boundary of EC2 instances in an instance group beyond which scaling activities are not allowed to grow. Scale-out activities will not add instances beyond this boundary.',
        ),
      ),
    ]),
  }),
  v.description(
    'The upper and lower EC2 instance limits for an automatic scaling policy. Automatic scaling activities triggered by automatic scaling rules will not cause an instance group to grow above or below these limits.',
  ),
)

export type ScalingConstraints = v.InferOutput<typeof ScalingConstraintsSchema>

export const AdjustmentTypeSchema = v.picklist([
  'CHANGE_IN_CAPACITY',
  'PERCENT_CHANGE_IN_CAPACITY',
  'EXACT_CAPACITY',
])

export type AdjustmentType = v.InferOutput<typeof AdjustmentTypeSchema>

export const SimpleScalingPolicyConfigurationSchema = v.pipe(
  v.object({
    AdjustmentType: v.optional(
      v.intersect([
        AdjustmentTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The way in which EC2 instances are added (if <code>ScalingAdjustment</code> is a positive number) or terminated (if <code>ScalingAdjustment</code> is a negative number) each time the scaling activity is triggered. <code>CHANGE_IN_CAPACITY</code> is the default. <code>CHANGE_IN_CAPACITY</code> indicates that the EC2 instance count increments or decrements by <code>ScalingAdjustment</code>, which should be expressed as an integer. <code>PERCENT_CHANGE_IN_CAPACITY</code> indicates the instance count increments or decrements by the percentage specified by <code>ScalingAdjustment</code>, which should be expressed as an integer. For example, 20 indicates an increase in 20% increments of cluster capacity. <code>EXACT_CAPACITY</code> indicates the scaling activity results in an instance group with the number of EC2 instances specified by <code>ScalingAdjustment</code>, which should be expressed as a positive integer.',
          ),
        ),
      ]),
    ),
    ScalingAdjustment: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          "The amount by which to scale in or scale out, based on the specified <code>AdjustmentType</code>. A positive value adds to the instance group's EC2 instance count while a negative number removes instances. If <code>AdjustmentType</code> is set to <code>EXACT_CAPACITY</code>, the number should only be a positive integer. If <code>AdjustmentType</code> is set to <code>PERCENT_CHANGE_IN_CAPACITY</code>, the value should express the percentage as an integer. For example, -20 indicates a decrease in 20% increments of cluster capacity.",
        ),
      ),
    ]),
    CoolDown: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time, in seconds, after a scaling activity completes before any further trigger-related scaling activities can start. The default value is 0.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'An automatic scaling configuration, which describes how the policy adds or removes instances, the cooldown period, and the number of EC2 instances that will be added each time the CloudWatch metric alarm condition is satisfied.',
  ),
)

export type SimpleScalingPolicyConfiguration = v.InferOutput<
  typeof SimpleScalingPolicyConfigurationSchema
>

export const ScalingActionSchema = v.pipe(
  v.object({
    Market: v.optional(
      v.intersect([
        MarketTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Not available for instance groups. Instance groups use the market type specified for the group.',
          ),
        ),
      ]),
    ),
    SimpleScalingPolicyConfiguration: v.intersect([
      SimpleScalingPolicyConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of adjustment the automatic scaling activity makes when triggered, and the periodicity of the adjustment.',
        ),
      ),
    ]),
  }),
  v.description(
    'The type of adjustment the automatic scaling activity makes when triggered, and the periodicity of the adjustment.',
  ),
)

export type ScalingAction = v.InferOutput<typeof ScalingActionSchema>

export const ComparisonOperatorSchema = v.picklist([
  'GREATER_THAN_OR_EQUAL',
  'GREATER_THAN',
  'LESS_THAN',
  'LESS_THAN_OR_EQUAL',
])

export type ComparisonOperator = v.InferOutput<typeof ComparisonOperatorSchema>

export const StatisticSchema = v.picklist(['SAMPLE_COUNT', 'AVERAGE', 'SUM', 'MINIMUM', 'MAXIMUM'])

export type Statistic = v.InferOutput<typeof StatisticSchema>

export const UnitSchema = v.picklist([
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
])

export type Unit = v.InferOutput<typeof UnitSchema>

export const MetricDimensionSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([StringSchema, v.pipe(v.any(), v.description('The dimension name.'))]),
      Value: v.intersect([StringSchema, v.pipe(v.any(), v.description('The dimension value.'))]),
    }),
  ),
  v.description(
    'A CloudWatch dimension, which is specified using a <code>Key</code> (known as a <code>Name</code> in CloudWatch), <code>Value</code> pair. By default, Amazon EMR uses one dimension whose <code>Key</code> is <code>JobFlowID</code> and <code>Value</code> is a variable representing the cluster ID, which is <code>${emr.clusterId}</code>. This enables the rule to bootstrap when the cluster ID becomes available.',
  ),
)

export type MetricDimension = v.InferOutput<typeof MetricDimensionSchema>

export const MetricDimensionListSchema = v.array(MetricDimensionSchema)

export type MetricDimensionList = v.InferOutput<typeof MetricDimensionListSchema>

export const CloudWatchAlarmDefinitionSchema = v.pipe(
  v.object({
    ComparisonOperator: v.intersect([
      ComparisonOperatorSchema,
      v.pipe(
        v.any(),
        v.description(
          'Determines how the metric specified by <code>MetricName</code> is compared to the value specified by <code>Threshold</code>.',
        ),
      ),
    ]),
    EvaluationPeriods: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of periods, in five-minute increments, during which the alarm condition must exist before the alarm triggers automatic scaling activity. The default value is <code>1</code>.',
          ),
        ),
      ]),
    ),
    MetricName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the CloudWatch metric that is watched to determine an alarm condition.',
        ),
      ),
    ]),
    Namespace: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The namespace for the CloudWatch metric. The default is <code>AWS/ElasticMapReduce</code>.',
          ),
        ),
      ]),
    ),
    Period: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The period, in seconds, over which the statistic is applied. EMR CloudWatch metrics are emitted every five minutes (300 seconds), so if an EMR CloudWatch metric is specified, specify <code>300</code>.',
        ),
      ),
    ]),
    Statistic: v.optional(
      v.intersect([
        StatisticSchema,
        v.pipe(
          v.any(),
          v.description(
            'The statistic to apply to the metric associated with the alarm. The default is <code>AVERAGE</code>.',
          ),
        ),
      ]),
    ),
    Threshold: v.intersect([
      NonNegativeDoubleSchema,
      v.pipe(
        v.any(),
        v.description('The value against which the specified statistic is compared.'),
      ),
    ]),
    Unit: v.optional(
      v.intersect([
        UnitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unit of measure associated with the CloudWatch metric being watched. The value specified for <code>Unit</code> must correspond to the units specified in the CloudWatch metric.',
          ),
        ),
      ]),
    ),
    Dimensions: v.optional(
      v.intersect([
        MetricDimensionListSchema,
        v.pipe(v.any(), v.description('A CloudWatch metric dimension.')),
      ]),
    ),
  }),
  v.description(
    'The definition of a CloudWatch metric alarm, which determines when an automatic scaling activity is triggered. When the defined alarm conditions are satisfied, scaling activity begins.',
  ),
)

export type CloudWatchAlarmDefinition = v.InferOutput<typeof CloudWatchAlarmDefinitionSchema>

export const ScalingTriggerSchema = v.pipe(
  v.object({
    CloudWatchAlarmDefinition: v.intersect([
      CloudWatchAlarmDefinitionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The definition of a CloudWatch metric alarm. When the defined alarm conditions are met along with other trigger parameters, scaling activity begins.',
        ),
      ),
    ]),
  }),
  v.description('The conditions that trigger an automatic scaling activity.'),
)

export type ScalingTrigger = v.InferOutput<typeof ScalingTriggerSchema>

export const ScalingRuleSchema = v.pipe(
  v.object({
    Name: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name used to identify an automatic scaling rule. Rule names must be unique within a scaling policy.',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A friendly, more verbose description of the automatic scaling rule.'),
        ),
      ]),
    ),
    Action: v.intersect([
      ScalingActionSchema,
      v.pipe(v.any(), v.description('The conditions that trigger an automatic scaling activity.')),
    ]),
    Trigger: v.intersect([
      ScalingTriggerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The CloudWatch alarm definition that determines when automatic scaling activity is triggered.',
        ),
      ),
    ]),
  }),
  v.description(
    'A scale-in or scale-out rule that defines scaling activity, including the CloudWatch metric alarm that triggers activity, how EC2 instances are added or removed, and the periodicity of adjustments. The automatic scaling policy for an instance group can comprise one or more automatic scaling rules.',
  ),
)

export type ScalingRule = v.InferOutput<typeof ScalingRuleSchema>

export const ScalingRuleListSchema = v.array(ScalingRuleSchema)

export type ScalingRuleList = v.InferOutput<typeof ScalingRuleListSchema>

export const AutoScalingPolicySchema = v.pipe(
  v.object({
    Constraints: v.intersect([
      ScalingConstraintsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The upper and lower EC2 instance limits for an automatic scaling policy. Automatic scaling activity will not cause an instance group to grow above or below these limits.',
        ),
      ),
    ]),
    Rules: v.intersect([
      ScalingRuleListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The scale-in and scale-out rules that comprise the automatic scaling policy.',
        ),
      ),
    ]),
  }),
  v.description(
    'An automatic scaling policy for a core instance group or task instance group in an Amazon EMR cluster. An automatic scaling policy defines how an instance group dynamically adds and terminates EC2 instances in response to the value of a CloudWatch metric. See <a>PutAutoScalingPolicy</a>.',
  ),
)

export type AutoScalingPolicy = v.InferOutput<typeof AutoScalingPolicySchema>

export const InstanceGroupConfigSchema = v.pipe(
  v.object({
    Name: v.optional(
      v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(v.any(), v.description('Friendly name given to the instance group.')),
      ]),
    ),
    Market: v.optional(
      v.intersect([
        MarketTypeSchema,
        v.pipe(
          v.any(),
          v.description('Market type of the EC2 instances used to create a cluster node.'),
        ),
      ]),
    ),
    InstanceRole: v.intersect([
      InstanceRoleTypeSchema,
      v.pipe(v.any(), v.description('The role of the instance group in the cluster.')),
    ]),
    BidPrice: v.optional(
      v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, indicates that the instance group uses Spot Instances. This is the maximum price you are willing to pay for Spot Instances. Specify <code>OnDemandPrice</code> to set the amount equal to the On-Demand price, or specify an amount in USD.',
          ),
        ),
      ]),
    ),
    InstanceType: v.intersect([
      InstanceTypeSchema,
      v.pipe(
        v.any(),
        v.description('The EC2 instance type for all instances in the instance group.'),
      ),
    ]),
    InstanceCount: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('Target number of instances for the instance group.')),
    ]),
    Configurations: v.optional(
      v.intersect([
        ConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<note> <p>Amazon EMR releases 4.x or later.</p> </note> <p>The list of configurations supplied for an EMR cluster instance group. You can specify a separate configuration for each instance group (master, core, and task).</p>',
          ),
        ),
      ]),
    ),
    EbsConfiguration: v.optional(
      v.intersect([
        EbsConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'EBS configurations that will be attached to each EC2 instance in the instance group.',
          ),
        ),
      ]),
    ),
    AutoScalingPolicy: v.optional(
      v.intersect([
        AutoScalingPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            'An automatic scaling policy for a core instance group or task instance group in an Amazon EMR cluster. The automatic scaling policy defines how an instance group dynamically adds and terminates EC2 instances in response to the value of a CloudWatch metric. See <a>PutAutoScalingPolicy</a>.',
          ),
        ),
      ]),
    ),
    CustomAmiId: v.optional(
      v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description('The custom AMI ID to use for the provisioned instance group.'),
        ),
      ]),
    ),
  }),
  v.description('Configuration defining a new instance group.'),
)

export type InstanceGroupConfig = v.InferOutput<typeof InstanceGroupConfigSchema>

export const InstanceGroupConfigListSchema = v.array(InstanceGroupConfigSchema)

export type InstanceGroupConfigList = v.InferOutput<typeof InstanceGroupConfigListSchema>

export const AddInstanceGroupsInputSchema = v.pipe(
  v.object({
    InstanceGroups: v.intersect([
      InstanceGroupConfigListSchema,
      v.pipe(v.any(), v.description('Instance groups to add.')),
    ]),
    JobFlowId: v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(v.any(), v.description('Job flow in which to add the instance groups.')),
    ]),
  }),
  v.description('Input to an AddInstanceGroups call.'),
)

export type AddInstanceGroupsInput = v.InferOutput<typeof AddInstanceGroupsInputSchema>

export const InternalServerErrorSchema = v.any()

export type InternalServerError = v.InferOutput<typeof InternalServerErrorSchema>

export const StepIdsListSchema = v.array(XmlStringMaxLen256Schema)

export type StepIdsList = v.InferOutput<typeof StepIdsListSchema>

export const AddJobFlowStepsOutputSchema = v.pipe(
  v.partial(
    v.object({
      StepIds: v.intersect([
        StepIdsListSchema,
        v.pipe(
          v.any(),
          v.description('The identifiers of the list of steps added to the job flow.'),
        ),
      ]),
    }),
  ),
  v.description(' The output for the <a>AddJobFlowSteps</a> operation. '),
)

export type AddJobFlowStepsOutput = v.InferOutput<typeof AddJobFlowStepsOutputSchema>

export const ActionOnFailureSchema = v.picklist([
  'TERMINATE_JOB_FLOW',
  'TERMINATE_CLUSTER',
  'CANCEL_AND_WAIT',
  'CONTINUE',
])

export type ActionOnFailure = v.InferOutput<typeof ActionOnFailureSchema>

export const XmlStringSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(10280))

export type XmlString = v.InferOutput<typeof XmlStringSchema>

export const KeyValueSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        XmlStringSchema,
        v.pipe(v.any(), v.description('The unique identifier of a key-value pair.')),
      ]),
      Value: v.intersect([
        XmlStringSchema,
        v.pipe(v.any(), v.description('The value part of the identified key.')),
      ]),
    }),
  ),
  v.description('A key-value pair.'),
)

export type KeyValue = v.InferOutput<typeof KeyValueSchema>

export const KeyValueListSchema = v.array(KeyValueSchema)

export type KeyValueList = v.InferOutput<typeof KeyValueListSchema>

export const XmlStringListSchema = v.array(XmlStringSchema)

export type XmlStringList = v.InferOutput<typeof XmlStringListSchema>

export const HadoopJarStepConfigSchema = v.pipe(
  v.object({
    Properties: v.optional(
      v.intersect([
        KeyValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of Java properties that are set when the step runs. You can use these properties to pass key-value pairs to your main function.',
          ),
        ),
      ]),
    ),
    Jar: v.intersect([
      XmlStringSchema,
      v.pipe(v.any(), v.description('A path to a JAR file run during the step.')),
    ]),
    MainClass: v.optional(
      v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the main class in the specified Java file. If not specified, the JAR file should specify a Main-Class in its manifest file.',
          ),
        ),
      ]),
    ),
    Args: v.optional(
      v.intersect([
        XmlStringListSchema,
        v.pipe(
          v.any(),
          v.description(
            "A list of command line arguments passed to the JAR file's main function when executed.",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A job flow step consisting of a JAR file whose main function will be executed. The main function submits a job for Hadoop to execute and waits for the job to finish or fail.',
  ),
)

export type HadoopJarStepConfig = v.InferOutput<typeof HadoopJarStepConfigSchema>

export const StepConfigSchema = v.pipe(
  v.object({
    Name: v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(v.any(), v.description('The name of the step.')),
    ]),
    ActionOnFailure: v.optional(
      v.intersect([
        ActionOnFailureSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The action to take when the step fails. Use one of the following values:</p> <ul> <li> <p> <code>TERMINATE_CLUSTER</code> - Shuts down the cluster.</p> </li> <li> <p> <code>CANCEL_AND_WAIT</code> - Cancels any pending steps and returns the cluster to the <code>WAITING</code> state.</p> </li> <li> <p> <code>CONTINUE</code> - Continues to the next step in the queue.</p> </li> <li> <p> <code>TERMINATE_JOB_FLOW</code> - Shuts down the cluster. <code>TERMINATE_JOB_FLOW</code> is provided for backward compatibility. We recommend using <code>TERMINATE_CLUSTER</code> instead.</p> </li> </ul> <p>If a cluster's <code>StepConcurrencyLevel</code> is greater than <code>1</code>, do not use <code>AddJobFlowSteps</code> to submit a step with this parameter set to <code>CANCEL_AND_WAIT</code> or <code>TERMINATE_CLUSTER</code>. The step is not submitted and the action fails with a message that the <code>ActionOnFailure</code> setting is not valid.</p> <p>If you change a cluster's <code>StepConcurrencyLevel</code> to be greater than 1 while a step is running, the <code>ActionOnFailure</code> parameter may not behave as you expect. In this case, for a step that fails with this parameter set to <code>CANCEL_AND_WAIT</code>, pending steps and the running step are not canceled; for a step that fails with this parameter set to <code>TERMINATE_CLUSTER</code>, the cluster does not terminate.</p>",
          ),
        ),
      ]),
    ),
    HadoopJarStep: v.intersect([
      HadoopJarStepConfigSchema,
      v.pipe(v.any(), v.description('The JAR file used for the step.')),
    ]),
  }),
  v.description('Specification for a cluster (job flow) step.'),
)

export type StepConfig = v.InferOutput<typeof StepConfigSchema>

export const StepConfigListSchema = v.array(StepConfigSchema)

export type StepConfigList = v.InferOutput<typeof StepConfigListSchema>

export const AddJobFlowStepsInputSchema = v.pipe(
  v.object({
    JobFlowId: v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(
        v.any(),
        v.description(
          'A string that uniquely identifies the job flow. This identifier is returned by <a>RunJobFlow</a> and can also be obtained from <a>ListClusters</a>. ',
        ),
      ),
    ]),
    Steps: v.intersect([
      StepConfigListSchema,
      v.pipe(
        v.any(),
        v.description(' A list of <a>StepConfig</a> to be executed by the job flow. '),
      ),
    ]),
    ExecutionRoleArn: v.optional(
      v.intersect([
        ArnTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the runtime role for a step on the cluster. The runtime role can be a cross-account IAM role. The runtime role ARN is a combination of account ID, role name, and role type using the following format: <code>arn:partition:service:region:account:resource</code>. </p> <p>For example, <code>arn:aws:iam::1234567890:role/ReadOnly</code> is a correctly formatted runtime role ARN.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(' The input argument to the <a>AddJobFlowSteps</a> operation. '),
)

export type AddJobFlowStepsInput = v.InferOutput<typeof AddJobFlowStepsInputSchema>

export const AddTagsOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('This output indicates the result of adding tags to a resource.'),
)

export type AddTagsOutput = v.InferOutput<typeof AddTagsOutputSchema>

export const ResourceIdSchema = v.string()

export type ResourceId = v.InferOutput<typeof ResourceIdSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A user-defined key, which is the minimum required information for a valid tag. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-tags.html">Tag</a>. ',
          ),
        ),
      ]),
      Value: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A user-defined value, which is optional in a tag. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-tags.html">Tag Clusters</a>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A key-value pair containing user-defined metadata that you can associate with an Amazon EMR resource. Tags make it easier to associate clusters in various ways, such as grouping clusters to track your Amazon EMR resource allocation costs. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-tags.html">Tag Clusters</a>. ',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.array(TagSchema)

export type TagList = v.InferOutput<typeof TagListSchema>

export const AddTagsInputSchema = v.pipe(
  v.object({
    ResourceId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon EMR resource identifier to which tags will be added. For example, a cluster identifier or an Amazon EMR Studio ID.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of tags to associate with a resource. Tags are user-defined key-value pairs that consist of a required key string with a maximum of 128 characters, and an optional value string with a maximum of 256 characters.',
        ),
      ),
    ]),
  }),
  v.description('This input identifies an Amazon EMR resource and a list of tags to attach.'),
)

export type AddTagsInput = v.InferOutput<typeof AddTagsInputSchema>

export const StepIdSchema = v.string()

export type StepId = v.InferOutput<typeof StepIdSchema>

export const CancelStepsRequestStatusSchema = v.picklist(['SUBMITTED', 'FAILED'])

export type CancelStepsRequestStatus = v.InferOutput<typeof CancelStepsRequestStatusSchema>

export const CancelStepsInfoSchema = v.pipe(
  v.partial(
    v.object({
      StepId: v.intersect([
        StepIdSchema,
        v.pipe(v.any(), v.description('The encrypted StepId of a step.')),
      ]),
      Status: v.intersect([
        CancelStepsRequestStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of a CancelSteps Request. The value may be SUBMITTED or FAILED.',
          ),
        ),
      ]),
      Reason: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The reason for the failure if the CancelSteps request fails.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Specification of the status of a CancelSteps request. Available only in Amazon EMR version 4.8.0 and later, excluding version 5.0.0.',
  ),
)

export type CancelStepsInfo = v.InferOutput<typeof CancelStepsInfoSchema>

export const CancelStepsInfoListSchema = v.array(CancelStepsInfoSchema)

export type CancelStepsInfoList = v.InferOutput<typeof CancelStepsInfoListSchema>

export const CancelStepsOutputSchema = v.pipe(
  v.partial(
    v.object({
      CancelStepsInfoList: v.intersect([
        CancelStepsInfoListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <a>CancelStepsInfo</a>, which shows the status of specified cancel requests for each <code>StepID</code> specified.',
          ),
        ),
      ]),
    }),
  ),
  v.description(' The output for the <a>CancelSteps</a> operation. '),
)

export type CancelStepsOutput = v.InferOutput<typeof CancelStepsOutputSchema>

export const StepCancellationOptionSchema = v.picklist(['SEND_INTERRUPT', 'TERMINATE_PROCESS'])

export type StepCancellationOption = v.InferOutput<typeof StepCancellationOptionSchema>

export const CancelStepsInputSchema = v.pipe(
  v.object({
    ClusterId: v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>ClusterID</code> for the specified steps that will be canceled. Use <a>RunJobFlow</a> and <a>ListClusters</a> to get ClusterIDs. ',
        ),
      ),
    ]),
    StepIds: v.intersect([
      StepIdsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of <code>StepIDs</code> to cancel. Use <a>ListSteps</a> to get steps and their states for the specified cluster.',
        ),
      ),
    ]),
    StepCancellationOption: v.optional(
      v.intersect([
        StepCancellationOptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The option to choose to cancel <code>RUNNING</code> steps. By default, the value is <code>SEND_INTERRUPT</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The input argument to the <a>CancelSteps</a> operation.'),
)

export type CancelStepsInput = v.InferOutput<typeof CancelStepsInputSchema>

export const DateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const CreateSecurityConfigurationOutputSchema = v.object({
  Name: v.intersect([
    XmlStringSchema,
    v.pipe(v.any(), v.description('The name of the security configuration.')),
  ]),
  CreationDateTime: v.intersect([
    DateSchema,
    v.pipe(v.any(), v.description('The date and time the security configuration was created.')),
  ]),
})

export type CreateSecurityConfigurationOutput = v.InferOutput<
  typeof CreateSecurityConfigurationOutputSchema
>

export const CreateSecurityConfigurationInputSchema = v.object({
  Name: v.intersect([
    XmlStringSchema,
    v.pipe(v.any(), v.description('The name of the security configuration.')),
  ]),
  SecurityConfiguration: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The security configuration details in JSON format. For JSON parameters and examples, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-security-configurations.html">Use Security Configurations to Set Up Cluster Security</a> in the <i>Amazon EMR Management Guide</i>.',
      ),
    ),
  ]),
})

export type CreateSecurityConfigurationInput = v.InferOutput<
  typeof CreateSecurityConfigurationInputSchema
>

export const CreateStudioOutputSchema = v.partial(
  v.object({
    StudioId: v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(v.any(), v.description('The ID of the Amazon EMR Studio.')),
    ]),
    Url: v.intersect([
      XmlStringSchema,
      v.pipe(v.any(), v.description('The unique Studio access URL.')),
    ]),
  }),
)

export type CreateStudioOutput = v.InferOutput<typeof CreateStudioOutputSchema>

export const AuthModeSchema = v.picklist(['SSO', 'IAM'])

export type AuthMode = v.InferOutput<typeof AuthModeSchema>

export const SubnetIdListSchema = v.array(StringSchema)

export type SubnetIdList = v.InferOutput<typeof SubnetIdListSchema>

export const CreateStudioInputSchema = v.object({
  Name: v.intersect([
    XmlStringMaxLen256Schema,
    v.pipe(v.any(), v.description('A descriptive name for the Amazon EMR Studio.')),
  ]),
  Description: v.optional(
    v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(v.any(), v.description('A detailed description of the Amazon EMR Studio.')),
    ]),
  ),
  AuthMode: v.intersect([
    AuthModeSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies whether the Studio authenticates users using IAM or IAM Identity Center.',
      ),
    ),
  ]),
  VpcId: v.intersect([
    XmlStringMaxLen256Schema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the Amazon Virtual Private Cloud (Amazon VPC) to associate with the Studio.',
      ),
    ),
  ]),
  SubnetIds: v.intersect([
    SubnetIdListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of subnet IDs to associate with the Amazon EMR Studio. A Studio can have a maximum of 5 subnets. The subnets must belong to the VPC specified by <code>VpcId</code>. Studio users can create a Workspace in any of the specified subnets.',
      ),
    ),
  ]),
  ServiceRole: v.intersect([
    XmlStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The IAM role that the Amazon EMR Studio assumes. The service role provides a way for Amazon EMR Studio to interoperate with other Amazon Web Services services.',
      ),
    ),
  ]),
  UserRole: v.optional(
    v.intersect([
      XmlStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The IAM user role that users and groups assume when logged in to an Amazon EMR Studio. Only specify a <code>UserRole</code> when you use IAM Identity Center authentication. The permissions attached to the <code>UserRole</code> can be scoped down for each user or group using session policies.',
        ),
      ),
    ]),
  ),
  WorkspaceSecurityGroupId: v.intersect([
    XmlStringMaxLen256Schema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the Amazon EMR Studio Workspace security group. The Workspace security group allows outbound network traffic to resources in the Engine security group, and it must be in the same VPC specified by <code>VpcId</code>.',
      ),
    ),
  ]),
  EngineSecurityGroupId: v.intersect([
    XmlStringMaxLen256Schema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the Amazon EMR Studio Engine security group. The Engine security group allows inbound network traffic from the Workspace security group, and it must be in the same VPC specified by <code>VpcId</code>.',
      ),
    ),
  ]),
  DefaultS3Location: v.intersect([
    XmlStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon S3 location to back up Amazon EMR Studio Workspaces and notebook files.',
      ),
    ),
  ]),
  IdpAuthUrl: v.optional(
    v.intersect([
      XmlStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The authentication endpoint of your identity provider (IdP). Specify this value when you use IAM authentication and want to let federated users log in to a Studio with the Studio URL and credentials from your IdP. Amazon EMR Studio redirects users to this endpoint to enter credentials.',
        ),
      ),
    ]),
  ),
  IdpRelayStateParameterName: v.optional(
    v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(
        v.any(),
        v.description(
          'The name that your identity provider (IdP) uses for its <code>RelayState</code> parameter. For example, <code>RelayState</code> or <code>TargetSource</code>. Specify this value when you use IAM authentication and want to let federated users log in to a Studio using the Studio URL. The <code>RelayState</code> parameter differs by IdP.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of tags to associate with the Amazon EMR Studio. Tags are user-defined key-value pairs that consist of a required key string with a maximum of 128 characters, and an optional value string with a maximum of 256 characters.',
        ),
      ),
    ]),
  ),
})

export type CreateStudioInput = v.InferOutput<typeof CreateStudioInputSchema>

export const IdentityTypeSchema = v.picklist(['USER', 'GROUP'])

export type IdentityType = v.InferOutput<typeof IdentityTypeSchema>

export const CreateStudioSessionMappingInputSchema = v.object({
  StudioId: v.intersect([
    XmlStringMaxLen256Schema,
    v.pipe(
      v.any(),
      v.description('The ID of the Amazon EMR Studio to which the user or group will be mapped.'),
    ),
  ]),
  IdentityId: v.optional(
    v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(
        v.any(),
        v.description(
          'The globally unique identifier (GUID) of the user or group from the IAM Identity Center Identity Store. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserId">UserId</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-GroupId">GroupId</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified, but not both.',
        ),
      ),
    ]),
  ),
  IdentityName: v.optional(
    v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the user or group. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserName">UserName</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-DisplayName">DisplayName</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified, but not both.',
        ),
      ),
    ]),
  ),
  IdentityType: v.intersect([
    IdentityTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies whether the identity to map to the Amazon EMR Studio is a user or a group.',
      ),
    ),
  ]),
  SessionPolicyArn: v.intersect([
    XmlStringMaxLen256Schema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) for the session policy that will be applied to the user or group. You should specify the ARN for the session policy that you want to apply, not the ARN of your user role. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-studio-user-role.html">Create an EMR Studio User Role with Session Policies</a>.',
      ),
    ),
  ]),
})

export type CreateStudioSessionMappingInput = v.InferOutput<
  typeof CreateStudioSessionMappingInputSchema
>

export const DeleteSecurityConfigurationOutputSchema = v.partial(v.object({}))

export type DeleteSecurityConfigurationOutput = v.InferOutput<
  typeof DeleteSecurityConfigurationOutputSchema
>

export const DeleteSecurityConfigurationInputSchema = v.object({
  Name: v.intersect([
    XmlStringSchema,
    v.pipe(v.any(), v.description('The name of the security configuration.')),
  ]),
})

export type DeleteSecurityConfigurationInput = v.InferOutput<
  typeof DeleteSecurityConfigurationInputSchema
>

export const DeleteStudioInputSchema = v.object({
  StudioId: v.intersect([
    XmlStringMaxLen256Schema,
    v.pipe(v.any(), v.description('The ID of the Amazon EMR Studio.')),
  ]),
})

export type DeleteStudioInput = v.InferOutput<typeof DeleteStudioInputSchema>

export const DeleteStudioSessionMappingInputSchema = v.object({
  StudioId: v.intersect([
    XmlStringMaxLen256Schema,
    v.pipe(v.any(), v.description('The ID of the Amazon EMR Studio.')),
  ]),
  IdentityId: v.optional(
    v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(
        v.any(),
        v.description(
          'The globally unique identifier (GUID) of the user or group to remove from the Amazon EMR Studio. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserId">UserId</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-GroupId">GroupId</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified.',
        ),
      ),
    ]),
  ),
  IdentityName: v.optional(
    v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the user name or group to remove from the Amazon EMR Studio. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserName">UserName</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-DisplayName">DisplayName</a> in the <i>IAM Identity Center Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified.',
        ),
      ),
    ]),
  ),
  IdentityType: v.intersect([
    IdentityTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies whether the identity to delete from the Amazon EMR Studio is a user or a group.',
      ),
    ),
  ]),
})

export type DeleteStudioSessionMappingInput = v.InferOutput<
  typeof DeleteStudioSessionMappingInputSchema
>

export const ClusterIdSchema = v.string()

export type ClusterId = v.InferOutput<typeof ClusterIdSchema>

export const ClusterStateSchema = v.picklist([
  'STARTING',
  'BOOTSTRAPPING',
  'RUNNING',
  'WAITING',
  'TERMINATING',
  'TERMINATED',
  'TERMINATED_WITH_ERRORS',
])

export type ClusterState = v.InferOutput<typeof ClusterStateSchema>

export const ClusterStateChangeReasonCodeSchema = v.picklist([
  'INTERNAL_ERROR',
  'VALIDATION_ERROR',
  'INSTANCE_FAILURE',
  'INSTANCE_FLEET_TIMEOUT',
  'BOOTSTRAP_FAILURE',
  'USER_REQUEST',
  'STEP_FAILURE',
  'ALL_STEPS_COMPLETED',
])

export type ClusterStateChangeReasonCode = v.InferOutput<typeof ClusterStateChangeReasonCodeSchema>

export const ClusterStateChangeReasonSchema = v.pipe(
  v.partial(
    v.object({
      Code: v.intersect([
        ClusterStateChangeReasonCodeSchema,
        v.pipe(v.any(), v.description('The programmatic code for the state change reason.')),
      ]),
      Message: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The descriptive message for the state change reason.')),
      ]),
    }),
  ),
  v.description('The reason that the cluster changed to its current state.'),
)

export type ClusterStateChangeReason = v.InferOutput<typeof ClusterStateChangeReasonSchema>

export const ClusterTimelineSchema = v.pipe(
  v.partial(
    v.object({
      CreationDateTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The creation date and time of the cluster.')),
      ]),
      ReadyDateTime: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the cluster was ready to run steps.'),
        ),
      ]),
      EndDateTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time when the cluster was terminated.')),
      ]),
    }),
  ),
  v.description("Represents the timeline of the cluster's lifecycle."),
)

export type ClusterTimeline = v.InferOutput<typeof ClusterTimelineSchema>

export const ErrorDataSchema = v.array(StringMapSchema)

export type ErrorData = v.InferOutput<typeof ErrorDataSchema>

export const ErrorDetailSchema = v.pipe(
  v.partial(
    v.object({
      ErrorCode: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The name or code that's associated with the error.")),
      ]),
      ErrorData: v.intersect([
        ErrorDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of key value pairs that provide contextual information to explain why the error may have occured.',
          ),
        ),
      ]),
      ErrorMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A message describing the error that occured.')),
      ]),
    }),
  ),
  v.description(
    'A tuple that provides information about an error that caused a cluster to terminate.',
  ),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorDetailListSchema = v.array(ErrorDetailSchema)

export type ErrorDetailList = v.InferOutput<typeof ErrorDetailListSchema>

export const ClusterStatusSchema = v.pipe(
  v.partial(
    v.object({
      State: v.intersect([
        ClusterStateSchema,
        v.pipe(v.any(), v.description('The current state of the cluster.')),
      ]),
      StateChangeReason: v.intersect([
        ClusterStateChangeReasonSchema,
        v.pipe(v.any(), v.description('The reason for the cluster status change.')),
      ]),
      Timeline: v.intersect([
        ClusterTimelineSchema,
        v.pipe(
          v.any(),
          v.description(
            'A timeline that represents the status of a cluster over the lifetime of the cluster.',
          ),
        ),
      ]),
      ErrorDetails: v.intersect([
        ErrorDetailListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tuples that provide information about the errors that caused a cluster termination. This structure may have up to 10 different <code>ErrorDetail</code> tuples.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The detailed status of the cluster.'),
)

export type ClusterStatus = v.InferOutput<typeof ClusterStatusSchema>

export const XmlStringMaxLen256ListSchema = v.array(XmlStringMaxLen256Schema)

export type XmlStringMaxLen256List = v.InferOutput<typeof XmlStringMaxLen256ListSchema>

export const StringListSchema = v.array(StringSchema)

export type StringList = v.InferOutput<typeof StringListSchema>

export const Ec2InstanceAttributesSchema = v.pipe(
  v.partial(
    v.object({
      Ec2KeyName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Amazon EC2 key pair to use when connecting with SSH into the master node as a user named "hadoop".',
          ),
        ),
      ]),
      Ec2SubnetId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set this parameter to the identifier of the Amazon VPC subnet where you want the cluster to launch. If you do not specify this value, and your account supports EC2-Classic, the cluster launches in EC2-Classic.',
          ),
        ),
      ]),
      RequestedEc2SubnetIds: v.intersect([
        XmlStringMaxLen256ListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Applies to clusters configured with the instance fleets option. Specifies the unique identifier of one or more Amazon EC2 subnets in which to launch EC2 cluster instances. Subnets must exist within the same VPC. Amazon EMR chooses the EC2 subnet with the best fit from among the list of <code>RequestedEc2SubnetIds</code>, and then launches all cluster instances within that Subnet. If this value is not specified, and the account and Region support EC2-Classic networks, the cluster launches instances in the EC2-Classic network and uses <code>RequestedEc2AvailabilityZones</code> instead of this setting. If EC2-Classic is not supported, and no Subnet is specified, Amazon EMR chooses the subnet for you. <code>RequestedEc2SubnetIDs</code> and <code>RequestedEc2AvailabilityZones</code> cannot be specified together.',
          ),
        ),
      ]),
      Ec2AvailabilityZone: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Availability Zone in which the cluster will run. ')),
      ]),
      RequestedEc2AvailabilityZones: v.intersect([
        XmlStringMaxLen256ListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Applies to clusters configured with the instance fleets option. Specifies one or more Availability Zones in which to launch EC2 cluster instances when the EC2-Classic network configuration is supported. Amazon EMR chooses the Availability Zone with the best fit from among the list of <code>RequestedEc2AvailabilityZones</code>, and then launches all cluster instances within that Availability Zone. If you do not specify this value, Amazon EMR chooses the Availability Zone for you. <code>RequestedEc2SubnetIDs</code> and <code>RequestedEc2AvailabilityZones</code> cannot be specified together.',
          ),
        ),
      ]),
      IamInstanceProfile: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IAM role that was specified when the cluster was launched. The EC2 instances of the cluster assume this role.',
          ),
        ),
      ]),
      EmrManagedMasterSecurityGroup: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the Amazon EC2 security group for the master node.'),
        ),
      ]),
      EmrManagedSlaveSecurityGroup: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the Amazon EC2 security group for the core and task nodes.',
          ),
        ),
      ]),
      ServiceAccessSecurityGroup: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the Amazon EC2 security group for the Amazon EMR service to access clusters in VPC private subnets.',
          ),
        ),
      ]),
      AdditionalMasterSecurityGroups: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description('A list of additional Amazon EC2 security group IDs for the master node.'),
        ),
      ]),
      AdditionalSlaveSecurityGroups: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of additional Amazon EC2 security group IDs for the core and task nodes.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about the EC2 instances in a cluster grouped by category. For example, key name, subnet ID, IAM instance profile, and so on.',
  ),
)

export type Ec2InstanceAttributes = v.InferOutput<typeof Ec2InstanceAttributesSchema>

export const InstanceCollectionTypeSchema = v.picklist(['INSTANCE_FLEET', 'INSTANCE_GROUP'])

export type InstanceCollectionType = v.InferOutput<typeof InstanceCollectionTypeSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const ApplicationSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the application.')),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version of the application.')),
      ]),
      Args: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('Arguments for Amazon EMR to pass to the application.')),
      ]),
      AdditionalInfo: v.intersect([
        StringMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'This option is for advanced users only. This is meta information about third-party applications that third-party vendors use for testing purposes.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>With Amazon EMR release version 4.0 and later, the only accepted parameter is the application name. To pass arguments to applications, you use configuration classifications specified using configuration JSON objects. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-configure-apps.html">Configuring Applications</a>.</p> <p>With earlier Amazon EMR releases, the application is any Amazon or third-party software that you can add to the cluster. This structure contains a list of strings that indicates the software to use with the cluster and accepts a user argument list. Amazon EMR accepts and forwards the argument list to the corresponding installation script as bootstrap action argument.</p>',
  ),
)

export type Application = v.InferOutput<typeof ApplicationSchema>

export const ApplicationListSchema = v.array(ApplicationSchema)

export type ApplicationList = v.InferOutput<typeof ApplicationListSchema>

export const ScaleDownBehaviorSchema = v.picklist([
  'TERMINATE_AT_INSTANCE_HOUR',
  'TERMINATE_AT_TASK_COMPLETION',
])

export type ScaleDownBehavior = v.InferOutput<typeof ScaleDownBehaviorSchema>

export const RepoUpgradeOnBootSchema = v.picklist(['SECURITY', 'NONE'])

export type RepoUpgradeOnBoot = v.InferOutput<typeof RepoUpgradeOnBootSchema>

export const KerberosAttributesSchema = v.pipe(
  v.object({
    Realm: v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the Kerberos realm to which all nodes in a cluster belong. For example, <code>EC2.INTERNAL</code>. ',
        ),
      ),
    ]),
    KdcAdminPassword: v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(
        v.any(),
        v.description(
          'The password used within the cluster for the kadmin service on the cluster-dedicated KDC, which maintains Kerberos principals, password policies, and keytabs for the cluster.',
        ),
      ),
    ]),
    CrossRealmTrustPrincipalPassword: v.optional(
      v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'Required only when establishing a cross-realm trust with a KDC in a different realm. The cross-realm principal password, which must be identical across realms.',
          ),
        ),
      ]),
    ),
    ADDomainJoinUser: v.optional(
      v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'Required only when establishing a cross-realm trust with an Active Directory domain. A user with sufficient privileges to join resources to the domain.',
          ),
        ),
      ]),
    ),
    ADDomainJoinPassword: v.optional(
      v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description('The Active Directory password for <code>ADDomainJoinUser</code>.'),
        ),
      ]),
    ),
  }),
  v.description(
    'Attributes for Kerberos configuration when Kerberos authentication is enabled using a security configuration. For more information see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-kerberos.html">Use Kerberos Authentication</a> in the <i>Amazon EMR Management Guide</i>.',
  ),
)

export type KerberosAttributes = v.InferOutput<typeof KerberosAttributesSchema>

export const OptionalArnTypeSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048))

export type OptionalArnType = v.InferOutput<typeof OptionalArnTypeSchema>

export const PlacementGroupStrategySchema = v.picklist(['SPREAD', 'PARTITION', 'CLUSTER', 'NONE'])

export type PlacementGroupStrategy = v.InferOutput<typeof PlacementGroupStrategySchema>

export const PlacementGroupConfigSchema = v.pipe(
  v.object({
    InstanceRole: v.intersect([
      InstanceRoleTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Role of the instance in the cluster.</p> <p>Starting with Amazon EMR version 5.23.0, the only supported instance role is <code>MASTER</code>.</p>',
        ),
      ),
    ]),
    PlacementStrategy: v.optional(
      v.intersect([
        PlacementGroupStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>EC2 Placement Group strategy associated with instance role.</p> <p>Starting with Amazon EMR version 5.23.0, the only supported placement strategy is <code>SPREAD</code> for the <code>MASTER</code> instance role.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Placement group configuration for an Amazon EMR cluster. The configuration specifies the placement strategy that can be applied to instance roles during cluster creation.</p> <p>To use this configuration, consider attaching managed policy AmazonElasticMapReducePlacementGroupPolicy to the EMR role.</p>',
  ),
)

export type PlacementGroupConfig = v.InferOutput<typeof PlacementGroupConfigSchema>

export const PlacementGroupConfigListSchema = v.array(PlacementGroupConfigSchema)

export type PlacementGroupConfigList = v.InferOutput<typeof PlacementGroupConfigListSchema>

export const ClusterSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ClusterIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for the cluster.')),
      ]),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the cluster.'))]),
      Status: v.intersect([
        ClusterStatusSchema,
        v.pipe(v.any(), v.description('The current status details about the cluster.')),
      ]),
      Ec2InstanceAttributes: v.intersect([
        Ec2InstanceAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides information about the EC2 instances in a cluster grouped by category. For example, key name, subnet ID, IAM instance profile, and so on.',
          ),
        ),
      ]),
      InstanceCollectionType: v.intersect([
        InstanceCollectionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note> <p>The instance group configuration of the cluster. A value of <code>INSTANCE_GROUP</code> indicates a uniform instance group configuration. A value of <code>INSTANCE_FLEET</code> indicates an instance fleets configuration.</p>',
          ),
        ),
      ]),
      LogUri: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The path to the Amazon S3 location where logs for this cluster are stored.',
          ),
        ),
      ]),
      LogEncryptionKmsKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The KMS key used for encrypting log files. This attribute is only available with EMR version 5.30.0 and later, excluding EMR 6.0.0. ',
          ),
        ),
      ]),
      RequestedAmiVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The AMI version requested for this cluster.')),
      ]),
      RunningAmiVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The AMI version running on this cluster.')),
      ]),
      ReleaseLabel: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon EMR release label, which determines the version of open-source application packages installed on the cluster. Release labels are in the form <code>emr-x.x.x</code>, where x.x.x is an Amazon EMR release version such as <code>emr-5.14.0</code>. For more information about Amazon EMR release versions and included application versions and features, see <a href="https://docs.aws.amazon.com/emr/latest/ReleaseGuide/">https://docs.aws.amazon.com/emr/latest/ReleaseGuide/</a>. The release label applies only to Amazon EMR releases version 4.0 and later. Earlier versions use <code>AmiVersion</code>.',
          ),
        ),
      ]),
      AutoTerminate: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the cluster should terminate after completing all steps.',
          ),
        ),
      ]),
      TerminationProtected: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether Amazon EMR will lock the cluster to prevent the EC2 instances from being terminated by an API call or user intervention, or in the event of a cluster error.',
          ),
        ),
      ]),
      VisibleToAllUsers: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether the cluster is visible to IAM principals in the Amazon Web Services account associated with the cluster. When <code>true</code>, IAM principals in the Amazon Web Services account can perform EMR cluster actions on the cluster that their IAM policies allow. When <code>false</code>, only the IAM principal that created the cluster and the Amazon Web Services account root user can perform EMR actions, regardless of IAM permissions policies attached to other IAM principals.</p> <p>The default value is <code>true</code> if a value is not provided when creating a cluster using the EMR API <a>RunJobFlow</a> command, the CLI <a href="https://docs.aws.amazon.com/cli/latest/reference/emr/create-cluster.html">create-cluster</a> command, or the Amazon Web Services Management Console.</p>',
          ),
        ),
      ]),
      Applications: v.intersect([
        ApplicationListSchema,
        v.pipe(v.any(), v.description('The applications installed on this cluster.')),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('A list of tags associated with a cluster.')),
      ]),
      ServiceRole: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IAM role that Amazon EMR assumes in order to access Amazon Web Services resources on your behalf.',
          ),
        ),
      ]),
      NormalizedInstanceHours: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'An approximation of the cost of the cluster, represented in m1.small/hours. This value is incremented one time for every hour an m1.small instance runs. Larger instances are weighted more, so an EC2 instance that is roughly four times more expensive would result in the normalized instance hours being incremented by four. This result is only an approximation and does not reflect the actual billing rate.',
          ),
        ),
      ]),
      MasterPublicDnsName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The DNS name of the master node. If the cluster is on a private subnet, this is the private DNS name. On a public subnet, this is the public DNS name.',
          ),
        ),
      ]),
      Configurations: v.intersect([
        ConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Applies only to Amazon EMR releases 4.x and later. The list of Configurations supplied to the EMR cluster.',
          ),
        ),
      ]),
      SecurityConfiguration: v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the security configuration applied to the cluster.'),
        ),
      ]),
      AutoScalingRole: v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An IAM role for automatic scaling policies. The default role is <code>EMR_AutoScaling_DefaultRole</code>. The IAM role provides permissions that the automatic scaling feature requires to launch and terminate EC2 instances in an instance group.',
          ),
        ),
      ]),
      ScaleDownBehavior: v.intersect([
        ScaleDownBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The way that individual Amazon EC2 instances terminate when an automatic scale-in activity occurs or an instance group is resized. <code>TERMINATE_AT_INSTANCE_HOUR</code> indicates that Amazon EMR terminates nodes at the instance-hour boundary, regardless of when the request to terminate the instance was submitted. This option is only available with Amazon EMR 5.1.0 and later and is the default for clusters created using that version. <code>TERMINATE_AT_TASK_COMPLETION</code> indicates that Amazon EMR adds nodes to a deny list and drains tasks from nodes before terminating the Amazon EC2 instances, regardless of the instance-hour boundary. With either behavior, Amazon EMR removes the least active nodes first and blocks instance termination if it could lead to HDFS corruption. <code>TERMINATE_AT_TASK_COMPLETION</code> is available only in Amazon EMR version 4.1.0 and later, and is the default for versions of Amazon EMR earlier than 5.1.0.',
          ),
        ),
      ]),
      CustomAmiId: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'Available only in Amazon EMR version 5.7.0 and later. The ID of a custom Amazon EBS-backed Linux AMI if the cluster uses a custom AMI.',
          ),
        ),
      ]),
      EbsRootVolumeSize: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The size, in GiB, of the Amazon EBS root device volume of the Linux AMI that is used for each EC2 instance. Available in Amazon EMR version 4.x and later.',
          ),
        ),
      ]),
      RepoUpgradeOnBoot: v.intersect([
        RepoUpgradeOnBootSchema,
        v.pipe(
          v.any(),
          v.description(
            'Applies only when <code>CustomAmiID</code> is used. Specifies the type of updates that are applied from the Amazon Linux AMI package repositories when an instance boots using the AMI.',
          ),
        ),
      ]),
      KerberosAttributes: v.intersect([
        KerberosAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Attributes for Kerberos configuration when Kerberos authentication is enabled using a security configuration. For more information see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-kerberos.html">Use Kerberos Authentication</a> in the <i>Amazon EMR Management Guide</i>.',
          ),
        ),
      ]),
      ClusterArn: v.intersect([
        ArnTypeSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name of the cluster.')),
      ]),
      OutpostArn: v.intersect([
        OptionalArnTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon Resource Name (ARN) of the Outpost where the cluster is launched. ',
          ),
        ),
      ]),
      StepConcurrencyLevel: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the number of steps that can be executed concurrently.'),
        ),
      ]),
      PlacementGroups: v.intersect([
        PlacementGroupConfigListSchema,
        v.pipe(v.any(), v.description('Placement group configured for an Amazon EMR cluster.')),
      ]),
      OSReleaseLabel: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Linux release specified in a cluster launch RunJobFlow request. If no Amazon Linux release was specified, the default Amazon Linux release is shown in the response.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The detailed description of the cluster.'),
)

export type Cluster = v.InferOutput<typeof ClusterSchema>

export const DescribeClusterOutputSchema = v.pipe(
  v.partial(
    v.object({
      Cluster: v.intersect([
        ClusterSchema,
        v.pipe(
          v.any(),
          v.description('This output contains the details for the requested cluster.'),
        ),
      ]),
    }),
  ),
  v.description('This output contains the description of the cluster.'),
)

export type DescribeClusterOutput = v.InferOutput<typeof DescribeClusterOutputSchema>

export const DescribeClusterInputSchema = v.pipe(
  v.object({
    ClusterId: v.intersect([
      ClusterIdSchema,
      v.pipe(v.any(), v.description('The identifier of the cluster to describe.')),
    ]),
  }),
  v.description('This input determines which cluster to describe.'),
)

export type DescribeClusterInput = v.InferOutput<typeof DescribeClusterInputSchema>

export const JobFlowExecutionStateSchema = v.pipe(
  v.picklist([
    'STARTING',
    'BOOTSTRAPPING',
    'RUNNING',
    'WAITING',
    'SHUTTING_DOWN',
    'TERMINATED',
    'COMPLETED',
    'FAILED',
  ]),
  v.description('The type of instance.'),
)

export type JobFlowExecutionState = v.InferOutput<typeof JobFlowExecutionStateSchema>

export const JobFlowExecutionStatusDetailSchema = v.pipe(
  v.object({
    State: v.intersect([
      JobFlowExecutionStateSchema,
      v.pipe(v.any(), v.description('The state of the job flow.')),
    ]),
    CreationDateTime: v.intersect([
      DateSchema,
      v.pipe(v.any(), v.description('The creation date and time of the job flow.')),
    ]),
    StartDateTime: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The start date and time of the job flow.')),
      ]),
    ),
    ReadyDateTime: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time when the job flow was ready to start running bootstrap actions.',
          ),
        ),
      ]),
    ),
    EndDateTime: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The completion date and time of the job flow.')),
      ]),
    ),
    LastStateChangeReason: v.optional(
      v.intersect([
        XmlStringSchema,
        v.pipe(v.any(), v.description('Description of the job flow last changed state.')),
      ]),
    ),
  }),
  v.description('Describes the status of the cluster (job flow).'),
)

export type JobFlowExecutionStatusDetail = v.InferOutput<typeof JobFlowExecutionStatusDetailSchema>

export const InstanceGroupStateSchema = v.picklist([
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
])

export type InstanceGroupState = v.InferOutput<typeof InstanceGroupStateSchema>

export const InstanceGroupDetailSchema = v.pipe(
  v.object({
    InstanceGroupId: v.optional(
      v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(v.any(), v.description('Unique identifier for the instance group.')),
      ]),
    ),
    Name: v.optional(
      v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(v.any(), v.description('Friendly name for the instance group.')),
      ]),
    ),
    Market: v.intersect([
      MarketTypeSchema,
      v.pipe(
        v.any(),
        v.description('Market type of the EC2 instances used to create a cluster node.'),
      ),
    ]),
    InstanceRole: v.intersect([
      InstanceRoleTypeSchema,
      v.pipe(v.any(), v.description('Instance group role in the cluster')),
    ]),
    BidPrice: v.optional(
      v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, indicates that the instance group uses Spot Instances. This is the maximum price you are willing to pay for Spot Instances. Specify <code>OnDemandPrice</code> to set the amount equal to the On-Demand price, or specify an amount in USD.',
          ),
        ),
      ]),
    ),
    InstanceType: v.intersect([
      InstanceTypeSchema,
      v.pipe(v.any(), v.description('EC2 instance type.')),
    ]),
    InstanceRequestCount: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('Target number of instances to run in the instance group.')),
    ]),
    InstanceRunningCount: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('Actual count of running instances.')),
    ]),
    State: v.intersect([
      InstanceGroupStateSchema,
      v.pipe(
        v.any(),
        v.description(
          'State of instance group. The following values are no longer supported: STARTING, TERMINATED, and FAILED.',
        ),
      ),
    ]),
    LastStateChangeReason: v.optional(
      v.intersect([
        XmlStringSchema,
        v.pipe(v.any(), v.description('Details regarding the state of the instance group.')),
      ]),
    ),
    CreationDateTime: v.intersect([
      DateSchema,
      v.pipe(v.any(), v.description('The date/time the instance group was created.')),
    ]),
    StartDateTime: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date/time the instance group was started.')),
      ]),
    ),
    ReadyDateTime: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description('The date/time the instance group was available to the cluster.'),
        ),
      ]),
    ),
    EndDateTime: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date/time the instance group was terminated.')),
      ]),
    ),
    CustomAmiId: v.optional(
      v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description('The custom AMI ID to use for the provisioned instance group.'),
        ),
      ]),
    ),
  }),
  v.description('Detailed information about an instance group.'),
)

export type InstanceGroupDetail = v.InferOutput<typeof InstanceGroupDetailSchema>

export const InstanceGroupDetailListSchema = v.array(InstanceGroupDetailSchema)

export type InstanceGroupDetailList = v.InferOutput<typeof InstanceGroupDetailListSchema>

export const PlacementTypeSchema = v.pipe(
  v.partial(
    v.object({
      AvailabilityZone: v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon EC2 Availability Zone for the cluster. <code>AvailabilityZone</code> is used for uniform instance groups, while <code>AvailabilityZones</code> (plural) is used for instance fleets.',
          ),
        ),
      ]),
      AvailabilityZones: v.intersect([
        XmlStringMaxLen256ListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When multiple Availability Zones are specified, Amazon EMR evaluates them and launches instances in the optimal Availability Zone. <code>AvailabilityZones</code> is used for instance fleets, while <code>AvailabilityZone</code> (singular) is used for uniform instance groups.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The Amazon EC2 Availability Zone configuration of the cluster (job flow).'),
)

export type PlacementType = v.InferOutput<typeof PlacementTypeSchema>

export const JobFlowInstancesDetailSchema = v.pipe(
  v.object({
    MasterInstanceType: v.intersect([
      InstanceTypeSchema,
      v.pipe(v.any(), v.description('The Amazon EC2 master node instance type.')),
    ]),
    MasterPublicDnsName: v.optional(
      v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The DNS name of the master node. If the cluster is on a private subnet, this is the private DNS name. On a public subnet, this is the public DNS name.',
          ),
        ),
      ]),
    ),
    MasterInstanceId: v.optional(
      v.intersect([
        XmlStringSchema,
        v.pipe(v.any(), v.description('The Amazon EC2 instance identifier of the master node.')),
      ]),
    ),
    SlaveInstanceType: v.intersect([
      InstanceTypeSchema,
      v.pipe(v.any(), v.description('The Amazon EC2 core and task node instance type.')),
    ]),
    InstanceCount: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of Amazon EC2 instances in the cluster. If the value is 1, the same instance serves as both the master and core and task node. If the value is greater than 1, one instance is the master node and all others are core and task nodes.',
        ),
      ),
    ]),
    InstanceGroups: v.optional(
      v.intersect([
        InstanceGroupDetailListSchema,
        v.pipe(v.any(), v.description('Details about the instance groups in a cluster.')),
      ]),
    ),
    NormalizedInstanceHours: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'An approximation of the cost of the cluster, represented in m1.small/hours. This value is increased one time for every hour that an m1.small instance runs. Larger instances are weighted more heavily, so an Amazon EC2 instance that is roughly four times more expensive would result in the normalized instance hours being increased incrementally four times. This result is only an approximation and does not reflect the actual billing rate.',
          ),
        ),
      ]),
    ),
    Ec2KeyName: v.optional(
      v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The name of an Amazon EC2 key pair that can be used to connect to the master node using SSH.',
          ),
        ),
      ]),
    ),
    Ec2SubnetId: v.optional(
      v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'For clusters launched within Amazon Virtual Private Cloud, this is the identifier of the subnet where the cluster was launched.',
          ),
        ),
      ]),
    ),
    Placement: v.optional(
      v.intersect([
        PlacementTypeSchema,
        v.pipe(v.any(), v.description('The Amazon EC2 Availability Zone for the cluster.')),
      ]),
    ),
    KeepJobFlowAliveWhenNoSteps: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the cluster should remain available after completing all steps.',
          ),
        ),
      ]),
    ),
    TerminationProtected: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the Amazon EC2 instances in the cluster are protected from termination by API calls, user intervention, or in the event of a job-flow error.',
          ),
        ),
      ]),
    ),
    HadoopVersion: v.optional(
      v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(v.any(), v.description('The Hadoop version for the cluster.')),
      ]),
    ),
  }),
  v.description('Specify the type of Amazon EC2 instances that the cluster (job flow) runs on.'),
)

export type JobFlowInstancesDetail = v.InferOutput<typeof JobFlowInstancesDetailSchema>

export const StepExecutionStateSchema = v.picklist([
  'PENDING',
  'RUNNING',
  'CONTINUE',
  'COMPLETED',
  'CANCELLED',
  'FAILED',
  'INTERRUPTED',
])

export type StepExecutionState = v.InferOutput<typeof StepExecutionStateSchema>

export const StepExecutionStatusDetailSchema = v.pipe(
  v.object({
    State: v.intersect([
      StepExecutionStateSchema,
      v.pipe(v.any(), v.description('The state of the step.')),
    ]),
    CreationDateTime: v.intersect([
      DateSchema,
      v.pipe(v.any(), v.description('The creation date and time of the step.')),
    ]),
    StartDateTime: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The start date and time of the step.')),
      ]),
    ),
    EndDateTime: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The completion date and time of the step.')),
      ]),
    ),
    LastStateChangeReason: v.optional(
      v.intersect([
        XmlStringSchema,
        v.pipe(v.any(), v.description("A description of the step's current state.")),
      ]),
    ),
  }),
  v.description('The execution state of a step.'),
)

export type StepExecutionStatusDetail = v.InferOutput<typeof StepExecutionStatusDetailSchema>

export const StepDetailSchema = v.pipe(
  v.object({
    StepConfig: v.intersect([
      StepConfigSchema,
      v.pipe(v.any(), v.description('The step configuration.')),
    ]),
    ExecutionStatusDetail: v.intersect([
      StepExecutionStatusDetailSchema,
      v.pipe(v.any(), v.description('The description of the step status.')),
    ]),
  }),
  v.description('Combines the execution state and configuration of a step.'),
)

export type StepDetail = v.InferOutput<typeof StepDetailSchema>

export const StepDetailListSchema = v.array(StepDetailSchema)

export type StepDetailList = v.InferOutput<typeof StepDetailListSchema>

export const ScriptBootstrapActionConfigSchema = v.pipe(
  v.object({
    Path: v.intersect([
      XmlStringSchema,
      v.pipe(
        v.any(),
        v.description('Location in Amazon S3 of the script to run during a bootstrap action.'),
      ),
    ]),
    Args: v.optional(
      v.intersect([
        XmlStringListSchema,
        v.pipe(
          v.any(),
          v.description('A list of command line arguments to pass to the bootstrap action script.'),
        ),
      ]),
    ),
  }),
  v.description('Configuration of the script to run during a bootstrap action.'),
)

export type ScriptBootstrapActionConfig = v.InferOutput<typeof ScriptBootstrapActionConfigSchema>

export const BootstrapActionConfigSchema = v.pipe(
  v.object({
    Name: v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(v.any(), v.description('The name of the bootstrap action.')),
    ]),
    ScriptBootstrapAction: v.intersect([
      ScriptBootstrapActionConfigSchema,
      v.pipe(v.any(), v.description('The script run by the bootstrap action.')),
    ]),
  }),
  v.description('Configuration of a bootstrap action.'),
)

export type BootstrapActionConfig = v.InferOutput<typeof BootstrapActionConfigSchema>

export const BootstrapActionDetailSchema = v.pipe(
  v.partial(
    v.object({
      BootstrapActionConfig: v.intersect([
        BootstrapActionConfigSchema,
        v.pipe(v.any(), v.description('A description of the bootstrap action.')),
      ]),
    }),
  ),
  v.description('Reports the configuration of a bootstrap action in a cluster (job flow).'),
)

export type BootstrapActionDetail = v.InferOutput<typeof BootstrapActionDetailSchema>

export const BootstrapActionDetailListSchema = v.array(BootstrapActionDetailSchema)

export type BootstrapActionDetailList = v.InferOutput<typeof BootstrapActionDetailListSchema>

export const SupportedProductsListSchema = v.array(XmlStringMaxLen256Schema)

export type SupportedProductsList = v.InferOutput<typeof SupportedProductsListSchema>

export const JobFlowDetailSchema = v.pipe(
  v.object({
    JobFlowId: v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(v.any(), v.description('The job flow identifier.')),
    ]),
    Name: v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(v.any(), v.description('The name of the job flow.')),
    ]),
    LogUri: v.optional(
      v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description('The location in Amazon S3 where log files for the job are stored.'),
        ),
      ]),
    ),
    LogEncryptionKmsKeyId: v.optional(
      v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The KMS key used for encrypting log files. This attribute is only available with EMR version 5.30.0 and later, excluding EMR 6.0.0.',
          ),
        ),
      ]),
    ),
    AmiVersion: v.optional(
      v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'Applies only to Amazon EMR AMI versions 3.x and 2.x. For Amazon EMR releases 4.0 and later, <code>ReleaseLabel</code> is used. To specify a custom AMI, use <code>CustomAmiID</code>.',
          ),
        ),
      ]),
    ),
    ExecutionStatusDetail: v.intersect([
      JobFlowExecutionStatusDetailSchema,
      v.pipe(v.any(), v.description('Describes the execution status of the job flow.')),
    ]),
    Instances: v.intersect([
      JobFlowInstancesDetailSchema,
      v.pipe(v.any(), v.description('Describes the Amazon EC2 instances of the job flow.')),
    ]),
    Steps: v.optional(
      v.intersect([
        StepDetailListSchema,
        v.pipe(v.any(), v.description('A list of steps run by the job flow.')),
      ]),
    ),
    BootstrapActions: v.optional(
      v.intersect([
        BootstrapActionDetailListSchema,
        v.pipe(v.any(), v.description('A list of the bootstrap actions run by the job flow.')),
      ]),
    ),
    SupportedProducts: v.optional(
      v.intersect([
        SupportedProductsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of strings set by third-party software when the job flow is launched. If you are not using third-party software to manage the job flow, this value is empty.',
          ),
        ),
      ]),
    ),
    VisibleToAllUsers: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether the cluster is visible to IAM principals in the Amazon Web Services account associated with the cluster. When <code>true</code>, IAM principals in the Amazon Web Services account can perform EMR cluster actions that their IAM policies allow. When <code>false</code>, only the IAM principal that created the cluster and the Amazon Web Services account root user can perform EMR actions, regardless of IAM permissions policies attached to other IAM principals.</p> <p>The default value is <code>true</code> if a value is not provided when creating a cluster using the EMR API <a>RunJobFlow</a> command, the CLI <a href="https://docs.aws.amazon.com/cli/latest/reference/emr/create-cluster.html">create-cluster</a> command, or the Amazon Web Services Management Console.</p>',
          ),
        ),
      ]),
    ),
    JobFlowRole: v.optional(
      v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IAM role that was specified when the job flow was launched. The EC2 instances of the job flow assume this role.',
          ),
        ),
      ]),
    ),
    ServiceRole: v.optional(
      v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IAM role that is assumed by the Amazon EMR service to access Amazon Web Services resources on your behalf.',
          ),
        ),
      ]),
    ),
    AutoScalingRole: v.optional(
      v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An IAM role for automatic scaling policies. The default role is <code>EMR_AutoScaling_DefaultRole</code>. The IAM role provides a way for the automatic scaling feature to get the required permissions it needs to launch and terminate EC2 instances in an instance group.',
          ),
        ),
      ]),
    ),
    ScaleDownBehavior: v.optional(
      v.intersect([
        ScaleDownBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The way that individual Amazon EC2 instances terminate when an automatic scale-in activity occurs or an instance group is resized. <code>TERMINATE_AT_INSTANCE_HOUR</code> indicates that Amazon EMR terminates nodes at the instance-hour boundary, regardless of when the request to terminate the instance was submitted. This option is only available with Amazon EMR 5.1.0 and later and is the default for clusters created using that version. <code>TERMINATE_AT_TASK_COMPLETION</code> indicates that Amazon EMR adds nodes to a deny list and drains tasks from nodes before terminating the Amazon EC2 instances, regardless of the instance-hour boundary. With either behavior, Amazon EMR removes the least active nodes first and blocks instance termination if it could lead to HDFS corruption. <code>TERMINATE_AT_TASK_COMPLETION</code> available only in Amazon EMR version 4.1.0 and later, and is the default for versions of Amazon EMR earlier than 5.1.0.',
          ),
        ),
      ]),
    ),
  }),
  v.description('A description of a cluster (job flow).'),
)

export type JobFlowDetail = v.InferOutput<typeof JobFlowDetailSchema>

export const JobFlowDetailListSchema = v.array(JobFlowDetailSchema)

export type JobFlowDetailList = v.InferOutput<typeof JobFlowDetailListSchema>

export const DescribeJobFlowsOutputSchema = v.pipe(
  v.partial(
    v.object({
      JobFlows: v.intersect([
        JobFlowDetailListSchema,
        v.pipe(v.any(), v.description('A list of job flows matching the parameters supplied.')),
      ]),
    }),
  ),
  v.description(' The output for the <a>DescribeJobFlows</a> operation. '),
)

export type DescribeJobFlowsOutput = v.InferOutput<typeof DescribeJobFlowsOutputSchema>

export const JobFlowExecutionStateListSchema = v.array(JobFlowExecutionStateSchema)

export type JobFlowExecutionStateList = v.InferOutput<typeof JobFlowExecutionStateListSchema>

export const DescribeJobFlowsInputSchema = v.pipe(
  v.partial(
    v.object({
      CreatedAfter: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('Return only job flows created after this date and time.')),
      ]),
      CreatedBefore: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('Return only job flows created before this date and time.')),
      ]),
      JobFlowIds: v.intersect([
        XmlStringListSchema,
        v.pipe(
          v.any(),
          v.description('Return only job flows whose job flow ID is contained in this list.'),
        ),
      ]),
      JobFlowStates: v.intersect([
        JobFlowExecutionStateListSchema,
        v.pipe(
          v.any(),
          v.description('Return only job flows whose state is contained in this list.'),
        ),
      ]),
    }),
  ),
  v.description(' The input for the <a>DescribeJobFlows</a> operation. '),
)

export type DescribeJobFlowsInput = v.InferOutput<typeof DescribeJobFlowsInputSchema>

export const ExecutionEngineTypeSchema = v.literal('EMR')

export type ExecutionEngineType = v.InferOutput<typeof ExecutionEngineTypeSchema>

export const ExecutionEngineConfigSchema = v.pipe(
  v.object({
    Id: v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of the execution engine. For an EMR cluster, this is the cluster ID.',
        ),
      ),
    ]),
    Type: v.optional(
      v.intersect([
        ExecutionEngineTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of execution engine. A value of <code>EMR</code> specifies an EMR cluster.',
          ),
        ),
      ]),
    ),
    MasterInstanceSecurityGroupId: v.optional(
      v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'An optional unique ID of an EC2 security group to associate with the master instance of the EMR cluster for this notebook execution. For more information see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-managed-notebooks-security-groups.html">Specifying EC2 Security Groups for EMR Notebooks</a> in the <i>EMR Management Guide</i>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Specifies the execution engine (cluster) to run the notebook and perform the notebook execution, for example, an EMR cluster.',
  ),
)

export type ExecutionEngineConfig = v.InferOutput<typeof ExecutionEngineConfigSchema>

export const NotebookExecutionStatusSchema = v.picklist([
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
])

export type NotebookExecutionStatus = v.InferOutput<typeof NotebookExecutionStatusSchema>

export const NotebookExecutionSchema = v.pipe(
  v.partial(
    v.object({
      NotebookExecutionId: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(v.any(), v.description('The unique identifier of a notebook execution.')),
      ]),
      EditorId: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier of the EMR Notebook that is used for the notebook execution.',
          ),
        ),
      ]),
      ExecutionEngine: v.intersect([
        ExecutionEngineConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The execution engine, such as an EMR cluster, used to run the EMR notebook and perform the notebook execution.',
          ),
        ),
      ]),
      NotebookExecutionName: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(v.any(), v.description('A name for the notebook execution.')),
      ]),
      NotebookParams: v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Input parameters in JSON format passed to the EMR Notebook at runtime for execution.',
          ),
        ),
      ]),
      Status: v.intersect([
        NotebookExecutionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the notebook execution.</p> <ul> <li> <p> <code>START_PENDING</code> indicates that the cluster has received the execution request but execution has not begun.</p> </li> <li> <p> <code>STARTING</code> indicates that the execution is starting on the cluster.</p> </li> <li> <p> <code>RUNNING</code> indicates that the execution is being processed by the cluster.</p> </li> <li> <p> <code>FINISHING</code> indicates that execution processing is in the final stages.</p> </li> <li> <p> <code>FINISHED</code> indicates that the execution has completed without error.</p> </li> <li> <p> <code>FAILING</code> indicates that the execution is failing and will not finish successfully.</p> </li> <li> <p> <code>FAILED</code> indicates that the execution failed.</p> </li> <li> <p> <code>STOP_PENDING</code> indicates that the cluster has received a <code>StopNotebookExecution</code> request and the stop is pending.</p> </li> <li> <p> <code>STOPPING</code> indicates that the cluster is in the process of stopping the execution as a result of a <code>StopNotebookExecution</code> request.</p> </li> <li> <p> <code>STOPPED</code> indicates that the execution stopped because of a <code>StopNotebookExecution</code> request.</p> </li> </ul>',
          ),
        ),
      ]),
      StartTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The timestamp when notebook execution started.')),
      ]),
      EndTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The timestamp when notebook execution ended.')),
      ]),
      Arn: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the notebook execution.')),
      ]),
      OutputNotebookURI: v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description("The location of the notebook execution's output file in Amazon S3."),
        ),
      ]),
      LastStateChangeReason: v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description('The reason for the latest status change of the notebook execution.'),
        ),
      ]),
      NotebookInstanceSecurityGroupId: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier of the EC2 security group associated with the EMR Notebook instance. For more information see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-managed-notebooks-security-groups.html">Specifying EC2 Security Groups for EMR Notebooks</a> in the <i>EMR Management Guide</i>.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags associated with a notebook execution. Tags are user-defined key-value pairs that consist of a required key string with a maximum of 128 characters and an optional value string with a maximum of 256 characters.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A notebook execution. An execution is a specific instance that an EMR Notebook is run using the <code>StartNotebookExecution</code> action.',
  ),
)

export type NotebookExecution = v.InferOutput<typeof NotebookExecutionSchema>

export const DescribeNotebookExecutionOutputSchema = v.partial(
  v.object({
    NotebookExecution: v.intersect([
      NotebookExecutionSchema,
      v.pipe(v.any(), v.description('Properties of the notebook execution.')),
    ]),
  }),
)

export type DescribeNotebookExecutionOutput = v.InferOutput<
  typeof DescribeNotebookExecutionOutputSchema
>

export const DescribeNotebookExecutionInputSchema = v.object({
  NotebookExecutionId: v.intersect([
    XmlStringMaxLen256Schema,
    v.pipe(v.any(), v.description('The unique identifier of the notebook execution.')),
  ]),
})

export type DescribeNotebookExecutionInput = v.InferOutput<
  typeof DescribeNotebookExecutionInputSchema
>

export const SimplifiedApplicationSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The returned release label application name. For example, <code>hadoop</code>.',
          ),
        ),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The returned release label application version. For example, <code>3.2.1</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The returned release label application names or versions.'),
)

export type SimplifiedApplication = v.InferOutput<typeof SimplifiedApplicationSchema>

export const SimplifiedApplicationListSchema = v.array(SimplifiedApplicationSchema)

export type SimplifiedApplicationList = v.InferOutput<typeof SimplifiedApplicationListSchema>

export const OSReleaseSchema = v.pipe(
  v.partial(
    v.object({
      Label: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Linux release specified for a cluster in the RunJobFlow request. The format is as shown in <a href="https://docs.aws.amazon.com/AL2/latest/relnotes/relnotes-20220218.html"> <i>Amazon Linux 2 Release Notes</i> </a>. For example, 2.0.20220218.1.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The Amazon Linux release specified for a cluster in the RunJobFlow request.'),
)

export type OSRelease = v.InferOutput<typeof OSReleaseSchema>

export const OSReleaseListSchema = v.array(OSReleaseSchema)

export type OSReleaseList = v.InferOutput<typeof OSReleaseListSchema>

export const DescribeReleaseLabelOutputSchema = v.partial(
  v.object({
    ReleaseLabel: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The target release label described in the response.')),
    ]),
    Applications: v.intersect([
      SimplifiedApplicationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of applications available for the target release label. <code>Name</code> is the name of the application. <code>Version</code> is the concise version of the application.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token. Reserved for future use. Currently set to null.'),
      ),
    ]),
    AvailableOSReleases: v.intersect([
      OSReleaseListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of available Amazon Linux release versions for an Amazon EMR release. Contains a Label field that is formatted as shown in <a href="https://docs.aws.amazon.com/AL2/latest/relnotes/relnotes-al2.html"> <i>Amazon Linux 2 Release Notes</i> </a>. For example, <a href="https://docs.aws.amazon.com/AL2/latest/relnotes/relnotes-20220218.html">2.0.20220218.1</a>.',
        ),
      ),
    ]),
  }),
)

export type DescribeReleaseLabelOutput = v.InferOutput<typeof DescribeReleaseLabelOutputSchema>

export const MaxResultsNumberSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type MaxResultsNumber = v.InferOutput<typeof MaxResultsNumberSchema>

export const DescribeReleaseLabelInputSchema = v.partial(
  v.object({
    ReleaseLabel: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The target release label to be described.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token. Reserved for future use. Currently set to null.'),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsNumberSchema,
      v.pipe(v.any(), v.description('Reserved for future use. Currently set to null.')),
    ]),
  }),
)

export type DescribeReleaseLabelInput = v.InferOutput<typeof DescribeReleaseLabelInputSchema>

export const DescribeSecurityConfigurationOutputSchema = v.partial(
  v.object({
    Name: v.intersect([
      XmlStringSchema,
      v.pipe(v.any(), v.description('The name of the security configuration.')),
    ]),
    SecurityConfiguration: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The security configuration details in JSON format.')),
    ]),
    CreationDateTime: v.intersect([
      DateSchema,
      v.pipe(v.any(), v.description('The date and time the security configuration was created')),
    ]),
  }),
)

export type DescribeSecurityConfigurationOutput = v.InferOutput<
  typeof DescribeSecurityConfigurationOutputSchema
>

export const DescribeSecurityConfigurationInputSchema = v.object({
  Name: v.intersect([
    XmlStringSchema,
    v.pipe(v.any(), v.description('The name of the security configuration.')),
  ]),
})

export type DescribeSecurityConfigurationInput = v.InferOutput<
  typeof DescribeSecurityConfigurationInputSchema
>

export const HadoopStepConfigSchema = v.pipe(
  v.partial(
    v.object({
      Jar: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The path to the JAR file that runs during the step.')),
      ]),
      Properties: v.intersect([
        StringMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of Java properties that are set when the step runs. You can use these properties to pass key-value pairs to your main function.',
          ),
        ),
      ]),
      MainClass: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the main class in the specified Java file. If not specified, the JAR file should specify a main class in its manifest file.',
          ),
        ),
      ]),
      Args: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            "The list of command line arguments to pass to the JAR file's main function for execution.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A cluster step consisting of a JAR file whose main function will be executed. The main function submits a job for Hadoop to execute and waits for the job to finish or fail.',
  ),
)

export type HadoopStepConfig = v.InferOutput<typeof HadoopStepConfigSchema>

export const StepStateSchema = v.picklist([
  'PENDING',
  'CANCEL_PENDING',
  'RUNNING',
  'COMPLETED',
  'CANCELLED',
  'FAILED',
  'INTERRUPTED',
])

export type StepState = v.InferOutput<typeof StepStateSchema>

export const StepStateChangeReasonCodeSchema = v.literal('NONE')

export type StepStateChangeReasonCode = v.InferOutput<typeof StepStateChangeReasonCodeSchema>

export const StepStateChangeReasonSchema = v.pipe(
  v.partial(
    v.object({
      Code: v.intersect([
        StepStateChangeReasonCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The programmable code for the state change reason. Note: Currently, the service provides no code for the state change.',
          ),
        ),
      ]),
      Message: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The descriptive message for the state change reason.')),
      ]),
    }),
  ),
  v.description('The details of the step state change reason.'),
)

export type StepStateChangeReason = v.InferOutput<typeof StepStateChangeReasonSchema>

export const FailureDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Reason: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reason for the step failure. In the case where the service cannot successfully determine the root cause of the failure, it returns "Unknown Error" as a reason.',
          ),
        ),
      ]),
      Message: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The descriptive message including the error the Amazon EMR service has identified as the cause of step failure. This is text from an error log that describes the root cause of the failure.',
          ),
        ),
      ]),
      LogFile: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The path to the log file where the step failure root cause was originally recorded.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The details of the step failure. The service attempts to detect the root cause for many common failures.',
  ),
)

export type FailureDetails = v.InferOutput<typeof FailureDetailsSchema>

export const StepTimelineSchema = v.pipe(
  v.partial(
    v.object({
      CreationDateTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time when the cluster step was created.')),
      ]),
      StartDateTime: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the cluster step execution started.'),
        ),
      ]),
      EndDateTime: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the cluster step execution completed or failed.'),
        ),
      ]),
    }),
  ),
  v.description('The timeline of the cluster step lifecycle.'),
)

export type StepTimeline = v.InferOutput<typeof StepTimelineSchema>

export const StepStatusSchema = v.pipe(
  v.partial(
    v.object({
      State: v.intersect([
        StepStateSchema,
        v.pipe(v.any(), v.description('The execution state of the cluster step.')),
      ]),
      StateChangeReason: v.intersect([
        StepStateChangeReasonSchema,
        v.pipe(v.any(), v.description('The reason for the step execution status change.')),
      ]),
      FailureDetails: v.intersect([
        FailureDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The details for the step failure including reason, message, and log file path where the root cause was identified.',
          ),
        ),
      ]),
      Timeline: v.intersect([
        StepTimelineSchema,
        v.pipe(v.any(), v.description('The timeline of the cluster step status over time.')),
      ]),
    }),
  ),
  v.description('The execution status details of the cluster step.'),
)

export type StepStatus = v.InferOutput<typeof StepStatusSchema>

export const StepSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        StepIdSchema,
        v.pipe(v.any(), v.description('The identifier of the cluster step.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the cluster step.')),
      ]),
      Config: v.intersect([
        HadoopStepConfigSchema,
        v.pipe(v.any(), v.description('The Hadoop job configuration of the cluster step.')),
      ]),
      ActionOnFailure: v.intersect([
        ActionOnFailureSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The action to take when the cluster step fails. Possible values are <code>TERMINATE_CLUSTER</code>, <code>CANCEL_AND_WAIT</code>, and <code>CONTINUE</code>. <code>TERMINATE_JOB_FLOW</code> is provided for backward compatibility. We recommend using <code>TERMINATE_CLUSTER</code> instead.</p> <p>If a cluster's <code>StepConcurrencyLevel</code> is greater than <code>1</code>, do not use <code>AddJobFlowSteps</code> to submit a step with this parameter set to <code>CANCEL_AND_WAIT</code> or <code>TERMINATE_CLUSTER</code>. The step is not submitted and the action fails with a message that the <code>ActionOnFailure</code> setting is not valid.</p> <p>If you change a cluster's <code>StepConcurrencyLevel</code> to be greater than 1 while a step is running, the <code>ActionOnFailure</code> parameter may not behave as you expect. In this case, for a step that fails with this parameter set to <code>CANCEL_AND_WAIT</code>, pending steps and the running step are not canceled; for a step that fails with this parameter set to <code>TERMINATE_CLUSTER</code>, the cluster does not terminate.</p>",
          ),
        ),
      ]),
      Status: v.intersect([
        StepStatusSchema,
        v.pipe(v.any(), v.description('The current execution status details of the cluster step.')),
      ]),
      ExecutionRoleArn: v.intersect([
        OptionalArnTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the runtime role for a step on the cluster. The runtime role can be a cross-account IAM role. The runtime role ARN is a combination of account ID, role name, and role type using the following format: <code>arn:partition:service:region:account:resource</code>. </p> <p>For example, <code>arn:aws:iam::1234567890:role/ReadOnly</code> is a correctly formatted runtime role ARN.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('This represents a step in a cluster.'),
)

export type Step = v.InferOutput<typeof StepSchema>

export const DescribeStepOutputSchema = v.pipe(
  v.partial(
    v.object({
      Step: v.intersect([
        StepSchema,
        v.pipe(v.any(), v.description('The step details for the requested step identifier.')),
      ]),
    }),
  ),
  v.description('This output contains the description of the cluster step.'),
)

export type DescribeStepOutput = v.InferOutput<typeof DescribeStepOutputSchema>

export const DescribeStepInputSchema = v.pipe(
  v.object({
    ClusterId: v.intersect([
      ClusterIdSchema,
      v.pipe(v.any(), v.description('The identifier of the cluster with steps to describe.')),
    ]),
    StepId: v.intersect([
      StepIdSchema,
      v.pipe(v.any(), v.description('The identifier of the step to describe.')),
    ]),
  }),
  v.description('This input determines which step to describe.'),
)

export type DescribeStepInput = v.InferOutput<typeof DescribeStepInputSchema>

export const StudioSchema = v.pipe(
  v.partial(
    v.object({
      StudioId: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(v.any(), v.description('The ID of the Amazon EMR Studio.')),
      ]),
      StudioArn: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the Amazon EMR Studio.')),
      ]),
      Name: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(v.any(), v.description('The name of the Amazon EMR Studio.')),
      ]),
      Description: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(v.any(), v.description('The detailed description of the Amazon EMR Studio.')),
      ]),
      AuthMode: v.intersect([
        AuthModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the Amazon EMR Studio authenticates users using IAM or IAM Identity Center.',
          ),
        ),
      ]),
      VpcId: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(v.any(), v.description('The ID of the VPC associated with the Amazon EMR Studio.')),
      ]),
      SubnetIds: v.intersect([
        SubnetIdListSchema,
        v.pipe(
          v.any(),
          v.description('The list of IDs of the subnets associated with the Amazon EMR Studio.'),
        ),
      ]),
      ServiceRole: v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the IAM role assumed by the Amazon EMR Studio.'),
        ),
      ]),
      UserRole: v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the IAM role assumed by users logged in to the Amazon EMR Studio. A Studio only requires a <code>UserRole</code> when you use IAM authentication.',
          ),
        ),
      ]),
      WorkspaceSecurityGroupId: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Workspace security group associated with the Amazon EMR Studio. The Workspace security group allows outbound network traffic to resources in the Engine security group and to the internet.',
          ),
        ),
      ]),
      EngineSecurityGroupId: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Engine security group associated with the Amazon EMR Studio. The Engine security group allows inbound network traffic from resources in the Workspace security group.',
          ),
        ),
      ]),
      Url: v.intersect([
        XmlStringSchema,
        v.pipe(v.any(), v.description('The unique access URL of the Amazon EMR Studio.')),
      ]),
      CreationTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The time the Amazon EMR Studio was created.')),
      ]),
      DefaultS3Location: v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon S3 location to back up Amazon EMR Studio Workspaces and notebook files.',
          ),
        ),
      ]),
      IdpAuthUrl: v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Your identity provider's authentication endpoint. Amazon EMR Studio redirects federated users to this endpoint for authentication when logging in to a Studio with the Studio URL.",
          ),
        ),
      ]),
      IdpRelayStateParameterName: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description("The name of your identity provider's <code>RelayState</code> parameter."),
        ),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('A list of tags associated with the Amazon EMR Studio.')),
      ]),
    }),
  ),
  v.description('Details for an Amazon EMR Studio including ID, creation time, name, and so on.'),
)

export type Studio = v.InferOutput<typeof StudioSchema>

export const DescribeStudioOutputSchema = v.partial(
  v.object({
    Studio: v.intersect([
      StudioSchema,
      v.pipe(v.any(), v.description('The Amazon EMR Studio details.')),
    ]),
  }),
)

export type DescribeStudioOutput = v.InferOutput<typeof DescribeStudioOutputSchema>

export const DescribeStudioInputSchema = v.object({
  StudioId: v.intersect([
    XmlStringMaxLen256Schema,
    v.pipe(v.any(), v.description('The Amazon EMR Studio ID.')),
  ]),
})

export type DescribeStudioInput = v.InferOutput<typeof DescribeStudioInputSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const AutoTerminationPolicySchema = v.pipe(
  v.partial(
    v.object({
      IdleTimeout: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the amount of idle time in seconds after which the cluster automatically terminates. You can specify a minimum of 60 seconds and a maximum of 604800 seconds (seven days).',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An auto-termination policy for an Amazon EMR cluster. An auto-termination policy defines the amount of idle time in seconds after which a cluster automatically terminates. For alternative cluster termination options, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-termination.html">Control cluster termination</a>.',
  ),
)

export type AutoTerminationPolicy = v.InferOutput<typeof AutoTerminationPolicySchema>

export const GetAutoTerminationPolicyOutputSchema = v.partial(
  v.object({
    AutoTerminationPolicy: v.intersect([
      AutoTerminationPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the auto-termination policy that is attached to an Amazon EMR cluster. ',
        ),
      ),
    ]),
  }),
)

export type GetAutoTerminationPolicyOutput = v.InferOutput<
  typeof GetAutoTerminationPolicyOutputSchema
>

export const GetAutoTerminationPolicyInputSchema = v.object({
  ClusterId: v.intersect([
    ClusterIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the ID of the Amazon EMR cluster for which the auto-termination policy will be fetched.',
      ),
    ),
  ]),
})

export type GetAutoTerminationPolicyInput = v.InferOutput<
  typeof GetAutoTerminationPolicyInputSchema
>

export const PortSchema = v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(65535))

export type Port = v.InferOutput<typeof PortSchema>

export const PortRangeSchema = v.pipe(
  v.object({
    MinRange: v.intersect([
      PortSchema,
      v.pipe(
        v.any(),
        v.description('The smallest port number in a specified range of port numbers.'),
      ),
    ]),
    MaxRange: v.optional(
      v.intersect([
        PortSchema,
        v.pipe(
          v.any(),
          v.description('The smallest port number in a specified range of port numbers.'),
        ),
      ]),
    ),
  }),
  v.description(
    'A list of port ranges that are permitted to allow inbound traffic from all public IP addresses. To specify a single port, use the same value for <code>MinRange</code> and <code>MaxRange</code>.',
  ),
)

export type PortRange = v.InferOutput<typeof PortRangeSchema>

export const PortRangesSchema = v.array(PortRangeSchema)

export type PortRanges = v.InferOutput<typeof PortRangesSchema>

export const BlockPublicAccessConfigurationSchema = v.pipe(
  v.object({
    BlockPublicSecurityGroupRules: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether Amazon EMR block public access is enabled (<code>true</code>) or disabled (<code>false</code>). By default, the value is <code>false</code> for accounts that have created EMR clusters before July 2019. For accounts created after this, the default is <code>true</code>.',
        ),
      ),
    ]),
    PermittedPublicSecurityGroupRuleRanges: v.optional(
      v.intersect([
        PortRangesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies ports and port ranges that are permitted to have security group rules that allow inbound traffic from all public sources. For example, if Port 23 (Telnet) is specified for <code>PermittedPublicSecurityGroupRuleRanges</code>, Amazon EMR allows cluster creation if a security group associated with the cluster has a rule that allows inbound traffic on Port 23 from IPv4 0.0.0.0/0 or IPv6 port ::/0 as the source.</p> <p>By default, Port 22, which is used for SSH access to the cluster EC2 instances, is in the list of <code>PermittedPublicSecurityGroupRuleRanges</code>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    "A configuration for Amazon EMR block public access. When <code>BlockPublicSecurityGroupRules</code> is set to <code>true</code>, Amazon EMR prevents cluster creation if one of the cluster's security groups has a rule that allows inbound traffic from 0.0.0.0/0 or ::/0 on a port, unless the port is specified as an exception using <code>PermittedPublicSecurityGroupRuleRanges</code>.",
  ),
)

export type BlockPublicAccessConfiguration = v.InferOutput<
  typeof BlockPublicAccessConfigurationSchema
>

export const BlockPublicAccessConfigurationMetadataSchema = v.pipe(
  v.object({
    CreationDateTime: v.intersect([
      DateSchema,
      v.pipe(v.any(), v.description('The date and time that the configuration was created.')),
    ]),
    CreatedByArn: v.intersect([
      ArnTypeSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name that created or last modified the configuration.'),
      ),
    ]),
  }),
  v.description(
    'Properties that describe the Amazon Web Services principal that created the <code>BlockPublicAccessConfiguration</code> using the <code>PutBlockPublicAccessConfiguration</code> action as well as the date and time that the configuration was created. Each time a configuration for block public access is updated, Amazon EMR updates this metadata.',
  ),
)

export type BlockPublicAccessConfigurationMetadata = v.InferOutput<
  typeof BlockPublicAccessConfigurationMetadataSchema
>

export const GetBlockPublicAccessConfigurationOutputSchema = v.object({
  BlockPublicAccessConfiguration: v.intersect([
    BlockPublicAccessConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A configuration for Amazon EMR block public access. The configuration applies to all clusters created in your account for the current Region. The configuration specifies whether block public access is enabled. If block public access is enabled, security groups associated with the cluster cannot have rules that allow inbound traffic from 0.0.0.0/0 or ::/0 on a port, unless the port is specified as an exception using <code>PermittedPublicSecurityGroupRuleRanges</code> in the <code>BlockPublicAccessConfiguration</code>. By default, Port 22 (SSH) is an exception, and public access is allowed on this port. You can change this by updating the block public access configuration to remove the exception.</p> <note> <p>For accounts that created clusters in a Region before November 25, 2019, block public access is disabled by default in that Region. To use this feature, you must manually enable and configure it. For accounts that did not create an EMR cluster in a Region before this date, block public access is enabled by default in that Region.</p> </note>',
      ),
    ),
  ]),
  BlockPublicAccessConfigurationMetadata: v.intersect([
    BlockPublicAccessConfigurationMetadataSchema,
    v.pipe(
      v.any(),
      v.description(
        'Properties that describe the Amazon Web Services principal that created the <code>BlockPublicAccessConfiguration</code> using the <code>PutBlockPublicAccessConfiguration</code> action as well as the date and time that the configuration was created. Each time a configuration for block public access is updated, Amazon EMR updates this metadata.',
      ),
    ),
  ]),
})

export type GetBlockPublicAccessConfigurationOutput = v.InferOutput<
  typeof GetBlockPublicAccessConfigurationOutputSchema
>

export const GetBlockPublicAccessConfigurationInputSchema = v.partial(v.object({}))

export type GetBlockPublicAccessConfigurationInput = v.InferOutput<
  typeof GetBlockPublicAccessConfigurationInputSchema
>

export const UsernamePasswordSchema = v.pipe(
  v.partial(
    v.object({
      Username: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The username associated with the temporary credentials that you use to connect to cluster endpoints.',
          ),
        ),
      ]),
      Password: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The password associated with the temporary credentials that you use to connect to cluster endpoints.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The username and password that you use to connect to cluster endpoints.'),
)

export type UsernamePassword = v.InferOutput<typeof UsernamePasswordSchema>

export const CredentialsSchema = v.pipe(
  v.partial(
    v.object({
      UsernamePassword: v.intersect([
        UsernamePasswordSchema,
        v.pipe(
          v.any(),
          v.description('The username and password that you use to connect to cluster endpoints.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The credentials that you can use to connect to cluster endpoints. Credentials consist of a username and a password.',
  ),
)

export type Credentials = v.InferOutput<typeof CredentialsSchema>

export const GetClusterSessionCredentialsOutputSchema = v.partial(
  v.object({
    Credentials: v.intersect([
      CredentialsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The credentials that you can use to connect to cluster endpoints that support username and password authentication.',
        ),
      ),
    ]),
    ExpiresAt: v.intersect([
      DateSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time when the credentials that are returned by the <code>GetClusterSessionCredentials</code> API expire.',
        ),
      ),
    ]),
  }),
)

export type GetClusterSessionCredentialsOutput = v.InferOutput<
  typeof GetClusterSessionCredentialsOutputSchema
>

export const GetClusterSessionCredentialsInputSchema = v.object({
  ClusterId: v.intersect([
    XmlStringMaxLen256Schema,
    v.pipe(v.any(), v.description('The unique identifier of the cluster.')),
  ]),
  ExecutionRoleArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the runtime role for interactive workload submission on the cluster. The runtime role can be a cross-account IAM role. The runtime role ARN is a combination of account ID, role name, and role type using the following format: <code>arn:partition:service:region:account:resource</code>.',
      ),
    ),
  ]),
})

export type GetClusterSessionCredentialsInput = v.InferOutput<
  typeof GetClusterSessionCredentialsInputSchema
>

export const ComputeLimitsUnitTypeSchema = v.picklist(['InstanceFleetUnits', 'Instances', 'VCPU'])

export type ComputeLimitsUnitType = v.InferOutput<typeof ComputeLimitsUnitTypeSchema>

export const ComputeLimitsSchema = v.pipe(
  v.object({
    UnitType: v.intersect([
      ComputeLimitsUnitTypeSchema,
      v.pipe(
        v.any(),
        v.description(' The unit type used for specifying a managed scaling policy. '),
      ),
    ]),
    MinimumCapacityUnits: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The lower boundary of EC2 units. It is measured through vCPU cores or instances for instance groups and measured through units for instance fleets. Managed scaling activities are not allowed beyond this boundary. The limit only applies to the core and task nodes. The master node cannot be scaled after initial configuration. ',
        ),
      ),
    ]),
    MaximumCapacityUnits: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The upper boundary of EC2 units. It is measured through vCPU cores or instances for instance groups and measured through units for instance fleets. Managed scaling activities are not allowed beyond this boundary. The limit only applies to the core and task nodes. The master node cannot be scaled after initial configuration. ',
        ),
      ),
    ]),
    MaximumOnDemandCapacityUnits: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The upper boundary of On-Demand EC2 units. It is measured through vCPU cores or instances for instance groups and measured through units for instance fleets. The On-Demand units are not allowed to scale beyond this boundary. The parameter is used to split capacity allocation between On-Demand and Spot Instances. ',
          ),
        ),
      ]),
    ),
    MaximumCoreCapacityUnits: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The upper boundary of EC2 units for core node type in a cluster. It is measured through vCPU cores or instances for instance groups and measured through units for instance fleets. The core units are not allowed to scale beyond this boundary. The parameter is used to split capacity allocation between core and task nodes. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    ' The EC2 unit limits for a managed scaling policy. The managed scaling activity of a cluster can not be above or below these limits. The limit only applies to the core and task nodes. The master node cannot be scaled after initial configuration. ',
  ),
)

export type ComputeLimits = v.InferOutput<typeof ComputeLimitsSchema>

export const ManagedScalingPolicySchema = v.pipe(
  v.partial(
    v.object({
      ComputeLimits: v.intersect([
        ComputeLimitsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The EC2 unit limits for a managed scaling policy. The managed scaling activity of a cluster is not allowed to go above or below these limits. The limit only applies to the core and task nodes. The master node cannot be scaled after initial configuration.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' Managed scaling policy for an Amazon EMR cluster. The policy specifies the limits for resources that can be added or terminated from a cluster. The policy only applies to the core and task nodes. The master node cannot be scaled after initial configuration. ',
  ),
)

export type ManagedScalingPolicy = v.InferOutput<typeof ManagedScalingPolicySchema>

export const GetManagedScalingPolicyOutputSchema = v.partial(
  v.object({
    ManagedScalingPolicy: v.intersect([
      ManagedScalingPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the managed scaling policy that is attached to an Amazon EMR cluster. ',
        ),
      ),
    ]),
  }),
)

export type GetManagedScalingPolicyOutput = v.InferOutput<
  typeof GetManagedScalingPolicyOutputSchema
>

export const GetManagedScalingPolicyInputSchema = v.object({
  ClusterId: v.intersect([
    ClusterIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the ID of the cluster for which the managed scaling policy will be fetched. ',
      ),
    ),
  ]),
})

export type GetManagedScalingPolicyInput = v.InferOutput<typeof GetManagedScalingPolicyInputSchema>

export const SessionMappingDetailSchema = v.pipe(
  v.partial(
    v.object({
      StudioId: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(v.any(), v.description('The ID of the Amazon EMR Studio.')),
      ]),
      IdentityId: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description('The globally unique identifier (GUID) of the user or group.'),
        ),
      ]),
      IdentityName: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the user or group. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserName">UserName</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-DisplayName">DisplayName</a> in the <i>IAM Identity Center Identity Store API Reference</i>.',
          ),
        ),
      ]),
      IdentityType: v.intersect([
        IdentityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the identity mapped to the Amazon EMR Studio is a user or a group.',
          ),
        ),
      ]),
      SessionPolicyArn: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the session policy associated with the user or group.',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The time the session mapping was created.')),
      ]),
      LastModifiedTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The time the session mapping was last modified.')),
      ]),
    }),
  ),
  v.description(
    'Details for an Amazon EMR Studio session mapping including creation time, user or group ID, Studio ID, and so on.',
  ),
)

export type SessionMappingDetail = v.InferOutput<typeof SessionMappingDetailSchema>

export const GetStudioSessionMappingOutputSchema = v.partial(
  v.object({
    SessionMapping: v.intersect([
      SessionMappingDetailSchema,
      v.pipe(
        v.any(),
        v.description(
          'The session mapping details for the specified Amazon EMR Studio and identity, including session policy ARN and creation time.',
        ),
      ),
    ]),
  }),
)

export type GetStudioSessionMappingOutput = v.InferOutput<
  typeof GetStudioSessionMappingOutputSchema
>

export const GetStudioSessionMappingInputSchema = v.object({
  StudioId: v.intersect([
    XmlStringMaxLen256Schema,
    v.pipe(v.any(), v.description('The ID of the Amazon EMR Studio.')),
  ]),
  IdentityId: v.optional(
    v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(
        v.any(),
        v.description(
          'The globally unique identifier (GUID) of the user or group. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserId">UserId</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-GroupId">GroupId</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified.',
        ),
      ),
    ]),
  ),
  IdentityName: v.optional(
    v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the user or group to fetch. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserName">UserName</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-DisplayName">DisplayName</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified.',
        ),
      ),
    ]),
  ),
  IdentityType: v.intersect([
    IdentityTypeSchema,
    v.pipe(v.any(), v.description('Specifies whether the identity to fetch is a user or a group.')),
  ]),
})

export type GetStudioSessionMappingInput = v.InferOutput<typeof GetStudioSessionMappingInputSchema>

export const CommandSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the command.'))]),
      ScriptPath: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon S3 location of the command script.')),
      ]),
      Args: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description('Arguments for Amazon EMR to pass to the command for execution.'),
        ),
      ]),
    }),
  ),
  v.description('An entity describing an executable that runs on a cluster.'),
)

export type Command = v.InferOutput<typeof CommandSchema>

export const CommandListSchema = v.array(CommandSchema)

export type CommandList = v.InferOutput<typeof CommandListSchema>

export const MarkerSchema = v.string()

export type Marker = v.InferOutput<typeof MarkerSchema>

export const ListBootstrapActionsOutputSchema = v.pipe(
  v.partial(
    v.object({
      BootstrapActions: v.intersect([
        CommandListSchema,
        v.pipe(v.any(), v.description('The bootstrap actions associated with the cluster.')),
      ]),
      Marker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token that indicates the next set of results to retrieve.'),
        ),
      ]),
    }),
  ),
  v.description('This output contains the bootstrap actions detail.'),
)

export type ListBootstrapActionsOutput = v.InferOutput<typeof ListBootstrapActionsOutputSchema>

export const ListBootstrapActionsInputSchema = v.pipe(
  v.object({
    ClusterId: v.intersect([
      ClusterIdSchema,
      v.pipe(v.any(), v.description('The cluster identifier for the bootstrap actions to list.')),
    ]),
    Marker: v.optional(
      v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token that indicates the next set of results to retrieve.'),
        ),
      ]),
    ),
  }),
  v.description('This input determines which bootstrap actions to retrieve.'),
)

export type ListBootstrapActionsInput = v.InferOutput<typeof ListBootstrapActionsInputSchema>

export const ClusterSummarySchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ClusterIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for the cluster.')),
      ]),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the cluster.'))]),
      Status: v.intersect([
        ClusterStatusSchema,
        v.pipe(v.any(), v.description('The details about the current status of the cluster.')),
      ]),
      NormalizedInstanceHours: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'An approximation of the cost of the cluster, represented in m1.small/hours. This value is incremented one time for every hour an m1.small instance runs. Larger instances are weighted more, so an EC2 instance that is roughly four times more expensive would result in the normalized instance hours being incremented by four. This result is only an approximation and does not reflect the actual billing rate.',
          ),
        ),
      ]),
      ClusterArn: v.intersect([
        ArnTypeSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name of the cluster.')),
      ]),
      OutpostArn: v.intersect([
        OptionalArnTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon Resource Name (ARN) of the Outpost where the cluster is launched. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('The summary description of the cluster.'),
)

export type ClusterSummary = v.InferOutput<typeof ClusterSummarySchema>

export const ClusterSummaryListSchema = v.array(ClusterSummarySchema)

export type ClusterSummaryList = v.InferOutput<typeof ClusterSummaryListSchema>

export const ListClustersOutputSchema = v.pipe(
  v.partial(
    v.object({
      Clusters: v.intersect([
        ClusterSummaryListSchema,
        v.pipe(
          v.any(),
          v.description('The list of clusters for the account based on the given filters.'),
        ),
      ]),
      Marker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token that indicates the next set of results to retrieve.'),
        ),
      ]),
    }),
  ),
  v.description(
    'This contains a ClusterSummaryList with the cluster details; for example, the cluster IDs, names, and status.',
  ),
)

export type ListClustersOutput = v.InferOutput<typeof ListClustersOutputSchema>

export const ClusterStateListSchema = v.array(ClusterStateSchema)

export type ClusterStateList = v.InferOutput<typeof ClusterStateListSchema>

export const ListClustersInputSchema = v.pipe(
  v.partial(
    v.object({
      CreatedAfter: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description('The creation date and time beginning value filter for listing clusters.'),
        ),
      ]),
      CreatedBefore: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description('The creation date and time end value filter for listing clusters.'),
        ),
      ]),
      ClusterStates: v.intersect([
        ClusterStateListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The cluster state filters to apply when listing clusters. Clusters that change state while this action runs may be not be returned as expected in the list of clusters.',
          ),
        ),
      ]),
      Marker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token that indicates the next set of results to retrieve.'),
        ),
      ]),
    }),
  ),
  v.description(
    'This input determines how the ListClusters action filters the list of clusters that it returns.',
  ),
)

export type ListClustersInput = v.InferOutput<typeof ListClustersInputSchema>

export const InstanceFleetStateSchema = v.picklist([
  'PROVISIONING',
  'BOOTSTRAPPING',
  'RUNNING',
  'RESIZING',
  'SUSPENDED',
  'TERMINATING',
  'TERMINATED',
])

export type InstanceFleetState = v.InferOutput<typeof InstanceFleetStateSchema>

export const InstanceFleetStateChangeReasonCodeSchema = v.picklist([
  'INTERNAL_ERROR',
  'VALIDATION_ERROR',
  'INSTANCE_FAILURE',
  'CLUSTER_TERMINATED',
])

export type InstanceFleetStateChangeReasonCode = v.InferOutput<
  typeof InstanceFleetStateChangeReasonCodeSchema
>

export const InstanceFleetStateChangeReasonSchema = v.pipe(
  v.partial(
    v.object({
      Code: v.intersect([
        InstanceFleetStateChangeReasonCodeSchema,
        v.pipe(
          v.any(),
          v.description('A code corresponding to the reason the state change occurred.'),
        ),
      ]),
      Message: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('An explanatory message.')),
      ]),
    }),
  ),
  v.description(
    '<p>Provides status change reason details for the instance fleet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  ),
)

export type InstanceFleetStateChangeReason = v.InferOutput<
  typeof InstanceFleetStateChangeReasonSchema
>

export const InstanceFleetTimelineSchema = v.pipe(
  v.partial(
    v.object({
      CreationDateTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The time and date the instance fleet was created.')),
      ]),
      ReadyDateTime: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description('The time and date the instance fleet was ready to run jobs.'),
        ),
      ]),
      EndDateTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The time and date the instance fleet terminated.')),
      ]),
    }),
  ),
  v.description(
    '<p>Provides historical timestamps for the instance fleet, including the time of creation, the time it became ready to run jobs, and the time of termination.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  ),
)

export type InstanceFleetTimeline = v.InferOutput<typeof InstanceFleetTimelineSchema>

export const InstanceFleetStatusSchema = v.pipe(
  v.partial(
    v.object({
      State: v.intersect([
        InstanceFleetStateSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A code representing the instance fleet status.</p> <ul> <li> <p> <code>PROVISIONING</code>—The instance fleet is provisioning EC2 resources and is not yet ready to run jobs.</p> </li> <li> <p> <code>BOOTSTRAPPING</code>—EC2 instances and other resources have been provisioned and the bootstrap actions specified for the instances are underway.</p> </li> <li> <p> <code>RUNNING</code>—EC2 instances and other resources are running. They are either executing jobs or waiting to execute jobs.</p> </li> <li> <p> <code>RESIZING</code>—A resize operation is underway. EC2 instances are either being added or removed.</p> </li> <li> <p> <code>SUSPENDED</code>—A resize operation could not complete. Existing EC2 instances are running, but instances can't be added or removed.</p> </li> <li> <p> <code>TERMINATING</code>—The instance fleet is terminating EC2 instances.</p> </li> <li> <p> <code>TERMINATED</code>—The instance fleet is no longer active, and all EC2 instances have been terminated.</p> </li> </ul>",
          ),
        ),
      ]),
      StateChangeReason: v.intersect([
        InstanceFleetStateChangeReasonSchema,
        v.pipe(
          v.any(),
          v.description('Provides status change reason details for the instance fleet.'),
        ),
      ]),
      Timeline: v.intersect([
        InstanceFleetTimelineSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides historical timestamps for the instance fleet, including the time of creation, the time it became ready to run jobs, and the time of termination.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The status of the instance fleet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  ),
)

export type InstanceFleetStatus = v.InferOutput<typeof InstanceFleetStatusSchema>

export const EbsBlockDeviceSchema = v.pipe(
  v.partial(
    v.object({
      VolumeSpecification: v.intersect([
        VolumeSpecificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'EBS volume specifications such as volume type, IOPS, size (GiB) and throughput (MiB/s) that are requested for the EBS volume attached to an EC2 instance in the cluster.',
          ),
        ),
      ]),
      Device: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The device name that is exposed to the instance, such as /dev/sdh.'),
        ),
      ]),
    }),
  ),
  v.description('Configuration of requested EBS block device associated with the instance group.'),
)

export type EbsBlockDevice = v.InferOutput<typeof EbsBlockDeviceSchema>

export const EbsBlockDeviceListSchema = v.array(EbsBlockDeviceSchema)

export type EbsBlockDeviceList = v.InferOutput<typeof EbsBlockDeviceListSchema>

export const InstanceTypeSpecificationSchema = v.pipe(
  v.partial(
    v.object({
      InstanceType: v.intersect([
        InstanceTypeSchema,
        v.pipe(
          v.any(),
          v.description('The EC2 instance type, for example <code>m3.xlarge</code>.'),
        ),
      ]),
      WeightedCapacity: v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of units that a provisioned instance of this type provides toward fulfilling the target capacities defined in <a>InstanceFleetConfig</a>. Capacity values represent performance characteristics such as vCPUs, memory, or I/O. If not specified, the default value is 1.',
          ),
        ),
      ]),
      BidPrice: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The bid price for each EC2 Spot Instance type as defined by <code>InstanceType</code>. Expressed in USD.',
          ),
        ),
      ]),
      BidPriceAsPercentageOfOnDemandPrice: v.intersect([
        NonNegativeDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The bid price, as a percentage of On-Demand price, for each EC2 Spot Instance as defined by <code>InstanceType</code>. Expressed as a number (for example, 20 specifies 20%).',
          ),
        ),
      ]),
      Configurations: v.intersect([
        ConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A configuration classification that applies when provisioning cluster instances, which can include configurations for applications and software bundled with Amazon EMR.',
          ),
        ),
      ]),
      EbsBlockDevices: v.intersect([
        EbsBlockDeviceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration of Amazon Elastic Block Store (Amazon EBS) attached to each instance as defined by <code>InstanceType</code>.',
          ),
        ),
      ]),
      EbsOptimized: v.intersect([
        BooleanObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'Evaluates to <code>TRUE</code> when the specified <code>InstanceType</code> is EBS-optimized.',
          ),
        ),
      ]),
      CustomAmiId: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(v.any(), v.description('The custom AMI ID to use for the instance type.')),
      ]),
    }),
  ),
  v.description(
    '<p>The configuration specification for each instance type in an instance fleet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  ),
)

export type InstanceTypeSpecification = v.InferOutput<typeof InstanceTypeSpecificationSchema>

export const InstanceTypeSpecificationListSchema = v.array(InstanceTypeSpecificationSchema)

export type InstanceTypeSpecificationList = v.InferOutput<
  typeof InstanceTypeSpecificationListSchema
>

export const InstanceFleetSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        InstanceFleetIdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the instance fleet.')),
      ]),
      Name: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(v.any(), v.description('A friendly name for the instance fleet.')),
      ]),
      Status: v.intersect([
        InstanceFleetStatusSchema,
        v.pipe(v.any(), v.description('The current status of the instance fleet. ')),
      ]),
      InstanceFleetType: v.intersect([
        InstanceFleetTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The node type that the instance fleet hosts. Valid values are MASTER, CORE, or TASK. ',
          ),
        ),
      ]),
      TargetOnDemandCapacity: v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The target capacity of On-Demand units for the instance fleet, which determines how many On-Demand Instances to provision. When the instance fleet launches, Amazon EMR tries to provision On-Demand Instances as specified by <a>InstanceTypeConfig</a>. Each instance configuration has a specified <code>WeightedCapacity</code>. When an On-Demand Instance is provisioned, the <code>WeightedCapacity</code> units count toward the target capacity. Amazon EMR provisions instances until the target capacity is totally fulfilled, even if this results in an overage. For example, if there are 2 units remaining to fulfill capacity, and Amazon EMR can only provision an instance with a <code>WeightedCapacity</code> of 5 units, the instance is provisioned, and the target capacity is exceeded by 3 units. You can use <a>InstanceFleet$ProvisionedOnDemandCapacity</a> to determine the Spot capacity units that have been provisioned for the instance fleet.</p> <note> <p>If not specified or set to 0, only Spot Instances are provisioned for the instance fleet using <code>TargetSpotCapacity</code>. At least one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> should be greater than 0. For a master instance fleet, only one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> can be specified, and its value must be 1.</p> </note>',
          ),
        ),
      ]),
      TargetSpotCapacity: v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The target capacity of Spot units for the instance fleet, which determines how many Spot Instances to provision. When the instance fleet launches, Amazon EMR tries to provision Spot Instances as specified by <a>InstanceTypeConfig</a>. Each instance configuration has a specified <code>WeightedCapacity</code>. When a Spot instance is provisioned, the <code>WeightedCapacity</code> units count toward the target capacity. Amazon EMR provisions instances until the target capacity is totally fulfilled, even if this results in an overage. For example, if there are 2 units remaining to fulfill capacity, and Amazon EMR can only provision an instance with a <code>WeightedCapacity</code> of 5 units, the instance is provisioned, and the target capacity is exceeded by 3 units. You can use <a>InstanceFleet$ProvisionedSpotCapacity</a> to determine the Spot capacity units that have been provisioned for the instance fleet.</p> <note> <p>If not specified or set to 0, only On-Demand Instances are provisioned for the instance fleet. At least one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> should be greater than 0. For a master instance fleet, only one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> can be specified, and its value must be 1.</p> </note>',
          ),
        ),
      ]),
      ProvisionedOnDemandCapacity: v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of On-Demand units that have been provisioned for the instance fleet to fulfill <code>TargetOnDemandCapacity</code>. This provisioned capacity might be less than or greater than <code>TargetOnDemandCapacity</code>.',
          ),
        ),
      ]),
      ProvisionedSpotCapacity: v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of Spot units that have been provisioned for this instance fleet to fulfill <code>TargetSpotCapacity</code>. This provisioned capacity might be less than or greater than <code>TargetSpotCapacity</code>.',
          ),
        ),
      ]),
      InstanceTypeSpecifications: v.intersect([
        InstanceTypeSpecificationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of specifications for the instance types that comprise an instance fleet.',
          ),
        ),
      ]),
      LaunchSpecifications: v.intersect([
        InstanceFleetProvisioningSpecificationsSchema,
        v.pipe(
          v.any(),
          v.description('Describes the launch specification for an instance fleet. '),
        ),
      ]),
      ResizeSpecifications: v.intersect([
        InstanceFleetResizingSpecificationsSchema,
        v.pipe(v.any(), v.description('The resize specification for the instance fleet.')),
      ]),
    }),
  ),
  v.description(
    '<p>Describes an instance fleet, which is a group of EC2 instances that host a particular node type (master, core, or task) in an Amazon EMR cluster. Instance fleets can consist of a mix of instance types and On-Demand and Spot Instances, which are provisioned to meet a defined target capacity. </p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  ),
)

export type InstanceFleet = v.InferOutput<typeof InstanceFleetSchema>

export const InstanceFleetListSchema = v.array(InstanceFleetSchema)

export type InstanceFleetList = v.InferOutput<typeof InstanceFleetListSchema>

export const ListInstanceFleetsOutputSchema = v.partial(
  v.object({
    InstanceFleets: v.intersect([
      InstanceFleetListSchema,
      v.pipe(
        v.any(),
        v.description('The list of instance fleets for the cluster and given filters.'),
      ),
    ]),
    Marker: v.intersect([
      MarkerSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token that indicates the next set of results to retrieve.'),
      ),
    ]),
  }),
)

export type ListInstanceFleetsOutput = v.InferOutput<typeof ListInstanceFleetsOutputSchema>

export const ListInstanceFleetsInputSchema = v.object({
  ClusterId: v.intersect([
    ClusterIdSchema,
    v.pipe(v.any(), v.description('The unique identifier of the cluster.')),
  ]),
  Marker: v.optional(
    v.intersect([
      MarkerSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token that indicates the next set of results to retrieve.'),
      ),
    ]),
  ),
})

export type ListInstanceFleetsInput = v.InferOutput<typeof ListInstanceFleetsInputSchema>

export const InstanceGroupIdSchema = v.string()

export type InstanceGroupId = v.InferOutput<typeof InstanceGroupIdSchema>

export const InstanceGroupTypeSchema = v.picklist(['MASTER', 'CORE', 'TASK'])

export type InstanceGroupType = v.InferOutput<typeof InstanceGroupTypeSchema>

export const InstanceGroupStateChangeReasonCodeSchema = v.picklist([
  'INTERNAL_ERROR',
  'VALIDATION_ERROR',
  'INSTANCE_FAILURE',
  'CLUSTER_TERMINATED',
])

export type InstanceGroupStateChangeReasonCode = v.InferOutput<
  typeof InstanceGroupStateChangeReasonCodeSchema
>

export const InstanceGroupStateChangeReasonSchema = v.pipe(
  v.partial(
    v.object({
      Code: v.intersect([
        InstanceGroupStateChangeReasonCodeSchema,
        v.pipe(v.any(), v.description('The programmable code for the state change reason.')),
      ]),
      Message: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status change reason description.')),
      ]),
    }),
  ),
  v.description('The status change reason details for the instance group.'),
)

export type InstanceGroupStateChangeReason = v.InferOutput<
  typeof InstanceGroupStateChangeReasonSchema
>

export const InstanceGroupTimelineSchema = v.pipe(
  v.partial(
    v.object({
      CreationDateTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The creation date and time of the instance group.')),
      ]),
      ReadyDateTime: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the instance group became ready to perform tasks.'),
        ),
      ]),
      EndDateTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time when the instance group terminated.')),
      ]),
    }),
  ),
  v.description('The timeline of the instance group lifecycle.'),
)

export type InstanceGroupTimeline = v.InferOutput<typeof InstanceGroupTimelineSchema>

export const InstanceGroupStatusSchema = v.pipe(
  v.partial(
    v.object({
      State: v.intersect([
        InstanceGroupStateSchema,
        v.pipe(v.any(), v.description('The current state of the instance group.')),
      ]),
      StateChangeReason: v.intersect([
        InstanceGroupStateChangeReasonSchema,
        v.pipe(v.any(), v.description('The status change reason details for the instance group.')),
      ]),
      Timeline: v.intersect([
        InstanceGroupTimelineSchema,
        v.pipe(v.any(), v.description('The timeline of the instance group status over time.')),
      ]),
    }),
  ),
  v.description('The details of the instance group status.'),
)

export type InstanceGroupStatus = v.InferOutput<typeof InstanceGroupStatusSchema>

export const InstanceIdSchema = v.string()

export type InstanceId = v.InferOutput<typeof InstanceIdSchema>

export const EC2InstanceIdsListSchema = v.array(InstanceIdSchema)

export type EC2InstanceIdsList = v.InferOutput<typeof EC2InstanceIdsListSchema>

export const InstanceResizePolicySchema = v.pipe(
  v.partial(
    v.object({
      InstancesToTerminate: v.intersect([
        EC2InstanceIdsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specific list of instances to be terminated when shrinking an instance group.',
          ),
        ),
      ]),
      InstancesToProtect: v.intersect([
        EC2InstanceIdsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specific list of instances to be protected when shrinking an instance group.',
          ),
        ),
      ]),
      InstanceTerminationTimeout: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Decommissioning timeout override for the specific list of instances to be terminated.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Custom policy for requesting termination protection or termination of specific instances when shrinking an instance group.',
  ),
)

export type InstanceResizePolicy = v.InferOutput<typeof InstanceResizePolicySchema>

export const ShrinkPolicySchema = v.pipe(
  v.partial(
    v.object({
      DecommissionTimeout: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The desired timeout for decommissioning an instance. Overrides the default YARN decommissioning timeout.',
          ),
        ),
      ]),
      InstanceResizePolicy: v.intersect([
        InstanceResizePolicySchema,
        v.pipe(
          v.any(),
          v.description(
            'Custom policy for requesting termination protection or termination of specific instances when shrinking an instance group.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Policy for customizing shrink operations. Allows configuration of decommissioning timeout and targeted instance shrinking.',
  ),
)

export type ShrinkPolicy = v.InferOutput<typeof ShrinkPolicySchema>

export const AutoScalingPolicyStateSchema = v.picklist([
  'PENDING',
  'ATTACHING',
  'ATTACHED',
  'DETACHING',
  'DETACHED',
  'FAILED',
])

export type AutoScalingPolicyState = v.InferOutput<typeof AutoScalingPolicyStateSchema>

export const AutoScalingPolicyStateChangeReasonCodeSchema = v.picklist([
  'USER_REQUEST',
  'PROVISION_FAILURE',
  'CLEANUP_FAILURE',
])

export type AutoScalingPolicyStateChangeReasonCode = v.InferOutput<
  typeof AutoScalingPolicyStateChangeReasonCodeSchema
>

export const AutoScalingPolicyStateChangeReasonSchema = v.pipe(
  v.partial(
    v.object({
      Code: v.intersect([
        AutoScalingPolicyStateChangeReasonCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The code indicating the reason for the change in status.<code>USER_REQUEST</code> indicates that the scaling policy status was changed by a user. <code>PROVISION_FAILURE</code> indicates that the status change was because the policy failed to provision. <code>CLEANUP_FAILURE</code> indicates an error.',
          ),
        ),
      ]),
      Message: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A friendly, more verbose message that accompanies an automatic scaling policy state change.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The reason for an <a>AutoScalingPolicyStatus</a> change.'),
)

export type AutoScalingPolicyStateChangeReason = v.InferOutput<
  typeof AutoScalingPolicyStateChangeReasonSchema
>

export const AutoScalingPolicyStatusSchema = v.pipe(
  v.partial(
    v.object({
      State: v.intersect([
        AutoScalingPolicyStateSchema,
        v.pipe(v.any(), v.description('Indicates the status of the automatic scaling policy.')),
      ]),
      StateChangeReason: v.intersect([
        AutoScalingPolicyStateChangeReasonSchema,
        v.pipe(v.any(), v.description('The reason for a change in status.')),
      ]),
    }),
  ),
  v.description('The status of an automatic scaling policy. '),
)

export type AutoScalingPolicyStatus = v.InferOutput<typeof AutoScalingPolicyStatusSchema>

export const AutoScalingPolicyDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        AutoScalingPolicyStatusSchema,
        v.pipe(v.any(), v.description('The status of an automatic scaling policy. ')),
      ]),
      Constraints: v.intersect([
        ScalingConstraintsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The upper and lower EC2 instance limits for an automatic scaling policy. Automatic scaling activity will not cause an instance group to grow above or below these limits.',
          ),
        ),
      ]),
      Rules: v.intersect([
        ScalingRuleListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The scale-in and scale-out rules that comprise the automatic scaling policy.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An automatic scaling policy for a core instance group or task instance group in an Amazon EMR cluster. The automatic scaling policy defines how an instance group dynamically adds and terminates EC2 instances in response to the value of a CloudWatch metric. See <a>PutAutoScalingPolicy</a>.',
  ),
)

export type AutoScalingPolicyDescription = v.InferOutput<typeof AutoScalingPolicyDescriptionSchema>

export const InstanceGroupSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        InstanceGroupIdSchema,
        v.pipe(v.any(), v.description('The identifier of the instance group.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the instance group.')),
      ]),
      Market: v.intersect([
        MarketTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The marketplace to provision instances for this group. Valid values are ON_DEMAND or SPOT.',
          ),
        ),
      ]),
      InstanceGroupType: v.intersect([
        InstanceGroupTypeSchema,
        v.pipe(
          v.any(),
          v.description('The type of the instance group. Valid values are MASTER, CORE or TASK.'),
        ),
      ]),
      BidPrice: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, indicates that the instance group uses Spot Instances. This is the maximum price you are willing to pay for Spot Instances. Specify <code>OnDemandPrice</code> to set the amount equal to the On-Demand price, or specify an amount in USD.',
          ),
        ),
      ]),
      InstanceType: v.intersect([
        InstanceTypeSchema,
        v.pipe(
          v.any(),
          v.description('The EC2 instance type for all instances in the instance group.'),
        ),
      ]),
      RequestedInstanceCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The target number of instances for the instance group.')),
      ]),
      RunningInstanceCount: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of instances currently running in this instance group.'),
        ),
      ]),
      Status: v.intersect([
        InstanceGroupStatusSchema,
        v.pipe(v.any(), v.description('The current status of the instance group.')),
      ]),
      Configurations: v.intersect([
        ConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<note> <p>Amazon EMR releases 4.x or later.</p> </note> <p>The list of configurations supplied for an Amazon EMR cluster instance group. You can specify a separate configuration for each instance group (master, core, and task).</p>',
          ),
        ),
      ]),
      ConfigurationsVersion: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version number of the requested configuration specification for this instance group.',
          ),
        ),
      ]),
      LastSuccessfullyAppliedConfigurations: v.intersect([
        ConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of configurations that were successfully applied for an instance group last time.',
          ),
        ),
      ]),
      LastSuccessfullyAppliedConfigurationsVersion: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version number of a configuration specification that was successfully applied for an instance group last time. ',
          ),
        ),
      ]),
      EbsBlockDevices: v.intersect([
        EbsBlockDeviceListSchema,
        v.pipe(
          v.any(),
          v.description('The EBS block devices that are mapped to this instance group.'),
        ),
      ]),
      EbsOptimized: v.intersect([
        BooleanObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the instance group is EBS-optimized. An Amazon EBS-optimized instance uses an optimized configuration stack and provides additional, dedicated capacity for Amazon EBS I/O.',
          ),
        ),
      ]),
      ShrinkPolicy: v.intersect([
        ShrinkPolicySchema,
        v.pipe(v.any(), v.description('Policy for customizing shrink operations.')),
      ]),
      AutoScalingPolicy: v.intersect([
        AutoScalingPolicyDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'An automatic scaling policy for a core instance group or task instance group in an Amazon EMR cluster. The automatic scaling policy defines how an instance group dynamically adds and terminates EC2 instances in response to the value of a CloudWatch metric. See PutAutoScalingPolicy.',
          ),
        ),
      ]),
      CustomAmiId: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description('The custom AMI ID to use for the provisioned instance group.'),
        ),
      ]),
    }),
  ),
  v.description(
    'This entity represents an instance group, which is a group of instances that have common purpose. For example, CORE instance group is used for HDFS.',
  ),
)

export type InstanceGroup = v.InferOutput<typeof InstanceGroupSchema>

export const InstanceGroupListSchema = v.array(InstanceGroupSchema)

export type InstanceGroupList = v.InferOutput<typeof InstanceGroupListSchema>

export const ListInstanceGroupsOutputSchema = v.pipe(
  v.partial(
    v.object({
      InstanceGroups: v.intersect([
        InstanceGroupListSchema,
        v.pipe(
          v.any(),
          v.description('The list of instance groups for the cluster and given filters.'),
        ),
      ]),
      Marker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token that indicates the next set of results to retrieve.'),
        ),
      ]),
    }),
  ),
  v.description('This input determines which instance groups to retrieve.'),
)

export type ListInstanceGroupsOutput = v.InferOutput<typeof ListInstanceGroupsOutputSchema>

export const ListInstanceGroupsInputSchema = v.pipe(
  v.object({
    ClusterId: v.intersect([
      ClusterIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the cluster for which to list the instance groups.'),
      ),
    ]),
    Marker: v.optional(
      v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token that indicates the next set of results to retrieve.'),
        ),
      ]),
    ),
  }),
  v.description('This input determines which instance groups to retrieve.'),
)

export type ListInstanceGroupsInput = v.InferOutput<typeof ListInstanceGroupsInputSchema>

export const InstanceStateSchema = v.picklist([
  'AWAITING_FULFILLMENT',
  'PROVISIONING',
  'BOOTSTRAPPING',
  'RUNNING',
  'TERMINATED',
])

export type InstanceState = v.InferOutput<typeof InstanceStateSchema>

export const InstanceStateChangeReasonCodeSchema = v.picklist([
  'INTERNAL_ERROR',
  'VALIDATION_ERROR',
  'INSTANCE_FAILURE',
  'BOOTSTRAP_FAILURE',
  'CLUSTER_TERMINATED',
])

export type InstanceStateChangeReasonCode = v.InferOutput<
  typeof InstanceStateChangeReasonCodeSchema
>

export const InstanceStateChangeReasonSchema = v.pipe(
  v.partial(
    v.object({
      Code: v.intersect([
        InstanceStateChangeReasonCodeSchema,
        v.pipe(v.any(), v.description('The programmable code for the state change reason.')),
      ]),
      Message: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status change reason description.')),
      ]),
    }),
  ),
  v.description('The details of the status change reason for the instance.'),
)

export type InstanceStateChangeReason = v.InferOutput<typeof InstanceStateChangeReasonSchema>

export const InstanceTimelineSchema = v.pipe(
  v.partial(
    v.object({
      CreationDateTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The creation date and time of the instance.')),
      ]),
      ReadyDateTime: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the instance was ready to perform tasks.'),
        ),
      ]),
      EndDateTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time when the instance was terminated.')),
      ]),
    }),
  ),
  v.description('The timeline of the instance lifecycle.'),
)

export type InstanceTimeline = v.InferOutput<typeof InstanceTimelineSchema>

export const InstanceStatusSchema = v.pipe(
  v.partial(
    v.object({
      State: v.intersect([
        InstanceStateSchema,
        v.pipe(v.any(), v.description('The current state of the instance.')),
      ]),
      StateChangeReason: v.intersect([
        InstanceStateChangeReasonSchema,
        v.pipe(v.any(), v.description('The details of the status change reason for the instance.')),
      ]),
      Timeline: v.intersect([
        InstanceTimelineSchema,
        v.pipe(v.any(), v.description('The timeline of the instance status over time.')),
      ]),
    }),
  ),
  v.description('The instance status details.'),
)

export type InstanceStatus = v.InferOutput<typeof InstanceStatusSchema>

export const EbsVolumeSchema = v.pipe(
  v.partial(
    v.object({
      Device: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The device name that is exposed to the instance, such as /dev/sdh.'),
        ),
      ]),
      VolumeId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The volume identifier of the EBS volume.')),
      ]),
    }),
  ),
  v.description("EBS block device that's attached to an EC2 instance."),
)

export type EbsVolume = v.InferOutput<typeof EbsVolumeSchema>

export const EbsVolumeListSchema = v.array(EbsVolumeSchema)

export type EbsVolumeList = v.InferOutput<typeof EbsVolumeListSchema>

export const InstanceSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        InstanceIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for the instance in Amazon EMR.')),
      ]),
      Ec2InstanceId: v.intersect([
        InstanceIdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the instance in Amazon EC2.')),
      ]),
      PublicDnsName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The public DNS name of the instance.')),
      ]),
      PublicIpAddress: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The public IP address of the instance.')),
      ]),
      PrivateDnsName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The private DNS name of the instance.')),
      ]),
      PrivateIpAddress: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The private IP address of the instance.')),
      ]),
      Status: v.intersect([
        InstanceStatusSchema,
        v.pipe(v.any(), v.description('The current status of the instance.')),
      ]),
      InstanceGroupId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the instance group to which this instance belongs.'),
        ),
      ]),
      InstanceFleetId: v.intersect([
        InstanceFleetIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier of the instance fleet to which an EC2 instance belongs.',
          ),
        ),
      ]),
      Market: v.intersect([
        MarketTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The instance purchasing option. Valid values are <code>ON_DEMAND</code> or <code>SPOT</code>. ',
          ),
        ),
      ]),
      InstanceType: v.intersect([
        InstanceTypeSchema,
        v.pipe(
          v.any(),
          v.description('The EC2 instance type, for example <code>m3.xlarge</code>.'),
        ),
      ]),
      EbsVolumes: v.intersect([
        EbsVolumeListSchema,
        v.pipe(
          v.any(),
          v.description('The list of Amazon EBS volumes that are attached to this instance.'),
        ),
      ]),
    }),
  ),
  v.description('Represents an EC2 instance provisioned as part of cluster.'),
)

export type Instance = v.InferOutput<typeof InstanceSchema>

export const InstanceListSchema = v.array(InstanceSchema)

export type InstanceList = v.InferOutput<typeof InstanceListSchema>

export const ListInstancesOutputSchema = v.pipe(
  v.partial(
    v.object({
      Instances: v.intersect([
        InstanceListSchema,
        v.pipe(v.any(), v.description('The list of instances for the cluster and given filters.')),
      ]),
      Marker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token that indicates the next set of results to retrieve.'),
        ),
      ]),
    }),
  ),
  v.description('This output contains the list of instances.'),
)

export type ListInstancesOutput = v.InferOutput<typeof ListInstancesOutputSchema>

export const InstanceGroupTypeListSchema = v.array(InstanceGroupTypeSchema)

export type InstanceGroupTypeList = v.InferOutput<typeof InstanceGroupTypeListSchema>

export const InstanceStateListSchema = v.array(InstanceStateSchema)

export type InstanceStateList = v.InferOutput<typeof InstanceStateListSchema>

export const ListInstancesInputSchema = v.pipe(
  v.object({
    ClusterId: v.intersect([
      ClusterIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the cluster for which to list the instances.'),
      ),
    ]),
    InstanceGroupId: v.optional(
      v.intersect([
        InstanceGroupIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the instance group for which to list the instances.'),
        ),
      ]),
    ),
    InstanceGroupTypes: v.optional(
      v.intersect([
        InstanceGroupTypeListSchema,
        v.pipe(
          v.any(),
          v.description('The type of instance group for which to list the instances.'),
        ),
      ]),
    ),
    InstanceFleetId: v.optional(
      v.intersect([
        InstanceFleetIdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the instance fleet.')),
      ]),
    ),
    InstanceFleetType: v.optional(
      v.intersect([
        InstanceFleetTypeSchema,
        v.pipe(
          v.any(),
          v.description('The node type of the instance fleet. For example MASTER, CORE, or TASK.'),
        ),
      ]),
    ),
    InstanceStates: v.optional(
      v.intersect([
        InstanceStateListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of instance states that will filter the instances returned with this request.',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token that indicates the next set of results to retrieve.'),
        ),
      ]),
    ),
  }),
  v.description('This input determines which instances to list.'),
)

export type ListInstancesInput = v.InferOutput<typeof ListInstancesInputSchema>

export const NotebookExecutionSummarySchema = v.pipe(
  v.partial(
    v.object({
      NotebookExecutionId: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(v.any(), v.description('The unique identifier of the notebook execution.')),
      ]),
      EditorId: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier of the editor associated with the notebook execution.',
          ),
        ),
      ]),
      NotebookExecutionName: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(v.any(), v.description('The name of the notebook execution.')),
      ]),
      Status: v.intersect([
        NotebookExecutionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the notebook execution.</p> <ul> <li> <p> <code>START_PENDING</code> indicates that the cluster has received the execution request but execution has not begun.</p> </li> <li> <p> <code>STARTING</code> indicates that the execution is starting on the cluster.</p> </li> <li> <p> <code>RUNNING</code> indicates that the execution is being processed by the cluster.</p> </li> <li> <p> <code>FINISHING</code> indicates that execution processing is in the final stages.</p> </li> <li> <p> <code>FINISHED</code> indicates that the execution has completed without error.</p> </li> <li> <p> <code>FAILING</code> indicates that the execution is failing and will not finish successfully.</p> </li> <li> <p> <code>FAILED</code> indicates that the execution failed.</p> </li> <li> <p> <code>STOP_PENDING</code> indicates that the cluster has received a <code>StopNotebookExecution</code> request and the stop is pending.</p> </li> <li> <p> <code>STOPPING</code> indicates that the cluster is in the process of stopping the execution as a result of a <code>StopNotebookExecution</code> request.</p> </li> <li> <p> <code>STOPPED</code> indicates that the execution stopped because of a <code>StopNotebookExecution</code> request.</p> </li> </ul>',
          ),
        ),
      ]),
      StartTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The timestamp when notebook execution started.')),
      ]),
      EndTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The timestamp when notebook execution started.')),
      ]),
    }),
  ),
  v.description(
    'Details for a notebook execution. The details include information such as the unique ID and status of the notebook execution.',
  ),
)

export type NotebookExecutionSummary = v.InferOutput<typeof NotebookExecutionSummarySchema>

export const NotebookExecutionSummaryListSchema = v.array(NotebookExecutionSummarySchema)

export type NotebookExecutionSummaryList = v.InferOutput<typeof NotebookExecutionSummaryListSchema>

export const ListNotebookExecutionsOutputSchema = v.partial(
  v.object({
    NotebookExecutions: v.intersect([
      NotebookExecutionSummaryListSchema,
      v.pipe(v.any(), v.description('A list of notebook executions.')),
    ]),
    Marker: v.intersect([
      MarkerSchema,
      v.pipe(
        v.any(),
        v.description(
          'A pagination token that a subsequent <code>ListNotebookExecutions</code> can use to determine the next set of results to retrieve.',
        ),
      ),
    ]),
  }),
)

export type ListNotebookExecutionsOutput = v.InferOutput<typeof ListNotebookExecutionsOutputSchema>

export const ListNotebookExecutionsInputSchema = v.partial(
  v.object({
    EditorId: v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(
        v.any(),
        v.description('The unique ID of the editor associated with the notebook execution.'),
      ),
    ]),
    Status: v.intersect([
      NotebookExecutionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The status filter for listing notebook executions.</p> <ul> <li> <p> <code>START_PENDING</code> indicates that the cluster has received the execution request but execution has not begun.</p> </li> <li> <p> <code>STARTING</code> indicates that the execution is starting on the cluster.</p> </li> <li> <p> <code>RUNNING</code> indicates that the execution is being processed by the cluster.</p> </li> <li> <p> <code>FINISHING</code> indicates that execution processing is in the final stages.</p> </li> <li> <p> <code>FINISHED</code> indicates that the execution has completed without error.</p> </li> <li> <p> <code>FAILING</code> indicates that the execution is failing and will not finish successfully.</p> </li> <li> <p> <code>FAILED</code> indicates that the execution failed.</p> </li> <li> <p> <code>STOP_PENDING</code> indicates that the cluster has received a <code>StopNotebookExecution</code> request and the stop is pending.</p> </li> <li> <p> <code>STOPPING</code> indicates that the cluster is in the process of stopping the execution as a result of a <code>StopNotebookExecution</code> request.</p> </li> <li> <p> <code>STOPPED</code> indicates that the execution stopped because of a <code>StopNotebookExecution</code> request.</p> </li> </ul>',
        ),
      ),
    ]),
    From: v.intersect([
      DateSchema,
      v.pipe(
        v.any(),
        v.description(
          'The beginning of time range filter for listing notebook executions. The default is the timestamp of 30 days ago.',
        ),
      ),
    ]),
    To: v.intersect([
      DateSchema,
      v.pipe(
        v.any(),
        v.description(
          'The end of time range filter for listing notebook executions. The default is the current timestamp.',
        ),
      ),
    ]),
    Marker: v.intersect([
      MarkerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token, returned by a previous <code>ListNotebookExecutions</code> call, that indicates the start of the list for this <code>ListNotebookExecutions</code> call.',
        ),
      ),
    ]),
  }),
)

export type ListNotebookExecutionsInput = v.InferOutput<typeof ListNotebookExecutionsInputSchema>

export const ListReleaseLabelsOutputSchema = v.partial(
  v.object({
    ReleaseLabels: v.intersect([
      StringListSchema,
      v.pipe(v.any(), v.description('The returned release labels.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Used to paginate the next page of results if specified in the next <code>ListReleaseLabels</code> request.',
        ),
      ),
    ]),
  }),
)

export type ListReleaseLabelsOutput = v.InferOutput<typeof ListReleaseLabelsOutputSchema>

export const ReleaseLabelFilterSchema = v.pipe(
  v.partial(
    v.object({
      Prefix: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional release label version prefix filter. For example, <code>emr-5</code>.',
          ),
        ),
      ]),
      Application: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional release label application filter. For example, <code>spark@2.1.0</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The release label filters by application or version prefix.'),
)

export type ReleaseLabelFilter = v.InferOutput<typeof ReleaseLabelFilterSchema>

export const ListReleaseLabelsInputSchema = v.partial(
  v.object({
    Filters: v.intersect([
      ReleaseLabelFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters the results of the request. <code>Prefix</code> specifies the prefix of release labels to return. <code>Application</code> specifies the application (with/without version) of release labels to return.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the next page of results. If <code>NextToken</code> is not specified, which is usually the case for the first request of ListReleaseLabels, the first page of results are determined by other filtering parameters or by the latest version. The <code>ListReleaseLabels</code> request fails if the identity (Amazon Web Services account ID) and all filtering parameters are different from the original request, or if the <code>NextToken</code> is expired or tampered with.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsNumberSchema,
      v.pipe(
        v.any(),
        v.description(
          'Defines the maximum number of release labels to return in a single response. The default is <code>100</code>.',
        ),
      ),
    ]),
  }),
)

export type ListReleaseLabelsInput = v.InferOutput<typeof ListReleaseLabelsInputSchema>

export const SecurityConfigurationSummarySchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        XmlStringSchema,
        v.pipe(v.any(), v.description('The name of the security configuration.')),
      ]),
      CreationDateTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time the security configuration was created.')),
      ]),
    }),
  ),
  v.description('The creation date and time, and name, of a security configuration.'),
)

export type SecurityConfigurationSummary = v.InferOutput<typeof SecurityConfigurationSummarySchema>

export const SecurityConfigurationListSchema = v.array(SecurityConfigurationSummarySchema)

export type SecurityConfigurationList = v.InferOutput<typeof SecurityConfigurationListSchema>

export const ListSecurityConfigurationsOutputSchema = v.partial(
  v.object({
    SecurityConfigurations: v.intersect([
      SecurityConfigurationListSchema,
      v.pipe(
        v.any(),
        v.description('The creation date and time, and name, of each security configuration.'),
      ),
    ]),
    Marker: v.intersect([
      MarkerSchema,
      v.pipe(
        v.any(),
        v.description(
          'A pagination token that indicates the next set of results to retrieve. Include the marker in the next ListSecurityConfiguration call to retrieve the next page of results, if required.',
        ),
      ),
    ]),
  }),
)

export type ListSecurityConfigurationsOutput = v.InferOutput<
  typeof ListSecurityConfigurationsOutputSchema
>

export const ListSecurityConfigurationsInputSchema = v.partial(
  v.object({
    Marker: v.intersect([
      MarkerSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token that indicates the set of results to retrieve.'),
      ),
    ]),
  }),
)

export type ListSecurityConfigurationsInput = v.InferOutput<
  typeof ListSecurityConfigurationsInputSchema
>

export const StepSummarySchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        StepIdSchema,
        v.pipe(v.any(), v.description('The identifier of the cluster step.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the cluster step.')),
      ]),
      Config: v.intersect([
        HadoopStepConfigSchema,
        v.pipe(v.any(), v.description('The Hadoop job configuration of the cluster step.')),
      ]),
      ActionOnFailure: v.intersect([
        ActionOnFailureSchema,
        v.pipe(
          v.any(),
          v.description(
            'The action to take when the cluster step fails. Possible values are TERMINATE_CLUSTER, CANCEL_AND_WAIT, and CONTINUE. TERMINATE_JOB_FLOW is available for backward compatibility.',
          ),
        ),
      ]),
      Status: v.intersect([
        StepStatusSchema,
        v.pipe(v.any(), v.description('The current execution status details of the cluster step.')),
      ]),
    }),
  ),
  v.description('The summary of the cluster step.'),
)

export type StepSummary = v.InferOutput<typeof StepSummarySchema>

export const StepSummaryListSchema = v.array(StepSummarySchema)

export type StepSummaryList = v.InferOutput<typeof StepSummaryListSchema>

export const ListStepsOutputSchema = v.pipe(
  v.partial(
    v.object({
      Steps: v.intersect([
        StepSummaryListSchema,
        v.pipe(v.any(), v.description('The filtered list of steps for the cluster.')),
      ]),
      Marker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of steps that a single <code>ListSteps</code> action returns is 50. To return a longer list of steps, use multiple <code>ListSteps</code> actions along with the <code>Marker</code> parameter, which is a pagination token that indicates the next set of results to retrieve.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'This output contains the list of steps returned in reverse order. This means that the last step is the first element in the list.',
  ),
)

export type ListStepsOutput = v.InferOutput<typeof ListStepsOutputSchema>

export const StepStateListSchema = v.array(StepStateSchema)

export type StepStateList = v.InferOutput<typeof StepStateListSchema>

export const ListStepsInputSchema = v.pipe(
  v.object({
    ClusterId: v.intersect([
      ClusterIdSchema,
      v.pipe(v.any(), v.description('The identifier of the cluster for which to list the steps.')),
    ]),
    StepStates: v.optional(
      v.intersect([
        StepStateListSchema,
        v.pipe(
          v.any(),
          v.description('The filter to limit the step list based on certain states.'),
        ),
      ]),
    ),
    StepIds: v.optional(
      v.intersect([
        XmlStringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The filter to limit the step list based on the identifier of the steps. You can specify a maximum of ten Step IDs. The character constraint applies to the overall length of the array.',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of steps that a single <code>ListSteps</code> action returns is 50. To return a longer list of steps, use multiple <code>ListSteps</code> actions along with the <code>Marker</code> parameter, which is a pagination token that indicates the next set of results to retrieve.',
          ),
        ),
      ]),
    ),
  }),
  v.description('This input determines which steps to list.'),
)

export type ListStepsInput = v.InferOutput<typeof ListStepsInputSchema>

export const SessionMappingSummarySchema = v.pipe(
  v.partial(
    v.object({
      StudioId: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(v.any(), v.description('The ID of the Amazon EMR Studio.')),
      ]),
      IdentityId: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The globally unique identifier (GUID) of the user or group from the IAM Identity Center Identity Store.',
          ),
        ),
      ]),
      IdentityName: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the user or group. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserName">UserName</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-DisplayName">DisplayName</a> in the <i>IAM Identity Center Identity Store API Reference</i>.',
          ),
        ),
      ]),
      IdentityType: v.intersect([
        IdentityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the identity mapped to the Amazon EMR Studio is a user or a group.',
          ),
        ),
      ]),
      SessionPolicyArn: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the session policy associated with the user or group.',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The time the session mapping was created.')),
      ]),
    }),
  ),
  v.description(
    'Details for an Amazon EMR Studio session mapping. The details do not include the time the session mapping was last modified.',
  ),
)

export type SessionMappingSummary = v.InferOutput<typeof SessionMappingSummarySchema>

export const SessionMappingSummaryListSchema = v.array(SessionMappingSummarySchema)

export type SessionMappingSummaryList = v.InferOutput<typeof SessionMappingSummaryListSchema>

export const ListStudioSessionMappingsOutputSchema = v.partial(
  v.object({
    SessionMappings: v.intersect([
      SessionMappingSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of session mapping summary objects. Each object includes session mapping details such as creation time, identity type (user or group), and Amazon EMR Studio ID.',
        ),
      ),
    ]),
    Marker: v.intersect([
      MarkerSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token that indicates the next set of results to retrieve.'),
      ),
    ]),
  }),
)

export type ListStudioSessionMappingsOutput = v.InferOutput<
  typeof ListStudioSessionMappingsOutputSchema
>

export const ListStudioSessionMappingsInputSchema = v.partial(
  v.object({
    StudioId: v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(v.any(), v.description('The ID of the Amazon EMR Studio.')),
    ]),
    IdentityType: v.intersect([
      IdentityTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether to return session mappings for users or groups. If not specified, the results include session mapping details for both users and groups.',
        ),
      ),
    ]),
    Marker: v.intersect([
      MarkerSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token that indicates the set of results to retrieve.'),
      ),
    ]),
  }),
)

export type ListStudioSessionMappingsInput = v.InferOutput<
  typeof ListStudioSessionMappingsInputSchema
>

export const StudioSummarySchema = v.pipe(
  v.partial(
    v.object({
      StudioId: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(v.any(), v.description('The ID of the Amazon EMR Studio.')),
      ]),
      Name: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(v.any(), v.description('The name of the Amazon EMR Studio.')),
      ]),
      VpcId: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Virtual Private Cloud (Amazon VPC) associated with the Amazon EMR Studio.',
          ),
        ),
      ]),
      Description: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(v.any(), v.description('The detailed description of the Amazon EMR Studio.')),
      ]),
      Url: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(v.any(), v.description('The unique access URL of the Amazon EMR Studio.')),
      ]),
      AuthMode: v.intersect([
        AuthModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the Studio authenticates users using IAM or IAM Identity Center.',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The time when the Amazon EMR Studio was created.')),
      ]),
    }),
  ),
  v.description(
    'Details for an Amazon EMR Studio, including ID, Name, VPC, and Description. The details do not include subnets, IAM roles, security groups, or tags associated with the Studio.',
  ),
)

export type StudioSummary = v.InferOutput<typeof StudioSummarySchema>

export const StudioSummaryListSchema = v.array(StudioSummarySchema)

export type StudioSummaryList = v.InferOutput<typeof StudioSummaryListSchema>

export const ListStudiosOutputSchema = v.partial(
  v.object({
    Studios: v.intersect([
      StudioSummaryListSchema,
      v.pipe(v.any(), v.description('The list of Studio summary objects.')),
    ]),
    Marker: v.intersect([
      MarkerSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token that indicates the next set of results to retrieve.'),
      ),
    ]),
  }),
)

export type ListStudiosOutput = v.InferOutput<typeof ListStudiosOutputSchema>

export const ListStudiosInputSchema = v.partial(
  v.object({
    Marker: v.intersect([
      MarkerSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token that indicates the set of results to retrieve.'),
      ),
    ]),
  }),
)

export type ListStudiosInput = v.InferOutput<typeof ListStudiosInputSchema>

export const ModifyClusterOutputSchema = v.partial(
  v.object({
    StepConcurrencyLevel: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The number of steps that can be executed concurrently.')),
    ]),
  }),
)

export type ModifyClusterOutput = v.InferOutput<typeof ModifyClusterOutputSchema>

export const ModifyClusterInputSchema = v.object({
  ClusterId: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The unique identifier of the cluster.')),
  ]),
  StepConcurrencyLevel: v.optional(
    v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of steps that can be executed concurrently. You can specify a minimum of 1 step and a maximum of 256 steps. We recommend that you do not change this parameter while steps are running or the <code>ActionOnFailure</code> setting may not behave as expected. For more information see <a>Step$ActionOnFailure</a>.',
        ),
      ),
    ]),
  ),
})

export type ModifyClusterInput = v.InferOutput<typeof ModifyClusterInputSchema>

export const InstanceFleetModifyConfigSchema = v.pipe(
  v.object({
    InstanceFleetId: v.intersect([
      InstanceFleetIdSchema,
      v.pipe(v.any(), v.description('A unique identifier for the instance fleet.')),
    ]),
    TargetOnDemandCapacity: v.optional(
      v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The target capacity of On-Demand units for the instance fleet. For more information see <a>InstanceFleetConfig$TargetOnDemandCapacity</a>.',
          ),
        ),
      ]),
    ),
    TargetSpotCapacity: v.optional(
      v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The target capacity of Spot units for the instance fleet. For more information, see <a>InstanceFleetConfig$TargetSpotCapacity</a>.',
          ),
        ),
      ]),
    ),
    ResizeSpecifications: v.optional(
      v.intersect([
        InstanceFleetResizingSpecificationsSchema,
        v.pipe(v.any(), v.description('The resize specification for the instance fleet.')),
      ]),
    ),
  }),
  v.description(
    '<p>Configuration parameters for an instance fleet modification request.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  ),
)

export type InstanceFleetModifyConfig = v.InferOutput<typeof InstanceFleetModifyConfigSchema>

export const ModifyInstanceFleetInputSchema = v.object({
  ClusterId: v.intersect([
    ClusterIdSchema,
    v.pipe(v.any(), v.description('The unique identifier of the cluster.')),
  ]),
  InstanceFleet: v.intersect([
    InstanceFleetModifyConfigSchema,
    v.pipe(v.any(), v.description('The configuration parameters of the instance fleet.')),
  ]),
})

export type ModifyInstanceFleetInput = v.InferOutput<typeof ModifyInstanceFleetInputSchema>

export const EC2InstanceIdsToTerminateListSchema = v.array(InstanceIdSchema)

export type EC2InstanceIdsToTerminateList = v.InferOutput<
  typeof EC2InstanceIdsToTerminateListSchema
>

export const ReconfigurationTypeSchema = v.picklist(['OVERWRITE', 'MERGE'])

export type ReconfigurationType = v.InferOutput<typeof ReconfigurationTypeSchema>

export const InstanceGroupModifyConfigSchema = v.pipe(
  v.object({
    InstanceGroupId: v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(v.any(), v.description('Unique ID of the instance group to modify.')),
    ]),
    InstanceCount: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Target size for the instance group.')),
      ]),
    ),
    EC2InstanceIdsToTerminate: v.optional(
      v.intersect([
        EC2InstanceIdsToTerminateListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The EC2 InstanceIds to terminate. After you terminate the instances, the instance group will not return to its original requested size.',
          ),
        ),
      ]),
    ),
    ShrinkPolicy: v.optional(
      v.intersect([
        ShrinkPolicySchema,
        v.pipe(v.any(), v.description('Policy for customizing shrink operations.')),
      ]),
    ),
    ReconfigurationType: v.optional(
      v.intersect([
        ReconfigurationTypeSchema,
        v.pipe(
          v.any(),
          v.description('Type of reconfiguration requested. Valid values are MERGE and OVERWRITE.'),
        ),
      ]),
    ),
    Configurations: v.optional(
      v.intersect([
        ConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description('A list of new or modified configurations to apply for an instance group.'),
        ),
      ]),
    ),
  }),
  v.description('Modify the size or configurations of an instance group.'),
)

export type InstanceGroupModifyConfig = v.InferOutput<typeof InstanceGroupModifyConfigSchema>

export const InstanceGroupModifyConfigListSchema = v.array(InstanceGroupModifyConfigSchema)

export type InstanceGroupModifyConfigList = v.InferOutput<
  typeof InstanceGroupModifyConfigListSchema
>

export const ModifyInstanceGroupsInputSchema = v.pipe(
  v.partial(
    v.object({
      ClusterId: v.intersect([
        ClusterIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the cluster to which the instance group belongs.'),
        ),
      ]),
      InstanceGroups: v.intersect([
        InstanceGroupModifyConfigListSchema,
        v.pipe(v.any(), v.description('Instance groups to change.')),
      ]),
    }),
  ),
  v.description('Change the size of some instance groups.'),
)

export type ModifyInstanceGroupsInput = v.InferOutput<typeof ModifyInstanceGroupsInputSchema>

export const PutAutoScalingPolicyOutputSchema = v.partial(
  v.object({
    ClusterId: v.intersect([
      ClusterIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the ID of a cluster. The instance group to which the automatic scaling policy is applied is within this cluster.',
        ),
      ),
    ]),
    InstanceGroupId: v.intersect([
      InstanceGroupIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the ID of the instance group to which the scaling policy is applied.',
        ),
      ),
    ]),
    AutoScalingPolicy: v.intersect([
      AutoScalingPolicyDescriptionSchema,
      v.pipe(v.any(), v.description('The automatic scaling policy definition.')),
    ]),
    ClusterArn: v.intersect([
      ArnTypeSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the cluster.')),
    ]),
  }),
)

export type PutAutoScalingPolicyOutput = v.InferOutput<typeof PutAutoScalingPolicyOutputSchema>

export const PutAutoScalingPolicyInputSchema = v.object({
  ClusterId: v.intersect([
    ClusterIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the ID of a cluster. The instance group to which the automatic scaling policy is applied is within this cluster.',
      ),
    ),
  ]),
  InstanceGroupId: v.intersect([
    InstanceGroupIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the ID of the instance group to which the automatic scaling policy is applied.',
      ),
    ),
  ]),
  AutoScalingPolicy: v.intersect([
    AutoScalingPolicySchema,
    v.pipe(v.any(), v.description('Specifies the definition of the automatic scaling policy.')),
  ]),
})

export type PutAutoScalingPolicyInput = v.InferOutput<typeof PutAutoScalingPolicyInputSchema>

export const PutAutoTerminationPolicyOutputSchema = v.partial(v.object({}))

export type PutAutoTerminationPolicyOutput = v.InferOutput<
  typeof PutAutoTerminationPolicyOutputSchema
>

export const PutAutoTerminationPolicyInputSchema = v.object({
  ClusterId: v.intersect([
    ClusterIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the ID of the Amazon EMR cluster to which the auto-termination policy will be attached.',
      ),
    ),
  ]),
  AutoTerminationPolicy: v.optional(
    v.intersect([
      AutoTerminationPolicySchema,
      v.pipe(
        v.any(),
        v.description('Specifies the auto-termination policy to attach to the cluster.'),
      ),
    ]),
  ),
})

export type PutAutoTerminationPolicyInput = v.InferOutput<
  typeof PutAutoTerminationPolicyInputSchema
>

export const PutBlockPublicAccessConfigurationOutputSchema = v.partial(v.object({}))

export type PutBlockPublicAccessConfigurationOutput = v.InferOutput<
  typeof PutBlockPublicAccessConfigurationOutputSchema
>

export const PutBlockPublicAccessConfigurationInputSchema = v.object({
  BlockPublicAccessConfiguration: v.intersect([
    BlockPublicAccessConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A configuration for Amazon EMR block public access. The configuration applies to all clusters created in your account for the current Region. The configuration specifies whether block public access is enabled. If block public access is enabled, security groups associated with the cluster cannot have rules that allow inbound traffic from 0.0.0.0/0 or ::/0 on a port, unless the port is specified as an exception using <code>PermittedPublicSecurityGroupRuleRanges</code> in the <code>BlockPublicAccessConfiguration</code>. By default, Port 22 (SSH) is an exception, and public access is allowed on this port. You can change this by updating <code>BlockPublicSecurityGroupRules</code> to remove the exception.</p> <note> <p>For accounts that created clusters in a Region before November 25, 2019, block public access is disabled by default in that Region. To use this feature, you must manually enable and configure it. For accounts that did not create an EMR cluster in a Region before this date, block public access is enabled by default in that Region.</p> </note>',
      ),
    ),
  ]),
})

export type PutBlockPublicAccessConfigurationInput = v.InferOutput<
  typeof PutBlockPublicAccessConfigurationInputSchema
>

export const PutManagedScalingPolicyOutputSchema = v.partial(v.object({}))

export type PutManagedScalingPolicyOutput = v.InferOutput<
  typeof PutManagedScalingPolicyOutputSchema
>

export const PutManagedScalingPolicyInputSchema = v.object({
  ClusterId: v.intersect([
    ClusterIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the ID of an EMR cluster where the managed scaling policy is attached. ',
      ),
    ),
  ]),
  ManagedScalingPolicy: v.intersect([
    ManagedScalingPolicySchema,
    v.pipe(v.any(), v.description('Specifies the constraints for the managed scaling policy. ')),
  ]),
})

export type PutManagedScalingPolicyInput = v.InferOutput<typeof PutManagedScalingPolicyInputSchema>

export const RemoveAutoScalingPolicyOutputSchema = v.partial(v.object({}))

export type RemoveAutoScalingPolicyOutput = v.InferOutput<
  typeof RemoveAutoScalingPolicyOutputSchema
>

export const RemoveAutoScalingPolicyInputSchema = v.object({
  ClusterId: v.intersect([
    ClusterIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the ID of a cluster. The instance group to which the automatic scaling policy is applied is within this cluster.',
      ),
    ),
  ]),
  InstanceGroupId: v.intersect([
    InstanceGroupIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the ID of the instance group to which the scaling policy is applied.',
      ),
    ),
  ]),
})

export type RemoveAutoScalingPolicyInput = v.InferOutput<typeof RemoveAutoScalingPolicyInputSchema>

export const RemoveAutoTerminationPolicyOutputSchema = v.partial(v.object({}))

export type RemoveAutoTerminationPolicyOutput = v.InferOutput<
  typeof RemoveAutoTerminationPolicyOutputSchema
>

export const RemoveAutoTerminationPolicyInputSchema = v.object({
  ClusterId: v.intersect([
    ClusterIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the ID of the Amazon EMR cluster from which the auto-termination policy will be removed.',
      ),
    ),
  ]),
})

export type RemoveAutoTerminationPolicyInput = v.InferOutput<
  typeof RemoveAutoTerminationPolicyInputSchema
>

export const RemoveManagedScalingPolicyOutputSchema = v.partial(v.object({}))

export type RemoveManagedScalingPolicyOutput = v.InferOutput<
  typeof RemoveManagedScalingPolicyOutputSchema
>

export const RemoveManagedScalingPolicyInputSchema = v.object({
  ClusterId: v.intersect([
    ClusterIdSchema,
    v.pipe(
      v.any(),
      v.description(
        ' Specifies the ID of the cluster from which the managed scaling policy will be removed. ',
      ),
    ),
  ]),
})

export type RemoveManagedScalingPolicyInput = v.InferOutput<
  typeof RemoveManagedScalingPolicyInputSchema
>

export const RemoveTagsOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('This output indicates the result of removing tags from the resource.'),
)

export type RemoveTagsOutput = v.InferOutput<typeof RemoveTagsOutputSchema>

export const RemoveTagsInputSchema = v.pipe(
  v.object({
    ResourceId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon EMR resource identifier from which tags will be removed. For example, a cluster identifier or an Amazon EMR Studio ID.',
        ),
      ),
    ]),
    TagKeys: v.intersect([
      StringListSchema,
      v.pipe(v.any(), v.description('A list of tag keys to remove from the resource.')),
    ]),
  }),
  v.description('This input identifies an Amazon EMR resource and a list of tags to remove.'),
)

export type RemoveTagsInput = v.InferOutput<typeof RemoveTagsInputSchema>

export const RunJobFlowOutputSchema = v.pipe(
  v.partial(
    v.object({
      JobFlowId: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(v.any(), v.description('A unique identifier for the job flow.')),
      ]),
      ClusterArn: v.intersect([
        ArnTypeSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the cluster.')),
      ]),
    }),
  ),
  v.description(' The result of the <a>RunJobFlow</a> operation. '),
)

export type RunJobFlowOutput = v.InferOutput<typeof RunJobFlowOutputSchema>

export const InstanceFleetConfigListSchema = v.array(InstanceFleetConfigSchema)

export type InstanceFleetConfigList = v.InferOutput<typeof InstanceFleetConfigListSchema>

export const SecurityGroupsListSchema = v.array(XmlStringMaxLen256Schema)

export type SecurityGroupsList = v.InferOutput<typeof SecurityGroupsListSchema>

export const JobFlowInstancesConfigSchema = v.pipe(
  v.partial(
    v.object({
      MasterInstanceType: v.intersect([
        InstanceTypeSchema,
        v.pipe(v.any(), v.description('The EC2 instance type of the master node.')),
      ]),
      SlaveInstanceType: v.intersect([
        InstanceTypeSchema,
        v.pipe(v.any(), v.description('The EC2 instance type of the core and task nodes.')),
      ]),
      InstanceCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of EC2 instances in the cluster.')),
      ]),
      InstanceGroups: v.intersect([
        InstanceGroupConfigListSchema,
        v.pipe(v.any(), v.description('Configuration for the instance groups in a cluster.')),
      ]),
      InstanceFleets: v.intersect([
        InstanceFleetConfigListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note> <p>Describes the EC2 instances and instance configurations for clusters that use the instance fleet configuration.</p>',
          ),
        ),
      ]),
      Ec2KeyName: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the EC2 key pair that can be used to connect to the master node using SSH as the user called "hadoop."',
          ),
        ),
      ]),
      Placement: v.intersect([
        PlacementTypeSchema,
        v.pipe(v.any(), v.description('The Availability Zone in which the cluster runs.')),
      ]),
      KeepJobFlowAliveWhenNoSteps: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the cluster should remain available after completing all steps. Defaults to <code>true</code>. For more information about configuring cluster termination, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-termination.html">Control Cluster Termination</a> in the <i>EMR Management Guide</i>.',
          ),
        ),
      ]),
      TerminationProtected: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether to lock the cluster to prevent the Amazon EC2 instances from being terminated by API call, user intervention, or in the event of a job-flow error.',
          ),
        ),
      ]),
      HadoopVersion: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'Applies only to Amazon EMR release versions earlier than 4.0. The Hadoop version for the cluster. Valid inputs are "0.18" (no longer maintained), "0.20" (no longer maintained), "0.20.205" (no longer maintained), "1.0.3", "2.2.0", or "2.4.0". If you do not set this value, the default of 0.18 is used, unless the <code>AmiVersion</code> parameter is set in the RunJobFlow call, in which case the default version of Hadoop for that AMI version is used.',
          ),
        ),
      ]),
      Ec2SubnetId: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'Applies to clusters that use the uniform instance group configuration. To launch the cluster in Amazon Virtual Private Cloud (Amazon VPC), set this parameter to the identifier of the Amazon VPC subnet where you want the cluster to launch. If you do not specify this value and your account supports EC2-Classic, the cluster launches in EC2-Classic.',
          ),
        ),
      ]),
      Ec2SubnetIds: v.intersect([
        XmlStringMaxLen256ListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Applies to clusters that use the instance fleet configuration. When multiple EC2 subnet IDs are specified, Amazon EMR evaluates them and launches instances in the optimal subnet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
          ),
        ),
      ]),
      EmrManagedMasterSecurityGroup: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the Amazon EC2 security group for the master node. If you specify <code>EmrManagedMasterSecurityGroup</code>, you must also specify <code>EmrManagedSlaveSecurityGroup</code>.',
          ),
        ),
      ]),
      EmrManagedSlaveSecurityGroup: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the Amazon EC2 security group for the core and task nodes. If you specify <code>EmrManagedSlaveSecurityGroup</code>, you must also specify <code>EmrManagedMasterSecurityGroup</code>.',
          ),
        ),
      ]),
      ServiceAccessSecurityGroup: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the Amazon EC2 security group for the Amazon EMR service to access clusters in VPC private subnets.',
          ),
        ),
      ]),
      AdditionalMasterSecurityGroups: v.intersect([
        SecurityGroupsListSchema,
        v.pipe(
          v.any(),
          v.description('A list of additional Amazon EC2 security group IDs for the master node.'),
        ),
      ]),
      AdditionalSlaveSecurityGroups: v.intersect([
        SecurityGroupsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of additional Amazon EC2 security group IDs for the core and task nodes.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "A description of the Amazon EC2 instance on which the cluster (job flow) runs. A valid JobFlowInstancesConfig must contain either InstanceGroups or InstanceFleets. They cannot be used together. You may also have MasterInstanceType, SlaveInstanceType, and InstanceCount (all three must be present), but we don't recommend this configuration.",
  ),
)

export type JobFlowInstancesConfig = v.InferOutput<typeof JobFlowInstancesConfigSchema>

export const BootstrapActionConfigListSchema = v.array(BootstrapActionConfigSchema)

export type BootstrapActionConfigList = v.InferOutput<typeof BootstrapActionConfigListSchema>

export const SupportedProductConfigSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(v.any(), v.description('The name of the product configuration.')),
      ]),
      Args: v.intersect([
        XmlStringListSchema,
        v.pipe(v.any(), v.description('The list of user-supplied arguments.')),
      ]),
    }),
  ),
  v.description(
    'The list of supported product configurations that allow user-supplied arguments. EMR accepts these arguments and forwards them to the corresponding installation script as bootstrap action arguments.',
  ),
)

export type SupportedProductConfig = v.InferOutput<typeof SupportedProductConfigSchema>

export const NewSupportedProductsListSchema = v.array(SupportedProductConfigSchema)

export type NewSupportedProductsList = v.InferOutput<typeof NewSupportedProductsListSchema>

export const RunJobFlowInputSchema = v.pipe(
  v.object({
    Name: v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(v.any(), v.description('The name of the job flow.')),
    ]),
    LogUri: v.optional(
      v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location in Amazon S3 to write the log files of the job flow. If a value is not provided, logs are not created.',
          ),
        ),
      ]),
    ),
    LogEncryptionKmsKeyId: v.optional(
      v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The KMS key used for encrypting log files. If a value is not provided, the logs remain encrypted by AES-256. This attribute is only available with Amazon EMR version 5.30.0 and later, excluding Amazon EMR 6.0.0.',
          ),
        ),
      ]),
    ),
    AdditionalInfo: v.optional(
      v.intersect([
        XmlStringSchema,
        v.pipe(v.any(), v.description('A JSON string for selecting additional features.')),
      ]),
    ),
    AmiVersion: v.optional(
      v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'Applies only to Amazon EMR AMI versions 3.x and 2.x. For Amazon EMR releases 4.0 and later, <code>ReleaseLabel</code> is used. To specify a custom AMI, use <code>CustomAmiID</code>.',
          ),
        ),
      ]),
    ),
    ReleaseLabel: v.optional(
      v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon EMR release label, which determines the version of open-source application packages installed on the cluster. Release labels are in the form <code>emr-x.x.x</code>, where x.x.x is an Amazon EMR release version such as <code>emr-5.14.0</code>. For more information about Amazon EMR release versions and included application versions and features, see <a href="https://docs.aws.amazon.com/emr/latest/ReleaseGuide/">https://docs.aws.amazon.com/emr/latest/ReleaseGuide/</a>. The release label applies only to Amazon EMR releases version 4.0 and later. Earlier versions use <code>AmiVersion</code>.',
          ),
        ),
      ]),
    ),
    Instances: v.intersect([
      JobFlowInstancesConfigSchema,
      v.pipe(
        v.any(),
        v.description('A specification of the number and type of Amazon EC2 instances.'),
      ),
    ]),
    Steps: v.optional(
      v.intersect([
        StepConfigListSchema,
        v.pipe(v.any(), v.description('A list of steps to run.')),
      ]),
    ),
    BootstrapActions: v.optional(
      v.intersect([
        BootstrapActionConfigListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of bootstrap actions to run before Hadoop starts on the cluster nodes.',
          ),
        ),
      ]),
    ),
    SupportedProducts: v.optional(
      v.intersect([
        SupportedProductsListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<note> <p>For Amazon EMR releases 3.x and 2.x. For Amazon EMR releases 4.x and later, use Applications.</p> </note> <p>A list of strings that indicates third-party software to use. For more information, see the <a href="https://docs.aws.amazon.com/emr/latest/DeveloperGuide/emr-dg.pdf">Amazon EMR Developer Guide</a>. Currently supported values are:</p> <ul> <li> <p>"mapr-m3" - launch the job flow using MapR M3 Edition.</p> </li> <li> <p>"mapr-m5" - launch the job flow using MapR M5 Edition.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    NewSupportedProducts: v.optional(
      v.intersect([
        NewSupportedProductsListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<note> <p>For Amazon EMR releases 3.x and 2.x. For Amazon EMR releases 4.x and later, use Applications.</p> </note> <p>A list of strings that indicates third-party software to use with the job flow that accepts a user argument list. EMR accepts and forwards the argument list to the corresponding installation script as bootstrap action arguments. For more information, see "Launch a Job Flow on the MapR Distribution for Hadoop" in the <a href="https://docs.aws.amazon.com/emr/latest/DeveloperGuide/emr-dg.pdf">Amazon EMR Developer Guide</a>. Supported values are:</p> <ul> <li> <p>"mapr-m3" - launch the cluster using MapR M3 Edition.</p> </li> <li> <p>"mapr-m5" - launch the cluster using MapR M5 Edition.</p> </li> <li> <p>"mapr" with the user arguments specifying "--edition,m3" or "--edition,m5" - launch the job flow using MapR M3 or M5 Edition respectively.</p> </li> <li> <p>"mapr-m7" - launch the cluster using MapR M7 Edition.</p> </li> <li> <p>"hunk" - launch the cluster with the Hunk Big Data Analytics Platform.</p> </li> <li> <p>"hue"- launch the cluster with Hue installed.</p> </li> <li> <p>"spark" - launch the cluster with Apache Spark installed.</p> </li> <li> <p>"ganglia" - launch the cluster with the Ganglia Monitoring System installed.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Applications: v.optional(
      v.intersect([
        ApplicationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Applies to Amazon EMR releases 4.0 and later. A case-insensitive list of applications for Amazon EMR to install and configure when launching the cluster. For a list of applications available for each Amazon EMR release version, see the <a href="https://docs.aws.amazon.com/emr/latest/ReleaseGuide/">Amazon EMRRelease Guide</a>.',
          ),
        ),
      ]),
    ),
    Configurations: v.optional(
      v.intersect([
        ConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'For Amazon EMR releases 4.0 and later. The list of configurations supplied for the EMR cluster you are creating.',
          ),
        ),
      ]),
    ),
    VisibleToAllUsers: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<important> <p>The VisibleToAllUsers parameter is no longer supported. By default, the value is set to <code>true</code>. Setting it to <code>false</code> now has no effect.</p> </important> <p>Set this value to <code>true</code> so that IAM principals in the Amazon Web Services account associated with the cluster can perform EMR actions on the cluster that their IAM policies allow. This value defaults to <code>true</code> for clusters created using the EMR API or the CLI <a href="https://docs.aws.amazon.com/cli/latest/reference/emr/create-cluster.html">create-cluster</a> command.</p> <p>When set to <code>false</code>, only the IAM principal that created the cluster and the Amazon Web Services account root user can perform EMR actions for the cluster, regardless of the IAM permissions policies attached to other IAM principals. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/security_iam_emr-with-iam.html#security_set_visible_to_all_users">Understanding the EMR Cluster VisibleToAllUsers Setting</a> in the <i>Amazon EMRManagement Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    JobFlowRole: v.optional(
      v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Also called instance profile and EC2 role. An IAM role for an EMR cluster. The EC2 instances of the cluster assume this role. The default role is <code>EMR_EC2_DefaultRole</code>. In order to use the default role, you must have already created it using the CLI or console.',
          ),
        ),
      ]),
    ),
    ServiceRole: v.optional(
      v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The IAM role that Amazon EMR assumes in order to access Amazon Web Services resources on your behalf. If you've created a custom service role path, you must specify it for the service role when you launch your cluster.",
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags to associate with a cluster and propagate to Amazon EC2 instances.',
          ),
        ),
      ]),
    ),
    SecurityConfiguration: v.optional(
      v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description('The name of a security configuration to apply to the cluster.'),
        ),
      ]),
    ),
    AutoScalingRole: v.optional(
      v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An IAM role for automatic scaling policies. The default role is <code>EMR_AutoScaling_DefaultRole</code>. The IAM role provides permissions that the automatic scaling feature requires to launch and terminate EC2 instances in an instance group.',
          ),
        ),
      ]),
    ),
    ScaleDownBehavior: v.optional(
      v.intersect([
        ScaleDownBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the way that individual Amazon EC2 instances terminate when an automatic scale-in activity occurs or an instance group is resized. <code>TERMINATE_AT_INSTANCE_HOUR</code> indicates that Amazon EMR terminates nodes at the instance-hour boundary, regardless of when the request to terminate the instance was submitted. This option is only available with Amazon EMR 5.1.0 and later and is the default for clusters created using that version. <code>TERMINATE_AT_TASK_COMPLETION</code> indicates that Amazon EMR adds nodes to a deny list and drains tasks from nodes before terminating the Amazon EC2 instances, regardless of the instance-hour boundary. With either behavior, Amazon EMR removes the least active nodes first and blocks instance termination if it could lead to HDFS corruption. <code>TERMINATE_AT_TASK_COMPLETION</code> available only in Amazon EMR version 4.1.0 and later, and is the default for versions of Amazon EMR earlier than 5.1.0.',
          ),
        ),
      ]),
    ),
    CustomAmiId: v.optional(
      v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Available only in Amazon EMR version 5.7.0 and later. The ID of a custom Amazon EBS-backed Linux AMI. If specified, Amazon EMR uses this AMI when it launches cluster EC2 instances. For more information about custom AMIs in Amazon EMR, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-custom-ami.html">Using a Custom AMI</a> in the <i>Amazon EMR Management Guide</i>. If omitted, the cluster uses the base Linux AMI for the <code>ReleaseLabel</code> specified. For Amazon EMR versions 2.x and 3.x, use <code>AmiVersion</code> instead.</p> <p>For information about creating a custom AMI, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/creating-an-ami-ebs.html">Creating an Amazon EBS-Backed Linux AMI</a> in the <i>Amazon Elastic Compute Cloud User Guide for Linux Instances</i>. For information about finding an AMI ID, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/finding-an-ami.html">Finding a Linux AMI</a>. </p>',
          ),
        ),
      ]),
    ),
    EbsRootVolumeSize: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The size, in GiB, of the Amazon EBS root device volume of the Linux AMI that is used for each EC2 instance. Available in Amazon EMR version 4.x and later.',
          ),
        ),
      ]),
    ),
    RepoUpgradeOnBoot: v.optional(
      v.intersect([
        RepoUpgradeOnBootSchema,
        v.pipe(
          v.any(),
          v.description(
            'Applies only when <code>CustomAmiID</code> is used. Specifies which updates from the Amazon Linux AMI package repositories to apply automatically when the instance boots using the AMI. If omitted, the default is <code>SECURITY</code>, which indicates that only security updates are applied. If <code>NONE</code> is specified, no updates are applied, and all updates must be applied manually.',
          ),
        ),
      ]),
    ),
    KerberosAttributes: v.optional(
      v.intersect([
        KerberosAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Attributes for Kerberos configuration when Kerberos authentication is enabled using a security configuration. For more information see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-kerberos.html">Use Kerberos Authentication</a> in the <i>Amazon EMR Management Guide</i>.',
          ),
        ),
      ]),
    ),
    StepConcurrencyLevel: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the number of steps that can be executed concurrently. The default value is <code>1</code>. The maximum value is <code>256</code>.',
          ),
        ),
      ]),
    ),
    ManagedScalingPolicy: v.optional(
      v.intersect([
        ManagedScalingPolicySchema,
        v.pipe(
          v.any(),
          v.description(' The specified managed scaling policy for an Amazon EMR cluster. '),
        ),
      ]),
    ),
    PlacementGroupConfigs: v.optional(
      v.intersect([
        PlacementGroupConfigListSchema,
        v.pipe(
          v.any(),
          v.description('The specified placement group configuration for an Amazon EMR cluster.'),
        ),
      ]),
    ),
    AutoTerminationPolicy: v.optional(AutoTerminationPolicySchema),
    OSReleaseLabel: v.optional(
      v.intersect([
        XmlStringMaxLen256Schema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies a particular Amazon Linux release for all nodes in a cluster launch RunJobFlow request. If a release is not specified, Amazon EMR uses the latest validated Amazon Linux release for cluster launch.',
          ),
        ),
      ]),
    ),
  }),
  v.description(' Input to the <a>RunJobFlow</a> operation. '),
)

export type RunJobFlowInput = v.InferOutput<typeof RunJobFlowInputSchema>

export const SetTerminationProtectionInputSchema = v.pipe(
  v.object({
    JobFlowIds: v.intersect([
      XmlStringListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A list of strings that uniquely identify the clusters to protect. This identifier is returned by <a>RunJobFlow</a> and can also be obtained from <a>DescribeJobFlows</a> . ',
        ),
      ),
    ]),
    TerminationProtected: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Boolean that indicates whether to protect the cluster and prevent the Amazon EC2 instances in the cluster from shutting down due to API calls, user intervention, or job-flow error.',
        ),
      ),
    ]),
  }),
  v.description(' The input argument to the <a>TerminationProtection</a> operation. '),
)

export type SetTerminationProtectionInput = v.InferOutput<
  typeof SetTerminationProtectionInputSchema
>

export const SetVisibleToAllUsersInputSchema = v.pipe(
  v.object({
    JobFlowIds: v.intersect([
      XmlStringListSchema,
      v.pipe(v.any(), v.description('The unique identifier of the job flow (cluster).')),
    ]),
    VisibleToAllUsers: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value of <code>true</code> indicates that an IAM principal in the Amazon Web Services account can perform EMR actions on the cluster that the IAM policies attached to the principal allow. A value of <code>false</code> indicates that only the IAM principal that created the cluster and the Amazon Web Services root user can perform EMR actions on the cluster.',
        ),
      ),
    ]),
  }),
  v.description('The input to the SetVisibleToAllUsers action.'),
)

export type SetVisibleToAllUsersInput = v.InferOutput<typeof SetVisibleToAllUsersInputSchema>

export const StartNotebookExecutionOutputSchema = v.partial(
  v.object({
    NotebookExecutionId: v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(v.any(), v.description('The unique identifier of the notebook execution.')),
    ]),
  }),
)

export type StartNotebookExecutionOutput = v.InferOutput<typeof StartNotebookExecutionOutputSchema>

export const StartNotebookExecutionInputSchema = v.object({
  EditorId: v.intersect([
    XmlStringMaxLen256Schema,
    v.pipe(
      v.any(),
      v.description('The unique identifier of the EMR Notebook to use for notebook execution.'),
    ),
  ]),
  RelativePath: v.intersect([
    XmlStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The path and file name of the notebook file for this execution, relative to the path specified for the EMR Notebook. For example, if you specify a path of <code>s3://MyBucket/MyNotebooks</code> when you create an EMR Notebook for a notebook with an ID of <code>e-ABCDEFGHIJK1234567890ABCD</code> (the <code>EditorID</code> of this request), and you specify a <code>RelativePath</code> of <code>my_notebook_executions/notebook_execution.ipynb</code>, the location of the file for the notebook execution is <code>s3://MyBucket/MyNotebooks/e-ABCDEFGHIJK1234567890ABCD/my_notebook_executions/notebook_execution.ipynb</code>.',
      ),
    ),
  ]),
  NotebookExecutionName: v.optional(
    v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(v.any(), v.description('An optional name for the notebook execution.')),
    ]),
  ),
  NotebookParams: v.optional(
    v.intersect([
      XmlStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Input parameters in JSON format passed to the EMR Notebook at runtime for execution.',
        ),
      ),
    ]),
  ),
  ExecutionEngine: v.intersect([
    ExecutionEngineConfigSchema,
    v.pipe(
      v.any(),
      v.description('Specifies the execution engine (cluster) that runs the notebook execution.'),
    ),
  ]),
  ServiceRole: v.intersect([
    XmlStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name or ARN of the IAM role that is used as the service role for Amazon EMR (the EMR role) for the notebook execution.',
      ),
    ),
  ]),
  NotebookInstanceSecurityGroupId: v.optional(
    v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of the Amazon EC2 security group to associate with the EMR Notebook for this notebook execution.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of tags associated with a notebook execution. Tags are user-defined key-value pairs that consist of a required key string with a maximum of 128 characters and an optional value string with a maximum of 256 characters.',
        ),
      ),
    ]),
  ),
})

export type StartNotebookExecutionInput = v.InferOutput<typeof StartNotebookExecutionInputSchema>

export const StopNotebookExecutionInputSchema = v.object({
  NotebookExecutionId: v.intersect([
    XmlStringMaxLen256Schema,
    v.pipe(v.any(), v.description('The unique identifier of the notebook execution.')),
  ]),
})

export type StopNotebookExecutionInput = v.InferOutput<typeof StopNotebookExecutionInputSchema>

export const TerminateJobFlowsInputSchema = v.pipe(
  v.object({
    JobFlowIds: v.intersect([
      XmlStringListSchema,
      v.pipe(v.any(), v.description('A list of job flows to be shut down.')),
    ]),
  }),
  v.description(' Input to the <a>TerminateJobFlows</a> operation. '),
)

export type TerminateJobFlowsInput = v.InferOutput<typeof TerminateJobFlowsInputSchema>

export const UpdateStudioInputSchema = v.object({
  StudioId: v.intersect([
    XmlStringMaxLen256Schema,
    v.pipe(v.any(), v.description('The ID of the Amazon EMR Studio to update.')),
  ]),
  Name: v.optional(
    v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(v.any(), v.description('A descriptive name for the Amazon EMR Studio.')),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(v.any(), v.description('A detailed description to assign to the Amazon EMR Studio.')),
    ]),
  ),
  SubnetIds: v.optional(
    v.intersect([
      SubnetIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of subnet IDs to associate with the Amazon EMR Studio. The list can include new subnet IDs, but must also include all of the subnet IDs previously associated with the Studio. The list order does not matter. A Studio can have a maximum of 5 subnets. The subnets must belong to the same VPC as the Studio. ',
        ),
      ),
    ]),
  ),
  DefaultS3Location: v.optional(
    v.intersect([
      XmlStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon S3 location to back up Workspaces and notebook files for the Amazon EMR Studio.',
        ),
      ),
    ]),
  ),
})

export type UpdateStudioInput = v.InferOutput<typeof UpdateStudioInputSchema>

export const UpdateStudioSessionMappingInputSchema = v.object({
  StudioId: v.intersect([
    XmlStringMaxLen256Schema,
    v.pipe(v.any(), v.description('The ID of the Amazon EMR Studio.')),
  ]),
  IdentityId: v.optional(
    v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(
        v.any(),
        v.description(
          'The globally unique identifier (GUID) of the user or group. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserId">UserId</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-GroupId">GroupId</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified.',
        ),
      ),
    ]),
  ),
  IdentityName: v.optional(
    v.intersect([
      XmlStringMaxLen256Schema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the user or group to update. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserName">UserName</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-DisplayName">DisplayName</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified.',
        ),
      ),
    ]),
  ),
  IdentityType: v.intersect([
    IdentityTypeSchema,
    v.pipe(
      v.any(),
      v.description('Specifies whether the identity to update is a user or a group.'),
    ),
  ]),
  SessionPolicyArn: v.intersect([
    XmlStringMaxLen256Schema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the session policy to associate with the specified user or group.',
      ),
    ),
  ]),
})

export type UpdateStudioSessionMappingInput = v.InferOutput<
  typeof UpdateStudioSessionMappingInputSchema
>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetElasticMapReduceAddInstanceFleetHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.AddInstanceFleet'),
  }),
  json: AddInstanceFleetInputSchema,
  response: AddInstanceFleetOutputSchema,
})

export const postXAmzTargetElasticMapReduceAddInstanceGroupsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.AddInstanceGroups'),
  }),
  json: AddInstanceGroupsInputSchema,
  response: AddInstanceGroupsOutputSchema,
})

export const postXAmzTargetElasticMapReduceAddJobFlowStepsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.AddJobFlowSteps'),
  }),
  json: AddJobFlowStepsInputSchema,
  response: AddJobFlowStepsOutputSchema,
})

export const postXAmzTargetElasticMapReduceAddTagsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.AddTags'),
  }),
  json: AddTagsInputSchema,
  response: AddTagsOutputSchema,
})

export const postXAmzTargetElasticMapReduceCancelStepsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.CancelSteps'),
  }),
  json: CancelStepsInputSchema,
  response: CancelStepsOutputSchema,
})

export const postXAmzTargetElasticMapReduceCreateSecurityConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.CreateSecurityConfiguration'),
  }),
  json: CreateSecurityConfigurationInputSchema,
  response: CreateSecurityConfigurationOutputSchema,
})

export const postXAmzTargetElasticMapReduceCreateStudioHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.CreateStudio'),
  }),
  json: CreateStudioInputSchema,
  response: CreateStudioOutputSchema,
})

export const postXAmzTargetElasticMapReduceCreateStudioSessionMappingHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.CreateStudioSessionMapping'),
  }),
  json: CreateStudioSessionMappingInputSchema,
})

export const postXAmzTargetElasticMapReduceDeleteSecurityConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.DeleteSecurityConfiguration'),
  }),
  json: DeleteSecurityConfigurationInputSchema,
  response: DeleteSecurityConfigurationOutputSchema,
})

export const postXAmzTargetElasticMapReduceDeleteStudioHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.DeleteStudio'),
  }),
  json: DeleteStudioInputSchema,
})

export const postXAmzTargetElasticMapReduceDeleteStudioSessionMappingHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.DeleteStudioSessionMapping'),
  }),
  json: DeleteStudioSessionMappingInputSchema,
})

export const postXAmzTargetElasticMapReduceDescribeClusterHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.DescribeCluster'),
  }),
  json: DescribeClusterInputSchema,
  response: DescribeClusterOutputSchema,
})

export const postXAmzTargetElasticMapReduceDescribeJobFlowsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.DescribeJobFlows'),
  }),
  json: DescribeJobFlowsInputSchema,
  response: DescribeJobFlowsOutputSchema,
})

export const postXAmzTargetElasticMapReduceDescribeNotebookExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.DescribeNotebookExecution'),
  }),
  json: DescribeNotebookExecutionInputSchema,
  response: DescribeNotebookExecutionOutputSchema,
})

export const postXAmzTargetElasticMapReduceDescribeReleaseLabelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.DescribeReleaseLabel'),
  }),
  json: DescribeReleaseLabelInputSchema,
  response: DescribeReleaseLabelOutputSchema,
})

export const postXAmzTargetElasticMapReduceDescribeSecurityConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.DescribeSecurityConfiguration'),
  }),
  json: DescribeSecurityConfigurationInputSchema,
  response: DescribeSecurityConfigurationOutputSchema,
})

export const postXAmzTargetElasticMapReduceDescribeStepHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.DescribeStep'),
  }),
  json: DescribeStepInputSchema,
  response: DescribeStepOutputSchema,
})

export const postXAmzTargetElasticMapReduceDescribeStudioHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.DescribeStudio'),
  }),
  json: DescribeStudioInputSchema,
  response: DescribeStudioOutputSchema,
})

export const postXAmzTargetElasticMapReduceGetAutoTerminationPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.GetAutoTerminationPolicy'),
  }),
  json: GetAutoTerminationPolicyInputSchema,
  response: GetAutoTerminationPolicyOutputSchema,
})

export const postXAmzTargetElasticMapReduceGetBlockPublicAccessConfigurationHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ElasticMapReduce.GetBlockPublicAccessConfiguration'),
    }),
    json: GetBlockPublicAccessConfigurationInputSchema,
    response: GetBlockPublicAccessConfigurationOutputSchema,
  },
)

export const postXAmzTargetElasticMapReduceGetClusterSessionCredentialsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.GetClusterSessionCredentials'),
  }),
  json: GetClusterSessionCredentialsInputSchema,
  response: GetClusterSessionCredentialsOutputSchema,
})

export const postXAmzTargetElasticMapReduceGetManagedScalingPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.GetManagedScalingPolicy'),
  }),
  json: GetManagedScalingPolicyInputSchema,
  response: GetManagedScalingPolicyOutputSchema,
})

export const postXAmzTargetElasticMapReduceGetStudioSessionMappingHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.GetStudioSessionMapping'),
  }),
  json: GetStudioSessionMappingInputSchema,
  response: GetStudioSessionMappingOutputSchema,
})

export const postXAmzTargetElasticMapReduceListBootstrapActionsHandler = defineHandler({
  query: v.partial(v.object({ Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.ListBootstrapActions'),
  }),
  json: ListBootstrapActionsInputSchema,
  response: ListBootstrapActionsOutputSchema,
})

export const postXAmzTargetElasticMapReduceListClustersHandler = defineHandler({
  query: v.partial(v.object({ Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.ListClusters'),
  }),
  json: ListClustersInputSchema,
  response: ListClustersOutputSchema,
})

export const postXAmzTargetElasticMapReduceListInstanceFleetsHandler = defineHandler({
  query: v.partial(v.object({ Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.ListInstanceFleets'),
  }),
  json: ListInstanceFleetsInputSchema,
  response: ListInstanceFleetsOutputSchema,
})

export const postXAmzTargetElasticMapReduceListInstanceGroupsHandler = defineHandler({
  query: v.partial(v.object({ Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.ListInstanceGroups'),
  }),
  json: ListInstanceGroupsInputSchema,
  response: ListInstanceGroupsOutputSchema,
})

export const postXAmzTargetElasticMapReduceListInstancesHandler = defineHandler({
  query: v.partial(v.object({ Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.ListInstances'),
  }),
  json: ListInstancesInputSchema,
  response: ListInstancesOutputSchema,
})

export const postXAmzTargetElasticMapReduceListNotebookExecutionsHandler = defineHandler({
  query: v.partial(v.object({ Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.ListNotebookExecutions'),
  }),
  json: ListNotebookExecutionsInputSchema,
  response: ListNotebookExecutionsOutputSchema,
})

export const postXAmzTargetElasticMapReduceListReleaseLabelsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.ListReleaseLabels'),
  }),
  json: ListReleaseLabelsInputSchema,
  response: ListReleaseLabelsOutputSchema,
})

export const postXAmzTargetElasticMapReduceListSecurityConfigurationsHandler = defineHandler({
  query: v.partial(v.object({ Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.ListSecurityConfigurations'),
  }),
  json: ListSecurityConfigurationsInputSchema,
  response: ListSecurityConfigurationsOutputSchema,
})

export const postXAmzTargetElasticMapReduceListStepsHandler = defineHandler({
  query: v.partial(v.object({ Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.ListSteps'),
  }),
  json: ListStepsInputSchema,
  response: ListStepsOutputSchema,
})

export const postXAmzTargetElasticMapReduceListStudioSessionMappingsHandler = defineHandler({
  query: v.partial(v.object({ Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.ListStudioSessionMappings'),
  }),
  json: ListStudioSessionMappingsInputSchema,
  response: ListStudioSessionMappingsOutputSchema,
})

export const postXAmzTargetElasticMapReduceListStudiosHandler = defineHandler({
  query: v.partial(v.object({ Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.ListStudios'),
  }),
  json: ListStudiosInputSchema,
  response: ListStudiosOutputSchema,
})

export const postXAmzTargetElasticMapReduceModifyClusterHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.ModifyCluster'),
  }),
  json: ModifyClusterInputSchema,
  response: ModifyClusterOutputSchema,
})

export const postXAmzTargetElasticMapReduceModifyInstanceFleetHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.ModifyInstanceFleet'),
  }),
  json: ModifyInstanceFleetInputSchema,
})

export const postXAmzTargetElasticMapReduceModifyInstanceGroupsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.ModifyInstanceGroups'),
  }),
  json: ModifyInstanceGroupsInputSchema,
})

export const postXAmzTargetElasticMapReducePutAutoScalingPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.PutAutoScalingPolicy'),
  }),
  json: PutAutoScalingPolicyInputSchema,
  response: PutAutoScalingPolicyOutputSchema,
})

export const postXAmzTargetElasticMapReducePutAutoTerminationPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.PutAutoTerminationPolicy'),
  }),
  json: PutAutoTerminationPolicyInputSchema,
  response: PutAutoTerminationPolicyOutputSchema,
})

export const postXAmzTargetElasticMapReducePutBlockPublicAccessConfigurationHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ElasticMapReduce.PutBlockPublicAccessConfiguration'),
    }),
    json: PutBlockPublicAccessConfigurationInputSchema,
    response: PutBlockPublicAccessConfigurationOutputSchema,
  },
)

export const postXAmzTargetElasticMapReducePutManagedScalingPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.PutManagedScalingPolicy'),
  }),
  json: PutManagedScalingPolicyInputSchema,
  response: PutManagedScalingPolicyOutputSchema,
})

export const postXAmzTargetElasticMapReduceRemoveAutoScalingPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.RemoveAutoScalingPolicy'),
  }),
  json: RemoveAutoScalingPolicyInputSchema,
  response: RemoveAutoScalingPolicyOutputSchema,
})

export const postXAmzTargetElasticMapReduceRemoveAutoTerminationPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.RemoveAutoTerminationPolicy'),
  }),
  json: RemoveAutoTerminationPolicyInputSchema,
  response: RemoveAutoTerminationPolicyOutputSchema,
})

export const postXAmzTargetElasticMapReduceRemoveManagedScalingPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.RemoveManagedScalingPolicy'),
  }),
  json: RemoveManagedScalingPolicyInputSchema,
  response: RemoveManagedScalingPolicyOutputSchema,
})

export const postXAmzTargetElasticMapReduceRemoveTagsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.RemoveTags'),
  }),
  json: RemoveTagsInputSchema,
  response: RemoveTagsOutputSchema,
})

export const postXAmzTargetElasticMapReduceRunJobFlowHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.RunJobFlow'),
  }),
  json: RunJobFlowInputSchema,
  response: RunJobFlowOutputSchema,
})

export const postXAmzTargetElasticMapReduceSetTerminationProtectionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.SetTerminationProtection'),
  }),
  json: SetTerminationProtectionInputSchema,
})

export const postXAmzTargetElasticMapReduceSetVisibleToAllUsersHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.SetVisibleToAllUsers'),
  }),
  json: SetVisibleToAllUsersInputSchema,
})

export const postXAmzTargetElasticMapReduceStartNotebookExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.StartNotebookExecution'),
  }),
  json: StartNotebookExecutionInputSchema,
  response: StartNotebookExecutionOutputSchema,
})

export const postXAmzTargetElasticMapReduceStopNotebookExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.StopNotebookExecution'),
  }),
  json: StopNotebookExecutionInputSchema,
})

export const postXAmzTargetElasticMapReduceTerminateJobFlowsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.TerminateJobFlows'),
  }),
  json: TerminateJobFlowsInputSchema,
})

export const postXAmzTargetElasticMapReduceUpdateStudioHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.UpdateStudio'),
  }),
  json: UpdateStudioInputSchema,
})

export const postXAmzTargetElasticMapReduceUpdateStudioSessionMappingHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ElasticMapReduce.UpdateStudioSessionMapping'),
  }),
  json: UpdateStudioSessionMappingInputSchema,
})
