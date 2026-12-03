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

export const XmlStringMaxLen256Schema = Type.String({
  ref: 'XmlStringMaxLen256',
  minLength: 0,
  maxLength: 256,
})

export type XmlStringMaxLen256 = Static<typeof XmlStringMaxLen256Schema>

export const InstanceFleetIdSchema = Type.String({ ref: 'InstanceFleetId' })

export type InstanceFleetId = Static<typeof InstanceFleetIdSchema>

export const ArnTypeSchema = Type.String({ ref: 'ArnType', minLength: 20, maxLength: 2048 })

export type ArnType = Static<typeof ArnTypeSchema>

export const AddInstanceFleetOutputSchema = Type.Object(
  {
    ClusterId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The unique identifier of the cluster.' }),
      ]),
    ),
    InstanceFleetId: Type.Optional(
      Type.Intersect([
        InstanceFleetIdSchema,
        Type.Any({ description: 'The unique identifier of the instance fleet.' }),
      ]),
    ),
    ClusterArn: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({ description: 'The Amazon Resource Name of the cluster.' }),
      ]),
    ),
  },
  { ref: 'AddInstanceFleetOutput' },
)

export type AddInstanceFleetOutput = Static<typeof AddInstanceFleetOutputSchema>

export const InstanceFleetTypeSchema = Type.Union(
  [Type.Literal('MASTER'), Type.Literal('CORE'), Type.Literal('TASK')],
  { ref: 'InstanceFleetType' },
)

export type InstanceFleetType = Static<typeof InstanceFleetTypeSchema>

export const WholeNumberSchema = Type.Integer({ ref: 'WholeNumber', minimum: 0 })

export type WholeNumber = Static<typeof WholeNumberSchema>

export const InstanceTypeSchema = Type.String({ ref: 'InstanceType', minLength: 1, maxLength: 256 })

export type InstanceType = Static<typeof InstanceTypeSchema>

export const NonNegativeDoubleSchema = Type.Number({ ref: 'NonNegativeDouble', minimum: 0 })

export type NonNegativeDouble = Static<typeof NonNegativeDoubleSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const ThroughputValSchema = Type.Integer({ ref: 'ThroughputVal', minimum: 0 })

export type ThroughputVal = Static<typeof ThroughputValSchema>

export const VolumeSpecificationSchema = Type.Object(
  {
    VolumeType: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The volume type. Volume types supported are gp3, gp2, io1, st1, sc1, and standard.',
      }),
    ]),
    Iops: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The number of I/O operations per second (IOPS) that the volume supports.',
        }),
      ]),
    ),
    SizeInGB: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The volume size, in gibibytes (GiB). This can be a number from 1 - 1024. If the volume type is EBS-optimized, the minimum value is 10.',
      }),
    ]),
    Throughput: Type.Optional(
      Type.Intersect([
        ThroughputValSchema,
        Type.Any({
          description:
            'The throughput, in mebibyte per second (MiB/s). This optional parameter can be a number from 125 - 1000 and is valid only for gp3 volumes.',
        }),
      ]),
    ),
  },
  {
    ref: 'VolumeSpecification',
    description:
      'EBS volume specifications such as volume type, IOPS, size (GiB) and throughput (MiB/s) that are requested for the EBS volume attached to an EC2 instance in the cluster.',
  },
)

export type VolumeSpecification = Static<typeof VolumeSpecificationSchema>

export const EbsBlockDeviceConfigSchema = Type.Object(
  {
    VolumeSpecification: Type.Intersect([
      VolumeSpecificationSchema,
      Type.Any({
        description:
          'EBS volume specifications such as volume type, IOPS, size (GiB) and throughput (MiB/s) that are requested for the EBS volume attached to an EC2 instance in the cluster.',
      }),
    ]),
    VolumesPerInstance: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Number of EBS volumes with a specific volume configuration that are associated with every instance in the instance group',
        }),
      ]),
    ),
  },
  {
    ref: 'EbsBlockDeviceConfig',
    description:
      'Configuration of requested EBS block device associated with the instance group with count of volumes that are associated to every instance.',
  },
)

export type EbsBlockDeviceConfig = Static<typeof EbsBlockDeviceConfigSchema>

export const EbsBlockDeviceConfigListSchema = Type.Array(EbsBlockDeviceConfigSchema, {
  ref: 'EbsBlockDeviceConfigList',
})

export type EbsBlockDeviceConfigList = Static<typeof EbsBlockDeviceConfigListSchema>

export const BooleanObjectSchema = Type.Boolean({ ref: 'BooleanObject' })

export type BooleanObject = Static<typeof BooleanObjectSchema>

export const EbsConfigurationSchema = Type.Object(
  {
    EbsBlockDeviceConfigs: Type.Optional(
      Type.Intersect([
        EbsBlockDeviceConfigListSchema,
        Type.Any({
          description:
            'An array of Amazon EBS volume specifications attached to a cluster instance.',
        }),
      ]),
    ),
    EbsOptimized: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({ description: 'Indicates whether an Amazon EBS volume is EBS-optimized.' }),
      ]),
    ),
  },
  { ref: 'EbsConfiguration', description: 'The Amazon EBS configuration of a cluster instance.' },
)

export type EbsConfiguration = Static<typeof EbsConfigurationSchema>

export const StringMapSchema = Type.Record(Type.String(), StringSchema, { ref: 'StringMap' })

export type StringMap = Static<typeof StringMapSchema>

export const ConfigurationListSchema = Type.Cyclic(
  {
    ConfigurationSchema: Type.Object(
      {
        Classification: Type.Optional(
          Type.Intersect([
            StringSchema,
            Type.Any({ description: 'The classification within a configuration.' }),
          ]),
        ),
        Configurations: Type.Optional(
          Type.Intersect([
            Type.Ref('ConfigurationListSchema'),
            Type.Any({
              description:
                'A list of additional configurations to apply within a configuration object.',
            }),
          ]),
        ),
        Properties: Type.Optional(
          Type.Intersect([
            StringMapSchema,
            Type.Any({
              description: 'A set of properties specified within a configuration classification.',
            }),
          ]),
        ),
      },
      {
        description:
          '<note> <p>Amazon EMR releases 4.x or later.</p> </note> <p>An optional configuration specification to be used when provisioning cluster instances, which can include configurations for applications and software bundled with Amazon EMR. A configuration consists of a classification, properties, and optional nested configurations. A classification refers to an application-specific configuration file. Properties are the settings you want to change in that file. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-configure-apps.html">Configuring Applications</a>.</p>',
      },
    ),
    ConfigurationListSchema: Type.Array(Type.Ref('ConfigurationSchema')),
  },
  'ConfigurationListSchema',
  { ref: 'ConfigurationList' },
)

export type ConfigurationList = Static<typeof ConfigurationListSchema>

export const ConfigurationSchema = Type.Cyclic(
  {
    ConfigurationListSchema: Type.Array(Type.Ref('ConfigurationSchema')),
    ConfigurationSchema: Type.Object(
      {
        Classification: Type.Optional(
          Type.Intersect([
            StringSchema,
            Type.Any({ description: 'The classification within a configuration.' }),
          ]),
        ),
        Configurations: Type.Optional(
          Type.Intersect([
            Type.Ref('ConfigurationListSchema'),
            Type.Any({
              description:
                'A list of additional configurations to apply within a configuration object.',
            }),
          ]),
        ),
        Properties: Type.Optional(
          Type.Intersect([
            StringMapSchema,
            Type.Any({
              description: 'A set of properties specified within a configuration classification.',
            }),
          ]),
        ),
      },
      {
        description:
          '<note> <p>Amazon EMR releases 4.x or later.</p> </note> <p>An optional configuration specification to be used when provisioning cluster instances, which can include configurations for applications and software bundled with Amazon EMR. A configuration consists of a classification, properties, and optional nested configurations. A classification refers to an application-specific configuration file. Properties are the settings you want to change in that file. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-configure-apps.html">Configuring Applications</a>.</p>',
      },
    ),
  },
  'ConfigurationSchema',
  { ref: 'Configuration' },
)

export type Configuration = Static<typeof ConfigurationSchema>

export const InstanceTypeConfigSchema = Type.Object(
  {
    InstanceType: Type.Intersect([
      InstanceTypeSchema,
      Type.Any({ description: 'An EC2 instance type, such as <code>m3.xlarge</code>. ' }),
    ]),
    WeightedCapacity: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            'The number of units that a provisioned instance of this type provides toward fulfilling the target capacities defined in <a>InstanceFleetConfig</a>. This value is 1 for a master instance fleet, and must be 1 or greater for core and task instance fleets. Defaults to 1 if not specified. ',
        }),
      ]),
    ),
    BidPrice: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The bid price for each EC2 Spot Instance type as defined by <code>InstanceType</code>. Expressed in USD. If neither <code>BidPrice</code> nor <code>BidPriceAsPercentageOfOnDemandPrice</code> is provided, <code>BidPriceAsPercentageOfOnDemandPrice</code> defaults to 100%. ',
        }),
      ]),
    ),
    BidPriceAsPercentageOfOnDemandPrice: Type.Optional(
      Type.Intersect([
        NonNegativeDoubleSchema,
        Type.Any({
          description:
            'The bid price, as a percentage of On-Demand price, for each EC2 Spot Instance as defined by <code>InstanceType</code>. Expressed as a number (for example, 20 specifies 20%). If neither <code>BidPrice</code> nor <code>BidPriceAsPercentageOfOnDemandPrice</code> is provided, <code>BidPriceAsPercentageOfOnDemandPrice</code> defaults to 100%.',
        }),
      ]),
    ),
    EbsConfiguration: Type.Optional(
      Type.Intersect([
        EbsConfigurationSchema,
        Type.Any({
          description:
            'The configuration of Amazon Elastic Block Store (Amazon EBS) attached to each instance as defined by <code>InstanceType</code>. ',
        }),
      ]),
    ),
    Configurations: Type.Optional(
      Type.Intersect([
        ConfigurationListSchema,
        Type.Any({
          description:
            'A configuration classification that applies when provisioning cluster instances, which can include configurations for applications and software that run on the cluster.',
        }),
      ]),
    ),
    CustomAmiId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The custom AMI ID to use for the instance type.' }),
      ]),
    ),
  },
  {
    ref: 'InstanceTypeConfig',
    description:
      '<p>An instance type configuration for each instance type in an instance fleet, which determines the EC2 instances Amazon EMR attempts to provision to fulfill On-Demand and Spot target capacities. When you use an allocation strategy, you can include a maximum of 30 instance type configurations for a fleet. For more information about how to use an allocation strategy, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-instance-fleet.html">Configure Instance Fleets</a>. Without an allocation strategy, you may specify a maximum of five instance type configurations for a fleet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  },
)

export type InstanceTypeConfig = Static<typeof InstanceTypeConfigSchema>

export const InstanceTypeConfigListSchema = Type.Array(InstanceTypeConfigSchema, {
  ref: 'InstanceTypeConfigList',
})

export type InstanceTypeConfigList = Static<typeof InstanceTypeConfigListSchema>

export const SpotProvisioningTimeoutActionSchema = Type.Union(
  [Type.Literal('SWITCH_TO_ON_DEMAND'), Type.Literal('TERMINATE_CLUSTER')],
  { ref: 'SpotProvisioningTimeoutAction' },
)

export type SpotProvisioningTimeoutAction = Static<typeof SpotProvisioningTimeoutActionSchema>

export const SpotProvisioningAllocationStrategySchema = Type.Literal('capacity-optimized', {
  ref: 'SpotProvisioningAllocationStrategy',
})

export type SpotProvisioningAllocationStrategy = Static<
  typeof SpotProvisioningAllocationStrategySchema
>

export const SpotProvisioningSpecificationSchema = Type.Object(
  {
    TimeoutDurationMinutes: Type.Intersect([
      WholeNumberSchema,
      Type.Any({
        description:
          'The Spot provisioning timeout period in minutes. If Spot Instances are not provisioned within this time period, the <code>TimeOutAction</code> is taken. Minimum value is 5 and maximum value is 1440. The timeout applies only during initial provisioning, when the cluster is first created.',
      }),
    ]),
    TimeoutAction: Type.Intersect([
      SpotProvisioningTimeoutActionSchema,
      Type.Any({
        description:
          'The action to take when <code>TargetSpotCapacity</code> has not been fulfilled when the <code>TimeoutDurationMinutes</code> has expired; that is, when all Spot Instances could not be provisioned within the Spot provisioning timeout. Valid values are <code>TERMINATE_CLUSTER</code> and <code>SWITCH_TO_ON_DEMAND</code>. SWITCH_TO_ON_DEMAND specifies that if no Spot Instances are available, On-Demand Instances should be provisioned to fulfill any remaining Spot capacity.',
      }),
    ]),
    BlockDurationMinutes: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            '<p>The defined duration for Spot Instances (also known as Spot blocks) in minutes. When specified, the Spot Instance does not terminate before the defined duration expires, and defined duration pricing for Spot Instances applies. Valid values are 60, 120, 180, 240, 300, or 360. The duration period starts as soon as a Spot Instance receives its instance ID. At the end of the duration, Amazon EC2 marks the Spot Instance for termination and provides a Spot Instance termination notice, which gives the instance a two-minute warning before it terminates. </p> <note> <p>Spot Instances with a defined duration (also known as Spot blocks) are no longer available to new customers from July 1, 2021. For customers who have previously used the feature, we will continue to support Spot Instances with a defined duration until December 31, 2022. </p> </note>',
        }),
      ]),
    ),
    AllocationStrategy: Type.Optional(
      Type.Intersect([
        SpotProvisioningAllocationStrategySchema,
        Type.Any({
          description:
            ' Specifies the strategy to use in launching Spot Instance fleets. Currently, the only option is capacity-optimized (the default), which launches instances from Spot Instance pools with optimal capacity for the number of instances that are launching. ',
        }),
      ]),
    ),
  },
  {
    ref: 'SpotProvisioningSpecification',
    description:
      '<p>The launch specification for Spot Instances in the instance fleet, which determines the defined duration, provisioning timeout behavior, and allocation strategy.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions. Spot Instance allocation strategy is available in Amazon EMR version 5.12.1 and later.</p> </note> <note> <p>Spot Instances with a defined duration (also known as Spot blocks) are no longer available to new customers from July 1, 2021. For customers who have previously used the feature, we will continue to support Spot Instances with a defined duration until December 31, 2022. </p> </note>',
  },
)

export type SpotProvisioningSpecification = Static<typeof SpotProvisioningSpecificationSchema>

export const OnDemandProvisioningAllocationStrategySchema = Type.Literal('lowest-price', {
  ref: 'OnDemandProvisioningAllocationStrategy',
})

export type OnDemandProvisioningAllocationStrategy = Static<
  typeof OnDemandProvisioningAllocationStrategySchema
>

export const OnDemandCapacityReservationUsageStrategySchema = Type.Literal(
  'use-capacity-reservations-first',
  { ref: 'OnDemandCapacityReservationUsageStrategy' },
)

export type OnDemandCapacityReservationUsageStrategy = Static<
  typeof OnDemandCapacityReservationUsageStrategySchema
>

export const OnDemandCapacityReservationPreferenceSchema = Type.Union(
  [Type.Literal('open'), Type.Literal('none')],
  { ref: 'OnDemandCapacityReservationPreference' },
)

export type OnDemandCapacityReservationPreference = Static<
  typeof OnDemandCapacityReservationPreferenceSchema
>

export const OnDemandCapacityReservationOptionsSchema = Type.Object(
  {
    UsageStrategy: Type.Optional(
      Type.Intersect([
        OnDemandCapacityReservationUsageStrategySchema,
        Type.Any({
          description:
            '<p>Indicates whether to use unused Capacity Reservations for fulfilling On-Demand capacity.</p> <p>If you specify <code>use-capacity-reservations-first</code>, the fleet uses unused Capacity Reservations to fulfill On-Demand capacity up to the target On-Demand capacity. If multiple instance pools have unused Capacity Reservations, the On-Demand allocation strategy (<code>lowest-price</code>) is applied. If the number of unused Capacity Reservations is less than the On-Demand target capacity, the remaining On-Demand target capacity is launched according to the On-Demand allocation strategy (<code>lowest-price</code>).</p> <p>If you do not specify a value, the fleet fulfills the On-Demand capacity according to the chosen On-Demand allocation strategy.</p>',
        }),
      ]),
    ),
    CapacityReservationPreference: Type.Optional(
      Type.Intersect([
        OnDemandCapacityReservationPreferenceSchema,
        Type.Any({
          description:
            "<p>Indicates the instance's Capacity Reservation preferences. Possible preferences include:</p> <ul> <li> <p> <code>open</code> - The instance can run in any open Capacity Reservation that has matching attributes (instance type, platform, Availability Zone).</p> </li> <li> <p> <code>none</code> - The instance avoids running in a Capacity Reservation even if one is available. The instance runs as an On-Demand Instance.</p> </li> </ul>",
        }),
      ]),
    ),
    CapacityReservationResourceGroupArn: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The ARN of the Capacity Reservation resource group in which to run the instance.',
        }),
      ]),
    ),
  },
  {
    ref: 'OnDemandCapacityReservationOptions',
    description:
      'Describes the strategy for using unused Capacity Reservations for fulfilling On-Demand capacity.',
  },
)

export type OnDemandCapacityReservationOptions = Static<
  typeof OnDemandCapacityReservationOptionsSchema
>

export const OnDemandProvisioningSpecificationSchema = Type.Object(
  {
    AllocationStrategy: Type.Intersect([
      OnDemandProvisioningAllocationStrategySchema,
      Type.Any({
        description:
          'Specifies the strategy to use in launching On-Demand instance fleets. Currently, the only option is <code>lowest-price</code> (the default), which launches the lowest price first.',
      }),
    ]),
    CapacityReservationOptions: Type.Optional(
      Type.Intersect([
        OnDemandCapacityReservationOptionsSchema,
        Type.Any({
          description:
            'The launch specification for On-Demand instances in the instance fleet, which determines the allocation strategy.',
        }),
      ]),
    ),
  },
  {
    ref: 'OnDemandProvisioningSpecification',
    description:
      '<p> The launch specification for On-Demand Instances in the instance fleet, which determines the allocation strategy. </p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions. On-Demand Instances allocation strategy is available in Amazon EMR version 5.12.1 and later.</p> </note>',
  },
)

export type OnDemandProvisioningSpecification = Static<
  typeof OnDemandProvisioningSpecificationSchema
>

export const InstanceFleetProvisioningSpecificationsSchema = Type.Object(
  {
    SpotSpecification: Type.Optional(
      Type.Intersect([
        SpotProvisioningSpecificationSchema,
        Type.Any({
          description:
            'The launch specification for Spot instances in the fleet, which determines the defined duration, provisioning timeout behavior, and allocation strategy.',
        }),
      ]),
    ),
    OnDemandSpecification: Type.Optional(
      Type.Intersect([
        OnDemandProvisioningSpecificationSchema,
        Type.Any({
          description:
            '<p> The launch specification for On-Demand Instances in the instance fleet, which determines the allocation strategy. </p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions. On-Demand Instances allocation strategy is available in Amazon EMR version 5.12.1 and later.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceFleetProvisioningSpecifications',
    description:
      '<p>The launch specification for Spot Instances in the fleet, which determines the defined duration, provisioning timeout behavior, and allocation strategy.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions. On-Demand and Spot instance allocation strategies are available in Amazon EMR version 5.12.1 and later.</p> </note>',
  },
)

export type InstanceFleetProvisioningSpecifications = Static<
  typeof InstanceFleetProvisioningSpecificationsSchema
>

export const SpotResizingSpecificationSchema = Type.Object(
  {
    TimeoutDurationMinutes: Type.Intersect([
      WholeNumberSchema,
      Type.Any({
        description:
          'Spot resize timeout in minutes. If Spot Instances are not provisioned within this time, the resize workflow will stop provisioning of Spot instances. Minimum value is 5 minutes and maximum value is 10,080 minutes (7 days). The timeout applies to all resize workflows on the Instance Fleet. The resize could be triggered by Amazon EMR Managed Scaling or by the customer (via Amazon EMR Console, Amazon EMR CLI modify-instance-fleet or Amazon EMR SDK ModifyInstanceFleet API) or by Amazon EMR due to Amazon EC2 Spot Reclamation.',
      }),
    ]),
  },
  {
    ref: 'SpotResizingSpecification',
    description:
      'The resize specification for Spot Instances in the instance fleet, which contains the resize timeout period. ',
  },
)

export type SpotResizingSpecification = Static<typeof SpotResizingSpecificationSchema>

export const OnDemandResizingSpecificationSchema = Type.Object(
  {
    TimeoutDurationMinutes: Type.Intersect([
      WholeNumberSchema,
      Type.Any({
        description:
          'On-Demand resize timeout in minutes. If On-Demand Instances are not provisioned within this time, the resize workflow stops. The minimum value is 5 minutes, and the maximum value is 10,080 minutes (7 days). The timeout applies to all resize workflows on the Instance Fleet. The resize could be triggered by Amazon EMR Managed Scaling or by the customer (via Amazon EMR Console, Amazon EMR CLI modify-instance-fleet or Amazon EMR SDK ModifyInstanceFleet API) or by Amazon EMR due to Amazon EC2 Spot Reclamation.',
      }),
    ]),
  },
  {
    ref: 'OnDemandResizingSpecification',
    description:
      'The resize specification for On-Demand Instances in the instance fleet, which contains the resize timeout period. ',
  },
)

export type OnDemandResizingSpecification = Static<typeof OnDemandResizingSpecificationSchema>

export const InstanceFleetResizingSpecificationsSchema = Type.Object(
  {
    SpotResizeSpecification: Type.Optional(
      Type.Intersect([
        SpotResizingSpecificationSchema,
        Type.Any({
          description:
            'The resize specification for Spot Instances in the instance fleet, which contains the resize timeout period. ',
        }),
      ]),
    ),
    OnDemandResizeSpecification: Type.Optional(
      Type.Intersect([
        OnDemandResizingSpecificationSchema,
        Type.Any({
          description:
            'The resize specification for On-Demand Instances in the instance fleet, which contains the resize timeout period. ',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceFleetResizingSpecifications',
    description: 'The resize specification for On-Demand and Spot Instances in the fleet.',
  },
)

export type InstanceFleetResizingSpecifications = Static<
  typeof InstanceFleetResizingSpecificationsSchema
>

export const InstanceFleetConfigSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The friendly name of the instance fleet.' }),
      ]),
    ),
    InstanceFleetType: Type.Intersect([
      InstanceFleetTypeSchema,
      Type.Any({
        description:
          'The node type that the instance fleet hosts. Valid values are MASTER, CORE, and TASK.',
      }),
    ]),
    TargetOnDemandCapacity: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            '<p>The target capacity of On-Demand units for the instance fleet, which determines how many On-Demand Instances to provision. When the instance fleet launches, Amazon EMR tries to provision On-Demand Instances as specified by <a>InstanceTypeConfig</a>. Each instance configuration has a specified <code>WeightedCapacity</code>. When an On-Demand Instance is provisioned, the <code>WeightedCapacity</code> units count toward the target capacity. Amazon EMR provisions instances until the target capacity is totally fulfilled, even if this results in an overage. For example, if there are 2 units remaining to fulfill capacity, and Amazon EMR can only provision an instance with a <code>WeightedCapacity</code> of 5 units, the instance is provisioned, and the target capacity is exceeded by 3 units.</p> <note> <p>If not specified or set to 0, only Spot Instances are provisioned for the instance fleet using <code>TargetSpotCapacity</code>. At least one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> should be greater than 0. For a master instance fleet, only one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> can be specified, and its value must be 1.</p> </note>',
        }),
      ]),
    ),
    TargetSpotCapacity: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            '<p>The target capacity of Spot units for the instance fleet, which determines how many Spot Instances to provision. When the instance fleet launches, Amazon EMR tries to provision Spot Instances as specified by <a>InstanceTypeConfig</a>. Each instance configuration has a specified <code>WeightedCapacity</code>. When a Spot Instance is provisioned, the <code>WeightedCapacity</code> units count toward the target capacity. Amazon EMR provisions instances until the target capacity is totally fulfilled, even if this results in an overage. For example, if there are 2 units remaining to fulfill capacity, and Amazon EMR can only provision an instance with a <code>WeightedCapacity</code> of 5 units, the instance is provisioned, and the target capacity is exceeded by 3 units.</p> <note> <p>If not specified or set to 0, only On-Demand Instances are provisioned for the instance fleet. At least one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> should be greater than 0. For a master instance fleet, only one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> can be specified, and its value must be 1.</p> </note>',
        }),
      ]),
    ),
    InstanceTypeConfigs: Type.Optional(
      Type.Intersect([
        InstanceTypeConfigListSchema,
        Type.Any({
          description:
            'The instance type configurations that define the EC2 instances in the instance fleet.',
        }),
      ]),
    ),
    LaunchSpecifications: Type.Optional(
      Type.Intersect([
        InstanceFleetProvisioningSpecificationsSchema,
        Type.Any({ description: 'The launch specification for the instance fleet.' }),
      ]),
    ),
    ResizeSpecifications: Type.Optional(
      Type.Intersect([
        InstanceFleetResizingSpecificationsSchema,
        Type.Any({ description: 'The resize specification for the instance fleet.' }),
      ]),
    ),
  },
  {
    ref: 'InstanceFleetConfig',
    description:
      '<p>The configuration that defines an instance fleet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  },
)

export type InstanceFleetConfig = Static<typeof InstanceFleetConfigSchema>

export const AddInstanceFleetInputSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({ description: 'The unique identifier of the cluster.' }),
    ]),
    InstanceFleet: Type.Intersect([
      InstanceFleetConfigSchema,
      Type.Any({ description: 'Specifies the configuration of the instance fleet.' }),
    ]),
  },
  { ref: 'AddInstanceFleetInput' },
)

export type AddInstanceFleetInput = Static<typeof AddInstanceFleetInputSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const InstanceGroupIdsListSchema = Type.Array(XmlStringMaxLen256Schema, {
  ref: 'InstanceGroupIdsList',
})

export type InstanceGroupIdsList = Static<typeof InstanceGroupIdsListSchema>

export const AddInstanceGroupsOutputSchema = Type.Object(
  {
    JobFlowId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The job flow ID in which the instance groups are added.' }),
      ]),
    ),
    InstanceGroupIds: Type.Optional(
      Type.Intersect([
        InstanceGroupIdsListSchema,
        Type.Any({ description: 'Instance group IDs of the newly created instance groups.' }),
      ]),
    ),
    ClusterArn: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({ description: 'The Amazon Resource Name of the cluster.' }),
      ]),
    ),
  },
  { ref: 'AddInstanceGroupsOutput', description: 'Output from an AddInstanceGroups call.' },
)

export type AddInstanceGroupsOutput = Static<typeof AddInstanceGroupsOutputSchema>

export const MarketTypeSchema = Type.Union([Type.Literal('ON_DEMAND'), Type.Literal('SPOT')], {
  ref: 'MarketType',
})

export type MarketType = Static<typeof MarketTypeSchema>

export const InstanceRoleTypeSchema = Type.Union(
  [Type.Literal('MASTER'), Type.Literal('CORE'), Type.Literal('TASK')],
  { ref: 'InstanceRoleType' },
)

export type InstanceRoleType = Static<typeof InstanceRoleTypeSchema>

export const ScalingConstraintsSchema = Type.Object(
  {
    MinCapacity: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The lower boundary of EC2 instances in an instance group below which scaling activities are not allowed to shrink. Scale-in activities will not terminate instances below this boundary.',
      }),
    ]),
    MaxCapacity: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The upper boundary of EC2 instances in an instance group beyond which scaling activities are not allowed to grow. Scale-out activities will not add instances beyond this boundary.',
      }),
    ]),
  },
  {
    ref: 'ScalingConstraints',
    description:
      'The upper and lower EC2 instance limits for an automatic scaling policy. Automatic scaling activities triggered by automatic scaling rules will not cause an instance group to grow above or below these limits.',
  },
)

export type ScalingConstraints = Static<typeof ScalingConstraintsSchema>

export const AdjustmentTypeSchema = Type.Union(
  [
    Type.Literal('CHANGE_IN_CAPACITY'),
    Type.Literal('PERCENT_CHANGE_IN_CAPACITY'),
    Type.Literal('EXACT_CAPACITY'),
  ],
  { ref: 'AdjustmentType' },
)

export type AdjustmentType = Static<typeof AdjustmentTypeSchema>

export const SimpleScalingPolicyConfigurationSchema = Type.Object(
  {
    AdjustmentType: Type.Optional(
      Type.Intersect([
        AdjustmentTypeSchema,
        Type.Any({
          description:
            'The way in which EC2 instances are added (if <code>ScalingAdjustment</code> is a positive number) or terminated (if <code>ScalingAdjustment</code> is a negative number) each time the scaling activity is triggered. <code>CHANGE_IN_CAPACITY</code> is the default. <code>CHANGE_IN_CAPACITY</code> indicates that the EC2 instance count increments or decrements by <code>ScalingAdjustment</code>, which should be expressed as an integer. <code>PERCENT_CHANGE_IN_CAPACITY</code> indicates the instance count increments or decrements by the percentage specified by <code>ScalingAdjustment</code>, which should be expressed as an integer. For example, 20 indicates an increase in 20% increments of cluster capacity. <code>EXACT_CAPACITY</code> indicates the scaling activity results in an instance group with the number of EC2 instances specified by <code>ScalingAdjustment</code>, which should be expressed as a positive integer.',
        }),
      ]),
    ),
    ScalingAdjustment: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          "The amount by which to scale in or scale out, based on the specified <code>AdjustmentType</code>. A positive value adds to the instance group's EC2 instance count while a negative number removes instances. If <code>AdjustmentType</code> is set to <code>EXACT_CAPACITY</code>, the number should only be a positive integer. If <code>AdjustmentType</code> is set to <code>PERCENT_CHANGE_IN_CAPACITY</code>, the value should express the percentage as an integer. For example, -20 indicates a decrease in 20% increments of cluster capacity.",
      }),
    ]),
    CoolDown: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The amount of time, in seconds, after a scaling activity completes before any further trigger-related scaling activities can start. The default value is 0.',
        }),
      ]),
    ),
  },
  {
    ref: 'SimpleScalingPolicyConfiguration',
    description:
      'An automatic scaling configuration, which describes how the policy adds or removes instances, the cooldown period, and the number of EC2 instances that will be added each time the CloudWatch metric alarm condition is satisfied.',
  },
)

export type SimpleScalingPolicyConfiguration = Static<typeof SimpleScalingPolicyConfigurationSchema>

export const ScalingActionSchema = Type.Object(
  {
    Market: Type.Optional(
      Type.Intersect([
        MarketTypeSchema,
        Type.Any({
          description:
            'Not available for instance groups. Instance groups use the market type specified for the group.',
        }),
      ]),
    ),
    SimpleScalingPolicyConfiguration: Type.Intersect([
      SimpleScalingPolicyConfigurationSchema,
      Type.Any({
        description:
          'The type of adjustment the automatic scaling activity makes when triggered, and the periodicity of the adjustment.',
      }),
    ]),
  },
  {
    ref: 'ScalingAction',
    description:
      'The type of adjustment the automatic scaling activity makes when triggered, and the periodicity of the adjustment.',
  },
)

export type ScalingAction = Static<typeof ScalingActionSchema>

export const ComparisonOperatorSchema = Type.Union(
  [
    Type.Literal('GREATER_THAN_OR_EQUAL'),
    Type.Literal('GREATER_THAN'),
    Type.Literal('LESS_THAN'),
    Type.Literal('LESS_THAN_OR_EQUAL'),
  ],
  { ref: 'ComparisonOperator' },
)

export type ComparisonOperator = Static<typeof ComparisonOperatorSchema>

export const StatisticSchema = Type.Union(
  [
    Type.Literal('SAMPLE_COUNT'),
    Type.Literal('AVERAGE'),
    Type.Literal('SUM'),
    Type.Literal('MINIMUM'),
    Type.Literal('MAXIMUM'),
  ],
  { ref: 'Statistic' },
)

export type Statistic = Static<typeof StatisticSchema>

export const UnitSchema = Type.Union(
  [
    Type.Literal('NONE'),
    Type.Literal('SECONDS'),
    Type.Literal('MICRO_SECONDS'),
    Type.Literal('MILLI_SECONDS'),
    Type.Literal('BYTES'),
    Type.Literal('KILO_BYTES'),
    Type.Literal('MEGA_BYTES'),
    Type.Literal('GIGA_BYTES'),
    Type.Literal('TERA_BYTES'),
    Type.Literal('BITS'),
    Type.Literal('KILO_BITS'),
    Type.Literal('MEGA_BITS'),
    Type.Literal('GIGA_BITS'),
    Type.Literal('TERA_BITS'),
    Type.Literal('PERCENT'),
    Type.Literal('COUNT'),
    Type.Literal('BYTES_PER_SECOND'),
    Type.Literal('KILO_BYTES_PER_SECOND'),
    Type.Literal('MEGA_BYTES_PER_SECOND'),
    Type.Literal('GIGA_BYTES_PER_SECOND'),
    Type.Literal('TERA_BYTES_PER_SECOND'),
    Type.Literal('BITS_PER_SECOND'),
    Type.Literal('KILO_BITS_PER_SECOND'),
    Type.Literal('MEGA_BITS_PER_SECOND'),
    Type.Literal('GIGA_BITS_PER_SECOND'),
    Type.Literal('TERA_BITS_PER_SECOND'),
    Type.Literal('COUNT_PER_SECOND'),
  ],
  { ref: 'Unit' },
)

export type Unit = Static<typeof UnitSchema>

export const MetricDimensionSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The dimension name.' })]),
    ),
    Value: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The dimension value.' })]),
    ),
  },
  {
    ref: 'MetricDimension',
    description:
      'A CloudWatch dimension, which is specified using a <code>Key</code> (known as a <code>Name</code> in CloudWatch), <code>Value</code> pair. By default, Amazon EMR uses one dimension whose <code>Key</code> is <code>JobFlowID</code> and <code>Value</code> is a variable representing the cluster ID, which is <code>${emr.clusterId}</code>. This enables the rule to bootstrap when the cluster ID becomes available.',
  },
)

export type MetricDimension = Static<typeof MetricDimensionSchema>

export const MetricDimensionListSchema = Type.Array(MetricDimensionSchema, {
  ref: 'MetricDimensionList',
})

export type MetricDimensionList = Static<typeof MetricDimensionListSchema>

export const CloudWatchAlarmDefinitionSchema = Type.Object(
  {
    ComparisonOperator: Type.Intersect([
      ComparisonOperatorSchema,
      Type.Any({
        description:
          'Determines how the metric specified by <code>MetricName</code> is compared to the value specified by <code>Threshold</code>.',
      }),
    ]),
    EvaluationPeriods: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of periods, in five-minute increments, during which the alarm condition must exist before the alarm triggers automatic scaling activity. The default value is <code>1</code>.',
        }),
      ]),
    ),
    MetricName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the CloudWatch metric that is watched to determine an alarm condition.',
      }),
    ]),
    Namespace: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The namespace for the CloudWatch metric. The default is <code>AWS/ElasticMapReduce</code>.',
        }),
      ]),
    ),
    Period: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The period, in seconds, over which the statistic is applied. EMR CloudWatch metrics are emitted every five minutes (300 seconds), so if an EMR CloudWatch metric is specified, specify <code>300</code>.',
      }),
    ]),
    Statistic: Type.Optional(
      Type.Intersect([
        StatisticSchema,
        Type.Any({
          description:
            'The statistic to apply to the metric associated with the alarm. The default is <code>AVERAGE</code>.',
        }),
      ]),
    ),
    Threshold: Type.Intersect([
      NonNegativeDoubleSchema,
      Type.Any({ description: 'The value against which the specified statistic is compared.' }),
    ]),
    Unit: Type.Optional(
      Type.Intersect([
        UnitSchema,
        Type.Any({
          description:
            'The unit of measure associated with the CloudWatch metric being watched. The value specified for <code>Unit</code> must correspond to the units specified in the CloudWatch metric.',
        }),
      ]),
    ),
    Dimensions: Type.Optional(
      Type.Intersect([
        MetricDimensionListSchema,
        Type.Any({ description: 'A CloudWatch metric dimension.' }),
      ]),
    ),
  },
  {
    ref: 'CloudWatchAlarmDefinition',
    description:
      'The definition of a CloudWatch metric alarm, which determines when an automatic scaling activity is triggered. When the defined alarm conditions are satisfied, scaling activity begins.',
  },
)

export type CloudWatchAlarmDefinition = Static<typeof CloudWatchAlarmDefinitionSchema>

export const ScalingTriggerSchema = Type.Object(
  {
    CloudWatchAlarmDefinition: Type.Intersect([
      CloudWatchAlarmDefinitionSchema,
      Type.Any({
        description:
          'The definition of a CloudWatch metric alarm. When the defined alarm conditions are met along with other trigger parameters, scaling activity begins.',
      }),
    ]),
  },
  {
    ref: 'ScalingTrigger',
    description: 'The conditions that trigger an automatic scaling activity.',
  },
)

export type ScalingTrigger = Static<typeof ScalingTriggerSchema>

export const ScalingRuleSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name used to identify an automatic scaling rule. Rule names must be unique within a scaling policy.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A friendly, more verbose description of the automatic scaling rule.',
        }),
      ]),
    ),
    Action: Type.Intersect([
      ScalingActionSchema,
      Type.Any({ description: 'The conditions that trigger an automatic scaling activity.' }),
    ]),
    Trigger: Type.Intersect([
      ScalingTriggerSchema,
      Type.Any({
        description:
          'The CloudWatch alarm definition that determines when automatic scaling activity is triggered.',
      }),
    ]),
  },
  {
    ref: 'ScalingRule',
    description:
      'A scale-in or scale-out rule that defines scaling activity, including the CloudWatch metric alarm that triggers activity, how EC2 instances are added or removed, and the periodicity of adjustments. The automatic scaling policy for an instance group can comprise one or more automatic scaling rules.',
  },
)

export type ScalingRule = Static<typeof ScalingRuleSchema>

export const ScalingRuleListSchema = Type.Array(ScalingRuleSchema, { ref: 'ScalingRuleList' })

export type ScalingRuleList = Static<typeof ScalingRuleListSchema>

export const AutoScalingPolicySchema = Type.Object(
  {
    Constraints: Type.Intersect([
      ScalingConstraintsSchema,
      Type.Any({
        description:
          'The upper and lower EC2 instance limits for an automatic scaling policy. Automatic scaling activity will not cause an instance group to grow above or below these limits.',
      }),
    ]),
    Rules: Type.Intersect([
      ScalingRuleListSchema,
      Type.Any({
        description: 'The scale-in and scale-out rules that comprise the automatic scaling policy.',
      }),
    ]),
  },
  {
    ref: 'AutoScalingPolicy',
    description:
      'An automatic scaling policy for a core instance group or task instance group in an Amazon EMR cluster. An automatic scaling policy defines how an instance group dynamically adds and terminates EC2 instances in response to the value of a CloudWatch metric. See <a>PutAutoScalingPolicy</a>.',
  },
)

export type AutoScalingPolicy = Static<typeof AutoScalingPolicySchema>

export const InstanceGroupConfigSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'Friendly name given to the instance group.' }),
      ]),
    ),
    Market: Type.Optional(
      Type.Intersect([
        MarketTypeSchema,
        Type.Any({
          description: 'Market type of the EC2 instances used to create a cluster node.',
        }),
      ]),
    ),
    InstanceRole: Type.Intersect([
      InstanceRoleTypeSchema,
      Type.Any({ description: 'The role of the instance group in the cluster.' }),
    ]),
    BidPrice: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'If specified, indicates that the instance group uses Spot Instances. This is the maximum price you are willing to pay for Spot Instances. Specify <code>OnDemandPrice</code> to set the amount equal to the On-Demand price, or specify an amount in USD.',
        }),
      ]),
    ),
    InstanceType: Type.Intersect([
      InstanceTypeSchema,
      Type.Any({ description: 'The EC2 instance type for all instances in the instance group.' }),
    ]),
    InstanceCount: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'Target number of instances for the instance group.' }),
    ]),
    Configurations: Type.Optional(
      Type.Intersect([
        ConfigurationListSchema,
        Type.Any({
          description:
            '<note> <p>Amazon EMR releases 4.x or later.</p> </note> <p>The list of configurations supplied for an EMR cluster instance group. You can specify a separate configuration for each instance group (master, core, and task).</p>',
        }),
      ]),
    ),
    EbsConfiguration: Type.Optional(
      Type.Intersect([
        EbsConfigurationSchema,
        Type.Any({
          description:
            'EBS configurations that will be attached to each EC2 instance in the instance group.',
        }),
      ]),
    ),
    AutoScalingPolicy: Type.Optional(
      Type.Intersect([
        AutoScalingPolicySchema,
        Type.Any({
          description:
            'An automatic scaling policy for a core instance group or task instance group in an Amazon EMR cluster. The automatic scaling policy defines how an instance group dynamically adds and terminates EC2 instances in response to the value of a CloudWatch metric. See <a>PutAutoScalingPolicy</a>.',
        }),
      ]),
    ),
    CustomAmiId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The custom AMI ID to use for the provisioned instance group.' }),
      ]),
    ),
  },
  { ref: 'InstanceGroupConfig', description: 'Configuration defining a new instance group.' },
)

export type InstanceGroupConfig = Static<typeof InstanceGroupConfigSchema>

export const InstanceGroupConfigListSchema = Type.Array(InstanceGroupConfigSchema, {
  ref: 'InstanceGroupConfigList',
})

export type InstanceGroupConfigList = Static<typeof InstanceGroupConfigListSchema>

export const AddInstanceGroupsInputSchema = Type.Object(
  {
    InstanceGroups: Type.Intersect([
      InstanceGroupConfigListSchema,
      Type.Any({ description: 'Instance groups to add.' }),
    ]),
    JobFlowId: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({ description: 'Job flow in which to add the instance groups.' }),
    ]),
  },
  { ref: 'AddInstanceGroupsInput', description: 'Input to an AddInstanceGroups call.' },
)

export type AddInstanceGroupsInput = Static<typeof AddInstanceGroupsInputSchema>

export const InternalServerErrorSchema = Type.Any({ ref: 'InternalServerError' })

export type InternalServerError = Static<typeof InternalServerErrorSchema>

export const StepIdsListSchema = Type.Array(XmlStringMaxLen256Schema, { ref: 'StepIdsList' })

export type StepIdsList = Static<typeof StepIdsListSchema>

export const AddJobFlowStepsOutputSchema = Type.Object(
  {
    StepIds: Type.Optional(
      Type.Intersect([
        StepIdsListSchema,
        Type.Any({ description: 'The identifiers of the list of steps added to the job flow.' }),
      ]),
    ),
  },
  {
    ref: 'AddJobFlowStepsOutput',
    description: ' The output for the <a>AddJobFlowSteps</a> operation. ',
  },
)

export type AddJobFlowStepsOutput = Static<typeof AddJobFlowStepsOutputSchema>

export const ActionOnFailureSchema = Type.Union(
  [
    Type.Literal('TERMINATE_JOB_FLOW'),
    Type.Literal('TERMINATE_CLUSTER'),
    Type.Literal('CANCEL_AND_WAIT'),
    Type.Literal('CONTINUE'),
  ],
  { ref: 'ActionOnFailure' },
)

export type ActionOnFailure = Static<typeof ActionOnFailureSchema>

export const XmlStringSchema = Type.String({ ref: 'XmlString', minLength: 0, maxLength: 10280 })

export type XmlString = Static<typeof XmlStringSchema>

export const KeyValueSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({ description: 'The unique identifier of a key-value pair.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({ description: 'The value part of the identified key.' }),
      ]),
    ),
  },
  { ref: 'KeyValue', description: 'A key-value pair.' },
)

export type KeyValue = Static<typeof KeyValueSchema>

export const KeyValueListSchema = Type.Array(KeyValueSchema, { ref: 'KeyValueList' })

export type KeyValueList = Static<typeof KeyValueListSchema>

export const XmlStringListSchema = Type.Array(XmlStringSchema, { ref: 'XmlStringList' })

export type XmlStringList = Static<typeof XmlStringListSchema>

export const HadoopJarStepConfigSchema = Type.Object(
  {
    Properties: Type.Optional(
      Type.Intersect([
        KeyValueListSchema,
        Type.Any({
          description:
            'A list of Java properties that are set when the step runs. You can use these properties to pass key-value pairs to your main function.',
        }),
      ]),
    ),
    Jar: Type.Intersect([
      XmlStringSchema,
      Type.Any({ description: 'A path to a JAR file run during the step.' }),
    ]),
    MainClass: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The name of the main class in the specified Java file. If not specified, the JAR file should specify a Main-Class in its manifest file.',
        }),
      ]),
    ),
    Args: Type.Optional(
      Type.Intersect([
        XmlStringListSchema,
        Type.Any({
          description:
            "A list of command line arguments passed to the JAR file's main function when executed.",
        }),
      ]),
    ),
  },
  {
    ref: 'HadoopJarStepConfig',
    description:
      'A job flow step consisting of a JAR file whose main function will be executed. The main function submits a job for Hadoop to execute and waits for the job to finish or fail.',
  },
)

export type HadoopJarStepConfig = Static<typeof HadoopJarStepConfigSchema>

export const StepConfigSchema = Type.Object(
  {
    Name: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({ description: 'The name of the step.' }),
    ]),
    ActionOnFailure: Type.Optional(
      Type.Intersect([
        ActionOnFailureSchema,
        Type.Any({
          description:
            "<p>The action to take when the step fails. Use one of the following values:</p> <ul> <li> <p> <code>TERMINATE_CLUSTER</code> - Shuts down the cluster.</p> </li> <li> <p> <code>CANCEL_AND_WAIT</code> - Cancels any pending steps and returns the cluster to the <code>WAITING</code> state.</p> </li> <li> <p> <code>CONTINUE</code> - Continues to the next step in the queue.</p> </li> <li> <p> <code>TERMINATE_JOB_FLOW</code> - Shuts down the cluster. <code>TERMINATE_JOB_FLOW</code> is provided for backward compatibility. We recommend using <code>TERMINATE_CLUSTER</code> instead.</p> </li> </ul> <p>If a cluster's <code>StepConcurrencyLevel</code> is greater than <code>1</code>, do not use <code>AddJobFlowSteps</code> to submit a step with this parameter set to <code>CANCEL_AND_WAIT</code> or <code>TERMINATE_CLUSTER</code>. The step is not submitted and the action fails with a message that the <code>ActionOnFailure</code> setting is not valid.</p> <p>If you change a cluster's <code>StepConcurrencyLevel</code> to be greater than 1 while a step is running, the <code>ActionOnFailure</code> parameter may not behave as you expect. In this case, for a step that fails with this parameter set to <code>CANCEL_AND_WAIT</code>, pending steps and the running step are not canceled; for a step that fails with this parameter set to <code>TERMINATE_CLUSTER</code>, the cluster does not terminate.</p>",
        }),
      ]),
    ),
    HadoopJarStep: Type.Intersect([
      HadoopJarStepConfigSchema,
      Type.Any({ description: 'The JAR file used for the step.' }),
    ]),
  },
  { ref: 'StepConfig', description: 'Specification for a cluster (job flow) step.' },
)

export type StepConfig = Static<typeof StepConfigSchema>

export const StepConfigListSchema = Type.Array(StepConfigSchema, { ref: 'StepConfigList' })

export type StepConfigList = Static<typeof StepConfigListSchema>

export const AddJobFlowStepsInputSchema = Type.Object(
  {
    JobFlowId: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({
        description:
          'A string that uniquely identifies the job flow. This identifier is returned by <a>RunJobFlow</a> and can also be obtained from <a>ListClusters</a>. ',
      }),
    ]),
    Steps: Type.Intersect([
      StepConfigListSchema,
      Type.Any({ description: ' A list of <a>StepConfig</a> to be executed by the job flow. ' }),
    ]),
    ExecutionRoleArn: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the runtime role for a step on the cluster. The runtime role can be a cross-account IAM role. The runtime role ARN is a combination of account ID, role name, and role type using the following format: <code>arn:partition:service:region:account:resource</code>. </p> <p>For example, <code>arn:aws:iam::1234567890:role/ReadOnly</code> is a correctly formatted runtime role ARN.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'AddJobFlowStepsInput',
    description: ' The input argument to the <a>AddJobFlowSteps</a> operation. ',
  },
)

export type AddJobFlowStepsInput = Static<typeof AddJobFlowStepsInputSchema>

export const AddTagsOutputSchema = Type.Object(
  {},
  {
    ref: 'AddTagsOutput',
    description: 'This output indicates the result of adding tags to a resource.',
  },
)

export type AddTagsOutput = Static<typeof AddTagsOutputSchema>

export const ResourceIdSchema = Type.String({ ref: 'ResourceId' })

export type ResourceId = Static<typeof ResourceIdSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A user-defined key, which is the minimum required information for a valid tag. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-tags.html">Tag</a>. ',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A user-defined value, which is optional in a tag. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-tags.html">Tag Clusters</a>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'Tag',
    description:
      'A key-value pair containing user-defined metadata that you can associate with an Amazon EMR resource. Tags make it easier to associate clusters in various ways, such as grouping clusters to track your Amazon EMR resource allocation costs. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-tags.html">Tag Clusters</a>. ',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const AddTagsInputSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'The Amazon EMR resource identifier to which tags will be added. For example, a cluster identifier or an Amazon EMR Studio ID.',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'A list of tags to associate with a resource. Tags are user-defined key-value pairs that consist of a required key string with a maximum of 128 characters, and an optional value string with a maximum of 256 characters.',
      }),
    ]),
  },
  {
    ref: 'AddTagsInput',
    description: 'This input identifies an Amazon EMR resource and a list of tags to attach.',
  },
)

export type AddTagsInput = Static<typeof AddTagsInputSchema>

export const StepIdSchema = Type.String({ ref: 'StepId' })

export type StepId = Static<typeof StepIdSchema>

export const CancelStepsRequestStatusSchema = Type.Union(
  [Type.Literal('SUBMITTED'), Type.Literal('FAILED')],
  { ref: 'CancelStepsRequestStatus' },
)

export type CancelStepsRequestStatus = Static<typeof CancelStepsRequestStatusSchema>

export const CancelStepsInfoSchema = Type.Object(
  {
    StepId: Type.Optional(
      Type.Intersect([StepIdSchema, Type.Any({ description: 'The encrypted StepId of a step.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        CancelStepsRequestStatusSchema,
        Type.Any({
          description: 'The status of a CancelSteps Request. The value may be SUBMITTED or FAILED.',
        }),
      ]),
    ),
    Reason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The reason for the failure if the CancelSteps request fails.' }),
      ]),
    ),
  },
  {
    ref: 'CancelStepsInfo',
    description:
      'Specification of the status of a CancelSteps request. Available only in Amazon EMR version 4.8.0 and later, excluding version 5.0.0.',
  },
)

export type CancelStepsInfo = Static<typeof CancelStepsInfoSchema>

export const CancelStepsInfoListSchema = Type.Array(CancelStepsInfoSchema, {
  ref: 'CancelStepsInfoList',
})

export type CancelStepsInfoList = Static<typeof CancelStepsInfoListSchema>

export const CancelStepsOutputSchema = Type.Object(
  {
    CancelStepsInfoList: Type.Optional(
      Type.Intersect([
        CancelStepsInfoListSchema,
        Type.Any({
          description:
            'A list of <a>CancelStepsInfo</a>, which shows the status of specified cancel requests for each <code>StepID</code> specified.',
        }),
      ]),
    ),
  },
  { ref: 'CancelStepsOutput', description: ' The output for the <a>CancelSteps</a> operation. ' },
)

export type CancelStepsOutput = Static<typeof CancelStepsOutputSchema>

export const StepCancellationOptionSchema = Type.Union(
  [Type.Literal('SEND_INTERRUPT'), Type.Literal('TERMINATE_PROCESS')],
  { ref: 'StepCancellationOption' },
)

export type StepCancellationOption = Static<typeof StepCancellationOptionSchema>

export const CancelStepsInputSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({
        description:
          'The <code>ClusterID</code> for the specified steps that will be canceled. Use <a>RunJobFlow</a> and <a>ListClusters</a> to get ClusterIDs. ',
      }),
    ]),
    StepIds: Type.Intersect([
      StepIdsListSchema,
      Type.Any({
        description:
          'The list of <code>StepIDs</code> to cancel. Use <a>ListSteps</a> to get steps and their states for the specified cluster.',
      }),
    ]),
    StepCancellationOption: Type.Optional(
      Type.Intersect([
        StepCancellationOptionSchema,
        Type.Any({
          description:
            'The option to choose to cancel <code>RUNNING</code> steps. By default, the value is <code>SEND_INTERRUPT</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'CancelStepsInput',
    description: 'The input argument to the <a>CancelSteps</a> operation.',
  },
)

export type CancelStepsInput = Static<typeof CancelStepsInputSchema>

export const DateSchema = Type.String({ ref: 'Date', format: 'date-time' })

export type Date = Static<typeof DateSchema>

export const CreateSecurityConfigurationOutputSchema = Type.Object(
  {
    Name: Type.Intersect([
      XmlStringSchema,
      Type.Any({ description: 'The name of the security configuration.' }),
    ]),
    CreationDateTime: Type.Intersect([
      DateSchema,
      Type.Any({ description: 'The date and time the security configuration was created.' }),
    ]),
  },
  { ref: 'CreateSecurityConfigurationOutput' },
)

export type CreateSecurityConfigurationOutput = Static<
  typeof CreateSecurityConfigurationOutputSchema
>

export const CreateSecurityConfigurationInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      XmlStringSchema,
      Type.Any({ description: 'The name of the security configuration.' }),
    ]),
    SecurityConfiguration: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The security configuration details in JSON format. For JSON parameters and examples, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-security-configurations.html">Use Security Configurations to Set Up Cluster Security</a> in the <i>Amazon EMR Management Guide</i>.',
      }),
    ]),
  },
  { ref: 'CreateSecurityConfigurationInput' },
)

export type CreateSecurityConfigurationInput = Static<typeof CreateSecurityConfigurationInputSchema>

export const CreateStudioOutputSchema = Type.Object(
  {
    StudioId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The ID of the Amazon EMR Studio.' }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([XmlStringSchema, Type.Any({ description: 'The unique Studio access URL.' })]),
    ),
  },
  { ref: 'CreateStudioOutput' },
)

export type CreateStudioOutput = Static<typeof CreateStudioOutputSchema>

export const AuthModeSchema = Type.Union([Type.Literal('SSO'), Type.Literal('IAM')], {
  ref: 'AuthMode',
})

export type AuthMode = Static<typeof AuthModeSchema>

export const SubnetIdListSchema = Type.Array(StringSchema, { ref: 'SubnetIdList' })

export type SubnetIdList = Static<typeof SubnetIdListSchema>

export const CreateStudioInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({ description: 'A descriptive name for the Amazon EMR Studio.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'A detailed description of the Amazon EMR Studio.' }),
      ]),
    ),
    AuthMode: Type.Intersect([
      AuthModeSchema,
      Type.Any({
        description:
          'Specifies whether the Studio authenticates users using IAM or IAM Identity Center.',
      }),
    ]),
    VpcId: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({
        description:
          'The ID of the Amazon Virtual Private Cloud (Amazon VPC) to associate with the Studio.',
      }),
    ]),
    SubnetIds: Type.Intersect([
      SubnetIdListSchema,
      Type.Any({
        description:
          'A list of subnet IDs to associate with the Amazon EMR Studio. A Studio can have a maximum of 5 subnets. The subnets must belong to the VPC specified by <code>VpcId</code>. Studio users can create a Workspace in any of the specified subnets.',
      }),
    ]),
    ServiceRole: Type.Intersect([
      XmlStringSchema,
      Type.Any({
        description:
          'The IAM role that the Amazon EMR Studio assumes. The service role provides a way for Amazon EMR Studio to interoperate with other Amazon Web Services services.',
      }),
    ]),
    UserRole: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The IAM user role that users and groups assume when logged in to an Amazon EMR Studio. Only specify a <code>UserRole</code> when you use IAM Identity Center authentication. The permissions attached to the <code>UserRole</code> can be scoped down for each user or group using session policies.',
        }),
      ]),
    ),
    WorkspaceSecurityGroupId: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({
        description:
          'The ID of the Amazon EMR Studio Workspace security group. The Workspace security group allows outbound network traffic to resources in the Engine security group, and it must be in the same VPC specified by <code>VpcId</code>.',
      }),
    ]),
    EngineSecurityGroupId: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({
        description:
          'The ID of the Amazon EMR Studio Engine security group. The Engine security group allows inbound network traffic from the Workspace security group, and it must be in the same VPC specified by <code>VpcId</code>.',
      }),
    ]),
    DefaultS3Location: Type.Intersect([
      XmlStringSchema,
      Type.Any({
        description:
          'The Amazon S3 location to back up Amazon EMR Studio Workspaces and notebook files.',
      }),
    ]),
    IdpAuthUrl: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The authentication endpoint of your identity provider (IdP). Specify this value when you use IAM authentication and want to let federated users log in to a Studio with the Studio URL and credentials from your IdP. Amazon EMR Studio redirects users to this endpoint to enter credentials.',
        }),
      ]),
    ),
    IdpRelayStateParameterName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The name that your identity provider (IdP) uses for its <code>RelayState</code> parameter. For example, <code>RelayState</code> or <code>TargetSource</code>. Specify this value when you use IAM authentication and want to let federated users log in to a Studio using the Studio URL. The <code>RelayState</code> parameter differs by IdP.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of tags to associate with the Amazon EMR Studio. Tags are user-defined key-value pairs that consist of a required key string with a maximum of 128 characters, and an optional value string with a maximum of 256 characters.',
        }),
      ]),
    ),
  },
  { ref: 'CreateStudioInput' },
)

export type CreateStudioInput = Static<typeof CreateStudioInputSchema>

export const IdentityTypeSchema = Type.Union([Type.Literal('USER'), Type.Literal('GROUP')], {
  ref: 'IdentityType',
})

export type IdentityType = Static<typeof IdentityTypeSchema>

export const CreateStudioSessionMappingInputSchema = Type.Object(
  {
    StudioId: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({
        description: 'The ID of the Amazon EMR Studio to which the user or group will be mapped.',
      }),
    ]),
    IdentityId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The globally unique identifier (GUID) of the user or group from the IAM Identity Center Identity Store. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserId">UserId</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-GroupId">GroupId</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified, but not both.',
        }),
      ]),
    ),
    IdentityName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The name of the user or group. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserName">UserName</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-DisplayName">DisplayName</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified, but not both.',
        }),
      ]),
    ),
    IdentityType: Type.Intersect([
      IdentityTypeSchema,
      Type.Any({
        description:
          'Specifies whether the identity to map to the Amazon EMR Studio is a user or a group.',
      }),
    ]),
    SessionPolicyArn: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) for the session policy that will be applied to the user or group. You should specify the ARN for the session policy that you want to apply, not the ARN of your user role. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-studio-user-role.html">Create an EMR Studio User Role with Session Policies</a>.',
      }),
    ]),
  },
  { ref: 'CreateStudioSessionMappingInput' },
)

export type CreateStudioSessionMappingInput = Static<typeof CreateStudioSessionMappingInputSchema>

export const DeleteSecurityConfigurationOutputSchema = Type.Object(
  {},
  { ref: 'DeleteSecurityConfigurationOutput' },
)

export type DeleteSecurityConfigurationOutput = Static<
  typeof DeleteSecurityConfigurationOutputSchema
>

export const DeleteSecurityConfigurationInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      XmlStringSchema,
      Type.Any({ description: 'The name of the security configuration.' }),
    ]),
  },
  { ref: 'DeleteSecurityConfigurationInput' },
)

export type DeleteSecurityConfigurationInput = Static<typeof DeleteSecurityConfigurationInputSchema>

export const DeleteStudioInputSchema = Type.Object(
  {
    StudioId: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({ description: 'The ID of the Amazon EMR Studio.' }),
    ]),
  },
  { ref: 'DeleteStudioInput' },
)

export type DeleteStudioInput = Static<typeof DeleteStudioInputSchema>

export const DeleteStudioSessionMappingInputSchema = Type.Object(
  {
    StudioId: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({ description: 'The ID of the Amazon EMR Studio.' }),
    ]),
    IdentityId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The globally unique identifier (GUID) of the user or group to remove from the Amazon EMR Studio. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserId">UserId</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-GroupId">GroupId</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified.',
        }),
      ]),
    ),
    IdentityName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The name of the user name or group to remove from the Amazon EMR Studio. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserName">UserName</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-DisplayName">DisplayName</a> in the <i>IAM Identity Center Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified.',
        }),
      ]),
    ),
    IdentityType: Type.Intersect([
      IdentityTypeSchema,
      Type.Any({
        description:
          'Specifies whether the identity to delete from the Amazon EMR Studio is a user or a group.',
      }),
    ]),
  },
  { ref: 'DeleteStudioSessionMappingInput' },
)

export type DeleteStudioSessionMappingInput = Static<typeof DeleteStudioSessionMappingInputSchema>

export const ClusterIdSchema = Type.String({ ref: 'ClusterId' })

export type ClusterId = Static<typeof ClusterIdSchema>

export const ClusterStateSchema = Type.Union(
  [
    Type.Literal('STARTING'),
    Type.Literal('BOOTSTRAPPING'),
    Type.Literal('RUNNING'),
    Type.Literal('WAITING'),
    Type.Literal('TERMINATING'),
    Type.Literal('TERMINATED'),
    Type.Literal('TERMINATED_WITH_ERRORS'),
  ],
  { ref: 'ClusterState' },
)

export type ClusterState = Static<typeof ClusterStateSchema>

export const ClusterStateChangeReasonCodeSchema = Type.Union(
  [
    Type.Literal('INTERNAL_ERROR'),
    Type.Literal('VALIDATION_ERROR'),
    Type.Literal('INSTANCE_FAILURE'),
    Type.Literal('INSTANCE_FLEET_TIMEOUT'),
    Type.Literal('BOOTSTRAP_FAILURE'),
    Type.Literal('USER_REQUEST'),
    Type.Literal('STEP_FAILURE'),
    Type.Literal('ALL_STEPS_COMPLETED'),
  ],
  { ref: 'ClusterStateChangeReasonCode' },
)

export type ClusterStateChangeReasonCode = Static<typeof ClusterStateChangeReasonCodeSchema>

export const ClusterStateChangeReasonSchema = Type.Object(
  {
    Code: Type.Optional(
      Type.Intersect([
        ClusterStateChangeReasonCodeSchema,
        Type.Any({ description: 'The programmatic code for the state change reason.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The descriptive message for the state change reason.' }),
      ]),
    ),
  },
  {
    ref: 'ClusterStateChangeReason',
    description: 'The reason that the cluster changed to its current state.',
  },
)

export type ClusterStateChangeReason = Static<typeof ClusterStateChangeReasonSchema>

export const ClusterTimelineSchema = Type.Object(
  {
    CreationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The creation date and time of the cluster.' }),
      ]),
    ),
    ReadyDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time when the cluster was ready to run steps.' }),
      ]),
    ),
    EndDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time when the cluster was terminated.' }),
      ]),
    ),
  },
  { ref: 'ClusterTimeline', description: "Represents the timeline of the cluster's lifecycle." },
)

export type ClusterTimeline = Static<typeof ClusterTimelineSchema>

export const ErrorDataSchema = Type.Array(StringMapSchema, { ref: 'ErrorData' })

export type ErrorData = Static<typeof ErrorDataSchema>

export const ErrorDetailSchema = Type.Object(
  {
    ErrorCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The name or code that's associated with the error." }),
      ]),
    ),
    ErrorData: Type.Optional(
      Type.Intersect([
        ErrorDataSchema,
        Type.Any({
          description:
            'A list of key value pairs that provide contextual information to explain why the error may have occured.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A message describing the error that occured.' }),
      ]),
    ),
  },
  {
    ref: 'ErrorDetail',
    description:
      'A tuple that provides information about an error that caused a cluster to terminate.',
  },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const ErrorDetailListSchema = Type.Array(ErrorDetailSchema, { ref: 'ErrorDetailList' })

export type ErrorDetailList = Static<typeof ErrorDetailListSchema>

export const ClusterStatusSchema = Type.Object(
  {
    State: Type.Optional(
      Type.Intersect([
        ClusterStateSchema,
        Type.Any({ description: 'The current state of the cluster.' }),
      ]),
    ),
    StateChangeReason: Type.Optional(
      Type.Intersect([
        ClusterStateChangeReasonSchema,
        Type.Any({ description: 'The reason for the cluster status change.' }),
      ]),
    ),
    Timeline: Type.Optional(
      Type.Intersect([
        ClusterTimelineSchema,
        Type.Any({
          description:
            'A timeline that represents the status of a cluster over the lifetime of the cluster.',
        }),
      ]),
    ),
    ErrorDetails: Type.Optional(
      Type.Intersect([
        ErrorDetailListSchema,
        Type.Any({
          description:
            'A list of tuples that provide information about the errors that caused a cluster termination. This structure may have up to 10 different <code>ErrorDetail</code> tuples.',
        }),
      ]),
    ),
  },
  { ref: 'ClusterStatus', description: 'The detailed status of the cluster.' },
)

export type ClusterStatus = Static<typeof ClusterStatusSchema>

export const XmlStringMaxLen256ListSchema = Type.Array(XmlStringMaxLen256Schema, {
  ref: 'XmlStringMaxLen256List',
})

export type XmlStringMaxLen256List = Static<typeof XmlStringMaxLen256ListSchema>

export const StringListSchema = Type.Array(StringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const Ec2InstanceAttributesSchema = Type.Object(
  {
    Ec2KeyName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the Amazon EC2 key pair to use when connecting with SSH into the master node as a user named "hadoop".',
        }),
      ]),
    ),
    Ec2SubnetId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Set this parameter to the identifier of the Amazon VPC subnet where you want the cluster to launch. If you do not specify this value, and your account supports EC2-Classic, the cluster launches in EC2-Classic.',
        }),
      ]),
    ),
    RequestedEc2SubnetIds: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256ListSchema,
        Type.Any({
          description:
            'Applies to clusters configured with the instance fleets option. Specifies the unique identifier of one or more Amazon EC2 subnets in which to launch EC2 cluster instances. Subnets must exist within the same VPC. Amazon EMR chooses the EC2 subnet with the best fit from among the list of <code>RequestedEc2SubnetIds</code>, and then launches all cluster instances within that Subnet. If this value is not specified, and the account and Region support EC2-Classic networks, the cluster launches instances in the EC2-Classic network and uses <code>RequestedEc2AvailabilityZones</code> instead of this setting. If EC2-Classic is not supported, and no Subnet is specified, Amazon EMR chooses the subnet for you. <code>RequestedEc2SubnetIDs</code> and <code>RequestedEc2AvailabilityZones</code> cannot be specified together.',
        }),
      ]),
    ),
    Ec2AvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Availability Zone in which the cluster will run. ' }),
      ]),
    ),
    RequestedEc2AvailabilityZones: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256ListSchema,
        Type.Any({
          description:
            'Applies to clusters configured with the instance fleets option. Specifies one or more Availability Zones in which to launch EC2 cluster instances when the EC2-Classic network configuration is supported. Amazon EMR chooses the Availability Zone with the best fit from among the list of <code>RequestedEc2AvailabilityZones</code>, and then launches all cluster instances within that Availability Zone. If you do not specify this value, Amazon EMR chooses the Availability Zone for you. <code>RequestedEc2SubnetIDs</code> and <code>RequestedEc2AvailabilityZones</code> cannot be specified together.',
        }),
      ]),
    ),
    IamInstanceProfile: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The IAM role that was specified when the cluster was launched. The EC2 instances of the cluster assume this role.',
        }),
      ]),
    ),
    EmrManagedMasterSecurityGroup: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The identifier of the Amazon EC2 security group for the master node.',
        }),
      ]),
    ),
    EmrManagedSlaveSecurityGroup: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier of the Amazon EC2 security group for the core and task nodes.',
        }),
      ]),
    ),
    ServiceAccessSecurityGroup: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier of the Amazon EC2 security group for the Amazon EMR service to access clusters in VPC private subnets.',
        }),
      ]),
    ),
    AdditionalMasterSecurityGroups: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description: 'A list of additional Amazon EC2 security group IDs for the master node.',
        }),
      ]),
    ),
    AdditionalSlaveSecurityGroups: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'A list of additional Amazon EC2 security group IDs for the core and task nodes.',
        }),
      ]),
    ),
  },
  {
    ref: 'Ec2InstanceAttributes',
    description:
      'Provides information about the EC2 instances in a cluster grouped by category. For example, key name, subnet ID, IAM instance profile, and so on.',
  },
)

export type Ec2InstanceAttributes = Static<typeof Ec2InstanceAttributesSchema>

export const InstanceCollectionTypeSchema = Type.Union(
  [Type.Literal('INSTANCE_FLEET'), Type.Literal('INSTANCE_GROUP')],
  { ref: 'InstanceCollectionType' },
)

export type InstanceCollectionType = Static<typeof InstanceCollectionTypeSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const ApplicationSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the application.' })]),
    ),
    Version: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The version of the application.' })]),
    ),
    Args: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'Arguments for Amazon EMR to pass to the application.' }),
      ]),
    ),
    AdditionalInfo: Type.Optional(
      Type.Intersect([
        StringMapSchema,
        Type.Any({
          description:
            'This option is for advanced users only. This is meta information about third-party applications that third-party vendors use for testing purposes.',
        }),
      ]),
    ),
  },
  {
    ref: 'Application',
    description:
      '<p>With Amazon EMR release version 4.0 and later, the only accepted parameter is the application name. To pass arguments to applications, you use configuration classifications specified using configuration JSON objects. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-configure-apps.html">Configuring Applications</a>.</p> <p>With earlier Amazon EMR releases, the application is any Amazon or third-party software that you can add to the cluster. This structure contains a list of strings that indicates the software to use with the cluster and accepts a user argument list. Amazon EMR accepts and forwards the argument list to the corresponding installation script as bootstrap action argument.</p>',
  },
)

export type Application = Static<typeof ApplicationSchema>

export const ApplicationListSchema = Type.Array(ApplicationSchema, { ref: 'ApplicationList' })

export type ApplicationList = Static<typeof ApplicationListSchema>

export const ScaleDownBehaviorSchema = Type.Union(
  [Type.Literal('TERMINATE_AT_INSTANCE_HOUR'), Type.Literal('TERMINATE_AT_TASK_COMPLETION')],
  { ref: 'ScaleDownBehavior' },
)

export type ScaleDownBehavior = Static<typeof ScaleDownBehaviorSchema>

export const RepoUpgradeOnBootSchema = Type.Union(
  [Type.Literal('SECURITY'), Type.Literal('NONE')],
  { ref: 'RepoUpgradeOnBoot' },
)

export type RepoUpgradeOnBoot = Static<typeof RepoUpgradeOnBootSchema>

export const KerberosAttributesSchema = Type.Object(
  {
    Realm: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({
        description:
          'The name of the Kerberos realm to which all nodes in a cluster belong. For example, <code>EC2.INTERNAL</code>. ',
      }),
    ]),
    KdcAdminPassword: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({
        description:
          'The password used within the cluster for the kadmin service on the cluster-dedicated KDC, which maintains Kerberos principals, password policies, and keytabs for the cluster.',
      }),
    ]),
    CrossRealmTrustPrincipalPassword: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'Required only when establishing a cross-realm trust with a KDC in a different realm. The cross-realm principal password, which must be identical across realms.',
        }),
      ]),
    ),
    ADDomainJoinUser: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'Required only when establishing a cross-realm trust with an Active Directory domain. A user with sufficient privileges to join resources to the domain.',
        }),
      ]),
    ),
    ADDomainJoinPassword: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description: 'The Active Directory password for <code>ADDomainJoinUser</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'KerberosAttributes',
    description:
      'Attributes for Kerberos configuration when Kerberos authentication is enabled using a security configuration. For more information see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-kerberos.html">Use Kerberos Authentication</a> in the <i>Amazon EMR Management Guide</i>.',
  },
)

export type KerberosAttributes = Static<typeof KerberosAttributesSchema>

export const OptionalArnTypeSchema = Type.String({
  ref: 'OptionalArnType',
  minLength: 0,
  maxLength: 2048,
})

export type OptionalArnType = Static<typeof OptionalArnTypeSchema>

export const PlacementGroupStrategySchema = Type.Union(
  [
    Type.Literal('SPREAD'),
    Type.Literal('PARTITION'),
    Type.Literal('CLUSTER'),
    Type.Literal('NONE'),
  ],
  { ref: 'PlacementGroupStrategy' },
)

export type PlacementGroupStrategy = Static<typeof PlacementGroupStrategySchema>

export const PlacementGroupConfigSchema = Type.Object(
  {
    InstanceRole: Type.Intersect([
      InstanceRoleTypeSchema,
      Type.Any({
        description:
          '<p>Role of the instance in the cluster.</p> <p>Starting with Amazon EMR version 5.23.0, the only supported instance role is <code>MASTER</code>.</p>',
      }),
    ]),
    PlacementStrategy: Type.Optional(
      Type.Intersect([
        PlacementGroupStrategySchema,
        Type.Any({
          description:
            '<p>EC2 Placement Group strategy associated with instance role.</p> <p>Starting with Amazon EMR version 5.23.0, the only supported placement strategy is <code>SPREAD</code> for the <code>MASTER</code> instance role.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'PlacementGroupConfig',
    description:
      '<p>Placement group configuration for an Amazon EMR cluster. The configuration specifies the placement strategy that can be applied to instance roles during cluster creation.</p> <p>To use this configuration, consider attaching managed policy AmazonElasticMapReducePlacementGroupPolicy to the EMR role.</p>',
  },
)

export type PlacementGroupConfig = Static<typeof PlacementGroupConfigSchema>

export const PlacementGroupConfigListSchema = Type.Array(PlacementGroupConfigSchema, {
  ref: 'PlacementGroupConfigList',
})

export type PlacementGroupConfigList = Static<typeof PlacementGroupConfigListSchema>

export const ClusterSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ClusterIdSchema,
        Type.Any({ description: 'The unique identifier for the cluster.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the cluster.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ClusterStatusSchema,
        Type.Any({ description: 'The current status details about the cluster.' }),
      ]),
    ),
    Ec2InstanceAttributes: Type.Optional(
      Type.Intersect([
        Ec2InstanceAttributesSchema,
        Type.Any({
          description:
            'Provides information about the EC2 instances in a cluster grouped by category. For example, key name, subnet ID, IAM instance profile, and so on.',
        }),
      ]),
    ),
    InstanceCollectionType: Type.Optional(
      Type.Intersect([
        InstanceCollectionTypeSchema,
        Type.Any({
          description:
            '<note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note> <p>The instance group configuration of the cluster. A value of <code>INSTANCE_GROUP</code> indicates a uniform instance group configuration. A value of <code>INSTANCE_FLEET</code> indicates an instance fleets configuration.</p>',
        }),
      ]),
    ),
    LogUri: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The path to the Amazon S3 location where logs for this cluster are stored.',
        }),
      ]),
    ),
    LogEncryptionKmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The KMS key used for encrypting log files. This attribute is only available with EMR version 5.30.0 and later, excluding EMR 6.0.0. ',
        }),
      ]),
    ),
    RequestedAmiVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The AMI version requested for this cluster.' }),
      ]),
    ),
    RunningAmiVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The AMI version running on this cluster.' }),
      ]),
    ),
    ReleaseLabel: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon EMR release label, which determines the version of open-source application packages installed on the cluster. Release labels are in the form <code>emr-x.x.x</code>, where x.x.x is an Amazon EMR release version such as <code>emr-5.14.0</code>. For more information about Amazon EMR release versions and included application versions and features, see <a href="https://docs.aws.amazon.com/emr/latest/ReleaseGuide/">https://docs.aws.amazon.com/emr/latest/ReleaseGuide/</a>. The release label applies only to Amazon EMR releases version 4.0 and later. Earlier versions use <code>AmiVersion</code>.',
        }),
      ]),
    ),
    AutoTerminate: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether the cluster should terminate after completing all steps.',
        }),
      ]),
    ),
    TerminationProtected: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether Amazon EMR will lock the cluster to prevent the EC2 instances from being terminated by an API call or user intervention, or in the event of a cluster error.',
        }),
      ]),
    ),
    VisibleToAllUsers: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Indicates whether the cluster is visible to IAM principals in the Amazon Web Services account associated with the cluster. When <code>true</code>, IAM principals in the Amazon Web Services account can perform EMR cluster actions on the cluster that their IAM policies allow. When <code>false</code>, only the IAM principal that created the cluster and the Amazon Web Services account root user can perform EMR actions, regardless of IAM permissions policies attached to other IAM principals.</p> <p>The default value is <code>true</code> if a value is not provided when creating a cluster using the EMR API <a>RunJobFlow</a> command, the CLI <a href="https://docs.aws.amazon.com/cli/latest/reference/emr/create-cluster.html">create-cluster</a> command, or the Amazon Web Services Management Console.</p>',
        }),
      ]),
    ),
    Applications: Type.Optional(
      Type.Intersect([
        ApplicationListSchema,
        Type.Any({ description: 'The applications installed on this cluster.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A list of tags associated with a cluster.' }),
      ]),
    ),
    ServiceRole: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The IAM role that Amazon EMR assumes in order to access Amazon Web Services resources on your behalf.',
        }),
      ]),
    ),
    NormalizedInstanceHours: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'An approximation of the cost of the cluster, represented in m1.small/hours. This value is incremented one time for every hour an m1.small instance runs. Larger instances are weighted more, so an EC2 instance that is roughly four times more expensive would result in the normalized instance hours being incremented by four. This result is only an approximation and does not reflect the actual billing rate.',
        }),
      ]),
    ),
    MasterPublicDnsName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The DNS name of the master node. If the cluster is on a private subnet, this is the private DNS name. On a public subnet, this is the public DNS name.',
        }),
      ]),
    ),
    Configurations: Type.Optional(
      Type.Intersect([
        ConfigurationListSchema,
        Type.Any({
          description:
            'Applies only to Amazon EMR releases 4.x and later. The list of Configurations supplied to the EMR cluster.',
        }),
      ]),
    ),
    SecurityConfiguration: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({ description: 'The name of the security configuration applied to the cluster.' }),
      ]),
    ),
    AutoScalingRole: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'An IAM role for automatic scaling policies. The default role is <code>EMR_AutoScaling_DefaultRole</code>. The IAM role provides permissions that the automatic scaling feature requires to launch and terminate EC2 instances in an instance group.',
        }),
      ]),
    ),
    ScaleDownBehavior: Type.Optional(
      Type.Intersect([
        ScaleDownBehaviorSchema,
        Type.Any({
          description:
            'The way that individual Amazon EC2 instances terminate when an automatic scale-in activity occurs or an instance group is resized. <code>TERMINATE_AT_INSTANCE_HOUR</code> indicates that Amazon EMR terminates nodes at the instance-hour boundary, regardless of when the request to terminate the instance was submitted. This option is only available with Amazon EMR 5.1.0 and later and is the default for clusters created using that version. <code>TERMINATE_AT_TASK_COMPLETION</code> indicates that Amazon EMR adds nodes to a deny list and drains tasks from nodes before terminating the Amazon EC2 instances, regardless of the instance-hour boundary. With either behavior, Amazon EMR removes the least active nodes first and blocks instance termination if it could lead to HDFS corruption. <code>TERMINATE_AT_TASK_COMPLETION</code> is available only in Amazon EMR version 4.1.0 and later, and is the default for versions of Amazon EMR earlier than 5.1.0.',
        }),
      ]),
    ),
    CustomAmiId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'Available only in Amazon EMR version 5.7.0 and later. The ID of a custom Amazon EBS-backed Linux AMI if the cluster uses a custom AMI.',
        }),
      ]),
    ),
    EbsRootVolumeSize: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The size, in GiB, of the Amazon EBS root device volume of the Linux AMI that is used for each EC2 instance. Available in Amazon EMR version 4.x and later.',
        }),
      ]),
    ),
    RepoUpgradeOnBoot: Type.Optional(
      Type.Intersect([
        RepoUpgradeOnBootSchema,
        Type.Any({
          description:
            'Applies only when <code>CustomAmiID</code> is used. Specifies the type of updates that are applied from the Amazon Linux AMI package repositories when an instance boots using the AMI.',
        }),
      ]),
    ),
    KerberosAttributes: Type.Optional(
      Type.Intersect([
        KerberosAttributesSchema,
        Type.Any({
          description:
            'Attributes for Kerberos configuration when Kerberos authentication is enabled using a security configuration. For more information see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-kerberos.html">Use Kerberos Authentication</a> in the <i>Amazon EMR Management Guide</i>.',
        }),
      ]),
    ),
    ClusterArn: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({ description: 'The Amazon Resource Name of the cluster.' }),
      ]),
    ),
    OutpostArn: Type.Optional(
      Type.Intersect([
        OptionalArnTypeSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (ARN) of the Outpost where the cluster is launched. ',
        }),
      ]),
    ),
    StepConcurrencyLevel: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'Specifies the number of steps that can be executed concurrently.',
        }),
      ]),
    ),
    PlacementGroups: Type.Optional(
      Type.Intersect([
        PlacementGroupConfigListSchema,
        Type.Any({ description: 'Placement group configured for an Amazon EMR cluster.' }),
      ]),
    ),
    OSReleaseLabel: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Linux release specified in a cluster launch RunJobFlow request. If no Amazon Linux release was specified, the default Amazon Linux release is shown in the response.',
        }),
      ]),
    ),
  },
  { ref: 'Cluster', description: 'The detailed description of the cluster.' },
)

export type Cluster = Static<typeof ClusterSchema>

export const DescribeClusterOutputSchema = Type.Object(
  {
    Cluster: Type.Optional(
      Type.Intersect([
        ClusterSchema,
        Type.Any({ description: 'This output contains the details for the requested cluster.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeClusterOutput',
    description: 'This output contains the description of the cluster.',
  },
)

export type DescribeClusterOutput = Static<typeof DescribeClusterOutputSchema>

export const DescribeClusterInputSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      ClusterIdSchema,
      Type.Any({ description: 'The identifier of the cluster to describe.' }),
    ]),
  },
  { ref: 'DescribeClusterInput', description: 'This input determines which cluster to describe.' },
)

export type DescribeClusterInput = Static<typeof DescribeClusterInputSchema>

export const JobFlowExecutionStateSchema = Type.Union(
  [
    Type.Literal('STARTING'),
    Type.Literal('BOOTSTRAPPING'),
    Type.Literal('RUNNING'),
    Type.Literal('WAITING'),
    Type.Literal('SHUTTING_DOWN'),
    Type.Literal('TERMINATED'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'JobFlowExecutionState', description: 'The type of instance.' },
)

export type JobFlowExecutionState = Static<typeof JobFlowExecutionStateSchema>

export const JobFlowExecutionStatusDetailSchema = Type.Object(
  {
    State: Type.Intersect([
      JobFlowExecutionStateSchema,
      Type.Any({ description: 'The state of the job flow.' }),
    ]),
    CreationDateTime: Type.Intersect([
      DateSchema,
      Type.Any({ description: 'The creation date and time of the job flow.' }),
    ]),
    StartDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The start date and time of the job flow.' }),
      ]),
    ),
    ReadyDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The date and time when the job flow was ready to start running bootstrap actions.',
        }),
      ]),
    ),
    EndDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The completion date and time of the job flow.' }),
      ]),
    ),
    LastStateChangeReason: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({ description: 'Description of the job flow last changed state.' }),
      ]),
    ),
  },
  {
    ref: 'JobFlowExecutionStatusDetail',
    description: 'Describes the status of the cluster (job flow).',
  },
)

export type JobFlowExecutionStatusDetail = Static<typeof JobFlowExecutionStatusDetailSchema>

export const InstanceGroupStateSchema = Type.Union(
  [
    Type.Literal('PROVISIONING'),
    Type.Literal('BOOTSTRAPPING'),
    Type.Literal('RUNNING'),
    Type.Literal('RECONFIGURING'),
    Type.Literal('RESIZING'),
    Type.Literal('SUSPENDED'),
    Type.Literal('TERMINATING'),
    Type.Literal('TERMINATED'),
    Type.Literal('ARRESTED'),
    Type.Literal('SHUTTING_DOWN'),
    Type.Literal('ENDED'),
  ],
  { ref: 'InstanceGroupState' },
)

export type InstanceGroupState = Static<typeof InstanceGroupStateSchema>

export const InstanceGroupDetailSchema = Type.Object(
  {
    InstanceGroupId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'Unique identifier for the instance group.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'Friendly name for the instance group.' }),
      ]),
    ),
    Market: Type.Intersect([
      MarketTypeSchema,
      Type.Any({ description: 'Market type of the EC2 instances used to create a cluster node.' }),
    ]),
    InstanceRole: Type.Intersect([
      InstanceRoleTypeSchema,
      Type.Any({ description: 'Instance group role in the cluster' }),
    ]),
    BidPrice: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'If specified, indicates that the instance group uses Spot Instances. This is the maximum price you are willing to pay for Spot Instances. Specify <code>OnDemandPrice</code> to set the amount equal to the On-Demand price, or specify an amount in USD.',
        }),
      ]),
    ),
    InstanceType: Type.Intersect([
      InstanceTypeSchema,
      Type.Any({ description: 'EC2 instance type.' }),
    ]),
    InstanceRequestCount: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'Target number of instances to run in the instance group.' }),
    ]),
    InstanceRunningCount: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'Actual count of running instances.' }),
    ]),
    State: Type.Intersect([
      InstanceGroupStateSchema,
      Type.Any({
        description:
          'State of instance group. The following values are no longer supported: STARTING, TERMINATED, and FAILED.',
      }),
    ]),
    LastStateChangeReason: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({ description: 'Details regarding the state of the instance group.' }),
      ]),
    ),
    CreationDateTime: Type.Intersect([
      DateSchema,
      Type.Any({ description: 'The date/time the instance group was created.' }),
    ]),
    StartDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date/time the instance group was started.' }),
      ]),
    ),
    ReadyDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date/time the instance group was available to the cluster.' }),
      ]),
    ),
    EndDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date/time the instance group was terminated.' }),
      ]),
    ),
    CustomAmiId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The custom AMI ID to use for the provisioned instance group.' }),
      ]),
    ),
  },
  { ref: 'InstanceGroupDetail', description: 'Detailed information about an instance group.' },
)

export type InstanceGroupDetail = Static<typeof InstanceGroupDetailSchema>

export const InstanceGroupDetailListSchema = Type.Array(InstanceGroupDetailSchema, {
  ref: 'InstanceGroupDetailList',
})

export type InstanceGroupDetailList = Static<typeof InstanceGroupDetailListSchema>

export const PlacementTypeSchema = Type.Object(
  {
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The Amazon EC2 Availability Zone for the cluster. <code>AvailabilityZone</code> is used for uniform instance groups, while <code>AvailabilityZones</code> (plural) is used for instance fleets.',
        }),
      ]),
    ),
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256ListSchema,
        Type.Any({
          description:
            '<p>When multiple Availability Zones are specified, Amazon EMR evaluates them and launches instances in the optimal Availability Zone. <code>AvailabilityZones</code> is used for instance fleets, while <code>AvailabilityZone</code> (singular) is used for uniform instance groups.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'PlacementType',
    description: 'The Amazon EC2 Availability Zone configuration of the cluster (job flow).',
  },
)

export type PlacementType = Static<typeof PlacementTypeSchema>

export const JobFlowInstancesDetailSchema = Type.Object(
  {
    MasterInstanceType: Type.Intersect([
      InstanceTypeSchema,
      Type.Any({ description: 'The Amazon EC2 master node instance type.' }),
    ]),
    MasterPublicDnsName: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The DNS name of the master node. If the cluster is on a private subnet, this is the private DNS name. On a public subnet, this is the public DNS name.',
        }),
      ]),
    ),
    MasterInstanceId: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({ description: 'The Amazon EC2 instance identifier of the master node.' }),
      ]),
    ),
    SlaveInstanceType: Type.Intersect([
      InstanceTypeSchema,
      Type.Any({ description: 'The Amazon EC2 core and task node instance type.' }),
    ]),
    InstanceCount: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The number of Amazon EC2 instances in the cluster. If the value is 1, the same instance serves as both the master and core and task node. If the value is greater than 1, one instance is the master node and all others are core and task nodes.',
      }),
    ]),
    InstanceGroups: Type.Optional(
      Type.Intersect([
        InstanceGroupDetailListSchema,
        Type.Any({ description: 'Details about the instance groups in a cluster.' }),
      ]),
    ),
    NormalizedInstanceHours: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'An approximation of the cost of the cluster, represented in m1.small/hours. This value is increased one time for every hour that an m1.small instance runs. Larger instances are weighted more heavily, so an Amazon EC2 instance that is roughly four times more expensive would result in the normalized instance hours being increased incrementally four times. This result is only an approximation and does not reflect the actual billing rate.',
        }),
      ]),
    ),
    Ec2KeyName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The name of an Amazon EC2 key pair that can be used to connect to the master node using SSH.',
        }),
      ]),
    ),
    Ec2SubnetId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'For clusters launched within Amazon Virtual Private Cloud, this is the identifier of the subnet where the cluster was launched.',
        }),
      ]),
    ),
    Placement: Type.Optional(
      Type.Intersect([
        PlacementTypeSchema,
        Type.Any({ description: 'The Amazon EC2 Availability Zone for the cluster.' }),
      ]),
    ),
    KeepJobFlowAliveWhenNoSteps: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the cluster should remain available after completing all steps.',
        }),
      ]),
    ),
    TerminationProtected: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the Amazon EC2 instances in the cluster are protected from termination by API calls, user intervention, or in the event of a job-flow error.',
        }),
      ]),
    ),
    HadoopVersion: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The Hadoop version for the cluster.' }),
      ]),
    ),
  },
  {
    ref: 'JobFlowInstancesDetail',
    description: 'Specify the type of Amazon EC2 instances that the cluster (job flow) runs on.',
  },
)

export type JobFlowInstancesDetail = Static<typeof JobFlowInstancesDetailSchema>

export const StepExecutionStateSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('RUNNING'),
    Type.Literal('CONTINUE'),
    Type.Literal('COMPLETED'),
    Type.Literal('CANCELLED'),
    Type.Literal('FAILED'),
    Type.Literal('INTERRUPTED'),
  ],
  { ref: 'StepExecutionState' },
)

export type StepExecutionState = Static<typeof StepExecutionStateSchema>

export const StepExecutionStatusDetailSchema = Type.Object(
  {
    State: Type.Intersect([
      StepExecutionStateSchema,
      Type.Any({ description: 'The state of the step.' }),
    ]),
    CreationDateTime: Type.Intersect([
      DateSchema,
      Type.Any({ description: 'The creation date and time of the step.' }),
    ]),
    StartDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The start date and time of the step.' }),
      ]),
    ),
    EndDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The completion date and time of the step.' }),
      ]),
    ),
    LastStateChangeReason: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({ description: "A description of the step's current state." }),
      ]),
    ),
  },
  { ref: 'StepExecutionStatusDetail', description: 'The execution state of a step.' },
)

export type StepExecutionStatusDetail = Static<typeof StepExecutionStatusDetailSchema>

export const StepDetailSchema = Type.Object(
  {
    StepConfig: Type.Intersect([
      StepConfigSchema,
      Type.Any({ description: 'The step configuration.' }),
    ]),
    ExecutionStatusDetail: Type.Intersect([
      StepExecutionStatusDetailSchema,
      Type.Any({ description: 'The description of the step status.' }),
    ]),
  },
  { ref: 'StepDetail', description: 'Combines the execution state and configuration of a step.' },
)

export type StepDetail = Static<typeof StepDetailSchema>

export const StepDetailListSchema = Type.Array(StepDetailSchema, { ref: 'StepDetailList' })

export type StepDetailList = Static<typeof StepDetailListSchema>

export const ScriptBootstrapActionConfigSchema = Type.Object(
  {
    Path: Type.Intersect([
      XmlStringSchema,
      Type.Any({
        description: 'Location in Amazon S3 of the script to run during a bootstrap action.',
      }),
    ]),
    Args: Type.Optional(
      Type.Intersect([
        XmlStringListSchema,
        Type.Any({
          description: 'A list of command line arguments to pass to the bootstrap action script.',
        }),
      ]),
    ),
  },
  {
    ref: 'ScriptBootstrapActionConfig',
    description: 'Configuration of the script to run during a bootstrap action.',
  },
)

export type ScriptBootstrapActionConfig = Static<typeof ScriptBootstrapActionConfigSchema>

export const BootstrapActionConfigSchema = Type.Object(
  {
    Name: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({ description: 'The name of the bootstrap action.' }),
    ]),
    ScriptBootstrapAction: Type.Intersect([
      ScriptBootstrapActionConfigSchema,
      Type.Any({ description: 'The script run by the bootstrap action.' }),
    ]),
  },
  { ref: 'BootstrapActionConfig', description: 'Configuration of a bootstrap action.' },
)

export type BootstrapActionConfig = Static<typeof BootstrapActionConfigSchema>

export const BootstrapActionDetailSchema = Type.Object(
  {
    BootstrapActionConfig: Type.Optional(
      Type.Intersect([
        BootstrapActionConfigSchema,
        Type.Any({ description: 'A description of the bootstrap action.' }),
      ]),
    ),
  },
  {
    ref: 'BootstrapActionDetail',
    description: 'Reports the configuration of a bootstrap action in a cluster (job flow).',
  },
)

export type BootstrapActionDetail = Static<typeof BootstrapActionDetailSchema>

export const BootstrapActionDetailListSchema = Type.Array(BootstrapActionDetailSchema, {
  ref: 'BootstrapActionDetailList',
})

export type BootstrapActionDetailList = Static<typeof BootstrapActionDetailListSchema>

export const SupportedProductsListSchema = Type.Array(XmlStringMaxLen256Schema, {
  ref: 'SupportedProductsList',
})

export type SupportedProductsList = Static<typeof SupportedProductsListSchema>

export const JobFlowDetailSchema = Type.Object(
  {
    JobFlowId: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({ description: 'The job flow identifier.' }),
    ]),
    Name: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({ description: 'The name of the job flow.' }),
    ]),
    LogUri: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description: 'The location in Amazon S3 where log files for the job are stored.',
        }),
      ]),
    ),
    LogEncryptionKmsKeyId: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The KMS key used for encrypting log files. This attribute is only available with EMR version 5.30.0 and later, excluding EMR 6.0.0.',
        }),
      ]),
    ),
    AmiVersion: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'Applies only to Amazon EMR AMI versions 3.x and 2.x. For Amazon EMR releases 4.0 and later, <code>ReleaseLabel</code> is used. To specify a custom AMI, use <code>CustomAmiID</code>.',
        }),
      ]),
    ),
    ExecutionStatusDetail: Type.Intersect([
      JobFlowExecutionStatusDetailSchema,
      Type.Any({ description: 'Describes the execution status of the job flow.' }),
    ]),
    Instances: Type.Intersect([
      JobFlowInstancesDetailSchema,
      Type.Any({ description: 'Describes the Amazon EC2 instances of the job flow.' }),
    ]),
    Steps: Type.Optional(
      Type.Intersect([
        StepDetailListSchema,
        Type.Any({ description: 'A list of steps run by the job flow.' }),
      ]),
    ),
    BootstrapActions: Type.Optional(
      Type.Intersect([
        BootstrapActionDetailListSchema,
        Type.Any({ description: 'A list of the bootstrap actions run by the job flow.' }),
      ]),
    ),
    SupportedProducts: Type.Optional(
      Type.Intersect([
        SupportedProductsListSchema,
        Type.Any({
          description:
            'A list of strings set by third-party software when the job flow is launched. If you are not using third-party software to manage the job flow, this value is empty.',
        }),
      ]),
    ),
    VisibleToAllUsers: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Indicates whether the cluster is visible to IAM principals in the Amazon Web Services account associated with the cluster. When <code>true</code>, IAM principals in the Amazon Web Services account can perform EMR cluster actions that their IAM policies allow. When <code>false</code>, only the IAM principal that created the cluster and the Amazon Web Services account root user can perform EMR actions, regardless of IAM permissions policies attached to other IAM principals.</p> <p>The default value is <code>true</code> if a value is not provided when creating a cluster using the EMR API <a>RunJobFlow</a> command, the CLI <a href="https://docs.aws.amazon.com/cli/latest/reference/emr/create-cluster.html">create-cluster</a> command, or the Amazon Web Services Management Console.</p>',
        }),
      ]),
    ),
    JobFlowRole: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The IAM role that was specified when the job flow was launched. The EC2 instances of the job flow assume this role.',
        }),
      ]),
    ),
    ServiceRole: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The IAM role that is assumed by the Amazon EMR service to access Amazon Web Services resources on your behalf.',
        }),
      ]),
    ),
    AutoScalingRole: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'An IAM role for automatic scaling policies. The default role is <code>EMR_AutoScaling_DefaultRole</code>. The IAM role provides a way for the automatic scaling feature to get the required permissions it needs to launch and terminate EC2 instances in an instance group.',
        }),
      ]),
    ),
    ScaleDownBehavior: Type.Optional(
      Type.Intersect([
        ScaleDownBehaviorSchema,
        Type.Any({
          description:
            'The way that individual Amazon EC2 instances terminate when an automatic scale-in activity occurs or an instance group is resized. <code>TERMINATE_AT_INSTANCE_HOUR</code> indicates that Amazon EMR terminates nodes at the instance-hour boundary, regardless of when the request to terminate the instance was submitted. This option is only available with Amazon EMR 5.1.0 and later and is the default for clusters created using that version. <code>TERMINATE_AT_TASK_COMPLETION</code> indicates that Amazon EMR adds nodes to a deny list and drains tasks from nodes before terminating the Amazon EC2 instances, regardless of the instance-hour boundary. With either behavior, Amazon EMR removes the least active nodes first and blocks instance termination if it could lead to HDFS corruption. <code>TERMINATE_AT_TASK_COMPLETION</code> available only in Amazon EMR version 4.1.0 and later, and is the default for versions of Amazon EMR earlier than 5.1.0.',
        }),
      ]),
    ),
  },
  { ref: 'JobFlowDetail', description: 'A description of a cluster (job flow).' },
)

export type JobFlowDetail = Static<typeof JobFlowDetailSchema>

export const JobFlowDetailListSchema = Type.Array(JobFlowDetailSchema, { ref: 'JobFlowDetailList' })

export type JobFlowDetailList = Static<typeof JobFlowDetailListSchema>

export const DescribeJobFlowsOutputSchema = Type.Object(
  {
    JobFlows: Type.Optional(
      Type.Intersect([
        JobFlowDetailListSchema,
        Type.Any({ description: 'A list of job flows matching the parameters supplied.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeJobFlowsOutput',
    description: ' The output for the <a>DescribeJobFlows</a> operation. ',
  },
)

export type DescribeJobFlowsOutput = Static<typeof DescribeJobFlowsOutputSchema>

export const JobFlowExecutionStateListSchema = Type.Array(JobFlowExecutionStateSchema, {
  ref: 'JobFlowExecutionStateList',
})

export type JobFlowExecutionStateList = Static<typeof JobFlowExecutionStateListSchema>

export const DescribeJobFlowsInputSchema = Type.Object(
  {
    CreatedAfter: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'Return only job flows created after this date and time.' }),
      ]),
    ),
    CreatedBefore: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'Return only job flows created before this date and time.' }),
      ]),
    ),
    JobFlowIds: Type.Optional(
      Type.Intersect([
        XmlStringListSchema,
        Type.Any({
          description: 'Return only job flows whose job flow ID is contained in this list.',
        }),
      ]),
    ),
    JobFlowStates: Type.Optional(
      Type.Intersect([
        JobFlowExecutionStateListSchema,
        Type.Any({ description: 'Return only job flows whose state is contained in this list.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeJobFlowsInput',
    description: ' The input for the <a>DescribeJobFlows</a> operation. ',
  },
)

export type DescribeJobFlowsInput = Static<typeof DescribeJobFlowsInputSchema>

export const ExecutionEngineTypeSchema = Type.Literal('EMR', { ref: 'ExecutionEngineType' })

export type ExecutionEngineType = Static<typeof ExecutionEngineTypeSchema>

export const ExecutionEngineConfigSchema = Type.Object(
  {
    Id: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({
        description:
          'The unique identifier of the execution engine. For an EMR cluster, this is the cluster ID.',
      }),
    ]),
    Type: Type.Optional(
      Type.Intersect([
        ExecutionEngineTypeSchema,
        Type.Any({
          description:
            'The type of execution engine. A value of <code>EMR</code> specifies an EMR cluster.',
        }),
      ]),
    ),
    MasterInstanceSecurityGroupId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'An optional unique ID of an EC2 security group to associate with the master instance of the EMR cluster for this notebook execution. For more information see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-managed-notebooks-security-groups.html">Specifying EC2 Security Groups for EMR Notebooks</a> in the <i>EMR Management Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExecutionEngineConfig',
    description:
      'Specifies the execution engine (cluster) to run the notebook and perform the notebook execution, for example, an EMR cluster.',
  },
)

export type ExecutionEngineConfig = Static<typeof ExecutionEngineConfigSchema>

export const NotebookExecutionStatusSchema = Type.Union(
  [
    Type.Literal('START_PENDING'),
    Type.Literal('STARTING'),
    Type.Literal('RUNNING'),
    Type.Literal('FINISHING'),
    Type.Literal('FINISHED'),
    Type.Literal('FAILING'),
    Type.Literal('FAILED'),
    Type.Literal('STOP_PENDING'),
    Type.Literal('STOPPING'),
    Type.Literal('STOPPED'),
  ],
  { ref: 'NotebookExecutionStatus' },
)

export type NotebookExecutionStatus = Static<typeof NotebookExecutionStatusSchema>

export const NotebookExecutionSchema = Type.Object(
  {
    NotebookExecutionId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The unique identifier of a notebook execution.' }),
      ]),
    ),
    EditorId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The unique identifier of the EMR Notebook that is used for the notebook execution.',
        }),
      ]),
    ),
    ExecutionEngine: Type.Optional(
      Type.Intersect([
        ExecutionEngineConfigSchema,
        Type.Any({
          description:
            'The execution engine, such as an EMR cluster, used to run the EMR notebook and perform the notebook execution.',
        }),
      ]),
    ),
    NotebookExecutionName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'A name for the notebook execution.' }),
      ]),
    ),
    NotebookParams: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'Input parameters in JSON format passed to the EMR Notebook at runtime for execution.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        NotebookExecutionStatusSchema,
        Type.Any({
          description:
            '<p>The status of the notebook execution.</p> <ul> <li> <p> <code>START_PENDING</code> indicates that the cluster has received the execution request but execution has not begun.</p> </li> <li> <p> <code>STARTING</code> indicates that the execution is starting on the cluster.</p> </li> <li> <p> <code>RUNNING</code> indicates that the execution is being processed by the cluster.</p> </li> <li> <p> <code>FINISHING</code> indicates that execution processing is in the final stages.</p> </li> <li> <p> <code>FINISHED</code> indicates that the execution has completed without error.</p> </li> <li> <p> <code>FAILING</code> indicates that the execution is failing and will not finish successfully.</p> </li> <li> <p> <code>FAILED</code> indicates that the execution failed.</p> </li> <li> <p> <code>STOP_PENDING</code> indicates that the cluster has received a <code>StopNotebookExecution</code> request and the stop is pending.</p> </li> <li> <p> <code>STOPPING</code> indicates that the cluster is in the process of stopping the execution as a result of a <code>StopNotebookExecution</code> request.</p> </li> <li> <p> <code>STOPPED</code> indicates that the execution stopped because of a <code>StopNotebookExecution</code> request.</p> </li> </ul>',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The timestamp when notebook execution started.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The timestamp when notebook execution ended.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the notebook execution.' }),
      ]),
    ),
    OutputNotebookURI: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description: "The location of the notebook execution's output file in Amazon S3.",
        }),
      ]),
    ),
    LastStateChangeReason: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description: 'The reason for the latest status change of the notebook execution.',
        }),
      ]),
    ),
    NotebookInstanceSecurityGroupId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The unique identifier of the EC2 security group associated with the EMR Notebook instance. For more information see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-managed-notebooks-security-groups.html">Specifying EC2 Security Groups for EMR Notebooks</a> in the <i>EMR Management Guide</i>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of tags associated with a notebook execution. Tags are user-defined key-value pairs that consist of a required key string with a maximum of 128 characters and an optional value string with a maximum of 256 characters.',
        }),
      ]),
    ),
  },
  {
    ref: 'NotebookExecution',
    description:
      'A notebook execution. An execution is a specific instance that an EMR Notebook is run using the <code>StartNotebookExecution</code> action.',
  },
)

export type NotebookExecution = Static<typeof NotebookExecutionSchema>

export const DescribeNotebookExecutionOutputSchema = Type.Object(
  {
    NotebookExecution: Type.Optional(
      Type.Intersect([
        NotebookExecutionSchema,
        Type.Any({ description: 'Properties of the notebook execution.' }),
      ]),
    ),
  },
  { ref: 'DescribeNotebookExecutionOutput' },
)

export type DescribeNotebookExecutionOutput = Static<typeof DescribeNotebookExecutionOutputSchema>

export const DescribeNotebookExecutionInputSchema = Type.Object(
  {
    NotebookExecutionId: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({ description: 'The unique identifier of the notebook execution.' }),
    ]),
  },
  { ref: 'DescribeNotebookExecutionInput' },
)

export type DescribeNotebookExecutionInput = Static<typeof DescribeNotebookExecutionInputSchema>

export const SimplifiedApplicationSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The returned release label application name. For example, <code>hadoop</code>.',
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The returned release label application version. For example, <code>3.2.1</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'SimplifiedApplication',
    description: 'The returned release label application names or versions.',
  },
)

export type SimplifiedApplication = Static<typeof SimplifiedApplicationSchema>

export const SimplifiedApplicationListSchema = Type.Array(SimplifiedApplicationSchema, {
  ref: 'SimplifiedApplicationList',
})

export type SimplifiedApplicationList = Static<typeof SimplifiedApplicationListSchema>

export const OSReleaseSchema = Type.Object(
  {
    Label: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Linux release specified for a cluster in the RunJobFlow request. The format is as shown in <a href="https://docs.aws.amazon.com/AL2/latest/relnotes/relnotes-20220218.html"> <i>Amazon Linux 2 Release Notes</i> </a>. For example, 2.0.20220218.1.',
        }),
      ]),
    ),
  },
  {
    ref: 'OSRelease',
    description: 'The Amazon Linux release specified for a cluster in the RunJobFlow request.',
  },
)

export type OSRelease = Static<typeof OSReleaseSchema>

export const OSReleaseListSchema = Type.Array(OSReleaseSchema, { ref: 'OSReleaseList' })

export type OSReleaseList = Static<typeof OSReleaseListSchema>

export const DescribeReleaseLabelOutputSchema = Type.Object(
  {
    ReleaseLabel: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The target release label described in the response.' }),
      ]),
    ),
    Applications: Type.Optional(
      Type.Intersect([
        SimplifiedApplicationListSchema,
        Type.Any({
          description:
            'The list of applications available for the target release label. <code>Name</code> is the name of the application. <code>Version</code> is the concise version of the application.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The pagination token. Reserved for future use. Currently set to null.',
        }),
      ]),
    ),
    AvailableOSReleases: Type.Optional(
      Type.Intersect([
        OSReleaseListSchema,
        Type.Any({
          description:
            'The list of available Amazon Linux release versions for an Amazon EMR release. Contains a Label field that is formatted as shown in <a href="https://docs.aws.amazon.com/AL2/latest/relnotes/relnotes-al2.html"> <i>Amazon Linux 2 Release Notes</i> </a>. For example, <a href="https://docs.aws.amazon.com/AL2/latest/relnotes/relnotes-20220218.html">2.0.20220218.1</a>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeReleaseLabelOutput' },
)

export type DescribeReleaseLabelOutput = Static<typeof DescribeReleaseLabelOutputSchema>

export const MaxResultsNumberSchema = Type.Integer({
  ref: 'MaxResultsNumber',
  minimum: 1,
  maximum: 100,
})

export type MaxResultsNumber = Static<typeof MaxResultsNumberSchema>

export const DescribeReleaseLabelInputSchema = Type.Object(
  {
    ReleaseLabel: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The target release label to be described.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The pagination token. Reserved for future use. Currently set to null.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsNumberSchema,
        Type.Any({ description: 'Reserved for future use. Currently set to null.' }),
      ]),
    ),
  },
  { ref: 'DescribeReleaseLabelInput' },
)

export type DescribeReleaseLabelInput = Static<typeof DescribeReleaseLabelInputSchema>

export const DescribeSecurityConfigurationOutputSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({ description: 'The name of the security configuration.' }),
      ]),
    ),
    SecurityConfiguration: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The security configuration details in JSON format.' }),
      ]),
    ),
    CreationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time the security configuration was created' }),
      ]),
    ),
  },
  { ref: 'DescribeSecurityConfigurationOutput' },
)

export type DescribeSecurityConfigurationOutput = Static<
  typeof DescribeSecurityConfigurationOutputSchema
>

export const DescribeSecurityConfigurationInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      XmlStringSchema,
      Type.Any({ description: 'The name of the security configuration.' }),
    ]),
  },
  { ref: 'DescribeSecurityConfigurationInput' },
)

export type DescribeSecurityConfigurationInput = Static<
  typeof DescribeSecurityConfigurationInputSchema
>

export const HadoopStepConfigSchema = Type.Object(
  {
    Jar: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The path to the JAR file that runs during the step.' }),
      ]),
    ),
    Properties: Type.Optional(
      Type.Intersect([
        StringMapSchema,
        Type.Any({
          description:
            'The list of Java properties that are set when the step runs. You can use these properties to pass key-value pairs to your main function.',
        }),
      ]),
    ),
    MainClass: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the main class in the specified Java file. If not specified, the JAR file should specify a main class in its manifest file.',
        }),
      ]),
    ),
    Args: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            "The list of command line arguments to pass to the JAR file's main function for execution.",
        }),
      ]),
    ),
  },
  {
    ref: 'HadoopStepConfig',
    description:
      'A cluster step consisting of a JAR file whose main function will be executed. The main function submits a job for Hadoop to execute and waits for the job to finish or fail.',
  },
)

export type HadoopStepConfig = Static<typeof HadoopStepConfigSchema>

export const StepStateSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('CANCEL_PENDING'),
    Type.Literal('RUNNING'),
    Type.Literal('COMPLETED'),
    Type.Literal('CANCELLED'),
    Type.Literal('FAILED'),
    Type.Literal('INTERRUPTED'),
  ],
  { ref: 'StepState' },
)

export type StepState = Static<typeof StepStateSchema>

export const StepStateChangeReasonCodeSchema = Type.Literal('NONE', {
  ref: 'StepStateChangeReasonCode',
})

export type StepStateChangeReasonCode = Static<typeof StepStateChangeReasonCodeSchema>

export const StepStateChangeReasonSchema = Type.Object(
  {
    Code: Type.Optional(
      Type.Intersect([
        StepStateChangeReasonCodeSchema,
        Type.Any({
          description:
            'The programmable code for the state change reason. Note: Currently, the service provides no code for the state change.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The descriptive message for the state change reason.' }),
      ]),
    ),
  },
  { ref: 'StepStateChangeReason', description: 'The details of the step state change reason.' },
)

export type StepStateChangeReason = Static<typeof StepStateChangeReasonSchema>

export const FailureDetailsSchema = Type.Object(
  {
    Reason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The reason for the step failure. In the case where the service cannot successfully determine the root cause of the failure, it returns "Unknown Error" as a reason.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The descriptive message including the error the Amazon EMR service has identified as the cause of step failure. This is text from an error log that describes the root cause of the failure.',
        }),
      ]),
    ),
    LogFile: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The path to the log file where the step failure root cause was originally recorded.',
        }),
      ]),
    ),
  },
  {
    ref: 'FailureDetails',
    description:
      'The details of the step failure. The service attempts to detect the root cause for many common failures.',
  },
)

export type FailureDetails = Static<typeof FailureDetailsSchema>

export const StepTimelineSchema = Type.Object(
  {
    CreationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time when the cluster step was created.' }),
      ]),
    ),
    StartDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time when the cluster step execution started.' }),
      ]),
    ),
    EndDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time when the cluster step execution completed or failed.',
        }),
      ]),
    ),
  },
  { ref: 'StepTimeline', description: 'The timeline of the cluster step lifecycle.' },
)

export type StepTimeline = Static<typeof StepTimelineSchema>

export const StepStatusSchema = Type.Object(
  {
    State: Type.Optional(
      Type.Intersect([
        StepStateSchema,
        Type.Any({ description: 'The execution state of the cluster step.' }),
      ]),
    ),
    StateChangeReason: Type.Optional(
      Type.Intersect([
        StepStateChangeReasonSchema,
        Type.Any({ description: 'The reason for the step execution status change.' }),
      ]),
    ),
    FailureDetails: Type.Optional(
      Type.Intersect([
        FailureDetailsSchema,
        Type.Any({
          description:
            'The details for the step failure including reason, message, and log file path where the root cause was identified.',
        }),
      ]),
    ),
    Timeline: Type.Optional(
      Type.Intersect([
        StepTimelineSchema,
        Type.Any({ description: 'The timeline of the cluster step status over time.' }),
      ]),
    ),
  },
  { ref: 'StepStatus', description: 'The execution status details of the cluster step.' },
)

export type StepStatus = Static<typeof StepStatusSchema>

export const StepSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        StepIdSchema,
        Type.Any({ description: 'The identifier of the cluster step.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the cluster step.' })]),
    ),
    Config: Type.Optional(
      Type.Intersect([
        HadoopStepConfigSchema,
        Type.Any({ description: 'The Hadoop job configuration of the cluster step.' }),
      ]),
    ),
    ActionOnFailure: Type.Optional(
      Type.Intersect([
        ActionOnFailureSchema,
        Type.Any({
          description:
            "<p>The action to take when the cluster step fails. Possible values are <code>TERMINATE_CLUSTER</code>, <code>CANCEL_AND_WAIT</code>, and <code>CONTINUE</code>. <code>TERMINATE_JOB_FLOW</code> is provided for backward compatibility. We recommend using <code>TERMINATE_CLUSTER</code> instead.</p> <p>If a cluster's <code>StepConcurrencyLevel</code> is greater than <code>1</code>, do not use <code>AddJobFlowSteps</code> to submit a step with this parameter set to <code>CANCEL_AND_WAIT</code> or <code>TERMINATE_CLUSTER</code>. The step is not submitted and the action fails with a message that the <code>ActionOnFailure</code> setting is not valid.</p> <p>If you change a cluster's <code>StepConcurrencyLevel</code> to be greater than 1 while a step is running, the <code>ActionOnFailure</code> parameter may not behave as you expect. In this case, for a step that fails with this parameter set to <code>CANCEL_AND_WAIT</code>, pending steps and the running step are not canceled; for a step that fails with this parameter set to <code>TERMINATE_CLUSTER</code>, the cluster does not terminate.</p>",
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StepStatusSchema,
        Type.Any({ description: 'The current execution status details of the cluster step.' }),
      ]),
    ),
    ExecutionRoleArn: Type.Optional(
      Type.Intersect([
        OptionalArnTypeSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the runtime role for a step on the cluster. The runtime role can be a cross-account IAM role. The runtime role ARN is a combination of account ID, role name, and role type using the following format: <code>arn:partition:service:region:account:resource</code>. </p> <p>For example, <code>arn:aws:iam::1234567890:role/ReadOnly</code> is a correctly formatted runtime role ARN.</p>',
        }),
      ]),
    ),
  },
  { ref: 'Step', description: 'This represents a step in a cluster.' },
)

export type Step = Static<typeof StepSchema>

export const DescribeStepOutputSchema = Type.Object(
  {
    Step: Type.Optional(
      Type.Intersect([
        StepSchema,
        Type.Any({ description: 'The step details for the requested step identifier.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeStepOutput',
    description: 'This output contains the description of the cluster step.',
  },
)

export type DescribeStepOutput = Static<typeof DescribeStepOutputSchema>

export const DescribeStepInputSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      ClusterIdSchema,
      Type.Any({ description: 'The identifier of the cluster with steps to describe.' }),
    ]),
    StepId: Type.Intersect([
      StepIdSchema,
      Type.Any({ description: 'The identifier of the step to describe.' }),
    ]),
  },
  { ref: 'DescribeStepInput', description: 'This input determines which step to describe.' },
)

export type DescribeStepInput = Static<typeof DescribeStepInputSchema>

export const StudioSchema = Type.Object(
  {
    StudioId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The ID of the Amazon EMR Studio.' }),
      ]),
    ),
    StudioArn: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the Amazon EMR Studio.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The name of the Amazon EMR Studio.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The detailed description of the Amazon EMR Studio.' }),
      ]),
    ),
    AuthMode: Type.Optional(
      Type.Intersect([
        AuthModeSchema,
        Type.Any({
          description:
            'Specifies whether the Amazon EMR Studio authenticates users using IAM or IAM Identity Center.',
        }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The ID of the VPC associated with the Amazon EMR Studio.' }),
      ]),
    ),
    SubnetIds: Type.Optional(
      Type.Intersect([
        SubnetIdListSchema,
        Type.Any({
          description: 'The list of IDs of the subnets associated with the Amazon EMR Studio.',
        }),
      ]),
    ),
    ServiceRole: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({ description: 'The name of the IAM role assumed by the Amazon EMR Studio.' }),
      ]),
    ),
    UserRole: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The name of the IAM role assumed by users logged in to the Amazon EMR Studio. A Studio only requires a <code>UserRole</code> when you use IAM authentication.',
        }),
      ]),
    ),
    WorkspaceSecurityGroupId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The ID of the Workspace security group associated with the Amazon EMR Studio. The Workspace security group allows outbound network traffic to resources in the Engine security group and to the internet.',
        }),
      ]),
    ),
    EngineSecurityGroupId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The ID of the Engine security group associated with the Amazon EMR Studio. The Engine security group allows inbound network traffic from resources in the Workspace security group.',
        }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({ description: 'The unique access URL of the Amazon EMR Studio.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time the Amazon EMR Studio was created.' }),
      ]),
    ),
    DefaultS3Location: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The Amazon S3 location to back up Amazon EMR Studio Workspaces and notebook files.',
        }),
      ]),
    ),
    IdpAuthUrl: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            "Your identity provider's authentication endpoint. Amazon EMR Studio redirects federated users to this endpoint for authentication when logging in to a Studio with the Studio URL.",
        }),
      ]),
    ),
    IdpRelayStateParameterName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description: "The name of your identity provider's <code>RelayState</code> parameter.",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A list of tags associated with the Amazon EMR Studio.' }),
      ]),
    ),
  },
  {
    ref: 'Studio',
    description: 'Details for an Amazon EMR Studio including ID, creation time, name, and so on.',
  },
)

export type Studio = Static<typeof StudioSchema>

export const DescribeStudioOutputSchema = Type.Object(
  {
    Studio: Type.Optional(
      Type.Intersect([StudioSchema, Type.Any({ description: 'The Amazon EMR Studio details.' })]),
    ),
  },
  { ref: 'DescribeStudioOutput' },
)

export type DescribeStudioOutput = Static<typeof DescribeStudioOutputSchema>

export const DescribeStudioInputSchema = Type.Object(
  {
    StudioId: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({ description: 'The Amazon EMR Studio ID.' }),
    ]),
  },
  { ref: 'DescribeStudioInput' },
)

export type DescribeStudioInput = Static<typeof DescribeStudioInputSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const AutoTerminationPolicySchema = Type.Object(
  {
    IdleTimeout: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'Specifies the amount of idle time in seconds after which the cluster automatically terminates. You can specify a minimum of 60 seconds and a maximum of 604800 seconds (seven days).',
        }),
      ]),
    ),
  },
  {
    ref: 'AutoTerminationPolicy',
    description:
      'An auto-termination policy for an Amazon EMR cluster. An auto-termination policy defines the amount of idle time in seconds after which a cluster automatically terminates. For alternative cluster termination options, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-termination.html">Control cluster termination</a>.',
  },
)

export type AutoTerminationPolicy = Static<typeof AutoTerminationPolicySchema>

export const GetAutoTerminationPolicyOutputSchema = Type.Object(
  {
    AutoTerminationPolicy: Type.Optional(
      Type.Intersect([
        AutoTerminationPolicySchema,
        Type.Any({
          description:
            'Specifies the auto-termination policy that is attached to an Amazon EMR cluster. ',
        }),
      ]),
    ),
  },
  { ref: 'GetAutoTerminationPolicyOutput' },
)

export type GetAutoTerminationPolicyOutput = Static<typeof GetAutoTerminationPolicyOutputSchema>

export const GetAutoTerminationPolicyInputSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      ClusterIdSchema,
      Type.Any({
        description:
          'Specifies the ID of the Amazon EMR cluster for which the auto-termination policy will be fetched.',
      }),
    ]),
  },
  { ref: 'GetAutoTerminationPolicyInput' },
)

export type GetAutoTerminationPolicyInput = Static<typeof GetAutoTerminationPolicyInputSchema>

export const PortSchema = Type.Integer({ ref: 'Port', minimum: -1, maximum: 65535 })

export type Port = Static<typeof PortSchema>

export const PortRangeSchema = Type.Object(
  {
    MinRange: Type.Intersect([
      PortSchema,
      Type.Any({ description: 'The smallest port number in a specified range of port numbers.' }),
    ]),
    MaxRange: Type.Optional(
      Type.Intersect([
        PortSchema,
        Type.Any({ description: 'The smallest port number in a specified range of port numbers.' }),
      ]),
    ),
  },
  {
    ref: 'PortRange',
    description:
      'A list of port ranges that are permitted to allow inbound traffic from all public IP addresses. To specify a single port, use the same value for <code>MinRange</code> and <code>MaxRange</code>.',
  },
)

export type PortRange = Static<typeof PortRangeSchema>

export const PortRangesSchema = Type.Array(PortRangeSchema, { ref: 'PortRanges' })

export type PortRanges = Static<typeof PortRangesSchema>

export const BlockPublicAccessConfigurationSchema = Type.Object(
  {
    BlockPublicSecurityGroupRules: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Indicates whether Amazon EMR block public access is enabled (<code>true</code>) or disabled (<code>false</code>). By default, the value is <code>false</code> for accounts that have created EMR clusters before July 2019. For accounts created after this, the default is <code>true</code>.',
      }),
    ]),
    PermittedPublicSecurityGroupRuleRanges: Type.Optional(
      Type.Intersect([
        PortRangesSchema,
        Type.Any({
          description:
            '<p>Specifies ports and port ranges that are permitted to have security group rules that allow inbound traffic from all public sources. For example, if Port 23 (Telnet) is specified for <code>PermittedPublicSecurityGroupRuleRanges</code>, Amazon EMR allows cluster creation if a security group associated with the cluster has a rule that allows inbound traffic on Port 23 from IPv4 0.0.0.0/0 or IPv6 port ::/0 as the source.</p> <p>By default, Port 22, which is used for SSH access to the cluster EC2 instances, is in the list of <code>PermittedPublicSecurityGroupRuleRanges</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'BlockPublicAccessConfiguration',
    description:
      "A configuration for Amazon EMR block public access. When <code>BlockPublicSecurityGroupRules</code> is set to <code>true</code>, Amazon EMR prevents cluster creation if one of the cluster's security groups has a rule that allows inbound traffic from 0.0.0.0/0 or ::/0 on a port, unless the port is specified as an exception using <code>PermittedPublicSecurityGroupRuleRanges</code>.",
  },
)

export type BlockPublicAccessConfiguration = Static<typeof BlockPublicAccessConfigurationSchema>

export const BlockPublicAccessConfigurationMetadataSchema = Type.Object(
  {
    CreationDateTime: Type.Intersect([
      DateSchema,
      Type.Any({ description: 'The date and time that the configuration was created.' }),
    ]),
    CreatedByArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description: 'The Amazon Resource Name that created or last modified the configuration.',
      }),
    ]),
  },
  {
    ref: 'BlockPublicAccessConfigurationMetadata',
    description:
      'Properties that describe the Amazon Web Services principal that created the <code>BlockPublicAccessConfiguration</code> using the <code>PutBlockPublicAccessConfiguration</code> action as well as the date and time that the configuration was created. Each time a configuration for block public access is updated, Amazon EMR updates this metadata.',
  },
)

export type BlockPublicAccessConfigurationMetadata = Static<
  typeof BlockPublicAccessConfigurationMetadataSchema
>

export const GetBlockPublicAccessConfigurationOutputSchema = Type.Object(
  {
    BlockPublicAccessConfiguration: Type.Intersect([
      BlockPublicAccessConfigurationSchema,
      Type.Any({
        description:
          '<p>A configuration for Amazon EMR block public access. The configuration applies to all clusters created in your account for the current Region. The configuration specifies whether block public access is enabled. If block public access is enabled, security groups associated with the cluster cannot have rules that allow inbound traffic from 0.0.0.0/0 or ::/0 on a port, unless the port is specified as an exception using <code>PermittedPublicSecurityGroupRuleRanges</code> in the <code>BlockPublicAccessConfiguration</code>. By default, Port 22 (SSH) is an exception, and public access is allowed on this port. You can change this by updating the block public access configuration to remove the exception.</p> <note> <p>For accounts that created clusters in a Region before November 25, 2019, block public access is disabled by default in that Region. To use this feature, you must manually enable and configure it. For accounts that did not create an EMR cluster in a Region before this date, block public access is enabled by default in that Region.</p> </note>',
      }),
    ]),
    BlockPublicAccessConfigurationMetadata: Type.Intersect([
      BlockPublicAccessConfigurationMetadataSchema,
      Type.Any({
        description:
          'Properties that describe the Amazon Web Services principal that created the <code>BlockPublicAccessConfiguration</code> using the <code>PutBlockPublicAccessConfiguration</code> action as well as the date and time that the configuration was created. Each time a configuration for block public access is updated, Amazon EMR updates this metadata.',
      }),
    ]),
  },
  { ref: 'GetBlockPublicAccessConfigurationOutput' },
)

export type GetBlockPublicAccessConfigurationOutput = Static<
  typeof GetBlockPublicAccessConfigurationOutputSchema
>

export const GetBlockPublicAccessConfigurationInputSchema = Type.Object(
  {},
  { ref: 'GetBlockPublicAccessConfigurationInput' },
)

export type GetBlockPublicAccessConfigurationInput = Static<
  typeof GetBlockPublicAccessConfigurationInputSchema
>

export const UsernamePasswordSchema = Type.Object(
  {
    Username: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The username associated with the temporary credentials that you use to connect to cluster endpoints.',
        }),
      ]),
    ),
    Password: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The password associated with the temporary credentials that you use to connect to cluster endpoints.',
        }),
      ]),
    ),
  },
  {
    ref: 'UsernamePassword',
    description: 'The username and password that you use to connect to cluster endpoints.',
  },
)

export type UsernamePassword = Static<typeof UsernamePasswordSchema>

export const CredentialsSchema = Type.Object(
  {
    UsernamePassword: Type.Optional(
      Type.Intersect([
        UsernamePasswordSchema,
        Type.Any({
          description: 'The username and password that you use to connect to cluster endpoints.',
        }),
      ]),
    ),
  },
  {
    ref: 'Credentials',
    description:
      'The credentials that you can use to connect to cluster endpoints. Credentials consist of a username and a password.',
  },
)

export type Credentials = Static<typeof CredentialsSchema>

export const GetClusterSessionCredentialsOutputSchema = Type.Object(
  {
    Credentials: Type.Optional(
      Type.Intersect([
        CredentialsSchema,
        Type.Any({
          description:
            'The credentials that you can use to connect to cluster endpoints that support username and password authentication.',
        }),
      ]),
    ),
    ExpiresAt: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The time when the credentials that are returned by the <code>GetClusterSessionCredentials</code> API expire.',
        }),
      ]),
    ),
  },
  { ref: 'GetClusterSessionCredentialsOutput' },
)

export type GetClusterSessionCredentialsOutput = Static<
  typeof GetClusterSessionCredentialsOutputSchema
>

export const GetClusterSessionCredentialsInputSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({ description: 'The unique identifier of the cluster.' }),
    ]),
    ExecutionRoleArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the runtime role for interactive workload submission on the cluster. The runtime role can be a cross-account IAM role. The runtime role ARN is a combination of account ID, role name, and role type using the following format: <code>arn:partition:service:region:account:resource</code>.',
      }),
    ]),
  },
  { ref: 'GetClusterSessionCredentialsInput' },
)

export type GetClusterSessionCredentialsInput = Static<
  typeof GetClusterSessionCredentialsInputSchema
>

export const ComputeLimitsUnitTypeSchema = Type.Union(
  [Type.Literal('InstanceFleetUnits'), Type.Literal('Instances'), Type.Literal('VCPU')],
  { ref: 'ComputeLimitsUnitType' },
)

export type ComputeLimitsUnitType = Static<typeof ComputeLimitsUnitTypeSchema>

export const ComputeLimitsSchema = Type.Object(
  {
    UnitType: Type.Intersect([
      ComputeLimitsUnitTypeSchema,
      Type.Any({ description: ' The unit type used for specifying a managed scaling policy. ' }),
    ]),
    MinimumCapacityUnits: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          ' The lower boundary of EC2 units. It is measured through vCPU cores or instances for instance groups and measured through units for instance fleets. Managed scaling activities are not allowed beyond this boundary. The limit only applies to the core and task nodes. The master node cannot be scaled after initial configuration. ',
      }),
    ]),
    MaximumCapacityUnits: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          ' The upper boundary of EC2 units. It is measured through vCPU cores or instances for instance groups and measured through units for instance fleets. Managed scaling activities are not allowed beyond this boundary. The limit only applies to the core and task nodes. The master node cannot be scaled after initial configuration. ',
      }),
    ]),
    MaximumOnDemandCapacityUnits: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The upper boundary of On-Demand EC2 units. It is measured through vCPU cores or instances for instance groups and measured through units for instance fleets. The On-Demand units are not allowed to scale beyond this boundary. The parameter is used to split capacity allocation between On-Demand and Spot Instances. ',
        }),
      ]),
    ),
    MaximumCoreCapacityUnits: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The upper boundary of EC2 units for core node type in a cluster. It is measured through vCPU cores or instances for instance groups and measured through units for instance fleets. The core units are not allowed to scale beyond this boundary. The parameter is used to split capacity allocation between core and task nodes. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ComputeLimits',
    description:
      ' The EC2 unit limits for a managed scaling policy. The managed scaling activity of a cluster can not be above or below these limits. The limit only applies to the core and task nodes. The master node cannot be scaled after initial configuration. ',
  },
)

export type ComputeLimits = Static<typeof ComputeLimitsSchema>

export const ManagedScalingPolicySchema = Type.Object(
  {
    ComputeLimits: Type.Optional(
      Type.Intersect([
        ComputeLimitsSchema,
        Type.Any({
          description:
            'The EC2 unit limits for a managed scaling policy. The managed scaling activity of a cluster is not allowed to go above or below these limits. The limit only applies to the core and task nodes. The master node cannot be scaled after initial configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'ManagedScalingPolicy',
    description:
      ' Managed scaling policy for an Amazon EMR cluster. The policy specifies the limits for resources that can be added or terminated from a cluster. The policy only applies to the core and task nodes. The master node cannot be scaled after initial configuration. ',
  },
)

export type ManagedScalingPolicy = Static<typeof ManagedScalingPolicySchema>

export const GetManagedScalingPolicyOutputSchema = Type.Object(
  {
    ManagedScalingPolicy: Type.Optional(
      Type.Intersect([
        ManagedScalingPolicySchema,
        Type.Any({
          description:
            'Specifies the managed scaling policy that is attached to an Amazon EMR cluster. ',
        }),
      ]),
    ),
  },
  { ref: 'GetManagedScalingPolicyOutput' },
)

export type GetManagedScalingPolicyOutput = Static<typeof GetManagedScalingPolicyOutputSchema>

export const GetManagedScalingPolicyInputSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      ClusterIdSchema,
      Type.Any({
        description:
          'Specifies the ID of the cluster for which the managed scaling policy will be fetched. ',
      }),
    ]),
  },
  { ref: 'GetManagedScalingPolicyInput' },
)

export type GetManagedScalingPolicyInput = Static<typeof GetManagedScalingPolicyInputSchema>

export const SessionMappingDetailSchema = Type.Object(
  {
    StudioId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The ID of the Amazon EMR Studio.' }),
      ]),
    ),
    IdentityId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The globally unique identifier (GUID) of the user or group.' }),
      ]),
    ),
    IdentityName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The name of the user or group. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserName">UserName</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-DisplayName">DisplayName</a> in the <i>IAM Identity Center Identity Store API Reference</i>.',
        }),
      ]),
    ),
    IdentityType: Type.Optional(
      Type.Intersect([
        IdentityTypeSchema,
        Type.Any({
          description:
            'Specifies whether the identity mapped to the Amazon EMR Studio is a user or a group.',
        }),
      ]),
    ),
    SessionPolicyArn: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the session policy associated with the user or group.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time the session mapping was created.' }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time the session mapping was last modified.' }),
      ]),
    ),
  },
  {
    ref: 'SessionMappingDetail',
    description:
      'Details for an Amazon EMR Studio session mapping including creation time, user or group ID, Studio ID, and so on.',
  },
)

export type SessionMappingDetail = Static<typeof SessionMappingDetailSchema>

export const GetStudioSessionMappingOutputSchema = Type.Object(
  {
    SessionMapping: Type.Optional(
      Type.Intersect([
        SessionMappingDetailSchema,
        Type.Any({
          description:
            'The session mapping details for the specified Amazon EMR Studio and identity, including session policy ARN and creation time.',
        }),
      ]),
    ),
  },
  { ref: 'GetStudioSessionMappingOutput' },
)

export type GetStudioSessionMappingOutput = Static<typeof GetStudioSessionMappingOutputSchema>

export const GetStudioSessionMappingInputSchema = Type.Object(
  {
    StudioId: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({ description: 'The ID of the Amazon EMR Studio.' }),
    ]),
    IdentityId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The globally unique identifier (GUID) of the user or group. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserId">UserId</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-GroupId">GroupId</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified.',
        }),
      ]),
    ),
    IdentityName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The name of the user or group to fetch. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserName">UserName</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-DisplayName">DisplayName</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified.',
        }),
      ]),
    ),
    IdentityType: Type.Intersect([
      IdentityTypeSchema,
      Type.Any({ description: 'Specifies whether the identity to fetch is a user or a group.' }),
    ]),
  },
  { ref: 'GetStudioSessionMappingInput' },
)

export type GetStudioSessionMappingInput = Static<typeof GetStudioSessionMappingInputSchema>

export const CommandSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the command.' })]),
    ),
    ScriptPath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon S3 location of the command script.' }),
      ]),
    ),
    Args: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'Arguments for Amazon EMR to pass to the command for execution.' }),
      ]),
    ),
  },
  { ref: 'Command', description: 'An entity describing an executable that runs on a cluster.' },
)

export type Command = Static<typeof CommandSchema>

export const CommandListSchema = Type.Array(CommandSchema, { ref: 'CommandList' })

export type CommandList = Static<typeof CommandListSchema>

export const MarkerSchema = Type.String({ ref: 'Marker' })

export type Marker = Static<typeof MarkerSchema>

export const ListBootstrapActionsOutputSchema = Type.Object(
  {
    BootstrapActions: Type.Optional(
      Type.Intersect([
        CommandListSchema,
        Type.Any({ description: 'The bootstrap actions associated with the cluster.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListBootstrapActionsOutput',
    description: 'This output contains the bootstrap actions detail.',
  },
)

export type ListBootstrapActionsOutput = Static<typeof ListBootstrapActionsOutputSchema>

export const ListBootstrapActionsInputSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      ClusterIdSchema,
      Type.Any({ description: 'The cluster identifier for the bootstrap actions to list.' }),
    ]),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListBootstrapActionsInput',
    description: 'This input determines which bootstrap actions to retrieve.',
  },
)

export type ListBootstrapActionsInput = Static<typeof ListBootstrapActionsInputSchema>

export const ClusterSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ClusterIdSchema,
        Type.Any({ description: 'The unique identifier for the cluster.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the cluster.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ClusterStatusSchema,
        Type.Any({ description: 'The details about the current status of the cluster.' }),
      ]),
    ),
    NormalizedInstanceHours: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'An approximation of the cost of the cluster, represented in m1.small/hours. This value is incremented one time for every hour an m1.small instance runs. Larger instances are weighted more, so an EC2 instance that is roughly four times more expensive would result in the normalized instance hours being incremented by four. This result is only an approximation and does not reflect the actual billing rate.',
        }),
      ]),
    ),
    ClusterArn: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({ description: 'The Amazon Resource Name of the cluster.' }),
      ]),
    ),
    OutpostArn: Type.Optional(
      Type.Intersect([
        OptionalArnTypeSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (ARN) of the Outpost where the cluster is launched. ',
        }),
      ]),
    ),
  },
  { ref: 'ClusterSummary', description: 'The summary description of the cluster.' },
)

export type ClusterSummary = Static<typeof ClusterSummarySchema>

export const ClusterSummaryListSchema = Type.Array(ClusterSummarySchema, {
  ref: 'ClusterSummaryList',
})

export type ClusterSummaryList = Static<typeof ClusterSummaryListSchema>

export const ListClustersOutputSchema = Type.Object(
  {
    Clusters: Type.Optional(
      Type.Intersect([
        ClusterSummaryListSchema,
        Type.Any({
          description: 'The list of clusters for the account based on the given filters.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListClustersOutput',
    description:
      'This contains a ClusterSummaryList with the cluster details; for example, the cluster IDs, names, and status.',
  },
)

export type ListClustersOutput = Static<typeof ListClustersOutputSchema>

export const ClusterStateListSchema = Type.Array(ClusterStateSchema, { ref: 'ClusterStateList' })

export type ClusterStateList = Static<typeof ClusterStateListSchema>

export const ListClustersInputSchema = Type.Object(
  {
    CreatedAfter: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The creation date and time beginning value filter for listing clusters.',
        }),
      ]),
    ),
    CreatedBefore: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The creation date and time end value filter for listing clusters.',
        }),
      ]),
    ),
    ClusterStates: Type.Optional(
      Type.Intersect([
        ClusterStateListSchema,
        Type.Any({
          description:
            'The cluster state filters to apply when listing clusters. Clusters that change state while this action runs may be not be returned as expected in the list of clusters.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListClustersInput',
    description:
      'This input determines how the ListClusters action filters the list of clusters that it returns.',
  },
)

export type ListClustersInput = Static<typeof ListClustersInputSchema>

export const InstanceFleetStateSchema = Type.Union(
  [
    Type.Literal('PROVISIONING'),
    Type.Literal('BOOTSTRAPPING'),
    Type.Literal('RUNNING'),
    Type.Literal('RESIZING'),
    Type.Literal('SUSPENDED'),
    Type.Literal('TERMINATING'),
    Type.Literal('TERMINATED'),
  ],
  { ref: 'InstanceFleetState' },
)

export type InstanceFleetState = Static<typeof InstanceFleetStateSchema>

export const InstanceFleetStateChangeReasonCodeSchema = Type.Union(
  [
    Type.Literal('INTERNAL_ERROR'),
    Type.Literal('VALIDATION_ERROR'),
    Type.Literal('INSTANCE_FAILURE'),
    Type.Literal('CLUSTER_TERMINATED'),
  ],
  { ref: 'InstanceFleetStateChangeReasonCode' },
)

export type InstanceFleetStateChangeReasonCode = Static<
  typeof InstanceFleetStateChangeReasonCodeSchema
>

export const InstanceFleetStateChangeReasonSchema = Type.Object(
  {
    Code: Type.Optional(
      Type.Intersect([
        InstanceFleetStateChangeReasonCodeSchema,
        Type.Any({ description: 'A code corresponding to the reason the state change occurred.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'An explanatory message.' })]),
    ),
  },
  {
    ref: 'InstanceFleetStateChangeReason',
    description:
      '<p>Provides status change reason details for the instance fleet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  },
)

export type InstanceFleetStateChangeReason = Static<typeof InstanceFleetStateChangeReasonSchema>

export const InstanceFleetTimelineSchema = Type.Object(
  {
    CreationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time and date the instance fleet was created.' }),
      ]),
    ),
    ReadyDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time and date the instance fleet was ready to run jobs.' }),
      ]),
    ),
    EndDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time and date the instance fleet terminated.' }),
      ]),
    ),
  },
  {
    ref: 'InstanceFleetTimeline',
    description:
      '<p>Provides historical timestamps for the instance fleet, including the time of creation, the time it became ready to run jobs, and the time of termination.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  },
)

export type InstanceFleetTimeline = Static<typeof InstanceFleetTimelineSchema>

export const InstanceFleetStatusSchema = Type.Object(
  {
    State: Type.Optional(
      Type.Intersect([
        InstanceFleetStateSchema,
        Type.Any({
          description:
            "<p>A code representing the instance fleet status.</p> <ul> <li> <p> <code>PROVISIONING</code>—The instance fleet is provisioning EC2 resources and is not yet ready to run jobs.</p> </li> <li> <p> <code>BOOTSTRAPPING</code>—EC2 instances and other resources have been provisioned and the bootstrap actions specified for the instances are underway.</p> </li> <li> <p> <code>RUNNING</code>—EC2 instances and other resources are running. They are either executing jobs or waiting to execute jobs.</p> </li> <li> <p> <code>RESIZING</code>—A resize operation is underway. EC2 instances are either being added or removed.</p> </li> <li> <p> <code>SUSPENDED</code>—A resize operation could not complete. Existing EC2 instances are running, but instances can't be added or removed.</p> </li> <li> <p> <code>TERMINATING</code>—The instance fleet is terminating EC2 instances.</p> </li> <li> <p> <code>TERMINATED</code>—The instance fleet is no longer active, and all EC2 instances have been terminated.</p> </li> </ul>",
        }),
      ]),
    ),
    StateChangeReason: Type.Optional(
      Type.Intersect([
        InstanceFleetStateChangeReasonSchema,
        Type.Any({ description: 'Provides status change reason details for the instance fleet.' }),
      ]),
    ),
    Timeline: Type.Optional(
      Type.Intersect([
        InstanceFleetTimelineSchema,
        Type.Any({
          description:
            'Provides historical timestamps for the instance fleet, including the time of creation, the time it became ready to run jobs, and the time of termination.',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceFleetStatus',
    description:
      '<p>The status of the instance fleet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  },
)

export type InstanceFleetStatus = Static<typeof InstanceFleetStatusSchema>

export const EbsBlockDeviceSchema = Type.Object(
  {
    VolumeSpecification: Type.Optional(
      Type.Intersect([
        VolumeSpecificationSchema,
        Type.Any({
          description:
            'EBS volume specifications such as volume type, IOPS, size (GiB) and throughput (MiB/s) that are requested for the EBS volume attached to an EC2 instance in the cluster.',
        }),
      ]),
    ),
    Device: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The device name that is exposed to the instance, such as /dev/sdh.',
        }),
      ]),
    ),
  },
  {
    ref: 'EbsBlockDevice',
    description: 'Configuration of requested EBS block device associated with the instance group.',
  },
)

export type EbsBlockDevice = Static<typeof EbsBlockDeviceSchema>

export const EbsBlockDeviceListSchema = Type.Array(EbsBlockDeviceSchema, {
  ref: 'EbsBlockDeviceList',
})

export type EbsBlockDeviceList = Static<typeof EbsBlockDeviceListSchema>

export const InstanceTypeSpecificationSchema = Type.Object(
  {
    InstanceType: Type.Optional(
      Type.Intersect([
        InstanceTypeSchema,
        Type.Any({ description: 'The EC2 instance type, for example <code>m3.xlarge</code>.' }),
      ]),
    ),
    WeightedCapacity: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            'The number of units that a provisioned instance of this type provides toward fulfilling the target capacities defined in <a>InstanceFleetConfig</a>. Capacity values represent performance characteristics such as vCPUs, memory, or I/O. If not specified, the default value is 1.',
        }),
      ]),
    ),
    BidPrice: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The bid price for each EC2 Spot Instance type as defined by <code>InstanceType</code>. Expressed in USD.',
        }),
      ]),
    ),
    BidPriceAsPercentageOfOnDemandPrice: Type.Optional(
      Type.Intersect([
        NonNegativeDoubleSchema,
        Type.Any({
          description:
            'The bid price, as a percentage of On-Demand price, for each EC2 Spot Instance as defined by <code>InstanceType</code>. Expressed as a number (for example, 20 specifies 20%).',
        }),
      ]),
    ),
    Configurations: Type.Optional(
      Type.Intersect([
        ConfigurationListSchema,
        Type.Any({
          description:
            'A configuration classification that applies when provisioning cluster instances, which can include configurations for applications and software bundled with Amazon EMR.',
        }),
      ]),
    ),
    EbsBlockDevices: Type.Optional(
      Type.Intersect([
        EbsBlockDeviceListSchema,
        Type.Any({
          description:
            'The configuration of Amazon Elastic Block Store (Amazon EBS) attached to each instance as defined by <code>InstanceType</code>.',
        }),
      ]),
    ),
    EbsOptimized: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            'Evaluates to <code>TRUE</code> when the specified <code>InstanceType</code> is EBS-optimized.',
        }),
      ]),
    ),
    CustomAmiId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The custom AMI ID to use for the instance type.' }),
      ]),
    ),
  },
  {
    ref: 'InstanceTypeSpecification',
    description:
      '<p>The configuration specification for each instance type in an instance fleet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  },
)

export type InstanceTypeSpecification = Static<typeof InstanceTypeSpecificationSchema>

export const InstanceTypeSpecificationListSchema = Type.Array(InstanceTypeSpecificationSchema, {
  ref: 'InstanceTypeSpecificationList',
})

export type InstanceTypeSpecificationList = Static<typeof InstanceTypeSpecificationListSchema>

export const InstanceFleetSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        InstanceFleetIdSchema,
        Type.Any({ description: 'The unique identifier of the instance fleet.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'A friendly name for the instance fleet.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        InstanceFleetStatusSchema,
        Type.Any({ description: 'The current status of the instance fleet. ' }),
      ]),
    ),
    InstanceFleetType: Type.Optional(
      Type.Intersect([
        InstanceFleetTypeSchema,
        Type.Any({
          description:
            'The node type that the instance fleet hosts. Valid values are MASTER, CORE, or TASK. ',
        }),
      ]),
    ),
    TargetOnDemandCapacity: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            '<p>The target capacity of On-Demand units for the instance fleet, which determines how many On-Demand Instances to provision. When the instance fleet launches, Amazon EMR tries to provision On-Demand Instances as specified by <a>InstanceTypeConfig</a>. Each instance configuration has a specified <code>WeightedCapacity</code>. When an On-Demand Instance is provisioned, the <code>WeightedCapacity</code> units count toward the target capacity. Amazon EMR provisions instances until the target capacity is totally fulfilled, even if this results in an overage. For example, if there are 2 units remaining to fulfill capacity, and Amazon EMR can only provision an instance with a <code>WeightedCapacity</code> of 5 units, the instance is provisioned, and the target capacity is exceeded by 3 units. You can use <a>InstanceFleet$ProvisionedOnDemandCapacity</a> to determine the Spot capacity units that have been provisioned for the instance fleet.</p> <note> <p>If not specified or set to 0, only Spot Instances are provisioned for the instance fleet using <code>TargetSpotCapacity</code>. At least one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> should be greater than 0. For a master instance fleet, only one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> can be specified, and its value must be 1.</p> </note>',
        }),
      ]),
    ),
    TargetSpotCapacity: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            '<p>The target capacity of Spot units for the instance fleet, which determines how many Spot Instances to provision. When the instance fleet launches, Amazon EMR tries to provision Spot Instances as specified by <a>InstanceTypeConfig</a>. Each instance configuration has a specified <code>WeightedCapacity</code>. When a Spot instance is provisioned, the <code>WeightedCapacity</code> units count toward the target capacity. Amazon EMR provisions instances until the target capacity is totally fulfilled, even if this results in an overage. For example, if there are 2 units remaining to fulfill capacity, and Amazon EMR can only provision an instance with a <code>WeightedCapacity</code> of 5 units, the instance is provisioned, and the target capacity is exceeded by 3 units. You can use <a>InstanceFleet$ProvisionedSpotCapacity</a> to determine the Spot capacity units that have been provisioned for the instance fleet.</p> <note> <p>If not specified or set to 0, only On-Demand Instances are provisioned for the instance fleet. At least one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> should be greater than 0. For a master instance fleet, only one of <code>TargetSpotCapacity</code> and <code>TargetOnDemandCapacity</code> can be specified, and its value must be 1.</p> </note>',
        }),
      ]),
    ),
    ProvisionedOnDemandCapacity: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            'The number of On-Demand units that have been provisioned for the instance fleet to fulfill <code>TargetOnDemandCapacity</code>. This provisioned capacity might be less than or greater than <code>TargetOnDemandCapacity</code>.',
        }),
      ]),
    ),
    ProvisionedSpotCapacity: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            'The number of Spot units that have been provisioned for this instance fleet to fulfill <code>TargetSpotCapacity</code>. This provisioned capacity might be less than or greater than <code>TargetSpotCapacity</code>.',
        }),
      ]),
    ),
    InstanceTypeSpecifications: Type.Optional(
      Type.Intersect([
        InstanceTypeSpecificationListSchema,
        Type.Any({
          description:
            'An array of specifications for the instance types that comprise an instance fleet.',
        }),
      ]),
    ),
    LaunchSpecifications: Type.Optional(
      Type.Intersect([
        InstanceFleetProvisioningSpecificationsSchema,
        Type.Any({ description: 'Describes the launch specification for an instance fleet. ' }),
      ]),
    ),
    ResizeSpecifications: Type.Optional(
      Type.Intersect([
        InstanceFleetResizingSpecificationsSchema,
        Type.Any({ description: 'The resize specification for the instance fleet.' }),
      ]),
    ),
  },
  {
    ref: 'InstanceFleet',
    description:
      '<p>Describes an instance fleet, which is a group of EC2 instances that host a particular node type (master, core, or task) in an Amazon EMR cluster. Instance fleets can consist of a mix of instance types and On-Demand and Spot Instances, which are provisioned to meet a defined target capacity. </p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  },
)

export type InstanceFleet = Static<typeof InstanceFleetSchema>

export const InstanceFleetListSchema = Type.Array(InstanceFleetSchema, { ref: 'InstanceFleetList' })

export type InstanceFleetList = Static<typeof InstanceFleetListSchema>

export const ListInstanceFleetsOutputSchema = Type.Object(
  {
    InstanceFleets: Type.Optional(
      Type.Intersect([
        InstanceFleetListSchema,
        Type.Any({ description: 'The list of instance fleets for the cluster and given filters.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
      ]),
    ),
  },
  { ref: 'ListInstanceFleetsOutput' },
)

export type ListInstanceFleetsOutput = Static<typeof ListInstanceFleetsOutputSchema>

export const ListInstanceFleetsInputSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      ClusterIdSchema,
      Type.Any({ description: 'The unique identifier of the cluster.' }),
    ]),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
      ]),
    ),
  },
  { ref: 'ListInstanceFleetsInput' },
)

export type ListInstanceFleetsInput = Static<typeof ListInstanceFleetsInputSchema>

export const InstanceGroupIdSchema = Type.String({ ref: 'InstanceGroupId' })

export type InstanceGroupId = Static<typeof InstanceGroupIdSchema>

export const InstanceGroupTypeSchema = Type.Union(
  [Type.Literal('MASTER'), Type.Literal('CORE'), Type.Literal('TASK')],
  { ref: 'InstanceGroupType' },
)

export type InstanceGroupType = Static<typeof InstanceGroupTypeSchema>

export const InstanceGroupStateChangeReasonCodeSchema = Type.Union(
  [
    Type.Literal('INTERNAL_ERROR'),
    Type.Literal('VALIDATION_ERROR'),
    Type.Literal('INSTANCE_FAILURE'),
    Type.Literal('CLUSTER_TERMINATED'),
  ],
  { ref: 'InstanceGroupStateChangeReasonCode' },
)

export type InstanceGroupStateChangeReasonCode = Static<
  typeof InstanceGroupStateChangeReasonCodeSchema
>

export const InstanceGroupStateChangeReasonSchema = Type.Object(
  {
    Code: Type.Optional(
      Type.Intersect([
        InstanceGroupStateChangeReasonCodeSchema,
        Type.Any({ description: 'The programmable code for the state change reason.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status change reason description.' }),
      ]),
    ),
  },
  {
    ref: 'InstanceGroupStateChangeReason',
    description: 'The status change reason details for the instance group.',
  },
)

export type InstanceGroupStateChangeReason = Static<typeof InstanceGroupStateChangeReasonSchema>

export const InstanceGroupTimelineSchema = Type.Object(
  {
    CreationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The creation date and time of the instance group.' }),
      ]),
    ),
    ReadyDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time when the instance group became ready to perform tasks.',
        }),
      ]),
    ),
    EndDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time when the instance group terminated.' }),
      ]),
    ),
  },
  { ref: 'InstanceGroupTimeline', description: 'The timeline of the instance group lifecycle.' },
)

export type InstanceGroupTimeline = Static<typeof InstanceGroupTimelineSchema>

export const InstanceGroupStatusSchema = Type.Object(
  {
    State: Type.Optional(
      Type.Intersect([
        InstanceGroupStateSchema,
        Type.Any({ description: 'The current state of the instance group.' }),
      ]),
    ),
    StateChangeReason: Type.Optional(
      Type.Intersect([
        InstanceGroupStateChangeReasonSchema,
        Type.Any({ description: 'The status change reason details for the instance group.' }),
      ]),
    ),
    Timeline: Type.Optional(
      Type.Intersect([
        InstanceGroupTimelineSchema,
        Type.Any({ description: 'The timeline of the instance group status over time.' }),
      ]),
    ),
  },
  { ref: 'InstanceGroupStatus', description: 'The details of the instance group status.' },
)

export type InstanceGroupStatus = Static<typeof InstanceGroupStatusSchema>

export const InstanceIdSchema = Type.String({ ref: 'InstanceId' })

export type InstanceId = Static<typeof InstanceIdSchema>

export const EC2InstanceIdsListSchema = Type.Array(InstanceIdSchema, { ref: 'EC2InstanceIdsList' })

export type EC2InstanceIdsList = Static<typeof EC2InstanceIdsListSchema>

export const InstanceResizePolicySchema = Type.Object(
  {
    InstancesToTerminate: Type.Optional(
      Type.Intersect([
        EC2InstanceIdsListSchema,
        Type.Any({
          description:
            'Specific list of instances to be terminated when shrinking an instance group.',
        }),
      ]),
    ),
    InstancesToProtect: Type.Optional(
      Type.Intersect([
        EC2InstanceIdsListSchema,
        Type.Any({
          description:
            'Specific list of instances to be protected when shrinking an instance group.',
        }),
      ]),
    ),
    InstanceTerminationTimeout: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Decommissioning timeout override for the specific list of instances to be terminated.',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceResizePolicy',
    description:
      'Custom policy for requesting termination protection or termination of specific instances when shrinking an instance group.',
  },
)

export type InstanceResizePolicy = Static<typeof InstanceResizePolicySchema>

export const ShrinkPolicySchema = Type.Object(
  {
    DecommissionTimeout: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The desired timeout for decommissioning an instance. Overrides the default YARN decommissioning timeout.',
        }),
      ]),
    ),
    InstanceResizePolicy: Type.Optional(
      Type.Intersect([
        InstanceResizePolicySchema,
        Type.Any({
          description:
            'Custom policy for requesting termination protection or termination of specific instances when shrinking an instance group.',
        }),
      ]),
    ),
  },
  {
    ref: 'ShrinkPolicy',
    description:
      'Policy for customizing shrink operations. Allows configuration of decommissioning timeout and targeted instance shrinking.',
  },
)

export type ShrinkPolicy = Static<typeof ShrinkPolicySchema>

export const AutoScalingPolicyStateSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('ATTACHING'),
    Type.Literal('ATTACHED'),
    Type.Literal('DETACHING'),
    Type.Literal('DETACHED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'AutoScalingPolicyState' },
)

export type AutoScalingPolicyState = Static<typeof AutoScalingPolicyStateSchema>

export const AutoScalingPolicyStateChangeReasonCodeSchema = Type.Union(
  [
    Type.Literal('USER_REQUEST'),
    Type.Literal('PROVISION_FAILURE'),
    Type.Literal('CLEANUP_FAILURE'),
  ],
  { ref: 'AutoScalingPolicyStateChangeReasonCode' },
)

export type AutoScalingPolicyStateChangeReasonCode = Static<
  typeof AutoScalingPolicyStateChangeReasonCodeSchema
>

export const AutoScalingPolicyStateChangeReasonSchema = Type.Object(
  {
    Code: Type.Optional(
      Type.Intersect([
        AutoScalingPolicyStateChangeReasonCodeSchema,
        Type.Any({
          description:
            'The code indicating the reason for the change in status.<code>USER_REQUEST</code> indicates that the scaling policy status was changed by a user. <code>PROVISION_FAILURE</code> indicates that the status change was because the policy failed to provision. <code>CLEANUP_FAILURE</code> indicates an error.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A friendly, more verbose message that accompanies an automatic scaling policy state change.',
        }),
      ]),
    ),
  },
  {
    ref: 'AutoScalingPolicyStateChangeReason',
    description: 'The reason for an <a>AutoScalingPolicyStatus</a> change.',
  },
)

export type AutoScalingPolicyStateChangeReason = Static<
  typeof AutoScalingPolicyStateChangeReasonSchema
>

export const AutoScalingPolicyStatusSchema = Type.Object(
  {
    State: Type.Optional(
      Type.Intersect([
        AutoScalingPolicyStateSchema,
        Type.Any({ description: 'Indicates the status of the automatic scaling policy.' }),
      ]),
    ),
    StateChangeReason: Type.Optional(
      Type.Intersect([
        AutoScalingPolicyStateChangeReasonSchema,
        Type.Any({ description: 'The reason for a change in status.' }),
      ]),
    ),
  },
  { ref: 'AutoScalingPolicyStatus', description: 'The status of an automatic scaling policy. ' },
)

export type AutoScalingPolicyStatus = Static<typeof AutoScalingPolicyStatusSchema>

export const AutoScalingPolicyDescriptionSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        AutoScalingPolicyStatusSchema,
        Type.Any({ description: 'The status of an automatic scaling policy. ' }),
      ]),
    ),
    Constraints: Type.Optional(
      Type.Intersect([
        ScalingConstraintsSchema,
        Type.Any({
          description:
            'The upper and lower EC2 instance limits for an automatic scaling policy. Automatic scaling activity will not cause an instance group to grow above or below these limits.',
        }),
      ]),
    ),
    Rules: Type.Optional(
      Type.Intersect([
        ScalingRuleListSchema,
        Type.Any({
          description:
            'The scale-in and scale-out rules that comprise the automatic scaling policy.',
        }),
      ]),
    ),
  },
  {
    ref: 'AutoScalingPolicyDescription',
    description:
      'An automatic scaling policy for a core instance group or task instance group in an Amazon EMR cluster. The automatic scaling policy defines how an instance group dynamically adds and terminates EC2 instances in response to the value of a CloudWatch metric. See <a>PutAutoScalingPolicy</a>.',
  },
)

export type AutoScalingPolicyDescription = Static<typeof AutoScalingPolicyDescriptionSchema>

export const InstanceGroupSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        InstanceGroupIdSchema,
        Type.Any({ description: 'The identifier of the instance group.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the instance group.' })]),
    ),
    Market: Type.Optional(
      Type.Intersect([
        MarketTypeSchema,
        Type.Any({
          description:
            'The marketplace to provision instances for this group. Valid values are ON_DEMAND or SPOT.',
        }),
      ]),
    ),
    InstanceGroupType: Type.Optional(
      Type.Intersect([
        InstanceGroupTypeSchema,
        Type.Any({
          description: 'The type of the instance group. Valid values are MASTER, CORE or TASK.',
        }),
      ]),
    ),
    BidPrice: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If specified, indicates that the instance group uses Spot Instances. This is the maximum price you are willing to pay for Spot Instances. Specify <code>OnDemandPrice</code> to set the amount equal to the On-Demand price, or specify an amount in USD.',
        }),
      ]),
    ),
    InstanceType: Type.Optional(
      Type.Intersect([
        InstanceTypeSchema,
        Type.Any({ description: 'The EC2 instance type for all instances in the instance group.' }),
      ]),
    ),
    RequestedInstanceCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The target number of instances for the instance group.' }),
      ]),
    ),
    RunningInstanceCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The number of instances currently running in this instance group.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        InstanceGroupStatusSchema,
        Type.Any({ description: 'The current status of the instance group.' }),
      ]),
    ),
    Configurations: Type.Optional(
      Type.Intersect([
        ConfigurationListSchema,
        Type.Any({
          description:
            '<note> <p>Amazon EMR releases 4.x or later.</p> </note> <p>The list of configurations supplied for an Amazon EMR cluster instance group. You can specify a separate configuration for each instance group (master, core, and task).</p>',
        }),
      ]),
    ),
    ConfigurationsVersion: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The version number of the requested configuration specification for this instance group.',
        }),
      ]),
    ),
    LastSuccessfullyAppliedConfigurations: Type.Optional(
      Type.Intersect([
        ConfigurationListSchema,
        Type.Any({
          description:
            'A list of configurations that were successfully applied for an instance group last time.',
        }),
      ]),
    ),
    LastSuccessfullyAppliedConfigurationsVersion: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The version number of a configuration specification that was successfully applied for an instance group last time. ',
        }),
      ]),
    ),
    EbsBlockDevices: Type.Optional(
      Type.Intersect([
        EbsBlockDeviceListSchema,
        Type.Any({ description: 'The EBS block devices that are mapped to this instance group.' }),
      ]),
    ),
    EbsOptimized: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            'If the instance group is EBS-optimized. An Amazon EBS-optimized instance uses an optimized configuration stack and provides additional, dedicated capacity for Amazon EBS I/O.',
        }),
      ]),
    ),
    ShrinkPolicy: Type.Optional(
      Type.Intersect([
        ShrinkPolicySchema,
        Type.Any({ description: 'Policy for customizing shrink operations.' }),
      ]),
    ),
    AutoScalingPolicy: Type.Optional(
      Type.Intersect([
        AutoScalingPolicyDescriptionSchema,
        Type.Any({
          description:
            'An automatic scaling policy for a core instance group or task instance group in an Amazon EMR cluster. The automatic scaling policy defines how an instance group dynamically adds and terminates EC2 instances in response to the value of a CloudWatch metric. See PutAutoScalingPolicy.',
        }),
      ]),
    ),
    CustomAmiId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The custom AMI ID to use for the provisioned instance group.' }),
      ]),
    ),
  },
  {
    ref: 'InstanceGroup',
    description:
      'This entity represents an instance group, which is a group of instances that have common purpose. For example, CORE instance group is used for HDFS.',
  },
)

export type InstanceGroup = Static<typeof InstanceGroupSchema>

export const InstanceGroupListSchema = Type.Array(InstanceGroupSchema, { ref: 'InstanceGroupList' })

export type InstanceGroupList = Static<typeof InstanceGroupListSchema>

export const ListInstanceGroupsOutputSchema = Type.Object(
  {
    InstanceGroups: Type.Optional(
      Type.Intersect([
        InstanceGroupListSchema,
        Type.Any({ description: 'The list of instance groups for the cluster and given filters.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListInstanceGroupsOutput',
    description: 'This input determines which instance groups to retrieve.',
  },
)

export type ListInstanceGroupsOutput = Static<typeof ListInstanceGroupsOutputSchema>

export const ListInstanceGroupsInputSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      ClusterIdSchema,
      Type.Any({
        description: 'The identifier of the cluster for which to list the instance groups.',
      }),
    ]),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListInstanceGroupsInput',
    description: 'This input determines which instance groups to retrieve.',
  },
)

export type ListInstanceGroupsInput = Static<typeof ListInstanceGroupsInputSchema>

export const InstanceStateSchema = Type.Union(
  [
    Type.Literal('AWAITING_FULFILLMENT'),
    Type.Literal('PROVISIONING'),
    Type.Literal('BOOTSTRAPPING'),
    Type.Literal('RUNNING'),
    Type.Literal('TERMINATED'),
  ],
  { ref: 'InstanceState' },
)

export type InstanceState = Static<typeof InstanceStateSchema>

export const InstanceStateChangeReasonCodeSchema = Type.Union(
  [
    Type.Literal('INTERNAL_ERROR'),
    Type.Literal('VALIDATION_ERROR'),
    Type.Literal('INSTANCE_FAILURE'),
    Type.Literal('BOOTSTRAP_FAILURE'),
    Type.Literal('CLUSTER_TERMINATED'),
  ],
  { ref: 'InstanceStateChangeReasonCode' },
)

export type InstanceStateChangeReasonCode = Static<typeof InstanceStateChangeReasonCodeSchema>

export const InstanceStateChangeReasonSchema = Type.Object(
  {
    Code: Type.Optional(
      Type.Intersect([
        InstanceStateChangeReasonCodeSchema,
        Type.Any({ description: 'The programmable code for the state change reason.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status change reason description.' }),
      ]),
    ),
  },
  {
    ref: 'InstanceStateChangeReason',
    description: 'The details of the status change reason for the instance.',
  },
)

export type InstanceStateChangeReason = Static<typeof InstanceStateChangeReasonSchema>

export const InstanceTimelineSchema = Type.Object(
  {
    CreationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The creation date and time of the instance.' }),
      ]),
    ),
    ReadyDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time when the instance was ready to perform tasks.',
        }),
      ]),
    ),
    EndDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time when the instance was terminated.' }),
      ]),
    ),
  },
  { ref: 'InstanceTimeline', description: 'The timeline of the instance lifecycle.' },
)

export type InstanceTimeline = Static<typeof InstanceTimelineSchema>

export const InstanceStatusSchema = Type.Object(
  {
    State: Type.Optional(
      Type.Intersect([
        InstanceStateSchema,
        Type.Any({ description: 'The current state of the instance.' }),
      ]),
    ),
    StateChangeReason: Type.Optional(
      Type.Intersect([
        InstanceStateChangeReasonSchema,
        Type.Any({ description: 'The details of the status change reason for the instance.' }),
      ]),
    ),
    Timeline: Type.Optional(
      Type.Intersect([
        InstanceTimelineSchema,
        Type.Any({ description: 'The timeline of the instance status over time.' }),
      ]),
    ),
  },
  { ref: 'InstanceStatus', description: 'The instance status details.' },
)

export type InstanceStatus = Static<typeof InstanceStatusSchema>

export const EbsVolumeSchema = Type.Object(
  {
    Device: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The device name that is exposed to the instance, such as /dev/sdh.',
        }),
      ]),
    ),
    VolumeId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The volume identifier of the EBS volume.' }),
      ]),
    ),
  },
  { ref: 'EbsVolume', description: "EBS block device that's attached to an EC2 instance." },
)

export type EbsVolume = Static<typeof EbsVolumeSchema>

export const EbsVolumeListSchema = Type.Array(EbsVolumeSchema, { ref: 'EbsVolumeList' })

export type EbsVolumeList = Static<typeof EbsVolumeListSchema>

export const InstanceSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        InstanceIdSchema,
        Type.Any({ description: 'The unique identifier for the instance in Amazon EMR.' }),
      ]),
    ),
    Ec2InstanceId: Type.Optional(
      Type.Intersect([
        InstanceIdSchema,
        Type.Any({ description: 'The unique identifier of the instance in Amazon EC2.' }),
      ]),
    ),
    PublicDnsName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The public DNS name of the instance.' }),
      ]),
    ),
    PublicIpAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The public IP address of the instance.' }),
      ]),
    ),
    PrivateDnsName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The private DNS name of the instance.' }),
      ]),
    ),
    PrivateIpAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The private IP address of the instance.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        InstanceStatusSchema,
        Type.Any({ description: 'The current status of the instance.' }),
      ]),
    ),
    InstanceGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The identifier of the instance group to which this instance belongs.',
        }),
      ]),
    ),
    InstanceFleetId: Type.Optional(
      Type.Intersect([
        InstanceFleetIdSchema,
        Type.Any({
          description:
            'The unique identifier of the instance fleet to which an EC2 instance belongs.',
        }),
      ]),
    ),
    Market: Type.Optional(
      Type.Intersect([
        MarketTypeSchema,
        Type.Any({
          description:
            'The instance purchasing option. Valid values are <code>ON_DEMAND</code> or <code>SPOT</code>. ',
        }),
      ]),
    ),
    InstanceType: Type.Optional(
      Type.Intersect([
        InstanceTypeSchema,
        Type.Any({ description: 'The EC2 instance type, for example <code>m3.xlarge</code>.' }),
      ]),
    ),
    EbsVolumes: Type.Optional(
      Type.Intersect([
        EbsVolumeListSchema,
        Type.Any({
          description: 'The list of Amazon EBS volumes that are attached to this instance.',
        }),
      ]),
    ),
  },
  { ref: 'Instance', description: 'Represents an EC2 instance provisioned as part of cluster.' },
)

export type Instance = Static<typeof InstanceSchema>

export const InstanceListSchema = Type.Array(InstanceSchema, { ref: 'InstanceList' })

export type InstanceList = Static<typeof InstanceListSchema>

export const ListInstancesOutputSchema = Type.Object(
  {
    Instances: Type.Optional(
      Type.Intersect([
        InstanceListSchema,
        Type.Any({ description: 'The list of instances for the cluster and given filters.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
      ]),
    ),
  },
  { ref: 'ListInstancesOutput', description: 'This output contains the list of instances.' },
)

export type ListInstancesOutput = Static<typeof ListInstancesOutputSchema>

export const InstanceGroupTypeListSchema = Type.Array(InstanceGroupTypeSchema, {
  ref: 'InstanceGroupTypeList',
})

export type InstanceGroupTypeList = Static<typeof InstanceGroupTypeListSchema>

export const InstanceStateListSchema = Type.Array(InstanceStateSchema, { ref: 'InstanceStateList' })

export type InstanceStateList = Static<typeof InstanceStateListSchema>

export const ListInstancesInputSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      ClusterIdSchema,
      Type.Any({ description: 'The identifier of the cluster for which to list the instances.' }),
    ]),
    InstanceGroupId: Type.Optional(
      Type.Intersect([
        InstanceGroupIdSchema,
        Type.Any({
          description: 'The identifier of the instance group for which to list the instances.',
        }),
      ]),
    ),
    InstanceGroupTypes: Type.Optional(
      Type.Intersect([
        InstanceGroupTypeListSchema,
        Type.Any({ description: 'The type of instance group for which to list the instances.' }),
      ]),
    ),
    InstanceFleetId: Type.Optional(
      Type.Intersect([
        InstanceFleetIdSchema,
        Type.Any({ description: 'The unique identifier of the instance fleet.' }),
      ]),
    ),
    InstanceFleetType: Type.Optional(
      Type.Intersect([
        InstanceFleetTypeSchema,
        Type.Any({
          description: 'The node type of the instance fleet. For example MASTER, CORE, or TASK.',
        }),
      ]),
    ),
    InstanceStates: Type.Optional(
      Type.Intersect([
        InstanceStateListSchema,
        Type.Any({
          description:
            'A list of instance states that will filter the instances returned with this request.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
      ]),
    ),
  },
  { ref: 'ListInstancesInput', description: 'This input determines which instances to list.' },
)

export type ListInstancesInput = Static<typeof ListInstancesInputSchema>

export const NotebookExecutionSummarySchema = Type.Object(
  {
    NotebookExecutionId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The unique identifier of the notebook execution.' }),
      ]),
    ),
    EditorId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The unique identifier of the editor associated with the notebook execution.',
        }),
      ]),
    ),
    NotebookExecutionName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The name of the notebook execution.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        NotebookExecutionStatusSchema,
        Type.Any({
          description:
            '<p>The status of the notebook execution.</p> <ul> <li> <p> <code>START_PENDING</code> indicates that the cluster has received the execution request but execution has not begun.</p> </li> <li> <p> <code>STARTING</code> indicates that the execution is starting on the cluster.</p> </li> <li> <p> <code>RUNNING</code> indicates that the execution is being processed by the cluster.</p> </li> <li> <p> <code>FINISHING</code> indicates that execution processing is in the final stages.</p> </li> <li> <p> <code>FINISHED</code> indicates that the execution has completed without error.</p> </li> <li> <p> <code>FAILING</code> indicates that the execution is failing and will not finish successfully.</p> </li> <li> <p> <code>FAILED</code> indicates that the execution failed.</p> </li> <li> <p> <code>STOP_PENDING</code> indicates that the cluster has received a <code>StopNotebookExecution</code> request and the stop is pending.</p> </li> <li> <p> <code>STOPPING</code> indicates that the cluster is in the process of stopping the execution as a result of a <code>StopNotebookExecution</code> request.</p> </li> <li> <p> <code>STOPPED</code> indicates that the execution stopped because of a <code>StopNotebookExecution</code> request.</p> </li> </ul>',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The timestamp when notebook execution started.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The timestamp when notebook execution started.' }),
      ]),
    ),
  },
  {
    ref: 'NotebookExecutionSummary',
    description:
      'Details for a notebook execution. The details include information such as the unique ID and status of the notebook execution.',
  },
)

export type NotebookExecutionSummary = Static<typeof NotebookExecutionSummarySchema>

export const NotebookExecutionSummaryListSchema = Type.Array(NotebookExecutionSummarySchema, {
  ref: 'NotebookExecutionSummaryList',
})

export type NotebookExecutionSummaryList = Static<typeof NotebookExecutionSummaryListSchema>

export const ListNotebookExecutionsOutputSchema = Type.Object(
  {
    NotebookExecutions: Type.Optional(
      Type.Intersect([
        NotebookExecutionSummaryListSchema,
        Type.Any({ description: 'A list of notebook executions.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'A pagination token that a subsequent <code>ListNotebookExecutions</code> can use to determine the next set of results to retrieve.',
        }),
      ]),
    ),
  },
  { ref: 'ListNotebookExecutionsOutput' },
)

export type ListNotebookExecutionsOutput = Static<typeof ListNotebookExecutionsOutputSchema>

export const ListNotebookExecutionsInputSchema = Type.Object(
  {
    EditorId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description: 'The unique ID of the editor associated with the notebook execution.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        NotebookExecutionStatusSchema,
        Type.Any({
          description:
            '<p>The status filter for listing notebook executions.</p> <ul> <li> <p> <code>START_PENDING</code> indicates that the cluster has received the execution request but execution has not begun.</p> </li> <li> <p> <code>STARTING</code> indicates that the execution is starting on the cluster.</p> </li> <li> <p> <code>RUNNING</code> indicates that the execution is being processed by the cluster.</p> </li> <li> <p> <code>FINISHING</code> indicates that execution processing is in the final stages.</p> </li> <li> <p> <code>FINISHED</code> indicates that the execution has completed without error.</p> </li> <li> <p> <code>FAILING</code> indicates that the execution is failing and will not finish successfully.</p> </li> <li> <p> <code>FAILED</code> indicates that the execution failed.</p> </li> <li> <p> <code>STOP_PENDING</code> indicates that the cluster has received a <code>StopNotebookExecution</code> request and the stop is pending.</p> </li> <li> <p> <code>STOPPING</code> indicates that the cluster is in the process of stopping the execution as a result of a <code>StopNotebookExecution</code> request.</p> </li> <li> <p> <code>STOPPED</code> indicates that the execution stopped because of a <code>StopNotebookExecution</code> request.</p> </li> </ul>',
        }),
      ]),
    ),
    From: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The beginning of time range filter for listing notebook executions. The default is the timestamp of 30 days ago.',
        }),
      ]),
    ),
    To: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The end of time range filter for listing notebook executions. The default is the current timestamp.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'The pagination token, returned by a previous <code>ListNotebookExecutions</code> call, that indicates the start of the list for this <code>ListNotebookExecutions</code> call.',
        }),
      ]),
    ),
  },
  { ref: 'ListNotebookExecutionsInput' },
)

export type ListNotebookExecutionsInput = Static<typeof ListNotebookExecutionsInputSchema>

export const ListReleaseLabelsOutputSchema = Type.Object(
  {
    ReleaseLabels: Type.Optional(
      Type.Intersect([StringListSchema, Type.Any({ description: 'The returned release labels.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Used to paginate the next page of results if specified in the next <code>ListReleaseLabels</code> request.',
        }),
      ]),
    ),
  },
  { ref: 'ListReleaseLabelsOutput' },
)

export type ListReleaseLabelsOutput = Static<typeof ListReleaseLabelsOutputSchema>

export const ReleaseLabelFilterSchema = Type.Object(
  {
    Prefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Optional release label version prefix filter. For example, <code>emr-5</code>.',
        }),
      ]),
    ),
    Application: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Optional release label application filter. For example, <code>spark@2.1.0</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReleaseLabelFilter',
    description: 'The release label filters by application or version prefix.',
  },
)

export type ReleaseLabelFilter = Static<typeof ReleaseLabelFilterSchema>

export const ListReleaseLabelsInputSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        ReleaseLabelFilterSchema,
        Type.Any({
          description:
            'Filters the results of the request. <code>Prefix</code> specifies the prefix of release labels to return. <code>Application</code> specifies the application (with/without version) of release labels to return.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the next page of results. If <code>NextToken</code> is not specified, which is usually the case for the first request of ListReleaseLabels, the first page of results are determined by other filtering parameters or by the latest version. The <code>ListReleaseLabels</code> request fails if the identity (Amazon Web Services account ID) and all filtering parameters are different from the original request, or if the <code>NextToken</code> is expired or tampered with.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsNumberSchema,
        Type.Any({
          description:
            'Defines the maximum number of release labels to return in a single response. The default is <code>100</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ListReleaseLabelsInput' },
)

export type ListReleaseLabelsInput = Static<typeof ListReleaseLabelsInputSchema>

export const SecurityConfigurationSummarySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({ description: 'The name of the security configuration.' }),
      ]),
    ),
    CreationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time the security configuration was created.' }),
      ]),
    ),
  },
  {
    ref: 'SecurityConfigurationSummary',
    description: 'The creation date and time, and name, of a security configuration.',
  },
)

export type SecurityConfigurationSummary = Static<typeof SecurityConfigurationSummarySchema>

export const SecurityConfigurationListSchema = Type.Array(SecurityConfigurationSummarySchema, {
  ref: 'SecurityConfigurationList',
})

export type SecurityConfigurationList = Static<typeof SecurityConfigurationListSchema>

export const ListSecurityConfigurationsOutputSchema = Type.Object(
  {
    SecurityConfigurations: Type.Optional(
      Type.Intersect([
        SecurityConfigurationListSchema,
        Type.Any({
          description: 'The creation date and time, and name, of each security configuration.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'A pagination token that indicates the next set of results to retrieve. Include the marker in the next ListSecurityConfiguration call to retrieve the next page of results, if required.',
        }),
      ]),
    ),
  },
  { ref: 'ListSecurityConfigurationsOutput' },
)

export type ListSecurityConfigurationsOutput = Static<typeof ListSecurityConfigurationsOutputSchema>

export const ListSecurityConfigurationsInputSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description: 'The pagination token that indicates the set of results to retrieve.',
        }),
      ]),
    ),
  },
  { ref: 'ListSecurityConfigurationsInput' },
)

export type ListSecurityConfigurationsInput = Static<typeof ListSecurityConfigurationsInputSchema>

export const StepSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        StepIdSchema,
        Type.Any({ description: 'The identifier of the cluster step.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the cluster step.' })]),
    ),
    Config: Type.Optional(
      Type.Intersect([
        HadoopStepConfigSchema,
        Type.Any({ description: 'The Hadoop job configuration of the cluster step.' }),
      ]),
    ),
    ActionOnFailure: Type.Optional(
      Type.Intersect([
        ActionOnFailureSchema,
        Type.Any({
          description:
            'The action to take when the cluster step fails. Possible values are TERMINATE_CLUSTER, CANCEL_AND_WAIT, and CONTINUE. TERMINATE_JOB_FLOW is available for backward compatibility.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StepStatusSchema,
        Type.Any({ description: 'The current execution status details of the cluster step.' }),
      ]),
    ),
  },
  { ref: 'StepSummary', description: 'The summary of the cluster step.' },
)

export type StepSummary = Static<typeof StepSummarySchema>

export const StepSummaryListSchema = Type.Array(StepSummarySchema, { ref: 'StepSummaryList' })

export type StepSummaryList = Static<typeof StepSummaryListSchema>

export const ListStepsOutputSchema = Type.Object(
  {
    Steps: Type.Optional(
      Type.Intersect([
        StepSummaryListSchema,
        Type.Any({ description: 'The filtered list of steps for the cluster.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'The maximum number of steps that a single <code>ListSteps</code> action returns is 50. To return a longer list of steps, use multiple <code>ListSteps</code> actions along with the <code>Marker</code> parameter, which is a pagination token that indicates the next set of results to retrieve.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListStepsOutput',
    description:
      'This output contains the list of steps returned in reverse order. This means that the last step is the first element in the list.',
  },
)

export type ListStepsOutput = Static<typeof ListStepsOutputSchema>

export const StepStateListSchema = Type.Array(StepStateSchema, { ref: 'StepStateList' })

export type StepStateList = Static<typeof StepStateListSchema>

export const ListStepsInputSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      ClusterIdSchema,
      Type.Any({ description: 'The identifier of the cluster for which to list the steps.' }),
    ]),
    StepStates: Type.Optional(
      Type.Intersect([
        StepStateListSchema,
        Type.Any({ description: 'The filter to limit the step list based on certain states.' }),
      ]),
    ),
    StepIds: Type.Optional(
      Type.Intersect([
        XmlStringListSchema,
        Type.Any({
          description:
            'The filter to limit the step list based on the identifier of the steps. You can specify a maximum of ten Step IDs. The character constraint applies to the overall length of the array.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'The maximum number of steps that a single <code>ListSteps</code> action returns is 50. To return a longer list of steps, use multiple <code>ListSteps</code> actions along with the <code>Marker</code> parameter, which is a pagination token that indicates the next set of results to retrieve.',
        }),
      ]),
    ),
  },
  { ref: 'ListStepsInput', description: 'This input determines which steps to list.' },
)

export type ListStepsInput = Static<typeof ListStepsInputSchema>

export const SessionMappingSummarySchema = Type.Object(
  {
    StudioId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The ID of the Amazon EMR Studio.' }),
      ]),
    ),
    IdentityId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The globally unique identifier (GUID) of the user or group from the IAM Identity Center Identity Store.',
        }),
      ]),
    ),
    IdentityName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The name of the user or group. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserName">UserName</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-DisplayName">DisplayName</a> in the <i>IAM Identity Center Identity Store API Reference</i>.',
        }),
      ]),
    ),
    IdentityType: Type.Optional(
      Type.Intersect([
        IdentityTypeSchema,
        Type.Any({
          description:
            'Specifies whether the identity mapped to the Amazon EMR Studio is a user or a group.',
        }),
      ]),
    ),
    SessionPolicyArn: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the session policy associated with the user or group.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time the session mapping was created.' }),
      ]),
    ),
  },
  {
    ref: 'SessionMappingSummary',
    description:
      'Details for an Amazon EMR Studio session mapping. The details do not include the time the session mapping was last modified.',
  },
)

export type SessionMappingSummary = Static<typeof SessionMappingSummarySchema>

export const SessionMappingSummaryListSchema = Type.Array(SessionMappingSummarySchema, {
  ref: 'SessionMappingSummaryList',
})

export type SessionMappingSummaryList = Static<typeof SessionMappingSummaryListSchema>

export const ListStudioSessionMappingsOutputSchema = Type.Object(
  {
    SessionMappings: Type.Optional(
      Type.Intersect([
        SessionMappingSummaryListSchema,
        Type.Any({
          description:
            'A list of session mapping summary objects. Each object includes session mapping details such as creation time, identity type (user or group), and Amazon EMR Studio ID.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
      ]),
    ),
  },
  { ref: 'ListStudioSessionMappingsOutput' },
)

export type ListStudioSessionMappingsOutput = Static<typeof ListStudioSessionMappingsOutputSchema>

export const ListStudioSessionMappingsInputSchema = Type.Object(
  {
    StudioId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The ID of the Amazon EMR Studio.' }),
      ]),
    ),
    IdentityType: Type.Optional(
      Type.Intersect([
        IdentityTypeSchema,
        Type.Any({
          description:
            'Specifies whether to return session mappings for users or groups. If not specified, the results include session mapping details for both users and groups.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description: 'The pagination token that indicates the set of results to retrieve.',
        }),
      ]),
    ),
  },
  { ref: 'ListStudioSessionMappingsInput' },
)

export type ListStudioSessionMappingsInput = Static<typeof ListStudioSessionMappingsInputSchema>

export const StudioSummarySchema = Type.Object(
  {
    StudioId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The ID of the Amazon EMR Studio.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The name of the Amazon EMR Studio.' }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The ID of the Virtual Private Cloud (Amazon VPC) associated with the Amazon EMR Studio.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The detailed description of the Amazon EMR Studio.' }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The unique access URL of the Amazon EMR Studio.' }),
      ]),
    ),
    AuthMode: Type.Optional(
      Type.Intersect([
        AuthModeSchema,
        Type.Any({
          description:
            'Specifies whether the Studio authenticates users using IAM or IAM Identity Center.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time when the Amazon EMR Studio was created.' }),
      ]),
    ),
  },
  {
    ref: 'StudioSummary',
    description:
      'Details for an Amazon EMR Studio, including ID, Name, VPC, and Description. The details do not include subnets, IAM roles, security groups, or tags associated with the Studio.',
  },
)

export type StudioSummary = Static<typeof StudioSummarySchema>

export const StudioSummaryListSchema = Type.Array(StudioSummarySchema, { ref: 'StudioSummaryList' })

export type StudioSummaryList = Static<typeof StudioSummaryListSchema>

export const ListStudiosOutputSchema = Type.Object(
  {
    Studios: Type.Optional(
      Type.Intersect([
        StudioSummaryListSchema,
        Type.Any({ description: 'The list of Studio summary objects.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
      ]),
    ),
  },
  { ref: 'ListStudiosOutput' },
)

export type ListStudiosOutput = Static<typeof ListStudiosOutputSchema>

export const ListStudiosInputSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description: 'The pagination token that indicates the set of results to retrieve.',
        }),
      ]),
    ),
  },
  { ref: 'ListStudiosInput' },
)

export type ListStudiosInput = Static<typeof ListStudiosInputSchema>

export const ModifyClusterOutputSchema = Type.Object(
  {
    StepConcurrencyLevel: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of steps that can be executed concurrently.' }),
      ]),
    ),
  },
  { ref: 'ModifyClusterOutput' },
)

export type ModifyClusterOutput = Static<typeof ModifyClusterOutputSchema>

export const ModifyClusterInputSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier of the cluster.' }),
    ]),
    StepConcurrencyLevel: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of steps that can be executed concurrently. You can specify a minimum of 1 step and a maximum of 256 steps. We recommend that you do not change this parameter while steps are running or the <code>ActionOnFailure</code> setting may not behave as expected. For more information see <a>Step$ActionOnFailure</a>.',
        }),
      ]),
    ),
  },
  { ref: 'ModifyClusterInput' },
)

export type ModifyClusterInput = Static<typeof ModifyClusterInputSchema>

export const InstanceFleetModifyConfigSchema = Type.Object(
  {
    InstanceFleetId: Type.Intersect([
      InstanceFleetIdSchema,
      Type.Any({ description: 'A unique identifier for the instance fleet.' }),
    ]),
    TargetOnDemandCapacity: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            'The target capacity of On-Demand units for the instance fleet. For more information see <a>InstanceFleetConfig$TargetOnDemandCapacity</a>.',
        }),
      ]),
    ),
    TargetSpotCapacity: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            'The target capacity of Spot units for the instance fleet. For more information, see <a>InstanceFleetConfig$TargetSpotCapacity</a>.',
        }),
      ]),
    ),
    ResizeSpecifications: Type.Optional(
      Type.Intersect([
        InstanceFleetResizingSpecificationsSchema,
        Type.Any({ description: 'The resize specification for the instance fleet.' }),
      ]),
    ),
  },
  {
    ref: 'InstanceFleetModifyConfig',
    description:
      '<p>Configuration parameters for an instance fleet modification request.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
  },
)

export type InstanceFleetModifyConfig = Static<typeof InstanceFleetModifyConfigSchema>

export const ModifyInstanceFleetInputSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      ClusterIdSchema,
      Type.Any({ description: 'The unique identifier of the cluster.' }),
    ]),
    InstanceFleet: Type.Intersect([
      InstanceFleetModifyConfigSchema,
      Type.Any({ description: 'The configuration parameters of the instance fleet.' }),
    ]),
  },
  { ref: 'ModifyInstanceFleetInput' },
)

export type ModifyInstanceFleetInput = Static<typeof ModifyInstanceFleetInputSchema>

export const EC2InstanceIdsToTerminateListSchema = Type.Array(InstanceIdSchema, {
  ref: 'EC2InstanceIdsToTerminateList',
})

export type EC2InstanceIdsToTerminateList = Static<typeof EC2InstanceIdsToTerminateListSchema>

export const ReconfigurationTypeSchema = Type.Union(
  [Type.Literal('OVERWRITE'), Type.Literal('MERGE')],
  { ref: 'ReconfigurationType' },
)

export type ReconfigurationType = Static<typeof ReconfigurationTypeSchema>

export const InstanceGroupModifyConfigSchema = Type.Object(
  {
    InstanceGroupId: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({ description: 'Unique ID of the instance group to modify.' }),
    ]),
    InstanceCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Target size for the instance group.' }),
      ]),
    ),
    EC2InstanceIdsToTerminate: Type.Optional(
      Type.Intersect([
        EC2InstanceIdsToTerminateListSchema,
        Type.Any({
          description:
            'The EC2 InstanceIds to terminate. After you terminate the instances, the instance group will not return to its original requested size.',
        }),
      ]),
    ),
    ShrinkPolicy: Type.Optional(
      Type.Intersect([
        ShrinkPolicySchema,
        Type.Any({ description: 'Policy for customizing shrink operations.' }),
      ]),
    ),
    ReconfigurationType: Type.Optional(
      Type.Intersect([
        ReconfigurationTypeSchema,
        Type.Any({
          description: 'Type of reconfiguration requested. Valid values are MERGE and OVERWRITE.',
        }),
      ]),
    ),
    Configurations: Type.Optional(
      Type.Intersect([
        ConfigurationListSchema,
        Type.Any({
          description: 'A list of new or modified configurations to apply for an instance group.',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceGroupModifyConfig',
    description: 'Modify the size or configurations of an instance group.',
  },
)

export type InstanceGroupModifyConfig = Static<typeof InstanceGroupModifyConfigSchema>

export const InstanceGroupModifyConfigListSchema = Type.Array(InstanceGroupModifyConfigSchema, {
  ref: 'InstanceGroupModifyConfigList',
})

export type InstanceGroupModifyConfigList = Static<typeof InstanceGroupModifyConfigListSchema>

export const ModifyInstanceGroupsInputSchema = Type.Object(
  {
    ClusterId: Type.Optional(
      Type.Intersect([
        ClusterIdSchema,
        Type.Any({ description: 'The ID of the cluster to which the instance group belongs.' }),
      ]),
    ),
    InstanceGroups: Type.Optional(
      Type.Intersect([
        InstanceGroupModifyConfigListSchema,
        Type.Any({ description: 'Instance groups to change.' }),
      ]),
    ),
  },
  { ref: 'ModifyInstanceGroupsInput', description: 'Change the size of some instance groups.' },
)

export type ModifyInstanceGroupsInput = Static<typeof ModifyInstanceGroupsInputSchema>

export const PutAutoScalingPolicyOutputSchema = Type.Object(
  {
    ClusterId: Type.Optional(
      Type.Intersect([
        ClusterIdSchema,
        Type.Any({
          description:
            'Specifies the ID of a cluster. The instance group to which the automatic scaling policy is applied is within this cluster.',
        }),
      ]),
    ),
    InstanceGroupId: Type.Optional(
      Type.Intersect([
        InstanceGroupIdSchema,
        Type.Any({
          description:
            'Specifies the ID of the instance group to which the scaling policy is applied.',
        }),
      ]),
    ),
    AutoScalingPolicy: Type.Optional(
      Type.Intersect([
        AutoScalingPolicyDescriptionSchema,
        Type.Any({ description: 'The automatic scaling policy definition.' }),
      ]),
    ),
    ClusterArn: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the cluster.' }),
      ]),
    ),
  },
  { ref: 'PutAutoScalingPolicyOutput' },
)

export type PutAutoScalingPolicyOutput = Static<typeof PutAutoScalingPolicyOutputSchema>

export const PutAutoScalingPolicyInputSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      ClusterIdSchema,
      Type.Any({
        description:
          'Specifies the ID of a cluster. The instance group to which the automatic scaling policy is applied is within this cluster.',
      }),
    ]),
    InstanceGroupId: Type.Intersect([
      InstanceGroupIdSchema,
      Type.Any({
        description:
          'Specifies the ID of the instance group to which the automatic scaling policy is applied.',
      }),
    ]),
    AutoScalingPolicy: Type.Intersect([
      AutoScalingPolicySchema,
      Type.Any({ description: 'Specifies the definition of the automatic scaling policy.' }),
    ]),
  },
  { ref: 'PutAutoScalingPolicyInput' },
)

export type PutAutoScalingPolicyInput = Static<typeof PutAutoScalingPolicyInputSchema>

export const PutAutoTerminationPolicyOutputSchema = Type.Object(
  {},
  { ref: 'PutAutoTerminationPolicyOutput' },
)

export type PutAutoTerminationPolicyOutput = Static<typeof PutAutoTerminationPolicyOutputSchema>

export const PutAutoTerminationPolicyInputSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      ClusterIdSchema,
      Type.Any({
        description:
          'Specifies the ID of the Amazon EMR cluster to which the auto-termination policy will be attached.',
      }),
    ]),
    AutoTerminationPolicy: Type.Optional(
      Type.Intersect([
        AutoTerminationPolicySchema,
        Type.Any({
          description: 'Specifies the auto-termination policy to attach to the cluster.',
        }),
      ]),
    ),
  },
  { ref: 'PutAutoTerminationPolicyInput' },
)

export type PutAutoTerminationPolicyInput = Static<typeof PutAutoTerminationPolicyInputSchema>

export const PutBlockPublicAccessConfigurationOutputSchema = Type.Object(
  {},
  { ref: 'PutBlockPublicAccessConfigurationOutput' },
)

export type PutBlockPublicAccessConfigurationOutput = Static<
  typeof PutBlockPublicAccessConfigurationOutputSchema
>

export const PutBlockPublicAccessConfigurationInputSchema = Type.Object(
  {
    BlockPublicAccessConfiguration: Type.Intersect([
      BlockPublicAccessConfigurationSchema,
      Type.Any({
        description:
          '<p>A configuration for Amazon EMR block public access. The configuration applies to all clusters created in your account for the current Region. The configuration specifies whether block public access is enabled. If block public access is enabled, security groups associated with the cluster cannot have rules that allow inbound traffic from 0.0.0.0/0 or ::/0 on a port, unless the port is specified as an exception using <code>PermittedPublicSecurityGroupRuleRanges</code> in the <code>BlockPublicAccessConfiguration</code>. By default, Port 22 (SSH) is an exception, and public access is allowed on this port. You can change this by updating <code>BlockPublicSecurityGroupRules</code> to remove the exception.</p> <note> <p>For accounts that created clusters in a Region before November 25, 2019, block public access is disabled by default in that Region. To use this feature, you must manually enable and configure it. For accounts that did not create an EMR cluster in a Region before this date, block public access is enabled by default in that Region.</p> </note>',
      }),
    ]),
  },
  { ref: 'PutBlockPublicAccessConfigurationInput' },
)

export type PutBlockPublicAccessConfigurationInput = Static<
  typeof PutBlockPublicAccessConfigurationInputSchema
>

export const PutManagedScalingPolicyOutputSchema = Type.Object(
  {},
  { ref: 'PutManagedScalingPolicyOutput' },
)

export type PutManagedScalingPolicyOutput = Static<typeof PutManagedScalingPolicyOutputSchema>

export const PutManagedScalingPolicyInputSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      ClusterIdSchema,
      Type.Any({
        description:
          'Specifies the ID of an EMR cluster where the managed scaling policy is attached. ',
      }),
    ]),
    ManagedScalingPolicy: Type.Intersect([
      ManagedScalingPolicySchema,
      Type.Any({ description: 'Specifies the constraints for the managed scaling policy. ' }),
    ]),
  },
  { ref: 'PutManagedScalingPolicyInput' },
)

export type PutManagedScalingPolicyInput = Static<typeof PutManagedScalingPolicyInputSchema>

export const RemoveAutoScalingPolicyOutputSchema = Type.Object(
  {},
  { ref: 'RemoveAutoScalingPolicyOutput' },
)

export type RemoveAutoScalingPolicyOutput = Static<typeof RemoveAutoScalingPolicyOutputSchema>

export const RemoveAutoScalingPolicyInputSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      ClusterIdSchema,
      Type.Any({
        description:
          'Specifies the ID of a cluster. The instance group to which the automatic scaling policy is applied is within this cluster.',
      }),
    ]),
    InstanceGroupId: Type.Intersect([
      InstanceGroupIdSchema,
      Type.Any({
        description:
          'Specifies the ID of the instance group to which the scaling policy is applied.',
      }),
    ]),
  },
  { ref: 'RemoveAutoScalingPolicyInput' },
)

export type RemoveAutoScalingPolicyInput = Static<typeof RemoveAutoScalingPolicyInputSchema>

export const RemoveAutoTerminationPolicyOutputSchema = Type.Object(
  {},
  { ref: 'RemoveAutoTerminationPolicyOutput' },
)

export type RemoveAutoTerminationPolicyOutput = Static<
  typeof RemoveAutoTerminationPolicyOutputSchema
>

export const RemoveAutoTerminationPolicyInputSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      ClusterIdSchema,
      Type.Any({
        description:
          'Specifies the ID of the Amazon EMR cluster from which the auto-termination policy will be removed.',
      }),
    ]),
  },
  { ref: 'RemoveAutoTerminationPolicyInput' },
)

export type RemoveAutoTerminationPolicyInput = Static<typeof RemoveAutoTerminationPolicyInputSchema>

export const RemoveManagedScalingPolicyOutputSchema = Type.Object(
  {},
  { ref: 'RemoveManagedScalingPolicyOutput' },
)

export type RemoveManagedScalingPolicyOutput = Static<typeof RemoveManagedScalingPolicyOutputSchema>

export const RemoveManagedScalingPolicyInputSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      ClusterIdSchema,
      Type.Any({
        description:
          ' Specifies the ID of the cluster from which the managed scaling policy will be removed. ',
      }),
    ]),
  },
  { ref: 'RemoveManagedScalingPolicyInput' },
)

export type RemoveManagedScalingPolicyInput = Static<typeof RemoveManagedScalingPolicyInputSchema>

export const RemoveTagsOutputSchema = Type.Object(
  {},
  {
    ref: 'RemoveTagsOutput',
    description: 'This output indicates the result of removing tags from the resource.',
  },
)

export type RemoveTagsOutput = Static<typeof RemoveTagsOutputSchema>

export const RemoveTagsInputSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'The Amazon EMR resource identifier from which tags will be removed. For example, a cluster identifier or an Amazon EMR Studio ID.',
      }),
    ]),
    TagKeys: Type.Intersect([
      StringListSchema,
      Type.Any({ description: 'A list of tag keys to remove from the resource.' }),
    ]),
  },
  {
    ref: 'RemoveTagsInput',
    description: 'This input identifies an Amazon EMR resource and a list of tags to remove.',
  },
)

export type RemoveTagsInput = Static<typeof RemoveTagsInputSchema>

export const RunJobFlowOutputSchema = Type.Object(
  {
    JobFlowId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'A unique identifier for the job flow.' }),
      ]),
    ),
    ClusterArn: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the cluster.' }),
      ]),
    ),
  },
  { ref: 'RunJobFlowOutput', description: ' The result of the <a>RunJobFlow</a> operation. ' },
)

export type RunJobFlowOutput = Static<typeof RunJobFlowOutputSchema>

export const InstanceFleetConfigListSchema = Type.Array(InstanceFleetConfigSchema, {
  ref: 'InstanceFleetConfigList',
})

export type InstanceFleetConfigList = Static<typeof InstanceFleetConfigListSchema>

export const SecurityGroupsListSchema = Type.Array(XmlStringMaxLen256Schema, {
  ref: 'SecurityGroupsList',
})

export type SecurityGroupsList = Static<typeof SecurityGroupsListSchema>

export const JobFlowInstancesConfigSchema = Type.Object(
  {
    MasterInstanceType: Type.Optional(
      Type.Intersect([
        InstanceTypeSchema,
        Type.Any({ description: 'The EC2 instance type of the master node.' }),
      ]),
    ),
    SlaveInstanceType: Type.Optional(
      Type.Intersect([
        InstanceTypeSchema,
        Type.Any({ description: 'The EC2 instance type of the core and task nodes.' }),
      ]),
    ),
    InstanceCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of EC2 instances in the cluster.' }),
      ]),
    ),
    InstanceGroups: Type.Optional(
      Type.Intersect([
        InstanceGroupConfigListSchema,
        Type.Any({ description: 'Configuration for the instance groups in a cluster.' }),
      ]),
    ),
    InstanceFleets: Type.Optional(
      Type.Intersect([
        InstanceFleetConfigListSchema,
        Type.Any({
          description:
            '<note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note> <p>Describes the EC2 instances and instance configurations for clusters that use the instance fleet configuration.</p>',
        }),
      ]),
    ),
    Ec2KeyName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The name of the EC2 key pair that can be used to connect to the master node using SSH as the user called "hadoop."',
        }),
      ]),
    ),
    Placement: Type.Optional(
      Type.Intersect([
        PlacementTypeSchema,
        Type.Any({ description: 'The Availability Zone in which the cluster runs.' }),
      ]),
    ),
    KeepJobFlowAliveWhenNoSteps: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the cluster should remain available after completing all steps. Defaults to <code>true</code>. For more information about configuring cluster termination, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-termination.html">Control Cluster Termination</a> in the <i>EMR Management Guide</i>.',
        }),
      ]),
    ),
    TerminationProtected: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether to lock the cluster to prevent the Amazon EC2 instances from being terminated by API call, user intervention, or in the event of a job-flow error.',
        }),
      ]),
    ),
    HadoopVersion: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'Applies only to Amazon EMR release versions earlier than 4.0. The Hadoop version for the cluster. Valid inputs are "0.18" (no longer maintained), "0.20" (no longer maintained), "0.20.205" (no longer maintained), "1.0.3", "2.2.0", or "2.4.0". If you do not set this value, the default of 0.18 is used, unless the <code>AmiVersion</code> parameter is set in the RunJobFlow call, in which case the default version of Hadoop for that AMI version is used.',
        }),
      ]),
    ),
    Ec2SubnetId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'Applies to clusters that use the uniform instance group configuration. To launch the cluster in Amazon Virtual Private Cloud (Amazon VPC), set this parameter to the identifier of the Amazon VPC subnet where you want the cluster to launch. If you do not specify this value and your account supports EC2-Classic, the cluster launches in EC2-Classic.',
        }),
      ]),
    ),
    Ec2SubnetIds: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256ListSchema,
        Type.Any({
          description:
            '<p>Applies to clusters that use the instance fleet configuration. When multiple EC2 subnet IDs are specified, Amazon EMR evaluates them and launches instances in the optimal subnet.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
        }),
      ]),
    ),
    EmrManagedMasterSecurityGroup: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The identifier of the Amazon EC2 security group for the master node. If you specify <code>EmrManagedMasterSecurityGroup</code>, you must also specify <code>EmrManagedSlaveSecurityGroup</code>.',
        }),
      ]),
    ),
    EmrManagedSlaveSecurityGroup: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The identifier of the Amazon EC2 security group for the core and task nodes. If you specify <code>EmrManagedSlaveSecurityGroup</code>, you must also specify <code>EmrManagedMasterSecurityGroup</code>.',
        }),
      ]),
    ),
    ServiceAccessSecurityGroup: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The identifier of the Amazon EC2 security group for the Amazon EMR service to access clusters in VPC private subnets.',
        }),
      ]),
    ),
    AdditionalMasterSecurityGroups: Type.Optional(
      Type.Intersect([
        SecurityGroupsListSchema,
        Type.Any({
          description: 'A list of additional Amazon EC2 security group IDs for the master node.',
        }),
      ]),
    ),
    AdditionalSlaveSecurityGroups: Type.Optional(
      Type.Intersect([
        SecurityGroupsListSchema,
        Type.Any({
          description:
            'A list of additional Amazon EC2 security group IDs for the core and task nodes.',
        }),
      ]),
    ),
  },
  {
    ref: 'JobFlowInstancesConfig',
    description:
      "A description of the Amazon EC2 instance on which the cluster (job flow) runs. A valid JobFlowInstancesConfig must contain either InstanceGroups or InstanceFleets. They cannot be used together. You may also have MasterInstanceType, SlaveInstanceType, and InstanceCount (all three must be present), but we don't recommend this configuration.",
  },
)

export type JobFlowInstancesConfig = Static<typeof JobFlowInstancesConfigSchema>

export const BootstrapActionConfigListSchema = Type.Array(BootstrapActionConfigSchema, {
  ref: 'BootstrapActionConfigList',
})

export type BootstrapActionConfigList = Static<typeof BootstrapActionConfigListSchema>

export const SupportedProductConfigSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The name of the product configuration.' }),
      ]),
    ),
    Args: Type.Optional(
      Type.Intersect([
        XmlStringListSchema,
        Type.Any({ description: 'The list of user-supplied arguments.' }),
      ]),
    ),
  },
  {
    ref: 'SupportedProductConfig',
    description:
      'The list of supported product configurations that allow user-supplied arguments. EMR accepts these arguments and forwards them to the corresponding installation script as bootstrap action arguments.',
  },
)

export type SupportedProductConfig = Static<typeof SupportedProductConfigSchema>

export const NewSupportedProductsListSchema = Type.Array(SupportedProductConfigSchema, {
  ref: 'NewSupportedProductsList',
})

export type NewSupportedProductsList = Static<typeof NewSupportedProductsListSchema>

export const RunJobFlowInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({ description: 'The name of the job flow.' }),
    ]),
    LogUri: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The location in Amazon S3 to write the log files of the job flow. If a value is not provided, logs are not created.',
        }),
      ]),
    ),
    LogEncryptionKmsKeyId: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The KMS key used for encrypting log files. If a value is not provided, the logs remain encrypted by AES-256. This attribute is only available with Amazon EMR version 5.30.0 and later, excluding Amazon EMR 6.0.0.',
        }),
      ]),
    ),
    AdditionalInfo: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({ description: 'A JSON string for selecting additional features.' }),
      ]),
    ),
    AmiVersion: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'Applies only to Amazon EMR AMI versions 3.x and 2.x. For Amazon EMR releases 4.0 and later, <code>ReleaseLabel</code> is used. To specify a custom AMI, use <code>CustomAmiID</code>.',
        }),
      ]),
    ),
    ReleaseLabel: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The Amazon EMR release label, which determines the version of open-source application packages installed on the cluster. Release labels are in the form <code>emr-x.x.x</code>, where x.x.x is an Amazon EMR release version such as <code>emr-5.14.0</code>. For more information about Amazon EMR release versions and included application versions and features, see <a href="https://docs.aws.amazon.com/emr/latest/ReleaseGuide/">https://docs.aws.amazon.com/emr/latest/ReleaseGuide/</a>. The release label applies only to Amazon EMR releases version 4.0 and later. Earlier versions use <code>AmiVersion</code>.',
        }),
      ]),
    ),
    Instances: Type.Intersect([
      JobFlowInstancesConfigSchema,
      Type.Any({ description: 'A specification of the number and type of Amazon EC2 instances.' }),
    ]),
    Steps: Type.Optional(
      Type.Intersect([StepConfigListSchema, Type.Any({ description: 'A list of steps to run.' })]),
    ),
    BootstrapActions: Type.Optional(
      Type.Intersect([
        BootstrapActionConfigListSchema,
        Type.Any({
          description:
            'A list of bootstrap actions to run before Hadoop starts on the cluster nodes.',
        }),
      ]),
    ),
    SupportedProducts: Type.Optional(
      Type.Intersect([
        SupportedProductsListSchema,
        Type.Any({
          description:
            '<note> <p>For Amazon EMR releases 3.x and 2.x. For Amazon EMR releases 4.x and later, use Applications.</p> </note> <p>A list of strings that indicates third-party software to use. For more information, see the <a href="https://docs.aws.amazon.com/emr/latest/DeveloperGuide/emr-dg.pdf">Amazon EMR Developer Guide</a>. Currently supported values are:</p> <ul> <li> <p>"mapr-m3" - launch the job flow using MapR M3 Edition.</p> </li> <li> <p>"mapr-m5" - launch the job flow using MapR M5 Edition.</p> </li> </ul>',
        }),
      ]),
    ),
    NewSupportedProducts: Type.Optional(
      Type.Intersect([
        NewSupportedProductsListSchema,
        Type.Any({
          description:
            '<note> <p>For Amazon EMR releases 3.x and 2.x. For Amazon EMR releases 4.x and later, use Applications.</p> </note> <p>A list of strings that indicates third-party software to use with the job flow that accepts a user argument list. EMR accepts and forwards the argument list to the corresponding installation script as bootstrap action arguments. For more information, see "Launch a Job Flow on the MapR Distribution for Hadoop" in the <a href="https://docs.aws.amazon.com/emr/latest/DeveloperGuide/emr-dg.pdf">Amazon EMR Developer Guide</a>. Supported values are:</p> <ul> <li> <p>"mapr-m3" - launch the cluster using MapR M3 Edition.</p> </li> <li> <p>"mapr-m5" - launch the cluster using MapR M5 Edition.</p> </li> <li> <p>"mapr" with the user arguments specifying "--edition,m3" or "--edition,m5" - launch the job flow using MapR M3 or M5 Edition respectively.</p> </li> <li> <p>"mapr-m7" - launch the cluster using MapR M7 Edition.</p> </li> <li> <p>"hunk" - launch the cluster with the Hunk Big Data Analytics Platform.</p> </li> <li> <p>"hue"- launch the cluster with Hue installed.</p> </li> <li> <p>"spark" - launch the cluster with Apache Spark installed.</p> </li> <li> <p>"ganglia" - launch the cluster with the Ganglia Monitoring System installed.</p> </li> </ul>',
        }),
      ]),
    ),
    Applications: Type.Optional(
      Type.Intersect([
        ApplicationListSchema,
        Type.Any({
          description:
            'Applies to Amazon EMR releases 4.0 and later. A case-insensitive list of applications for Amazon EMR to install and configure when launching the cluster. For a list of applications available for each Amazon EMR release version, see the <a href="https://docs.aws.amazon.com/emr/latest/ReleaseGuide/">Amazon EMRRelease Guide</a>.',
        }),
      ]),
    ),
    Configurations: Type.Optional(
      Type.Intersect([
        ConfigurationListSchema,
        Type.Any({
          description:
            'For Amazon EMR releases 4.0 and later. The list of configurations supplied for the EMR cluster you are creating.',
        }),
      ]),
    ),
    VisibleToAllUsers: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<important> <p>The VisibleToAllUsers parameter is no longer supported. By default, the value is set to <code>true</code>. Setting it to <code>false</code> now has no effect.</p> </important> <p>Set this value to <code>true</code> so that IAM principals in the Amazon Web Services account associated with the cluster can perform EMR actions on the cluster that their IAM policies allow. This value defaults to <code>true</code> for clusters created using the EMR API or the CLI <a href="https://docs.aws.amazon.com/cli/latest/reference/emr/create-cluster.html">create-cluster</a> command.</p> <p>When set to <code>false</code>, only the IAM principal that created the cluster and the Amazon Web Services account root user can perform EMR actions for the cluster, regardless of the IAM permissions policies attached to other IAM principals. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/security_iam_emr-with-iam.html#security_set_visible_to_all_users">Understanding the EMR Cluster VisibleToAllUsers Setting</a> in the <i>Amazon EMRManagement Guide</i>.</p>',
        }),
      ]),
    ),
    JobFlowRole: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'Also called instance profile and EC2 role. An IAM role for an EMR cluster. The EC2 instances of the cluster assume this role. The default role is <code>EMR_EC2_DefaultRole</code>. In order to use the default role, you must have already created it using the CLI or console.',
        }),
      ]),
    ),
    ServiceRole: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            "The IAM role that Amazon EMR assumes in order to access Amazon Web Services resources on your behalf. If you've created a custom service role path, you must specify it for the service role when you launch your cluster.",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of tags to associate with a cluster and propagate to Amazon EC2 instances.',
        }),
      ]),
    ),
    SecurityConfiguration: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({ description: 'The name of a security configuration to apply to the cluster.' }),
      ]),
    ),
    AutoScalingRole: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'An IAM role for automatic scaling policies. The default role is <code>EMR_AutoScaling_DefaultRole</code>. The IAM role provides permissions that the automatic scaling feature requires to launch and terminate EC2 instances in an instance group.',
        }),
      ]),
    ),
    ScaleDownBehavior: Type.Optional(
      Type.Intersect([
        ScaleDownBehaviorSchema,
        Type.Any({
          description:
            'Specifies the way that individual Amazon EC2 instances terminate when an automatic scale-in activity occurs or an instance group is resized. <code>TERMINATE_AT_INSTANCE_HOUR</code> indicates that Amazon EMR terminates nodes at the instance-hour boundary, regardless of when the request to terminate the instance was submitted. This option is only available with Amazon EMR 5.1.0 and later and is the default for clusters created using that version. <code>TERMINATE_AT_TASK_COMPLETION</code> indicates that Amazon EMR adds nodes to a deny list and drains tasks from nodes before terminating the Amazon EC2 instances, regardless of the instance-hour boundary. With either behavior, Amazon EMR removes the least active nodes first and blocks instance termination if it could lead to HDFS corruption. <code>TERMINATE_AT_TASK_COMPLETION</code> available only in Amazon EMR version 4.1.0 and later, and is the default for versions of Amazon EMR earlier than 5.1.0.',
        }),
      ]),
    ),
    CustomAmiId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            '<p>Available only in Amazon EMR version 5.7.0 and later. The ID of a custom Amazon EBS-backed Linux AMI. If specified, Amazon EMR uses this AMI when it launches cluster EC2 instances. For more information about custom AMIs in Amazon EMR, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-custom-ami.html">Using a Custom AMI</a> in the <i>Amazon EMR Management Guide</i>. If omitted, the cluster uses the base Linux AMI for the <code>ReleaseLabel</code> specified. For Amazon EMR versions 2.x and 3.x, use <code>AmiVersion</code> instead.</p> <p>For information about creating a custom AMI, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/creating-an-ami-ebs.html">Creating an Amazon EBS-Backed Linux AMI</a> in the <i>Amazon Elastic Compute Cloud User Guide for Linux Instances</i>. For information about finding an AMI ID, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/finding-an-ami.html">Finding a Linux AMI</a>. </p>',
        }),
      ]),
    ),
    EbsRootVolumeSize: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The size, in GiB, of the Amazon EBS root device volume of the Linux AMI that is used for each EC2 instance. Available in Amazon EMR version 4.x and later.',
        }),
      ]),
    ),
    RepoUpgradeOnBoot: Type.Optional(
      Type.Intersect([
        RepoUpgradeOnBootSchema,
        Type.Any({
          description:
            'Applies only when <code>CustomAmiID</code> is used. Specifies which updates from the Amazon Linux AMI package repositories to apply automatically when the instance boots using the AMI. If omitted, the default is <code>SECURITY</code>, which indicates that only security updates are applied. If <code>NONE</code> is specified, no updates are applied, and all updates must be applied manually.',
        }),
      ]),
    ),
    KerberosAttributes: Type.Optional(
      Type.Intersect([
        KerberosAttributesSchema,
        Type.Any({
          description:
            'Attributes for Kerberos configuration when Kerberos authentication is enabled using a security configuration. For more information see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-kerberos.html">Use Kerberos Authentication</a> in the <i>Amazon EMR Management Guide</i>.',
        }),
      ]),
    ),
    StepConcurrencyLevel: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Specifies the number of steps that can be executed concurrently. The default value is <code>1</code>. The maximum value is <code>256</code>.',
        }),
      ]),
    ),
    ManagedScalingPolicy: Type.Optional(
      Type.Intersect([
        ManagedScalingPolicySchema,
        Type.Any({
          description: ' The specified managed scaling policy for an Amazon EMR cluster. ',
        }),
      ]),
    ),
    PlacementGroupConfigs: Type.Optional(
      Type.Intersect([
        PlacementGroupConfigListSchema,
        Type.Any({
          description: 'The specified placement group configuration for an Amazon EMR cluster.',
        }),
      ]),
    ),
    AutoTerminationPolicy: Type.Optional(AutoTerminationPolicySchema),
    OSReleaseLabel: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'Specifies a particular Amazon Linux release for all nodes in a cluster launch RunJobFlow request. If a release is not specified, Amazon EMR uses the latest validated Amazon Linux release for cluster launch.',
        }),
      ]),
    ),
  },
  { ref: 'RunJobFlowInput', description: ' Input to the <a>RunJobFlow</a> operation. ' },
)

export type RunJobFlowInput = Static<typeof RunJobFlowInputSchema>

export const SetTerminationProtectionInputSchema = Type.Object(
  {
    JobFlowIds: Type.Intersect([
      XmlStringListSchema,
      Type.Any({
        description:
          ' A list of strings that uniquely identify the clusters to protect. This identifier is returned by <a>RunJobFlow</a> and can also be obtained from <a>DescribeJobFlows</a> . ',
      }),
    ]),
    TerminationProtected: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A Boolean that indicates whether to protect the cluster and prevent the Amazon EC2 instances in the cluster from shutting down due to API calls, user intervention, or job-flow error.',
      }),
    ]),
  },
  {
    ref: 'SetTerminationProtectionInput',
    description: ' The input argument to the <a>TerminationProtection</a> operation. ',
  },
)

export type SetTerminationProtectionInput = Static<typeof SetTerminationProtectionInputSchema>

export const SetVisibleToAllUsersInputSchema = Type.Object(
  {
    JobFlowIds: Type.Intersect([
      XmlStringListSchema,
      Type.Any({ description: 'The unique identifier of the job flow (cluster).' }),
    ]),
    VisibleToAllUsers: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A value of <code>true</code> indicates that an IAM principal in the Amazon Web Services account can perform EMR actions on the cluster that the IAM policies attached to the principal allow. A value of <code>false</code> indicates that only the IAM principal that created the cluster and the Amazon Web Services root user can perform EMR actions on the cluster.',
      }),
    ]),
  },
  {
    ref: 'SetVisibleToAllUsersInput',
    description: 'The input to the SetVisibleToAllUsers action.',
  },
)

export type SetVisibleToAllUsersInput = Static<typeof SetVisibleToAllUsersInputSchema>

export const StartNotebookExecutionOutputSchema = Type.Object(
  {
    NotebookExecutionId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'The unique identifier of the notebook execution.' }),
      ]),
    ),
  },
  { ref: 'StartNotebookExecutionOutput' },
)

export type StartNotebookExecutionOutput = Static<typeof StartNotebookExecutionOutputSchema>

export const StartNotebookExecutionInputSchema = Type.Object(
  {
    EditorId: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({
        description: 'The unique identifier of the EMR Notebook to use for notebook execution.',
      }),
    ]),
    RelativePath: Type.Intersect([
      XmlStringSchema,
      Type.Any({
        description:
          'The path and file name of the notebook file for this execution, relative to the path specified for the EMR Notebook. For example, if you specify a path of <code>s3://MyBucket/MyNotebooks</code> when you create an EMR Notebook for a notebook with an ID of <code>e-ABCDEFGHIJK1234567890ABCD</code> (the <code>EditorID</code> of this request), and you specify a <code>RelativePath</code> of <code>my_notebook_executions/notebook_execution.ipynb</code>, the location of the file for the notebook execution is <code>s3://MyBucket/MyNotebooks/e-ABCDEFGHIJK1234567890ABCD/my_notebook_executions/notebook_execution.ipynb</code>.',
      }),
    ]),
    NotebookExecutionName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'An optional name for the notebook execution.' }),
      ]),
    ),
    NotebookParams: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'Input parameters in JSON format passed to the EMR Notebook at runtime for execution.',
        }),
      ]),
    ),
    ExecutionEngine: Type.Intersect([
      ExecutionEngineConfigSchema,
      Type.Any({
        description: 'Specifies the execution engine (cluster) that runs the notebook execution.',
      }),
    ]),
    ServiceRole: Type.Intersect([
      XmlStringSchema,
      Type.Any({
        description:
          'The name or ARN of the IAM role that is used as the service role for Amazon EMR (the EMR role) for the notebook execution.',
      }),
    ]),
    NotebookInstanceSecurityGroupId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The unique identifier of the Amazon EC2 security group to associate with the EMR Notebook for this notebook execution.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of tags associated with a notebook execution. Tags are user-defined key-value pairs that consist of a required key string with a maximum of 128 characters and an optional value string with a maximum of 256 characters.',
        }),
      ]),
    ),
  },
  { ref: 'StartNotebookExecutionInput' },
)

export type StartNotebookExecutionInput = Static<typeof StartNotebookExecutionInputSchema>

export const StopNotebookExecutionInputSchema = Type.Object(
  {
    NotebookExecutionId: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({ description: 'The unique identifier of the notebook execution.' }),
    ]),
  },
  { ref: 'StopNotebookExecutionInput' },
)

export type StopNotebookExecutionInput = Static<typeof StopNotebookExecutionInputSchema>

export const TerminateJobFlowsInputSchema = Type.Object(
  {
    JobFlowIds: Type.Intersect([
      XmlStringListSchema,
      Type.Any({ description: 'A list of job flows to be shut down.' }),
    ]),
  },
  {
    ref: 'TerminateJobFlowsInput',
    description: ' Input to the <a>TerminateJobFlows</a> operation. ',
  },
)

export type TerminateJobFlowsInput = Static<typeof TerminateJobFlowsInputSchema>

export const UpdateStudioInputSchema = Type.Object(
  {
    StudioId: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({ description: 'The ID of the Amazon EMR Studio to update.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'A descriptive name for the Amazon EMR Studio.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({ description: 'A detailed description to assign to the Amazon EMR Studio.' }),
      ]),
    ),
    SubnetIds: Type.Optional(
      Type.Intersect([
        SubnetIdListSchema,
        Type.Any({
          description:
            'A list of subnet IDs to associate with the Amazon EMR Studio. The list can include new subnet IDs, but must also include all of the subnet IDs previously associated with the Studio. The list order does not matter. A Studio can have a maximum of 5 subnets. The subnets must belong to the same VPC as the Studio. ',
        }),
      ]),
    ),
    DefaultS3Location: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The Amazon S3 location to back up Workspaces and notebook files for the Amazon EMR Studio.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateStudioInput' },
)

export type UpdateStudioInput = Static<typeof UpdateStudioInputSchema>

export const UpdateStudioSessionMappingInputSchema = Type.Object(
  {
    StudioId: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({ description: 'The ID of the Amazon EMR Studio.' }),
    ]),
    IdentityId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The globally unique identifier (GUID) of the user or group. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserId">UserId</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-GroupId">GroupId</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified.',
        }),
      ]),
    ),
    IdentityName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen256Schema,
        Type.Any({
          description:
            'The name of the user or group to update. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_User.html#singlesignon-Type-User-UserName">UserName</a> and <a href="https://docs.aws.amazon.com/singlesignon/latest/IdentityStoreAPIReference/API_Group.html#singlesignon-Type-Group-DisplayName">DisplayName</a> in the <i>IAM Identity Center Identity Store API Reference</i>. Either <code>IdentityName</code> or <code>IdentityId</code> must be specified.',
        }),
      ]),
    ),
    IdentityType: Type.Intersect([
      IdentityTypeSchema,
      Type.Any({ description: 'Specifies whether the identity to update is a user or a group.' }),
    ]),
    SessionPolicyArn: Type.Intersect([
      XmlStringMaxLen256Schema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the session policy to associate with the specified user or group.',
      }),
    ]),
  },
  { ref: 'UpdateStudioSessionMappingInput' },
)

export type UpdateStudioSessionMappingInput = Static<typeof UpdateStudioSessionMappingInputSchema>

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
