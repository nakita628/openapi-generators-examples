import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const XmlStringMaxLen256Schema = z.string().min(0).max(256)

export type XmlStringMaxLen256 = z.infer<typeof XmlStringMaxLen256Schema>

export const InstanceFleetIdSchema = z.string()

export type InstanceFleetId = z.infer<typeof InstanceFleetIdSchema>

export const ArnTypeSchema = z.string().min(20).max(2048)

export type ArnType = z.infer<typeof ArnTypeSchema>

export const AddInstanceFleetOutputSchema = z.object({
  ClusterId: z
    .intersection(
      XmlStringMaxLen256Schema,
      z.any().meta({ description: 'The unique identifier of the cluster.' }),
    )
    .exactOptional(),
  InstanceFleetId: z
    .intersection(
      InstanceFleetIdSchema,
      z.any().meta({ description: 'The unique identifier of the instance fleet.' }),
    )
    .exactOptional(),
  ClusterArn: z
    .intersection(
      ArnTypeSchema,
      z.any().meta({ description: 'The Amazon Resource Name of the cluster.' }),
    )
    .exactOptional(),
})

export type AddInstanceFleetOutput = z.infer<typeof AddInstanceFleetOutputSchema>

export const InstanceFleetTypeSchema = z.enum(['MASTER', 'CORE', 'TASK'])

export type InstanceFleetType = z.infer<typeof InstanceFleetTypeSchema>

export const WholeNumberSchema = z.int().min(0)

export type WholeNumber = z.infer<typeof WholeNumberSchema>

export const InstanceTypeSchema = z.string().min(1).max(256)

export type InstanceType = z.infer<typeof InstanceTypeSchema>

export const NonNegativeDoubleSchema = z.number().min(0)

export type NonNegativeDouble = z.infer<typeof NonNegativeDoubleSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const ThroughputValSchema = z.int().min(0)

export type ThroughputVal = z.infer<typeof ThroughputValSchema>

export const VolumeSpecificationSchema = z
  .object({
    VolumeType: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The volume type. Volume types supported are gp3, gp2, io1, st1, sc1, and standard.',
        }),
    ),
    Iops: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The number of I/O operations per second (IOPS) that the volume supports.',
          }),
      )
      .exactOptional(),
    SizeInGB: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The volume size, in gibibytes (GiB). This can be a number from 1 - 1024. If the volume type is EBS-optimized, the minimum value is 10.',
        }),
    ),
    Throughput: z
      .intersection(
        ThroughputValSchema,
        z
          .any()
          .meta({
            description:
              'The throughput, in mebibyte per second (MiB/s). This optional parameter can be a number from 125 - 1000 and is valid only for gp3 volumes.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'EBS volume specifications such as volume type, IOPS, size (GiB) and throughput (MiB/s) that are requested for the EBS volume attached to an EC2 instance in the cluster.',
  })

export type VolumeSpecification = z.infer<typeof VolumeSpecificationSchema>

export const EbsBlockDeviceConfigSchema = z
  .object({
    VolumeSpecification: z.intersection(
      VolumeSpecificationSchema,
      z
        .any()
        .meta({
          description:
            'EBS volume specifications such as volume type, IOPS, size (GiB) and throughput (MiB/s) that are requested for the EBS volume attached to an EC2 instance in the cluster.',
        }),
    ),
    VolumesPerInstance: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Number of EBS volumes with a specific volume configuration that are associated with every instance in the instance group',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration of requested EBS block device associated with the instance group with count of volumes that are associated to every instance.',
  })

export type EbsBlockDeviceConfig = z.infer<typeof EbsBlockDeviceConfigSchema>

export const EbsBlockDeviceConfigListSchema = z.array(EbsBlockDeviceConfigSchema)

export type EbsBlockDeviceConfigList = z.infer<typeof EbsBlockDeviceConfigListSchema>

export const BooleanObjectSchema = z.boolean()

export type BooleanObject = z.infer<typeof BooleanObjectSchema>

export const EbsConfigurationSchema = z
  .object({
    EbsBlockDeviceConfigs: z
      .intersection(
        EbsBlockDeviceConfigListSchema,
        z
          .any()
          .meta({
            description:
              'An array of Amazon EBS volume specifications attached to a cluster instance.',
          }),
      )
      .exactOptional(),
    EbsOptimized: z
      .intersection(
        BooleanObjectSchema,
        z.any().meta({ description: 'Indicates whether an Amazon EBS volume is EBS-optimized.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The Amazon EBS configuration of a cluster instance.' })

export type EbsConfiguration = z.infer<typeof EbsConfigurationSchema>

export const StringMapSchema = z.record(z.string(), StringSchema)

export type StringMap = z.infer<typeof StringMapSchema>

type ConfigurationListType = z.infer<typeof ConfigurationSchema>[]

export const ConfigurationListSchema: z.ZodType<ConfigurationListType> = z.array(
  z.lazy(() => ConfigurationSchema),
)

export type ConfigurationList = z.infer<typeof ConfigurationListSchema>

type ConfigurationType = {
  Classification?: z.infer<typeof StringSchema> & { [key: string]: unknown }
  Configurations?: z.infer<typeof ConfigurationListSchema> & { [key: string]: unknown }
  Properties?: z.infer<typeof StringMapSchema> & { [key: string]: unknown }
}

export const ConfigurationSchema: z.ZodType<ConfigurationType> = z
  .object({
    Classification: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The classification within a configuration.' }),
      )
      .exactOptional(),
    Configurations: z
      .intersection(
        z.lazy(() => ConfigurationListSchema),
        z
          .any()
          .meta({
            description:
              'A list of additional configurations to apply within a configuration object.',
          }),
      )
      .exactOptional(),
    Properties: z
      .intersection(
        StringMapSchema,
        z
          .any()
          .meta({
            description: 'A set of properties specified within a configuration classification.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<note> <p>Amazon EMR releases 4.x or later.</p> </note> <p>An optional configuration specification to be used when provisioning cluster instances, which can include configurations for applications and software bundled with Amazon EMR. A configuration consists of a classification, properties, and optional nested configurations. A classification refers to an application-specific configuration file. Properties are the settings you want to change in that file. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-configure-apps.html">Configuring Applications</a>.</p>',
  })

export type Configuration = z.infer<typeof ConfigurationSchema>

export const InstanceTypeConfigSchema = z
  .object({
    InstanceType: z.intersection(
      InstanceTypeSchema,
      z.any().meta({ description: 'An EC2 instance type, such as <code>m3.xlarge</code>. ' }),
    ),
    WeightedCapacity: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              'The number of units that a provisioned instance of this type provides toward fulfilling the target capacities defined in <a>InstanceFleetConfig</a>. This value is 1 for a master instance fleet, and must be 1 or greater for core and task instance fleets. Defaults to 1 if not specified. ',
          }),
      )
      .exactOptional(),
    BidPrice: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'The bid price for each EC2 Spot Instance type as defined by <code>InstanceType</code>. Expressed in USD. If neither <code>BidPrice</code> nor <code>BidPriceAsPercentageOfOnDemandPrice</code> is provided, <code>BidPriceAsPercentageOfOnDemandPrice</code> defaults to 100%. ',
          }),
      )
      .exactOptional(),
    BidPriceAsPercentageOfOnDemandPrice: z
      .intersection(
        NonNegativeDoubleSchema,
        z
          .any()
          .meta({
            description:
              'The bid price, as a percentage of On-Demand price, for each EC2 Spot Instance as defined by <code>InstanceType</code>. Expressed as a number (for example, 20 specifies 20%). If neither <code>BidPrice</code> nor <code>BidPriceAsPercentageOfOnDemandPrice</code> is provided, <code>BidPriceAsPercentageOfOnDemandPrice</code> defaults to 100%.',
          }),
      )
      .exactOptional(),
    EbsConfiguration: z
      .intersection(
        EbsConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration of Amazon Elastic Block Store (Amazon EBS) attached to each instance as defined by <code>InstanceType</code>. ',
          }),
      )
      .exactOptional(),
    Configurations: z
      .intersection(
        ConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              'A configuration classification that applies when provisioning cluster instances, which can include configurations for applications and software that run on the cluster.',
          }),
      )
      .exactOptional(),
    CustomAmiId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z.any().meta({ description: 'The custom AMI ID to use for the instance type.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>An instance type configuration for each instance type in an instance fleet, which determines the EC2 instances Amazon EMR attempts to provision to fulfill On-Demand and Spot target capacities. When you use an allocation strategy, you can include a maximum of 30 instance type configurations for a fleet. For more information about how to use an allocation strategy, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-instance-fleet.html">Configure Instance Fleets</a>. Without an allocation strategy, you may specify a maximum of five instance type configurations for a fleet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  })

export type InstanceTypeConfig = z.infer<typeof InstanceTypeConfigSchema>

export const InstanceTypeConfigListSchema = z.array(InstanceTypeConfigSchema)

export type InstanceTypeConfigList = z.infer<typeof InstanceTypeConfigListSchema>

export const SpotProvisioningTimeoutActionSchema = z.enum([
  'SWITCH_TO_ON_DEMAND',
  'TERMINATE_CLUSTER',
])

export type SpotProvisioningTimeoutAction = z.infer<typeof SpotProvisioningTimeoutActionSchema>

export const SpotProvisioningAllocationStrategySchema = z.literal('capacity-optimized')

export type SpotProvisioningAllocationStrategy = z.infer<
  typeof SpotProvisioningAllocationStrategySchema
>

export const SpotProvisioningSpecificationSchema = z
  .object({
    TimeoutDurationMinutes: z.intersection(
      WholeNumberSchema,
      z
        .any()
        .meta({
          description:
            'The Spot provisioning timeout period in minutes. If Spot Instances are not provisioned within this time period, the <code>TimeOutAction</code> is taken. Minimum value is 5 and maximum value is 1440. The timeout applies only during initial provisioning, when the cluster is first created.',
        }),
    ),
    TimeoutAction: z.intersection(
      SpotProvisioningTimeoutActionSchema,
      z
        .any()
        .meta({
          description:
            'The action to take when <code>TargetSpotCapacity</code> has not been fulfilled when the <code>TimeoutDurationMinutes</code> has expired; that is, when all Spot Instances could not be provisioned within the Spot provisioning timeout. Valid values are <code>TERMINATE_CLUSTER</code> and <code>SWITCH_TO_ON_DEMAND</code>. SWITCH_TO_ON_DEMAND specifies that if no Spot Instances are available, On-Demand Instances should be provisioned to fulfill any remaining Spot capacity.',
        }),
    ),
    BlockDurationMinutes: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              '<p>The defined duration for Spot Instances (also known as Spot blocks) in minutes. When specified, the Spot Instance does not terminate before the defined duration expires, and defined duration pricing for Spot Instances applies. Valid values are 60, 120, 180, 240, 300, or 360. The duration period starts as soon as a Spot Instance receives its instance ID. At the end of the duration, Amazon EC2 marks the Spot Instance for termination and provides a Spot Instance termination notice, which gives the instance a two-minute warning before it terminates. </p> <note> <p>Spot Instances with a defined duration (also known as Spot blocks) are no longer available to new customers from July 1, 2021. For customers who have previously used the feature, we will continue to support Spot Instances with a defined duration until December 31, 2022. </p> </note>',
          }),
      )
      .exactOptional(),
    AllocationStrategy: z
      .intersection(
        SpotProvisioningAllocationStrategySchema,
        z
          .any()
          .meta({
            description:
              ' Specifies the strategy to use in launching Spot Instance fleets. Currently, the only option is capacity-optimized (the default), which launches instances from Spot Instance pools with optimal capacity for the number of instances that are launching. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The launch specification for Spot Instances in the instance fleet, which determines the defined duration, provisioning timeout behavior, and allocation strategy.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions. Spot Instance allocation strategy is available in Amazon EMR version 5.12.1 and later.</p> </note> <note> <p>Spot Instances with a defined duration (also known as Spot blocks) are no longer available to new customers from July 1, 2021. For customers who have previously used the feature, we will continue to support Spot Instances with a defined duration until December 31, 2022. </p> </note>',
  })

export type SpotProvisioningSpecification = z.infer<typeof SpotProvisioningSpecificationSchema>

export const OnDemandProvisioningAllocationStrategySchema = z.literal('lowest-price')

export type OnDemandProvisioningAllocationStrategy = z.infer<
  typeof OnDemandProvisioningAllocationStrategySchema
>

export const OnDemandCapacityReservationUsageStrategySchema = z.literal(
  'use-capacity-reservations-first',
)

export type OnDemandCapacityReservationUsageStrategy = z.infer<
  typeof OnDemandCapacityReservationUsageStrategySchema
>

export const OnDemandCapacityReservationPreferenceSchema = z.enum(['open', 'none'])

export type OnDemandCapacityReservationPreference = z.infer<
  typeof OnDemandCapacityReservationPreferenceSchema
>

export const OnDemandCapacityReservationOptionsSchema = z
  .object({
    UsageStrategy: z
      .intersection(
        OnDemandCapacityReservationUsageStrategySchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether to use unused Capacity Reservations for fulfilling On-Demand capacity.</p> <p>If you specify <code>use-capacity-reservations-first</code>, the fleet uses unused Capacity Reservations to fulfill On-Demand capacity up to the target On-Demand capacity. If multiple instance pools have unused Capacity Reservations, the On-Demand allocation strategy (<code>lowest-price</code>) is applied. If the number of unused Capacity Reservations is less than the On-Demand target capacity, the remaining On-Demand target capacity is launched according to the On-Demand allocation strategy (<code>lowest-price</code>).</p> <p>If you do not specify a value, the fleet fulfills the On-Demand capacity according to the chosen On-Demand allocation strategy.</p>',
          }),
      )
      .exactOptional(),
    CapacityReservationPreference: z
      .intersection(
        OnDemandCapacityReservationPreferenceSchema,
        z
          .any()
          .meta({
            description:
              "<p>Indicates the instance's Capacity Reservation preferences. Possible preferences include:</p> <ul> <li> <p> <code>open</code> - The instance can run in any open Capacity Reservation that has matching attributes (instance type, platform, Availability Zone).</p> </li> <li> <p> <code>none</code> - The instance avoids running in a Capacity Reservation even if one is available. The instance runs as an On-Demand Instance.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    CapacityReservationResourceGroupArn: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'The ARN of the Capacity Reservation resource group in which to run the instance.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the strategy for using unused Capacity Reservations for fulfilling On-Demand capacity.',
  })

export type OnDemandCapacityReservationOptions = z.infer<
  typeof OnDemandCapacityReservationOptionsSchema
>

export const OnDemandProvisioningSpecificationSchema = z
  .object({
    AllocationStrategy: z.intersection(
      OnDemandProvisioningAllocationStrategySchema,
      z
        .any()
        .meta({
          description:
            'Specifies the strategy to use in launching On-Demand instance fleets. Currently, the only option is <code>lowest-price</code> (the default), which launches the lowest price first.',
        }),
    ),
    CapacityReservationOptions: z
      .intersection(
        OnDemandCapacityReservationOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The launch specification for On-Demand instances in the instance fleet, which determines the allocation strategy.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> The launch specification for On-Demand Instances in the instance fleet, which determines the allocation strategy. </p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions. On-Demand Instances allocation strategy is available in Amazon EMR version 5.12.1 and later.</p> </note>',
  })

export type OnDemandProvisioningSpecification = z.infer<
  typeof OnDemandProvisioningSpecificationSchema
>

export const InstanceFleetProvisioningSpecificationsSchema = z
  .object({
    SpotSpecification: z
      .intersection(
        SpotProvisioningSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'The launch specification for Spot instances in the fleet, which determines the defined duration, provisioning timeout behavior, and allocation strategy.',
          }),
      )
      .exactOptional(),
    OnDemandSpecification: z
      .intersection(
        OnDemandProvisioningSpecificationSchema,
        z
          .any()
          .meta({
            description:
              '<p> The launch specification for On-Demand Instances in the instance fleet, which determines the allocation strategy. </p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions. On-Demand Instances allocation strategy is available in Amazon EMR version 5.12.1 and later.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The launch specification for Spot Instances in the fleet, which determines the defined duration, provisioning timeout behavior, and allocation strategy.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions. On-Demand and Spot instance allocation strategies are available in Amazon EMR version 5.12.1 and later.</p> </note>',
  })

export type InstanceFleetProvisioningSpecifications = z.infer<
  typeof InstanceFleetProvisioningSpecificationsSchema
>

export const SpotResizingSpecificationSchema = z
  .object({
    TimeoutDurationMinutes: z.intersection(
      WholeNumberSchema,
      z
        .any()
        .meta({
          description:
            'Spot resize timeout in minutes. If Spot Instances are not provisioned within this time, the resize workflow will stop provisioning of Spot instances. Minimum value is 5 minutes and maximum value is 10,080 minutes (7 days). The timeout applies to all resize workflows on the Instance Fleet. The resize could be triggered by Amazon EMR Managed Scaling or by the customer (via Amazon EMR Console, Amazon EMR CLI modify-instance-fleet or Amazon EMR SDK ModifyInstanceFleet API) or by Amazon EMR due to Amazon EC2 Spot Reclamation.',
        }),
    ),
  })
  .meta({
    description:
      'The resize specification for Spot Instances in the instance fleet, which contains the resize timeout period. ',
  })

export type SpotResizingSpecification = z.infer<typeof SpotResizingSpecificationSchema>

export const OnDemandResizingSpecificationSchema = z
  .object({
    TimeoutDurationMinutes: z.intersection(
      WholeNumberSchema,
      z
        .any()
        .meta({
          description:
            'On-Demand resize timeout in minutes. If On-Demand Instances are not provisioned within this time, the resize workflow stops. The minimum value is 5 minutes, and the maximum value is 10,080 minutes (7 days). The timeout applies to all resize workflows on the Instance Fleet. The resize could be triggered by Amazon EMR Managed Scaling or by the customer (via Amazon EMR Console, Amazon EMR CLI modify-instance-fleet or Amazon EMR SDK ModifyInstanceFleet API) or by Amazon EMR due to Amazon EC2 Spot Reclamation.',
        }),
    ),
  })
  .meta({
    description:
      'The resize specification for On-Demand Instances in the instance fleet, which contains the resize timeout period. ',
  })

export type OnDemandResizingSpecification = z.infer<typeof OnDemandResizingSpecificationSchema>

export const InstanceFleetResizingSpecificationsSchema = z
  .object({
    SpotResizeSpecification: z
      .intersection(
        SpotResizingSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'The resize specification for Spot Instances in the instance fleet, which contains the resize timeout period. ',
          }),
      )
      .exactOptional(),
    OnDemandResizeSpecification: z
      .intersection(
        OnDemandResizingSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'The resize specification for On-Demand Instances in the instance fleet, which contains the resize timeout period. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The resize specification for On-Demand and Spot Instances in the fleet.' })

export type InstanceFleetResizingSpecifications = z.infer<
  typeof InstanceFleetResizingSpecificationsSchema
>

export const InstanceFleetConfigSchema = z
  .object({
    Name: z
      .intersection(
        XmlStringMaxLen256Schema,
        z.any().meta({ description: 'The friendly name of the instance fleet.' }),
      )
      .exactOptional(),
    InstanceFleetType: z.intersection(
      InstanceFleetTypeSchema,
      z
        .any()
        .meta({
          description:
            'The node type that the instance fleet hosts. Valid values are MASTER, CORE, and TASK.',
        }),
    ),
    TargetOnDemandCapacity: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              '<p>The target capacity of On-Demand units for the instance fleet, which determines how many On-Demand Instances to provision. When the instance fleet launches, Amazon EMR tries to provision On-Demand Instances as specified by <a>InstanceTypeConfig</a>. Each instance configuration has a specified <code>WeightedCapacity</code>. When an On-Demand Instance is provisioned, the <code>WeightedCapacity</code> units count toward the target capacity. Amazon EMR provisions instances until the target capacity is totally fulfilled, even if this results in an overage. For example, if there are 2 units remaining to fulfill capacity, and Amazon EMR can only provision an instance with a <code>WeightedCapacity</code> of 5 units, the instance is provisioned, and the target capacity is exceeded by 3 units.</p> <note> <p>If not specified or set to 0, only Spot Instances are provisioned for the instance fleet using <code>TargetSpotCapacity</code>. At least one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> should be greater than 0. For a master instance fleet, only one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> can be specified, and its value must be 1.</p> </note>',
          }),
      )
      .exactOptional(),
    TargetSpotCapacity: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              '<p>The target capacity of Spot units for the instance fleet, which determines how many Spot Instances to provision. When the instance fleet launches, Amazon EMR tries to provision Spot Instances as specified by <a>InstanceTypeConfig</a>. Each instance configuration has a specified <code>WeightedCapacity</code>. When a Spot Instance is provisioned, the <code>WeightedCapacity</code> units count toward the target capacity. Amazon EMR provisions instances until the target capacity is totally fulfilled, even if this results in an overage. For example, if there are 2 units remaining to fulfill capacity, and Amazon EMR can only provision an instance with a <code>WeightedCapacity</code> of 5 units, the instance is provisioned, and the target capacity is exceeded by 3 units.</p> <note> <p>If not specified or set to 0, only On-Demand Instances are provisioned for the instance fleet. At least one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> should be greater than 0. For a master instance fleet, only one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> can be specified, and its value must be 1.</p> </note>',
          }),
      )
      .exactOptional(),
    InstanceTypeConfigs: z
      .intersection(
        InstanceTypeConfigListSchema,
        z
          .any()
          .meta({
            description:
              'The instance type configurations that define the EC2 instances in the instance fleet.',
          }),
      )
      .exactOptional(),
    LaunchSpecifications: z
      .intersection(
        InstanceFleetProvisioningSpecificationsSchema,
        z.any().meta({ description: 'The launch specification for the instance fleet.' }),
      )
      .exactOptional(),
    ResizeSpecifications: z
      .intersection(
        InstanceFleetResizingSpecificationsSchema,
        z.any().meta({ description: 'The resize specification for the instance fleet.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The configuration that defines an instance fleet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  })

export type InstanceFleetConfig = z.infer<typeof InstanceFleetConfigSchema>

export const AddInstanceFleetInputSchema = z.object({
  ClusterId: z.intersection(
    XmlStringMaxLen256Schema,
    z.any().meta({ description: 'The unique identifier of the cluster.' }),
  ),
  InstanceFleet: z.intersection(
    InstanceFleetConfigSchema,
    z.any().meta({ description: 'Specifies the configuration of the instance fleet.' }),
  ),
})

export type AddInstanceFleetInput = z.infer<typeof AddInstanceFleetInputSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const InstanceGroupIdsListSchema = z.array(XmlStringMaxLen256Schema)

export type InstanceGroupIdsList = z.infer<typeof InstanceGroupIdsListSchema>

export const AddInstanceGroupsOutputSchema = z
  .object({
    JobFlowId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z.any().meta({ description: 'The job flow ID in which the instance groups are added.' }),
      )
      .exactOptional(),
    InstanceGroupIds: z
      .intersection(
        InstanceGroupIdsListSchema,
        z.any().meta({ description: 'Instance group IDs of the newly created instance groups.' }),
      )
      .exactOptional(),
    ClusterArn: z
      .intersection(
        ArnTypeSchema,
        z.any().meta({ description: 'The Amazon Resource Name of the cluster.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Output from an AddInstanceGroups call.' })

export type AddInstanceGroupsOutput = z.infer<typeof AddInstanceGroupsOutputSchema>

export const MarketTypeSchema = z.enum(['ON_DEMAND', 'SPOT'])

export type MarketType = z.infer<typeof MarketTypeSchema>

export const InstanceRoleTypeSchema = z.enum(['MASTER', 'CORE', 'TASK'])

export type InstanceRoleType = z.infer<typeof InstanceRoleTypeSchema>

export const ScalingConstraintsSchema = z
  .object({
    MinCapacity: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The lower boundary of EC2 instances in an instance group below which scaling activities are not allowed to shrink. Scale-in activities will not terminate instances below this boundary.',
        }),
    ),
    MaxCapacity: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The upper boundary of EC2 instances in an instance group beyond which scaling activities are not allowed to grow. Scale-out activities will not add instances beyond this boundary.',
        }),
    ),
  })
  .meta({
    description:
      'The upper and lower EC2 instance limits for an automatic scaling policy. Automatic scaling activities triggered by automatic scaling rules will not cause an instance group to grow above or below these limits.',
  })

export type ScalingConstraints = z.infer<typeof ScalingConstraintsSchema>

export const AdjustmentTypeSchema = z.enum([
  'CHANGE_IN_CAPACITY',
  'PERCENT_CHANGE_IN_CAPACITY',
  'EXACT_CAPACITY',
])

export type AdjustmentType = z.infer<typeof AdjustmentTypeSchema>

export const SimpleScalingPolicyConfigurationSchema = z
  .object({
    AdjustmentType: z
      .intersection(
        AdjustmentTypeSchema,
        z
          .any()
          .meta({
            description:
              'The way in which EC2 instances are added (if <code>ScalingAdjustment</code> is a positive number) or terminated (if <code>ScalingAdjustment</code> is a negative number) each time the scaling activity is triggered. <code>CHANGE_IN_CAPACITY</code> is the default. <code>CHANGE_IN_CAPACITY</code> indicates that the EC2 instance count increments or decrements by <code>ScalingAdjustment</code>, which should be expressed as an integer. <code>PERCENT_CHANGE_IN_CAPACITY</code> indicates the instance count increments or decrements by the percentage specified by <code>ScalingAdjustment</code>, which should be expressed as an integer. For example, 20 indicates an increase in 20% increments of cluster capacity. <code>EXACT_CAPACITY</code> indicates the scaling activity results in an instance group with the number of EC2 instances specified by <code>ScalingAdjustment</code>, which should be expressed as a positive integer.',
          }),
      )
      .exactOptional(),
    ScalingAdjustment: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            "The amount by which to scale in or scale out, based on the specified <code>AdjustmentType</code>. A positive value adds to the instance group's EC2 instance count while a negative number removes instances. If <code>AdjustmentType</code> is set to <code>EXACT_CAPACITY</code>, the number should only be a positive integer. If <code>AdjustmentType</code> is set to <code>PERCENT_CHANGE_IN_CAPACITY</code>, the value should express the percentage as an integer. For example, -20 indicates a decrease in 20% increments of cluster capacity.",
        }),
    ),
    CoolDown: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time, in seconds, after a scaling activity completes before any further trigger-related scaling activities can start. The default value is 0.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An automatic scaling configuration, which describes how the policy adds or removes instances, the cooldown period, and the number of EC2 instances that will be added each time the CloudWatch metric alarm condition is satisfied.',
  })

export type SimpleScalingPolicyConfiguration = z.infer<
  typeof SimpleScalingPolicyConfigurationSchema
>

export const ScalingActionSchema = z
  .object({
    Market: z
      .intersection(
        MarketTypeSchema,
        z
          .any()
          .meta({
            description:
              'Not available for instance groups. Instance groups use the market type specified for the group.',
          }),
      )
      .exactOptional(),
    SimpleScalingPolicyConfiguration: z.intersection(
      SimpleScalingPolicyConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The type of adjustment the automatic scaling activity makes when triggered, and the periodicity of the adjustment.',
        }),
    ),
  })
  .meta({
    description:
      'The type of adjustment the automatic scaling activity makes when triggered, and the periodicity of the adjustment.',
  })

export type ScalingAction = z.infer<typeof ScalingActionSchema>

export const ComparisonOperatorSchema = z.enum([
  'GREATER_THAN_OR_EQUAL',
  'GREATER_THAN',
  'LESS_THAN',
  'LESS_THAN_OR_EQUAL',
])

export type ComparisonOperator = z.infer<typeof ComparisonOperatorSchema>

export const StatisticSchema = z.enum(['SAMPLE_COUNT', 'AVERAGE', 'SUM', 'MINIMUM', 'MAXIMUM'])

export type Statistic = z.infer<typeof StatisticSchema>

export const UnitSchema = z.enum([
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

export type Unit = z.infer<typeof UnitSchema>

export const MetricDimensionSchema = z
  .object({
    Key: z
      .intersection(StringSchema, z.any().meta({ description: 'The dimension name.' }))
      .exactOptional(),
    Value: z
      .intersection(StringSchema, z.any().meta({ description: 'The dimension value.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'A CloudWatch dimension, which is specified using a <code>Key</code> (known as a <code>Name</code> in CloudWatch), <code>Value</code> pair. By default, Amazon EMR uses one dimension whose <code>Key</code> is <code>JobFlowID</code> and <code>Value</code> is a variable representing the cluster ID, which is <code>${emr.clusterId}</code>. This enables the rule to bootstrap when the cluster ID becomes available.',
  })

export type MetricDimension = z.infer<typeof MetricDimensionSchema>

export const MetricDimensionListSchema = z.array(MetricDimensionSchema)

export type MetricDimensionList = z.infer<typeof MetricDimensionListSchema>

export const CloudWatchAlarmDefinitionSchema = z
  .object({
    ComparisonOperator: z.intersection(
      ComparisonOperatorSchema,
      z
        .any()
        .meta({
          description:
            'Determines how the metric specified by <code>MetricName</code> is compared to the value specified by <code>Threshold</code>.',
        }),
    ),
    EvaluationPeriods: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of periods, in five-minute increments, during which the alarm condition must exist before the alarm triggers automatic scaling activity. The default value is <code>1</code>.',
          }),
      )
      .exactOptional(),
    MetricName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the CloudWatch metric that is watched to determine an alarm condition.',
        }),
    ),
    Namespace: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The namespace for the CloudWatch metric. The default is <code>AWS/ElasticMapReduce</code>.',
          }),
      )
      .exactOptional(),
    Period: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The period, in seconds, over which the statistic is applied. EMR CloudWatch metrics are emitted every five minutes (300 seconds), so if an EMR CloudWatch metric is specified, specify <code>300</code>.',
        }),
    ),
    Statistic: z
      .intersection(
        StatisticSchema,
        z
          .any()
          .meta({
            description:
              'The statistic to apply to the metric associated with the alarm. The default is <code>AVERAGE</code>.',
          }),
      )
      .exactOptional(),
    Threshold: z.intersection(
      NonNegativeDoubleSchema,
      z.any().meta({ description: 'The value against which the specified statistic is compared.' }),
    ),
    Unit: z
      .intersection(
        UnitSchema,
        z
          .any()
          .meta({
            description:
              'The unit of measure associated with the CloudWatch metric being watched. The value specified for <code>Unit</code> must correspond to the units specified in the CloudWatch metric.',
          }),
      )
      .exactOptional(),
    Dimensions: z
      .intersection(
        MetricDimensionListSchema,
        z.any().meta({ description: 'A CloudWatch metric dimension.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The definition of a CloudWatch metric alarm, which determines when an automatic scaling activity is triggered. When the defined alarm conditions are satisfied, scaling activity begins.',
  })

export type CloudWatchAlarmDefinition = z.infer<typeof CloudWatchAlarmDefinitionSchema>

export const ScalingTriggerSchema = z
  .object({
    CloudWatchAlarmDefinition: z.intersection(
      CloudWatchAlarmDefinitionSchema,
      z
        .any()
        .meta({
          description:
            'The definition of a CloudWatch metric alarm. When the defined alarm conditions are met along with other trigger parameters, scaling activity begins.',
        }),
    ),
  })
  .meta({ description: 'The conditions that trigger an automatic scaling activity.' })

export type ScalingTrigger = z.infer<typeof ScalingTriggerSchema>

export const ScalingRuleSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name used to identify an automatic scaling rule. Rule names must be unique within a scaling policy.',
        }),
    ),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'A friendly, more verbose description of the automatic scaling rule.',
          }),
      )
      .exactOptional(),
    Action: z.intersection(
      ScalingActionSchema,
      z.any().meta({ description: 'The conditions that trigger an automatic scaling activity.' }),
    ),
    Trigger: z.intersection(
      ScalingTriggerSchema,
      z
        .any()
        .meta({
          description:
            'The CloudWatch alarm definition that determines when automatic scaling activity is triggered.',
        }),
    ),
  })
  .meta({
    description:
      'A scale-in or scale-out rule that defines scaling activity, including the CloudWatch metric alarm that triggers activity, how EC2 instances are added or removed, and the periodicity of adjustments. The automatic scaling policy for an instance group can comprise one or more automatic scaling rules.',
  })

export type ScalingRule = z.infer<typeof ScalingRuleSchema>

export const ScalingRuleListSchema = z.array(ScalingRuleSchema)

export type ScalingRuleList = z.infer<typeof ScalingRuleListSchema>

export const AutoScalingPolicySchema = z
  .object({
    Constraints: z.intersection(
      ScalingConstraintsSchema,
      z
        .any()
        .meta({
          description:
            'The upper and lower EC2 instance limits for an automatic scaling policy. Automatic scaling activity will not cause an instance group to grow above or below these limits.',
        }),
    ),
    Rules: z.intersection(
      ScalingRuleListSchema,
      z
        .any()
        .meta({
          description:
            'The scale-in and scale-out rules that comprise the automatic scaling policy.',
        }),
    ),
  })
  .meta({
    description:
      'An automatic scaling policy for a core instance group or task instance group in an Amazon EMR cluster. An automatic scaling policy defines how an instance group dynamically adds and terminates EC2 instances in response to the value of a CloudWatch metric. See <a>PutAutoScalingPolicy</a>.',
  })

export type AutoScalingPolicy = z.infer<typeof AutoScalingPolicySchema>

export const InstanceGroupConfigSchema = z
  .object({
    Name: z
      .intersection(
        XmlStringMaxLen256Schema,
        z.any().meta({ description: 'Friendly name given to the instance group.' }),
      )
      .exactOptional(),
    Market: z
      .intersection(
        MarketTypeSchema,
        z
          .any()
          .meta({ description: 'Market type of the EC2 instances used to create a cluster node.' }),
      )
      .exactOptional(),
    InstanceRole: z.intersection(
      InstanceRoleTypeSchema,
      z.any().meta({ description: 'The role of the instance group in the cluster.' }),
    ),
    BidPrice: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'If specified, indicates that the instance group uses Spot Instances. This is the maximum price you are willing to pay for Spot Instances. Specify <code>OnDemandPrice</code> to set the amount equal to the On-Demand price, or specify an amount in USD.',
          }),
      )
      .exactOptional(),
    InstanceType: z.intersection(
      InstanceTypeSchema,
      z
        .any()
        .meta({ description: 'The EC2 instance type for all instances in the instance group.' }),
    ),
    InstanceCount: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'Target number of instances for the instance group.' }),
    ),
    Configurations: z
      .intersection(
        ConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              '<note> <p>Amazon EMR releases 4.x or later.</p> </note> <p>The list of configurations supplied for an EMR cluster instance group. You can specify a separate configuration for each instance group (master, core, and task).</p>',
          }),
      )
      .exactOptional(),
    EbsConfiguration: z
      .intersection(
        EbsConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'EBS configurations that will be attached to each EC2 instance in the instance group.',
          }),
      )
      .exactOptional(),
    AutoScalingPolicy: z
      .intersection(
        AutoScalingPolicySchema,
        z
          .any()
          .meta({
            description:
              'An automatic scaling policy for a core instance group or task instance group in an Amazon EMR cluster. The automatic scaling policy defines how an instance group dynamically adds and terminates EC2 instances in response to the value of a CloudWatch metric. See <a>PutAutoScalingPolicy</a>.',
          }),
      )
      .exactOptional(),
    CustomAmiId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({ description: 'The custom AMI ID to use for the provisioned instance group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration defining a new instance group.' })

export type InstanceGroupConfig = z.infer<typeof InstanceGroupConfigSchema>

export const InstanceGroupConfigListSchema = z.array(InstanceGroupConfigSchema)

export type InstanceGroupConfigList = z.infer<typeof InstanceGroupConfigListSchema>

export const AddInstanceGroupsInputSchema = z
  .object({
    InstanceGroups: z.intersection(
      InstanceGroupConfigListSchema,
      z.any().meta({ description: 'Instance groups to add.' }),
    ),
    JobFlowId: z.intersection(
      XmlStringMaxLen256Schema,
      z.any().meta({ description: 'Job flow in which to add the instance groups.' }),
    ),
  })
  .meta({ description: 'Input to an AddInstanceGroups call.' })

export type AddInstanceGroupsInput = z.infer<typeof AddInstanceGroupsInputSchema>

export const InternalServerErrorSchema = z.any()

export type InternalServerError = z.infer<typeof InternalServerErrorSchema>

export const StepIdsListSchema = z.array(XmlStringMaxLen256Schema)

export type StepIdsList = z.infer<typeof StepIdsListSchema>

export const AddJobFlowStepsOutputSchema = z
  .object({
    StepIds: z
      .intersection(
        StepIdsListSchema,
        z
          .any()
          .meta({ description: 'The identifiers of the list of steps added to the job flow.' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The output for the <a>AddJobFlowSteps</a> operation. ' })

export type AddJobFlowStepsOutput = z.infer<typeof AddJobFlowStepsOutputSchema>

export const ActionOnFailureSchema = z.enum([
  'TERMINATE_JOB_FLOW',
  'TERMINATE_CLUSTER',
  'CANCEL_AND_WAIT',
  'CONTINUE',
])

export type ActionOnFailure = z.infer<typeof ActionOnFailureSchema>

export const XmlStringSchema = z.string().min(0).max(10280)

export type XmlString = z.infer<typeof XmlStringSchema>

export const KeyValueSchema = z
  .object({
    Key: z
      .intersection(
        XmlStringSchema,
        z.any().meta({ description: 'The unique identifier of a key-value pair.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        XmlStringSchema,
        z.any().meta({ description: 'The value part of the identified key.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A key-value pair.' })

export type KeyValue = z.infer<typeof KeyValueSchema>

export const KeyValueListSchema = z.array(KeyValueSchema)

export type KeyValueList = z.infer<typeof KeyValueListSchema>

export const XmlStringListSchema = z.array(XmlStringSchema)

export type XmlStringList = z.infer<typeof XmlStringListSchema>

export const HadoopJarStepConfigSchema = z
  .object({
    Properties: z
      .intersection(
        KeyValueListSchema,
        z
          .any()
          .meta({
            description:
              'A list of Java properties that are set when the step runs. You can use these properties to pass key-value pairs to your main function.',
          }),
      )
      .exactOptional(),
    Jar: z.intersection(
      XmlStringSchema,
      z.any().meta({ description: 'A path to a JAR file run during the step.' }),
    ),
    MainClass: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the main class in the specified Java file. If not specified, the JAR file should specify a Main-Class in its manifest file.',
          }),
      )
      .exactOptional(),
    Args: z
      .intersection(
        XmlStringListSchema,
        z
          .any()
          .meta({
            description:
              "A list of command line arguments passed to the JAR file's main function when executed.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A job flow step consisting of a JAR file whose main function will be executed. The main function submits a job for Hadoop to execute and waits for the job to finish or fail.',
  })

export type HadoopJarStepConfig = z.infer<typeof HadoopJarStepConfigSchema>

export const StepConfigSchema = z
  .object({
    Name: z.intersection(
      XmlStringMaxLen256Schema,
      z.any().meta({ description: 'The name of the step.' }),
    ),
    ActionOnFailure: z
      .intersection(
        ActionOnFailureSchema,
        z
          .any()
          .meta({
            description:
              "<p>The action to take when the step fails. Use one of the following values:</p> <ul> <li> <p> <code>TERMINATE_CLUSTER</code> - Shuts down the cluster.</p> </li> <li> <p> <code>CANCEL_AND_WAIT</code> - Cancels any pending steps and returns the cluster to the <code>WAITING</code> state.</p> </li> <li> <p> <code>CONTINUE</code> - Continues to the next step in the queue.</p> </li> <li> <p> <code>TERMINATE_JOB_FLOW</code> - Shuts down the cluster. <code>TERMINATE_JOB_FLOW</code> is provided for backward compatibility. We recommend using <code>TERMINATE_CLUSTER</code> instead.</p> </li> </ul> <p>If a cluster's <code>StepConcurrencyLevel</code> is greater than <code>1</code>, do not use <code>AddJobFlowSteps</code> to submit a step with this parameter set to <code>CANCEL_AND_WAIT</code> or <code>TERMINATE_CLUSTER</code>. The step is not submitted and the action fails with a message that the <code>ActionOnFailure</code> setting is not valid.</p> <p>If you change a cluster's <code>StepConcurrencyLevel</code> to be greater than 1 while a step is running, the <code>ActionOnFailure</code> parameter may not behave as you expect. In this case, for a step that fails with this parameter set to <code>CANCEL_AND_WAIT</code>, pending steps and the running step are not canceled; for a step that fails with this parameter set to <code>TERMINATE_CLUSTER</code>, the cluster does not terminate.</p>",
          }),
      )
      .exactOptional(),
    HadoopJarStep: z.intersection(
      HadoopJarStepConfigSchema,
      z.any().meta({ description: 'The JAR file used for the step.' }),
    ),
  })
  .meta({ description: 'Specification for a cluster (job flow) step.' })

export type StepConfig = z.infer<typeof StepConfigSchema>

export const StepConfigListSchema = z.array(StepConfigSchema)

export type StepConfigList = z.infer<typeof StepConfigListSchema>

export const AddJobFlowStepsInputSchema = z
  .object({
    JobFlowId: z.intersection(
      XmlStringMaxLen256Schema,
      z
        .any()
        .meta({
          description:
            'A string that uniquely identifies the job flow. This identifier is returned by <a>RunJobFlow</a> and can also be obtained from <a>ListClusters</a>. ',
        }),
    ),
    Steps: z.intersection(
      StepConfigListSchema,
      z
        .any()
        .meta({ description: ' A list of <a>StepConfig</a> to be executed by the job flow. ' }),
    ),
    ExecutionRoleArn: z
      .intersection(
        ArnTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the runtime role for a step on the cluster. The runtime role can be a cross-account IAM role. The runtime role ARN is a combination of account ID, role name, and role type using the following format: <code>arn:partition:service:region:account:resource</code>. </p> <p>For example, <code>arn:aws:iam::1234567890:role/ReadOnly</code> is a correctly formatted runtime role ARN.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The input argument to the <a>AddJobFlowSteps</a> operation. ' })

export type AddJobFlowStepsInput = z.infer<typeof AddJobFlowStepsInputSchema>

export const AddTagsOutputSchema = z
  .object({})
  .meta({ description: 'This output indicates the result of adding tags to a resource.' })

export type AddTagsOutput = z.infer<typeof AddTagsOutputSchema>

export const ResourceIdSchema = z.string()

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const TagSchema = z
  .object({
    Key: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A user-defined key, which is the minimum required information for a valid tag. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-tags.html">Tag</a>. ',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A user-defined value, which is optional in a tag. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-tags.html">Tag Clusters</a>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A key-value pair containing user-defined metadata that you can associate with an Amazon EMR resource. Tags make it easier to associate clusters in various ways, such as grouping clusters to track your Amazon EMR resource allocation costs. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-tags.html">Tag Clusters</a>. ',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema)

export type TagList = z.infer<typeof TagListSchema>

export const AddTagsInputSchema = z
  .object({
    ResourceId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon EMR resource identifier to which tags will be added. For example, a cluster identifier or an Amazon EMR Studio ID.',
        }),
    ),
    Tags: z.intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of tags to associate with a resource. Tags are user-defined key-value pairs that consist of a required key string with a maximum of 128 characters, and an optional value string with a maximum of 256 characters.',
        }),
    ),
  })
  .meta({
    description: 'This input identifies an Amazon EMR resource and a list of tags to attach.',
  })

export type AddTagsInput = z.infer<typeof AddTagsInputSchema>

export const StepIdSchema = z.string()

export type StepId = z.infer<typeof StepIdSchema>

export const CancelStepsRequestStatusSchema = z.enum(['SUBMITTED', 'FAILED'])

export type CancelStepsRequestStatus = z.infer<typeof CancelStepsRequestStatusSchema>

export const CancelStepsInfoSchema = z
  .object({
    StepId: z
      .intersection(StepIdSchema, z.any().meta({ description: 'The encrypted StepId of a step.' }))
      .exactOptional(),
    Status: z
      .intersection(
        CancelStepsRequestStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of a CancelSteps Request. The value may be SUBMITTED or FAILED.',
          }),
      )
      .exactOptional(),
    Reason: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The reason for the failure if the CancelSteps request fails.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specification of the status of a CancelSteps request. Available only in Amazon EMR version 4.8.0 and later, excluding version 5.0.0.',
  })

export type CancelStepsInfo = z.infer<typeof CancelStepsInfoSchema>

export const CancelStepsInfoListSchema = z.array(CancelStepsInfoSchema)

export type CancelStepsInfoList = z.infer<typeof CancelStepsInfoListSchema>

export const CancelStepsOutputSchema = z
  .object({
    CancelStepsInfoList: z
      .intersection(
        CancelStepsInfoListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <a>CancelStepsInfo</a>, which shows the status of specified cancel requests for each <code>StepID</code> specified.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The output for the <a>CancelSteps</a> operation. ' })

export type CancelStepsOutput = z.infer<typeof CancelStepsOutputSchema>

export const StepCancellationOptionSchema = z.enum(['SEND_INTERRUPT', 'TERMINATE_PROCESS'])

export type StepCancellationOption = z.infer<typeof StepCancellationOptionSchema>

export const CancelStepsInputSchema = z
  .object({
    ClusterId: z.intersection(
      XmlStringMaxLen256Schema,
      z
        .any()
        .meta({
          description:
            'The <code>ClusterID</code> for the specified steps that will be canceled. Use <a>RunJobFlow</a> and <a>ListClusters</a> to get ClusterIDs. ',
        }),
    ),
    StepIds: z.intersection(
      StepIdsListSchema,
      z
        .any()
        .meta({
          description:
            'The list of <code>StepIDs</code> to cancel. Use <a>ListSteps</a> to get steps and their states for the specified cluster.',
        }),
    ),
    StepCancellationOption: z
      .intersection(
        StepCancellationOptionSchema,
        z
          .any()
          .meta({
            description:
              'The option to choose to cancel <code>RUNNING</code> steps. By default, the value is <code>SEND_INTERRUPT</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input argument to the <a>CancelSteps</a> operation.' })

export type CancelStepsInput = z.infer<typeof CancelStepsInputSchema>

export const DateSchema = z.iso.datetime({ offset: true })

export type Date = z.infer<typeof DateSchema>

export const CreateSecurityConfigurationOutputSchema = z.object({
  Name: z.intersection(
    XmlStringSchema,
    z.any().meta({ description: 'The name of the security configuration.' }),
  ),
  CreationDateTime: z.intersection(
    DateSchema,
    z.any().meta({ description: 'The date and time the security configuration was created.' }),
  ),
})

export type CreateSecurityConfigurationOutput = z.infer<
  typeof CreateSecurityConfigurationOutputSchema
>

export const CreateSecurityConfigurationInputSchema = z.object({
  Name: z.intersection(
    XmlStringSchema,
    z.any().meta({ description: 'The name of the security configuration.' }),
  ),
  SecurityConfiguration: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The security configuration details in JSON format. For JSON parameters and examples, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-security-configurations.html">Use Security Configurations to Set Up Cluster Security</a> in the <i>Amazon EMR Management Guide</i>.',
      }),
  ),
})

export type CreateSecurityConfigurationInput = z.infer<
  typeof CreateSecurityConfigurationInputSchema
>

export const CreateStudioOutputSchema = z.object({
  StudioId: z
    .intersection(
      XmlStringMaxLen256Schema,
      z.any().meta({ description: 'The ID of the Amazon EMR Studio.' }),
    )
    .exactOptional(),
  Url: z
    .intersection(XmlStringSchema, z.any().meta({ description: 'The unique Studio access URL.' }))
    .exactOptional(),
})

export type CreateStudioOutput = z.infer<typeof CreateStudioOutputSchema>

export const AuthModeSchema = z.enum(['SSO', 'IAM'])

export type AuthMode = z.infer<typeof AuthModeSchema>

export const SubnetIdListSchema = z.array(StringSchema)

export type SubnetIdList = z.infer<typeof SubnetIdListSchema>

export const CreateStudioInputSchema = z.object({
  Name: z.intersection(
    XmlStringMaxLen256Schema,
    z.any().meta({ description: 'A descriptive name for the Amazon EMR Studio.' }),
  ),
  Description: z
    .intersection(
      XmlStringMaxLen256Schema,
      z.any().meta({ description: 'A detailed description of the Amazon EMR Studio.' }),
    )
    .exactOptional(),
  AuthMode: z.intersection(
    AuthModeSchema,
    z
      .any()
      .meta({
        description:
          'Specifies whether the Studio authenticates users using IAM or IAM Identity Center.',
      }),
  ),
  VpcId: z.intersection(
    XmlStringMaxLen256Schema,
    z
      .any()
      .meta({
        description:
          'The ID of the Amazon Virtual Private Cloud (Amazon VPC) to associate with the Studio.',
      }),
  ),
  SubnetIds: z.intersection(
    SubnetIdListSchema,
    z
      .any()
      .meta({
        description:
          'A list of subnet IDs to associate with the Amazon EMR Studio. A Studio can have a maximum of 5 subnets. The subnets must belong to the VPC specified by <code>VpcId</code>. Studio users can create a Workspace in any of the specified subnets.',
      }),
  ),
  ServiceRole: z.intersection(
    XmlStringSchema,
    z
      .any()
      .meta({
        description:
          'The IAM role that the Amazon EMR Studio assumes. The service role provides a way for Amazon EMR Studio to interoperate with other Amazon Web Services services.',
      }),
  ),
  UserRole: z
    .intersection(
      XmlStringSchema,
      z
        .any()
        .meta({
          description:
            'The IAM user role that users and groups assume when logged in to an Amazon EMR Studio. Only specify a <code>UserRole</code> when you use IAM Identity Center authentication. The permissions attached to the <code>UserRole</code> can be scoped down for each user or group using session policies.',
        }),
    )
    .exactOptional(),
  WorkspaceSecurityGroupId: z.intersection(
    XmlStringMaxLen256Schema,
    z
      .any()
      .meta({
        description:
          'The ID of the Amazon EMR Studio Workspace security group. The Workspace security group allows outbound network traffic to resources in the Engine security group, and it must be in the same VPC specified by <code>VpcId</code>.',
      }),
  ),
  EngineSecurityGroupId: z.intersection(
    XmlStringMaxLen256Schema,
    z
      .any()
      .meta({
        description:
          'The ID of the Amazon EMR Studio Engine security group. The Engine security group allows inbound network traffic from the Workspace security group, and it must be in the same VPC specified by <code>VpcId</code>.',
      }),
  ),
  DefaultS3Location: z.intersection(
    XmlStringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon S3 location to back up Amazon EMR Studio Workspaces and notebook files.',
      }),
  ),
  IdpAuthUrl: z
    .intersection(
      XmlStringSchema,
      z
        .any()
        .meta({
          description:
            'The authentication endpoint of your identity provider (IdP). Specify this value when you use IAM authentication and want to let federated users log in to a Studio with the Studio URL and credentials from your IdP. Amazon EMR Studio redirects users to this endpoint to enter credentials.',
        }),
    )
    .exactOptional(),
  IdpRelayStateParameterName: z
    .intersection(
      XmlStringMaxLen256Schema,
      z
        .any()
        .meta({
          description:
            'The name that your identity provider (IdP) uses for its <code>RelayState</code> parameter. For example, <code>RelayState</code> or <code>TargetSource</code>. Specify this value when you use IAM authentication and want to let federated users log in to a Studio using the Studio URL. The <code>RelayState</code> parameter differs by IdP.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of tags to associate with the Amazon EMR Studio. Tags are user-defined key-value pairs that consist of a required key string with a maximum of 128 characters, and an optional value string with a maximum of 256 characters.',
        }),
    )
    .exactOptional(),
})

export type CreateStudioInput = z.infer<typeof CreateStudioInputSchema>

export const IdentityTypeSchema = z.enum(['USER', 'GROUP'])

export type IdentityType = z.infer<typeof IdentityTypeSchema>

export const CreateStudioSessionMappingInputSchema = z.object({
  StudioId: z.intersection(
    XmlStringMaxLen256Schema,
    z
      .any()
      .meta({
        description: 'The ID of the Amazon EMR Studio to which the user or group will be mapped.',
      }),
  ),
  IdentityId: z
    .intersection(
      XmlStringMaxLen256Schema,
      z
        .any()
        .meta({
          description:
            'The globally unique identifier (GUID) of the user or group from the IAM Identity Center Identity Store. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserId">UserId</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-GroupId">GroupId</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified, but not both.',
        }),
    )
    .exactOptional(),
  IdentityName: z
    .intersection(
      XmlStringMaxLen256Schema,
      z
        .any()
        .meta({
          description:
            'The name of the user or group. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserName">UserName</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-DisplayName">DisplayName</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified, but not both.',
        }),
    )
    .exactOptional(),
  IdentityType: z.intersection(
    IdentityTypeSchema,
    z
      .any()
      .meta({
        description:
          'Specifies whether the identity to map to the Amazon EMR Studio is a user or a group.',
      }),
  ),
  SessionPolicyArn: z.intersection(
    XmlStringMaxLen256Schema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) for the session policy that will be applied to the user or group. You should specify the ARN for the session policy that you want to apply, not the ARN of your user role. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-studio-user-role.html">Create an EMR Studio User Role with Session Policies</a>.',
      }),
  ),
})

export type CreateStudioSessionMappingInput = z.infer<typeof CreateStudioSessionMappingInputSchema>

export const DeleteSecurityConfigurationOutputSchema = z.object({})

export type DeleteSecurityConfigurationOutput = z.infer<
  typeof DeleteSecurityConfigurationOutputSchema
>

export const DeleteSecurityConfigurationInputSchema = z.object({
  Name: z.intersection(
    XmlStringSchema,
    z.any().meta({ description: 'The name of the security configuration.' }),
  ),
})

export type DeleteSecurityConfigurationInput = z.infer<
  typeof DeleteSecurityConfigurationInputSchema
>

export const DeleteStudioInputSchema = z.object({
  StudioId: z.intersection(
    XmlStringMaxLen256Schema,
    z.any().meta({ description: 'The ID of the Amazon EMR Studio.' }),
  ),
})

export type DeleteStudioInput = z.infer<typeof DeleteStudioInputSchema>

export const DeleteStudioSessionMappingInputSchema = z.object({
  StudioId: z.intersection(
    XmlStringMaxLen256Schema,
    z.any().meta({ description: 'The ID of the Amazon EMR Studio.' }),
  ),
  IdentityId: z
    .intersection(
      XmlStringMaxLen256Schema,
      z
        .any()
        .meta({
          description:
            'The globally unique identifier (GUID) of the user or group to remove from the Amazon EMR Studio. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserId">UserId</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-GroupId">GroupId</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified.',
        }),
    )
    .exactOptional(),
  IdentityName: z
    .intersection(
      XmlStringMaxLen256Schema,
      z
        .any()
        .meta({
          description:
            'The name of the user name or group to remove from the Amazon EMR Studio. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserName">UserName</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-DisplayName">DisplayName</a> in the <i>IAM Identity Center Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified.',
        }),
    )
    .exactOptional(),
  IdentityType: z.intersection(
    IdentityTypeSchema,
    z
      .any()
      .meta({
        description:
          'Specifies whether the identity to delete from the Amazon EMR Studio is a user or a group.',
      }),
  ),
})

export type DeleteStudioSessionMappingInput = z.infer<typeof DeleteStudioSessionMappingInputSchema>

export const ClusterIdSchema = z.string()

export type ClusterId = z.infer<typeof ClusterIdSchema>

export const ClusterStateSchema = z.enum([
  'STARTING',
  'BOOTSTRAPPING',
  'RUNNING',
  'WAITING',
  'TERMINATING',
  'TERMINATED',
  'TERMINATED_WITH_ERRORS',
])

export type ClusterState = z.infer<typeof ClusterStateSchema>

export const ClusterStateChangeReasonCodeSchema = z.enum([
  'INTERNAL_ERROR',
  'VALIDATION_ERROR',
  'INSTANCE_FAILURE',
  'INSTANCE_FLEET_TIMEOUT',
  'BOOTSTRAP_FAILURE',
  'USER_REQUEST',
  'STEP_FAILURE',
  'ALL_STEPS_COMPLETED',
])

export type ClusterStateChangeReasonCode = z.infer<typeof ClusterStateChangeReasonCodeSchema>

export const ClusterStateChangeReasonSchema = z
  .object({
    Code: z
      .intersection(
        ClusterStateChangeReasonCodeSchema,
        z.any().meta({ description: 'The programmatic code for the state change reason.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The descriptive message for the state change reason.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The reason that the cluster changed to its current state.' })

export type ClusterStateChangeReason = z.infer<typeof ClusterStateChangeReasonSchema>

export const ClusterTimelineSchema = z
  .object({
    CreationDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The creation date and time of the cluster.' }),
      )
      .exactOptional(),
    ReadyDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time when the cluster was ready to run steps.' }),
      )
      .exactOptional(),
    EndDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time when the cluster was terminated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: "Represents the timeline of the cluster's lifecycle." })

export type ClusterTimeline = z.infer<typeof ClusterTimelineSchema>

export const ErrorDataSchema = z.array(StringMapSchema)

export type ErrorData = z.infer<typeof ErrorDataSchema>

export const ErrorDetailSchema = z
  .object({
    ErrorCode: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The name or code that's associated with the error." }),
      )
      .exactOptional(),
    ErrorData: z
      .intersection(
        ErrorDataSchema,
        z
          .any()
          .meta({
            description:
              'A list of key value pairs that provide contextual information to explain why the error may have occured.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A message describing the error that occured.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A tuple that provides information about an error that caused a cluster to terminate.',
  })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorDetailListSchema = z.array(ErrorDetailSchema)

export type ErrorDetailList = z.infer<typeof ErrorDetailListSchema>

export const ClusterStatusSchema = z
  .object({
    State: z
      .intersection(
        ClusterStateSchema,
        z.any().meta({ description: 'The current state of the cluster.' }),
      )
      .exactOptional(),
    StateChangeReason: z
      .intersection(
        ClusterStateChangeReasonSchema,
        z.any().meta({ description: 'The reason for the cluster status change.' }),
      )
      .exactOptional(),
    Timeline: z
      .intersection(
        ClusterTimelineSchema,
        z
          .any()
          .meta({
            description:
              'A timeline that represents the status of a cluster over the lifetime of the cluster.',
          }),
      )
      .exactOptional(),
    ErrorDetails: z
      .intersection(
        ErrorDetailListSchema,
        z
          .any()
          .meta({
            description:
              'A list of tuples that provide information about the errors that caused a cluster termination. This structure may have up to 10 different <code>ErrorDetail</code> tuples.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The detailed status of the cluster.' })

export type ClusterStatus = z.infer<typeof ClusterStatusSchema>

export const XmlStringMaxLen256ListSchema = z.array(XmlStringMaxLen256Schema)

export type XmlStringMaxLen256List = z.infer<typeof XmlStringMaxLen256ListSchema>

export const StringListSchema = z.array(StringSchema)

export type StringList = z.infer<typeof StringListSchema>

export const Ec2InstanceAttributesSchema = z
  .object({
    Ec2KeyName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Amazon EC2 key pair to use when connecting with SSH into the master node as a user named "hadoop".',
          }),
      )
      .exactOptional(),
    Ec2SubnetId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Set this parameter to the identifier of the Amazon VPC subnet where you want the cluster to launch. If you do not specify this value, and your account supports EC2-Classic, the cluster launches in EC2-Classic.',
          }),
      )
      .exactOptional(),
    RequestedEc2SubnetIds: z
      .intersection(
        XmlStringMaxLen256ListSchema,
        z
          .any()
          .meta({
            description:
              'Applies to clusters configured with the instance fleets option. Specifies the unique identifier of one or more Amazon EC2 subnets in which to launch EC2 cluster instances. Subnets must exist within the same VPC. Amazon EMR chooses the EC2 subnet with the best fit from among the list of <code>RequestedEc2SubnetIds</code>, and then launches all cluster instances within that Subnet. If this value is not specified, and the account and Region support EC2-Classic networks, the cluster launches instances in the EC2-Classic network and uses <code>RequestedEc2AvailabilityZones</code> instead of this setting. If EC2-Classic is not supported, and no Subnet is specified, Amazon EMR chooses the subnet for you. <code>RequestedEc2SubnetIDs</code> and <code>RequestedEc2AvailabilityZones</code> cannot be specified together.',
          }),
      )
      .exactOptional(),
    Ec2AvailabilityZone: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Availability Zone in which the cluster will run. ' }),
      )
      .exactOptional(),
    RequestedEc2AvailabilityZones: z
      .intersection(
        XmlStringMaxLen256ListSchema,
        z
          .any()
          .meta({
            description:
              'Applies to clusters configured with the instance fleets option. Specifies one or more Availability Zones in which to launch EC2 cluster instances when the EC2-Classic network configuration is supported. Amazon EMR chooses the Availability Zone with the best fit from among the list of <code>RequestedEc2AvailabilityZones</code>, and then launches all cluster instances within that Availability Zone. If you do not specify this value, Amazon EMR chooses the Availability Zone for you. <code>RequestedEc2SubnetIDs</code> and <code>RequestedEc2AvailabilityZones</code> cannot be specified together.',
          }),
      )
      .exactOptional(),
    IamInstanceProfile: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The IAM role that was specified when the cluster was launched. The EC2 instances of the cluster assume this role.',
          }),
      )
      .exactOptional(),
    EmrManagedMasterSecurityGroup: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the Amazon EC2 security group for the master node.',
          }),
      )
      .exactOptional(),
    EmrManagedSlaveSecurityGroup: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the Amazon EC2 security group for the core and task nodes.',
          }),
      )
      .exactOptional(),
    ServiceAccessSecurityGroup: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the Amazon EC2 security group for the Amazon EMR service to access clusters in VPC private subnets.',
          }),
      )
      .exactOptional(),
    AdditionalMasterSecurityGroups: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description: 'A list of additional Amazon EC2 security group IDs for the master node.',
          }),
      )
      .exactOptional(),
    AdditionalSlaveSecurityGroups: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'A list of additional Amazon EC2 security group IDs for the core and task nodes.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the EC2 instances in a cluster grouped by category. For example, key name, subnet ID, IAM instance profile, and so on.',
  })

export type Ec2InstanceAttributes = z.infer<typeof Ec2InstanceAttributesSchema>

export const InstanceCollectionTypeSchema = z.enum(['INSTANCE_FLEET', 'INSTANCE_GROUP'])

export type InstanceCollectionType = z.infer<typeof InstanceCollectionTypeSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const ApplicationSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the application.' }))
      .exactOptional(),
    Version: z
      .intersection(StringSchema, z.any().meta({ description: 'The version of the application.' }))
      .exactOptional(),
    Args: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'Arguments for Amazon EMR to pass to the application.' }),
      )
      .exactOptional(),
    AdditionalInfo: z
      .intersection(
        StringMapSchema,
        z
          .any()
          .meta({
            description:
              'This option is for advanced users only. This is meta information about third-party applications that third-party vendors use for testing purposes.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>With Amazon EMR release version 4.0 and later, the only accepted parameter is the application name. To pass arguments to applications, you use configuration classifications specified using configuration JSON objects. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-configure-apps.html">Configuring Applications</a>.</p> <p>With earlier Amazon EMR releases, the application is any Amazon or third-party software that you can add to the cluster. This structure contains a list of strings that indicates the software to use with the cluster and accepts a user argument list. Amazon EMR accepts and forwards the argument list to the corresponding installation script as bootstrap action argument.</p>',
  })

export type Application = z.infer<typeof ApplicationSchema>

export const ApplicationListSchema = z.array(ApplicationSchema)

export type ApplicationList = z.infer<typeof ApplicationListSchema>

export const ScaleDownBehaviorSchema = z.enum([
  'TERMINATE_AT_INSTANCE_HOUR',
  'TERMINATE_AT_TASK_COMPLETION',
])

export type ScaleDownBehavior = z.infer<typeof ScaleDownBehaviorSchema>

export const RepoUpgradeOnBootSchema = z.enum(['SECURITY', 'NONE'])

export type RepoUpgradeOnBoot = z.infer<typeof RepoUpgradeOnBootSchema>

export const KerberosAttributesSchema = z
  .object({
    Realm: z.intersection(
      XmlStringMaxLen256Schema,
      z
        .any()
        .meta({
          description:
            'The name of the Kerberos realm to which all nodes in a cluster belong. For example, <code>EC2.INTERNAL</code>. ',
        }),
    ),
    KdcAdminPassword: z.intersection(
      XmlStringMaxLen256Schema,
      z
        .any()
        .meta({
          description:
            'The password used within the cluster for the kadmin service on the cluster-dedicated KDC, which maintains Kerberos principals, password policies, and keytabs for the cluster.',
        }),
    ),
    CrossRealmTrustPrincipalPassword: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'Required only when establishing a cross-realm trust with a KDC in a different realm. The cross-realm principal password, which must be identical across realms.',
          }),
      )
      .exactOptional(),
    ADDomainJoinUser: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'Required only when establishing a cross-realm trust with an Active Directory domain. A user with sufficient privileges to join resources to the domain.',
          }),
      )
      .exactOptional(),
    ADDomainJoinPassword: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description: 'The Active Directory password for <code>ADDomainJoinUser</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Attributes for Kerberos configuration when Kerberos authentication is enabled using a security configuration. For more information see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-kerberos.html">Use Kerberos Authentication</a> in the <i>Amazon EMR Management Guide</i>.',
  })

export type KerberosAttributes = z.infer<typeof KerberosAttributesSchema>

export const OptionalArnTypeSchema = z.string().min(0).max(2048)

export type OptionalArnType = z.infer<typeof OptionalArnTypeSchema>

export const PlacementGroupStrategySchema = z.enum(['SPREAD', 'PARTITION', 'CLUSTER', 'NONE'])

export type PlacementGroupStrategy = z.infer<typeof PlacementGroupStrategySchema>

export const PlacementGroupConfigSchema = z
  .object({
    InstanceRole: z.intersection(
      InstanceRoleTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Role of the instance in the cluster.</p> <p>Starting with Amazon EMR version 5.23.0, the only supported instance role is <code>MASTER</code>.</p>',
        }),
    ),
    PlacementStrategy: z
      .intersection(
        PlacementGroupStrategySchema,
        z
          .any()
          .meta({
            description:
              '<p>EC2 Placement Group strategy associated with instance role.</p> <p>Starting with Amazon EMR version 5.23.0, the only supported placement strategy is <code>SPREAD</code> for the <code>MASTER</code> instance role.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Placement group configuration for an Amazon EMR cluster. The configuration specifies the placement strategy that can be applied to instance roles during cluster creation.</p> <p>To use this configuration, consider attaching managed policy AmazonElasticMapReducePlacementGroupPolicy to the EMR role.</p>',
  })

export type PlacementGroupConfig = z.infer<typeof PlacementGroupConfigSchema>

export const PlacementGroupConfigListSchema = z.array(PlacementGroupConfigSchema)

export type PlacementGroupConfigList = z.infer<typeof PlacementGroupConfigListSchema>

export const ClusterSchema = z
  .object({
    Id: z
      .intersection(
        ClusterIdSchema,
        z.any().meta({ description: 'The unique identifier for the cluster.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the cluster.' }))
      .exactOptional(),
    Status: z
      .intersection(
        ClusterStatusSchema,
        z.any().meta({ description: 'The current status details about the cluster.' }),
      )
      .exactOptional(),
    Ec2InstanceAttributes: z
      .intersection(
        Ec2InstanceAttributesSchema,
        z
          .any()
          .meta({
            description:
              'Provides information about the EC2 instances in a cluster grouped by category. For example, key name, subnet ID, IAM instance profile, and so on.',
          }),
      )
      .exactOptional(),
    InstanceCollectionType: z
      .intersection(
        InstanceCollectionTypeSchema,
        z
          .any()
          .meta({
            description:
              '<note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note> <p>The instance group configuration of the cluster. A value of <code>INSTANCE_GROUP</code> indicates a uniform instance group configuration. A value of <code>INSTANCE_FLEET</code> indicates an instance fleets configuration.</p>',
          }),
      )
      .exactOptional(),
    LogUri: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The path to the Amazon S3 location where logs for this cluster are stored.',
          }),
      )
      .exactOptional(),
    LogEncryptionKmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The KMS key used for encrypting log files. This attribute is only available with EMR version 5.30.0 and later, excluding EMR 6.0.0. ',
          }),
      )
      .exactOptional(),
    RequestedAmiVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The AMI version requested for this cluster.' }),
      )
      .exactOptional(),
    RunningAmiVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The AMI version running on this cluster.' }),
      )
      .exactOptional(),
    ReleaseLabel: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon EMR release label, which determines the version of open-source application packages installed on the cluster. Release labels are in the form <code>emr-x.x.x</code>, where x.x.x is an Amazon EMR release version such as <code>emr-5.14.0</code>. For more information about Amazon EMR release versions and included application versions and features, see <a href="https://docs.aws.amazon.com/emr/latest/ReleaseGuide/">https://docs.aws.amazon.com/emr/latest/ReleaseGuide/</a>. The release label applies only to Amazon EMR releases version 4.0 and later. Earlier versions use <code>AmiVersion</code>.',
          }),
      )
      .exactOptional(),
    AutoTerminate: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the cluster should terminate after completing all steps.',
          }),
      )
      .exactOptional(),
    TerminationProtected: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether Amazon EMR will lock the cluster to prevent the EC2 instances from being terminated by an API call or user intervention, or in the event of a cluster error.',
          }),
      )
      .exactOptional(),
    VisibleToAllUsers: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether the cluster is visible to IAM principals in the Amazon Web Services account associated with the cluster. When <code>true</code>, IAM principals in the Amazon Web Services account can perform EMR cluster actions on the cluster that their IAM policies allow. When <code>false</code>, only the IAM principal that created the cluster and the Amazon Web Services account root user can perform EMR actions, regardless of IAM permissions policies attached to other IAM principals.</p> <p>The default value is <code>true</code> if a value is not provided when creating a cluster using the EMR API <a>RunJobFlow</a> command, the CLI <a href="https://docs.aws.amazon.com/cli/latest/reference/emr/create-cluster.html">create-cluster</a> command, or the Amazon Web Services Management Console.</p>',
          }),
      )
      .exactOptional(),
    Applications: z
      .intersection(
        ApplicationListSchema,
        z.any().meta({ description: 'The applications installed on this cluster.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'A list of tags associated with a cluster.' }),
      )
      .exactOptional(),
    ServiceRole: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The IAM role that Amazon EMR assumes in order to access Amazon Web Services resources on your behalf.',
          }),
      )
      .exactOptional(),
    NormalizedInstanceHours: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'An approximation of the cost of the cluster, represented in m1.small/hours. This value is incremented one time for every hour an m1.small instance runs. Larger instances are weighted more, so an EC2 instance that is roughly four times more expensive would result in the normalized instance hours being incremented by four. This result is only an approximation and does not reflect the actual billing rate.',
          }),
      )
      .exactOptional(),
    MasterPublicDnsName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The DNS name of the master node. If the cluster is on a private subnet, this is the private DNS name. On a public subnet, this is the public DNS name.',
          }),
      )
      .exactOptional(),
    Configurations: z
      .intersection(
        ConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              'Applies only to Amazon EMR releases 4.x and later. The list of Configurations supplied to the EMR cluster.',
          }),
      )
      .exactOptional(),
    SecurityConfiguration: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({ description: 'The name of the security configuration applied to the cluster.' }),
      )
      .exactOptional(),
    AutoScalingRole: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'An IAM role for automatic scaling policies. The default role is <code>EMR_AutoScaling_DefaultRole</code>. The IAM role provides permissions that the automatic scaling feature requires to launch and terminate EC2 instances in an instance group.',
          }),
      )
      .exactOptional(),
    ScaleDownBehavior: z
      .intersection(
        ScaleDownBehaviorSchema,
        z
          .any()
          .meta({
            description:
              'The way that individual Amazon EC2 instances terminate when an automatic scale-in activity occurs or an instance group is resized. <code>TERMINATE_AT_INSTANCE_HOUR</code> indicates that Amazon EMR terminates nodes at the instance-hour boundary, regardless of when the request to terminate the instance was submitted. This option is only available with Amazon EMR 5.1.0 and later and is the default for clusters created using that version. <code>TERMINATE_AT_TASK_COMPLETION</code> indicates that Amazon EMR adds nodes to a deny list and drains tasks from nodes before terminating the Amazon EC2 instances, regardless of the instance-hour boundary. With either behavior, Amazon EMR removes the least active nodes first and blocks instance termination if it could lead to HDFS corruption. <code>TERMINATE_AT_TASK_COMPLETION</code> is available only in Amazon EMR version 4.1.0 and later, and is the default for versions of Amazon EMR earlier than 5.1.0.',
          }),
      )
      .exactOptional(),
    CustomAmiId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'Available only in Amazon EMR version 5.7.0 and later. The ID of a custom Amazon EBS-backed Linux AMI if the cluster uses a custom AMI.',
          }),
      )
      .exactOptional(),
    EbsRootVolumeSize: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The size, in GiB, of the Amazon EBS root device volume of the Linux AMI that is used for each EC2 instance. Available in Amazon EMR version 4.x and later.',
          }),
      )
      .exactOptional(),
    RepoUpgradeOnBoot: z
      .intersection(
        RepoUpgradeOnBootSchema,
        z
          .any()
          .meta({
            description:
              'Applies only when <code>CustomAmiID</code> is used. Specifies the type of updates that are applied from the Amazon Linux AMI package repositories when an instance boots using the AMI.',
          }),
      )
      .exactOptional(),
    KerberosAttributes: z
      .intersection(
        KerberosAttributesSchema,
        z
          .any()
          .meta({
            description:
              'Attributes for Kerberos configuration when Kerberos authentication is enabled using a security configuration. For more information see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-kerberos.html">Use Kerberos Authentication</a> in the <i>Amazon EMR Management Guide</i>.',
          }),
      )
      .exactOptional(),
    ClusterArn: z
      .intersection(
        ArnTypeSchema,
        z.any().meta({ description: 'The Amazon Resource Name of the cluster.' }),
      )
      .exactOptional(),
    OutpostArn: z
      .intersection(
        OptionalArnTypeSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (ARN) of the Outpost where the cluster is launched. ',
          }),
      )
      .exactOptional(),
    StepConcurrencyLevel: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'Specifies the number of steps that can be executed concurrently.',
          }),
      )
      .exactOptional(),
    PlacementGroups: z
      .intersection(
        PlacementGroupConfigListSchema,
        z.any().meta({ description: 'Placement group configured for an Amazon EMR cluster.' }),
      )
      .exactOptional(),
    OSReleaseLabel: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Linux release specified in a cluster launch RunJobFlow request. If no Amazon Linux release was specified, the default Amazon Linux release is shown in the response.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The detailed description of the cluster.' })

export type Cluster = z.infer<typeof ClusterSchema>

export const DescribeClusterOutputSchema = z
  .object({
    Cluster: z
      .intersection(
        ClusterSchema,
        z
          .any()
          .meta({ description: 'This output contains the details for the requested cluster.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'This output contains the description of the cluster.' })

export type DescribeClusterOutput = z.infer<typeof DescribeClusterOutputSchema>

export const DescribeClusterInputSchema = z
  .object({
    ClusterId: z.intersection(
      ClusterIdSchema,
      z.any().meta({ description: 'The identifier of the cluster to describe.' }),
    ),
  })
  .meta({ description: 'This input determines which cluster to describe.' })

export type DescribeClusterInput = z.infer<typeof DescribeClusterInputSchema>

export const JobFlowExecutionStateSchema = z
  .enum([
    'STARTING',
    'BOOTSTRAPPING',
    'RUNNING',
    'WAITING',
    'SHUTTING_DOWN',
    'TERMINATED',
    'COMPLETED',
    'FAILED',
  ])
  .meta({ description: 'The type of instance.' })

export type JobFlowExecutionState = z.infer<typeof JobFlowExecutionStateSchema>

export const JobFlowExecutionStatusDetailSchema = z
  .object({
    State: z.intersection(
      JobFlowExecutionStateSchema,
      z.any().meta({ description: 'The state of the job flow.' }),
    ),
    CreationDateTime: z.intersection(
      DateSchema,
      z.any().meta({ description: 'The creation date and time of the job flow.' }),
    ),
    StartDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The start date and time of the job flow.' }),
      )
      .exactOptional(),
    ReadyDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the job flow was ready to start running bootstrap actions.',
          }),
      )
      .exactOptional(),
    EndDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The completion date and time of the job flow.' }),
      )
      .exactOptional(),
    LastStateChangeReason: z
      .intersection(
        XmlStringSchema,
        z.any().meta({ description: 'Description of the job flow last changed state.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the status of the cluster (job flow).' })

export type JobFlowExecutionStatusDetail = z.infer<typeof JobFlowExecutionStatusDetailSchema>

export const InstanceGroupStateSchema = z.enum([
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

export type InstanceGroupState = z.infer<typeof InstanceGroupStateSchema>

export const InstanceGroupDetailSchema = z
  .object({
    InstanceGroupId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z.any().meta({ description: 'Unique identifier for the instance group.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        XmlStringMaxLen256Schema,
        z.any().meta({ description: 'Friendly name for the instance group.' }),
      )
      .exactOptional(),
    Market: z.intersection(
      MarketTypeSchema,
      z
        .any()
        .meta({ description: 'Market type of the EC2 instances used to create a cluster node.' }),
    ),
    InstanceRole: z.intersection(
      InstanceRoleTypeSchema,
      z.any().meta({ description: 'Instance group role in the cluster' }),
    ),
    BidPrice: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'If specified, indicates that the instance group uses Spot Instances. This is the maximum price you are willing to pay for Spot Instances. Specify <code>OnDemandPrice</code> to set the amount equal to the On-Demand price, or specify an amount in USD.',
          }),
      )
      .exactOptional(),
    InstanceType: z.intersection(
      InstanceTypeSchema,
      z.any().meta({ description: 'EC2 instance type.' }),
    ),
    InstanceRequestCount: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'Target number of instances to run in the instance group.' }),
    ),
    InstanceRunningCount: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'Actual count of running instances.' }),
    ),
    State: z.intersection(
      InstanceGroupStateSchema,
      z
        .any()
        .meta({
          description:
            'State of instance group. The following values are no longer supported: STARTING, TERMINATED, and FAILED.',
        }),
    ),
    LastStateChangeReason: z
      .intersection(
        XmlStringSchema,
        z.any().meta({ description: 'Details regarding the state of the instance group.' }),
      )
      .exactOptional(),
    CreationDateTime: z.intersection(
      DateSchema,
      z.any().meta({ description: 'The date/time the instance group was created.' }),
    ),
    StartDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date/time the instance group was started.' }),
      )
      .exactOptional(),
    ReadyDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({ description: 'The date/time the instance group was available to the cluster.' }),
      )
      .exactOptional(),
    EndDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date/time the instance group was terminated.' }),
      )
      .exactOptional(),
    CustomAmiId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({ description: 'The custom AMI ID to use for the provisioned instance group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Detailed information about an instance group.' })

export type InstanceGroupDetail = z.infer<typeof InstanceGroupDetailSchema>

export const InstanceGroupDetailListSchema = z.array(InstanceGroupDetailSchema)

export type InstanceGroupDetailList = z.infer<typeof InstanceGroupDetailListSchema>

export const PlacementTypeSchema = z
  .object({
    AvailabilityZone: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon EC2 Availability Zone for the cluster. <code>AvailabilityZone</code> is used for uniform instance groups, while <code>AvailabilityZones</code> (plural) is used for instance fleets.',
          }),
      )
      .exactOptional(),
    AvailabilityZones: z
      .intersection(
        XmlStringMaxLen256ListSchema,
        z
          .any()
          .meta({
            description:
              '<p>When multiple Availability Zones are specified, Amazon EMR evaluates them and launches instances in the optimal Availability Zone. <code>AvailabilityZones</code> is used for instance fleets, while <code>AvailabilityZone</code> (singular) is used for uniform instance groups.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The Amazon EC2 Availability Zone configuration of the cluster (job flow).',
  })

export type PlacementType = z.infer<typeof PlacementTypeSchema>

export const JobFlowInstancesDetailSchema = z
  .object({
    MasterInstanceType: z.intersection(
      InstanceTypeSchema,
      z.any().meta({ description: 'The Amazon EC2 master node instance type.' }),
    ),
    MasterPublicDnsName: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'The DNS name of the master node. If the cluster is on a private subnet, this is the private DNS name. On a public subnet, this is the public DNS name.',
          }),
      )
      .exactOptional(),
    MasterInstanceId: z
      .intersection(
        XmlStringSchema,
        z.any().meta({ description: 'The Amazon EC2 instance identifier of the master node.' }),
      )
      .exactOptional(),
    SlaveInstanceType: z.intersection(
      InstanceTypeSchema,
      z.any().meta({ description: 'The Amazon EC2 core and task node instance type.' }),
    ),
    InstanceCount: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of Amazon EC2 instances in the cluster. If the value is 1, the same instance serves as both the master and core and task node. If the value is greater than 1, one instance is the master node and all others are core and task nodes.',
        }),
    ),
    InstanceGroups: z
      .intersection(
        InstanceGroupDetailListSchema,
        z.any().meta({ description: 'Details about the instance groups in a cluster.' }),
      )
      .exactOptional(),
    NormalizedInstanceHours: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'An approximation of the cost of the cluster, represented in m1.small/hours. This value is increased one time for every hour that an m1.small instance runs. Larger instances are weighted more heavily, so an Amazon EC2 instance that is roughly four times more expensive would result in the normalized instance hours being increased incrementally four times. This result is only an approximation and does not reflect the actual billing rate.',
          }),
      )
      .exactOptional(),
    Ec2KeyName: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'The name of an Amazon EC2 key pair that can be used to connect to the master node using SSH.',
          }),
      )
      .exactOptional(),
    Ec2SubnetId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'For clusters launched within Amazon Virtual Private Cloud, this is the identifier of the subnet where the cluster was launched.',
          }),
      )
      .exactOptional(),
    Placement: z
      .intersection(
        PlacementTypeSchema,
        z.any().meta({ description: 'The Amazon EC2 Availability Zone for the cluster.' }),
      )
      .exactOptional(),
    KeepJobFlowAliveWhenNoSteps: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the cluster should remain available after completing all steps.',
          }),
      )
      .exactOptional(),
    TerminationProtected: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the Amazon EC2 instances in the cluster are protected from termination by API calls, user intervention, or in the event of a job-flow error.',
          }),
      )
      .exactOptional(),
    HadoopVersion: z
      .intersection(
        XmlStringMaxLen256Schema,
        z.any().meta({ description: 'The Hadoop version for the cluster.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Specify the type of Amazon EC2 instances that the cluster (job flow) runs on.',
  })

export type JobFlowInstancesDetail = z.infer<typeof JobFlowInstancesDetailSchema>

export const StepExecutionStateSchema = z.enum([
  'PENDING',
  'RUNNING',
  'CONTINUE',
  'COMPLETED',
  'CANCELLED',
  'FAILED',
  'INTERRUPTED',
])

export type StepExecutionState = z.infer<typeof StepExecutionStateSchema>

export const StepExecutionStatusDetailSchema = z
  .object({
    State: z.intersection(
      StepExecutionStateSchema,
      z.any().meta({ description: 'The state of the step.' }),
    ),
    CreationDateTime: z.intersection(
      DateSchema,
      z.any().meta({ description: 'The creation date and time of the step.' }),
    ),
    StartDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The start date and time of the step.' }),
      )
      .exactOptional(),
    EndDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The completion date and time of the step.' }),
      )
      .exactOptional(),
    LastStateChangeReason: z
      .intersection(
        XmlStringSchema,
        z.any().meta({ description: "A description of the step's current state." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The execution state of a step.' })

export type StepExecutionStatusDetail = z.infer<typeof StepExecutionStatusDetailSchema>

export const StepDetailSchema = z
  .object({
    StepConfig: z.intersection(
      StepConfigSchema,
      z.any().meta({ description: 'The step configuration.' }),
    ),
    ExecutionStatusDetail: z.intersection(
      StepExecutionStatusDetailSchema,
      z.any().meta({ description: 'The description of the step status.' }),
    ),
  })
  .meta({ description: 'Combines the execution state and configuration of a step.' })

export type StepDetail = z.infer<typeof StepDetailSchema>

export const StepDetailListSchema = z.array(StepDetailSchema)

export type StepDetailList = z.infer<typeof StepDetailListSchema>

export const ScriptBootstrapActionConfigSchema = z
  .object({
    Path: z.intersection(
      XmlStringSchema,
      z
        .any()
        .meta({
          description: 'Location in Amazon S3 of the script to run during a bootstrap action.',
        }),
    ),
    Args: z
      .intersection(
        XmlStringListSchema,
        z
          .any()
          .meta({
            description: 'A list of command line arguments to pass to the bootstrap action script.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration of the script to run during a bootstrap action.' })

export type ScriptBootstrapActionConfig = z.infer<typeof ScriptBootstrapActionConfigSchema>

export const BootstrapActionConfigSchema = z
  .object({
    Name: z.intersection(
      XmlStringMaxLen256Schema,
      z.any().meta({ description: 'The name of the bootstrap action.' }),
    ),
    ScriptBootstrapAction: z.intersection(
      ScriptBootstrapActionConfigSchema,
      z.any().meta({ description: 'The script run by the bootstrap action.' }),
    ),
  })
  .meta({ description: 'Configuration of a bootstrap action.' })

export type BootstrapActionConfig = z.infer<typeof BootstrapActionConfigSchema>

export const BootstrapActionDetailSchema = z
  .object({
    BootstrapActionConfig: z
      .intersection(
        BootstrapActionConfigSchema,
        z.any().meta({ description: 'A description of the bootstrap action.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Reports the configuration of a bootstrap action in a cluster (job flow).' })

export type BootstrapActionDetail = z.infer<typeof BootstrapActionDetailSchema>

export const BootstrapActionDetailListSchema = z.array(BootstrapActionDetailSchema)

export type BootstrapActionDetailList = z.infer<typeof BootstrapActionDetailListSchema>

export const SupportedProductsListSchema = z.array(XmlStringMaxLen256Schema)

export type SupportedProductsList = z.infer<typeof SupportedProductsListSchema>

export const JobFlowDetailSchema = z
  .object({
    JobFlowId: z.intersection(
      XmlStringMaxLen256Schema,
      z.any().meta({ description: 'The job flow identifier.' }),
    ),
    Name: z.intersection(
      XmlStringMaxLen256Schema,
      z.any().meta({ description: 'The name of the job flow.' }),
    ),
    LogUri: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description: 'The location in Amazon S3 where log files for the job are stored.',
          }),
      )
      .exactOptional(),
    LogEncryptionKmsKeyId: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'The KMS key used for encrypting log files. This attribute is only available with EMR version 5.30.0 and later, excluding EMR 6.0.0.',
          }),
      )
      .exactOptional(),
    AmiVersion: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'Applies only to Amazon EMR AMI versions 3.x and 2.x. For Amazon EMR releases 4.0 and later, <code>ReleaseLabel</code> is used. To specify a custom AMI, use <code>CustomAmiID</code>.',
          }),
      )
      .exactOptional(),
    ExecutionStatusDetail: z.intersection(
      JobFlowExecutionStatusDetailSchema,
      z.any().meta({ description: 'Describes the execution status of the job flow.' }),
    ),
    Instances: z.intersection(
      JobFlowInstancesDetailSchema,
      z.any().meta({ description: 'Describes the Amazon EC2 instances of the job flow.' }),
    ),
    Steps: z
      .intersection(
        StepDetailListSchema,
        z.any().meta({ description: 'A list of steps run by the job flow.' }),
      )
      .exactOptional(),
    BootstrapActions: z
      .intersection(
        BootstrapActionDetailListSchema,
        z.any().meta({ description: 'A list of the bootstrap actions run by the job flow.' }),
      )
      .exactOptional(),
    SupportedProducts: z
      .intersection(
        SupportedProductsListSchema,
        z
          .any()
          .meta({
            description:
              'A list of strings set by third-party software when the job flow is launched. If you are not using third-party software to manage the job flow, this value is empty.',
          }),
      )
      .exactOptional(),
    VisibleToAllUsers: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether the cluster is visible to IAM principals in the Amazon Web Services account associated with the cluster. When <code>true</code>, IAM principals in the Amazon Web Services account can perform EMR cluster actions that their IAM policies allow. When <code>false</code>, only the IAM principal that created the cluster and the Amazon Web Services account root user can perform EMR actions, regardless of IAM permissions policies attached to other IAM principals.</p> <p>The default value is <code>true</code> if a value is not provided when creating a cluster using the EMR API <a>RunJobFlow</a> command, the CLI <a href="https://docs.aws.amazon.com/cli/latest/reference/emr/create-cluster.html">create-cluster</a> command, or the Amazon Web Services Management Console.</p>',
          }),
      )
      .exactOptional(),
    JobFlowRole: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'The IAM role that was specified when the job flow was launched. The EC2 instances of the job flow assume this role.',
          }),
      )
      .exactOptional(),
    ServiceRole: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'The IAM role that is assumed by the Amazon EMR service to access Amazon Web Services resources on your behalf.',
          }),
      )
      .exactOptional(),
    AutoScalingRole: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'An IAM role for automatic scaling policies. The default role is <code>EMR_AutoScaling_DefaultRole</code>. The IAM role provides a way for the automatic scaling feature to get the required permissions it needs to launch and terminate EC2 instances in an instance group.',
          }),
      )
      .exactOptional(),
    ScaleDownBehavior: z
      .intersection(
        ScaleDownBehaviorSchema,
        z
          .any()
          .meta({
            description:
              'The way that individual Amazon EC2 instances terminate when an automatic scale-in activity occurs or an instance group is resized. <code>TERMINATE_AT_INSTANCE_HOUR</code> indicates that Amazon EMR terminates nodes at the instance-hour boundary, regardless of when the request to terminate the instance was submitted. This option is only available with Amazon EMR 5.1.0 and later and is the default for clusters created using that version. <code>TERMINATE_AT_TASK_COMPLETION</code> indicates that Amazon EMR adds nodes to a deny list and drains tasks from nodes before terminating the Amazon EC2 instances, regardless of the instance-hour boundary. With either behavior, Amazon EMR removes the least active nodes first and blocks instance termination if it could lead to HDFS corruption. <code>TERMINATE_AT_TASK_COMPLETION</code> available only in Amazon EMR version 4.1.0 and later, and is the default for versions of Amazon EMR earlier than 5.1.0.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A description of a cluster (job flow).' })

export type JobFlowDetail = z.infer<typeof JobFlowDetailSchema>

export const JobFlowDetailListSchema = z.array(JobFlowDetailSchema)

export type JobFlowDetailList = z.infer<typeof JobFlowDetailListSchema>

export const DescribeJobFlowsOutputSchema = z
  .object({
    JobFlows: z
      .intersection(
        JobFlowDetailListSchema,
        z.any().meta({ description: 'A list of job flows matching the parameters supplied.' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The output for the <a>DescribeJobFlows</a> operation. ' })

export type DescribeJobFlowsOutput = z.infer<typeof DescribeJobFlowsOutputSchema>

export const JobFlowExecutionStateListSchema = z.array(JobFlowExecutionStateSchema)

export type JobFlowExecutionStateList = z.infer<typeof JobFlowExecutionStateListSchema>

export const DescribeJobFlowsInputSchema = z
  .object({
    CreatedAfter: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'Return only job flows created after this date and time.' }),
      )
      .exactOptional(),
    CreatedBefore: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'Return only job flows created before this date and time.' }),
      )
      .exactOptional(),
    JobFlowIds: z
      .intersection(
        XmlStringListSchema,
        z
          .any()
          .meta({
            description: 'Return only job flows whose job flow ID is contained in this list.',
          }),
      )
      .exactOptional(),
    JobFlowStates: z
      .intersection(
        JobFlowExecutionStateListSchema,
        z
          .any()
          .meta({ description: 'Return only job flows whose state is contained in this list.' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The input for the <a>DescribeJobFlows</a> operation. ' })

export type DescribeJobFlowsInput = z.infer<typeof DescribeJobFlowsInputSchema>

export const ExecutionEngineTypeSchema = z.literal('EMR')

export type ExecutionEngineType = z.infer<typeof ExecutionEngineTypeSchema>

export const ExecutionEngineConfigSchema = z
  .object({
    Id: z.intersection(
      XmlStringMaxLen256Schema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of the execution engine. For an EMR cluster, this is the cluster ID.',
        }),
    ),
    Type: z
      .intersection(
        ExecutionEngineTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of execution engine. A value of <code>EMR</code> specifies an EMR cluster.',
          }),
      )
      .exactOptional(),
    MasterInstanceSecurityGroupId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'An optional unique ID of an EC2 security group to associate with the master instance of the EMR cluster for this notebook execution. For more information see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-managed-notebooks-security-groups.html">Specifying EC2 Security Groups for EMR Notebooks</a> in the <i>EMR Management Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the execution engine (cluster) to run the notebook and perform the notebook execution, for example, an EMR cluster.',
  })

export type ExecutionEngineConfig = z.infer<typeof ExecutionEngineConfigSchema>

export const NotebookExecutionStatusSchema = z.enum([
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

export type NotebookExecutionStatus = z.infer<typeof NotebookExecutionStatusSchema>

export const NotebookExecutionSchema = z
  .object({
    NotebookExecutionId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z.any().meta({ description: 'The unique identifier of a notebook execution.' }),
      )
      .exactOptional(),
    EditorId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'The unique identifier of the EMR Notebook that is used for the notebook execution.',
          }),
      )
      .exactOptional(),
    ExecutionEngine: z
      .intersection(
        ExecutionEngineConfigSchema,
        z
          .any()
          .meta({
            description:
              'The execution engine, such as an EMR cluster, used to run the EMR notebook and perform the notebook execution.',
          }),
      )
      .exactOptional(),
    NotebookExecutionName: z
      .intersection(
        XmlStringMaxLen256Schema,
        z.any().meta({ description: 'A name for the notebook execution.' }),
      )
      .exactOptional(),
    NotebookParams: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'Input parameters in JSON format passed to the EMR Notebook at runtime for execution.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        NotebookExecutionStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the notebook execution.</p> <ul> <li> <p> <code>START_PENDING</code> indicates that the cluster has received the execution request but execution has not begun.</p> </li> <li> <p> <code>STARTING</code> indicates that the execution is starting on the cluster.</p> </li> <li> <p> <code>RUNNING</code> indicates that the execution is being processed by the cluster.</p> </li> <li> <p> <code>FINISHING</code> indicates that execution processing is in the final stages.</p> </li> <li> <p> <code>FINISHED</code> indicates that the execution has completed without error.</p> </li> <li> <p> <code>FAILING</code> indicates that the execution is failing and will not finish successfully.</p> </li> <li> <p> <code>FAILED</code> indicates that the execution failed.</p> </li> <li> <p> <code>STOP_PENDING</code> indicates that the cluster has received a <code>StopNotebookExecution</code> request and the stop is pending.</p> </li> <li> <p> <code>STOPPING</code> indicates that the cluster is in the process of stopping the execution as a result of a <code>StopNotebookExecution</code> request.</p> </li> <li> <p> <code>STOPPED</code> indicates that the execution stopped because of a <code>StopNotebookExecution</code> request.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The timestamp when notebook execution started.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The timestamp when notebook execution ended.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        XmlStringMaxLen256Schema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the notebook execution.' }),
      )
      .exactOptional(),
    OutputNotebookURI: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description: "The location of the notebook execution's output file in Amazon S3.",
          }),
      )
      .exactOptional(),
    LastStateChangeReason: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description: 'The reason for the latest status change of the notebook execution.',
          }),
      )
      .exactOptional(),
    NotebookInstanceSecurityGroupId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'The unique identifier of the EC2 security group associated with the EMR Notebook instance. For more information see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-managed-notebooks-security-groups.html">Specifying EC2 Security Groups for EMR Notebooks</a> in the <i>EMR Management Guide</i>.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags associated with a notebook execution. Tags are user-defined key-value pairs that consist of a required key string with a maximum of 128 characters and an optional value string with a maximum of 256 characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A notebook execution. An execution is a specific instance that an EMR Notebook is run using the <code>StartNotebookExecution</code> action.',
  })

export type NotebookExecution = z.infer<typeof NotebookExecutionSchema>

export const DescribeNotebookExecutionOutputSchema = z.object({
  NotebookExecution: z
    .intersection(
      NotebookExecutionSchema,
      z.any().meta({ description: 'Properties of the notebook execution.' }),
    )
    .exactOptional(),
})

export type DescribeNotebookExecutionOutput = z.infer<typeof DescribeNotebookExecutionOutputSchema>

export const DescribeNotebookExecutionInputSchema = z.object({
  NotebookExecutionId: z.intersection(
    XmlStringMaxLen256Schema,
    z.any().meta({ description: 'The unique identifier of the notebook execution.' }),
  ),
})

export type DescribeNotebookExecutionInput = z.infer<typeof DescribeNotebookExecutionInputSchema>

export const SimplifiedApplicationSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The returned release label application name. For example, <code>hadoop</code>.',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The returned release label application version. For example, <code>3.2.1</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The returned release label application names or versions.' })

export type SimplifiedApplication = z.infer<typeof SimplifiedApplicationSchema>

export const SimplifiedApplicationListSchema = z.array(SimplifiedApplicationSchema)

export type SimplifiedApplicationList = z.infer<typeof SimplifiedApplicationListSchema>

export const OSReleaseSchema = z
  .object({
    Label: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Linux release specified for a cluster in the RunJobFlow request. The format is as shown in <a href="https://docs.aws.amazon.com/AL2/latest/relnotes/relnotes-20220218.html"> <i>Amazon Linux 2 Release Notes</i> </a>. For example, 2.0.20220218.1.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The Amazon Linux release specified for a cluster in the RunJobFlow request.',
  })

export type OSRelease = z.infer<typeof OSReleaseSchema>

export const OSReleaseListSchema = z.array(OSReleaseSchema)

export type OSReleaseList = z.infer<typeof OSReleaseListSchema>

export const DescribeReleaseLabelOutputSchema = z.object({
  ReleaseLabel: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The target release label described in the response.' }),
    )
    .exactOptional(),
  Applications: z
    .intersection(
      SimplifiedApplicationListSchema,
      z
        .any()
        .meta({
          description:
            'The list of applications available for the target release label. <code>Name</code> is the name of the application. <code>Version</code> is the concise version of the application.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The pagination token. Reserved for future use. Currently set to null.',
        }),
    )
    .exactOptional(),
  AvailableOSReleases: z
    .intersection(
      OSReleaseListSchema,
      z
        .any()
        .meta({
          description:
            'The list of available Amazon Linux release versions for an Amazon EMR release. Contains a Label field that is formatted as shown in <a href="https://docs.aws.amazon.com/AL2/latest/relnotes/relnotes-al2.html"> <i>Amazon Linux 2 Release Notes</i> </a>. For example, <a href="https://docs.aws.amazon.com/AL2/latest/relnotes/relnotes-20220218.html">2.0.20220218.1</a>.',
        }),
    )
    .exactOptional(),
})

export type DescribeReleaseLabelOutput = z.infer<typeof DescribeReleaseLabelOutputSchema>

export const MaxResultsNumberSchema = z.int().min(1).max(100)

export type MaxResultsNumber = z.infer<typeof MaxResultsNumberSchema>

export const DescribeReleaseLabelInputSchema = z.object({
  ReleaseLabel: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The target release label to be described.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The pagination token. Reserved for future use. Currently set to null.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsNumberSchema,
      z.any().meta({ description: 'Reserved for future use. Currently set to null.' }),
    )
    .exactOptional(),
})

export type DescribeReleaseLabelInput = z.infer<typeof DescribeReleaseLabelInputSchema>

export const DescribeSecurityConfigurationOutputSchema = z.object({
  Name: z
    .intersection(
      XmlStringSchema,
      z.any().meta({ description: 'The name of the security configuration.' }),
    )
    .exactOptional(),
  SecurityConfiguration: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The security configuration details in JSON format.' }),
    )
    .exactOptional(),
  CreationDateTime: z
    .intersection(
      DateSchema,
      z.any().meta({ description: 'The date and time the security configuration was created' }),
    )
    .exactOptional(),
})

export type DescribeSecurityConfigurationOutput = z.infer<
  typeof DescribeSecurityConfigurationOutputSchema
>

export const DescribeSecurityConfigurationInputSchema = z.object({
  Name: z.intersection(
    XmlStringSchema,
    z.any().meta({ description: 'The name of the security configuration.' }),
  ),
})

export type DescribeSecurityConfigurationInput = z.infer<
  typeof DescribeSecurityConfigurationInputSchema
>

export const HadoopStepConfigSchema = z
  .object({
    Jar: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The path to the JAR file that runs during the step.' }),
      )
      .exactOptional(),
    Properties: z
      .intersection(
        StringMapSchema,
        z
          .any()
          .meta({
            description:
              'The list of Java properties that are set when the step runs. You can use these properties to pass key-value pairs to your main function.',
          }),
      )
      .exactOptional(),
    MainClass: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the main class in the specified Java file. If not specified, the JAR file should specify a main class in its manifest file.',
          }),
      )
      .exactOptional(),
    Args: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              "The list of command line arguments to pass to the JAR file's main function for execution.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A cluster step consisting of a JAR file whose main function will be executed. The main function submits a job for Hadoop to execute and waits for the job to finish or fail.',
  })

export type HadoopStepConfig = z.infer<typeof HadoopStepConfigSchema>

export const StepStateSchema = z.enum([
  'PENDING',
  'CANCEL_PENDING',
  'RUNNING',
  'COMPLETED',
  'CANCELLED',
  'FAILED',
  'INTERRUPTED',
])

export type StepState = z.infer<typeof StepStateSchema>

export const StepStateChangeReasonCodeSchema = z.literal('NONE')

export type StepStateChangeReasonCode = z.infer<typeof StepStateChangeReasonCodeSchema>

export const StepStateChangeReasonSchema = z
  .object({
    Code: z
      .intersection(
        StepStateChangeReasonCodeSchema,
        z
          .any()
          .meta({
            description:
              'The programmable code for the state change reason. Note: Currently, the service provides no code for the state change.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The descriptive message for the state change reason.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of the step state change reason.' })

export type StepStateChangeReason = z.infer<typeof StepStateChangeReasonSchema>

export const FailureDetailsSchema = z
  .object({
    Reason: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The reason for the step failure. In the case where the service cannot successfully determine the root cause of the failure, it returns "Unknown Error" as a reason.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The descriptive message including the error the Amazon EMR service has identified as the cause of step failure. This is text from an error log that describes the root cause of the failure.',
          }),
      )
      .exactOptional(),
    LogFile: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The path to the log file where the step failure root cause was originally recorded.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The details of the step failure. The service attempts to detect the root cause for many common failures.',
  })

export type FailureDetails = z.infer<typeof FailureDetailsSchema>

export const StepTimelineSchema = z
  .object({
    CreationDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time when the cluster step was created.' }),
      )
      .exactOptional(),
    StartDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time when the cluster step execution started.' }),
      )
      .exactOptional(),
    EndDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The date and time when the cluster step execution completed or failed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The timeline of the cluster step lifecycle.' })

export type StepTimeline = z.infer<typeof StepTimelineSchema>

export const StepStatusSchema = z
  .object({
    State: z
      .intersection(
        StepStateSchema,
        z.any().meta({ description: 'The execution state of the cluster step.' }),
      )
      .exactOptional(),
    StateChangeReason: z
      .intersection(
        StepStateChangeReasonSchema,
        z.any().meta({ description: 'The reason for the step execution status change.' }),
      )
      .exactOptional(),
    FailureDetails: z
      .intersection(
        FailureDetailsSchema,
        z
          .any()
          .meta({
            description:
              'The details for the step failure including reason, message, and log file path where the root cause was identified.',
          }),
      )
      .exactOptional(),
    Timeline: z
      .intersection(
        StepTimelineSchema,
        z.any().meta({ description: 'The timeline of the cluster step status over time.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The execution status details of the cluster step.' })

export type StepStatus = z.infer<typeof StepStatusSchema>

export const StepSchema = z
  .object({
    Id: z
      .intersection(
        StepIdSchema,
        z.any().meta({ description: 'The identifier of the cluster step.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the cluster step.' }))
      .exactOptional(),
    Config: z
      .intersection(
        HadoopStepConfigSchema,
        z.any().meta({ description: 'The Hadoop job configuration of the cluster step.' }),
      )
      .exactOptional(),
    ActionOnFailure: z
      .intersection(
        ActionOnFailureSchema,
        z
          .any()
          .meta({
            description:
              "<p>The action to take when the cluster step fails. Possible values are <code>TERMINATE_CLUSTER</code>, <code>CANCEL_AND_WAIT</code>, and <code>CONTINUE</code>. <code>TERMINATE_JOB_FLOW</code> is provided for backward compatibility. We recommend using <code>TERMINATE_CLUSTER</code> instead.</p> <p>If a cluster's <code>StepConcurrencyLevel</code> is greater than <code>1</code>, do not use <code>AddJobFlowSteps</code> to submit a step with this parameter set to <code>CANCEL_AND_WAIT</code> or <code>TERMINATE_CLUSTER</code>. The step is not submitted and the action fails with a message that the <code>ActionOnFailure</code> setting is not valid.</p> <p>If you change a cluster's <code>StepConcurrencyLevel</code> to be greater than 1 while a step is running, the <code>ActionOnFailure</code> parameter may not behave as you expect. In this case, for a step that fails with this parameter set to <code>CANCEL_AND_WAIT</code>, pending steps and the running step are not canceled; for a step that fails with this parameter set to <code>TERMINATE_CLUSTER</code>, the cluster does not terminate.</p>",
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StepStatusSchema,
        z.any().meta({ description: 'The current execution status details of the cluster step.' }),
      )
      .exactOptional(),
    ExecutionRoleArn: z
      .intersection(
        OptionalArnTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the runtime role for a step on the cluster. The runtime role can be a cross-account IAM role. The runtime role ARN is a combination of account ID, role name, and role type using the following format: <code>arn:partition:service:region:account:resource</code>. </p> <p>For example, <code>arn:aws:iam::1234567890:role/ReadOnly</code> is a correctly formatted runtime role ARN.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'This represents a step in a cluster.' })

export type Step = z.infer<typeof StepSchema>

export const DescribeStepOutputSchema = z
  .object({
    Step: z
      .intersection(
        StepSchema,
        z.any().meta({ description: 'The step details for the requested step identifier.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'This output contains the description of the cluster step.' })

export type DescribeStepOutput = z.infer<typeof DescribeStepOutputSchema>

export const DescribeStepInputSchema = z
  .object({
    ClusterId: z.intersection(
      ClusterIdSchema,
      z.any().meta({ description: 'The identifier of the cluster with steps to describe.' }),
    ),
    StepId: z.intersection(
      StepIdSchema,
      z.any().meta({ description: 'The identifier of the step to describe.' }),
    ),
  })
  .meta({ description: 'This input determines which step to describe.' })

export type DescribeStepInput = z.infer<typeof DescribeStepInputSchema>

export const StudioSchema = z
  .object({
    StudioId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z.any().meta({ description: 'The ID of the Amazon EMR Studio.' }),
      )
      .exactOptional(),
    StudioArn: z
      .intersection(
        XmlStringMaxLen256Schema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Amazon EMR Studio.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        XmlStringMaxLen256Schema,
        z.any().meta({ description: 'The name of the Amazon EMR Studio.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        XmlStringMaxLen256Schema,
        z.any().meta({ description: 'The detailed description of the Amazon EMR Studio.' }),
      )
      .exactOptional(),
    AuthMode: z
      .intersection(
        AuthModeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the Amazon EMR Studio authenticates users using IAM or IAM Identity Center.',
          }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z.any().meta({ description: 'The ID of the VPC associated with the Amazon EMR Studio.' }),
      )
      .exactOptional(),
    SubnetIds: z
      .intersection(
        SubnetIdListSchema,
        z
          .any()
          .meta({
            description: 'The list of IDs of the subnets associated with the Amazon EMR Studio.',
          }),
      )
      .exactOptional(),
    ServiceRole: z
      .intersection(
        XmlStringSchema,
        z.any().meta({ description: 'The name of the IAM role assumed by the Amazon EMR Studio.' }),
      )
      .exactOptional(),
    UserRole: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the IAM role assumed by users logged in to the Amazon EMR Studio. A Studio only requires a <code>UserRole</code> when you use IAM authentication.',
          }),
      )
      .exactOptional(),
    WorkspaceSecurityGroupId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'The ID of the Workspace security group associated with the Amazon EMR Studio. The Workspace security group allows outbound network traffic to resources in the Engine security group and to the internet.',
          }),
      )
      .exactOptional(),
    EngineSecurityGroupId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'The ID of the Engine security group associated with the Amazon EMR Studio. The Engine security group allows inbound network traffic from resources in the Workspace security group.',
          }),
      )
      .exactOptional(),
    Url: z
      .intersection(
        XmlStringSchema,
        z.any().meta({ description: 'The unique access URL of the Amazon EMR Studio.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time the Amazon EMR Studio was created.' }),
      )
      .exactOptional(),
    DefaultS3Location: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 location to back up Amazon EMR Studio Workspaces and notebook files.',
          }),
      )
      .exactOptional(),
    IdpAuthUrl: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              "Your identity provider's authentication endpoint. Amazon EMR Studio redirects federated users to this endpoint for authentication when logging in to a Studio with the Studio URL.",
          }),
      )
      .exactOptional(),
    IdpRelayStateParameterName: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description: "The name of your identity provider's <code>RelayState</code> parameter.",
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'A list of tags associated with the Amazon EMR Studio.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Details for an Amazon EMR Studio including ID, creation time, name, and so on.',
  })

export type Studio = z.infer<typeof StudioSchema>

export const DescribeStudioOutputSchema = z.object({
  Studio: z
    .intersection(StudioSchema, z.any().meta({ description: 'The Amazon EMR Studio details.' }))
    .exactOptional(),
})

export type DescribeStudioOutput = z.infer<typeof DescribeStudioOutputSchema>

export const DescribeStudioInputSchema = z.object({
  StudioId: z.intersection(
    XmlStringMaxLen256Schema,
    z.any().meta({ description: 'The Amazon EMR Studio ID.' }),
  ),
})

export type DescribeStudioInput = z.infer<typeof DescribeStudioInputSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const AutoTerminationPolicySchema = z
  .object({
    IdleTimeout: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the amount of idle time in seconds after which the cluster automatically terminates. You can specify a minimum of 60 seconds and a maximum of 604800 seconds (seven days).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An auto-termination policy for an Amazon EMR cluster. An auto-termination policy defines the amount of idle time in seconds after which a cluster automatically terminates. For alternative cluster termination options, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-termination.html">Control cluster termination</a>.',
  })

export type AutoTerminationPolicy = z.infer<typeof AutoTerminationPolicySchema>

export const GetAutoTerminationPolicyOutputSchema = z.object({
  AutoTerminationPolicy: z
    .intersection(
      AutoTerminationPolicySchema,
      z
        .any()
        .meta({
          description:
            'Specifies the auto-termination policy that is attached to an Amazon EMR cluster. ',
        }),
    )
    .exactOptional(),
})

export type GetAutoTerminationPolicyOutput = z.infer<typeof GetAutoTerminationPolicyOutputSchema>

export const GetAutoTerminationPolicyInputSchema = z.object({
  ClusterId: z.intersection(
    ClusterIdSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the ID of the Amazon EMR cluster for which the auto-termination policy will be fetched.',
      }),
  ),
})

export type GetAutoTerminationPolicyInput = z.infer<typeof GetAutoTerminationPolicyInputSchema>

export const PortSchema = z.int().min(-1).max(65535)

export type Port = z.infer<typeof PortSchema>

export const PortRangeSchema = z
  .object({
    MinRange: z.intersection(
      PortSchema,
      z
        .any()
        .meta({ description: 'The smallest port number in a specified range of port numbers.' }),
    ),
    MaxRange: z
      .intersection(
        PortSchema,
        z
          .any()
          .meta({ description: 'The smallest port number in a specified range of port numbers.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of port ranges that are permitted to allow inbound traffic from all public IP addresses. To specify a single port, use the same value for <code>MinRange</code> and <code>MaxRange</code>.',
  })

export type PortRange = z.infer<typeof PortRangeSchema>

export const PortRangesSchema = z.array(PortRangeSchema)

export type PortRanges = z.infer<typeof PortRangesSchema>

export const BlockPublicAccessConfigurationSchema = z
  .object({
    BlockPublicSecurityGroupRules: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether Amazon EMR block public access is enabled (<code>true</code>) or disabled (<code>false</code>). By default, the value is <code>false</code> for accounts that have created EMR clusters before July 2019. For accounts created after this, the default is <code>true</code>.',
        }),
    ),
    PermittedPublicSecurityGroupRuleRanges: z
      .intersection(
        PortRangesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies ports and port ranges that are permitted to have security group rules that allow inbound traffic from all public sources. For example, if Port 23 (Telnet) is specified for <code>PermittedPublicSecurityGroupRuleRanges</code>, Amazon EMR allows cluster creation if a security group associated with the cluster has a rule that allows inbound traffic on Port 23 from IPv4 0.0.0.0/0 or IPv6 port ::/0 as the source.</p> <p>By default, Port 22, which is used for SSH access to the cluster EC2 instances, is in the list of <code>PermittedPublicSecurityGroupRuleRanges</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A configuration for Amazon EMR block public access. When <code>BlockPublicSecurityGroupRules</code> is set to <code>true</code>, Amazon EMR prevents cluster creation if one of the cluster's security groups has a rule that allows inbound traffic from 0.0.0.0/0 or ::/0 on a port, unless the port is specified as an exception using <code>PermittedPublicSecurityGroupRuleRanges</code>.",
  })

export type BlockPublicAccessConfiguration = z.infer<typeof BlockPublicAccessConfigurationSchema>

export const BlockPublicAccessConfigurationMetadataSchema = z
  .object({
    CreationDateTime: z.intersection(
      DateSchema,
      z.any().meta({ description: 'The date and time that the configuration was created.' }),
    ),
    CreatedByArn: z.intersection(
      ArnTypeSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name that created or last modified the configuration.',
        }),
    ),
  })
  .meta({
    description:
      'Properties that describe the Amazon Web Services principal that created the <code>BlockPublicAccessConfiguration</code> using the <code>PutBlockPublicAccessConfiguration</code> action as well as the date and time that the configuration was created. Each time a configuration for block public access is updated, Amazon EMR updates this metadata.',
  })

export type BlockPublicAccessConfigurationMetadata = z.infer<
  typeof BlockPublicAccessConfigurationMetadataSchema
>

export const GetBlockPublicAccessConfigurationOutputSchema = z.object({
  BlockPublicAccessConfiguration: z.intersection(
    BlockPublicAccessConfigurationSchema,
    z
      .any()
      .meta({
        description:
          '<p>A configuration for Amazon EMR block public access. The configuration applies to all clusters created in your account for the current Region. The configuration specifies whether block public access is enabled. If block public access is enabled, security groups associated with the cluster cannot have rules that allow inbound traffic from 0.0.0.0/0 or ::/0 on a port, unless the port is specified as an exception using <code>PermittedPublicSecurityGroupRuleRanges</code> in the <code>BlockPublicAccessConfiguration</code>. By default, Port 22 (SSH) is an exception, and public access is allowed on this port. You can change this by updating the block public access configuration to remove the exception.</p> <note> <p>For accounts that created clusters in a Region before November 25, 2019, block public access is disabled by default in that Region. To use this feature, you must manually enable and configure it. For accounts that did not create an EMR cluster in a Region before this date, block public access is enabled by default in that Region.</p> </note>',
      }),
  ),
  BlockPublicAccessConfigurationMetadata: z.intersection(
    BlockPublicAccessConfigurationMetadataSchema,
    z
      .any()
      .meta({
        description:
          'Properties that describe the Amazon Web Services principal that created the <code>BlockPublicAccessConfiguration</code> using the <code>PutBlockPublicAccessConfiguration</code> action as well as the date and time that the configuration was created. Each time a configuration for block public access is updated, Amazon EMR updates this metadata.',
      }),
  ),
})

export type GetBlockPublicAccessConfigurationOutput = z.infer<
  typeof GetBlockPublicAccessConfigurationOutputSchema
>

export const GetBlockPublicAccessConfigurationInputSchema = z.object({})

export type GetBlockPublicAccessConfigurationInput = z.infer<
  typeof GetBlockPublicAccessConfigurationInputSchema
>

export const UsernamePasswordSchema = z
  .object({
    Username: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'The username associated with the temporary credentials that you use to connect to cluster endpoints.',
          }),
      )
      .exactOptional(),
    Password: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'The password associated with the temporary credentials that you use to connect to cluster endpoints.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The username and password that you use to connect to cluster endpoints.' })

export type UsernamePassword = z.infer<typeof UsernamePasswordSchema>

export const CredentialsSchema = z
  .object({
    UsernamePassword: z
      .intersection(
        UsernamePasswordSchema,
        z
          .any()
          .meta({
            description: 'The username and password that you use to connect to cluster endpoints.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The credentials that you can use to connect to cluster endpoints. Credentials consist of a username and a password.',
  })

export type Credentials = z.infer<typeof CredentialsSchema>

export const GetClusterSessionCredentialsOutputSchema = z.object({
  Credentials: z
    .intersection(
      CredentialsSchema,
      z
        .any()
        .meta({
          description:
            'The credentials that you can use to connect to cluster endpoints that support username and password authentication.',
        }),
    )
    .exactOptional(),
  ExpiresAt: z
    .intersection(
      DateSchema,
      z
        .any()
        .meta({
          description:
            'The time when the credentials that are returned by the <code>GetClusterSessionCredentials</code> API expire.',
        }),
    )
    .exactOptional(),
})

export type GetClusterSessionCredentialsOutput = z.infer<
  typeof GetClusterSessionCredentialsOutputSchema
>

export const GetClusterSessionCredentialsInputSchema = z.object({
  ClusterId: z.intersection(
    XmlStringMaxLen256Schema,
    z.any().meta({ description: 'The unique identifier of the cluster.' }),
  ),
  ExecutionRoleArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the runtime role for interactive workload submission on the cluster. The runtime role can be a cross-account IAM role. The runtime role ARN is a combination of account ID, role name, and role type using the following format: <code>arn:partition:service:region:account:resource</code>.',
      }),
  ),
})

export type GetClusterSessionCredentialsInput = z.infer<
  typeof GetClusterSessionCredentialsInputSchema
>

export const ComputeLimitsUnitTypeSchema = z.enum(['InstanceFleetUnits', 'Instances', 'VCPU'])

export type ComputeLimitsUnitType = z.infer<typeof ComputeLimitsUnitTypeSchema>

export const ComputeLimitsSchema = z
  .object({
    UnitType: z.intersection(
      ComputeLimitsUnitTypeSchema,
      z
        .any()
        .meta({ description: ' The unit type used for specifying a managed scaling policy. ' }),
    ),
    MinimumCapacityUnits: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            ' The lower boundary of EC2 units. It is measured through vCPU cores or instances for instance groups and measured through units for instance fleets. Managed scaling activities are not allowed beyond this boundary. The limit only applies to the core and task nodes. The master node cannot be scaled after initial configuration. ',
        }),
    ),
    MaximumCapacityUnits: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            ' The upper boundary of EC2 units. It is measured through vCPU cores or instances for instance groups and measured through units for instance fleets. Managed scaling activities are not allowed beyond this boundary. The limit only applies to the core and task nodes. The master node cannot be scaled after initial configuration. ',
        }),
    ),
    MaximumOnDemandCapacityUnits: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The upper boundary of On-Demand EC2 units. It is measured through vCPU cores or instances for instance groups and measured through units for instance fleets. The On-Demand units are not allowed to scale beyond this boundary. The parameter is used to split capacity allocation between On-Demand and Spot Instances. ',
          }),
      )
      .exactOptional(),
    MaximumCoreCapacityUnits: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The upper boundary of EC2 units for core node type in a cluster. It is measured through vCPU cores or instances for instance groups and measured through units for instance fleets. The core units are not allowed to scale beyond this boundary. The parameter is used to split capacity allocation between core and task nodes. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The EC2 unit limits for a managed scaling policy. The managed scaling activity of a cluster can not be above or below these limits. The limit only applies to the core and task nodes. The master node cannot be scaled after initial configuration. ',
  })

export type ComputeLimits = z.infer<typeof ComputeLimitsSchema>

export const ManagedScalingPolicySchema = z
  .object({
    ComputeLimits: z
      .intersection(
        ComputeLimitsSchema,
        z
          .any()
          .meta({
            description:
              'The EC2 unit limits for a managed scaling policy. The managed scaling activity of a cluster is not allowed to go above or below these limits. The limit only applies to the core and task nodes. The master node cannot be scaled after initial configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Managed scaling policy for an Amazon EMR cluster. The policy specifies the limits for resources that can be added or terminated from a cluster. The policy only applies to the core and task nodes. The master node cannot be scaled after initial configuration. ',
  })

export type ManagedScalingPolicy = z.infer<typeof ManagedScalingPolicySchema>

export const GetManagedScalingPolicyOutputSchema = z.object({
  ManagedScalingPolicy: z
    .intersection(
      ManagedScalingPolicySchema,
      z
        .any()
        .meta({
          description:
            'Specifies the managed scaling policy that is attached to an Amazon EMR cluster. ',
        }),
    )
    .exactOptional(),
})

export type GetManagedScalingPolicyOutput = z.infer<typeof GetManagedScalingPolicyOutputSchema>

export const GetManagedScalingPolicyInputSchema = z.object({
  ClusterId: z.intersection(
    ClusterIdSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the ID of the cluster for which the managed scaling policy will be fetched. ',
      }),
  ),
})

export type GetManagedScalingPolicyInput = z.infer<typeof GetManagedScalingPolicyInputSchema>

export const SessionMappingDetailSchema = z
  .object({
    StudioId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z.any().meta({ description: 'The ID of the Amazon EMR Studio.' }),
      )
      .exactOptional(),
    IdentityId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({ description: 'The globally unique identifier (GUID) of the user or group.' }),
      )
      .exactOptional(),
    IdentityName: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'The name of the user or group. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserName">UserName</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-DisplayName">DisplayName</a> in the <i>IAM Identity Center Identity Store API Reference</i>.',
          }),
      )
      .exactOptional(),
    IdentityType: z
      .intersection(
        IdentityTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the identity mapped to the Amazon EMR Studio is a user or a group.',
          }),
      )
      .exactOptional(),
    SessionPolicyArn: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the session policy associated with the user or group.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time the session mapping was created.' }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time the session mapping was last modified.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details for an Amazon EMR Studio session mapping including creation time, user or group ID, Studio ID, and so on.',
  })

export type SessionMappingDetail = z.infer<typeof SessionMappingDetailSchema>

export const GetStudioSessionMappingOutputSchema = z.object({
  SessionMapping: z
    .intersection(
      SessionMappingDetailSchema,
      z
        .any()
        .meta({
          description:
            'The session mapping details for the specified Amazon EMR Studio and identity, including session policy ARN and creation time.',
        }),
    )
    .exactOptional(),
})

export type GetStudioSessionMappingOutput = z.infer<typeof GetStudioSessionMappingOutputSchema>

export const GetStudioSessionMappingInputSchema = z.object({
  StudioId: z.intersection(
    XmlStringMaxLen256Schema,
    z.any().meta({ description: 'The ID of the Amazon EMR Studio.' }),
  ),
  IdentityId: z
    .intersection(
      XmlStringMaxLen256Schema,
      z
        .any()
        .meta({
          description:
            'The globally unique identifier (GUID) of the user or group. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserId">UserId</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-GroupId">GroupId</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified.',
        }),
    )
    .exactOptional(),
  IdentityName: z
    .intersection(
      XmlStringMaxLen256Schema,
      z
        .any()
        .meta({
          description:
            'The name of the user or group to fetch. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserName">UserName</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-DisplayName">DisplayName</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified.',
        }),
    )
    .exactOptional(),
  IdentityType: z.intersection(
    IdentityTypeSchema,
    z.any().meta({ description: 'Specifies whether the identity to fetch is a user or a group.' }),
  ),
})

export type GetStudioSessionMappingInput = z.infer<typeof GetStudioSessionMappingInputSchema>

export const CommandSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the command.' }))
      .exactOptional(),
    ScriptPath: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon S3 location of the command script.' }),
      )
      .exactOptional(),
    Args: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({ description: 'Arguments for Amazon EMR to pass to the command for execution.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An entity describing an executable that runs on a cluster.' })

export type Command = z.infer<typeof CommandSchema>

export const CommandListSchema = z.array(CommandSchema)

export type CommandList = z.infer<typeof CommandListSchema>

export const MarkerSchema = z.string()

export type Marker = z.infer<typeof MarkerSchema>

export const ListBootstrapActionsOutputSchema = z
  .object({
    BootstrapActions: z
      .intersection(
        CommandListSchema,
        z.any().meta({ description: 'The bootstrap actions associated with the cluster.' }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description: 'The pagination token that indicates the next set of results to retrieve.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'This output contains the bootstrap actions detail.' })

export type ListBootstrapActionsOutput = z.infer<typeof ListBootstrapActionsOutputSchema>

export const ListBootstrapActionsInputSchema = z
  .object({
    ClusterId: z.intersection(
      ClusterIdSchema,
      z.any().meta({ description: 'The cluster identifier for the bootstrap actions to list.' }),
    ),
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description: 'The pagination token that indicates the next set of results to retrieve.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'This input determines which bootstrap actions to retrieve.' })

export type ListBootstrapActionsInput = z.infer<typeof ListBootstrapActionsInputSchema>

export const ClusterSummarySchema = z
  .object({
    Id: z
      .intersection(
        ClusterIdSchema,
        z.any().meta({ description: 'The unique identifier for the cluster.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the cluster.' }))
      .exactOptional(),
    Status: z
      .intersection(
        ClusterStatusSchema,
        z.any().meta({ description: 'The details about the current status of the cluster.' }),
      )
      .exactOptional(),
    NormalizedInstanceHours: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'An approximation of the cost of the cluster, represented in m1.small/hours. This value is incremented one time for every hour an m1.small instance runs. Larger instances are weighted more, so an EC2 instance that is roughly four times more expensive would result in the normalized instance hours being incremented by four. This result is only an approximation and does not reflect the actual billing rate.',
          }),
      )
      .exactOptional(),
    ClusterArn: z
      .intersection(
        ArnTypeSchema,
        z.any().meta({ description: 'The Amazon Resource Name of the cluster.' }),
      )
      .exactOptional(),
    OutpostArn: z
      .intersection(
        OptionalArnTypeSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (ARN) of the Outpost where the cluster is launched. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The summary description of the cluster.' })

export type ClusterSummary = z.infer<typeof ClusterSummarySchema>

export const ClusterSummaryListSchema = z.array(ClusterSummarySchema)

export type ClusterSummaryList = z.infer<typeof ClusterSummaryListSchema>

export const ListClustersOutputSchema = z
  .object({
    Clusters: z
      .intersection(
        ClusterSummaryListSchema,
        z
          .any()
          .meta({
            description: 'The list of clusters for the account based on the given filters.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description: 'The pagination token that indicates the next set of results to retrieve.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This contains a ClusterSummaryList with the cluster details; for example, the cluster IDs, names, and status.',
  })

export type ListClustersOutput = z.infer<typeof ListClustersOutputSchema>

export const ClusterStateListSchema = z.array(ClusterStateSchema)

export type ClusterStateList = z.infer<typeof ClusterStateListSchema>

export const ListClustersInputSchema = z
  .object({
    CreatedAfter: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The creation date and time beginning value filter for listing clusters.',
          }),
      )
      .exactOptional(),
    CreatedBefore: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The creation date and time end value filter for listing clusters.',
          }),
      )
      .exactOptional(),
    ClusterStates: z
      .intersection(
        ClusterStateListSchema,
        z
          .any()
          .meta({
            description:
              'The cluster state filters to apply when listing clusters. Clusters that change state while this action runs may be not be returned as expected in the list of clusters.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description: 'The pagination token that indicates the next set of results to retrieve.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This input determines how the ListClusters action filters the list of clusters that it returns.',
  })

export type ListClustersInput = z.infer<typeof ListClustersInputSchema>

export const InstanceFleetStateSchema = z.enum([
  'PROVISIONING',
  'BOOTSTRAPPING',
  'RUNNING',
  'RESIZING',
  'SUSPENDED',
  'TERMINATING',
  'TERMINATED',
])

export type InstanceFleetState = z.infer<typeof InstanceFleetStateSchema>

export const InstanceFleetStateChangeReasonCodeSchema = z.enum([
  'INTERNAL_ERROR',
  'VALIDATION_ERROR',
  'INSTANCE_FAILURE',
  'CLUSTER_TERMINATED',
])

export type InstanceFleetStateChangeReasonCode = z.infer<
  typeof InstanceFleetStateChangeReasonCodeSchema
>

export const InstanceFleetStateChangeReasonSchema = z
  .object({
    Code: z
      .intersection(
        InstanceFleetStateChangeReasonCodeSchema,
        z
          .any()
          .meta({ description: 'A code corresponding to the reason the state change occurred.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(StringSchema, z.any().meta({ description: 'An explanatory message.' }))
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Provides status change reason details for the instance fleet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  })

export type InstanceFleetStateChangeReason = z.infer<typeof InstanceFleetStateChangeReasonSchema>

export const InstanceFleetTimelineSchema = z
  .object({
    CreationDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time and date the instance fleet was created.' }),
      )
      .exactOptional(),
    ReadyDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({ description: 'The time and date the instance fleet was ready to run jobs.' }),
      )
      .exactOptional(),
    EndDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time and date the instance fleet terminated.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Provides historical timestamps for the instance fleet, including the time of creation, the time it became ready to run jobs, and the time of termination.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  })

export type InstanceFleetTimeline = z.infer<typeof InstanceFleetTimelineSchema>

export const InstanceFleetStatusSchema = z
  .object({
    State: z
      .intersection(
        InstanceFleetStateSchema,
        z
          .any()
          .meta({
            description:
              "<p>A code representing the instance fleet status.</p> <ul> <li> <p> <code>PROVISIONING</code>—The instance fleet is provisioning EC2 resources and is not yet ready to run jobs.</p> </li> <li> <p> <code>BOOTSTRAPPING</code>—EC2 instances and other resources have been provisioned and the bootstrap actions specified for the instances are underway.</p> </li> <li> <p> <code>RUNNING</code>—EC2 instances and other resources are running. They are either executing jobs or waiting to execute jobs.</p> </li> <li> <p> <code>RESIZING</code>—A resize operation is underway. EC2 instances are either being added or removed.</p> </li> <li> <p> <code>SUSPENDED</code>—A resize operation could not complete. Existing EC2 instances are running, but instances can't be added or removed.</p> </li> <li> <p> <code>TERMINATING</code>—The instance fleet is terminating EC2 instances.</p> </li> <li> <p> <code>TERMINATED</code>—The instance fleet is no longer active, and all EC2 instances have been terminated.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    StateChangeReason: z
      .intersection(
        InstanceFleetStateChangeReasonSchema,
        z
          .any()
          .meta({ description: 'Provides status change reason details for the instance fleet.' }),
      )
      .exactOptional(),
    Timeline: z
      .intersection(
        InstanceFleetTimelineSchema,
        z
          .any()
          .meta({
            description:
              'Provides historical timestamps for the instance fleet, including the time of creation, the time it became ready to run jobs, and the time of termination.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The status of the instance fleet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  })

export type InstanceFleetStatus = z.infer<typeof InstanceFleetStatusSchema>

export const EbsBlockDeviceSchema = z
  .object({
    VolumeSpecification: z
      .intersection(
        VolumeSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'EBS volume specifications such as volume type, IOPS, size (GiB) and throughput (MiB/s) that are requested for the EBS volume attached to an EC2 instance in the cluster.',
          }),
      )
      .exactOptional(),
    Device: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The device name that is exposed to the instance, such as /dev/sdh.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Configuration of requested EBS block device associated with the instance group.',
  })

export type EbsBlockDevice = z.infer<typeof EbsBlockDeviceSchema>

export const EbsBlockDeviceListSchema = z.array(EbsBlockDeviceSchema)

export type EbsBlockDeviceList = z.infer<typeof EbsBlockDeviceListSchema>

export const InstanceTypeSpecificationSchema = z
  .object({
    InstanceType: z
      .intersection(
        InstanceTypeSchema,
        z.any().meta({ description: 'The EC2 instance type, for example <code>m3.xlarge</code>.' }),
      )
      .exactOptional(),
    WeightedCapacity: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              'The number of units that a provisioned instance of this type provides toward fulfilling the target capacities defined in <a>InstanceFleetConfig</a>. Capacity values represent performance characteristics such as vCPUs, memory, or I/O. If not specified, the default value is 1.',
          }),
      )
      .exactOptional(),
    BidPrice: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'The bid price for each EC2 Spot Instance type as defined by <code>InstanceType</code>. Expressed in USD.',
          }),
      )
      .exactOptional(),
    BidPriceAsPercentageOfOnDemandPrice: z
      .intersection(
        NonNegativeDoubleSchema,
        z
          .any()
          .meta({
            description:
              'The bid price, as a percentage of On-Demand price, for each EC2 Spot Instance as defined by <code>InstanceType</code>. Expressed as a number (for example, 20 specifies 20%).',
          }),
      )
      .exactOptional(),
    Configurations: z
      .intersection(
        ConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              'A configuration classification that applies when provisioning cluster instances, which can include configurations for applications and software bundled with Amazon EMR.',
          }),
      )
      .exactOptional(),
    EbsBlockDevices: z
      .intersection(
        EbsBlockDeviceListSchema,
        z
          .any()
          .meta({
            description:
              'The configuration of Amazon Elastic Block Store (Amazon EBS) attached to each instance as defined by <code>InstanceType</code>.',
          }),
      )
      .exactOptional(),
    EbsOptimized: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              'Evaluates to <code>TRUE</code> when the specified <code>InstanceType</code> is EBS-optimized.',
          }),
      )
      .exactOptional(),
    CustomAmiId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z.any().meta({ description: 'The custom AMI ID to use for the instance type.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The configuration specification for each instance type in an instance fleet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  })

export type InstanceTypeSpecification = z.infer<typeof InstanceTypeSpecificationSchema>

export const InstanceTypeSpecificationListSchema = z.array(InstanceTypeSpecificationSchema)

export type InstanceTypeSpecificationList = z.infer<typeof InstanceTypeSpecificationListSchema>

export const InstanceFleetSchema = z
  .object({
    Id: z
      .intersection(
        InstanceFleetIdSchema,
        z.any().meta({ description: 'The unique identifier of the instance fleet.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        XmlStringMaxLen256Schema,
        z.any().meta({ description: 'A friendly name for the instance fleet.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        InstanceFleetStatusSchema,
        z.any().meta({ description: 'The current status of the instance fleet. ' }),
      )
      .exactOptional(),
    InstanceFleetType: z
      .intersection(
        InstanceFleetTypeSchema,
        z
          .any()
          .meta({
            description:
              'The node type that the instance fleet hosts. Valid values are MASTER, CORE, or TASK. ',
          }),
      )
      .exactOptional(),
    TargetOnDemandCapacity: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              '<p>The target capacity of On-Demand units for the instance fleet, which determines how many On-Demand Instances to provision. When the instance fleet launches, Amazon EMR tries to provision On-Demand Instances as specified by <a>InstanceTypeConfig</a>. Each instance configuration has a specified <code>WeightedCapacity</code>. When an On-Demand Instance is provisioned, the <code>WeightedCapacity</code> units count toward the target capacity. Amazon EMR provisions instances until the target capacity is totally fulfilled, even if this results in an overage. For example, if there are 2 units remaining to fulfill capacity, and Amazon EMR can only provision an instance with a <code>WeightedCapacity</code> of 5 units, the instance is provisioned, and the target capacity is exceeded by 3 units. You can use <a>InstanceFleet$ProvisionedOnDemandCapacity</a> to determine the Spot capacity units that have been provisioned for the instance fleet.</p> <note> <p>If not specified or set to 0, only Spot Instances are provisioned for the instance fleet using <code>TargetSpotCapacity</code>. At least one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> should be greater than 0. For a master instance fleet, only one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> can be specified, and its value must be 1.</p> </note>',
          }),
      )
      .exactOptional(),
    TargetSpotCapacity: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              '<p>The target capacity of Spot units for the instance fleet, which determines how many Spot Instances to provision. When the instance fleet launches, Amazon EMR tries to provision Spot Instances as specified by <a>InstanceTypeConfig</a>. Each instance configuration has a specified <code>WeightedCapacity</code>. When a Spot instance is provisioned, the <code>WeightedCapacity</code> units count toward the target capacity. Amazon EMR provisions instances until the target capacity is totally fulfilled, even if this results in an overage. For example, if there are 2 units remaining to fulfill capacity, and Amazon EMR can only provision an instance with a <code>WeightedCapacity</code> of 5 units, the instance is provisioned, and the target capacity is exceeded by 3 units. You can use <a>InstanceFleet$ProvisionedSpotCapacity</a> to determine the Spot capacity units that have been provisioned for the instance fleet.</p> <note> <p>If not specified or set to 0, only On-Demand Instances are provisioned for the instance fleet. At least one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> should be greater than 0. For a master instance fleet, only one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> can be specified, and its value must be 1.</p> </note>',
          }),
      )
      .exactOptional(),
    ProvisionedOnDemandCapacity: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              'The number of On-Demand units that have been provisioned for the instance fleet to fulfill <code>TargetOnDemandCapacity</code>. This provisioned capacity might be less than or greater than <code>TargetOnDemandCapacity</code>.',
          }),
      )
      .exactOptional(),
    ProvisionedSpotCapacity: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              'The number of Spot units that have been provisioned for this instance fleet to fulfill <code>TargetSpotCapacity</code>. This provisioned capacity might be less than or greater than <code>TargetSpotCapacity</code>.',
          }),
      )
      .exactOptional(),
    InstanceTypeSpecifications: z
      .intersection(
        InstanceTypeSpecificationListSchema,
        z
          .any()
          .meta({
            description:
              'An array of specifications for the instance types that comprise an instance fleet.',
          }),
      )
      .exactOptional(),
    LaunchSpecifications: z
      .intersection(
        InstanceFleetProvisioningSpecificationsSchema,
        z.any().meta({ description: 'Describes the launch specification for an instance fleet. ' }),
      )
      .exactOptional(),
    ResizeSpecifications: z
      .intersection(
        InstanceFleetResizingSpecificationsSchema,
        z.any().meta({ description: 'The resize specification for the instance fleet.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes an instance fleet, which is a group of EC2 instances that host a particular node type (master, core, or task) in an Amazon EMR cluster. Instance fleets can consist of a mix of instance types and On-Demand and Spot Instances, which are provisioned to meet a defined target capacity. </p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  })

export type InstanceFleet = z.infer<typeof InstanceFleetSchema>

export const InstanceFleetListSchema = z.array(InstanceFleetSchema)

export type InstanceFleetList = z.infer<typeof InstanceFleetListSchema>

export const ListInstanceFleetsOutputSchema = z.object({
  InstanceFleets: z
    .intersection(
      InstanceFleetListSchema,
      z
        .any()
        .meta({ description: 'The list of instance fleets for the cluster and given filters.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerSchema,
      z
        .any()
        .meta({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
    )
    .exactOptional(),
})

export type ListInstanceFleetsOutput = z.infer<typeof ListInstanceFleetsOutputSchema>

export const ListInstanceFleetsInputSchema = z.object({
  ClusterId: z.intersection(
    ClusterIdSchema,
    z.any().meta({ description: 'The unique identifier of the cluster.' }),
  ),
  Marker: z
    .intersection(
      MarkerSchema,
      z
        .any()
        .meta({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
    )
    .exactOptional(),
})

export type ListInstanceFleetsInput = z.infer<typeof ListInstanceFleetsInputSchema>

export const InstanceGroupIdSchema = z.string()

export type InstanceGroupId = z.infer<typeof InstanceGroupIdSchema>

export const InstanceGroupTypeSchema = z.enum(['MASTER', 'CORE', 'TASK'])

export type InstanceGroupType = z.infer<typeof InstanceGroupTypeSchema>

export const InstanceGroupStateChangeReasonCodeSchema = z.enum([
  'INTERNAL_ERROR',
  'VALIDATION_ERROR',
  'INSTANCE_FAILURE',
  'CLUSTER_TERMINATED',
])

export type InstanceGroupStateChangeReasonCode = z.infer<
  typeof InstanceGroupStateChangeReasonCodeSchema
>

export const InstanceGroupStateChangeReasonSchema = z
  .object({
    Code: z
      .intersection(
        InstanceGroupStateChangeReasonCodeSchema,
        z.any().meta({ description: 'The programmable code for the state change reason.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status change reason description.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The status change reason details for the instance group.' })

export type InstanceGroupStateChangeReason = z.infer<typeof InstanceGroupStateChangeReasonSchema>

export const InstanceGroupTimelineSchema = z
  .object({
    CreationDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The creation date and time of the instance group.' }),
      )
      .exactOptional(),
    ReadyDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The date and time when the instance group became ready to perform tasks.',
          }),
      )
      .exactOptional(),
    EndDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time when the instance group terminated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The timeline of the instance group lifecycle.' })

export type InstanceGroupTimeline = z.infer<typeof InstanceGroupTimelineSchema>

export const InstanceGroupStatusSchema = z
  .object({
    State: z
      .intersection(
        InstanceGroupStateSchema,
        z.any().meta({ description: 'The current state of the instance group.' }),
      )
      .exactOptional(),
    StateChangeReason: z
      .intersection(
        InstanceGroupStateChangeReasonSchema,
        z.any().meta({ description: 'The status change reason details for the instance group.' }),
      )
      .exactOptional(),
    Timeline: z
      .intersection(
        InstanceGroupTimelineSchema,
        z.any().meta({ description: 'The timeline of the instance group status over time.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of the instance group status.' })

export type InstanceGroupStatus = z.infer<typeof InstanceGroupStatusSchema>

export const InstanceIdSchema = z.string()

export type InstanceId = z.infer<typeof InstanceIdSchema>

export const EC2InstanceIdsListSchema = z.array(InstanceIdSchema)

export type EC2InstanceIdsList = z.infer<typeof EC2InstanceIdsListSchema>

export const InstanceResizePolicySchema = z
  .object({
    InstancesToTerminate: z
      .intersection(
        EC2InstanceIdsListSchema,
        z
          .any()
          .meta({
            description:
              'Specific list of instances to be terminated when shrinking an instance group.',
          }),
      )
      .exactOptional(),
    InstancesToProtect: z
      .intersection(
        EC2InstanceIdsListSchema,
        z
          .any()
          .meta({
            description:
              'Specific list of instances to be protected when shrinking an instance group.',
          }),
      )
      .exactOptional(),
    InstanceTerminationTimeout: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Decommissioning timeout override for the specific list of instances to be terminated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Custom policy for requesting termination protection or termination of specific instances when shrinking an instance group.',
  })

export type InstanceResizePolicy = z.infer<typeof InstanceResizePolicySchema>

export const ShrinkPolicySchema = z
  .object({
    DecommissionTimeout: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The desired timeout for decommissioning an instance. Overrides the default YARN decommissioning timeout.',
          }),
      )
      .exactOptional(),
    InstanceResizePolicy: z
      .intersection(
        InstanceResizePolicySchema,
        z
          .any()
          .meta({
            description:
              'Custom policy for requesting termination protection or termination of specific instances when shrinking an instance group.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Policy for customizing shrink operations. Allows configuration of decommissioning timeout and targeted instance shrinking.',
  })

export type ShrinkPolicy = z.infer<typeof ShrinkPolicySchema>

export const AutoScalingPolicyStateSchema = z.enum([
  'PENDING',
  'ATTACHING',
  'ATTACHED',
  'DETACHING',
  'DETACHED',
  'FAILED',
])

export type AutoScalingPolicyState = z.infer<typeof AutoScalingPolicyStateSchema>

export const AutoScalingPolicyStateChangeReasonCodeSchema = z.enum([
  'USER_REQUEST',
  'PROVISION_FAILURE',
  'CLEANUP_FAILURE',
])

export type AutoScalingPolicyStateChangeReasonCode = z.infer<
  typeof AutoScalingPolicyStateChangeReasonCodeSchema
>

export const AutoScalingPolicyStateChangeReasonSchema = z
  .object({
    Code: z
      .intersection(
        AutoScalingPolicyStateChangeReasonCodeSchema,
        z
          .any()
          .meta({
            description:
              'The code indicating the reason for the change in status.<code>USER_REQUEST</code> indicates that the scaling policy status was changed by a user. <code>PROVISION_FAILURE</code> indicates that the status change was because the policy failed to provision. <code>CLEANUP_FAILURE</code> indicates an error.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A friendly, more verbose message that accompanies an automatic scaling policy state change.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The reason for an <a>AutoScalingPolicyStatus</a> change.' })

export type AutoScalingPolicyStateChangeReason = z.infer<
  typeof AutoScalingPolicyStateChangeReasonSchema
>

export const AutoScalingPolicyStatusSchema = z
  .object({
    State: z
      .intersection(
        AutoScalingPolicyStateSchema,
        z.any().meta({ description: 'Indicates the status of the automatic scaling policy.' }),
      )
      .exactOptional(),
    StateChangeReason: z
      .intersection(
        AutoScalingPolicyStateChangeReasonSchema,
        z.any().meta({ description: 'The reason for a change in status.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The status of an automatic scaling policy. ' })

export type AutoScalingPolicyStatus = z.infer<typeof AutoScalingPolicyStatusSchema>

export const AutoScalingPolicyDescriptionSchema = z
  .object({
    Status: z
      .intersection(
        AutoScalingPolicyStatusSchema,
        z.any().meta({ description: 'The status of an automatic scaling policy. ' }),
      )
      .exactOptional(),
    Constraints: z
      .intersection(
        ScalingConstraintsSchema,
        z
          .any()
          .meta({
            description:
              'The upper and lower EC2 instance limits for an automatic scaling policy. Automatic scaling activity will not cause an instance group to grow above or below these limits.',
          }),
      )
      .exactOptional(),
    Rules: z
      .intersection(
        ScalingRuleListSchema,
        z
          .any()
          .meta({
            description:
              'The scale-in and scale-out rules that comprise the automatic scaling policy.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An automatic scaling policy for a core instance group or task instance group in an Amazon EMR cluster. The automatic scaling policy defines how an instance group dynamically adds and terminates EC2 instances in response to the value of a CloudWatch metric. See <a>PutAutoScalingPolicy</a>.',
  })

export type AutoScalingPolicyDescription = z.infer<typeof AutoScalingPolicyDescriptionSchema>

export const InstanceGroupSchema = z
  .object({
    Id: z
      .intersection(
        InstanceGroupIdSchema,
        z.any().meta({ description: 'The identifier of the instance group.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the instance group.' }))
      .exactOptional(),
    Market: z
      .intersection(
        MarketTypeSchema,
        z
          .any()
          .meta({
            description:
              'The marketplace to provision instances for this group. Valid values are ON_DEMAND or SPOT.',
          }),
      )
      .exactOptional(),
    InstanceGroupType: z
      .intersection(
        InstanceGroupTypeSchema,
        z
          .any()
          .meta({
            description: 'The type of the instance group. Valid values are MASTER, CORE or TASK.',
          }),
      )
      .exactOptional(),
    BidPrice: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If specified, indicates that the instance group uses Spot Instances. This is the maximum price you are willing to pay for Spot Instances. Specify <code>OnDemandPrice</code> to set the amount equal to the On-Demand price, or specify an amount in USD.',
          }),
      )
      .exactOptional(),
    InstanceType: z
      .intersection(
        InstanceTypeSchema,
        z
          .any()
          .meta({ description: 'The EC2 instance type for all instances in the instance group.' }),
      )
      .exactOptional(),
    RequestedInstanceCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The target number of instances for the instance group.' }),
      )
      .exactOptional(),
    RunningInstanceCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The number of instances currently running in this instance group.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        InstanceGroupStatusSchema,
        z.any().meta({ description: 'The current status of the instance group.' }),
      )
      .exactOptional(),
    Configurations: z
      .intersection(
        ConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              '<note> <p>Amazon EMR releases 4.x or later.</p> </note> <p>The list of configurations supplied for an Amazon EMR cluster instance group. You can specify a separate configuration for each instance group (master, core, and task).</p>',
          }),
      )
      .exactOptional(),
    ConfigurationsVersion: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The version number of the requested configuration specification for this instance group.',
          }),
      )
      .exactOptional(),
    LastSuccessfullyAppliedConfigurations: z
      .intersection(
        ConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              'A list of configurations that were successfully applied for an instance group last time.',
          }),
      )
      .exactOptional(),
    LastSuccessfullyAppliedConfigurationsVersion: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The version number of a configuration specification that was successfully applied for an instance group last time. ',
          }),
      )
      .exactOptional(),
    EbsBlockDevices: z
      .intersection(
        EbsBlockDeviceListSchema,
        z
          .any()
          .meta({ description: 'The EBS block devices that are mapped to this instance group.' }),
      )
      .exactOptional(),
    EbsOptimized: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              'If the instance group is EBS-optimized. An Amazon EBS-optimized instance uses an optimized configuration stack and provides additional, dedicated capacity for Amazon EBS I/O.',
          }),
      )
      .exactOptional(),
    ShrinkPolicy: z
      .intersection(
        ShrinkPolicySchema,
        z.any().meta({ description: 'Policy for customizing shrink operations.' }),
      )
      .exactOptional(),
    AutoScalingPolicy: z
      .intersection(
        AutoScalingPolicyDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'An automatic scaling policy for a core instance group or task instance group in an Amazon EMR cluster. The automatic scaling policy defines how an instance group dynamically adds and terminates EC2 instances in response to the value of a CloudWatch metric. See PutAutoScalingPolicy.',
          }),
      )
      .exactOptional(),
    CustomAmiId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({ description: 'The custom AMI ID to use for the provisioned instance group.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This entity represents an instance group, which is a group of instances that have common purpose. For example, CORE instance group is used for HDFS.',
  })

export type InstanceGroup = z.infer<typeof InstanceGroupSchema>

export const InstanceGroupListSchema = z.array(InstanceGroupSchema)

export type InstanceGroupList = z.infer<typeof InstanceGroupListSchema>

export const ListInstanceGroupsOutputSchema = z
  .object({
    InstanceGroups: z
      .intersection(
        InstanceGroupListSchema,
        z
          .any()
          .meta({ description: 'The list of instance groups for the cluster and given filters.' }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description: 'The pagination token that indicates the next set of results to retrieve.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'This input determines which instance groups to retrieve.' })

export type ListInstanceGroupsOutput = z.infer<typeof ListInstanceGroupsOutputSchema>

export const ListInstanceGroupsInputSchema = z
  .object({
    ClusterId: z.intersection(
      ClusterIdSchema,
      z
        .any()
        .meta({
          description: 'The identifier of the cluster for which to list the instance groups.',
        }),
    ),
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description: 'The pagination token that indicates the next set of results to retrieve.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'This input determines which instance groups to retrieve.' })

export type ListInstanceGroupsInput = z.infer<typeof ListInstanceGroupsInputSchema>

export const InstanceStateSchema = z.enum([
  'AWAITING_FULFILLMENT',
  'PROVISIONING',
  'BOOTSTRAPPING',
  'RUNNING',
  'TERMINATED',
])

export type InstanceState = z.infer<typeof InstanceStateSchema>

export const InstanceStateChangeReasonCodeSchema = z.enum([
  'INTERNAL_ERROR',
  'VALIDATION_ERROR',
  'INSTANCE_FAILURE',
  'BOOTSTRAP_FAILURE',
  'CLUSTER_TERMINATED',
])

export type InstanceStateChangeReasonCode = z.infer<typeof InstanceStateChangeReasonCodeSchema>

export const InstanceStateChangeReasonSchema = z
  .object({
    Code: z
      .intersection(
        InstanceStateChangeReasonCodeSchema,
        z.any().meta({ description: 'The programmable code for the state change reason.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status change reason description.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of the status change reason for the instance.' })

export type InstanceStateChangeReason = z.infer<typeof InstanceStateChangeReasonSchema>

export const InstanceTimelineSchema = z
  .object({
    CreationDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The creation date and time of the instance.' }),
      )
      .exactOptional(),
    ReadyDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({ description: 'The date and time when the instance was ready to perform tasks.' }),
      )
      .exactOptional(),
    EndDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time when the instance was terminated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The timeline of the instance lifecycle.' })

export type InstanceTimeline = z.infer<typeof InstanceTimelineSchema>

export const InstanceStatusSchema = z
  .object({
    State: z
      .intersection(
        InstanceStateSchema,
        z.any().meta({ description: 'The current state of the instance.' }),
      )
      .exactOptional(),
    StateChangeReason: z
      .intersection(
        InstanceStateChangeReasonSchema,
        z.any().meta({ description: 'The details of the status change reason for the instance.' }),
      )
      .exactOptional(),
    Timeline: z
      .intersection(
        InstanceTimelineSchema,
        z.any().meta({ description: 'The timeline of the instance status over time.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The instance status details.' })

export type InstanceStatus = z.infer<typeof InstanceStatusSchema>

export const EbsVolumeSchema = z
  .object({
    Device: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The device name that is exposed to the instance, such as /dev/sdh.',
          }),
      )
      .exactOptional(),
    VolumeId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The volume identifier of the EBS volume.' }),
      )
      .exactOptional(),
  })
  .meta({ description: "EBS block device that's attached to an EC2 instance." })

export type EbsVolume = z.infer<typeof EbsVolumeSchema>

export const EbsVolumeListSchema = z.array(EbsVolumeSchema)

export type EbsVolumeList = z.infer<typeof EbsVolumeListSchema>

export const InstanceSchema = z
  .object({
    Id: z
      .intersection(
        InstanceIdSchema,
        z.any().meta({ description: 'The unique identifier for the instance in Amazon EMR.' }),
      )
      .exactOptional(),
    Ec2InstanceId: z
      .intersection(
        InstanceIdSchema,
        z.any().meta({ description: 'The unique identifier of the instance in Amazon EC2.' }),
      )
      .exactOptional(),
    PublicDnsName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The public DNS name of the instance.' }),
      )
      .exactOptional(),
    PublicIpAddress: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The public IP address of the instance.' }),
      )
      .exactOptional(),
    PrivateDnsName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The private DNS name of the instance.' }),
      )
      .exactOptional(),
    PrivateIpAddress: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The private IP address of the instance.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        InstanceStatusSchema,
        z.any().meta({ description: 'The current status of the instance.' }),
      )
      .exactOptional(),
    InstanceGroupId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the instance group to which this instance belongs.',
          }),
      )
      .exactOptional(),
    InstanceFleetId: z
      .intersection(
        InstanceFleetIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier of the instance fleet to which an EC2 instance belongs.',
          }),
      )
      .exactOptional(),
    Market: z
      .intersection(
        MarketTypeSchema,
        z
          .any()
          .meta({
            description:
              'The instance purchasing option. Valid values are <code>ON_DEMAND</code> or <code>SPOT</code>. ',
          }),
      )
      .exactOptional(),
    InstanceType: z
      .intersection(
        InstanceTypeSchema,
        z.any().meta({ description: 'The EC2 instance type, for example <code>m3.xlarge</code>.' }),
      )
      .exactOptional(),
    EbsVolumes: z
      .intersection(
        EbsVolumeListSchema,
        z
          .any()
          .meta({
            description: 'The list of Amazon EBS volumes that are attached to this instance.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents an EC2 instance provisioned as part of cluster.' })

export type Instance = z.infer<typeof InstanceSchema>

export const InstanceListSchema = z.array(InstanceSchema)

export type InstanceList = z.infer<typeof InstanceListSchema>

export const ListInstancesOutputSchema = z
  .object({
    Instances: z
      .intersection(
        InstanceListSchema,
        z.any().meta({ description: 'The list of instances for the cluster and given filters.' }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description: 'The pagination token that indicates the next set of results to retrieve.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'This output contains the list of instances.' })

export type ListInstancesOutput = z.infer<typeof ListInstancesOutputSchema>

export const InstanceGroupTypeListSchema = z.array(InstanceGroupTypeSchema)

export type InstanceGroupTypeList = z.infer<typeof InstanceGroupTypeListSchema>

export const InstanceStateListSchema = z.array(InstanceStateSchema)

export type InstanceStateList = z.infer<typeof InstanceStateListSchema>

export const ListInstancesInputSchema = z
  .object({
    ClusterId: z.intersection(
      ClusterIdSchema,
      z
        .any()
        .meta({ description: 'The identifier of the cluster for which to list the instances.' }),
    ),
    InstanceGroupId: z
      .intersection(
        InstanceGroupIdSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the instance group for which to list the instances.',
          }),
      )
      .exactOptional(),
    InstanceGroupTypes: z
      .intersection(
        InstanceGroupTypeListSchema,
        z
          .any()
          .meta({ description: 'The type of instance group for which to list the instances.' }),
      )
      .exactOptional(),
    InstanceFleetId: z
      .intersection(
        InstanceFleetIdSchema,
        z.any().meta({ description: 'The unique identifier of the instance fleet.' }),
      )
      .exactOptional(),
    InstanceFleetType: z
      .intersection(
        InstanceFleetTypeSchema,
        z
          .any()
          .meta({
            description: 'The node type of the instance fleet. For example MASTER, CORE, or TASK.',
          }),
      )
      .exactOptional(),
    InstanceStates: z
      .intersection(
        InstanceStateListSchema,
        z
          .any()
          .meta({
            description:
              'A list of instance states that will filter the instances returned with this request.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description: 'The pagination token that indicates the next set of results to retrieve.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'This input determines which instances to list.' })

export type ListInstancesInput = z.infer<typeof ListInstancesInputSchema>

export const NotebookExecutionSummarySchema = z
  .object({
    NotebookExecutionId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z.any().meta({ description: 'The unique identifier of the notebook execution.' }),
      )
      .exactOptional(),
    EditorId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'The unique identifier of the editor associated with the notebook execution.',
          }),
      )
      .exactOptional(),
    NotebookExecutionName: z
      .intersection(
        XmlStringMaxLen256Schema,
        z.any().meta({ description: 'The name of the notebook execution.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        NotebookExecutionStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the notebook execution.</p> <ul> <li> <p> <code>START_PENDING</code> indicates that the cluster has received the execution request but execution has not begun.</p> </li> <li> <p> <code>STARTING</code> indicates that the execution is starting on the cluster.</p> </li> <li> <p> <code>RUNNING</code> indicates that the execution is being processed by the cluster.</p> </li> <li> <p> <code>FINISHING</code> indicates that execution processing is in the final stages.</p> </li> <li> <p> <code>FINISHED</code> indicates that the execution has completed without error.</p> </li> <li> <p> <code>FAILING</code> indicates that the execution is failing and will not finish successfully.</p> </li> <li> <p> <code>FAILED</code> indicates that the execution failed.</p> </li> <li> <p> <code>STOP_PENDING</code> indicates that the cluster has received a <code>StopNotebookExecution</code> request and the stop is pending.</p> </li> <li> <p> <code>STOPPING</code> indicates that the cluster is in the process of stopping the execution as a result of a <code>StopNotebookExecution</code> request.</p> </li> <li> <p> <code>STOPPED</code> indicates that the execution stopped because of a <code>StopNotebookExecution</code> request.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The timestamp when notebook execution started.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The timestamp when notebook execution started.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details for a notebook execution. The details include information such as the unique ID and status of the notebook execution.',
  })

export type NotebookExecutionSummary = z.infer<typeof NotebookExecutionSummarySchema>

export const NotebookExecutionSummaryListSchema = z.array(NotebookExecutionSummarySchema)

export type NotebookExecutionSummaryList = z.infer<typeof NotebookExecutionSummaryListSchema>

export const ListNotebookExecutionsOutputSchema = z.object({
  NotebookExecutions: z
    .intersection(
      NotebookExecutionSummaryListSchema,
      z.any().meta({ description: 'A list of notebook executions.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerSchema,
      z
        .any()
        .meta({
          description:
            'A pagination token that a subsequent <code>ListNotebookExecutions</code> can use to determine the next set of results to retrieve.',
        }),
    )
    .exactOptional(),
})

export type ListNotebookExecutionsOutput = z.infer<typeof ListNotebookExecutionsOutputSchema>

export const ListNotebookExecutionsInputSchema = z.object({
  EditorId: z
    .intersection(
      XmlStringMaxLen256Schema,
      z
        .any()
        .meta({
          description: 'The unique ID of the editor associated with the notebook execution.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      NotebookExecutionStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status filter for listing notebook executions.</p> <ul> <li> <p> <code>START_PENDING</code> indicates that the cluster has received the execution request but execution has not begun.</p> </li> <li> <p> <code>STARTING</code> indicates that the execution is starting on the cluster.</p> </li> <li> <p> <code>RUNNING</code> indicates that the execution is being processed by the cluster.</p> </li> <li> <p> <code>FINISHING</code> indicates that execution processing is in the final stages.</p> </li> <li> <p> <code>FINISHED</code> indicates that the execution has completed without error.</p> </li> <li> <p> <code>FAILING</code> indicates that the execution is failing and will not finish successfully.</p> </li> <li> <p> <code>FAILED</code> indicates that the execution failed.</p> </li> <li> <p> <code>STOP_PENDING</code> indicates that the cluster has received a <code>StopNotebookExecution</code> request and the stop is pending.</p> </li> <li> <p> <code>STOPPING</code> indicates that the cluster is in the process of stopping the execution as a result of a <code>StopNotebookExecution</code> request.</p> </li> <li> <p> <code>STOPPED</code> indicates that the execution stopped because of a <code>StopNotebookExecution</code> request.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  From: z
    .intersection(
      DateSchema,
      z
        .any()
        .meta({
          description:
            'The beginning of time range filter for listing notebook executions. The default is the timestamp of 30 days ago.',
        }),
    )
    .exactOptional(),
  To: z
    .intersection(
      DateSchema,
      z
        .any()
        .meta({
          description:
            'The end of time range filter for listing notebook executions. The default is the current timestamp.',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token, returned by a previous <code>ListNotebookExecutions</code> call, that indicates the start of the list for this <code>ListNotebookExecutions</code> call.',
        }),
    )
    .exactOptional(),
})

export type ListNotebookExecutionsInput = z.infer<typeof ListNotebookExecutionsInputSchema>

export const ListReleaseLabelsOutputSchema = z.object({
  ReleaseLabels: z
    .intersection(StringListSchema, z.any().meta({ description: 'The returned release labels.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Used to paginate the next page of results if specified in the next <code>ListReleaseLabels</code> request.',
        }),
    )
    .exactOptional(),
})

export type ListReleaseLabelsOutput = z.infer<typeof ListReleaseLabelsOutputSchema>

export const ReleaseLabelFilterSchema = z
  .object({
    Prefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Optional release label version prefix filter. For example, <code>emr-5</code>.',
          }),
      )
      .exactOptional(),
    Application: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Optional release label application filter. For example, <code>spark@2.1.0</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The release label filters by application or version prefix.' })

export type ReleaseLabelFilter = z.infer<typeof ReleaseLabelFilterSchema>

export const ListReleaseLabelsInputSchema = z.object({
  Filters: z
    .intersection(
      ReleaseLabelFilterSchema,
      z
        .any()
        .meta({
          description:
            'Filters the results of the request. <code>Prefix</code> specifies the prefix of release labels to return. <code>Application</code> specifies the application (with/without version) of release labels to return.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the next page of results. If <code>NextToken</code> is not specified, which is usually the case for the first request of ListReleaseLabels, the first page of results are determined by other filtering parameters or by the latest version. The <code>ListReleaseLabels</code> request fails if the identity (Amazon Web Services account ID) and all filtering parameters are different from the original request, or if the <code>NextToken</code> is expired or tampered with.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsNumberSchema,
      z
        .any()
        .meta({
          description:
            'Defines the maximum number of release labels to return in a single response. The default is <code>100</code>.',
        }),
    )
    .exactOptional(),
})

export type ListReleaseLabelsInput = z.infer<typeof ListReleaseLabelsInputSchema>

export const SecurityConfigurationSummarySchema = z
  .object({
    Name: z
      .intersection(
        XmlStringSchema,
        z.any().meta({ description: 'The name of the security configuration.' }),
      )
      .exactOptional(),
    CreationDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time the security configuration was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The creation date and time, and name, of a security configuration.' })

export type SecurityConfigurationSummary = z.infer<typeof SecurityConfigurationSummarySchema>

export const SecurityConfigurationListSchema = z.array(SecurityConfigurationSummarySchema)

export type SecurityConfigurationList = z.infer<typeof SecurityConfigurationListSchema>

export const ListSecurityConfigurationsOutputSchema = z.object({
  SecurityConfigurations: z
    .intersection(
      SecurityConfigurationListSchema,
      z
        .any()
        .meta({
          description: 'The creation date and time, and name, of each security configuration.',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerSchema,
      z
        .any()
        .meta({
          description:
            'A pagination token that indicates the next set of results to retrieve. Include the marker in the next ListSecurityConfiguration call to retrieve the next page of results, if required.',
        }),
    )
    .exactOptional(),
})

export type ListSecurityConfigurationsOutput = z.infer<
  typeof ListSecurityConfigurationsOutputSchema
>

export const ListSecurityConfigurationsInputSchema = z.object({
  Marker: z
    .intersection(
      MarkerSchema,
      z
        .any()
        .meta({
          description: 'The pagination token that indicates the set of results to retrieve.',
        }),
    )
    .exactOptional(),
})

export type ListSecurityConfigurationsInput = z.infer<typeof ListSecurityConfigurationsInputSchema>

export const StepSummarySchema = z
  .object({
    Id: z
      .intersection(
        StepIdSchema,
        z.any().meta({ description: 'The identifier of the cluster step.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the cluster step.' }))
      .exactOptional(),
    Config: z
      .intersection(
        HadoopStepConfigSchema,
        z.any().meta({ description: 'The Hadoop job configuration of the cluster step.' }),
      )
      .exactOptional(),
    ActionOnFailure: z
      .intersection(
        ActionOnFailureSchema,
        z
          .any()
          .meta({
            description:
              'The action to take when the cluster step fails. Possible values are TERMINATE_CLUSTER, CANCEL_AND_WAIT, and CONTINUE. TERMINATE_JOB_FLOW is available for backward compatibility.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StepStatusSchema,
        z.any().meta({ description: 'The current execution status details of the cluster step.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The summary of the cluster step.' })

export type StepSummary = z.infer<typeof StepSummarySchema>

export const StepSummaryListSchema = z.array(StepSummarySchema)

export type StepSummaryList = z.infer<typeof StepSummaryListSchema>

export const ListStepsOutputSchema = z
  .object({
    Steps: z
      .intersection(
        StepSummaryListSchema,
        z.any().meta({ description: 'The filtered list of steps for the cluster.' }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of steps that a single <code>ListSteps</code> action returns is 50. To return a longer list of steps, use multiple <code>ListSteps</code> actions along with the <code>Marker</code> parameter, which is a pagination token that indicates the next set of results to retrieve.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This output contains the list of steps returned in reverse order. This means that the last step is the first element in the list.',
  })

export type ListStepsOutput = z.infer<typeof ListStepsOutputSchema>

export const StepStateListSchema = z.array(StepStateSchema)

export type StepStateList = z.infer<typeof StepStateListSchema>

export const ListStepsInputSchema = z
  .object({
    ClusterId: z.intersection(
      ClusterIdSchema,
      z.any().meta({ description: 'The identifier of the cluster for which to list the steps.' }),
    ),
    StepStates: z
      .intersection(
        StepStateListSchema,
        z.any().meta({ description: 'The filter to limit the step list based on certain states.' }),
      )
      .exactOptional(),
    StepIds: z
      .intersection(
        XmlStringListSchema,
        z
          .any()
          .meta({
            description:
              'The filter to limit the step list based on the identifier of the steps. You can specify a maximum of ten Step IDs. The character constraint applies to the overall length of the array.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of steps that a single <code>ListSteps</code> action returns is 50. To return a longer list of steps, use multiple <code>ListSteps</code> actions along with the <code>Marker</code> parameter, which is a pagination token that indicates the next set of results to retrieve.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'This input determines which steps to list.' })

export type ListStepsInput = z.infer<typeof ListStepsInputSchema>

export const SessionMappingSummarySchema = z
  .object({
    StudioId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z.any().meta({ description: 'The ID of the Amazon EMR Studio.' }),
      )
      .exactOptional(),
    IdentityId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'The globally unique identifier (GUID) of the user or group from the IAM Identity Center Identity Store.',
          }),
      )
      .exactOptional(),
    IdentityName: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'The name of the user or group. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserName">UserName</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-DisplayName">DisplayName</a> in the <i>IAM Identity Center Identity Store API Reference</i>.',
          }),
      )
      .exactOptional(),
    IdentityType: z
      .intersection(
        IdentityTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the identity mapped to the Amazon EMR Studio is a user or a group.',
          }),
      )
      .exactOptional(),
    SessionPolicyArn: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the session policy associated with the user or group.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time the session mapping was created.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details for an Amazon EMR Studio session mapping. The details do not include the time the session mapping was last modified.',
  })

export type SessionMappingSummary = z.infer<typeof SessionMappingSummarySchema>

export const SessionMappingSummaryListSchema = z.array(SessionMappingSummarySchema)

export type SessionMappingSummaryList = z.infer<typeof SessionMappingSummaryListSchema>

export const ListStudioSessionMappingsOutputSchema = z.object({
  SessionMappings: z
    .intersection(
      SessionMappingSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'A list of session mapping summary objects. Each object includes session mapping details such as creation time, identity type (user or group), and Amazon EMR Studio ID.',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerSchema,
      z
        .any()
        .meta({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
    )
    .exactOptional(),
})

export type ListStudioSessionMappingsOutput = z.infer<typeof ListStudioSessionMappingsOutputSchema>

export const ListStudioSessionMappingsInputSchema = z.object({
  StudioId: z
    .intersection(
      XmlStringMaxLen256Schema,
      z.any().meta({ description: 'The ID of the Amazon EMR Studio.' }),
    )
    .exactOptional(),
  IdentityType: z
    .intersection(
      IdentityTypeSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether to return session mappings for users or groups. If not specified, the results include session mapping details for both users and groups.',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerSchema,
      z
        .any()
        .meta({
          description: 'The pagination token that indicates the set of results to retrieve.',
        }),
    )
    .exactOptional(),
})

export type ListStudioSessionMappingsInput = z.infer<typeof ListStudioSessionMappingsInputSchema>

export const StudioSummarySchema = z
  .object({
    StudioId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z.any().meta({ description: 'The ID of the Amazon EMR Studio.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        XmlStringMaxLen256Schema,
        z.any().meta({ description: 'The name of the Amazon EMR Studio.' }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'The ID of the Virtual Private Cloud (Amazon VPC) associated with the Amazon EMR Studio.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        XmlStringMaxLen256Schema,
        z.any().meta({ description: 'The detailed description of the Amazon EMR Studio.' }),
      )
      .exactOptional(),
    Url: z
      .intersection(
        XmlStringMaxLen256Schema,
        z.any().meta({ description: 'The unique access URL of the Amazon EMR Studio.' }),
      )
      .exactOptional(),
    AuthMode: z
      .intersection(
        AuthModeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the Studio authenticates users using IAM or IAM Identity Center.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time when the Amazon EMR Studio was created.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details for an Amazon EMR Studio, including ID, Name, VPC, and Description. The details do not include subnets, IAM roles, security groups, or tags associated with the Studio.',
  })

export type StudioSummary = z.infer<typeof StudioSummarySchema>

export const StudioSummaryListSchema = z.array(StudioSummarySchema)

export type StudioSummaryList = z.infer<typeof StudioSummaryListSchema>

export const ListStudiosOutputSchema = z.object({
  Studios: z
    .intersection(
      StudioSummaryListSchema,
      z.any().meta({ description: 'The list of Studio summary objects.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerSchema,
      z
        .any()
        .meta({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
    )
    .exactOptional(),
})

export type ListStudiosOutput = z.infer<typeof ListStudiosOutputSchema>

export const ListStudiosInputSchema = z.object({
  Marker: z
    .intersection(
      MarkerSchema,
      z
        .any()
        .meta({
          description: 'The pagination token that indicates the set of results to retrieve.',
        }),
    )
    .exactOptional(),
})

export type ListStudiosInput = z.infer<typeof ListStudiosInputSchema>

export const ModifyClusterOutputSchema = z.object({
  StepConcurrencyLevel: z
    .intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of steps that can be executed concurrently.' }),
    )
    .exactOptional(),
})

export type ModifyClusterOutput = z.infer<typeof ModifyClusterOutputSchema>

export const ModifyClusterInputSchema = z.object({
  ClusterId: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The unique identifier of the cluster.' }),
  ),
  StepConcurrencyLevel: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of steps that can be executed concurrently. You can specify a minimum of 1 step and a maximum of 256 steps. We recommend that you do not change this parameter while steps are running or the <code>ActionOnFailure</code> setting may not behave as expected. For more information see <a>Step$ActionOnFailure</a>.',
        }),
    )
    .exactOptional(),
})

export type ModifyClusterInput = z.infer<typeof ModifyClusterInputSchema>

export const InstanceFleetModifyConfigSchema = z
  .object({
    InstanceFleetId: z.intersection(
      InstanceFleetIdSchema,
      z.any().meta({ description: 'A unique identifier for the instance fleet.' }),
    ),
    TargetOnDemandCapacity: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              'The target capacity of On-Demand units for the instance fleet. For more information see <a>InstanceFleetConfig$TargetOnDemandCapacity</a>.',
          }),
      )
      .exactOptional(),
    TargetSpotCapacity: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              'The target capacity of Spot units for the instance fleet. For more information, see <a>InstanceFleetConfig$TargetSpotCapacity</a>.',
          }),
      )
      .exactOptional(),
    ResizeSpecifications: z
      .intersection(
        InstanceFleetResizingSpecificationsSchema,
        z.any().meta({ description: 'The resize specification for the instance fleet.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Configuration parameters for an instance fleet modification request.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  })

export type InstanceFleetModifyConfig = z.infer<typeof InstanceFleetModifyConfigSchema>

export const ModifyInstanceFleetInputSchema = z.object({
  ClusterId: z.intersection(
    ClusterIdSchema,
    z.any().meta({ description: 'The unique identifier of the cluster.' }),
  ),
  InstanceFleet: z.intersection(
    InstanceFleetModifyConfigSchema,
    z.any().meta({ description: 'The configuration parameters of the instance fleet.' }),
  ),
})

export type ModifyInstanceFleetInput = z.infer<typeof ModifyInstanceFleetInputSchema>

export const EC2InstanceIdsToTerminateListSchema = z.array(InstanceIdSchema)

export type EC2InstanceIdsToTerminateList = z.infer<typeof EC2InstanceIdsToTerminateListSchema>

export const ReconfigurationTypeSchema = z.enum(['OVERWRITE', 'MERGE'])

export type ReconfigurationType = z.infer<typeof ReconfigurationTypeSchema>

export const InstanceGroupModifyConfigSchema = z
  .object({
    InstanceGroupId: z.intersection(
      XmlStringMaxLen256Schema,
      z.any().meta({ description: 'Unique ID of the instance group to modify.' }),
    ),
    InstanceCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Target size for the instance group.' }),
      )
      .exactOptional(),
    EC2InstanceIdsToTerminate: z
      .intersection(
        EC2InstanceIdsToTerminateListSchema,
        z
          .any()
          .meta({
            description:
              'The EC2 InstanceIds to terminate. After you terminate the instances, the instance group will not return to its original requested size.',
          }),
      )
      .exactOptional(),
    ShrinkPolicy: z
      .intersection(
        ShrinkPolicySchema,
        z.any().meta({ description: 'Policy for customizing shrink operations.' }),
      )
      .exactOptional(),
    ReconfigurationType: z
      .intersection(
        ReconfigurationTypeSchema,
        z
          .any()
          .meta({
            description: 'Type of reconfiguration requested. Valid values are MERGE and OVERWRITE.',
          }),
      )
      .exactOptional(),
    Configurations: z
      .intersection(
        ConfigurationListSchema,
        z
          .any()
          .meta({
            description: 'A list of new or modified configurations to apply for an instance group.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Modify the size or configurations of an instance group.' })

export type InstanceGroupModifyConfig = z.infer<typeof InstanceGroupModifyConfigSchema>

export const InstanceGroupModifyConfigListSchema = z.array(InstanceGroupModifyConfigSchema)

export type InstanceGroupModifyConfigList = z.infer<typeof InstanceGroupModifyConfigListSchema>

export const ModifyInstanceGroupsInputSchema = z
  .object({
    ClusterId: z
      .intersection(
        ClusterIdSchema,
        z.any().meta({ description: 'The ID of the cluster to which the instance group belongs.' }),
      )
      .exactOptional(),
    InstanceGroups: z
      .intersection(
        InstanceGroupModifyConfigListSchema,
        z.any().meta({ description: 'Instance groups to change.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Change the size of some instance groups.' })

export type ModifyInstanceGroupsInput = z.infer<typeof ModifyInstanceGroupsInputSchema>

export const PutAutoScalingPolicyOutputSchema = z.object({
  ClusterId: z
    .intersection(
      ClusterIdSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the ID of a cluster. The instance group to which the automatic scaling policy is applied is within this cluster.',
        }),
    )
    .exactOptional(),
  InstanceGroupId: z
    .intersection(
      InstanceGroupIdSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the ID of the instance group to which the scaling policy is applied.',
        }),
    )
    .exactOptional(),
  AutoScalingPolicy: z
    .intersection(
      AutoScalingPolicyDescriptionSchema,
      z.any().meta({ description: 'The automatic scaling policy definition.' }),
    )
    .exactOptional(),
  ClusterArn: z
    .intersection(
      ArnTypeSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the cluster.' }),
    )
    .exactOptional(),
})

export type PutAutoScalingPolicyOutput = z.infer<typeof PutAutoScalingPolicyOutputSchema>

export const PutAutoScalingPolicyInputSchema = z.object({
  ClusterId: z.intersection(
    ClusterIdSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the ID of a cluster. The instance group to which the automatic scaling policy is applied is within this cluster.',
      }),
  ),
  InstanceGroupId: z.intersection(
    InstanceGroupIdSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the ID of the instance group to which the automatic scaling policy is applied.',
      }),
  ),
  AutoScalingPolicy: z.intersection(
    AutoScalingPolicySchema,
    z.any().meta({ description: 'Specifies the definition of the automatic scaling policy.' }),
  ),
})

export type PutAutoScalingPolicyInput = z.infer<typeof PutAutoScalingPolicyInputSchema>

export const PutAutoTerminationPolicyOutputSchema = z.object({})

export type PutAutoTerminationPolicyOutput = z.infer<typeof PutAutoTerminationPolicyOutputSchema>

export const PutAutoTerminationPolicyInputSchema = z.object({
  ClusterId: z.intersection(
    ClusterIdSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the ID of the Amazon EMR cluster to which the auto-termination policy will be attached.',
      }),
  ),
  AutoTerminationPolicy: z
    .intersection(
      AutoTerminationPolicySchema,
      z
        .any()
        .meta({ description: 'Specifies the auto-termination policy to attach to the cluster.' }),
    )
    .exactOptional(),
})

export type PutAutoTerminationPolicyInput = z.infer<typeof PutAutoTerminationPolicyInputSchema>

export const PutBlockPublicAccessConfigurationOutputSchema = z.object({})

export type PutBlockPublicAccessConfigurationOutput = z.infer<
  typeof PutBlockPublicAccessConfigurationOutputSchema
>

export const PutBlockPublicAccessConfigurationInputSchema = z.object({
  BlockPublicAccessConfiguration: z.intersection(
    BlockPublicAccessConfigurationSchema,
    z
      .any()
      .meta({
        description:
          '<p>A configuration for Amazon EMR block public access. The configuration applies to all clusters created in your account for the current Region. The configuration specifies whether block public access is enabled. If block public access is enabled, security groups associated with the cluster cannot have rules that allow inbound traffic from 0.0.0.0/0 or ::/0 on a port, unless the port is specified as an exception using <code>PermittedPublicSecurityGroupRuleRanges</code> in the <code>BlockPublicAccessConfiguration</code>. By default, Port 22 (SSH) is an exception, and public access is allowed on this port. You can change this by updating <code>BlockPublicSecurityGroupRules</code> to remove the exception.</p> <note> <p>For accounts that created clusters in a Region before November 25, 2019, block public access is disabled by default in that Region. To use this feature, you must manually enable and configure it. For accounts that did not create an EMR cluster in a Region before this date, block public access is enabled by default in that Region.</p> </note>',
      }),
  ),
})

export type PutBlockPublicAccessConfigurationInput = z.infer<
  typeof PutBlockPublicAccessConfigurationInputSchema
>

export const PutManagedScalingPolicyOutputSchema = z.object({})

export type PutManagedScalingPolicyOutput = z.infer<typeof PutManagedScalingPolicyOutputSchema>

export const PutManagedScalingPolicyInputSchema = z.object({
  ClusterId: z.intersection(
    ClusterIdSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the ID of an EMR cluster where the managed scaling policy is attached. ',
      }),
  ),
  ManagedScalingPolicy: z.intersection(
    ManagedScalingPolicySchema,
    z.any().meta({ description: 'Specifies the constraints for the managed scaling policy. ' }),
  ),
})

export type PutManagedScalingPolicyInput = z.infer<typeof PutManagedScalingPolicyInputSchema>

export const RemoveAutoScalingPolicyOutputSchema = z.object({})

export type RemoveAutoScalingPolicyOutput = z.infer<typeof RemoveAutoScalingPolicyOutputSchema>

export const RemoveAutoScalingPolicyInputSchema = z.object({
  ClusterId: z.intersection(
    ClusterIdSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the ID of a cluster. The instance group to which the automatic scaling policy is applied is within this cluster.',
      }),
  ),
  InstanceGroupId: z.intersection(
    InstanceGroupIdSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the ID of the instance group to which the scaling policy is applied.',
      }),
  ),
})

export type RemoveAutoScalingPolicyInput = z.infer<typeof RemoveAutoScalingPolicyInputSchema>

export const RemoveAutoTerminationPolicyOutputSchema = z.object({})

export type RemoveAutoTerminationPolicyOutput = z.infer<
  typeof RemoveAutoTerminationPolicyOutputSchema
>

export const RemoveAutoTerminationPolicyInputSchema = z.object({
  ClusterId: z.intersection(
    ClusterIdSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the ID of the Amazon EMR cluster from which the auto-termination policy will be removed.',
      }),
  ),
})

export type RemoveAutoTerminationPolicyInput = z.infer<
  typeof RemoveAutoTerminationPolicyInputSchema
>

export const RemoveManagedScalingPolicyOutputSchema = z.object({})

export type RemoveManagedScalingPolicyOutput = z.infer<
  typeof RemoveManagedScalingPolicyOutputSchema
>

export const RemoveManagedScalingPolicyInputSchema = z.object({
  ClusterId: z.intersection(
    ClusterIdSchema,
    z
      .any()
      .meta({
        description:
          ' Specifies the ID of the cluster from which the managed scaling policy will be removed. ',
      }),
  ),
})

export type RemoveManagedScalingPolicyInput = z.infer<typeof RemoveManagedScalingPolicyInputSchema>

export const RemoveTagsOutputSchema = z
  .object({})
  .meta({ description: 'This output indicates the result of removing tags from the resource.' })

export type RemoveTagsOutput = z.infer<typeof RemoveTagsOutputSchema>

export const RemoveTagsInputSchema = z
  .object({
    ResourceId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon EMR resource identifier from which tags will be removed. For example, a cluster identifier or an Amazon EMR Studio ID.',
        }),
    ),
    TagKeys: z.intersection(
      StringListSchema,
      z.any().meta({ description: 'A list of tag keys to remove from the resource.' }),
    ),
  })
  .meta({
    description: 'This input identifies an Amazon EMR resource and a list of tags to remove.',
  })

export type RemoveTagsInput = z.infer<typeof RemoveTagsInputSchema>

export const RunJobFlowOutputSchema = z
  .object({
    JobFlowId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z.any().meta({ description: 'A unique identifier for the job flow.' }),
      )
      .exactOptional(),
    ClusterArn: z
      .intersection(
        ArnTypeSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the cluster.' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The result of the <a>RunJobFlow</a> operation. ' })

export type RunJobFlowOutput = z.infer<typeof RunJobFlowOutputSchema>

export const InstanceFleetConfigListSchema = z.array(InstanceFleetConfigSchema)

export type InstanceFleetConfigList = z.infer<typeof InstanceFleetConfigListSchema>

export const SecurityGroupsListSchema = z.array(XmlStringMaxLen256Schema)

export type SecurityGroupsList = z.infer<typeof SecurityGroupsListSchema>

export const JobFlowInstancesConfigSchema = z
  .object({
    MasterInstanceType: z
      .intersection(
        InstanceTypeSchema,
        z.any().meta({ description: 'The EC2 instance type of the master node.' }),
      )
      .exactOptional(),
    SlaveInstanceType: z
      .intersection(
        InstanceTypeSchema,
        z.any().meta({ description: 'The EC2 instance type of the core and task nodes.' }),
      )
      .exactOptional(),
    InstanceCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of EC2 instances in the cluster.' }),
      )
      .exactOptional(),
    InstanceGroups: z
      .intersection(
        InstanceGroupConfigListSchema,
        z.any().meta({ description: 'Configuration for the instance groups in a cluster.' }),
      )
      .exactOptional(),
    InstanceFleets: z
      .intersection(
        InstanceFleetConfigListSchema,
        z
          .any()
          .meta({
            description:
              '<note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note> <p>Describes the EC2 instances and instance configurations for clusters that use the instance fleet configuration.</p>',
          }),
      )
      .exactOptional(),
    Ec2KeyName: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'The name of the EC2 key pair that can be used to connect to the master node using SSH as the user called "hadoop."',
          }),
      )
      .exactOptional(),
    Placement: z
      .intersection(
        PlacementTypeSchema,
        z.any().meta({ description: 'The Availability Zone in which the cluster runs.' }),
      )
      .exactOptional(),
    KeepJobFlowAliveWhenNoSteps: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the cluster should remain available after completing all steps. Defaults to <code>true</code>. For more information about configuring cluster termination, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-termination.html">Control Cluster Termination</a> in the <i>EMR Management Guide</i>.',
          }),
      )
      .exactOptional(),
    TerminationProtected: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether to lock the cluster to prevent the Amazon EC2 instances from being terminated by API call, user intervention, or in the event of a job-flow error.',
          }),
      )
      .exactOptional(),
    HadoopVersion: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'Applies only to Amazon EMR release versions earlier than 4.0. The Hadoop version for the cluster. Valid inputs are "0.18" (no longer maintained), "0.20" (no longer maintained), "0.20.205" (no longer maintained), "1.0.3", "2.2.0", or "2.4.0". If you do not set this value, the default of 0.18 is used, unless the <code>AmiVersion</code> parameter is set in the RunJobFlow call, in which case the default version of Hadoop for that AMI version is used.',
          }),
      )
      .exactOptional(),
    Ec2SubnetId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'Applies to clusters that use the uniform instance group configuration. To launch the cluster in Amazon Virtual Private Cloud (Amazon VPC), set this parameter to the identifier of the Amazon VPC subnet where you want the cluster to launch. If you do not specify this value and your account supports EC2-Classic, the cluster launches in EC2-Classic.',
          }),
      )
      .exactOptional(),
    Ec2SubnetIds: z
      .intersection(
        XmlStringMaxLen256ListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Applies to clusters that use the instance fleet configuration. When multiple EC2 subnet IDs are specified, Amazon EMR evaluates them and launches instances in the optimal subnet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
          }),
      )
      .exactOptional(),
    EmrManagedMasterSecurityGroup: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'The identifier of the Amazon EC2 security group for the master node. If you specify <code>EmrManagedMasterSecurityGroup</code>, you must also specify <code>EmrManagedSlaveSecurityGroup</code>.',
          }),
      )
      .exactOptional(),
    EmrManagedSlaveSecurityGroup: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'The identifier of the Amazon EC2 security group for the core and task nodes. If you specify <code>EmrManagedSlaveSecurityGroup</code>, you must also specify <code>EmrManagedMasterSecurityGroup</code>.',
          }),
      )
      .exactOptional(),
    ServiceAccessSecurityGroup: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'The identifier of the Amazon EC2 security group for the Amazon EMR service to access clusters in VPC private subnets.',
          }),
      )
      .exactOptional(),
    AdditionalMasterSecurityGroups: z
      .intersection(
        SecurityGroupsListSchema,
        z
          .any()
          .meta({
            description: 'A list of additional Amazon EC2 security group IDs for the master node.',
          }),
      )
      .exactOptional(),
    AdditionalSlaveSecurityGroups: z
      .intersection(
        SecurityGroupsListSchema,
        z
          .any()
          .meta({
            description:
              'A list of additional Amazon EC2 security group IDs for the core and task nodes.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A description of the Amazon EC2 instance on which the cluster (job flow) runs. A valid JobFlowInstancesConfig must contain either InstanceGroups or InstanceFleets. They cannot be used together. You may also have MasterInstanceType, SlaveInstanceType, and InstanceCount (all three must be present), but we don't recommend this configuration.",
  })

export type JobFlowInstancesConfig = z.infer<typeof JobFlowInstancesConfigSchema>

export const BootstrapActionConfigListSchema = z.array(BootstrapActionConfigSchema)

export type BootstrapActionConfigList = z.infer<typeof BootstrapActionConfigListSchema>

export const SupportedProductConfigSchema = z
  .object({
    Name: z
      .intersection(
        XmlStringMaxLen256Schema,
        z.any().meta({ description: 'The name of the product configuration.' }),
      )
      .exactOptional(),
    Args: z
      .intersection(
        XmlStringListSchema,
        z.any().meta({ description: 'The list of user-supplied arguments.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The list of supported product configurations that allow user-supplied arguments. EMR accepts these arguments and forwards them to the corresponding installation script as bootstrap action arguments.',
  })

export type SupportedProductConfig = z.infer<typeof SupportedProductConfigSchema>

export const NewSupportedProductsListSchema = z.array(SupportedProductConfigSchema)

export type NewSupportedProductsList = z.infer<typeof NewSupportedProductsListSchema>

export const RunJobFlowInputSchema = z
  .object({
    Name: z.intersection(
      XmlStringMaxLen256Schema,
      z.any().meta({ description: 'The name of the job flow.' }),
    ),
    LogUri: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'The location in Amazon S3 to write the log files of the job flow. If a value is not provided, logs are not created.',
          }),
      )
      .exactOptional(),
    LogEncryptionKmsKeyId: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'The KMS key used for encrypting log files. If a value is not provided, the logs remain encrypted by AES-256. This attribute is only available with Amazon EMR version 5.30.0 and later, excluding Amazon EMR 6.0.0.',
          }),
      )
      .exactOptional(),
    AdditionalInfo: z
      .intersection(
        XmlStringSchema,
        z.any().meta({ description: 'A JSON string for selecting additional features.' }),
      )
      .exactOptional(),
    AmiVersion: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'Applies only to Amazon EMR AMI versions 3.x and 2.x. For Amazon EMR releases 4.0 and later, <code>ReleaseLabel</code> is used. To specify a custom AMI, use <code>CustomAmiID</code>.',
          }),
      )
      .exactOptional(),
    ReleaseLabel: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'The Amazon EMR release label, which determines the version of open-source application packages installed on the cluster. Release labels are in the form <code>emr-x.x.x</code>, where x.x.x is an Amazon EMR release version such as <code>emr-5.14.0</code>. For more information about Amazon EMR release versions and included application versions and features, see <a href="https://docs.aws.amazon.com/emr/latest/ReleaseGuide/">https://docs.aws.amazon.com/emr/latest/ReleaseGuide/</a>. The release label applies only to Amazon EMR releases version 4.0 and later. Earlier versions use <code>AmiVersion</code>.',
          }),
      )
      .exactOptional(),
    Instances: z.intersection(
      JobFlowInstancesConfigSchema,
      z
        .any()
        .meta({ description: 'A specification of the number and type of Amazon EC2 instances.' }),
    ),
    Steps: z
      .intersection(StepConfigListSchema, z.any().meta({ description: 'A list of steps to run.' }))
      .exactOptional(),
    BootstrapActions: z
      .intersection(
        BootstrapActionConfigListSchema,
        z
          .any()
          .meta({
            description:
              'A list of bootstrap actions to run before Hadoop starts on the cluster nodes.',
          }),
      )
      .exactOptional(),
    SupportedProducts: z
      .intersection(
        SupportedProductsListSchema,
        z
          .any()
          .meta({
            description:
              '<note> <p>For Amazon EMR releases 3.x and 2.x. For Amazon EMR releases 4.x and later, use Applications.</p> </note> <p>A list of strings that indicates third-party software to use. For more information, see the <a href="https://docs.aws.amazon.com/emr/latest/DeveloperGuide/emr-dg.pdf">Amazon EMR Developer Guide</a>. Currently supported values are:</p> <ul> <li> <p>"mapr-m3" - launch the job flow using MapR M3 Edition.</p> </li> <li> <p>"mapr-m5" - launch the job flow using MapR M5 Edition.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    NewSupportedProducts: z
      .intersection(
        NewSupportedProductsListSchema,
        z
          .any()
          .meta({
            description:
              '<note> <p>For Amazon EMR releases 3.x and 2.x. For Amazon EMR releases 4.x and later, use Applications.</p> </note> <p>A list of strings that indicates third-party software to use with the job flow that accepts a user argument list. EMR accepts and forwards the argument list to the corresponding installation script as bootstrap action arguments. For more information, see "Launch a Job Flow on the MapR Distribution for Hadoop" in the <a href="https://docs.aws.amazon.com/emr/latest/DeveloperGuide/emr-dg.pdf">Amazon EMR Developer Guide</a>. Supported values are:</p> <ul> <li> <p>"mapr-m3" - launch the cluster using MapR M3 Edition.</p> </li> <li> <p>"mapr-m5" - launch the cluster using MapR M5 Edition.</p> </li> <li> <p>"mapr" with the user arguments specifying "--edition,m3" or "--edition,m5" - launch the job flow using MapR M3 or M5 Edition respectively.</p> </li> <li> <p>"mapr-m7" - launch the cluster using MapR M7 Edition.</p> </li> <li> <p>"hunk" - launch the cluster with the Hunk Big Data Analytics Platform.</p> </li> <li> <p>"hue"- launch the cluster with Hue installed.</p> </li> <li> <p>"spark" - launch the cluster with Apache Spark installed.</p> </li> <li> <p>"ganglia" - launch the cluster with the Ganglia Monitoring System installed.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Applications: z
      .intersection(
        ApplicationListSchema,
        z
          .any()
          .meta({
            description:
              'Applies to Amazon EMR releases 4.0 and later. A case-insensitive list of applications for Amazon EMR to install and configure when launching the cluster. For a list of applications available for each Amazon EMR release version, see the <a href="https://docs.aws.amazon.com/emr/latest/ReleaseGuide/">Amazon EMRRelease Guide</a>.',
          }),
      )
      .exactOptional(),
    Configurations: z
      .intersection(
        ConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              'For Amazon EMR releases 4.0 and later. The list of configurations supplied for the EMR cluster you are creating.',
          }),
      )
      .exactOptional(),
    VisibleToAllUsers: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<important> <p>The VisibleToAllUsers parameter is no longer supported. By default, the value is set to <code>true</code>. Setting it to <code>false</code> now has no effect.</p> </important> <p>Set this value to <code>true</code> so that IAM principals in the Amazon Web Services account associated with the cluster can perform EMR actions on the cluster that their IAM policies allow. This value defaults to <code>true</code> for clusters created using the EMR API or the CLI <a href="https://docs.aws.amazon.com/cli/latest/reference/emr/create-cluster.html">create-cluster</a> command.</p> <p>When set to <code>false</code>, only the IAM principal that created the cluster and the Amazon Web Services account root user can perform EMR actions for the cluster, regardless of the IAM permissions policies attached to other IAM principals. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/security_iam_emr-with-iam.html#security_set_visible_to_all_users">Understanding the EMR Cluster VisibleToAllUsers Setting</a> in the <i>Amazon EMRManagement Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    JobFlowRole: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'Also called instance profile and EC2 role. An IAM role for an EMR cluster. The EC2 instances of the cluster assume this role. The default role is <code>EMR_EC2_DefaultRole</code>. In order to use the default role, you must have already created it using the CLI or console.',
          }),
      )
      .exactOptional(),
    ServiceRole: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              "The IAM role that Amazon EMR assumes in order to access Amazon Web Services resources on your behalf. If you've created a custom service role path, you must specify it for the service role when you launch your cluster.",
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags to associate with a cluster and propagate to Amazon EC2 instances.',
          }),
      )
      .exactOptional(),
    SecurityConfiguration: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({ description: 'The name of a security configuration to apply to the cluster.' }),
      )
      .exactOptional(),
    AutoScalingRole: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'An IAM role for automatic scaling policies. The default role is <code>EMR_AutoScaling_DefaultRole</code>. The IAM role provides permissions that the automatic scaling feature requires to launch and terminate EC2 instances in an instance group.',
          }),
      )
      .exactOptional(),
    ScaleDownBehavior: z
      .intersection(
        ScaleDownBehaviorSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the way that individual Amazon EC2 instances terminate when an automatic scale-in activity occurs or an instance group is resized. <code>TERMINATE_AT_INSTANCE_HOUR</code> indicates that Amazon EMR terminates nodes at the instance-hour boundary, regardless of when the request to terminate the instance was submitted. This option is only available with Amazon EMR 5.1.0 and later and is the default for clusters created using that version. <code>TERMINATE_AT_TASK_COMPLETION</code> indicates that Amazon EMR adds nodes to a deny list and drains tasks from nodes before terminating the Amazon EC2 instances, regardless of the instance-hour boundary. With either behavior, Amazon EMR removes the least active nodes first and blocks instance termination if it could lead to HDFS corruption. <code>TERMINATE_AT_TASK_COMPLETION</code> available only in Amazon EMR version 4.1.0 and later, and is the default for versions of Amazon EMR earlier than 5.1.0.',
          }),
      )
      .exactOptional(),
    CustomAmiId: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              '<p>Available only in Amazon EMR version 5.7.0 and later. The ID of a custom Amazon EBS-backed Linux AMI. If specified, Amazon EMR uses this AMI when it launches cluster EC2 instances. For more information about custom AMIs in Amazon EMR, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-custom-ami.html">Using a Custom AMI</a> in the <i>Amazon EMR Management Guide</i>. If omitted, the cluster uses the base Linux AMI for the <code>ReleaseLabel</code> specified. For Amazon EMR versions 2.x and 3.x, use <code>AmiVersion</code> instead.</p> <p>For information about creating a custom AMI, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/creating-an-ami-ebs.html">Creating an Amazon EBS-Backed Linux AMI</a> in the <i>Amazon Elastic Compute Cloud User Guide for Linux Instances</i>. For information about finding an AMI ID, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/finding-an-ami.html">Finding a Linux AMI</a>. </p>',
          }),
      )
      .exactOptional(),
    EbsRootVolumeSize: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The size, in GiB, of the Amazon EBS root device volume of the Linux AMI that is used for each EC2 instance. Available in Amazon EMR version 4.x and later.',
          }),
      )
      .exactOptional(),
    RepoUpgradeOnBoot: z
      .intersection(
        RepoUpgradeOnBootSchema,
        z
          .any()
          .meta({
            description:
              'Applies only when <code>CustomAmiID</code> is used. Specifies which updates from the Amazon Linux AMI package repositories to apply automatically when the instance boots using the AMI. If omitted, the default is <code>SECURITY</code>, which indicates that only security updates are applied. If <code>NONE</code> is specified, no updates are applied, and all updates must be applied manually.',
          }),
      )
      .exactOptional(),
    KerberosAttributes: z
      .intersection(
        KerberosAttributesSchema,
        z
          .any()
          .meta({
            description:
              'Attributes for Kerberos configuration when Kerberos authentication is enabled using a security configuration. For more information see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-kerberos.html">Use Kerberos Authentication</a> in the <i>Amazon EMR Management Guide</i>.',
          }),
      )
      .exactOptional(),
    StepConcurrencyLevel: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the number of steps that can be executed concurrently. The default value is <code>1</code>. The maximum value is <code>256</code>.',
          }),
      )
      .exactOptional(),
    ManagedScalingPolicy: z
      .intersection(
        ManagedScalingPolicySchema,
        z
          .any()
          .meta({
            description: ' The specified managed scaling policy for an Amazon EMR cluster. ',
          }),
      )
      .exactOptional(),
    PlacementGroupConfigs: z
      .intersection(
        PlacementGroupConfigListSchema,
        z
          .any()
          .meta({
            description: 'The specified placement group configuration for an Amazon EMR cluster.',
          }),
      )
      .exactOptional(),
    AutoTerminationPolicy: AutoTerminationPolicySchema.exactOptional(),
    OSReleaseLabel: z
      .intersection(
        XmlStringMaxLen256Schema,
        z
          .any()
          .meta({
            description:
              'Specifies a particular Amazon Linux release for all nodes in a cluster launch RunJobFlow request. If a release is not specified, Amazon EMR uses the latest validated Amazon Linux release for cluster launch.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Input to the <a>RunJobFlow</a> operation. ' })

export type RunJobFlowInput = z.infer<typeof RunJobFlowInputSchema>

export const SetTerminationProtectionInputSchema = z
  .object({
    JobFlowIds: z.intersection(
      XmlStringListSchema,
      z
        .any()
        .meta({
          description:
            ' A list of strings that uniquely identify the clusters to protect. This identifier is returned by <a>RunJobFlow</a> and can also be obtained from <a>DescribeJobFlows</a> . ',
        }),
    ),
    TerminationProtected: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean that indicates whether to protect the cluster and prevent the Amazon EC2 instances in the cluster from shutting down due to API calls, user intervention, or job-flow error.',
        }),
    ),
  })
  .meta({ description: ' The input argument to the <a>TerminationProtection</a> operation. ' })

export type SetTerminationProtectionInput = z.infer<typeof SetTerminationProtectionInputSchema>

export const SetVisibleToAllUsersInputSchema = z
  .object({
    JobFlowIds: z.intersection(
      XmlStringListSchema,
      z.any().meta({ description: 'The unique identifier of the job flow (cluster).' }),
    ),
    VisibleToAllUsers: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A value of <code>true</code> indicates that an IAM principal in the Amazon Web Services account can perform EMR actions on the cluster that the IAM policies attached to the principal allow. A value of <code>false</code> indicates that only the IAM principal that created the cluster and the Amazon Web Services root user can perform EMR actions on the cluster.',
        }),
    ),
  })
  .meta({ description: 'The input to the SetVisibleToAllUsers action.' })

export type SetVisibleToAllUsersInput = z.infer<typeof SetVisibleToAllUsersInputSchema>

export const StartNotebookExecutionOutputSchema = z.object({
  NotebookExecutionId: z
    .intersection(
      XmlStringMaxLen256Schema,
      z.any().meta({ description: 'The unique identifier of the notebook execution.' }),
    )
    .exactOptional(),
})

export type StartNotebookExecutionOutput = z.infer<typeof StartNotebookExecutionOutputSchema>

export const StartNotebookExecutionInputSchema = z.object({
  EditorId: z.intersection(
    XmlStringMaxLen256Schema,
    z
      .any()
      .meta({
        description: 'The unique identifier of the EMR Notebook to use for notebook execution.',
      }),
  ),
  RelativePath: z.intersection(
    XmlStringSchema,
    z
      .any()
      .meta({
        description:
          'The path and file name of the notebook file for this execution, relative to the path specified for the EMR Notebook. For example, if you specify a path of <code>s3://MyBucket/MyNotebooks</code> when you create an EMR Notebook for a notebook with an ID of <code>e-ABCDEFGHIJK1234567890ABCD</code> (the <code>EditorID</code> of this request), and you specify a <code>RelativePath</code> of <code>my_notebook_executions/notebook_execution.ipynb</code>, the location of the file for the notebook execution is <code>s3://MyBucket/MyNotebooks/e-ABCDEFGHIJK1234567890ABCD/my_notebook_executions/notebook_execution.ipynb</code>.',
      }),
  ),
  NotebookExecutionName: z
    .intersection(
      XmlStringMaxLen256Schema,
      z.any().meta({ description: 'An optional name for the notebook execution.' }),
    )
    .exactOptional(),
  NotebookParams: z
    .intersection(
      XmlStringSchema,
      z
        .any()
        .meta({
          description:
            'Input parameters in JSON format passed to the EMR Notebook at runtime for execution.',
        }),
    )
    .exactOptional(),
  ExecutionEngine: z.intersection(
    ExecutionEngineConfigSchema,
    z
      .any()
      .meta({
        description: 'Specifies the execution engine (cluster) that runs the notebook execution.',
      }),
  ),
  ServiceRole: z.intersection(
    XmlStringSchema,
    z
      .any()
      .meta({
        description:
          'The name or ARN of the IAM role that is used as the service role for Amazon EMR (the EMR role) for the notebook execution.',
      }),
  ),
  NotebookInstanceSecurityGroupId: z
    .intersection(
      XmlStringMaxLen256Schema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of the Amazon EC2 security group to associate with the EMR Notebook for this notebook execution.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of tags associated with a notebook execution. Tags are user-defined key-value pairs that consist of a required key string with a maximum of 128 characters and an optional value string with a maximum of 256 characters.',
        }),
    )
    .exactOptional(),
})

export type StartNotebookExecutionInput = z.infer<typeof StartNotebookExecutionInputSchema>

export const StopNotebookExecutionInputSchema = z.object({
  NotebookExecutionId: z.intersection(
    XmlStringMaxLen256Schema,
    z.any().meta({ description: 'The unique identifier of the notebook execution.' }),
  ),
})

export type StopNotebookExecutionInput = z.infer<typeof StopNotebookExecutionInputSchema>

export const TerminateJobFlowsInputSchema = z
  .object({
    JobFlowIds: z.intersection(
      XmlStringListSchema,
      z.any().meta({ description: 'A list of job flows to be shut down.' }),
    ),
  })
  .meta({ description: ' Input to the <a>TerminateJobFlows</a> operation. ' })

export type TerminateJobFlowsInput = z.infer<typeof TerminateJobFlowsInputSchema>

export const UpdateStudioInputSchema = z.object({
  StudioId: z.intersection(
    XmlStringMaxLen256Schema,
    z.any().meta({ description: 'The ID of the Amazon EMR Studio to update.' }),
  ),
  Name: z
    .intersection(
      XmlStringMaxLen256Schema,
      z.any().meta({ description: 'A descriptive name for the Amazon EMR Studio.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      XmlStringMaxLen256Schema,
      z.any().meta({ description: 'A detailed description to assign to the Amazon EMR Studio.' }),
    )
    .exactOptional(),
  SubnetIds: z
    .intersection(
      SubnetIdListSchema,
      z
        .any()
        .meta({
          description:
            'A list of subnet IDs to associate with the Amazon EMR Studio. The list can include new subnet IDs, but must also include all of the subnet IDs previously associated with the Studio. The list order does not matter. A Studio can have a maximum of 5 subnets. The subnets must belong to the same VPC as the Studio. ',
        }),
    )
    .exactOptional(),
  DefaultS3Location: z
    .intersection(
      XmlStringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon S3 location to back up Workspaces and notebook files for the Amazon EMR Studio.',
        }),
    )
    .exactOptional(),
})

export type UpdateStudioInput = z.infer<typeof UpdateStudioInputSchema>

export const UpdateStudioSessionMappingInputSchema = z.object({
  StudioId: z.intersection(
    XmlStringMaxLen256Schema,
    z.any().meta({ description: 'The ID of the Amazon EMR Studio.' }),
  ),
  IdentityId: z
    .intersection(
      XmlStringMaxLen256Schema,
      z
        .any()
        .meta({
          description:
            'The globally unique identifier (GUID) of the user or group. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserId">UserId</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-GroupId">GroupId</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified.',
        }),
    )
    .exactOptional(),
  IdentityName: z
    .intersection(
      XmlStringMaxLen256Schema,
      z
        .any()
        .meta({
          description:
            'The name of the user or group to update. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserName">UserName</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-DisplayName">DisplayName</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified.',
        }),
    )
    .exactOptional(),
  IdentityType: z.intersection(
    IdentityTypeSchema,
    z.any().meta({ description: 'Specifies whether the identity to update is a user or a group.' }),
  ),
  SessionPolicyArn: z.intersection(
    XmlStringMaxLen256Schema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the session policy to associate with the specified user or group.',
      }),
  ),
})

export type UpdateStudioSessionMappingInput = z.infer<typeof UpdateStudioSessionMappingInputSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetElasticMapReduceAddInstanceFleetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.AddInstanceFleet'),
  }),
  json: AddInstanceFleetInputSchema,
  response: AddInstanceFleetOutputSchema,
})

export const postXAmzTargetElasticMapReduceAddInstanceGroupsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.AddInstanceGroups'),
  }),
  json: AddInstanceGroupsInputSchema,
  response: AddInstanceGroupsOutputSchema,
})

export const postXAmzTargetElasticMapReduceAddJobFlowStepsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.AddJobFlowSteps'),
  }),
  json: AddJobFlowStepsInputSchema,
  response: AddJobFlowStepsOutputSchema,
})

export const postXAmzTargetElasticMapReduceAddTagsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.AddTags'),
  }),
  json: AddTagsInputSchema,
  response: AddTagsOutputSchema,
})

export const postXAmzTargetElasticMapReduceCancelStepsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.CancelSteps'),
  }),
  json: CancelStepsInputSchema,
  response: CancelStepsOutputSchema,
})

export const postXAmzTargetElasticMapReduceCreateSecurityConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.CreateSecurityConfiguration'),
  }),
  json: CreateSecurityConfigurationInputSchema,
  response: CreateSecurityConfigurationOutputSchema,
})

export const postXAmzTargetElasticMapReduceCreateStudioHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.CreateStudio'),
  }),
  json: CreateStudioInputSchema,
  response: CreateStudioOutputSchema,
})

export const postXAmzTargetElasticMapReduceCreateStudioSessionMappingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.CreateStudioSessionMapping'),
  }),
  json: CreateStudioSessionMappingInputSchema,
})

export const postXAmzTargetElasticMapReduceDeleteSecurityConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.DeleteSecurityConfiguration'),
  }),
  json: DeleteSecurityConfigurationInputSchema,
  response: DeleteSecurityConfigurationOutputSchema,
})

export const postXAmzTargetElasticMapReduceDeleteStudioHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.DeleteStudio'),
  }),
  json: DeleteStudioInputSchema,
})

export const postXAmzTargetElasticMapReduceDeleteStudioSessionMappingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.DeleteStudioSessionMapping'),
  }),
  json: DeleteStudioSessionMappingInputSchema,
})

export const postXAmzTargetElasticMapReduceDescribeClusterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.DescribeCluster'),
  }),
  json: DescribeClusterInputSchema,
  response: DescribeClusterOutputSchema,
})

export const postXAmzTargetElasticMapReduceDescribeJobFlowsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.DescribeJobFlows'),
  }),
  json: DescribeJobFlowsInputSchema,
  response: DescribeJobFlowsOutputSchema,
})

export const postXAmzTargetElasticMapReduceDescribeNotebookExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.DescribeNotebookExecution'),
  }),
  json: DescribeNotebookExecutionInputSchema,
  response: DescribeNotebookExecutionOutputSchema,
})

export const postXAmzTargetElasticMapReduceDescribeReleaseLabelHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.DescribeReleaseLabel'),
  }),
  json: DescribeReleaseLabelInputSchema,
  response: DescribeReleaseLabelOutputSchema,
})

export const postXAmzTargetElasticMapReduceDescribeSecurityConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.DescribeSecurityConfiguration'),
  }),
  json: DescribeSecurityConfigurationInputSchema,
  response: DescribeSecurityConfigurationOutputSchema,
})

export const postXAmzTargetElasticMapReduceDescribeStepHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.DescribeStep'),
  }),
  json: DescribeStepInputSchema,
  response: DescribeStepOutputSchema,
})

export const postXAmzTargetElasticMapReduceDescribeStudioHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.DescribeStudio'),
  }),
  json: DescribeStudioInputSchema,
  response: DescribeStudioOutputSchema,
})

export const postXAmzTargetElasticMapReduceGetAutoTerminationPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.GetAutoTerminationPolicy'),
  }),
  json: GetAutoTerminationPolicyInputSchema,
  response: GetAutoTerminationPolicyOutputSchema,
})

export const postXAmzTargetElasticMapReduceGetBlockPublicAccessConfigurationHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ElasticMapReduce.GetBlockPublicAccessConfiguration'),
    }),
    json: GetBlockPublicAccessConfigurationInputSchema,
    response: GetBlockPublicAccessConfigurationOutputSchema,
  },
)

export const postXAmzTargetElasticMapReduceGetClusterSessionCredentialsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.GetClusterSessionCredentials'),
  }),
  json: GetClusterSessionCredentialsInputSchema,
  response: GetClusterSessionCredentialsOutputSchema,
})

export const postXAmzTargetElasticMapReduceGetManagedScalingPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.GetManagedScalingPolicy'),
  }),
  json: GetManagedScalingPolicyInputSchema,
  response: GetManagedScalingPolicyOutputSchema,
})

export const postXAmzTargetElasticMapReduceGetStudioSessionMappingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.GetStudioSessionMapping'),
  }),
  json: GetStudioSessionMappingInputSchema,
  response: GetStudioSessionMappingOutputSchema,
})

export const postXAmzTargetElasticMapReduceListBootstrapActionsHandler = defineHandler({
  query: z.object({ Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.ListBootstrapActions'),
  }),
  json: ListBootstrapActionsInputSchema,
  response: ListBootstrapActionsOutputSchema,
})

export const postXAmzTargetElasticMapReduceListClustersHandler = defineHandler({
  query: z.object({ Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.ListClusters'),
  }),
  json: ListClustersInputSchema,
  response: ListClustersOutputSchema,
})

export const postXAmzTargetElasticMapReduceListInstanceFleetsHandler = defineHandler({
  query: z.object({ Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.ListInstanceFleets'),
  }),
  json: ListInstanceFleetsInputSchema,
  response: ListInstanceFleetsOutputSchema,
})

export const postXAmzTargetElasticMapReduceListInstanceGroupsHandler = defineHandler({
  query: z.object({ Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.ListInstanceGroups'),
  }),
  json: ListInstanceGroupsInputSchema,
  response: ListInstanceGroupsOutputSchema,
})

export const postXAmzTargetElasticMapReduceListInstancesHandler = defineHandler({
  query: z.object({ Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.ListInstances'),
  }),
  json: ListInstancesInputSchema,
  response: ListInstancesOutputSchema,
})

export const postXAmzTargetElasticMapReduceListNotebookExecutionsHandler = defineHandler({
  query: z.object({ Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.ListNotebookExecutions'),
  }),
  json: ListNotebookExecutionsInputSchema,
  response: ListNotebookExecutionsOutputSchema,
})

export const postXAmzTargetElasticMapReduceListReleaseLabelsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.ListReleaseLabels'),
  }),
  json: ListReleaseLabelsInputSchema,
  response: ListReleaseLabelsOutputSchema,
})

export const postXAmzTargetElasticMapReduceListSecurityConfigurationsHandler = defineHandler({
  query: z.object({ Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.ListSecurityConfigurations'),
  }),
  json: ListSecurityConfigurationsInputSchema,
  response: ListSecurityConfigurationsOutputSchema,
})

export const postXAmzTargetElasticMapReduceListStepsHandler = defineHandler({
  query: z.object({ Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.ListSteps'),
  }),
  json: ListStepsInputSchema,
  response: ListStepsOutputSchema,
})

export const postXAmzTargetElasticMapReduceListStudioSessionMappingsHandler = defineHandler({
  query: z.object({ Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.ListStudioSessionMappings'),
  }),
  json: ListStudioSessionMappingsInputSchema,
  response: ListStudioSessionMappingsOutputSchema,
})

export const postXAmzTargetElasticMapReduceListStudiosHandler = defineHandler({
  query: z.object({ Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.ListStudios'),
  }),
  json: ListStudiosInputSchema,
  response: ListStudiosOutputSchema,
})

export const postXAmzTargetElasticMapReduceModifyClusterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.ModifyCluster'),
  }),
  json: ModifyClusterInputSchema,
  response: ModifyClusterOutputSchema,
})

export const postXAmzTargetElasticMapReduceModifyInstanceFleetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.ModifyInstanceFleet'),
  }),
  json: ModifyInstanceFleetInputSchema,
})

export const postXAmzTargetElasticMapReduceModifyInstanceGroupsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.ModifyInstanceGroups'),
  }),
  json: ModifyInstanceGroupsInputSchema,
})

export const postXAmzTargetElasticMapReducePutAutoScalingPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.PutAutoScalingPolicy'),
  }),
  json: PutAutoScalingPolicyInputSchema,
  response: PutAutoScalingPolicyOutputSchema,
})

export const postXAmzTargetElasticMapReducePutAutoTerminationPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.PutAutoTerminationPolicy'),
  }),
  json: PutAutoTerminationPolicyInputSchema,
  response: PutAutoTerminationPolicyOutputSchema,
})

export const postXAmzTargetElasticMapReducePutBlockPublicAccessConfigurationHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ElasticMapReduce.PutBlockPublicAccessConfiguration'),
    }),
    json: PutBlockPublicAccessConfigurationInputSchema,
    response: PutBlockPublicAccessConfigurationOutputSchema,
  },
)

export const postXAmzTargetElasticMapReducePutManagedScalingPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.PutManagedScalingPolicy'),
  }),
  json: PutManagedScalingPolicyInputSchema,
  response: PutManagedScalingPolicyOutputSchema,
})

export const postXAmzTargetElasticMapReduceRemoveAutoScalingPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.RemoveAutoScalingPolicy'),
  }),
  json: RemoveAutoScalingPolicyInputSchema,
  response: RemoveAutoScalingPolicyOutputSchema,
})

export const postXAmzTargetElasticMapReduceRemoveAutoTerminationPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.RemoveAutoTerminationPolicy'),
  }),
  json: RemoveAutoTerminationPolicyInputSchema,
  response: RemoveAutoTerminationPolicyOutputSchema,
})

export const postXAmzTargetElasticMapReduceRemoveManagedScalingPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.RemoveManagedScalingPolicy'),
  }),
  json: RemoveManagedScalingPolicyInputSchema,
  response: RemoveManagedScalingPolicyOutputSchema,
})

export const postXAmzTargetElasticMapReduceRemoveTagsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.RemoveTags'),
  }),
  json: RemoveTagsInputSchema,
  response: RemoveTagsOutputSchema,
})

export const postXAmzTargetElasticMapReduceRunJobFlowHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.RunJobFlow'),
  }),
  json: RunJobFlowInputSchema,
  response: RunJobFlowOutputSchema,
})

export const postXAmzTargetElasticMapReduceSetTerminationProtectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.SetTerminationProtection'),
  }),
  json: SetTerminationProtectionInputSchema,
})

export const postXAmzTargetElasticMapReduceSetVisibleToAllUsersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.SetVisibleToAllUsers'),
  }),
  json: SetVisibleToAllUsersInputSchema,
})

export const postXAmzTargetElasticMapReduceStartNotebookExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.StartNotebookExecution'),
  }),
  json: StartNotebookExecutionInputSchema,
  response: StartNotebookExecutionOutputSchema,
})

export const postXAmzTargetElasticMapReduceStopNotebookExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.StopNotebookExecution'),
  }),
  json: StopNotebookExecutionInputSchema,
})

export const postXAmzTargetElasticMapReduceTerminateJobFlowsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.TerminateJobFlows'),
  }),
  json: TerminateJobFlowsInputSchema,
})

export const postXAmzTargetElasticMapReduceUpdateStudioHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.UpdateStudio'),
  }),
  json: UpdateStudioInputSchema,
})

export const postXAmzTargetElasticMapReduceUpdateStudioSessionMappingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ElasticMapReduce.UpdateStudioSessionMapping'),
  }),
  json: UpdateStudioSessionMappingInputSchema,
})
