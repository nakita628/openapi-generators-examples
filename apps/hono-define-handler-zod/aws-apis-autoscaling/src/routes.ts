import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const XmlStringMaxLen19Schema = z.string().min(1).max(19)

export type XmlStringMaxLen19 = z.infer<typeof XmlStringMaxLen19Schema>

export const ResourceContentionFaultSchema = z.any()

export type ResourceContentionFault = z.infer<typeof ResourceContentionFaultSchema>

export const ServiceLinkedRoleFailureSchema = z.any()

export type ServiceLinkedRoleFailure = z.infer<typeof ServiceLinkedRoleFailureSchema>

export const AttachLoadBalancerTargetGroupsResultTypeSchema = z.object({})

export type AttachLoadBalancerTargetGroupsResultType = z.infer<
  typeof AttachLoadBalancerTargetGroupsResultTypeSchema
>

export const XmlStringMaxLen511Schema = z.string().min(1).max(511)

export type XmlStringMaxLen511 = z.infer<typeof XmlStringMaxLen511Schema>

export const AttachLoadBalancersResultTypeSchema = z.object({})

export type AttachLoadBalancersResultType = z.infer<typeof AttachLoadBalancersResultTypeSchema>

export const XmlStringMaxLen255Schema = z.string().min(1).max(255)

export type XmlStringMaxLen255 = z.infer<typeof XmlStringMaxLen255Schema>

export const AttachTrafficSourcesResultTypeSchema = z.object({}).meta({ examples: [{}] })

export type AttachTrafficSourcesResultType = z.infer<typeof AttachTrafficSourcesResultTypeSchema>

export const TrafficSourceIdentifierSchema = z
  .object({
    Identifier: z.intersection(
      XmlStringMaxLen511Schema,
      z
        .any()
        .meta({
          description:
            '<p>Identifies the traffic source.</p> <p>For Application Load Balancers, Gateway Load Balancers, Network Load Balancers, and VPC Lattice, this will be the Amazon Resource Name (ARN) for a target group in this account and Region. For Classic Load Balancers, this will be the name of the Classic Load Balancer in this account and Region.</p> <p>For example: </p> <ul> <li> <p>Application Load Balancer ARN: <code>arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-targets/1234567890123456</code> </p> </li> <li> <p>Classic Load Balancer name: <code>my-classic-load-balancer</code> </p> </li> <li> <p>VPC Lattice ARN: <code>arn:aws:vpc-lattice:us-west-2:123456789012:targetgroup/tg-1234567890123456</code> </p> </li> </ul> <p>To get the ARN of a target group for a Application Load Balancer, Gateway Load Balancer, or Network Load Balancer, or the name of a Classic Load Balancer, use the Elastic Load Balancing <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> and <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operations.</p> <p>To get the ARN of a target group for VPC Lattice, use the VPC Lattice <a href="https://docs.aws.amazon.com/vpc-lattice/latest/APIReference/API_GetTargetGroup.html">GetTargetGroup</a> API operation.</p>',
        }),
    ),
    Type: z
      .intersection(
        XmlStringMaxLen511Schema,
        z
          .any()
          .meta({
            description:
              '<p>Provides additional context for the value of <code>Identifier</code>.</p> <p>The following lists the valid values:</p> <ul> <li> <p> <code>elb</code> if <code>Identifier</code> is the name of a Classic Load Balancer.</p> </li> <li> <p> <code>elbv2</code> if <code>Identifier</code> is the ARN of an Application Load Balancer, Gateway Load Balancer, or Network Load Balancer target group.</p> </li> <li> <p> <code>vpc-lattice</code> if <code>Identifier</code> is the ARN of a VPC Lattice target group.</p> </li> </ul> <p>Required if the identifier is the name of a Classic Load Balancer.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Identifying information for a traffic source.' })

export type TrafficSourceIdentifier = z.infer<typeof TrafficSourceIdentifierSchema>

export const XmlStringMaxLen64Schema = z.string().min(1).max(64)

export type XmlStringMaxLen64 = z.infer<typeof XmlStringMaxLen64Schema>

export const XmlStringSchema = z.string()

export type XmlString = z.infer<typeof XmlStringSchema>

export const FailedScheduledUpdateGroupActionRequestSchema = z
  .object({
    ScheduledActionName: z.intersection(
      XmlStringMaxLen255Schema,
      z.any().meta({ description: 'The name of the scheduled action.' }),
    ),
    ErrorCode: z
      .intersection(XmlStringMaxLen64Schema, z.any().meta({ description: 'The error code.' }))
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        XmlStringSchema,
        z.any().meta({ description: 'The error message accompanying the error code.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes a scheduled action that could not be created, updated, or deleted.',
  })

export type FailedScheduledUpdateGroupActionRequest = z.infer<
  typeof FailedScheduledUpdateGroupActionRequestSchema
>

export const FailedScheduledUpdateGroupActionRequestsSchema = z.array(
  FailedScheduledUpdateGroupActionRequestSchema,
)

export type FailedScheduledUpdateGroupActionRequests = z.infer<
  typeof FailedScheduledUpdateGroupActionRequestsSchema
>

export const BatchDeleteScheduledActionAnswerSchema = z.object({
  FailedScheduledActions: z
    .intersection(
      FailedScheduledUpdateGroupActionRequestsSchema,
      z
        .any()
        .meta({
          description:
            'The names of the scheduled actions that could not be deleted, including an error message.',
        }),
    )
    .exactOptional(),
})

export type BatchDeleteScheduledActionAnswer = z.infer<
  typeof BatchDeleteScheduledActionAnswerSchema
>

export const BatchPutScheduledUpdateGroupActionAnswerSchema = z.object({
  FailedScheduledUpdateGroupActions: z
    .intersection(
      FailedScheduledUpdateGroupActionRequestsSchema,
      z
        .any()
        .meta({
          description:
            'The names of the scheduled actions that could not be created or updated, including an error message.',
        }),
    )
    .exactOptional(),
})

export type BatchPutScheduledUpdateGroupActionAnswer = z.infer<
  typeof BatchPutScheduledUpdateGroupActionAnswerSchema
>

export const TimestampTypeSchema = z.iso.datetime({ offset: true })

export type TimestampType = z.infer<typeof TimestampTypeSchema>

export const AutoScalingGroupMinSizeSchema = z.int()

export type AutoScalingGroupMinSize = z.infer<typeof AutoScalingGroupMinSizeSchema>

export const AutoScalingGroupMaxSizeSchema = z.int()

export type AutoScalingGroupMaxSize = z.infer<typeof AutoScalingGroupMaxSizeSchema>

export const AutoScalingGroupDesiredCapacitySchema = z.int()

export type AutoScalingGroupDesiredCapacity = z.infer<typeof AutoScalingGroupDesiredCapacitySchema>

export const ScheduledUpdateGroupActionRequestSchema = z
  .object({
    ScheduledActionName: z.intersection(
      XmlStringMaxLen255Schema,
      z.any().meta({ description: 'The name of the scaling action.' }),
    ),
    StartTime: z
      .intersection(
        TimestampTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The date and time for the action to start, in YYYY-MM-DDThh:mm:ssZ format in UTC/GMT only and in quotes (for example, <code>"2019-06-01T00:00:00Z"</code>).</p> <p>If you specify <code>Recurrence</code> and <code>StartTime</code>, Amazon EC2 Auto Scaling performs the action at this time, and then performs the action based on the specified recurrence.</p> <p>If you try to schedule the action in the past, Amazon EC2 Auto Scaling returns an error message.</p>',
          }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampTypeSchema,
        z
          .any()
          .meta({ description: 'The date and time for the recurring schedule to end, in UTC.' }),
      )
      .exactOptional(),
    Recurrence: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({
            description:
              '<p>The recurring schedule for the action, in Unix cron syntax format. This format consists of five fields separated by white spaces: [Minute] [Hour] [Day_of_Month] [Month_of_Year] [Day_of_Week]. The value must be in quotes (for example, <code>"30 0 1 1,6,12 *"</code>). For more information about this format, see <a href="http://crontab.org">Crontab</a>.</p> <p>When <code>StartTime</code> and <code>EndTime</code> are specified with <code>Recurrence</code>, they form the boundaries of when the recurring action starts and stops.</p> <p>Cron expressions use Universal Coordinated Time (UTC) by default.</p>',
          }),
      )
      .exactOptional(),
    MinSize: z
      .intersection(
        AutoScalingGroupMinSizeSchema,
        z.any().meta({ description: 'The minimum size of the Auto Scaling group.' }),
      )
      .exactOptional(),
    MaxSize: z
      .intersection(
        AutoScalingGroupMaxSizeSchema,
        z.any().meta({ description: 'The maximum size of the Auto Scaling group.' }),
      )
      .exactOptional(),
    DesiredCapacity: z
      .intersection(
        AutoScalingGroupDesiredCapacitySchema,
        z
          .any()
          .meta({
            description:
              'The desired capacity is the initial capacity of the Auto Scaling group after the scheduled action runs and the capacity it attempts to maintain.',
          }),
      )
      .exactOptional(),
    TimeZone: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the time zone for a cron expression. If a time zone is not provided, UTC is used by default. </p> <p>Valid values are the canonical names of the IANA time zones, derived from the IANA Time Zone Database (such as <code>Etc/GMT+9</code> or <code>Pacific/Tahiti</code>). For more information, see <a href="https://en.wikipedia.org/wiki/List_of_tz_database_time_zones">https://en.wikipedia.org/wiki/List_of_tz_database_time_zones</a>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes information used for one or more scheduled scaling action updates in a <a>BatchPutScheduledUpdateGroupAction</a> operation.',
  })

export type ScheduledUpdateGroupActionRequest = z.infer<
  typeof ScheduledUpdateGroupActionRequestSchema
>

export const AlreadyExistsFaultSchema = z.any()

export type AlreadyExistsFault = z.infer<typeof AlreadyExistsFaultSchema>

export const LimitExceededFaultSchema = z.any()

export type LimitExceededFault = z.infer<typeof LimitExceededFaultSchema>

export const CancelInstanceRefreshAnswerSchema = z
  .object({
    InstanceRefreshId: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({
            description:
              'The instance refresh ID associated with the request. This is the unique ID assigned to the instance refresh when it was started.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ InstanceRefreshId: '08b91cf7-8fa6-48af-b6a6-d227f40f1b9b' }] })

export type CancelInstanceRefreshAnswer = z.infer<typeof CancelInstanceRefreshAnswerSchema>

export const ActiveInstanceRefreshNotFoundFaultSchema = z.any()

export type ActiveInstanceRefreshNotFoundFault = z.infer<
  typeof ActiveInstanceRefreshNotFoundFaultSchema
>

export const CompleteLifecycleActionAnswerSchema = z.object({})

export type CompleteLifecycleActionAnswer = z.infer<typeof CompleteLifecycleActionAnswerSchema>

export const LaunchTemplateNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9\(\)\.\-\/_]+/)
  .min(3)
  .max(128)

export type LaunchTemplateName = z.infer<typeof LaunchTemplateNameSchema>

export const LaunchTemplateSpecificationSchema = z
  .object({
    LaunchTemplateId: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({
            description:
              '<p>The ID of the launch template. To get the template ID, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
          }),
      )
      .exactOptional(),
    LaunchTemplateName: z
      .intersection(
        LaunchTemplateNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the launch template. To get the template name, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({
            description:
              'The version number, <code>$Latest</code>, or <code>$Default</code>. To get the version number, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplateVersions.html">DescribeLaunchTemplateVersions</a> API operation. New launch template versions can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplateVersion.html">CreateLaunchTemplateVersion</a> API. If the value is <code>$Latest</code>, Amazon EC2 Auto Scaling selects the latest version of the launch template when launching instances. If the value is <code>$Default</code>, Amazon EC2 Auto Scaling selects the default version of the launch template when launching instances. The default value is <code>$Default</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the launch template and the version of the launch template that Amazon EC2 Auto Scaling uses to launch Amazon EC2 instances. For more information about launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchTemplates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
  })

export type LaunchTemplateSpecification = z.infer<typeof LaunchTemplateSpecificationSchema>

export const XmlStringMaxLen32Schema = z.string().min(1).max(32)

export type XmlStringMaxLen32 = z.infer<typeof XmlStringMaxLen32Schema>

export const NullablePositiveIntegerSchema = z.int().min(0)

export type NullablePositiveInteger = z.infer<typeof NullablePositiveIntegerSchema>

export const VCpuCountRequestSchema = z
  .object({
    Min: z.intersection(
      NullablePositiveIntegerSchema,
      z.any().meta({ description: 'The minimum number of vCPUs.' }),
    ),
    Max: z
      .intersection(
        NullablePositiveIntegerSchema,
        z.any().meta({ description: 'The maximum number of vCPUs.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the minimum and maximum for the <code>VCpuCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  })

export type VCpuCountRequest = z.infer<typeof VCpuCountRequestSchema>

export const MemoryMiBRequestSchema = z
  .object({
    Min: z.intersection(
      NullablePositiveIntegerSchema,
      z.any().meta({ description: 'The memory minimum in MiB.' }),
    ),
    Max: z
      .intersection(
        NullablePositiveIntegerSchema,
        z.any().meta({ description: 'The memory maximum in MiB.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the minimum and maximum for the <code>MemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  })

export type MemoryMiBRequest = z.infer<typeof MemoryMiBRequestSchema>

export const CpuManufacturerSchema = z.enum(['intel', 'amd', 'amazon-web-services'])

export type CpuManufacturer = z.infer<typeof CpuManufacturerSchema>

export const CpuManufacturersSchema = z.array(CpuManufacturerSchema)

export type CpuManufacturers = z.infer<typeof CpuManufacturersSchema>

export const NullablePositiveDoubleSchema = z.number().min(0)

export type NullablePositiveDouble = z.infer<typeof NullablePositiveDoubleSchema>

export const MemoryGiBPerVCpuRequestSchema = z
  .object({
    Min: z
      .intersection(
        NullablePositiveDoubleSchema,
        z.any().meta({ description: 'The memory minimum in GiB.' }),
      )
      .exactOptional(),
    Max: z
      .intersection(
        NullablePositiveDoubleSchema,
        z.any().meta({ description: 'The memory maximum in GiB.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the minimum and maximum for the <code>MemoryGiBPerVCpu</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  })

export type MemoryGiBPerVCpuRequest = z.infer<typeof MemoryGiBPerVCpuRequestSchema>

export const ExcludedInstanceSchema = z
  .string()
  .regex(/[a-zA-Z0-9\.\*\-]+/)
  .min(1)
  .max(30)

export type ExcludedInstance = z.infer<typeof ExcludedInstanceSchema>

export const ExcludedInstanceTypesSchema = z.array(ExcludedInstanceSchema).max(400)

export type ExcludedInstanceTypes = z.infer<typeof ExcludedInstanceTypesSchema>

export const InstanceGenerationSchema = z.enum(['current', 'previous'])

export type InstanceGeneration = z.infer<typeof InstanceGenerationSchema>

export const InstanceGenerationsSchema = z.array(InstanceGenerationSchema)

export type InstanceGenerations = z.infer<typeof InstanceGenerationsSchema>

export const BareMetalSchema = z.enum(['included', 'excluded', 'required'])

export type BareMetal = z.infer<typeof BareMetalSchema>

export const BurstablePerformanceSchema = z.enum(['included', 'excluded', 'required'])

export type BurstablePerformance = z.infer<typeof BurstablePerformanceSchema>

export const NullableBooleanSchema = z.boolean()

export type NullableBoolean = z.infer<typeof NullableBooleanSchema>

export const NetworkInterfaceCountRequestSchema = z
  .object({
    Min: z
      .intersection(
        NullablePositiveIntegerSchema,
        z.any().meta({ description: 'The minimum number of network interfaces.' }),
      )
      .exactOptional(),
    Max: z
      .intersection(
        NullablePositiveIntegerSchema,
        z.any().meta({ description: 'The maximum number of network interfaces.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the minimum and maximum for the <code>NetworkInterfaceCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  })

export type NetworkInterfaceCountRequest = z.infer<typeof NetworkInterfaceCountRequestSchema>

export const LocalStorageSchema = z.enum(['included', 'excluded', 'required'])

export type LocalStorage = z.infer<typeof LocalStorageSchema>

export const LocalStorageTypeSchema = z.enum(['hdd', 'ssd'])

export type LocalStorageType = z.infer<typeof LocalStorageTypeSchema>

export const LocalStorageTypesSchema = z.array(LocalStorageTypeSchema)

export type LocalStorageTypes = z.infer<typeof LocalStorageTypesSchema>

export const TotalLocalStorageGBRequestSchema = z
  .object({
    Min: z
      .intersection(
        NullablePositiveDoubleSchema,
        z.any().meta({ description: 'The storage minimum in GB.' }),
      )
      .exactOptional(),
    Max: z
      .intersection(
        NullablePositiveDoubleSchema,
        z.any().meta({ description: 'The storage maximum in GB.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the minimum and maximum for the <code>TotalLocalStorageGB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  })

export type TotalLocalStorageGBRequest = z.infer<typeof TotalLocalStorageGBRequestSchema>

export const BaselineEbsBandwidthMbpsRequestSchema = z
  .object({
    Min: z
      .intersection(
        NullablePositiveIntegerSchema,
        z.any().meta({ description: 'The minimum value in Mbps.' }),
      )
      .exactOptional(),
    Max: z
      .intersection(
        NullablePositiveIntegerSchema,
        z.any().meta({ description: 'The maximum value in Mbps.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the minimum and maximum for the <code>BaselineEbsBandwidthMbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  })

export type BaselineEbsBandwidthMbpsRequest = z.infer<typeof BaselineEbsBandwidthMbpsRequestSchema>

export const AcceleratorTypeSchema = z.enum(['gpu', 'fpga', 'inference'])

export type AcceleratorType = z.infer<typeof AcceleratorTypeSchema>

export const AcceleratorTypesSchema = z.array(AcceleratorTypeSchema)

export type AcceleratorTypes = z.infer<typeof AcceleratorTypesSchema>

export const AcceleratorCountRequestSchema = z
  .object({
    Min: z
      .intersection(
        NullablePositiveIntegerSchema,
        z.any().meta({ description: 'The minimum value.' }),
      )
      .exactOptional(),
    Max: z
      .intersection(
        NullablePositiveIntegerSchema,
        z.any().meta({ description: 'The maximum value.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the minimum and maximum for the <code>AcceleratorCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  })

export type AcceleratorCountRequest = z.infer<typeof AcceleratorCountRequestSchema>

export const AcceleratorManufacturerSchema = z.enum([
  'nvidia',
  'amd',
  'amazon-web-services',
  'xilinx',
])

export type AcceleratorManufacturer = z.infer<typeof AcceleratorManufacturerSchema>

export const AcceleratorManufacturersSchema = z.array(AcceleratorManufacturerSchema)

export type AcceleratorManufacturers = z.infer<typeof AcceleratorManufacturersSchema>

export const AcceleratorNameSchema = z.enum([
  'a100',
  'v100',
  'k80',
  't4',
  'm60',
  'radeon-pro-v520',
  'vu9p',
])

export type AcceleratorName = z.infer<typeof AcceleratorNameSchema>

export const AcceleratorNamesSchema = z.array(AcceleratorNameSchema)

export type AcceleratorNames = z.infer<typeof AcceleratorNamesSchema>

export const AcceleratorTotalMemoryMiBRequestSchema = z
  .object({
    Min: z
      .intersection(
        NullablePositiveIntegerSchema,
        z.any().meta({ description: 'The memory minimum in MiB.' }),
      )
      .exactOptional(),
    Max: z
      .intersection(
        NullablePositiveIntegerSchema,
        z.any().meta({ description: 'The memory maximum in MiB.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the minimum and maximum for the <code>AcceleratorTotalMemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  })

export type AcceleratorTotalMemoryMiBRequest = z.infer<
  typeof AcceleratorTotalMemoryMiBRequestSchema
>

export const NetworkBandwidthGbpsRequestSchema = z
  .object({
    Min: z
      .intersection(
        NullablePositiveDoubleSchema,
        z
          .any()
          .meta({
            description: 'The minimum amount of network bandwidth, in gigabits per second (Gbps).',
          }),
      )
      .exactOptional(),
    Max: z
      .intersection(
        NullablePositiveDoubleSchema,
        z
          .any()
          .meta({
            description: 'The maximum amount of network bandwidth, in gigabits per second (Gbps).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Specifies the minimum and maximum for the <code>NetworkBandwidthGbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.</p> <note> <p>Setting the minimum bandwidth does not guarantee that your instance will achieve the minimum bandwidth. Amazon EC2 will identify instance types that support the specified minimum bandwidth, but the actual bandwidth of your instance might go below the specified minimum at times. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html#available-instance-bandwidth">Available instance bandwidth</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
  })

export type NetworkBandwidthGbpsRequest = z.infer<typeof NetworkBandwidthGbpsRequestSchema>

export const AllowedInstanceTypeSchema = z
  .string()
  .regex(/[a-zA-Z0-9\.\*\-]+/)
  .min(1)
  .max(30)

export type AllowedInstanceType = z.infer<typeof AllowedInstanceTypeSchema>

export const AllowedInstanceTypesSchema = z.array(AllowedInstanceTypeSchema).max(400)

export type AllowedInstanceTypes = z.infer<typeof AllowedInstanceTypesSchema>

export const InstanceRequirementsSchema = z
  .object({
    VCpuCount: z.intersection(
      VCpuCountRequestSchema,
      z
        .any()
        .meta({ description: 'The minimum and maximum number of vCPUs for an instance type.' }),
    ),
    MemoryMiB: z.intersection(
      MemoryMiBRequestSchema,
      z
        .any()
        .meta({
          description: 'The minimum and maximum instance memory size for an instance type, in MiB.',
        }),
    ),
    CpuManufacturers: z
      .intersection(
        CpuManufacturersSchema,
        z
          .any()
          .meta({
            description:
              "<p>Lists which specific CPU manufacturers to include.</p> <ul> <li> <p>For instance types with Intel CPUs, specify <code>intel</code>.</p> </li> <li> <p>For instance types with AMD CPUs, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services CPUs, specify <code>amazon-web-services</code>.</p> </li> </ul> <note> <p>Don't confuse the CPU hardware manufacturer with the CPU hardware architecture. Instances will be launched with a compatible CPU architecture based on the Amazon Machine Image (AMI) that you specify in your launch template. </p> </note> <p>Default: Any manufacturer</p>",
          }),
      )
      .exactOptional(),
    MemoryGiBPerVCpu: z
      .intersection(
        MemoryGiBPerVCpuRequestSchema,
        z
          .any()
          .meta({
            description:
              '<p>The minimum and maximum amount of memory per vCPU for an instance type, in GiB.</p> <p>Default: No minimum or maximum limits</p>',
          }),
      )
      .exactOptional(),
    ExcludedInstanceTypes: z
      .intersection(
        ExcludedInstanceTypesSchema,
        z
          .any()
          .meta({
            description:
              "<p>The instance types to exclude. You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to exclude an instance family, type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>. </p> <p>For example, if you specify <code>c5*</code>, you are excluding the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will exclude all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>ExcludedInstanceTypes</code>, you can't specify <code>AllowedInstanceTypes</code>.</p> </note> <p>Default: No excluded instance types</p>",
          }),
      )
      .exactOptional(),
    InstanceGenerations: z
      .intersection(
        InstanceGenerationsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether current or previous generation instance types are included.</p> <ul> <li> <p>For current generation instance types, specify <code>current</code>. The current generation includes EC2 instance types currently recommended for use. This typically includes the latest two to three generations in each instance family. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </li> <li> <p>For previous generation instance types, specify <code>previous</code>.</p> </li> </ul> <p>Default: Any current or previous generation</p>',
          }),
      )
      .exactOptional(),
    SpotMaxPricePercentageOverLowestPrice: z
      .intersection(
        NullablePositiveIntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The price protection threshold for Spot Instances. This is the maximum you’ll pay for a Spot Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>100</code> </p>',
          }),
      )
      .exactOptional(),
    OnDemandMaxPricePercentageOverLowestPrice: z
      .intersection(
        NullablePositiveIntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The price protection threshold for On-Demand Instances. This is the maximum you’ll pay for an On-Demand Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>20</code> </p>',
          }),
      )
      .exactOptional(),
    BareMetal: z
      .intersection(
        BareMetalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether bare metal instance types are included, excluded, or required.</p> <p>Default: <code>excluded</code> </p>',
          }),
      )
      .exactOptional(),
    BurstablePerformance: z
      .intersection(
        BurstablePerformanceSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether burstable performance instance types are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>excluded</code> </p>',
          }),
      )
      .exactOptional(),
    RequireHibernateSupport: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether instance types must provide On-Demand Instance hibernation support.</p> <p>Default: <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    NetworkInterfaceCount: z
      .intersection(
        NetworkInterfaceCountRequestSchema,
        z
          .any()
          .meta({
            description:
              '<p>The minimum and maximum number of network interfaces for an instance type.</p> <p>Default: No minimum or maximum limits</p>',
          }),
      )
      .exactOptional(),
    LocalStorage: z
      .intersection(
        LocalStorageSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether instance types with instance store volumes are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>included</code> </p>',
          }),
      )
      .exactOptional(),
    LocalStorageTypes: z
      .intersection(
        LocalStorageTypesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates the type of local storage that is required.</p> <ul> <li> <p>For instance types with hard disk drive (HDD) storage, specify <code>hdd</code>.</p> </li> <li> <p>For instance types with solid state drive (SSD) storage, specify <code>ssd</code>.</p> </li> </ul> <p>Default: Any local storage type</p>',
          }),
      )
      .exactOptional(),
    TotalLocalStorageGB: z
      .intersection(
        TotalLocalStorageGBRequestSchema,
        z
          .any()
          .meta({
            description:
              '<p>The minimum and maximum total local storage size for an instance type, in GB.</p> <p>Default: No minimum or maximum limits</p>',
          }),
      )
      .exactOptional(),
    BaselineEbsBandwidthMbps: z
      .intersection(
        BaselineEbsBandwidthMbpsRequestSchema,
        z
          .any()
          .meta({
            description:
              '<p>The minimum and maximum baseline bandwidth performance for an instance type, in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS–optimized instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: No minimum or maximum limits</p>',
          }),
      )
      .exactOptional(),
    AcceleratorTypes: z
      .intersection(
        AcceleratorTypesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Lists the accelerator types that must be on an instance type.</p> <ul> <li> <p>For instance types with GPU accelerators, specify <code>gpu</code>.</p> </li> <li> <p>For instance types with FPGA accelerators, specify <code>fpga</code>.</p> </li> <li> <p>For instance types with inference accelerators, specify <code>inference</code>.</p> </li> </ul> <p>Default: Any accelerator type</p>',
          }),
      )
      .exactOptional(),
    AcceleratorCount: z
      .intersection(
        AcceleratorCountRequestSchema,
        z
          .any()
          .meta({
            description:
              '<p>The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) for an instance type.</p> <p>To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.</p> <p>Default: No minimum or maximum limits</p>',
          }),
      )
      .exactOptional(),
    AcceleratorManufacturers: z
      .intersection(
        AcceleratorManufacturersSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether instance types must have accelerators by specific manufacturers.</p> <ul> <li> <p>For instance types with NVIDIA devices, specify <code>nvidia</code>.</p> </li> <li> <p>For instance types with AMD devices, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services devices, specify <code>amazon-web-services</code>.</p> </li> <li> <p>For instance types with Xilinx devices, specify <code>xilinx</code>.</p> </li> </ul> <p>Default: Any manufacturer</p>',
          }),
      )
      .exactOptional(),
    AcceleratorNames: z
      .intersection(
        AcceleratorNamesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Lists the accelerators that must be on an instance type.</p> <ul> <li> <p>For instance types with NVIDIA A100 GPUs, specify <code>a100</code>.</p> </li> <li> <p>For instance types with NVIDIA V100 GPUs, specify <code>v100</code>.</p> </li> <li> <p>For instance types with NVIDIA K80 GPUs, specify <code>k80</code>.</p> </li> <li> <p>For instance types with NVIDIA T4 GPUs, specify <code>t4</code>.</p> </li> <li> <p>For instance types with NVIDIA M60 GPUs, specify <code>m60</code>.</p> </li> <li> <p>For instance types with AMD Radeon Pro V520 GPUs, specify <code>radeon-pro-v520</code>.</p> </li> <li> <p>For instance types with Xilinx VU9P FPGAs, specify <code>vu9p</code>.</p> </li> </ul> <p>Default: Any accelerator</p>',
          }),
      )
      .exactOptional(),
    AcceleratorTotalMemoryMiB: z
      .intersection(
        AcceleratorTotalMemoryMiBRequestSchema,
        z
          .any()
          .meta({
            description:
              '<p>The minimum and maximum total memory size for the accelerators on an instance type, in MiB.</p> <p>Default: No minimum or maximum limits</p>',
          }),
      )
      .exactOptional(),
    NetworkBandwidthGbps: z
      .intersection(
        NetworkBandwidthGbpsRequestSchema,
        z
          .any()
          .meta({
            description:
              '<p>The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).</p> <p>Default: No minimum or maximum limits</p>',
          }),
      )
      .exactOptional(),
    AllowedInstanceTypes: z
      .intersection(
        AllowedInstanceTypesSchema,
        z
          .any()
          .meta({
            description:
              "<p>The instance types to apply your specified attributes against. All other instance types are ignored, even if they match your specified attributes.</p> <p>You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to allow an instance type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>.</p> <p>For example, if you specify <code>c5*</code>, Amazon EC2 Auto Scaling will allow the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will allow all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>AllowedInstanceTypes</code>, you can't specify <code>ExcludedInstanceTypes</code>.</p> </note> <p>Default: All instance types</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The attributes for the instance types for a mixed instances policy. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>When you specify multiple attributes, you get instance types that satisfy all of the specified attributes. If you specify multiple values for an attribute, you get instance types that satisfy any of the specified values.</p> <p>To limit the list of instance types from which Amazon EC2 Auto Scaling can identify matching instance types, you can use one of the following parameters, but not both in the same request:</p> <ul> <li> <p> <code>AllowedInstanceTypes</code> - The instance types to include in the list. All other instance types are ignored, even if they match your specified attributes.</p> </li> <li> <p> <code>ExcludedInstanceTypes</code> - The instance types to exclude from the list, even if they match your specified attributes.</p> </li> </ul> <note> <p>You must specify <code>VCpuCount</code> and <code>MemoryMiB</code>. All other attributes are optional. Any unspecified optional attribute is set to its default.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-instance-type-requirements.html">Creating an Auto Scaling group using attribute-based instance type selection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. For help determining which instance types match your attributes before you apply them to your Auto Scaling group, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html#ec2fleet-get-instance-types-from-instance-requirements">Preview instance types with specified attributes</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p>',
  })

export type InstanceRequirements = z.infer<typeof InstanceRequirementsSchema>

export const LaunchTemplateOverridesSchema = z
  .object({
    InstanceType: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({
            description:
              '<p>The instance type, such as <code>m3.xlarge</code>. You must specify an instance type that is supported in your requested Region and Availability Zones. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>You can specify up to 40 instance types per Auto Scaling group.</p>',
          }),
      )
      .exactOptional(),
    WeightedCapacity: z
      .intersection(
        XmlStringMaxLen32Schema,
        z
          .any()
          .meta({
            description:
              '<p>If you provide a list of instance types to use, you can specify the number of capacity units provided by each instance type in terms of virtual CPUs, memory, storage, throughput, or other relative performance characteristic. When a Spot or On-Demand Instance is launched, the capacity units count toward the desired capacity. Amazon EC2 Auto Scaling launches instances until the desired capacity is totally fulfilled, even if this results in an overage. For example, if there are two units remaining to fulfill capacity, and Amazon EC2 Auto Scaling can only launch an instance with a <code>WeightedCapacity</code> of five units, the instance is launched, and the desired capacity is exceeded by three units. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-instance-weighting.html">Configuring instance weighting for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. Value must be in the range of 1–999.</p> <p>If you specify a value for <code>WeightedCapacity</code> for one instance type, you must specify a value for <code>WeightedCapacity</code> for all of them.</p> <important> <p>Every Auto Scaling group has three size parameters (<code>DesiredCapacity</code>, <code>MaxSize</code>, and <code>MinSize</code>). Usually, you set these sizes based on a specific number of instances. However, if you configure a mixed instances policy that defines weights for the instance types, you must specify these sizes with the same units that you use for weighting instances. </p> </important>',
          }),
      )
      .exactOptional(),
    LaunchTemplateSpecification: z
      .intersection(
        LaunchTemplateSpecificationSchema,
        z
          .any()
          .meta({
            description:
              '<p>Provides a launch template for the specified instance type or set of instance requirements. For example, some instance types might require a launch template with a different AMI. If not provided, Amazon EC2 Auto Scaling uses the launch template that\'s specified in the <code>LaunchTemplate</code> definition. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-launch-template-overrides.html">Specifying a different launch template for an instance type</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. </p> <p>You can specify up to 20 launch templates per Auto Scaling group. The launch templates specified in the overrides and in the <code>LaunchTemplate</code> definition count towards this limit.</p>',
          }),
      )
      .exactOptional(),
    InstanceRequirements: z
      .intersection(
        InstanceRequirementsSchema,
        z
          .any()
          .meta({
            description:
              "<p>The instance requirements. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>You can specify up to four separate sets of instance requirements per Auto Scaling group. This is useful for provisioning instances from different Amazon Machine Images (AMIs) in the same Auto Scaling group. To do this, create the AMIs and create a new launch template for each AMI. Then, create a compatible set of instance requirements for each launch template. </p> <note> <p>If you specify <code>InstanceRequirements</code>, you can't specify <code>InstanceType</code>.</p> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Use this structure to let Amazon EC2 Auto Scaling do the following when the Auto Scaling group has a mixed instances policy:</p> <ul> <li> <p>Override the instance type that is specified in the launch template.</p> </li> <li> <p>Use multiple instance types.</p> </li> </ul> <p>Specify the instance types that you want, or define your instance requirements instead and let Amazon EC2 Auto Scaling provision the available instance types that meet your requirements. This can provide Amazon EC2 Auto Scaling with a larger selection of instance types to choose from when fulfilling Spot and On-Demand capacities. You can view which instance types are matched before you apply the instance requirements to your Auto Scaling group.</p> <p>After you define your instance requirements, you don't have to keep updating these settings to get new EC2 instance types automatically. Amazon EC2 Auto Scaling uses the instance requirements of the Auto Scaling group to determine whether a new EC2 instance type can be used.</p>",
  })

export type LaunchTemplateOverrides = z.infer<typeof LaunchTemplateOverridesSchema>

export const OverridesSchema = z.array(LaunchTemplateOverridesSchema)

export type Overrides = z.infer<typeof OverridesSchema>

export const LaunchTemplateSchema = z
  .object({
    LaunchTemplateSpecification: z
      .intersection(
        LaunchTemplateSpecificationSchema,
        z.any().meta({ description: 'The launch template.' }),
      )
      .exactOptional(),
    Overrides: z
      .intersection(
        OverridesSchema,
        z
          .any()
          .meta({
            description:
              'Any properties that you specify override the same properties in the launch template.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Use this structure to specify the launch templates and instance types (overrides) for a mixed instances policy.',
  })

export type LaunchTemplate = z.infer<typeof LaunchTemplateSchema>

export const OnDemandBaseCapacitySchema = z.int()

export type OnDemandBaseCapacity = z.infer<typeof OnDemandBaseCapacitySchema>

export const OnDemandPercentageAboveBaseCapacitySchema = z.int()

export type OnDemandPercentageAboveBaseCapacity = z.infer<
  typeof OnDemandPercentageAboveBaseCapacitySchema
>

export const SpotInstancePoolsSchema = z.int()

export type SpotInstancePools = z.infer<typeof SpotInstancePoolsSchema>

export const MixedInstanceSpotPriceSchema = z.string().min(0).max(255)

export type MixedInstanceSpotPrice = z.infer<typeof MixedInstanceSpotPriceSchema>

export const InstancesDistributionSchema = z
  .object({
    OnDemandAllocationStrategy: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The allocation strategy to apply to your On-Demand Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>lowest-price</dt> <dd> <p>Uses price to determine which instance types are the highest priority, launching the lowest priced instance types within an Availability Zone first. This is the default value for Auto Scaling groups that specify <a>InstanceRequirements</a>. </p> </dd> <dt>prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling launches your highest priority instance types first. If all your On-Demand capacity cannot be fulfilled using your highest priority instance type, then Amazon EC2 Auto Scaling launches the remaining capacity using the second priority instance type, and so on. This is the default value for Auto Scaling groups that don't specify <a>InstanceRequirements</a> and cannot be used for groups that do.</p> </dd> </dl>",
          }),
      )
      .exactOptional(),
    OnDemandBaseCapacity: z
      .intersection(
        OnDemandBaseCapacitySchema,
        z
          .any()
          .meta({
            description:
              "<p>The minimum amount of the Auto Scaling group's capacity that must be fulfilled by On-Demand Instances. This base portion is launched first as your group scales.</p> <p>This number has the same unit of measurement as the group's desired capacity. If you change the default unit of measurement (number of instances) by specifying weighted capacity values in your launch template overrides list, or by changing the default desired capacity type setting of the group, you must specify this number using the same unit of measurement.</p> <p>Default: 0</p>",
          }),
      )
      .exactOptional(),
    OnDemandPercentageAboveBaseCapacity: z
      .intersection(
        OnDemandPercentageAboveBaseCapacitySchema,
        z
          .any()
          .meta({
            description:
              '<p>Controls the percentages of On-Demand Instances and Spot Instances for your additional capacity beyond <code>OnDemandBaseCapacity</code>. Expressed as a number (for example, 20 specifies 20% On-Demand Instances, 80% Spot Instances). If set to 100, only On-Demand Instances are used.</p> <p>Default: 100</p>',
          }),
      )
      .exactOptional(),
    SpotAllocationStrategy: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The allocation strategy to apply to your Spot Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>capacity-optimized</dt> <dd> <p>Requests Spot Instances using pools that are optimally chosen based on the available Spot capacity. This strategy has the lowest risk of interruption. To give certain instance types a higher chance of launching first, use <code>capacity-optimized-prioritized</code>.</p> </dd> <dt>capacity-optimized-prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling honors the instance type priorities on a best effort basis but optimizes for capacity first. Note that if the On-Demand allocation strategy is set to <code>prioritized</code>, the same priority is applied when fulfilling On-Demand capacity. This is not a valid value for Auto Scaling groups that specify <a>InstanceRequirements</a>.</p> </dd> <dt>lowest-price</dt> <dd> <p>Requests Spot Instances using the lowest priced pools within an Availability Zone, across the number of Spot pools that you specify for the <code>SpotInstancePools</code> property. To ensure that your desired capacity is met, you might receive Spot Instances from several pools. This is the default value, but it might lead to high interruption rates because this strategy only considers instance price and not available capacity.</p> </dd> <dt>price-capacity-optimized (recommended)</dt> <dd> <p>The price and capacity optimized allocation strategy looks at both price and capacity to select the Spot Instance pools that are the least likely to be interrupted and have the lowest possible price.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    SpotInstancePools: z
      .intersection(
        SpotInstancePoolsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of Spot Instance pools across which to allocate your Spot Instances. The Spot pools are determined from the different instance types in the overrides. Valid only when the <code>SpotAllocationStrategy</code> is <code>lowest-price</code>. Value must be in the range of 1–20.</p> <p>Default: 2</p>',
          }),
      )
      .exactOptional(),
    SpotMaxPrice: z
      .intersection(
        MixedInstanceSpotPriceSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum price per unit hour that you are willing to pay for a Spot Instance. If your maximum price is lower than the Spot price for the instance types that you selected, your Spot Instances are not launched. We do not recommend specifying a maximum price because it can lead to increased interruptions. When Spot Instances launch, you pay the current Spot price. To remove a maximum price that you previously set, include the property but specify an empty string ("") for the value.</p> <important> <p>If you specify a maximum price, your instances will be interrupted more frequently than if you do not specify one.</p> </important> <p>Valid Range: Minimum value of 0.001</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Use this structure to specify the distribution of On-Demand Instances and Spot Instances and the allocation strategies used to fulfill On-Demand and Spot capacities for a mixed instances policy.',
  })

export type InstancesDistribution = z.infer<typeof InstancesDistributionSchema>

export const XmlStringMaxLen1600Schema = z.string().min(1).max(1600)

export type XmlStringMaxLen1600 = z.infer<typeof XmlStringMaxLen1600Schema>

export const AsciiStringMaxLen255Schema = z
  .string()
  .regex(/[A-Za-z0-9\-_\/]+/)
  .min(1)
  .max(255)

export type AsciiStringMaxLen255 = z.infer<typeof AsciiStringMaxLen255Schema>

export const LifecycleTransitionSchema = z.string()

export type LifecycleTransition = z.infer<typeof LifecycleTransitionSchema>

export const XmlStringMaxLen1023Schema = z.string().min(1).max(1023)

export type XmlStringMaxLen1023 = z.infer<typeof XmlStringMaxLen1023Schema>

export const HeartbeatTimeoutSchema = z.int()

export type HeartbeatTimeout = z.infer<typeof HeartbeatTimeoutSchema>

export const LifecycleActionResultSchema = z.string()

export type LifecycleActionResult = z.infer<typeof LifecycleActionResultSchema>

export const NotificationTargetResourceNameSchema = z.string().min(0).max(255)

export type NotificationTargetResourceName = z.infer<typeof NotificationTargetResourceNameSchema>

export const LifecycleHookSpecificationSchema = z
  .object({
    LifecycleHookName: z.intersection(
      AsciiStringMaxLen255Schema,
      z.any().meta({ description: 'The name of the lifecycle hook.' }),
    ),
    LifecycleTransition: z.intersection(
      LifecycleTransitionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The lifecycle transition. For Auto Scaling groups, there are two major lifecycle transitions.</p> <ul> <li> <p>To create a lifecycle hook for scale-out events, specify <code>autoscaling:EC2_INSTANCE_LAUNCHING</code>.</p> </li> <li> <p>To create a lifecycle hook for scale-in events, specify <code>autoscaling:EC2_INSTANCE_TERMINATING</code>.</p> </li> </ul>',
        }),
    ),
    NotificationMetadata: z
      .intersection(
        XmlStringMaxLen1023Schema,
        z
          .any()
          .meta({
            description:
              'Additional information that you want to include any time Amazon EC2 Auto Scaling sends a message to the notification target.',
          }),
      )
      .exactOptional(),
    HeartbeatTimeout: z
      .intersection(
        HeartbeatTimeoutSchema,
        z
          .any()
          .meta({
            description:
              'The maximum time, in seconds, that can elapse before the lifecycle hook times out. The range is from <code>30</code> to <code>7200</code> seconds. The default value is <code>3600</code> seconds (1 hour).',
          }),
      )
      .exactOptional(),
    DefaultResult: z
      .intersection(
        LifecycleActionResultSchema,
        z
          .any()
          .meta({
            description:
              '<p>The action the Auto Scaling group takes when the lifecycle hook timeout elapses or if an unexpected failure occurs. The default value is <code>ABANDON</code>.</p> <p>Valid values: <code>CONTINUE</code> | <code>ABANDON</code> </p>',
          }),
      )
      .exactOptional(),
    NotificationTargetARN: z
      .intersection(
        NotificationTargetResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the notification target that Amazon EC2 Auto Scaling sends notifications to when an instance is in a wait state for the lifecycle hook. You can specify an Amazon SNS topic or an Amazon SQS queue.',
          }),
      )
      .exactOptional(),
    RoleARN: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({
            description:
              '<p>The ARN of the IAM role that allows the Auto Scaling group to publish to the specified notification target. For information about creating this role, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/prepare-for-lifecycle-notifications.html#lifecycle-hook-notification-target">Configure a notification target for a lifecycle hook</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Valid only if the notification target is an Amazon SNS topic or an Amazon SQS queue.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes information used to specify a lifecycle hook for an Auto Scaling group.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/lifecycle-hooks.html">Amazon EC2 Auto Scaling lifecycle hooks</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  })

export type LifecycleHookSpecification = z.infer<typeof LifecycleHookSpecificationSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const PropagateAtLaunchSchema = z.boolean()

export type PropagateAtLaunch = z.infer<typeof PropagateAtLaunchSchema>

export const TagSchema = z
  .object({
    ResourceId: z
      .intersection(
        XmlStringSchema,
        z.any().meta({ description: 'The name of the Auto Scaling group.' }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'The type of resource. The only supported value is <code>auto-scaling-group</code>.',
          }),
      )
      .exactOptional(),
    Key: z.intersection(TagKeySchema, z.any().meta({ description: 'The tag key.' })),
    Value: z
      .intersection(TagValueSchema, z.any().meta({ description: 'The tag value.' }))
      .exactOptional(),
    PropagateAtLaunch: z
      .intersection(
        PropagateAtLaunchSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether the tag is added to new instances as they are launched in the group.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a tag for an Auto Scaling group.' })

export type Tag = z.infer<typeof TagSchema>

export const BlockDeviceEbsVolumeSizeSchema = z.int().min(1).max(16384)

export type BlockDeviceEbsVolumeSize = z.infer<typeof BlockDeviceEbsVolumeSizeSchema>

export const BlockDeviceEbsVolumeTypeSchema = z.string().min(1).max(255)

export type BlockDeviceEbsVolumeType = z.infer<typeof BlockDeviceEbsVolumeTypeSchema>

export const BlockDeviceEbsDeleteOnTerminationSchema = z.boolean()

export type BlockDeviceEbsDeleteOnTermination = z.infer<
  typeof BlockDeviceEbsDeleteOnTerminationSchema
>

export const BlockDeviceEbsIopsSchema = z.int().min(100).max(20000)

export type BlockDeviceEbsIops = z.infer<typeof BlockDeviceEbsIopsSchema>

export const BlockDeviceEbsEncryptedSchema = z.boolean()

export type BlockDeviceEbsEncrypted = z.infer<typeof BlockDeviceEbsEncryptedSchema>

export const BlockDeviceEbsThroughputSchema = z.int().min(125).max(1000)

export type BlockDeviceEbsThroughput = z.infer<typeof BlockDeviceEbsThroughputSchema>

export const EbsSchema = z
  .object({
    SnapshotId: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({
            description:
              '<p>The snapshot ID of the volume to use.</p> <p>You must specify either a <code>VolumeSize</code> or a <code>SnapshotId</code>.</p>',
          }),
      )
      .exactOptional(),
    VolumeSize: z
      .intersection(
        BlockDeviceEbsVolumeSizeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The volume size, in GiBs. The following are the supported volumes sizes for each volume type: </p> <ul> <li> <p> <code>gp2</code> and <code>gp3</code>: 1-16,384</p> </li> <li> <p> <code>io1</code>: 4-16,384</p> </li> <li> <p> <code>st1</code> and <code>sc1</code>: 125-16,384</p> </li> <li> <p> <code>standard</code>: 1-1,024</p> </li> </ul> <p>You must specify either a <code>SnapshotId</code> or a <code>VolumeSize</code>. If you specify both <code>SnapshotId</code> and <code>VolumeSize</code>, the volume size must be equal or greater than the size of the snapshot.</p>',
          }),
      )
      .exactOptional(),
    VolumeType: z
      .intersection(
        BlockDeviceEbsVolumeTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The volume type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumeTypes.html">Amazon EBS volume types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Valid values: <code>standard</code> | <code>io1</code> | <code>gp2</code> | <code>st1</code> | <code>sc1</code> | <code>gp3</code> </p>',
          }),
      )
      .exactOptional(),
    DeleteOnTermination: z
      .intersection(
        BlockDeviceEbsDeleteOnTerminationSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the volume is deleted on instance termination. For Amazon EC2 Auto Scaling, the default value is <code>true</code>.',
          }),
      )
      .exactOptional(),
    Iops: z
      .intersection(
        BlockDeviceEbsIopsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of input/output (I/O) operations per second (IOPS) to provision for the volume. For <code>gp3</code> and <code>io1</code> volumes, this represents the number of IOPS that are provisioned for the volume. For <code>gp2</code> volumes, this represents the baseline performance of the volume and the rate at which the volume accumulates I/O credits for bursting. </p> <p>The following are the supported values for each volume type: </p> <ul> <li> <p> <code>gp3</code>: 3,000-16,000 IOPS</p> </li> <li> <p> <code>io1</code>: 100-64,000 IOPS</p> </li> </ul> <p>For <code>io1</code> volumes, we guarantee 64,000 IOPS only for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#ec2-nitro-instances">Instances built on the Nitro System</a>. Other instance families guarantee performance up to 32,000 IOPS. </p> <p> <code>Iops</code> is supported when the volume type is <code>gp3</code> or <code>io1</code> and required only when the volume type is <code>io1</code>. (Not used with <code>standard</code>, <code>gp2</code>, <code>st1</code>, or <code>sc1</code> volumes.) </p>',
          }),
      )
      .exactOptional(),
    Encrypted: z
      .intersection(
        BlockDeviceEbsEncryptedSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether the volume should be encrypted. Encrypted EBS volumes can only be attached to instances that support Amazon EBS encryption. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#EBSEncryption_supported_instances">Supported instance types</a>. If your AMI uses encrypted volumes, you can also only launch it on supported instance types.</p> <note> <p>If you are creating a volume from a snapshot, you cannot create an unencrypted volume from an encrypted snapshot. Also, you cannot specify a KMS key ID when using a launch configuration.</p> <p>If you enable encryption by default, the EBS volumes that you create are always encrypted, either using the Amazon Web Services managed KMS key or a customer-managed KMS key, regardless of whether the snapshot was encrypted. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-data-protection.html#encryption">Use Amazon Web Services KMS keys to encrypt Amazon EBS volumes</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> </note>',
          }),
      )
      .exactOptional(),
    Throughput: z
      .intersection(
        BlockDeviceEbsThroughputSchema,
        z
          .any()
          .meta({
            description: 'The throughput (MiBps) to provision for a <code>gp3</code> volume.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes information used to set up an Amazon EBS volume specified in a block device mapping.',
  })

export type Ebs = z.infer<typeof EbsSchema>

export const NoDeviceSchema = z.boolean()

export type NoDevice = z.infer<typeof NoDeviceSchema>

export const BlockDeviceMappingSchema = z
  .object({
    VirtualName: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({
            description:
              'The name of the instance store volume (virtual device) to attach to an instance at launch. The name must be in the form ephemeral<i>X</i> where <i>X</i> is a number starting from zero (0), for example, <code>ephemeral0</code>.',
          }),
      )
      .exactOptional(),
    DeviceName: z.intersection(
      XmlStringMaxLen255Schema,
      z
        .any()
        .meta({
          description:
            '<p>The device name assigned to the volume (for example, <code>/dev/sdh</code> or <code>xvdh</code>). For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/device_naming.html">Device naming on Linux instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <note> <p>To define a block device mapping, set the device name and exactly one of the following properties: <code>Ebs</code>, <code>NoDevice</code>, or <code>VirtualName</code>.</p> </note>',
        }),
    ),
    Ebs: z
      .intersection(
        EbsSchema,
        z
          .any()
          .meta({ description: 'Information to attach an EBS volume to an instance at launch.' }),
      )
      .exactOptional(),
    NoDevice: z
      .intersection(
        NoDeviceSchema,
        z
          .any()
          .meta({
            description:
              '<p>Setting this value to <code>true</code> prevents a volume that is included in the block device mapping of the AMI from being mapped to the specified device name at launch.</p> <p>If <code>NoDevice</code> is <code>true</code> for the root device, instances might fail the EC2 health check. In that case, Amazon EC2 Auto Scaling launches replacement instances.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a block device mapping.' })

export type BlockDeviceMapping = z.infer<typeof BlockDeviceMappingSchema>

export const MonitoringEnabledSchema = z.boolean()

export type MonitoringEnabled = z.infer<typeof MonitoringEnabledSchema>

export const InstanceMetadataHttpTokensStateSchema = z.enum(['optional', 'required'])

export type InstanceMetadataHttpTokensState = z.infer<typeof InstanceMetadataHttpTokensStateSchema>

export const InstanceMetadataHttpPutResponseHopLimitSchema = z.int().min(1).max(64)

export type InstanceMetadataHttpPutResponseHopLimit = z.infer<
  typeof InstanceMetadataHttpPutResponseHopLimitSchema
>

export const InstanceMetadataEndpointStateSchema = z.enum(['disabled', 'enabled'])

export type InstanceMetadataEndpointState = z.infer<typeof InstanceMetadataEndpointStateSchema>

export const ResourceInUseFaultSchema = z.any()

export type ResourceInUseFault = z.infer<typeof ResourceInUseFaultSchema>

export const ScalingActivityInProgressFaultSchema = z.any()

export type ScalingActivityInProgressFault = z.infer<typeof ScalingActivityInProgressFaultSchema>

export const DeleteLifecycleHookAnswerSchema = z.object({})

export type DeleteLifecycleHookAnswer = z.infer<typeof DeleteLifecycleHookAnswerSchema>

export const DeleteWarmPoolAnswerSchema = z.object({})

export type DeleteWarmPoolAnswer = z.infer<typeof DeleteWarmPoolAnswerSchema>

export const MaxNumberOfAutoScalingGroupsSchema = z.int()

export type MaxNumberOfAutoScalingGroups = z.infer<typeof MaxNumberOfAutoScalingGroupsSchema>

export const MaxNumberOfLaunchConfigurationsSchema = z.int()

export type MaxNumberOfLaunchConfigurations = z.infer<typeof MaxNumberOfLaunchConfigurationsSchema>

export const NumberOfAutoScalingGroupsSchema = z.int()

export type NumberOfAutoScalingGroups = z.infer<typeof NumberOfAutoScalingGroupsSchema>

export const NumberOfLaunchConfigurationsSchema = z.int()

export type NumberOfLaunchConfigurations = z.infer<typeof NumberOfLaunchConfigurationsSchema>

export const DescribeAccountLimitsAnswerSchema = z
  .object({
    MaxNumberOfAutoScalingGroups: z
      .intersection(
        MaxNumberOfAutoScalingGroupsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of groups allowed for your account. The default is 200 groups per Region.',
          }),
      )
      .exactOptional(),
    MaxNumberOfLaunchConfigurations: z
      .intersection(
        MaxNumberOfLaunchConfigurationsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of launch configurations allowed for your account. The default is 200 launch configurations per Region.',
          }),
      )
      .exactOptional(),
    NumberOfAutoScalingGroups: z
      .intersection(
        NumberOfAutoScalingGroupsSchema,
        z.any().meta({ description: 'The current number of groups for your account.' }),
      )
      .exactOptional(),
    NumberOfLaunchConfigurations: z
      .intersection(
        NumberOfLaunchConfigurationsSchema,
        z
          .any()
          .meta({ description: 'The current number of launch configurations for your account.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        MaxNumberOfAutoScalingGroups: 20,
        MaxNumberOfLaunchConfigurations: 100,
        NumberOfAutoScalingGroups: 3,
        NumberOfLaunchConfigurations: 5,
      },
    ],
  })

export type DescribeAccountLimitsAnswer = z.infer<typeof DescribeAccountLimitsAnswerSchema>

export const AdjustmentTypeSchema = z
  .object({
    AdjustmentType: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({
            description:
              'The policy adjustment type. The valid values are <code>ChangeInCapacity</code>, <code>ExactCapacity</code>, and <code>PercentChangeInCapacity</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a policy adjustment type.' })

export type AdjustmentType = z.infer<typeof AdjustmentTypeSchema>

export const AdjustmentTypesSchema = z.array(AdjustmentTypeSchema)

export type AdjustmentTypes = z.infer<typeof AdjustmentTypesSchema>

export const DescribeAdjustmentTypesAnswerSchema = z
  .object({
    AdjustmentTypes: z
      .intersection(
        AdjustmentTypesSchema,
        z.any().meta({ description: 'The policy adjustment types.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        AdjustmentTypes: [
          { AdjustmentType: 'ChangeInCapacity' },
          { AdjustmentType: 'ExactCapcity' },
          { AdjustmentType: 'PercentChangeInCapacity' },
        ],
      },
    ],
  })

export type DescribeAdjustmentTypesAnswer = z.infer<typeof DescribeAdjustmentTypesAnswerSchema>

export const ResourceNameSchema = z.string().min(1).max(1600)

export type ResourceName = z.infer<typeof ResourceNameSchema>

export const MixedInstancesPolicySchema = z
  .object({
    LaunchTemplate: z
      .intersection(
        LaunchTemplateSchema,
        z
          .any()
          .meta({
            description:
              'One or more launch templates and the instance types (overrides) that are used to launch EC2 instances to fulfill On-Demand and Spot capacities.',
          }),
      )
      .exactOptional(),
    InstancesDistribution: z
      .intersection(
        InstancesDistributionSchema,
        z.any().meta({ description: 'The instances distribution.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  })

export type MixedInstancesPolicy = z.infer<typeof MixedInstancesPolicySchema>

export const AutoScalingGroupPredictedCapacitySchema = z.int()

export type AutoScalingGroupPredictedCapacity = z.infer<
  typeof AutoScalingGroupPredictedCapacitySchema
>

export const CooldownSchema = z.int()

export type Cooldown = z.infer<typeof CooldownSchema>

export const AvailabilityZonesSchema = z.array(XmlStringMaxLen255Schema)

export type AvailabilityZones = z.infer<typeof AvailabilityZonesSchema>

export const LoadBalancerNamesSchema = z.array(XmlStringMaxLen255Schema)

export type LoadBalancerNames = z.infer<typeof LoadBalancerNamesSchema>

export const TargetGroupARNsSchema = z.array(XmlStringMaxLen511Schema)

export type TargetGroupARNs = z.infer<typeof TargetGroupARNsSchema>

export const HealthCheckGracePeriodSchema = z.int()

export type HealthCheckGracePeriod = z.infer<typeof HealthCheckGracePeriodSchema>

export const LifecycleStateSchema = z.enum([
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
])

export type LifecycleState = z.infer<typeof LifecycleStateSchema>

export const InstanceProtectedSchema = z.boolean()

export type InstanceProtected = z.infer<typeof InstanceProtectedSchema>

export const InstanceSchema = z
  .object({
    InstanceId: z.intersection(
      XmlStringMaxLen19Schema,
      z.any().meta({ description: 'The ID of the instance.' }),
    ),
    InstanceType: z
      .intersection(
        XmlStringMaxLen255Schema,
        z.any().meta({ description: 'The instance type of the EC2 instance.' }),
      )
      .exactOptional(),
    AvailabilityZone: z.intersection(
      XmlStringMaxLen255Schema,
      z.any().meta({ description: 'The Availability Zone in which the instance is running.' }),
    ),
    LifecycleState: z.intersection(
      LifecycleStateSchema,
      z
        .any()
        .meta({
          description:
            'A description of the current lifecycle state. The <code>Quarantined</code> state is not used. For information about lifecycle states, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/AutoScalingGroupLifecycle.html">Instance lifecycle</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. ',
        }),
    ),
    HealthStatus: z.intersection(
      XmlStringMaxLen32Schema,
      z
        .any()
        .meta({
          description:
            'The last reported health status of the instance. <code>Healthy</code> means that the instance is healthy and should remain in service. <code>Unhealthy</code> means that the instance is unhealthy and that Amazon EC2 Auto Scaling should terminate and replace it.',
        }),
    ),
    LaunchConfigurationName: z
      .intersection(
        XmlStringMaxLen255Schema,
        z.any().meta({ description: 'The launch configuration associated with the instance.' }),
      )
      .exactOptional(),
    LaunchTemplate: z
      .intersection(
        LaunchTemplateSpecificationSchema,
        z.any().meta({ description: 'The launch template for the instance.' }),
      )
      .exactOptional(),
    ProtectedFromScaleIn: z.intersection(
      InstanceProtectedSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the instance is protected from termination by Amazon EC2 Auto Scaling when scaling in.',
        }),
    ),
    WeightedCapacity: z
      .intersection(
        XmlStringMaxLen32Schema,
        z
          .any()
          .meta({
            description:
              '<p>The number of capacity units contributed by the instance based on its instance type.</p> <p>Valid Range: Minimum value of 1. Maximum value of 999.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an EC2 instance.' })

export type Instance = z.infer<typeof InstanceSchema>

export const InstancesSchema = z.array(InstanceSchema)

export type Instances = z.infer<typeof InstancesSchema>

export const SuspendedProcessSchema = z
  .object({
    ProcessName: z
      .intersection(
        XmlStringMaxLen255Schema,
        z.any().meta({ description: 'The name of the suspended process.' }),
      )
      .exactOptional(),
    SuspensionReason: z
      .intersection(
        XmlStringMaxLen255Schema,
        z.any().meta({ description: 'The reason that the process was suspended.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes an auto scaling process that has been suspended.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-suspend-resume-processes.html#process-types">Scaling processes</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  })

export type SuspendedProcess = z.infer<typeof SuspendedProcessSchema>

export const SuspendedProcessesSchema = z.array(SuspendedProcessSchema)

export type SuspendedProcesses = z.infer<typeof SuspendedProcessesSchema>

export const XmlStringMaxLen2047Schema = z.string().min(1).max(2047)

export type XmlStringMaxLen2047 = z.infer<typeof XmlStringMaxLen2047Schema>

export const EnabledMetricSchema = z
  .object({
    Metric: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({
            description:
              '<p>One of the following metrics:</p> <ul> <li> <p> <code>GroupMinSize</code> </p> </li> <li> <p> <code>GroupMaxSize</code> </p> </li> <li> <p> <code>GroupDesiredCapacity</code> </p> </li> <li> <p> <code>GroupInServiceInstances</code> </p> </li> <li> <p> <code>GroupPendingInstances</code> </p> </li> <li> <p> <code>GroupStandbyInstances</code> </p> </li> <li> <p> <code>GroupTerminatingInstances</code> </p> </li> <li> <p> <code>GroupTotalInstances</code> </p> </li> <li> <p> <code>GroupInServiceCapacity</code> </p> </li> <li> <p> <code>GroupPendingCapacity</code> </p> </li> <li> <p> <code>GroupStandbyCapacity</code> </p> </li> <li> <p> <code>GroupTerminatingCapacity</code> </p> </li> <li> <p> <code>GroupTotalCapacity</code> </p> </li> <li> <p> <code>WarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>WarmPoolWarmedCapacity</code> </p> </li> <li> <p> <code>WarmPoolPendingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTerminatingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTotalCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolTotalCapacity</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-cloudwatch-monitoring.html#as-group-metrics">Auto Scaling group metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Granularity: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({
            description:
              'The granularity of the metric. The only valid value is <code>1Minute</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an enabled Auto Scaling group metric.' })

export type EnabledMetric = z.infer<typeof EnabledMetricSchema>

export const EnabledMetricsSchema = z.array(EnabledMetricSchema)

export type EnabledMetrics = z.infer<typeof EnabledMetricsSchema>

export const TagDescriptionSchema = z
  .object({
    ResourceId: z
      .intersection(XmlStringSchema, z.any().meta({ description: 'The name of the group.' }))
      .exactOptional(),
    ResourceType: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'The type of resource. The only supported value is <code>auto-scaling-group</code>.',
          }),
      )
      .exactOptional(),
    Key: z
      .intersection(TagKeySchema, z.any().meta({ description: 'The tag key.' }))
      .exactOptional(),
    Value: z
      .intersection(TagValueSchema, z.any().meta({ description: 'The tag value.' }))
      .exactOptional(),
    PropagateAtLaunch: z
      .intersection(
        PropagateAtLaunchSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether the tag is added to new instances as they are launched in the group.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a tag for an Auto Scaling group.' })

export type TagDescription = z.infer<typeof TagDescriptionSchema>

export const TagDescriptionListSchema = z.array(TagDescriptionSchema)

export type TagDescriptionList = z.infer<typeof TagDescriptionListSchema>

export const TerminationPoliciesSchema = z.array(XmlStringMaxLen1600Schema)

export type TerminationPolicies = z.infer<typeof TerminationPoliciesSchema>

export const MaxInstanceLifetimeSchema = z.int()

export type MaxInstanceLifetime = z.infer<typeof MaxInstanceLifetimeSchema>

export const CapacityRebalanceEnabledSchema = z.boolean()

export type CapacityRebalanceEnabled = z.infer<typeof CapacityRebalanceEnabledSchema>

export const MaxGroupPreparedCapacitySchema = z.int().min(-1)

export type MaxGroupPreparedCapacity = z.infer<typeof MaxGroupPreparedCapacitySchema>

export const WarmPoolMinSizeSchema = z.int().min(0)

export type WarmPoolMinSize = z.infer<typeof WarmPoolMinSizeSchema>

export const WarmPoolStateSchema = z.enum(['Stopped', 'Running', 'Hibernated'])

export type WarmPoolState = z.infer<typeof WarmPoolStateSchema>

export const WarmPoolStatusSchema = z.literal('PendingDelete')

export type WarmPoolStatus = z.infer<typeof WarmPoolStatusSchema>

export const ReuseOnScaleInSchema = z.boolean()

export type ReuseOnScaleIn = z.infer<typeof ReuseOnScaleInSchema>

export const InstanceReusePolicySchema = z
  .object({
    ReuseOnScaleIn: z
      .intersection(
        ReuseOnScaleInSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether instances in the Auto Scaling group can be returned to the warm pool on scale in. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes an instance reuse policy for a warm pool. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html">Warm pools for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  })

export type InstanceReusePolicy = z.infer<typeof InstanceReusePolicySchema>

export const WarmPoolConfigurationSchema = z
  .object({
    MaxGroupPreparedCapacity: z
      .intersection(
        MaxGroupPreparedCapacitySchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of instances that are allowed to be in the warm pool or in any state except <code>Terminated</code> for the Auto Scaling group.',
          }),
      )
      .exactOptional(),
    MinSize: z
      .intersection(
        WarmPoolMinSizeSchema,
        z
          .any()
          .meta({ description: 'The minimum number of instances to maintain in the warm pool.' }),
      )
      .exactOptional(),
    PoolState: z
      .intersection(
        WarmPoolStateSchema,
        z
          .any()
          .meta({
            description:
              'The instance state to transition to after the lifecycle actions are complete.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        WarmPoolStatusSchema,
        z.any().meta({ description: 'The status of a warm pool that is marked for deletion.' }),
      )
      .exactOptional(),
    InstanceReusePolicy: z
      .intersection(
        InstanceReusePolicySchema,
        z.any().meta({ description: 'The instance reuse policy.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a warm pool configuration. ' })

export type WarmPoolConfiguration = z.infer<typeof WarmPoolConfigurationSchema>

export const WarmPoolSizeSchema = z.int()

export type WarmPoolSize = z.infer<typeof WarmPoolSizeSchema>

export const ContextSchema = z.string()

export type Context = z.infer<typeof ContextSchema>

export const DefaultInstanceWarmupSchema = z.int()

export type DefaultInstanceWarmup = z.infer<typeof DefaultInstanceWarmupSchema>

export const TrafficSourcesSchema = z.array(TrafficSourceIdentifierSchema)

export type TrafficSources = z.infer<typeof TrafficSourcesSchema>

export const AutoScalingGroupSchema = z
  .object({
    AutoScalingGroupName: z.intersection(
      XmlStringMaxLen255Schema,
      z.any().meta({ description: 'The name of the Auto Scaling group.' }),
    ),
    AutoScalingGroupARN: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Auto Scaling group.' }),
      )
      .exactOptional(),
    LaunchConfigurationName: z
      .intersection(
        XmlStringMaxLen255Schema,
        z.any().meta({ description: 'The name of the associated launch configuration.' }),
      )
      .exactOptional(),
    LaunchTemplate: z
      .intersection(
        LaunchTemplateSpecificationSchema,
        z.any().meta({ description: 'The launch template for the group.' }),
      )
      .exactOptional(),
    MixedInstancesPolicy: z
      .intersection(
        MixedInstancesPolicySchema,
        z.any().meta({ description: 'The mixed instances policy for the group.' }),
      )
      .exactOptional(),
    MinSize: z.intersection(
      AutoScalingGroupMinSizeSchema,
      z.any().meta({ description: 'The minimum size of the group.' }),
    ),
    MaxSize: z.intersection(
      AutoScalingGroupMaxSizeSchema,
      z.any().meta({ description: 'The maximum size of the group.' }),
    ),
    DesiredCapacity: z.intersection(
      AutoScalingGroupDesiredCapacitySchema,
      z.any().meta({ description: 'The desired size of the group.' }),
    ),
    PredictedCapacity: z
      .intersection(
        AutoScalingGroupPredictedCapacitySchema,
        z
          .any()
          .meta({
            description:
              'The predicted capacity of the group when it has a predictive scaling policy.',
          }),
      )
      .exactOptional(),
    DefaultCooldown: z.intersection(
      CooldownSchema,
      z.any().meta({ description: 'The duration of the default cooldown period, in seconds.' }),
    ),
    AvailabilityZones: z.intersection(
      AvailabilityZonesSchema,
      z.any().meta({ description: 'One or more Availability Zones for the group.' }),
    ),
    LoadBalancerNames: z
      .intersection(
        LoadBalancerNamesSchema,
        z.any().meta({ description: 'One or more load balancers associated with the group.' }),
      )
      .exactOptional(),
    TargetGroupARNs: z
      .intersection(
        TargetGroupARNsSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Names (ARN) of the target groups for your load balancer.',
          }),
      )
      .exactOptional(),
    HealthCheckType: z.intersection(
      XmlStringMaxLen32Schema,
      z
        .any()
        .meta({ description: 'A comma-separated value string of one or more health check types.' }),
    ),
    HealthCheckGracePeriod: z
      .intersection(
        HealthCheckGracePeriodSchema,
        z.any().meta({ description: 'The duration of the health check grace period, in seconds.' }),
      )
      .exactOptional(),
    Instances: z
      .intersection(
        InstancesSchema,
        z.any().meta({ description: 'The EC2 instances associated with the group.' }),
      )
      .exactOptional(),
    CreatedTime: z.intersection(
      TimestampTypeSchema,
      z.any().meta({ description: 'The date and time the group was created.' }),
    ),
    SuspendedProcesses: z
      .intersection(
        SuspendedProcessesSchema,
        z.any().meta({ description: 'The suspended processes associated with the group.' }),
      )
      .exactOptional(),
    PlacementGroup: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({
            description:
              'The name of the placement group into which to launch your instances, if any.',
          }),
      )
      .exactOptional(),
    VPCZoneIdentifier: z
      .intersection(
        XmlStringMaxLen2047Schema,
        z
          .any()
          .meta({ description: 'One or more subnet IDs, if applicable, separated by commas.' }),
      )
      .exactOptional(),
    EnabledMetrics: z
      .intersection(
        EnabledMetricsSchema,
        z.any().meta({ description: 'The metrics enabled for the group.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({
            description:
              'The current state of the group when the <a>DeleteAutoScalingGroup</a> operation is in progress.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagDescriptionListSchema,
        z.any().meta({ description: 'The tags for the group.' }),
      )
      .exactOptional(),
    TerminationPolicies: z
      .intersection(
        TerminationPoliciesSchema,
        z.any().meta({ description: 'The termination policies for the group.' }),
      )
      .exactOptional(),
    NewInstancesProtectedFromScaleIn: z
      .intersection(
        InstanceProtectedSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether newly launched instances are protected from termination by Amazon EC2 Auto Scaling when scaling in.',
          }),
      )
      .exactOptional(),
    ServiceLinkedRoleARN: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the service-linked role that the Auto Scaling group uses to call other Amazon Web Services on your behalf.',
          }),
      )
      .exactOptional(),
    MaxInstanceLifetime: z
      .intersection(
        MaxInstanceLifetimeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum amount of time, in seconds, that an instance can be in service.</p> <p>Valid Range: Minimum value of 0.</p>',
          }),
      )
      .exactOptional(),
    CapacityRebalance: z
      .intersection(
        CapacityRebalanceEnabledSchema,
        z.any().meta({ description: 'Indicates whether Capacity Rebalancing is enabled.' }),
      )
      .exactOptional(),
    WarmPoolConfiguration: z
      .intersection(
        WarmPoolConfigurationSchema,
        z.any().meta({ description: 'The warm pool for the group.' }),
      )
      .exactOptional(),
    WarmPoolSize: z
      .intersection(
        WarmPoolSizeSchema,
        z.any().meta({ description: 'The current size of the warm pool.' }),
      )
      .exactOptional(),
    Context: z
      .intersection(ContextSchema, z.any().meta({ description: 'Reserved.' }))
      .exactOptional(),
    DesiredCapacityType: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({
            description:
              'The unit of measurement for the value specified for desired capacity. Amazon EC2 Auto Scaling supports <code>DesiredCapacityType</code> for attribute-based instance type selection only.',
          }),
      )
      .exactOptional(),
    DefaultInstanceWarmup: z
      .intersection(
        DefaultInstanceWarmupSchema,
        z.any().meta({ description: 'The duration of the default instance warmup, in seconds.' }),
      )
      .exactOptional(),
    TrafficSources: z
      .intersection(
        TrafficSourcesSchema,
        z
          .any()
          .meta({ description: 'The traffic sources associated with this Auto Scaling group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an Auto Scaling group.' })

export type AutoScalingGroup = z.infer<typeof AutoScalingGroupSchema>

export const AutoScalingGroupsSchema = z.array(AutoScalingGroupSchema)

export type AutoScalingGroups = z.infer<typeof AutoScalingGroupsSchema>

export const AutoScalingGroupsTypeSchema = z
  .object({
    AutoScalingGroups: z.intersection(
      AutoScalingGroupsSchema,
      z.any().meta({ description: 'The groups.' }),
    ),
    NextToken: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type AutoScalingGroupsType = z.infer<typeof AutoScalingGroupsTypeSchema>

export const ValuesSchema = z.array(XmlStringSchema)

export type Values = z.infer<typeof ValuesSchema>

export const FilterSchema = z
  .object({
    Name: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the filter.</p> <p>The valid values for <code>Name</code> depend on which API operation you're using with the filter (<a>DescribeAutoScalingGroups</a> or <a>DescribeTags</a>).</p> <p> <b>DescribeAutoScalingGroups</b> </p> <p>Valid values for <code>Name</code> include the following: </p> <ul> <li> <p> <code>tag-key</code> - Accepts tag keys. The results only include information about the Auto Scaling groups associated with these tag keys. </p> </li> <li> <p> <code>tag-value</code> - Accepts tag values. The results only include information about the Auto Scaling groups associated with these tag values. </p> </li> <li> <p> <code>tag:&lt;key&gt;</code> - Accepts the key/value combination of the tag. Use the tag key in the filter name and the tag value as the filter value. The results only include information about the Auto Scaling groups associated with the specified key/value combination. </p> </li> </ul> <p> <b>DescribeTags</b> </p> <p>Valid values for <code>Name</code> include the following: </p> <ul> <li> <p> <code>auto-scaling-group</code> - Accepts the names of Auto Scaling groups. The results only include information about the tags associated with these Auto Scaling groups. </p> </li> <li> <p> <code>key</code> - Accepts tag keys. The results only include information about the tags associated with these tag keys. </p> </li> <li> <p> <code>value</code> - Accepts tag values. The results only include information about the tags associated with these tag values. </p> </li> <li> <p> <code>propagate-at-launch</code> - Accepts a Boolean value, which specifies whether tags propagate to instances at launch. The results only include information about the tags associated with the specified Boolean value. </p> </li> </ul>",
          }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        ValuesSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more filter values. Filter values are case-sensitive. </p> <p>If you specify multiple values for a filter, the values are automatically logically joined with an <code>OR</code>, and the request returns all results that match any of the specified values. For example, specify "tag:environment" for the filter name and "production,development" for the filter values to find Auto Scaling groups with the tag "environment=production" or "environment=development".</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a filter that is used to return a more specific list of results from a describe operation.</p> <p>If you specify multiple filters, the filters are automatically logically joined with an <code>AND</code>, and the request returns only the results that match all of the specified filters. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-tagging.html">Tag Auto Scaling groups and instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  })

export type Filter = z.infer<typeof FilterSchema>

export const InvalidNextTokenSchema = z.any()

export type InvalidNextToken = z.infer<typeof InvalidNextTokenSchema>

export const AutoScalingInstanceDetailsSchema = z
  .object({
    InstanceId: z.intersection(
      XmlStringMaxLen19Schema,
      z.any().meta({ description: 'The ID of the instance.' }),
    ),
    InstanceType: z
      .intersection(
        XmlStringMaxLen255Schema,
        z.any().meta({ description: 'The instance type of the EC2 instance.' }),
      )
      .exactOptional(),
    AutoScalingGroupName: z.intersection(
      XmlStringMaxLen255Schema,
      z.any().meta({ description: 'The name of the Auto Scaling group for the instance.' }),
    ),
    AvailabilityZone: z.intersection(
      XmlStringMaxLen255Schema,
      z.any().meta({ description: 'The Availability Zone for the instance.' }),
    ),
    LifecycleState: z.intersection(
      XmlStringMaxLen32Schema,
      z
        .any()
        .meta({
          description:
            '<p>The lifecycle state for the instance. The <code>Quarantined</code> state is not used. For information about lifecycle states, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/AutoScalingGroupLifecycle.html">Instance lifecycle</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. </p> <p>Valid values: <code>Pending</code> | <code>Pending:Wait</code> | <code>Pending:Proceed</code> | <code>Quarantined</code> | <code>InService</code> | <code>Terminating</code> | <code>Terminating:Wait</code> | <code>Terminating:Proceed</code> | <code>Terminated</code> | <code>Detaching</code> | <code>Detached</code> | <code>EnteringStandby</code> | <code>Standby</code> | <code>Warmed:Pending</code> | <code>Warmed:Pending:Wait</code> | <code>Warmed:Pending:Proceed</code> | <code>Warmed:Terminating</code> | <code>Warmed:Terminating:Wait</code> | <code>Warmed:Terminating:Proceed</code> | <code>Warmed:Terminated</code> | <code>Warmed:Stopped</code> | <code>Warmed:Running</code> </p>',
        }),
    ),
    HealthStatus: z.intersection(
      XmlStringMaxLen32Schema,
      z
        .any()
        .meta({
          description:
            'The last reported health status of this instance. <code>Healthy</code> means that the instance is healthy and should remain in service. <code>Unhealthy</code> means that the instance is unhealthy and Amazon EC2 Auto Scaling should terminate and replace it.',
        }),
    ),
    LaunchConfigurationName: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({
            description:
              'The launch configuration used to launch the instance. This value is not available if you attached the instance to the Auto Scaling group.',
          }),
      )
      .exactOptional(),
    LaunchTemplate: z
      .intersection(
        LaunchTemplateSpecificationSchema,
        z.any().meta({ description: 'The launch template for the instance.' }),
      )
      .exactOptional(),
    ProtectedFromScaleIn: z.intersection(
      InstanceProtectedSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the instance is protected from termination by Amazon EC2 Auto Scaling when scaling in.',
        }),
    ),
    WeightedCapacity: z
      .intersection(
        XmlStringMaxLen32Schema,
        z
          .any()
          .meta({
            description:
              '<p>The number of capacity units contributed by the instance based on its instance type.</p> <p>Valid Range: Minimum value of 1. Maximum value of 999.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an EC2 instance associated with an Auto Scaling group.' })

export type AutoScalingInstanceDetails = z.infer<typeof AutoScalingInstanceDetailsSchema>

export const AutoScalingInstancesSchema = z.array(AutoScalingInstanceDetailsSchema)

export type AutoScalingInstances = z.infer<typeof AutoScalingInstancesSchema>

export const AutoScalingInstancesTypeSchema = z
  .object({
    AutoScalingInstances: z
      .intersection(AutoScalingInstancesSchema, z.any().meta({ description: 'The instances.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type AutoScalingInstancesType = z.infer<typeof AutoScalingInstancesTypeSchema>

export const AutoScalingNotificationTypesSchema = z.array(XmlStringMaxLen255Schema)

export type AutoScalingNotificationTypes = z.infer<typeof AutoScalingNotificationTypesSchema>

export const DescribeAutoScalingNotificationTypesAnswerSchema = z
  .object({
    AutoScalingNotificationTypes: z
      .intersection(
        AutoScalingNotificationTypesSchema,
        z.any().meta({ description: 'The notification types.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        AutoScalingNotificationTypes: [
          'autoscaling:EC2_INSTANCE_LAUNCH',
          'autoscaling:EC2_INSTANCE_LAUNCH_ERROR',
          'autoscaling:EC2_INSTANCE_TERMINATE',
          'autoscaling:EC2_INSTANCE_TERMINATE_ERROR',
          'autoscaling:TEST_NOTIFICATION',
        ],
      },
    ],
  })

export type DescribeAutoScalingNotificationTypesAnswer = z.infer<
  typeof DescribeAutoScalingNotificationTypesAnswerSchema
>

export const InstanceRefreshStatusSchema = z.enum([
  'Pending',
  'InProgress',
  'Successful',
  'Failed',
  'Cancelling',
  'Cancelled',
  'RollbackInProgress',
  'RollbackFailed',
  'RollbackSuccessful',
])

export type InstanceRefreshStatus = z.infer<typeof InstanceRefreshStatusSchema>

export const IntPercentSchema = z.int().min(0).max(100)

export type IntPercent = z.infer<typeof IntPercentSchema>

export const InstancesToUpdateSchema = z.int().min(0)

export type InstancesToUpdate = z.infer<typeof InstancesToUpdateSchema>

export const InstanceRefreshLivePoolProgressSchema = z
  .object({
    PercentageComplete: z
      .intersection(
        IntPercentSchema,
        z
          .any()
          .meta({
            description:
              "The percentage of instances in the Auto Scaling group that have been replaced. For each instance replacement, Amazon EC2 Auto Scaling tracks the instance's health status and warm-up time. When the instance's health status changes to healthy and the specified warm-up time passes, the instance is considered updated and is added to the percentage complete.",
          }),
      )
      .exactOptional(),
    InstancesToUpdate: z
      .intersection(
        InstancesToUpdateSchema,
        z.any().meta({ description: 'The number of instances remaining to update.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Reports progress on replacing instances that are in the Auto Scaling group.',
  })

export type InstanceRefreshLivePoolProgress = z.infer<typeof InstanceRefreshLivePoolProgressSchema>

export const InstanceRefreshWarmPoolProgressSchema = z
  .object({
    PercentageComplete: z
      .intersection(
        IntPercentSchema,
        z
          .any()
          .meta({
            description:
              "The percentage of instances in the warm pool that have been replaced. For each instance replacement, Amazon EC2 Auto Scaling tracks the instance's health status and warm-up time. When the instance's health status changes to healthy and the specified warm-up time passes, the instance is considered updated and is added to the percentage complete.",
          }),
      )
      .exactOptional(),
    InstancesToUpdate: z
      .intersection(
        InstancesToUpdateSchema,
        z.any().meta({ description: 'The number of instances remaining to update.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Reports progress on replacing instances that are in the warm pool.' })

export type InstanceRefreshWarmPoolProgress = z.infer<typeof InstanceRefreshWarmPoolProgressSchema>

export const InstanceRefreshProgressDetailsSchema = z
  .object({
    LivePoolProgress: z
      .intersection(
        InstanceRefreshLivePoolProgressSchema,
        z
          .any()
          .meta({
            description:
              'Reports progress on replacing instances that are in the Auto Scaling group.',
          }),
      )
      .exactOptional(),
    WarmPoolProgress: z
      .intersection(
        InstanceRefreshWarmPoolProgressSchema,
        z
          .any()
          .meta({
            description: 'Reports progress on replacing instances that are in the warm pool.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Reports progress on replacing instances in an Auto Scaling group that has a warm pool. This includes separate details for instances in the warm pool and instances in the Auto Scaling group (the live pool).',
  })

export type InstanceRefreshProgressDetails = z.infer<typeof InstanceRefreshProgressDetailsSchema>

export const RefreshInstanceWarmupSchema = z.int().min(0)

export type RefreshInstanceWarmup = z.infer<typeof RefreshInstanceWarmupSchema>

export const NonZeroIntPercentSchema = z.int().min(1).max(100)

export type NonZeroIntPercent = z.infer<typeof NonZeroIntPercentSchema>

export const CheckpointPercentagesSchema = z.array(NonZeroIntPercentSchema)

export type CheckpointPercentages = z.infer<typeof CheckpointPercentagesSchema>

export const CheckpointDelaySchema = z.int().min(0).max(172800)

export type CheckpointDelay = z.infer<typeof CheckpointDelaySchema>

export const SkipMatchingSchema = z.boolean()

export type SkipMatching = z.infer<typeof SkipMatchingSchema>

export const AutoRollbackSchema = z.boolean()

export type AutoRollback = z.infer<typeof AutoRollbackSchema>

export const ScaleInProtectedInstancesSchema = z.enum(['Refresh', 'Ignore', 'Wait'])

export type ScaleInProtectedInstances = z.infer<typeof ScaleInProtectedInstancesSchema>

export const StandbyInstancesSchema = z.enum(['Terminate', 'Ignore', 'Wait'])

export type StandbyInstances = z.infer<typeof StandbyInstancesSchema>

export const AlarmListSchema = z.array(XmlStringMaxLen255Schema)

export type AlarmList = z.infer<typeof AlarmListSchema>

export const AlarmSpecificationSchema = z
  .object({
    Alarms: z
      .intersection(
        AlarmListSchema,
        z
          .any()
          .meta({
            description:
              'The names of one or more CloudWatch alarms to monitor for the instance refresh. You can specify up to 10 alarms.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Specifies the CloudWatch alarm specification to use in an instance refresh.',
  })

export type AlarmSpecification = z.infer<typeof AlarmSpecificationSchema>

export const RefreshPreferencesSchema = z
  .object({
    MinHealthyPercentage: z
      .intersection(
        IntPercentSchema,
        z
          .any()
          .meta({
            description:
              "<p>The amount of capacity in the Auto Scaling group that must pass your group's health checks to allow the operation to continue. The value is expressed as a percentage of the desired capacity of the Auto Scaling group (rounded up to the nearest integer). The default is <code>90</code>.</p> <p>Setting the minimum healthy percentage to 100 percent limits the rate of replacement to one instance at a time. In contrast, setting it to 0 percent has the effect of replacing all instances at the same time. </p>",
          }),
      )
      .exactOptional(),
    InstanceWarmup: z
      .intersection(
        RefreshInstanceWarmupSchema,
        z
          .any()
          .meta({
            description:
              '<p>A time period, in seconds, during which an instance refresh waits before moving on to replacing the next instance after a new instance enters the <code>InService</code> state.</p> <p>This property is not required for normal usage. Instead, use the <code>DefaultInstanceWarmup</code> property of the Auto Scaling group. The <code>InstanceWarmup</code> and <code>DefaultInstanceWarmup</code> properties work the same way. Only specify this property if you must override the <code>DefaultInstanceWarmup</code> property. </p> <p> If you do not specify this property, the instance warmup by default is the value of the <code>DefaultInstanceWarmup</code> property, if defined (which is recommended in all cases), or the <code>HealthCheckGracePeriod</code> property otherwise.</p>',
          }),
      )
      .exactOptional(),
    CheckpointPercentages: z
      .intersection(
        CheckpointPercentagesSchema,
        z
          .any()
          .meta({
            description:
              '<p>(Optional) Threshold values for each checkpoint in ascending order. Each number must be unique. To replace all instances in the Auto Scaling group, the last number in the array must be <code>100</code>.</p> <p>For usage examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-adding-checkpoints-instance-refresh.html">Adding checkpoints to an instance refresh</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    CheckpointDelay: z
      .intersection(
        CheckpointDelaySchema,
        z
          .any()
          .meta({
            description:
              '(Optional) The amount of time, in seconds, to wait after a checkpoint before continuing. This property is optional, but if you specify a value for it, you must also specify a value for <code>CheckpointPercentages</code>. If you specify a value for <code>CheckpointPercentages</code> and not for <code>CheckpointDelay</code>, the <code>CheckpointDelay</code> defaults to <code>3600</code> (1 hour). ',
          }),
      )
      .exactOptional(),
    SkipMatching: z
      .intersection(
        SkipMatchingSchema,
        z
          .any()
          .meta({
            description:
              '<p>(Optional) Indicates whether skip matching is enabled. If enabled (<code>true</code>), then Amazon EC2 Auto Scaling skips replacing instances that match the desired configuration. If no desired configuration is specified, then it skips replacing instances that have the same launch template and instance types that the Auto Scaling group was using before the start of the instance refresh. The default is <code>false</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-refresh-skip-matching.html">Use an instance refresh with skip matching</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    AutoRollback: z
      .intersection(
        AutoRollbackSchema,
        z
          .any()
          .meta({
            description:
              '<p>(Optional) Indicates whether to roll back the Auto Scaling group to its previous configuration if the instance refresh fails or a CloudWatch alarm threshold is met. The default is <code>false</code>.</p> <p>A rollback is not supported in the following situations: </p> <ul> <li> <p>There is no desired configuration specified for the instance refresh.</p> </li> <li> <p>The Auto Scaling group has a launch template that uses an Amazon Web Services Systems Manager parameter instead of an AMI ID for the <code>ImageId</code> property.</p> </li> <li> <p>The Auto Scaling group uses the launch template\'s <code>$Latest</code> or <code>$Default</code> version.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html">Undo changes with a rollback</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ScaleInProtectedInstances: z
      .intersection(
        ScaleInProtectedInstancesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Choose the behavior that you want Amazon EC2 Auto Scaling to use if instances protected from scale in are found. </p> <p>The following lists the valid values:</p> <dl> <dt>Refresh</dt> <dd> <p>Amazon EC2 Auto Scaling replaces instances that are protected from scale in.</p> </dd> <dt>Ignore</dt> <dd> <p>Amazon EC2 Auto Scaling ignores instances that are protected from scale in and continues to replace instances that are not protected.</p> </dd> <dt>Wait (default)</dt> <dd> <p>Amazon EC2 Auto Scaling waits one hour for you to remove scale-in protection. Otherwise, the instance refresh will fail.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    StandbyInstances: z
      .intersection(
        StandbyInstancesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Choose the behavior that you want Amazon EC2 Auto Scaling to use if instances in <code>Standby</code> state are found.</p> <p>The following lists the valid values:</p> <dl> <dt>Terminate</dt> <dd> <p>Amazon EC2 Auto Scaling terminates instances that are in <code>Standby</code>.</p> </dd> <dt>Ignore</dt> <dd> <p>Amazon EC2 Auto Scaling ignores instances that are in <code>Standby</code> and continues to replace instances that are in the <code>InService</code> state.</p> </dd> <dt>Wait (default)</dt> <dd> <p>Amazon EC2 Auto Scaling waits one hour for you to return the instances to service. Otherwise, the instance refresh will fail.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    AlarmSpecification: z
      .intersection(
        AlarmSpecificationSchema,
        z
          .any()
          .meta({
            description:
              '(Optional) The CloudWatch alarm specification. CloudWatch alarms can be used to identify any issues and fail the operation if an alarm threshold is met.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the preferences for an instance refresh.' })

export type RefreshPreferences = z.infer<typeof RefreshPreferencesSchema>

export const DesiredConfigurationSchema = z
  .object({
    LaunchTemplate: z
      .intersection(
        LaunchTemplateSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'Describes the launch template and the version of the launch template that Amazon EC2 Auto Scaling uses to launch Amazon EC2 instances. For more information about launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchTemplates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
          }),
      )
      .exactOptional(),
    MixedInstancesPolicy: z
      .intersection(
        MixedInstancesPolicySchema,
        z
          .any()
          .meta({
            description:
              '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes the desired configuration for an instance refresh. </p> <p>If you specify a desired configuration, you must specify either a <code>LaunchTemplate</code> or a <code>MixedInstancesPolicy</code>. </p>',
  })

export type DesiredConfiguration = z.infer<typeof DesiredConfigurationSchema>

export const RollbackDetailsSchema = z
  .object({
    RollbackReason: z
      .intersection(
        XmlStringMaxLen1023Schema,
        z
          .any()
          .meta({
            description:
              'The reason for this instance refresh rollback (for example, whether a manual or automatic rollback was initiated).',
          }),
      )
      .exactOptional(),
    RollbackStartTime: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The date and time at which the rollback began.' }),
      )
      .exactOptional(),
    PercentageCompleteOnRollback: z
      .intersection(
        IntPercentSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the value of <code>PercentageComplete</code> at the time the rollback started.',
          }),
      )
      .exactOptional(),
    InstancesToUpdateOnRollback: z
      .intersection(
        InstancesToUpdateSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the value of <code>InstancesToUpdate</code> at the time the rollback started.',
          }),
      )
      .exactOptional(),
    ProgressDetailsOnRollback: z
      .intersection(
        InstanceRefreshProgressDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Reports progress on replacing instances in an Auto Scaling group that has a warm pool. This includes separate details for instances in the warm pool and instances in the Auto Scaling group (the live pool).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about an instance refresh rollback.' })

export type RollbackDetails = z.infer<typeof RollbackDetailsSchema>

export const InstanceRefreshSchema = z
  .object({
    InstanceRefreshId: z
      .intersection(
        XmlStringMaxLen255Schema,
        z.any().meta({ description: 'The instance refresh ID.' }),
      )
      .exactOptional(),
    AutoScalingGroupName: z
      .intersection(
        XmlStringMaxLen255Schema,
        z.any().meta({ description: 'The name of the Auto Scaling group.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        InstanceRefreshStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current status for the instance refresh operation:</p> <ul> <li> <p> <code>Pending</code> - The request was created, but the instance refresh has not started.</p> </li> <li> <p> <code>InProgress</code> - An instance refresh is in progress.</p> </li> <li> <p> <code>Successful</code> - An instance refresh completed successfully.</p> </li> <li> <p> <code>Failed</code> - An instance refresh failed to complete. You can troubleshoot using the status reason and the scaling activities. </p> </li> <li> <p> <code>Cancelling</code> - An ongoing instance refresh is being cancelled.</p> </li> <li> <p> <code>Cancelled</code> - The instance refresh is cancelled. </p> </li> <li> <p> <code>RollbackInProgress</code> - An instance refresh is being rolled back.</p> </li> <li> <p> <code>RollbackFailed</code> - The rollback failed to complete. You can troubleshoot using the status reason and the scaling activities.</p> </li> <li> <p> <code>RollbackSuccessful</code> - The rollback completed successfully.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    StatusReason: z
      .intersection(
        XmlStringMaxLen1023Schema,
        z
          .any()
          .meta({
            description: 'The explanation for the specific status assigned to this operation.',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The date and time at which the instance refresh began.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The date and time at which the instance refresh ended.' }),
      )
      .exactOptional(),
    PercentageComplete: z
      .intersection(
        IntPercentSchema,
        z
          .any()
          .meta({
            description:
              "<p>The percentage of the instance refresh that is complete. For each instance replacement, Amazon EC2 Auto Scaling tracks the instance's health status and warm-up time. When the instance's health status changes to healthy and the specified warm-up time passes, the instance is considered updated and is added to the percentage complete.</p> <note> <p> <code>PercentageComplete</code> does not include instances that are replaced during a rollback. This value gradually goes back down to zero during a rollback.</p> </note>",
          }),
      )
      .exactOptional(),
    InstancesToUpdate: z
      .intersection(
        InstancesToUpdateSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of instances remaining to update before the instance refresh is complete.</p> <note> <p>If you roll back the instance refresh, <code>InstancesToUpdate</code> shows you the number of instances that were not yet updated by the instance refresh. Therefore, these instances don't need to be replaced as part of the rollback.</p> </note>",
          }),
      )
      .exactOptional(),
    ProgressDetails: z
      .intersection(
        InstanceRefreshProgressDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Additional progress details for an Auto Scaling group that has a warm pool.',
          }),
      )
      .exactOptional(),
    Preferences: z
      .intersection(
        RefreshPreferencesSchema,
        z.any().meta({ description: 'The preferences for an instance refresh.' }),
      )
      .exactOptional(),
    DesiredConfiguration: z
      .intersection(
        DesiredConfigurationSchema,
        z
          .any()
          .meta({ description: 'Describes the desired configuration for the instance refresh.' }),
      )
      .exactOptional(),
    RollbackDetails: z
      .intersection(RollbackDetailsSchema, z.any().meta({ description: 'The rollback details.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes an instance refresh for an Auto Scaling group. ' })

export type InstanceRefresh = z.infer<typeof InstanceRefreshSchema>

export const InstanceRefreshesSchema = z.array(InstanceRefreshSchema)

export type InstanceRefreshes = z.infer<typeof InstanceRefreshesSchema>

export const DescribeInstanceRefreshesAnswerSchema = z
  .object({
    InstanceRefreshes: z
      .intersection(
        InstanceRefreshesSchema,
        z
          .any()
          .meta({
            description:
              'The instance refreshes for the specified group, sorted by creation timestamp in descending order.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type DescribeInstanceRefreshesAnswer = z.infer<typeof DescribeInstanceRefreshesAnswerSchema>

export const SecurityGroupsSchema = z.array(XmlStringSchema)

export type SecurityGroups = z.infer<typeof SecurityGroupsSchema>

export const ClassicLinkVPCSecurityGroupsSchema = z.array(XmlStringMaxLen255Schema)

export type ClassicLinkVPCSecurityGroups = z.infer<typeof ClassicLinkVPCSecurityGroupsSchema>

export const XmlStringUserDataSchema = z.string().max(21847)

export type XmlStringUserData = z.infer<typeof XmlStringUserDataSchema>

export const BlockDeviceMappingsSchema = z.array(BlockDeviceMappingSchema)

export type BlockDeviceMappings = z.infer<typeof BlockDeviceMappingsSchema>

export const InstanceMonitoringSchema = z
  .object({
    Enabled: z
      .intersection(
        MonitoringEnabledSchema,
        z
          .any()
          .meta({
            description:
              'If <code>true</code>, detailed monitoring is enabled. Otherwise, basic monitoring is enabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes whether detailed monitoring is enabled for the Auto Scaling instances.',
  })

export type InstanceMonitoring = z.infer<typeof InstanceMonitoringSchema>

export const SpotPriceSchema = z.string().min(1).max(255)

export type SpotPrice = z.infer<typeof SpotPriceSchema>

export const EbsOptimizedSchema = z.boolean()

export type EbsOptimized = z.infer<typeof EbsOptimizedSchema>

export const AssociatePublicIpAddressSchema = z.boolean()

export type AssociatePublicIpAddress = z.infer<typeof AssociatePublicIpAddressSchema>

export const InstanceMetadataOptionsSchema = z
  .object({
    HttpTokens: z
      .intersection(
        InstanceMetadataHttpTokensStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of token usage for your instance metadata requests. If the parameter is not specified in the request, the default state is <code>optional</code>.</p> <p>If the state is <code>optional</code>, you can choose to retrieve instance metadata with or without a signed token header on your request. If you retrieve the IAM role credentials without a token, the version 1.0 role credentials are returned. If you retrieve the IAM role credentials using a valid signed token, the version 2.0 role credentials are returned.</p> <p>If the state is <code>required</code>, you must send a signed token header with any instance metadata retrieval requests. In this state, retrieving the IAM role credentials always returns the version 2.0 credentials; the version 1.0 credentials are not available.</p>',
          }),
      )
      .exactOptional(),
    HttpPutResponseHopLimit: z
      .intersection(
        InstanceMetadataHttpPutResponseHopLimitSchema,
        z
          .any()
          .meta({
            description:
              '<p>The desired HTTP PUT response hop limit for instance metadata requests. The larger the number, the further instance metadata requests can travel.</p> <p>Default: 1</p>',
          }),
      )
      .exactOptional(),
    HttpEndpoint: z
      .intersection(
        InstanceMetadataEndpointStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>This parameter enables or disables the HTTP metadata endpoint on your instances. If the parameter is not specified, the default state is <code>enabled</code>.</p> <note> <p>If you specify a value of <code>disabled</code>, you will not be able to access your instance metadata. </p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The metadata options for the instances. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-config.html#launch-configurations-imds">Configuring the Instance Metadata Options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
  })

export type InstanceMetadataOptions = z.infer<typeof InstanceMetadataOptionsSchema>

export const LaunchConfigurationSchema = z
  .object({
    LaunchConfigurationName: z.intersection(
      XmlStringMaxLen255Schema,
      z.any().meta({ description: 'The name of the launch configuration.' }),
    ),
    LaunchConfigurationARN: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the launch configuration.' }),
      )
      .exactOptional(),
    ImageId: z.intersection(
      XmlStringMaxLen255Schema,
      z
        .any()
        .meta({
          description:
            'The ID of the Amazon Machine Image (AMI) to use to launch your EC2 instances. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/finding-an-ami.html">Find a Linux AMI</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
        }),
    ),
    KeyName: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the key pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">Amazon EC2 Key Pairs</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p>',
          }),
      )
      .exactOptional(),
    SecurityGroups: z
      .intersection(
        SecurityGroupsSchema,
        z
          .any()
          .meta({
            description:
              'A list that contains the security groups to assign to the instances in the Auto Scaling group. For more information, see <a href="https://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/VPC_SecurityGroups.html">Security Groups for Your VPC</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
          }),
      )
      .exactOptional(),
    ClassicLinkVPCId: z
      .intersection(
        XmlStringMaxLen255Schema,
        z.any().meta({ description: 'Available for backward compatibility.' }),
      )
      .exactOptional(),
    ClassicLinkVPCSecurityGroups: z
      .intersection(
        ClassicLinkVPCSecurityGroupsSchema,
        z.any().meta({ description: 'Available for backward compatibility.' }),
      )
      .exactOptional(),
    UserData: z
      .intersection(
        XmlStringUserDataSchema,
        z
          .any()
          .meta({
            description:
              'The user data to make available to the launched EC2 instances. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html">Instance metadata and user data</a> (Linux) and <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-instance-metadata.html">Instance metadata and user data</a> (Windows). If you are using a command line tool, base64-encoding is performed for you, and you can load the text from a file. Otherwise, you must provide base64-encoded text. User data is limited to 16 KB.',
          }),
      )
      .exactOptional(),
    InstanceType: z.intersection(
      XmlStringMaxLen255Schema,
      z
        .any()
        .meta({
          description:
            'The instance type for the instances. For information about available instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#AvailableInstanceTypes">Available instance types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
        }),
    ),
    KernelId: z
      .intersection(
        XmlStringMaxLen255Schema,
        z.any().meta({ description: 'The ID of the kernel associated with the AMI.' }),
      )
      .exactOptional(),
    RamdiskId: z
      .intersection(
        XmlStringMaxLen255Schema,
        z.any().meta({ description: 'The ID of the RAM disk associated with the AMI.' }),
      )
      .exactOptional(),
    BlockDeviceMappings: z
      .intersection(
        BlockDeviceMappingsSchema,
        z
          .any()
          .meta({
            description:
              'The block device mapping entries that define the block devices to attach to the instances at launch. By default, the block devices specified in the block device mapping for the AMI are used. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/block-device-mapping-concepts.html">Block Device Mapping</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
          }),
      )
      .exactOptional(),
    InstanceMonitoring: z
      .intersection(
        InstanceMonitoringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Controls whether instances in this group are launched with detailed (<code>true</code>) or basic (<code>false</code>) monitoring.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/latest/userguide/enable-as-instance-metrics.html">Configure Monitoring for Auto Scaling Instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    SpotPrice: z
      .intersection(
        SpotPriceSchema,
        z
          .any()
          .meta({
            description:
              'The maximum hourly price to be paid for any Spot Instance launched to fulfill the request. Spot Instances are launched when the price you specify exceeds the current Spot price. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-launch-spot-instances.html">Requesting Spot Instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
          }),
      )
      .exactOptional(),
    IamInstanceProfile: z
      .intersection(
        XmlStringMaxLen1600Schema,
        z
          .any()
          .meta({
            description:
              'The name or the Amazon Resource Name (ARN) of the instance profile associated with the IAM role for the instance. The instance profile contains the IAM role. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/us-iam-role.html">IAM role for applications that run on Amazon EC2 instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
          }),
      )
      .exactOptional(),
    CreatedTime: z.intersection(
      TimestampTypeSchema,
      z.any().meta({ description: 'The creation date and time for the launch configuration.' }),
    ),
    EbsOptimized: z
      .intersection(
        EbsOptimizedSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the launch configuration is optimized for EBS I/O (<code>true</code>) or not (<code>false</code>). For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSOptimized.html">Amazon EBS-Optimized Instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
          }),
      )
      .exactOptional(),
    AssociatePublicIpAddress: z
      .intersection(
        AssociatePublicIpAddressSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether to assign a public IPv4 address to the group\'s instances. If the instance is launched into a default subnet, the default is to assign a public IPv4 address, unless you disabled the option to assign a public IPv4 address on the subnet. If the instance is launched into a nondefault subnet, the default is not to assign a public IPv4 address, unless you enabled the option to assign a public IPv4 address on the subnet. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-in-vpc.html">Launching Auto Scaling instances in a VPC</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
          }),
      )
      .exactOptional(),
    PlacementTenancy: z
      .intersection(
        XmlStringMaxLen64Schema,
        z
          .any()
          .meta({
            description:
              '<p>The tenancy of the instance, either <code>default</code> or <code>dedicated</code>. An instance with <code>dedicated</code> tenancy runs on isolated, single-tenant hardware and can only be launched into a VPC.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/auto-scaling-dedicated-instances.html">Configuring instance tenancy with Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    MetadataOptions: z
      .intersection(
        InstanceMetadataOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The metadata options for the instances. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-config.html#launch-configurations-imds">Configuring the Instance Metadata Options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a launch configuration.' })

export type LaunchConfiguration = z.infer<typeof LaunchConfigurationSchema>

export const LaunchConfigurationsSchema = z.array(LaunchConfigurationSchema)

export type LaunchConfigurations = z.infer<typeof LaunchConfigurationsSchema>

export const LaunchConfigurationsTypeSchema = z
  .object({
    LaunchConfigurations: z.intersection(
      LaunchConfigurationsSchema,
      z.any().meta({ description: 'The launch configurations.' }),
    ),
    NextToken: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type LaunchConfigurationsType = z.infer<typeof LaunchConfigurationsTypeSchema>

export const DescribeLifecycleHookTypesAnswerSchema = z
  .object({
    LifecycleHookTypes: z
      .intersection(
        AutoScalingNotificationTypesSchema,
        z.any().meta({ description: 'The lifecycle hook types.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        LifecycleHookTypes: [
          'autoscaling:EC2_INSTANCE_LAUNCHING',
          'autoscaling:EC2_INSTANCE_TERMINATING',
        ],
      },
    ],
  })

export type DescribeLifecycleHookTypesAnswer = z.infer<
  typeof DescribeLifecycleHookTypesAnswerSchema
>

export const GlobalTimeoutSchema = z.int()

export type GlobalTimeout = z.infer<typeof GlobalTimeoutSchema>

export const LifecycleHookSchema = z
  .object({
    LifecycleHookName: z
      .intersection(
        AsciiStringMaxLen255Schema,
        z.any().meta({ description: 'The name of the lifecycle hook.' }),
      )
      .exactOptional(),
    AutoScalingGroupName: z
      .intersection(
        XmlStringMaxLen255Schema,
        z.any().meta({ description: 'The name of the Auto Scaling group for the lifecycle hook.' }),
      )
      .exactOptional(),
    LifecycleTransition: z
      .intersection(
        LifecycleTransitionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The lifecycle transition.</p> <p>Valid values: <code>autoscaling:EC2_INSTANCE_LAUNCHING</code> | <code>autoscaling:EC2_INSTANCE_TERMINATING</code> </p>',
          }),
      )
      .exactOptional(),
    NotificationTargetARN: z
      .intersection(
        NotificationTargetResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the target that Amazon EC2 Auto Scaling sends notifications to when an instance is in a wait state for the lifecycle hook.',
          }),
      )
      .exactOptional(),
    RoleARN: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({
            description:
              'The ARN of the IAM role that allows the Auto Scaling group to publish to the specified notification target (an Amazon SNS topic or an Amazon SQS queue).',
          }),
      )
      .exactOptional(),
    NotificationMetadata: z
      .intersection(
        XmlStringMaxLen1023Schema,
        z
          .any()
          .meta({
            description:
              'Additional information that is included any time Amazon EC2 Auto Scaling sends a message to the notification target.',
          }),
      )
      .exactOptional(),
    HeartbeatTimeout: z
      .intersection(
        HeartbeatTimeoutSchema,
        z
          .any()
          .meta({
            description:
              'The maximum time, in seconds, that can elapse before the lifecycle hook times out. If the lifecycle hook times out, Amazon EC2 Auto Scaling performs the action that you specified in the <code>DefaultResult</code> property.',
          }),
      )
      .exactOptional(),
    GlobalTimeout: z
      .intersection(
        GlobalTimeoutSchema,
        z
          .any()
          .meta({
            description:
              'The maximum time, in seconds, that an instance can remain in a wait state. The maximum is 172800 seconds (48 hours) or 100 times <code>HeartbeatTimeout</code>, whichever is smaller.',
          }),
      )
      .exactOptional(),
    DefaultResult: z
      .intersection(
        LifecycleActionResultSchema,
        z
          .any()
          .meta({
            description:
              '<p>The action the Auto Scaling group takes when the lifecycle hook timeout elapses or if an unexpected failure occurs.</p> <p>Valid values: <code>CONTINUE</code> | <code>ABANDON</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a lifecycle hook. A lifecycle hook lets you create solutions that are aware of events in the Auto Scaling instance lifecycle, and then perform a custom action on instances when the corresponding lifecycle event occurs.',
  })

export type LifecycleHook = z.infer<typeof LifecycleHookSchema>

export const LifecycleHooksSchema = z.array(LifecycleHookSchema)

export type LifecycleHooks = z.infer<typeof LifecycleHooksSchema>

export const DescribeLifecycleHooksAnswerSchema = z
  .object({
    LifecycleHooks: z
      .intersection(
        LifecycleHooksSchema,
        z.any().meta({ description: 'The lifecycle hooks for the specified group.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type DescribeLifecycleHooksAnswer = z.infer<typeof DescribeLifecycleHooksAnswerSchema>

export const LoadBalancerTargetGroupStateSchema = z
  .object({
    LoadBalancerTargetGroupARN: z
      .intersection(
        XmlStringMaxLen511Schema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the target group.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the target group.</p> <ul> <li> <p> <code>Adding</code> - The Auto Scaling instances are being registered with the target group.</p> </li> <li> <p> <code>Added</code> - All Auto Scaling instances are registered with the target group.</p> </li> <li> <p> <code>InService</code> - At least one Auto Scaling instance passed an <code>ELB</code> health check.</p> </li> <li> <p> <code>Removing</code> - The Auto Scaling instances are being deregistered from the target group. If connection draining is enabled, Elastic Load Balancing waits for in-flight requests to complete before deregistering the instances.</p> </li> <li> <p> <code>Removed</code> - All Auto Scaling instances are deregistered from the target group.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the state of a target group.' })

export type LoadBalancerTargetGroupState = z.infer<typeof LoadBalancerTargetGroupStateSchema>

export const LoadBalancerTargetGroupStatesSchema = z.array(LoadBalancerTargetGroupStateSchema)

export type LoadBalancerTargetGroupStates = z.infer<typeof LoadBalancerTargetGroupStatesSchema>

export const DescribeLoadBalancerTargetGroupsResponseSchema = z
  .object({
    LoadBalancerTargetGroups: z
      .intersection(
        LoadBalancerTargetGroupStatesSchema,
        z.any().meta({ description: 'Information about the target groups.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        LoadBalancerTargetGroups: [
          {
            LoadBalancerTargetGroupARN:
              'arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-targets/73e2d6bc24d8a067',
            State: 'Added',
          },
        ],
      },
    ],
  })

export type DescribeLoadBalancerTargetGroupsResponse = z.infer<
  typeof DescribeLoadBalancerTargetGroupsResponseSchema
>

export const LoadBalancerStateSchema = z
  .object({
    LoadBalancerName: z
      .intersection(
        XmlStringMaxLen255Schema,
        z.any().meta({ description: 'The name of the load balancer.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({
            description:
              '<p>One of the following load balancer states:</p> <ul> <li> <p> <code>Adding</code> - The Auto Scaling instances are being registered with the load balancer.</p> </li> <li> <p> <code>Added</code> - All Auto Scaling instances are registered with the load balancer.</p> </li> <li> <p> <code>InService</code> - At least one Auto Scaling instance passed an <code>ELB</code> health check.</p> </li> <li> <p> <code>Removing</code> - The Auto Scaling instances are being deregistered from the load balancer. If connection draining is enabled, Elastic Load Balancing waits for in-flight requests to complete before deregistering the instances.</p> </li> <li> <p> <code>Removed</code> - All Auto Scaling instances are deregistered from the load balancer.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the state of a Classic Load Balancer.' })

export type LoadBalancerState = z.infer<typeof LoadBalancerStateSchema>

export const LoadBalancerStatesSchema = z.array(LoadBalancerStateSchema)

export type LoadBalancerStates = z.infer<typeof LoadBalancerStatesSchema>

export const DescribeLoadBalancersResponseSchema = z
  .object({
    LoadBalancers: z
      .intersection(LoadBalancerStatesSchema, z.any().meta({ description: 'The load balancers.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [{ LoadBalancers: [{ LoadBalancerName: 'my-load-balancer', State: 'Added' }] }],
  })

export type DescribeLoadBalancersResponse = z.infer<typeof DescribeLoadBalancersResponseSchema>

export const MetricCollectionTypeSchema = z
  .object({
    Metric: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({
            description:
              '<p>One of the following metrics:</p> <ul> <li> <p> <code>GroupMinSize</code> </p> </li> <li> <p> <code>GroupMaxSize</code> </p> </li> <li> <p> <code>GroupDesiredCapacity</code> </p> </li> <li> <p> <code>GroupInServiceInstances</code> </p> </li> <li> <p> <code>GroupPendingInstances</code> </p> </li> <li> <p> <code>GroupStandbyInstances</code> </p> </li> <li> <p> <code>GroupTerminatingInstances</code> </p> </li> <li> <p> <code>GroupTotalInstances</code> </p> </li> <li> <p> <code>GroupInServiceCapacity</code> </p> </li> <li> <p> <code>GroupPendingCapacity</code> </p> </li> <li> <p> <code>GroupStandbyCapacity</code> </p> </li> <li> <p> <code>GroupTerminatingCapacity</code> </p> </li> <li> <p> <code>GroupTotalCapacity</code> </p> </li> <li> <p> <code>WarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>WarmPoolWarmedCapacity</code> </p> </li> <li> <p> <code>WarmPoolPendingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTerminatingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTotalCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolTotalCapacity</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a metric.' })

export type MetricCollectionType = z.infer<typeof MetricCollectionTypeSchema>

export const MetricCollectionTypesSchema = z.array(MetricCollectionTypeSchema)

export type MetricCollectionTypes = z.infer<typeof MetricCollectionTypesSchema>

export const MetricGranularityTypeSchema = z
  .object({
    Granularity: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({ description: 'The granularity. The only valid value is <code>1Minute</code>.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a granularity of a metric.' })

export type MetricGranularityType = z.infer<typeof MetricGranularityTypeSchema>

export const MetricGranularityTypesSchema = z.array(MetricGranularityTypeSchema)

export type MetricGranularityTypes = z.infer<typeof MetricGranularityTypesSchema>

export const DescribeMetricCollectionTypesAnswerSchema = z
  .object({
    Metrics: z
      .intersection(MetricCollectionTypesSchema, z.any().meta({ description: 'The metrics.' }))
      .exactOptional(),
    Granularities: z
      .intersection(
        MetricGranularityTypesSchema,
        z.any().meta({ description: 'The granularities for the metrics.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type DescribeMetricCollectionTypesAnswer = z.infer<
  typeof DescribeMetricCollectionTypesAnswerSchema
>

export const NotificationConfigurationSchema = z
  .object({
    AutoScalingGroupName: z
      .intersection(
        XmlStringMaxLen255Schema,
        z.any().meta({ description: 'The name of the Auto Scaling group.' }),
      )
      .exactOptional(),
    TopicARN: z
      .intersection(
        XmlStringMaxLen255Schema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Amazon SNS topic.' }),
      )
      .exactOptional(),
    NotificationType: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({
            description:
              '<p>One of the following event notification types:</p> <ul> <li> <p> <code>autoscaling:EC2_INSTANCE_LAUNCH</code> </p> </li> <li> <p> <code>autoscaling:EC2_INSTANCE_LAUNCH_ERROR</code> </p> </li> <li> <p> <code>autoscaling:EC2_INSTANCE_TERMINATE</code> </p> </li> <li> <p> <code>autoscaling:EC2_INSTANCE_TERMINATE_ERROR</code> </p> </li> <li> <p> <code>autoscaling:TEST_NOTIFICATION</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a notification.' })

export type NotificationConfiguration = z.infer<typeof NotificationConfigurationSchema>

export const NotificationConfigurationsSchema = z.array(NotificationConfigurationSchema)

export type NotificationConfigurations = z.infer<typeof NotificationConfigurationsSchema>

export const DescribeNotificationConfigurationsAnswerSchema = z
  .object({
    NotificationConfigurations: z.intersection(
      NotificationConfigurationsSchema,
      z.any().meta({ description: 'The notification configurations.' }),
    ),
    NextToken: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type DescribeNotificationConfigurationsAnswer = z.infer<
  typeof DescribeNotificationConfigurationsAnswerSchema
>

export const MinAdjustmentStepSchema = z.int().meta({ deprecated: true })

export type MinAdjustmentStep = z.infer<typeof MinAdjustmentStepSchema>

export const MinAdjustmentMagnitudeSchema = z.int()

export type MinAdjustmentMagnitude = z.infer<typeof MinAdjustmentMagnitudeSchema>

export const PolicyIncrementSchema = z.int()

export type PolicyIncrement = z.infer<typeof PolicyIncrementSchema>

export const MetricScaleSchema = z.number()

export type MetricScale = z.infer<typeof MetricScaleSchema>

export const StepAdjustmentSchema = z
  .object({
    MetricIntervalLowerBound: z
      .intersection(
        MetricScaleSchema,
        z
          .any()
          .meta({
            description:
              'The lower bound for the difference between the alarm threshold and the CloudWatch metric. If the metric value is above the breach threshold, the lower bound is inclusive (the metric must be greater than or equal to the threshold plus the lower bound). Otherwise, it is exclusive (the metric must be greater than the threshold plus the lower bound). A null value indicates negative infinity.',
          }),
      )
      .exactOptional(),
    MetricIntervalUpperBound: z
      .intersection(
        MetricScaleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The upper bound for the difference between the alarm threshold and the CloudWatch metric. If the metric value is above the breach threshold, the upper bound is exclusive (the metric must be less than the threshold plus the upper bound). Otherwise, it is inclusive (the metric must be less than or equal to the threshold plus the upper bound). A null value indicates positive infinity.</p> <p>The upper bound must be greater than the lower bound.</p>',
          }),
      )
      .exactOptional(),
    ScalingAdjustment: z.intersection(
      PolicyIncrementSchema,
      z
        .any()
        .meta({
          description:
            'The amount by which to scale, based on the specified adjustment type. A positive value adds to the current capacity while a negative number removes from the current capacity. For exact capacity, you must specify a non-negative value.',
        }),
    ),
  })
  .meta({
    description:
      '<p>Describes information used to create a step adjustment for a step scaling policy.</p> <p>For the following examples, suppose that you have an alarm with a breach threshold of 50:</p> <ul> <li> <p>To trigger the adjustment when the metric is greater than or equal to 50 and less than 60, specify a lower bound of 0 and an upper bound of 10.</p> </li> <li> <p>To trigger the adjustment when the metric is greater than 40 and less than or equal to 50, specify a lower bound of -10 and an upper bound of 0.</p> </li> </ul> <p>There are a few rules for the step adjustments for your step policy:</p> <ul> <li> <p>The ranges of your step adjustments can\'t overlap or have a gap.</p> </li> <li> <p>At most, one step adjustment can have a null lower bound. If one step adjustment has a negative lower bound, then there must be a step adjustment with a null lower bound.</p> </li> <li> <p>At most, one step adjustment can have a null upper bound. If one step adjustment has a positive upper bound, then there must be a step adjustment with a null upper bound.</p> </li> <li> <p>The upper and lower bound can\'t be null in the same step adjustment.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html#as-scaling-steps">Step adjustments</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  })

export type StepAdjustment = z.infer<typeof StepAdjustmentSchema>

export const StepAdjustmentsSchema = z.array(StepAdjustmentSchema)

export type StepAdjustments = z.infer<typeof StepAdjustmentsSchema>

export const EstimatedInstanceWarmupSchema = z.int()

export type EstimatedInstanceWarmup = z.infer<typeof EstimatedInstanceWarmupSchema>

export const AlarmSchema = z
  .object({
    AlarmName: z
      .intersection(
        XmlStringMaxLen255Schema,
        z.any().meta({ description: 'The name of the alarm.' }),
      )
      .exactOptional(),
    AlarmARN: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the alarm.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an alarm.' })

export type Alarm = z.infer<typeof AlarmSchema>

export const AlarmsSchema = z.array(AlarmSchema)

export type Alarms = z.infer<typeof AlarmsSchema>

export const MetricTypeSchema = z.enum([
  'ASGAverageCPUUtilization',
  'ASGAverageNetworkIn',
  'ASGAverageNetworkOut',
  'ALBRequestCountPerTarget',
])

export type MetricType = z.infer<typeof MetricTypeSchema>

export const PredefinedMetricSpecificationSchema = z
  .object({
    PredefinedMetricType: z.intersection(
      MetricTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The metric type. The following predefined metrics are available:</p> <ul> <li> <p> <code>ASGAverageCPUUtilization</code> - Average CPU utilization of the Auto Scaling group.</p> </li> <li> <p> <code>ASGAverageNetworkIn</code> - Average number of bytes received on all network interfaces by the Auto Scaling group.</p> </li> <li> <p> <code>ASGAverageNetworkOut</code> - Average number of bytes sent out on all network interfaces by the Auto Scaling group.</p> </li> <li> <p> <code>ALBRequestCountPerTarget</code> - Average Application Load Balancer request count per target for your Auto Scaling group.</p> </li> </ul>',
        }),
    ),
    ResourceLabel: z
      .intersection(
        XmlStringMaxLen1023Schema,
        z
          .any()
          .meta({
            description:
              '<p>A label that uniquely identifies a specific Application Load Balancer target group from which to determine the average request count served by your Auto Scaling group. You can\'t specify a resource label unless the target group is attached to the Auto Scaling group.</p> <p>You create the resource label by appending the final portion of the load balancer ARN and the final portion of the target group ARN into a single value, separated by a forward slash (/). The format of the resource label is:</p> <p> <code>app/my-alb/778d41231b141a0f/targetgroup/my-alb-target-group/943f017f100becff</code>.</p> <p>Where:</p> <ul> <li> <p>app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt; is the final portion of the load balancer ARN</p> </li> <li> <p>targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt; is the final portion of the target group ARN.</p> </li> </ul> <p>To find the ARN for an Application Load Balancer, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operation. To find the ARN for the target group, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a predefined metric for a target tracking scaling policy to use with Amazon EC2 Auto Scaling.',
  })

export type PredefinedMetricSpecification = z.infer<typeof PredefinedMetricSpecificationSchema>

export const MetricNameSchema = z.string()

export type MetricName = z.infer<typeof MetricNameSchema>

export const MetricNamespaceSchema = z.string()

export type MetricNamespace = z.infer<typeof MetricNamespaceSchema>

export const MetricDimensionNameSchema = z.string()

export type MetricDimensionName = z.infer<typeof MetricDimensionNameSchema>

export const MetricDimensionValueSchema = z.string()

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
  .meta({ description: 'Describes the dimension of a metric.' })

export type MetricDimension = z.infer<typeof MetricDimensionSchema>

export const MetricDimensionsSchema = z.array(MetricDimensionSchema)

export type MetricDimensions = z.infer<typeof MetricDimensionsSchema>

export const MetricStatisticSchema = z.enum(['Average', 'Minimum', 'Maximum', 'SampleCount', 'Sum'])

export type MetricStatistic = z.infer<typeof MetricStatisticSchema>

export const MetricUnitSchema = z.string()

export type MetricUnit = z.infer<typeof MetricUnitSchema>

export const MetricSchema = z
  .object({
    Namespace: z.intersection(
      MetricNamespaceSchema,
      z
        .any()
        .meta({
          description:
            'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
        }),
    ),
    MetricName: z.intersection(
      MetricNameSchema,
      z.any().meta({ description: 'The name of the metric.' }),
    ),
    Dimensions: z
      .intersection(
        MetricDimensionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a specific metric. ' })

export type Metric = z.infer<typeof MetricSchema>

export const XmlStringMetricStatSchema = z.string().min(1).max(100)

export type XmlStringMetricStat = z.infer<typeof XmlStringMetricStatSchema>

export const TargetTrackingMetricStatSchema = z
  .object({
    Metric: z.intersection(MetricSchema, z.any().meta({ description: 'The metric to use.' })),
    Stat: z.intersection(
      XmlStringMetricStatSchema,
      z
        .any()
        .meta({
          description:
            '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metric for scaling is <code>Average</code>.</p>',
        }),
    ),
    Unit: z
      .intersection(
        MetricUnitSchema,
        z
          .any()
          .meta({
            description:
              'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>This structure defines the CloudWatch metric to return, along with the statistic and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
  })

export type TargetTrackingMetricStat = z.infer<typeof TargetTrackingMetricStatSchema>

export const XmlStringMetricLabelSchema = z.string().max(2047)

export type XmlStringMetricLabel = z.infer<typeof XmlStringMetricLabelSchema>

export const ReturnDataSchema = z.boolean()

export type ReturnData = z.infer<typeof ReturnDataSchema>

export const TargetTrackingMetricDataQuerySchema = z
  .object({
    Id: z.intersection(
      XmlStringMaxLen255Schema,
      z
        .any()
        .meta({
          description:
            "A short name that identifies the object's results in the response. This name must be unique among all <code>TargetTrackingMetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
        }),
    ),
    Expression: z
      .intersection(
        XmlStringMaxLen2047Schema,
        z
          .any()
          .meta({
            description:
              '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>TargetTrackingMetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
          }),
      )
      .exactOptional(),
    MetricStat: z
      .intersection(
        TargetTrackingMetricStatSchema,
        z
          .any()
          .meta({
            description:
              '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>TargetTrackingMetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
          }),
      )
      .exactOptional(),
    Label: z
      .intersection(
        XmlStringMetricLabelSchema,
        z
          .any()
          .meta({
            description:
              'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
          }),
      )
      .exactOptional(),
    ReturnData: z
      .intersection(
        ReturnDataSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.',
  })

export type TargetTrackingMetricDataQuery = z.infer<typeof TargetTrackingMetricDataQuerySchema>

export const TargetTrackingMetricDataQueriesSchema = z.array(TargetTrackingMetricDataQuerySchema)

export type TargetTrackingMetricDataQueries = z.infer<typeof TargetTrackingMetricDataQueriesSchema>

export const CustomizedMetricSpecificationSchema = z
  .object({
    MetricName: z
      .intersection(
        MetricNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the metric. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
          }),
      )
      .exactOptional(),
    Namespace: z
      .intersection(
        MetricNamespaceSchema,
        z.any().meta({ description: 'The namespace of the metric.' }),
      )
      .exactOptional(),
    Dimensions: z
      .intersection(
        MetricDimensionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The dimensions of the metric.</p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
          }),
      )
      .exactOptional(),
    Statistic: z
      .intersection(
        MetricStatisticSchema,
        z.any().meta({ description: 'The statistic of the metric.' }),
      )
      .exactOptional(),
    Unit: z
      .intersection(
        MetricUnitSchema,
        z
          .any()
          .meta({
            description:
              'The unit of the metric. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
          }),
      )
      .exactOptional(),
    Metrics: z
      .intersection(
        TargetTrackingMetricDataQueriesSchema,
        z
          .any()
          .meta({
            description:
              'The metrics to include in the target tracking scaling policy, as a metric data query. This can include both raw metric and metric math expressions.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents a CloudWatch metric of your choosing for a target tracking scaling policy to use with Amazon EC2 Auto Scaling.</p> <p>To create your customized metric specification:</p> <ul> <li> <p>Add values for each required property from CloudWatch. You can use an existing metric, or a new metric that you create. To use your own metric, you must first publish the metric to CloudWatch. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html">Publish custom metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </li> <li> <p>Choose a metric that changes proportionally with capacity. The value of the metric should increase or decrease in inverse proportion to the number of capacity units. That is, the value of the metric should decrease when capacity increases.</p> </li> </ul> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a>.</p> <note> <p>Each individual service provides information about the metrics, namespace, and dimensions they use. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </note>',
  })

export type CustomizedMetricSpecification = z.infer<typeof CustomizedMetricSpecificationSchema>

export const DisableScaleInSchema = z.boolean()

export type DisableScaleIn = z.infer<typeof DisableScaleInSchema>

export const TargetTrackingConfigurationSchema = z
  .object({
    PredefinedMetricSpecification: z
      .intersection(
        PredefinedMetricSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'A predefined metric. You must specify either a predefined metric or a customized metric.',
          }),
      )
      .exactOptional(),
    CustomizedMetricSpecification: z
      .intersection(
        CustomizedMetricSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'A customized metric. You must specify either a predefined metric or a customized metric.',
          }),
      )
      .exactOptional(),
    TargetValue: z.intersection(
      MetricScaleSchema,
      z
        .any()
        .meta({
          description:
            '<p>The target value for the metric.</p> <note> <p>Some metrics are based on a count instead of a percentage, such as the request count for an Application Load Balancer or the number of messages in an SQS queue. If the scaling policy specifies one of these metrics, specify the target utilization as the optimal average request or message count per instance during any one-minute interval. </p> </note>',
        }),
    ),
    DisableScaleIn: z
      .intersection(
        DisableScaleInSchema,
        z
          .any()
          .meta({
            description:
              "Indicates whether scaling in by the target tracking scaling policy is disabled. If scaling in is disabled, the target tracking scaling policy doesn't remove instances from the Auto Scaling group. Otherwise, the target tracking scaling policy can remove instances from the Auto Scaling group. The default is <code>false</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a target tracking scaling policy configuration to use with Amazon EC2 Auto Scaling.',
  })

export type TargetTrackingConfiguration = z.infer<typeof TargetTrackingConfigurationSchema>

export const ScalingPolicyEnabledSchema = z.boolean()

export type ScalingPolicyEnabled = z.infer<typeof ScalingPolicyEnabledSchema>

export const PredefinedMetricPairTypeSchema = z.enum([
  'ASGCPUUtilization',
  'ASGNetworkIn',
  'ASGNetworkOut',
  'ALBRequestCount',
])

export type PredefinedMetricPairType = z.infer<typeof PredefinedMetricPairTypeSchema>

export const PredictiveScalingPredefinedMetricPairSchema = z
  .object({
    PredefinedMetricType: z.intersection(
      PredefinedMetricPairTypeSchema,
      z
        .any()
        .meta({
          description:
            "Indicates which metrics to use. There are two different types of metrics for each metric type: one is a load metric and one is a scaling metric. For example, if the metric type is <code>ASGCPUUtilization</code>, the Auto Scaling group's total CPU metric is used as the load metric, and the average CPU metric is used for the scaling metric.",
        }),
    ),
    ResourceLabel: z
      .intersection(
        XmlStringMaxLen1023Schema,
        z
          .any()
          .meta({
            description:
              '<p>A label that uniquely identifies a specific Application Load Balancer target group from which to determine the total and average request count served by your Auto Scaling group. You can\'t specify a resource label unless the target group is attached to the Auto Scaling group.</p> <p>You create the resource label by appending the final portion of the load balancer ARN and the final portion of the target group ARN into a single value, separated by a forward slash (/). The format of the resource label is:</p> <p> <code>app/my-alb/778d41231b141a0f/targetgroup/my-alb-target-group/943f017f100becff</code>.</p> <p>Where:</p> <ul> <li> <p>app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt; is the final portion of the load balancer ARN</p> </li> <li> <p>targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt; is the final portion of the target group ARN.</p> </li> </ul> <p>To find the ARN for an Application Load Balancer, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operation. To find the ARN for the target group, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a metric pair for a predictive scaling policy. ' })

export type PredictiveScalingPredefinedMetricPair = z.infer<
  typeof PredictiveScalingPredefinedMetricPairSchema
>

export const PredefinedScalingMetricTypeSchema = z.enum([
  'ASGAverageCPUUtilization',
  'ASGAverageNetworkIn',
  'ASGAverageNetworkOut',
  'ALBRequestCountPerTarget',
])

export type PredefinedScalingMetricType = z.infer<typeof PredefinedScalingMetricTypeSchema>

export const PredictiveScalingPredefinedScalingMetricSchema = z
  .object({
    PredefinedMetricType: z.intersection(
      PredefinedScalingMetricTypeSchema,
      z.any().meta({ description: 'The metric type.' }),
    ),
    ResourceLabel: z
      .intersection(
        XmlStringMaxLen1023Schema,
        z
          .any()
          .meta({
            description:
              '<p>A label that uniquely identifies a specific Application Load Balancer target group from which to determine the average request count served by your Auto Scaling group. You can\'t specify a resource label unless the target group is attached to the Auto Scaling group.</p> <p>You create the resource label by appending the final portion of the load balancer ARN and the final portion of the target group ARN into a single value, separated by a forward slash (/). The format of the resource label is:</p> <p> <code>app/my-alb/778d41231b141a0f/targetgroup/my-alb-target-group/943f017f100becff</code>.</p> <p>Where:</p> <ul> <li> <p>app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt; is the final portion of the load balancer ARN</p> </li> <li> <p>targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt; is the final portion of the target group ARN.</p> </li> </ul> <p>To find the ARN for an Application Load Balancer, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operation. To find the ARN for the target group, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a scaling metric for a predictive scaling policy.</p> <p>When returned in the output of <code>DescribePolicies</code>, it indicates that a predictive scaling policy uses individually specified load and scaling metrics instead of a metric pair.</p>',
  })

export type PredictiveScalingPredefinedScalingMetric = z.infer<
  typeof PredictiveScalingPredefinedScalingMetricSchema
>

export const PredefinedLoadMetricTypeSchema = z.enum([
  'ASGTotalCPUUtilization',
  'ASGTotalNetworkIn',
  'ASGTotalNetworkOut',
  'ALBTargetGroupRequestCount',
])

export type PredefinedLoadMetricType = z.infer<typeof PredefinedLoadMetricTypeSchema>

export const PredictiveScalingPredefinedLoadMetricSchema = z
  .object({
    PredefinedMetricType: z.intersection(
      PredefinedLoadMetricTypeSchema,
      z.any().meta({ description: 'The metric type.' }),
    ),
    ResourceLabel: z
      .intersection(
        XmlStringMaxLen1023Schema,
        z
          .any()
          .meta({
            description:
              '<p>A label that uniquely identifies a specific Application Load Balancer target group from which to determine the request count served by your Auto Scaling group. You can\'t specify a resource label unless the target group is attached to the Auto Scaling group.</p> <p>You create the resource label by appending the final portion of the load balancer ARN and the final portion of the target group ARN into a single value, separated by a forward slash (/). The format of the resource label is:</p> <p> <code>app/my-alb/778d41231b141a0f/targetgroup/my-alb-target-group/943f017f100becff</code>.</p> <p>Where:</p> <ul> <li> <p>app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt; is the final portion of the load balancer ARN</p> </li> <li> <p>targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt; is the final portion of the target group ARN.</p> </li> </ul> <p>To find the ARN for an Application Load Balancer, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operation. To find the ARN for the target group, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a load metric for a predictive scaling policy.</p> <p>When returned in the output of <code>DescribePolicies</code>, it indicates that a predictive scaling policy uses individually specified load and scaling metrics instead of a metric pair.</p>',
  })

export type PredictiveScalingPredefinedLoadMetric = z.infer<
  typeof PredictiveScalingPredefinedLoadMetricSchema
>

export const MetricStatSchema = z
  .object({
    Metric: z.intersection(
      MetricSchema,
      z
        .any()
        .meta({
          description:
            'The CloudWatch metric to return, including the metric name, namespace, and dimensions. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
        }),
    ),
    Stat: z.intersection(
      XmlStringMetricStatSchema,
      z
        .any()
        .meta({
          description:
            '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metrics for predictive scaling are <code>Average</code> and <code>Sum</code>.</p>',
        }),
    ),
    Unit: z
      .intersection(
        MetricUnitSchema,
        z
          .any()
          .meta({
            description:
              'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>This structure defines the CloudWatch metric to return, along with the statistic, period, and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
  })

export type MetricStat = z.infer<typeof MetricStatSchema>

export const MetricDataQuerySchema = z
  .object({
    Id: z.intersection(
      XmlStringMaxLen255Schema,
      z
        .any()
        .meta({
          description:
            "A short name that identifies the object's results in the response. This name must be unique among all <code>MetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
        }),
    ),
    Expression: z
      .intersection(
        XmlStringMaxLen1023Schema,
        z
          .any()
          .meta({
            description:
              '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
          }),
      )
      .exactOptional(),
    MetricStat: z
      .intersection(
        MetricStatSchema,
        z
          .any()
          .meta({
            description:
              '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
          }),
      )
      .exactOptional(),
    Label: z
      .intersection(
        XmlStringMetricLabelSchema,
        z
          .any()
          .meta({
            description:
              'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
          }),
      )
      .exactOptional(),
    ReturnData: z
      .intersection(
        ReturnDataSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.</p> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  })

export type MetricDataQuery = z.infer<typeof MetricDataQuerySchema>

export const MetricDataQueriesSchema = z.array(MetricDataQuerySchema)

export type MetricDataQueries = z.infer<typeof MetricDataQueriesSchema>

export const PredictiveScalingCustomizedScalingMetricSchema = z
  .object({
    MetricDataQueries: z.intersection(
      MetricDataQueriesSchema,
      z
        .any()
        .meta({
          description:
            'One or more metric data queries to provide the data points for a scaling metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
        }),
    ),
  })
  .meta({ description: 'Describes a custom scaling metric for a predictive scaling policy.' })

export type PredictiveScalingCustomizedScalingMetric = z.infer<
  typeof PredictiveScalingCustomizedScalingMetricSchema
>

export const PredictiveScalingCustomizedLoadMetricSchema = z
  .object({
    MetricDataQueries: z.intersection(
      MetricDataQueriesSchema,
      z
        .any()
        .meta({
          description:
            'One or more metric data queries to provide the data points for a load metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
        }),
    ),
  })
  .meta({ description: 'Describes a custom load metric for a predictive scaling policy.' })

export type PredictiveScalingCustomizedLoadMetric = z.infer<
  typeof PredictiveScalingCustomizedLoadMetricSchema
>

export const PredictiveScalingCustomizedCapacityMetricSchema = z
  .object({
    MetricDataQueries: z.intersection(
      MetricDataQueriesSchema,
      z
        .any()
        .meta({
          description:
            'One or more metric data queries to provide the data points for a capacity metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
        }),
    ),
  })
  .meta({ description: 'Describes a customized capacity metric for a predictive scaling policy.' })

export type PredictiveScalingCustomizedCapacityMetric = z.infer<
  typeof PredictiveScalingCustomizedCapacityMetricSchema
>

export const PredictiveScalingMetricSpecificationSchema = z
  .object({
    TargetValue: z.intersection(
      MetricScaleSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the target utilization.</p> <note> <p>Some metrics are based on a count instead of a percentage, such as the request count for an Application Load Balancer or the number of messages in an SQS queue. If the scaling policy specifies one of these metrics, specify the target utilization as the optimal average request or message count per instance during any one-minute interval. </p> </note>',
        }),
    ),
    PredefinedMetricPairSpecification: z
      .intersection(
        PredictiveScalingPredefinedMetricPairSchema,
        z
          .any()
          .meta({
            description:
              'The predefined metric pair specification from which Amazon EC2 Auto Scaling determines the appropriate scaling metric and load metric to use.',
          }),
      )
      .exactOptional(),
    PredefinedScalingMetricSpecification: z
      .intersection(
        PredictiveScalingPredefinedScalingMetricSchema,
        z.any().meta({ description: 'The predefined scaling metric specification.' }),
      )
      .exactOptional(),
    PredefinedLoadMetricSpecification: z
      .intersection(
        PredictiveScalingPredefinedLoadMetricSchema,
        z.any().meta({ description: 'The predefined load metric specification.' }),
      )
      .exactOptional(),
    CustomizedScalingMetricSpecification: z
      .intersection(
        PredictiveScalingCustomizedScalingMetricSchema,
        z.any().meta({ description: 'The customized scaling metric specification.' }),
      )
      .exactOptional(),
    CustomizedLoadMetricSpecification: z
      .intersection(
        PredictiveScalingCustomizedLoadMetricSchema,
        z.any().meta({ description: 'The customized load metric specification.' }),
      )
      .exactOptional(),
    CustomizedCapacityMetricSpecification: z
      .intersection(
        PredictiveScalingCustomizedCapacityMetricSchema,
        z.any().meta({ description: 'The customized capacity metric specification.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>This structure specifies the metrics and target utilization settings for a predictive scaling policy. </p> <p>You must specify either a metric pair, or a load metric and a scaling metric individually. Specifying a metric pair instead of individual metrics provides a simpler way to configure metrics for a scaling policy. You choose the metric pair, and the policy automatically knows the correct sum and average statistics to use for the load metric and the scaling metric.</p> <p>Example</p> <ul> <li> <p>You create a predictive scaling policy and specify <code>ALBRequestCount</code> as the value for the metric pair and <code>1000.0</code> as the target value. For this type of metric, you must provide the metric dimension for the corresponding target group, so you also provide a resource label for the Application Load Balancer target group that is attached to your Auto Scaling group.</p> </li> <li> <p>The number of requests the target group receives per minute provides the load metric, and the request count averaged between the members of the target group provides the scaling metric. In CloudWatch, this refers to the <code>RequestCount</code> and <code>RequestCountPerTarget</code> metrics, respectively.</p> </li> <li> <p>For optimal use of predictive scaling, you adhere to the best practice of using a dynamic scaling policy to automatically scale between the minimum capacity and maximum capacity in response to real-time changes in resource utilization.</p> </li> <li> <p>Amazon EC2 Auto Scaling consumes data points for the load metric over the last 14 days and creates an hourly load forecast for predictive scaling. (A minimum of 24 hours of data is required.)</p> </li> <li> <p>After creating the load forecast, Amazon EC2 Auto Scaling determines when to reduce or increase the capacity of your Auto Scaling group in each hour of the forecast period so that the average number of requests received by each instance is as close to 1000 requests per minute as possible at all times.</p> </li> </ul> <p>For information about using custom metrics with predictive scaling, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  })

export type PredictiveScalingMetricSpecification = z.infer<
  typeof PredictiveScalingMetricSpecificationSchema
>

export const PredictiveScalingMetricSpecificationsSchema = z.array(
  PredictiveScalingMetricSpecificationSchema,
)

export type PredictiveScalingMetricSpecifications = z.infer<
  typeof PredictiveScalingMetricSpecificationsSchema
>

export const PredictiveScalingModeSchema = z.enum(['ForecastAndScale', 'ForecastOnly'])

export type PredictiveScalingMode = z.infer<typeof PredictiveScalingModeSchema>

export const PredictiveScalingSchedulingBufferTimeSchema = z.int().min(0)

export type PredictiveScalingSchedulingBufferTime = z.infer<
  typeof PredictiveScalingSchedulingBufferTimeSchema
>

export const PredictiveScalingMaxCapacityBreachBehaviorSchema = z.enum([
  'HonorMaxCapacity',
  'IncreaseMaxCapacity',
])

export type PredictiveScalingMaxCapacityBreachBehavior = z.infer<
  typeof PredictiveScalingMaxCapacityBreachBehaviorSchema
>

export const PredictiveScalingMaxCapacityBufferSchema = z.int().min(0).max(100)

export type PredictiveScalingMaxCapacityBuffer = z.infer<
  typeof PredictiveScalingMaxCapacityBufferSchema
>

export const PredictiveScalingConfigurationSchema = z
  .object({
    MetricSpecifications: z.intersection(
      PredictiveScalingMetricSpecificationsSchema,
      z
        .any()
        .meta({
          description:
            '<p>This structure includes the metrics and target utilization to use for predictive scaling. </p> <p>This is an array, but we currently only support a single metric specification. That is, you can specify a target value and a single metric pair, or a target value and one scaling metric and one load metric.</p>',
        }),
    ),
    Mode: z
      .intersection(
        PredictiveScalingModeSchema,
        z
          .any()
          .meta({
            description:
              'The predictive scaling mode. Defaults to <code>ForecastOnly</code> if not specified.',
          }),
      )
      .exactOptional(),
    SchedulingBufferTime: z
      .intersection(
        PredictiveScalingSchedulingBufferTimeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The amount of time, in seconds, by which the instance launch time can be advanced. For example, the forecast says to add capacity at 10:00 AM, and you choose to pre-launch instances by 5 minutes. In that case, the instances will be launched at 9:55 AM. The intention is to give resources time to be provisioned. It can take a few minutes to launch an EC2 instance. The actual amount of time required depends on several factors, such as the size of the instance and whether there are startup scripts to complete. </p> <p>The value must be less than the forecast interval duration of 3600 seconds (60 minutes). Defaults to 300 seconds if not specified. </p>',
          }),
      )
      .exactOptional(),
    MaxCapacityBreachBehavior: z
      .intersection(
        PredictiveScalingMaxCapacityBreachBehaviorSchema,
        z
          .any()
          .meta({
            description:
              '<p>Defines the behavior that should be applied if the forecast capacity approaches or exceeds the maximum capacity of the Auto Scaling group. Defaults to <code>HonorMaxCapacity</code> if not specified.</p> <p>The following are possible values:</p> <ul> <li> <p> <code>HonorMaxCapacity</code> - Amazon EC2 Auto Scaling cannot scale out capacity higher than the maximum capacity. The maximum capacity is enforced as a hard limit. </p> </li> <li> <p> <code>IncreaseMaxCapacity</code> - Amazon EC2 Auto Scaling can scale out capacity higher than the maximum capacity when the forecast capacity is close to or exceeds the maximum capacity. The upper limit is determined by the forecasted capacity and the value for <code>MaxCapacityBuffer</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    MaxCapacityBuffer: z
      .intersection(
        PredictiveScalingMaxCapacityBufferSchema,
        z
          .any()
          .meta({
            description:
              '<p>The size of the capacity buffer to use when the forecast capacity is close to or exceeds the maximum capacity. The value is specified as a percentage relative to the forecast capacity. For example, if the buffer is 10, this means a 10 percent buffer, such that if the forecast capacity is 50, and the maximum capacity is 40, then the effective maximum capacity is 55.</p> <p>If set to 0, Amazon EC2 Auto Scaling may scale capacity higher than the maximum capacity to equal but not exceed forecast capacity. </p> <p>Required if the <code>MaxCapacityBreachBehavior</code> property is set to <code>IncreaseMaxCapacity</code>, and cannot be used otherwise.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a predictive scaling policy configuration to use with Amazon EC2 Auto Scaling.',
  })

export type PredictiveScalingConfiguration = z.infer<typeof PredictiveScalingConfigurationSchema>

export const ScalingPolicySchema = z
  .object({
    AutoScalingGroupName: z
      .intersection(
        XmlStringMaxLen255Schema,
        z.any().meta({ description: 'The name of the Auto Scaling group.' }),
      )
      .exactOptional(),
    PolicyName: z
      .intersection(
        XmlStringMaxLen255Schema,
        z.any().meta({ description: 'The name of the scaling policy.' }),
      )
      .exactOptional(),
    PolicyARN: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the policy.' }),
      )
      .exactOptional(),
    PolicyType: z
      .intersection(
        XmlStringMaxLen64Schema,
        z
          .any()
          .meta({
            description:
              '<p>One of the following policy types: </p> <ul> <li> <p> <code>TargetTrackingScaling</code> </p> </li> <li> <p> <code>StepScaling</code> </p> </li> <li> <p> <code>SimpleScaling</code> (default)</p> </li> <li> <p> <code>PredictiveScaling</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html">Target tracking scaling policies</a> and <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html">Step and simple scaling policies</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    AdjustmentType: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({
            description:
              'Specifies how the scaling adjustment is interpreted (for example, an absolute number or a percentage). The valid values are <code>ChangeInCapacity</code>, <code>ExactCapacity</code>, and <code>PercentChangeInCapacity</code>.',
          }),
      )
      .exactOptional(),
    MinAdjustmentStep: z
      .intersection(
        MinAdjustmentStepSchema,
        z
          .any()
          .meta({
            description:
              'Available for backward compatibility. Use <code>MinAdjustmentMagnitude</code> instead.',
          }),
      )
      .exactOptional(),
    MinAdjustmentMagnitude: z
      .intersection(
        MinAdjustmentMagnitudeSchema,
        z
          .any()
          .meta({
            description:
              'The minimum value to scale by when the adjustment type is <code>PercentChangeInCapacity</code>. ',
          }),
      )
      .exactOptional(),
    ScalingAdjustment: z
      .intersection(
        PolicyIncrementSchema,
        z
          .any()
          .meta({
            description:
              'The amount by which to scale, based on the specified adjustment type. A positive value adds to the current capacity while a negative number removes from the current capacity.',
          }),
      )
      .exactOptional(),
    Cooldown: z
      .intersection(
        CooldownSchema,
        z.any().meta({ description: "The duration of the policy's cooldown period, in seconds." }),
      )
      .exactOptional(),
    StepAdjustments: z
      .intersection(
        StepAdjustmentsSchema,
        z
          .any()
          .meta({
            description:
              'A set of adjustments that enable you to scale based on the size of the alarm breach.',
          }),
      )
      .exactOptional(),
    MetricAggregationType: z
      .intersection(
        XmlStringMaxLen32Schema,
        z
          .any()
          .meta({
            description:
              'The aggregation type for the CloudWatch metrics. The valid values are <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code>.',
          }),
      )
      .exactOptional(),
    EstimatedInstanceWarmup: z
      .intersection(
        EstimatedInstanceWarmupSchema,
        z
          .any()
          .meta({
            description:
              'The estimated time, in seconds, until a newly launched instance can contribute to the CloudWatch metrics.',
          }),
      )
      .exactOptional(),
    Alarms: z
      .intersection(
        AlarmsSchema,
        z.any().meta({ description: 'The CloudWatch alarms related to the policy.' }),
      )
      .exactOptional(),
    TargetTrackingConfiguration: z
      .intersection(
        TargetTrackingConfigurationSchema,
        z.any().meta({ description: 'A target tracking scaling policy.' }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        ScalingPolicyEnabledSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the policy is enabled (<code>true</code>) or disabled (<code>false</code>).',
          }),
      )
      .exactOptional(),
    PredictiveScalingConfiguration: z
      .intersection(
        PredictiveScalingConfigurationSchema,
        z.any().meta({ description: 'A predictive scaling policy.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a scaling policy.' })

export type ScalingPolicy = z.infer<typeof ScalingPolicySchema>

export const ScalingPoliciesSchema = z.array(ScalingPolicySchema)

export type ScalingPolicies = z.infer<typeof ScalingPoliciesSchema>

export const PoliciesTypeSchema = z
  .object({
    ScalingPolicies: z
      .intersection(ScalingPoliciesSchema, z.any().meta({ description: 'The scaling policies.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type PoliciesType = z.infer<typeof PoliciesTypeSchema>

export const ScalingActivityStatusCodeSchema = z.enum([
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
])

export type ScalingActivityStatusCode = z.infer<typeof ScalingActivityStatusCodeSchema>

export const ProgressSchema = z.int()

export type Progress = z.infer<typeof ProgressSchema>

export const AutoScalingGroupStateSchema = z.string().min(1).max(32)

export type AutoScalingGroupState = z.infer<typeof AutoScalingGroupStateSchema>

export const ActivitySchema = z
  .object({
    ActivityId: z.intersection(
      XmlStringSchema,
      z.any().meta({ description: 'The ID of the activity.' }),
    ),
    AutoScalingGroupName: z.intersection(
      XmlStringMaxLen255Schema,
      z.any().meta({ description: 'The name of the Auto Scaling group.' }),
    ),
    Description: z
      .intersection(
        XmlStringSchema,
        z.any().meta({ description: 'A friendly, more verbose description of the activity.' }),
      )
      .exactOptional(),
    Cause: z.intersection(
      XmlStringMaxLen1023Schema,
      z.any().meta({ description: 'The reason the activity began.' }),
    ),
    StartTime: z.intersection(
      TimestampTypeSchema,
      z.any().meta({ description: 'The start time of the activity.' }),
    ),
    EndTime: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The end time of the activity.' }),
      )
      .exactOptional(),
    StatusCode: z.intersection(
      ScalingActivityStatusCodeSchema,
      z.any().meta({ description: 'The current status of the activity.' }),
    ),
    StatusMessage: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({ description: 'A friendly, more verbose description of the activity status.' }),
      )
      .exactOptional(),
    Progress: z
      .intersection(
        ProgressSchema,
        z
          .any()
          .meta({
            description: 'A value between 0 and 100 that indicates the progress of the activity.',
          }),
      )
      .exactOptional(),
    Details: z
      .intersection(
        XmlStringSchema,
        z.any().meta({ description: 'The details about the activity.' }),
      )
      .exactOptional(),
    AutoScalingGroupState: z
      .intersection(
        AutoScalingGroupStateSchema,
        z
          .any()
          .meta({
            description:
              'The state of the Auto Scaling group, which is either <code>InService</code> or <code>Deleted</code>.',
          }),
      )
      .exactOptional(),
    AutoScalingGroupARN: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Auto Scaling group.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes scaling activity, which is a long-running process that represents a change to your Auto Scaling group, such as changing its size or replacing an instance.',
  })

export type Activity = z.infer<typeof ActivitySchema>

export const ActivitiesSchema = z.array(ActivitySchema)

export type Activities = z.infer<typeof ActivitiesSchema>

export const ActivitiesTypeSchema = z
  .object({
    Activities: z.intersection(
      ActivitiesSchema,
      z
        .any()
        .meta({
          description:
            'The scaling activities. Activities are sorted by start time. Activities still in progress are described first.',
        }),
    ),
    NextToken: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type ActivitiesType = z.infer<typeof ActivitiesTypeSchema>

export const ProcessTypeSchema = z
  .object({
    ProcessName: z.intersection(
      XmlStringMaxLen255Schema,
      z
        .any()
        .meta({
          description:
            '<p>One of the following processes:</p> <ul> <li> <p> <code>Launch</code> </p> </li> <li> <p> <code>Terminate</code> </p> </li> <li> <p> <code>AddToLoadBalancer</code> </p> </li> <li> <p> <code>AlarmNotification</code> </p> </li> <li> <p> <code>AZRebalance</code> </p> </li> <li> <p> <code>HealthCheck</code> </p> </li> <li> <p> <code>InstanceRefresh</code> </p> </li> <li> <p> <code>ReplaceUnhealthy</code> </p> </li> <li> <p> <code>ScheduledActions</code> </p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description:
      '<p>Describes a process type.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-suspend-resume-processes.html#process-types">Scaling processes</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  })

export type ProcessType = z.infer<typeof ProcessTypeSchema>

export const ProcessesSchema = z.array(ProcessTypeSchema)

export type Processes = z.infer<typeof ProcessesSchema>

export const ProcessesTypeSchema = z
  .object({
    Processes: z
      .intersection(
        ProcessesSchema,
        z.any().meta({ description: 'The names of the process types.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type ProcessesType = z.infer<typeof ProcessesTypeSchema>

export const ScheduledUpdateGroupActionSchema = z
  .object({
    AutoScalingGroupName: z
      .intersection(
        XmlStringMaxLen255Schema,
        z.any().meta({ description: 'The name of the Auto Scaling group.' }),
      )
      .exactOptional(),
    ScheduledActionName: z
      .intersection(
        XmlStringMaxLen255Schema,
        z.any().meta({ description: 'The name of the scheduled action.' }),
      )
      .exactOptional(),
    ScheduledActionARN: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the scheduled action.' }),
      )
      .exactOptional(),
    Time: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'This property is no longer used.' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TimestampTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time in UTC for this action to start. For example, <code>"2019-06-01T00:00:00Z"</code>. ',
          }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time in UTC for the recurring schedule to end. For example, <code>"2019-06-01T00:00:00Z"</code>. ',
          }),
      )
      .exactOptional(),
    Recurrence: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({
            description:
              '<p>The recurring schedule for the action, in Unix cron syntax format.</p> <p>When <code>StartTime</code> and <code>EndTime</code> are specified with <code>Recurrence</code>, they form the boundaries of when the recurring action starts and stops.</p>',
          }),
      )
      .exactOptional(),
    MinSize: z
      .intersection(
        AutoScalingGroupMinSizeSchema,
        z.any().meta({ description: 'The minimum size of the Auto Scaling group.' }),
      )
      .exactOptional(),
    MaxSize: z
      .intersection(
        AutoScalingGroupMaxSizeSchema,
        z.any().meta({ description: 'The maximum size of the Auto Scaling group.' }),
      )
      .exactOptional(),
    DesiredCapacity: z
      .intersection(
        AutoScalingGroupDesiredCapacitySchema,
        z
          .any()
          .meta({
            description:
              'The desired capacity is the initial capacity of the Auto Scaling group after the scheduled action runs and the capacity it attempts to maintain.',
          }),
      )
      .exactOptional(),
    TimeZone: z
      .intersection(
        XmlStringMaxLen255Schema,
        z.any().meta({ description: 'The time zone for the cron expression.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a scheduled scaling action.' })

export type ScheduledUpdateGroupAction = z.infer<typeof ScheduledUpdateGroupActionSchema>

export const ScheduledUpdateGroupActionsSchema = z.array(ScheduledUpdateGroupActionSchema)

export type ScheduledUpdateGroupActions = z.infer<typeof ScheduledUpdateGroupActionsSchema>

export const ScheduledActionsTypeSchema = z
  .object({
    ScheduledUpdateGroupActions: z
      .intersection(
        ScheduledUpdateGroupActionsSchema,
        z.any().meta({ description: 'The scheduled actions.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type ScheduledActionsType = z.infer<typeof ScheduledActionsTypeSchema>

export const TagsTypeSchema = z
  .object({
    Tags: z
      .intersection(TagDescriptionListSchema, z.any().meta({ description: 'One or more tags.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type TagsType = z.infer<typeof TagsTypeSchema>

export const DescribeTerminationPolicyTypesAnswerSchema = z
  .object({
    TerminationPolicyTypes: z
      .intersection(
        TerminationPoliciesSchema,
        z
          .any()
          .meta({
            description:
              'The termination policies supported by Amazon EC2 Auto Scaling: <code>OldestInstance</code>, <code>OldestLaunchConfiguration</code>, <code>NewestInstance</code>, <code>ClosestToNextInstanceHour</code>, <code>Default</code>, <code>OldestLaunchTemplate</code>, and <code>AllocationStrategy</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        TerminationPolicyTypes: [
          'ClosestToNextInstanceHour',
          'Default',
          'NewestInstance',
          'OldestInstance',
          'OldestLaunchConfiguration',
        ],
      },
    ],
  })

export type DescribeTerminationPolicyTypesAnswer = z.infer<
  typeof DescribeTerminationPolicyTypesAnswerSchema
>

export const TrafficSourceStateSchema = z
  .object({
    TrafficSource: z
      .intersection(
        XmlStringMaxLen511Schema,
        z
          .any()
          .meta({
            description:
              'This is replaced by <code>Identifier</code>.TrafficSource has been replaced by Identifier',
            deprecated: true,
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({
            description:
              '<p>Describes the current state of a traffic source.</p> <p>The state values are as follows:</p> <ul> <li> <p> <code>Adding</code> - The Auto Scaling instances are being registered with the load balancer or target group.</p> </li> <li> <p> <code>Added</code> - All Auto Scaling instances are registered with the load balancer or target group.</p> </li> <li> <p> <code>InService</code> - For an Elastic Load Balancing load balancer or target group, at least one Auto Scaling instance passed an <code>ELB</code> health check. For VPC Lattice, at least one Auto Scaling instance passed an <code>VPC_LATTICE</code> health check.</p> </li> <li> <p> <code>Removing</code> - The Auto Scaling instances are being deregistered from the load balancer or target group. If connection draining (deregistration delay) is enabled, Elastic Load Balancing or VPC Lattice waits for in-flight requests to complete before deregistering the instances.</p> </li> <li> <p> <code>Removed</code> - All Auto Scaling instances are deregistered from the load balancer or target group.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Identifier: z
      .intersection(
        XmlStringMaxLen511Schema,
        z.any().meta({ description: 'The unique identifier of the traffic source.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        XmlStringMaxLen511Schema,
        z
          .any()
          .meta({
            description:
              '<p>Provides additional context for the value of <code>Identifier</code>.</p> <p>The following lists the valid values:</p> <ul> <li> <p> <code>elb</code> if <code>Identifier</code> is the name of a Classic Load Balancer.</p> </li> <li> <p> <code>elbv2</code> if <code>Identifier</code> is the ARN of an Application Load Balancer, Gateway Load Balancer, or Network Load Balancer target group.</p> </li> <li> <p> <code>vpc-lattice</code> if <code>Identifier</code> is the ARN of a VPC Lattice target group.</p> </li> </ul> <p>Required if the identifier is the name of a Classic Load Balancer.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the state of a traffic source.' })

export type TrafficSourceState = z.infer<typeof TrafficSourceStateSchema>

export const TrafficSourceStatesSchema = z.array(TrafficSourceStateSchema)

export type TrafficSourceStates = z.infer<typeof TrafficSourceStatesSchema>

export const DescribeTrafficSourcesResponseSchema = z
  .object({
    TrafficSources: z
      .intersection(
        TrafficSourceStatesSchema,
        z.any().meta({ description: 'Information about the traffic sources.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        XmlStringSchema,
        z
          .any()
          .meta({
            description:
              'This string indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        NextToken: '',
        TrafficSources: [
          {
            Identifier:
              'arn:aws:vpc-lattice:us-west-2:123456789012:targetgroup/tg-0e2f2665eEXAMPLE',
            State: 'InService',
            Type: 'vpc-lattice',
          },
        ],
      },
    ],
  })

export type DescribeTrafficSourcesResponse = z.infer<typeof DescribeTrafficSourcesResponseSchema>

export const DescribeWarmPoolAnswerSchema = z.object({
  WarmPoolConfiguration: z
    .intersection(
      WarmPoolConfigurationSchema,
      z.any().meta({ description: 'The warm pool configuration details. ' }),
    )
    .exactOptional(),
  Instances: z
    .intersection(
      InstancesSchema,
      z.any().meta({ description: 'The instances that are currently in the warm pool.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      XmlStringSchema,
      z
        .any()
        .meta({
          description:
            'This string indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
        }),
    )
    .exactOptional(),
})

export type DescribeWarmPoolAnswer = z.infer<typeof DescribeWarmPoolAnswerSchema>

export const DetachInstancesAnswerSchema = z
  .object({
    Activities: z
      .intersection(
        ActivitiesSchema,
        z
          .any()
          .meta({
            description:
              'The activities related to detaching the instances from the Auto Scaling group.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type DetachInstancesAnswer = z.infer<typeof DetachInstancesAnswerSchema>

export const DetachLoadBalancerTargetGroupsResultTypeSchema = z.object({})

export type DetachLoadBalancerTargetGroupsResultType = z.infer<
  typeof DetachLoadBalancerTargetGroupsResultTypeSchema
>

export const DetachLoadBalancersResultTypeSchema = z.object({})

export type DetachLoadBalancersResultType = z.infer<typeof DetachLoadBalancersResultTypeSchema>

export const DetachTrafficSourcesResultTypeSchema = z.object({}).meta({ examples: [{}] })

export type DetachTrafficSourcesResultType = z.infer<typeof DetachTrafficSourcesResultTypeSchema>

export const EnterStandbyAnswerSchema = z
  .object({
    Activities: z
      .intersection(
        ActivitiesSchema,
        z
          .any()
          .meta({
            description:
              'The activities related to moving instances into <code>Standby</code> mode.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type EnterStandbyAnswer = z.infer<typeof EnterStandbyAnswerSchema>

export const ExitStandbyAnswerSchema = z
  .object({
    Activities: z
      .intersection(
        ActivitiesSchema,
        z
          .any()
          .meta({
            description:
              'The activities related to moving instances out of <code>Standby</code> mode.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type ExitStandbyAnswer = z.infer<typeof ExitStandbyAnswerSchema>

export const PredictiveScalingForecastTimestampsSchema = z.array(TimestampTypeSchema)

export type PredictiveScalingForecastTimestamps = z.infer<
  typeof PredictiveScalingForecastTimestampsSchema
>

export const PredictiveScalingForecastValuesSchema = z.array(MetricScaleSchema)

export type PredictiveScalingForecastValues = z.infer<typeof PredictiveScalingForecastValuesSchema>

export const LoadForecastSchema = z
  .object({
    Timestamps: z.intersection(
      PredictiveScalingForecastTimestampsSchema,
      z.any().meta({ description: 'The timestamps for the data points, in UTC format.' }),
    ),
    Values: z.intersection(
      PredictiveScalingForecastValuesSchema,
      z.any().meta({ description: 'The values of the data points.' }),
    ),
    MetricSpecification: z.intersection(
      PredictiveScalingMetricSpecificationSchema,
      z.any().meta({ description: 'The metric specification for the load forecast.' }),
    ),
  })
  .meta({
    description:
      'A <code>GetPredictiveScalingForecast</code> call returns the load forecast for a predictive scaling policy. This structure includes the data points for that load forecast, along with the timestamps of those data points and the metric specification. ',
  })

export type LoadForecast = z.infer<typeof LoadForecastSchema>

export const LoadForecastsSchema = z.array(LoadForecastSchema)

export type LoadForecasts = z.infer<typeof LoadForecastsSchema>

export const CapacityForecastSchema = z
  .object({
    Timestamps: z.intersection(
      PredictiveScalingForecastTimestampsSchema,
      z.any().meta({ description: 'The timestamps for the data points, in UTC format.' }),
    ),
    Values: z.intersection(
      PredictiveScalingForecastValuesSchema,
      z.any().meta({ description: 'The values of the data points.' }),
    ),
  })
  .meta({
    description:
      'A <code>GetPredictiveScalingForecast</code> call returns the capacity forecast for a predictive scaling policy. This structure includes the data points for that capacity forecast, along with the timestamps of those data points. ',
  })

export type CapacityForecast = z.infer<typeof CapacityForecastSchema>

export const GetPredictiveScalingForecastAnswerSchema = z.object({
  LoadForecast: z.intersection(
    LoadForecastsSchema,
    z.any().meta({ description: 'The load forecast.' }),
  ),
  CapacityForecast: z.intersection(
    CapacityForecastSchema,
    z.any().meta({ description: 'The capacity forecast.' }),
  ),
  UpdateTime: z.intersection(
    TimestampTypeSchema,
    z.any().meta({ description: 'The time the forecast was made.' }),
  ),
})

export type GetPredictiveScalingForecastAnswer = z.infer<
  typeof GetPredictiveScalingForecastAnswerSchema
>

export const PutLifecycleHookAnswerSchema = z.object({})

export type PutLifecycleHookAnswer = z.infer<typeof PutLifecycleHookAnswerSchema>

export const PolicyARNTypeSchema = z
  .object({
    PolicyARN: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the policy.' }),
      )
      .exactOptional(),
    Alarms: z
      .intersection(
        AlarmsSchema,
        z
          .any()
          .meta({
            description: 'The CloudWatch alarms created for the target tracking scaling policy.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the output of PutScalingPolicy.',
    examples: [
      {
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
    ],
  })

export type PolicyARNType = z.infer<typeof PolicyARNTypeSchema>

export const PutWarmPoolAnswerSchema = z.object({})

export type PutWarmPoolAnswer = z.infer<typeof PutWarmPoolAnswerSchema>

export const RecordLifecycleActionHeartbeatAnswerSchema = z.object({})

export type RecordLifecycleActionHeartbeatAnswer = z.infer<
  typeof RecordLifecycleActionHeartbeatAnswerSchema
>

export const RollbackInstanceRefreshAnswerSchema = z.object({
  InstanceRefreshId: z
    .intersection(
      XmlStringMaxLen255Schema,
      z
        .any()
        .meta({
          description:
            'The instance refresh ID associated with the request. This is the unique ID assigned to the instance refresh when it was started.',
        }),
    )
    .exactOptional(),
})

export type RollbackInstanceRefreshAnswer = z.infer<typeof RollbackInstanceRefreshAnswerSchema>

export const IrreversibleInstanceRefreshFaultSchema = z.any()

export type IrreversibleInstanceRefreshFault = z.infer<
  typeof IrreversibleInstanceRefreshFaultSchema
>

export const SetInstanceProtectionAnswerSchema = z.object({})

export type SetInstanceProtectionAnswer = z.infer<typeof SetInstanceProtectionAnswerSchema>

export const StartInstanceRefreshAnswerSchema = z
  .object({
    InstanceRefreshId: z
      .intersection(
        XmlStringMaxLen255Schema,
        z
          .any()
          .meta({ description: 'A unique ID for tracking the progress of the instance refresh.' }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ InstanceRefreshId: '08b91cf7-8fa6-48af-b6a6-d227f40f1b9b' }] })

export type StartInstanceRefreshAnswer = z.infer<typeof StartInstanceRefreshAnswerSchema>

export const InstanceRefreshInProgressFaultSchema = z.any()

export type InstanceRefreshInProgressFault = z.infer<typeof InstanceRefreshInProgressFaultSchema>

export const ActivityTypeSchema = z.object({
  Activity: z
    .intersection(ActivitySchema, z.any().meta({ description: 'A scaling activity.' }))
    .exactOptional(),
})

export type ActivityType = z.infer<typeof ActivityTypeSchema>

export const ActivityIdsSchema = z.array(XmlStringSchema)

export type ActivityIds = z.infer<typeof ActivityIdsSchema>

export const InstanceIdsSchema = z.array(XmlStringMaxLen19Schema)

export type InstanceIds = z.infer<typeof InstanceIdsSchema>

export const AttachInstancesQuerySchema = z.object({
  InstanceIds: z
    .intersection(
      InstanceIdsSchema,
      z
        .any()
        .meta({ description: 'The IDs of the instances. You can specify up to 20 instances.' }),
    )
    .exactOptional(),
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
})

export type AttachInstancesQuery = z.infer<typeof AttachInstancesQuerySchema>

export const AttachLoadBalancerTargetGroupsTypeSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  TargetGroupARNs: z.intersection(
    TargetGroupARNsSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Names (ARNs) of the target groups. You can specify up to 10 target groups. To get the ARN of a target group, use the Elastic Load Balancing <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.',
      }),
  ),
})

export type AttachLoadBalancerTargetGroupsType = z.infer<
  typeof AttachLoadBalancerTargetGroupsTypeSchema
>

export const AttachLoadBalancersTypeSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  LoadBalancerNames: z.intersection(
    LoadBalancerNamesSchema,
    z
      .any()
      .meta({
        description: 'The names of the load balancers. You can specify up to 10 load balancers.',
      }),
  ),
})

export type AttachLoadBalancersType = z.infer<typeof AttachLoadBalancersTypeSchema>

export const AttachTrafficSourcesTypeSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  TrafficSources: z.intersection(
    TrafficSourcesSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifiers of one or more traffic sources. You can specify up to 10 traffic sources.',
      }),
  ),
})

export type AttachTrafficSourcesType = z.infer<typeof AttachTrafficSourcesTypeSchema>

export const AutoScalingGroupNamesSchema = z.array(XmlStringMaxLen255Schema)

export type AutoScalingGroupNames = z.infer<typeof AutoScalingGroupNamesSchema>

export const MaxRecordsSchema = z.int()

export type MaxRecords = z.infer<typeof MaxRecordsSchema>

export const FiltersSchema = z.array(FilterSchema)

export type Filters = z.infer<typeof FiltersSchema>

export const AutoScalingGroupNamesTypeSchema = z.object({
  AutoScalingGroupNames: z
    .intersection(
      AutoScalingGroupNamesSchema,
      z
        .any()
        .meta({
          description:
            '<p>The names of the Auto Scaling groups. By default, you can only specify up to 50 names. You can optionally increase this limit using the <code>MaxRecords</code> property.</p> <p>If you omit this property, all Auto Scaling groups are described.</p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      XmlStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      MaxRecordsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({ description: 'One or more filters to limit the results based on specific tags. ' }),
    )
    .exactOptional(),
})

export type AutoScalingGroupNamesType = z.infer<typeof AutoScalingGroupNamesTypeSchema>

export const ScheduledActionNamesSchema = z.array(XmlStringMaxLen255Schema)

export type ScheduledActionNames = z.infer<typeof ScheduledActionNamesSchema>

export const BatchDeleteScheduledActionTypeSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  ScheduledActionNames: z.intersection(
    ScheduledActionNamesSchema,
    z
      .any()
      .meta({
        description:
          'The names of the scheduled actions to delete. The maximum number allowed is 50. ',
      }),
  ),
})

export type BatchDeleteScheduledActionType = z.infer<typeof BatchDeleteScheduledActionTypeSchema>

export const ScheduledUpdateGroupActionRequestsSchema = z.array(
  ScheduledUpdateGroupActionRequestSchema,
)

export type ScheduledUpdateGroupActionRequests = z.infer<
  typeof ScheduledUpdateGroupActionRequestsSchema
>

export const BatchPutScheduledUpdateGroupActionTypeSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  ScheduledUpdateGroupActions: z.intersection(
    ScheduledUpdateGroupActionRequestsSchema,
    z
      .any()
      .meta({ description: 'One or more scheduled actions. The maximum number allowed is 50.' }),
  ),
})

export type BatchPutScheduledUpdateGroupActionType = z.infer<
  typeof BatchPutScheduledUpdateGroupActionTypeSchema
>

export const CancelInstanceRefreshTypeSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
})

export type CancelInstanceRefreshType = z.infer<typeof CancelInstanceRefreshTypeSchema>

export const LifecycleActionTokenSchema = z.string().length(36)

export type LifecycleActionToken = z.infer<typeof LifecycleActionTokenSchema>

export const CompleteLifecycleActionTypeSchema = z.object({
  LifecycleHookName: z.intersection(
    AsciiStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the lifecycle hook.' }),
  ),
  AutoScalingGroupName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  LifecycleActionToken: z
    .intersection(
      LifecycleActionTokenSchema,
      z
        .any()
        .meta({
          description:
            'A universally unique identifier (UUID) that identifies a specific lifecycle action associated with an instance. Amazon EC2 Auto Scaling sends this token to the notification target you specified when you created the lifecycle hook.',
        }),
    )
    .exactOptional(),
  LifecycleActionResult: z.intersection(
    LifecycleActionResultSchema,
    z
      .any()
      .meta({
        description:
          'The action for the group to take. You can specify either <code>CONTINUE</code> or <code>ABANDON</code>.',
      }),
  ),
  InstanceId: z
    .intersection(XmlStringMaxLen19Schema, z.any().meta({ description: 'The ID of the instance.' }))
    .exactOptional(),
})

export type CompleteLifecycleActionType = z.infer<typeof CompleteLifecycleActionTypeSchema>

export const LifecycleHookSpecificationsSchema = z.array(LifecycleHookSpecificationSchema)

export type LifecycleHookSpecifications = z.infer<typeof LifecycleHookSpecificationsSchema>

export const TagsSchema = z.array(TagSchema)

export type Tags = z.infer<typeof TagsSchema>

export const CreateAutoScalingGroupTypeSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the Auto Scaling group. This name must be unique per Region per account.</p> <p>The name can contain any ASCII character 33 to 126 including most punctuation characters, digits, and upper and lowercased letters.</p> <note> <p>You cannot use a colon (:) in the name.</p> </note>',
      }),
  ),
  LaunchConfigurationName: z
    .intersection(
      XmlStringMaxLen255Schema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the launch configuration to use to launch instances. </p> <p>Conditional: You must specify either a launch template (<code>LaunchTemplate</code> or <code>MixedInstancesPolicy</code>) or a launch configuration (<code>LaunchConfigurationName</code> or <code>InstanceId</code>).</p>',
        }),
    )
    .exactOptional(),
  LaunchTemplate: z
    .intersection(
      LaunchTemplateSpecificationSchema,
      z
        .any()
        .meta({
          description:
            '<p>Information used to specify the launch template and version to use to launch instances. </p> <p>Conditional: You must specify either a launch template (<code>LaunchTemplate</code> or <code>MixedInstancesPolicy</code>) or a launch configuration (<code>LaunchConfigurationName</code> or <code>InstanceId</code>).</p> <note> <p>The launch template that is specified must be configured for use with an Auto Scaling group. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-template.html">Creating a launch template for an Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> </note>',
        }),
    )
    .exactOptional(),
  MixedInstancesPolicy: z
    .intersection(
      MixedInstancesPolicySchema,
      z
        .any()
        .meta({
          description:
            'The mixed instances policy. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
    )
    .exactOptional(),
  InstanceId: z
    .intersection(
      XmlStringMaxLen19Schema,
      z
        .any()
        .meta({
          description:
            'The ID of the instance used to base the launch configuration on. If specified, Amazon EC2 Auto Scaling uses the configuration values from the specified instance to create a new launch configuration. To get the instance ID, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeInstances.html">DescribeInstances</a> API operation. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-from-instance.html">Creating an Auto Scaling group using an EC2 instance</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
    )
    .exactOptional(),
  MinSize: z.intersection(
    AutoScalingGroupMinSizeSchema,
    z.any().meta({ description: 'The minimum size of the group.' }),
  ),
  MaxSize: z.intersection(
    AutoScalingGroupMaxSizeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The maximum size of the group.</p> <note> <p>With a mixed instances policy that uses instance weighting, Amazon EC2 Auto Scaling may need to go above <code>MaxSize</code> to meet your capacity requirements. In this event, Amazon EC2 Auto Scaling will never go above <code>MaxSize</code> by more than your largest instance weight (weights that define how many units each instance contributes to the desired capacity of the group).</p> </note>',
      }),
  ),
  DesiredCapacity: z
    .intersection(
      AutoScalingGroupDesiredCapacitySchema,
      z
        .any()
        .meta({
          description:
            'The desired capacity is the initial capacity of the Auto Scaling group at the time of its creation and the capacity it attempts to maintain. It can scale beyond this capacity if you configure auto scaling. This number must be greater than or equal to the minimum size of the group and less than or equal to the maximum size of the group. If you do not specify a desired capacity, the default is the minimum size of the group.',
        }),
    )
    .exactOptional(),
  DefaultCooldown: z
    .intersection(
      CooldownSchema,
      z
        .any()
        .meta({
          description:
            '<p> <i>Only needed if you use simple scaling policies.</i> </p> <p>The amount of time, in seconds, between one scaling activity ending and another one starting due to simple scaling policies. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/Cooldown.html">Scaling cooldowns for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Default: <code>300</code> seconds</p>',
        }),
    )
    .exactOptional(),
  AvailabilityZones: z
    .intersection(
      AvailabilityZonesSchema,
      z
        .any()
        .meta({
          description:
            'A list of Availability Zones where instances in the Auto Scaling group can be created. Used for launching into the default VPC subnet in each Availability Zone when not using the <code>VPCZoneIdentifier</code> property, or for attaching a network interface when an existing network interface ID is specified in a launch template.',
        }),
    )
    .exactOptional(),
  LoadBalancerNames: z
    .intersection(
      LoadBalancerNamesSchema,
      z
        .any()
        .meta({
          description:
            'A list of Classic Load Balancers associated with this Auto Scaling group. For Application Load Balancers, Network Load Balancers, and Gateway Load Balancers, specify the <code>TargetGroupARNs</code> property instead.',
        }),
    )
    .exactOptional(),
  TargetGroupARNs: z
    .intersection(
      TargetGroupARNsSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Names (ARN) of the Elastic Load Balancing target groups to associate with the Auto Scaling group. Instances are registered as targets with the target groups. The target groups receive incoming traffic and route requests to one or more registered targets. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/autoscaling-load-balancer.html">Use Elastic Load Balancing to distribute traffic across the instances in your Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
    )
    .exactOptional(),
  HealthCheckType: z
    .intersection(
      XmlStringMaxLen32Schema,
      z
        .any()
        .meta({
          description:
            '<p>A comma-separated value string of one or more health check types.</p> <p>The valid values are <code>EC2</code>, <code>ELB</code>, and <code>VPC_LATTICE</code>. <code>EC2</code> is the default health check and cannot be disabled. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/healthcheck.html">Health checks for Auto Scaling instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Only specify <code>EC2</code> if you must clear a value that was previously set.</p>',
        }),
    )
    .exactOptional(),
  HealthCheckGracePeriod: z
    .intersection(
      HealthCheckGracePeriodSchema,
      z
        .any()
        .meta({
          description:
            '<p>The amount of time, in seconds, that Amazon EC2 Auto Scaling waits before checking the health status of an EC2 instance that has come into service and marking it unhealthy due to a failed health check. This is useful if your instances do not immediately pass their health checks after they enter the <code>InService</code> state. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-check-grace-period.html">Set the health check grace period for an Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Default: <code>0</code> seconds</p>',
        }),
    )
    .exactOptional(),
  PlacementGroup: z
    .intersection(
      XmlStringMaxLen255Schema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the placement group into which to launch your instances. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html">Placement groups</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <note> <p>A <i>cluster</i> placement group is a logical grouping of instances within a single Availability Zone. You cannot specify multiple Availability Zones and a cluster placement group. </p> </note>',
        }),
    )
    .exactOptional(),
  VPCZoneIdentifier: z
    .intersection(
      XmlStringMaxLen2047Schema,
      z
        .any()
        .meta({
          description:
            'A comma-separated list of subnet IDs for a virtual private cloud (VPC) where instances in the Auto Scaling group can be created. If you specify <code>VPCZoneIdentifier</code> with <code>AvailabilityZones</code>, the subnets that you specify must reside in those Availability Zones.',
        }),
    )
    .exactOptional(),
  TerminationPolicies: z
    .intersection(
      TerminationPoliciesSchema,
      z
        .any()
        .meta({
          description:
            '<p>A policy or a list of policies that are used to select the instance to terminate. These policies are executed in the order that you list them. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html">Work with Amazon EC2 Auto Scaling termination policies</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Valid values: <code>Default</code> | <code>AllocationStrategy</code> | <code>ClosestToNextInstanceHour</code> | <code>NewestInstance</code> | <code>OldestInstance</code> | <code>OldestLaunchConfiguration</code> | <code>OldestLaunchTemplate</code> | <code>arn:aws:lambda:region:account-id:function:my-function:my-alias</code> </p>',
        }),
    )
    .exactOptional(),
  NewInstancesProtectedFromScaleIn: z
    .intersection(
      InstanceProtectedSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether newly launched instances are protected from termination by Amazon EC2 Auto Scaling when scaling in. For more information about preventing instances from terminating on scale in, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-instance-protection.html">Using instance scale-in protection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
    )
    .exactOptional(),
  CapacityRebalance: z
    .intersection(
      CapacityRebalanceEnabledSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether Capacity Rebalancing is enabled. Otherwise, Capacity Rebalancing is disabled. When you turn on Capacity Rebalancing, Amazon EC2 Auto Scaling attempts to launch a Spot Instance whenever Amazon EC2 notifies that a Spot Instance is at an elevated risk of interruption. After launching a new instance, it then terminates an old instance. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-capacity-rebalancing.html">Use Capacity Rebalancing to handle Amazon EC2 Spot Interruptions</a> in the in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
    )
    .exactOptional(),
  LifecycleHookSpecificationList: z
    .intersection(
      LifecycleHookSpecificationsSchema,
      z
        .any()
        .meta({
          description:
            'One or more lifecycle hooks to add to the Auto Scaling group before instances are launched.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'One or more tags. You can tag your Auto Scaling group and propagate the tags to the Amazon EC2 instances it launches. Tags are not propagated to Amazon EBS volumes. To add tags to Amazon EBS volumes, specify the tags in a launch template but use caution. If the launch template specifies an instance tag with a key that is also specified for the Auto Scaling group, Amazon EC2 Auto Scaling overrides the value of that instance tag with the value specified by the Auto Scaling group. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-tagging.html">Tag Auto Scaling groups and instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
    )
    .exactOptional(),
  ServiceLinkedRoleARN: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the service-linked role that the Auto Scaling group uses to call other Amazon Web Services service on your behalf. By default, Amazon EC2 Auto Scaling uses a service-linked role named <code>AWSServiceRoleForAutoScaling</code>, which it creates if it does not exist. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/autoscaling-service-linked-role.html">Service-linked roles</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
    )
    .exactOptional(),
  MaxInstanceLifetime: z
    .intersection(
      MaxInstanceLifetimeSchema,
      z
        .any()
        .meta({
          description:
            'The maximum amount of time, in seconds, that an instance can be in service. The default is null. If specified, the value must be either 0 or a number equal to or greater than 86,400 seconds (1 day). For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-max-instance-lifetime.html">Replacing Auto Scaling instances based on maximum instance lifetime</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
    )
    .exactOptional(),
  Context: z
    .intersection(ContextSchema, z.any().meta({ description: 'Reserved.' }))
    .exactOptional(),
  DesiredCapacityType: z
    .intersection(
      XmlStringMaxLen255Schema,
      z
        .any()
        .meta({
          description:
            '<p>The unit of measurement for the value specified for desired capacity. Amazon EC2 Auto Scaling supports <code>DesiredCapacityType</code> for attribute-based instance type selection only. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-instance-type-requirements.html">Creating an Auto Scaling group using attribute-based instance type selection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>By default, Amazon EC2 Auto Scaling specifies <code>units</code>, which translates into number of instances.</p> <p>Valid values: <code>units</code> | <code>vcpu</code> | <code>memory-mib</code> </p>',
        }),
    )
    .exactOptional(),
  DefaultInstanceWarmup: z
    .intersection(
      DefaultInstanceWarmupSchema,
      z
        .any()
        .meta({
          description:
            '<p>The amount of time, in seconds, until a new instance is considered to have finished initializing and resource consumption to become stable after it enters the <code>InService</code> state. </p> <p>During an instance refresh, Amazon EC2 Auto Scaling waits for the warm-up period after it replaces an instance before it moves on to replacing the next instance. Amazon EC2 Auto Scaling also waits for the warm-up period before aggregating the metrics for new instances with existing instances in the Amazon CloudWatch metrics that are used for scaling, resulting in more reliable usage data. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-default-instance-warmup.html">Set the default instance warmup for an Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <important> <p>To manage various warm-up settings at the group level, we recommend that you set the default instance warmup, <i>even if it is set to 0 seconds</i>. To remove a value that you previously set, include the property but specify <code>-1</code> for the value. However, we strongly recommend keeping the default instance warmup enabled by specifying a value of <code>0</code> or other nominal value.</p> </important> <p>Default: None </p>',
        }),
    )
    .exactOptional(),
  TrafficSources: z
    .intersection(
      TrafficSourcesSchema,
      z
        .any()
        .meta({
          description:
            'The list of traffic sources to attach to this Auto Scaling group. You can use any of the following as traffic sources for an Auto Scaling group: Classic Load Balancer, Application Load Balancer, Gateway Load Balancer, Network Load Balancer, and VPC Lattice.',
        }),
    )
    .exactOptional(),
})

export type CreateAutoScalingGroupType = z.infer<typeof CreateAutoScalingGroupTypeSchema>

export const CreateLaunchConfigurationTypeSchema = z.object({
  LaunchConfigurationName: z.intersection(
    XmlStringMaxLen255Schema,
    z
      .any()
      .meta({
        description:
          'The name of the launch configuration. This name must be unique per Region per account.',
      }),
  ),
  ImageId: z
    .intersection(
      XmlStringMaxLen255Schema,
      z
        .any()
        .meta({
          description:
            '<p>The ID of the Amazon Machine Image (AMI) that was assigned during registration. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/finding-an-ami.html">Finding a Linux AMI</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>If you specify <code>InstanceId</code>, an <code>ImageId</code> is not required.</p>',
        }),
    )
    .exactOptional(),
  KeyName: z
    .intersection(
      XmlStringMaxLen255Schema,
      z
        .any()
        .meta({
          description:
            'The name of the key pair. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">Amazon EC2 key pairs and Linux instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
        }),
    )
    .exactOptional(),
  SecurityGroups: z
    .intersection(
      SecurityGroupsSchema,
      z
        .any()
        .meta({
          description:
            'A list that contains the security group IDs to assign to the instances in the Auto Scaling group. For more information, see <a href="https://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/VPC_SecurityGroups.html">Control traffic to resources using security groups</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
        }),
    )
    .exactOptional(),
  ClassicLinkVPCId: z
    .intersection(
      XmlStringMaxLen255Schema,
      z.any().meta({ description: 'Available for backward compatibility.' }),
    )
    .exactOptional(),
  ClassicLinkVPCSecurityGroups: z
    .intersection(
      ClassicLinkVPCSecurityGroupsSchema,
      z.any().meta({ description: 'Available for backward compatibility.' }),
    )
    .exactOptional(),
  UserData: z
    .intersection(
      XmlStringUserDataSchema,
      z
        .any()
        .meta({
          description:
            'The user data to make available to the launched EC2 instances. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html">Instance metadata and user data</a> (Linux) and <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-instance-metadata.html">Instance metadata and user data</a> (Windows). If you are using a command line tool, base64-encoding is performed for you, and you can load the text from a file. Otherwise, you must provide base64-encoded text. User data is limited to 16 KB.',
        }),
    )
    .exactOptional(),
  InstanceId: z
    .intersection(
      XmlStringMaxLen19Schema,
      z
        .any()
        .meta({
          description:
            '<p>The ID of the instance to use to create the launch configuration. The new launch configuration derives attributes from the instance, except for the block device mapping.</p> <p>To create a launch configuration with a block device mapping or override any other instance attributes, specify them as part of the same request.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-lc-with-instanceID.html">Creating a launch configuration using an EC2 instance</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  InstanceType: z
    .intersection(
      XmlStringMaxLen255Schema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the instance type of the EC2 instance. For information about available instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#AvailableInstanceTypes">Available instance types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>If you specify <code>InstanceId</code>, an <code>InstanceType</code> is not required.</p>',
        }),
    )
    .exactOptional(),
  KernelId: z
    .intersection(
      XmlStringMaxLen255Schema,
      z
        .any()
        .meta({
          description:
            '<p>The ID of the kernel associated with the AMI.</p> <note> <p>We recommend that you use PV-GRUB instead of kernels and RAM disks. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/UserProvidedKernels.html">User provided kernels</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
        }),
    )
    .exactOptional(),
  RamdiskId: z
    .intersection(
      XmlStringMaxLen255Schema,
      z
        .any()
        .meta({
          description:
            '<p>The ID of the RAM disk to select.</p> <note> <p>We recommend that you use PV-GRUB instead of kernels and RAM disks. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/UserProvidedKernels.html">User provided kernels</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
        }),
    )
    .exactOptional(),
  BlockDeviceMappings: z
    .intersection(
      BlockDeviceMappingsSchema,
      z
        .any()
        .meta({
          description:
            'The block device mapping entries that define the block devices to attach to the instances at launch. By default, the block devices specified in the block device mapping for the AMI are used. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/block-device-mapping-concepts.html">Block device mappings</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
        }),
    )
    .exactOptional(),
  InstanceMonitoring: z
    .intersection(
      InstanceMonitoringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Controls whether instances in this group are launched with detailed (<code>true</code>) or basic (<code>false</code>) monitoring.</p> <p>The default value is <code>true</code> (enabled).</p> <important> <p>When detailed monitoring is enabled, Amazon CloudWatch generates metrics every minute and your account is charged a fee. When you disable detailed monitoring, CloudWatch generates metrics every 5 minutes. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/latest/userguide/enable-as-instance-metrics.html">Configure Monitoring for Auto Scaling Instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> </important>',
        }),
    )
    .exactOptional(),
  SpotPrice: z
    .intersection(
      SpotPriceSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum hourly price to be paid for any Spot Instance launched to fulfill the request. Spot Instances are launched when the price you specify exceeds the current Spot price. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/launch-template-spot-instances.html">Request Spot Instances for fault-tolerant and flexible applications</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Valid Range: Minimum value of 0.001</p> <note> <p>When you change your maximum price by creating a new launch configuration, running instances will continue to run as long as the maximum price for those running instances is higher than the current Spot price.</p> </note>',
        }),
    )
    .exactOptional(),
  IamInstanceProfile: z
    .intersection(
      XmlStringMaxLen1600Schema,
      z
        .any()
        .meta({
          description:
            'The name or the Amazon Resource Name (ARN) of the instance profile associated with the IAM role for the instance. The instance profile contains the IAM role. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/us-iam-role.html">IAM role for applications that run on Amazon EC2 instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
    )
    .exactOptional(),
  EbsOptimized: z
    .intersection(
      EbsOptimizedSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies whether the launch configuration is optimized for EBS I/O (<code>true</code>) or not (<code>false</code>). The optimization provides dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal I/O performance. This optimization is not available with all instance types. Additional fees are incurred when you enable EBS optimization for an instance type that is not EBS-optimized by default. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSOptimized.html">Amazon EBS-optimized instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>The default value is <code>false</code>.</p>',
        }),
    )
    .exactOptional(),
  AssociatePublicIpAddress: z
    .intersection(
      AssociatePublicIpAddressSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies whether to assign a public IPv4 address to the group\'s instances. If the instance is launched into a default subnet, the default is to assign a public IPv4 address, unless you disabled the option to assign a public IPv4 address on the subnet. If the instance is launched into a nondefault subnet, the default is not to assign a public IPv4 address, unless you enabled the option to assign a public IPv4 address on the subnet.</p> <p>If you specify <code>true</code>, each instance in the Auto Scaling group receives a unique public IPv4 address. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-in-vpc.html">Launching Auto Scaling instances in a VPC</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>If you specify this property, you must specify at least one subnet for <code>VPCZoneIdentifier</code> when you create your group.</p>',
        }),
    )
    .exactOptional(),
  PlacementTenancy: z
    .intersection(
      XmlStringMaxLen64Schema,
      z
        .any()
        .meta({
          description:
            '<p>The tenancy of the instance, either <code>default</code> or <code>dedicated</code>. An instance with <code>dedicated</code> tenancy runs on isolated, single-tenant hardware and can only be launched into a VPC. To launch dedicated instances into a shared tenancy VPC (a VPC with the instance placement tenancy attribute set to <code>default</code>), you must set the value of this property to <code>dedicated</code>. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/auto-scaling-dedicated-instances.html">Configuring instance tenancy with Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>If you specify <code>PlacementTenancy</code>, you must specify at least one subnet for <code>VPCZoneIdentifier</code> when you create your group.</p> <p>Valid values: <code>default</code> | <code>dedicated</code> </p>',
        }),
    )
    .exactOptional(),
  MetadataOptions: z
    .intersection(
      InstanceMetadataOptionsSchema,
      z
        .any()
        .meta({
          description:
            'The metadata options for the instances. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-config.html#launch-configurations-imds">Configuring the Instance Metadata Options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
    )
    .exactOptional(),
})

export type CreateLaunchConfigurationType = z.infer<typeof CreateLaunchConfigurationTypeSchema>

export const CreateOrUpdateTagsTypeSchema = z.object({
  Tags: z.intersection(TagsSchema, z.any().meta({ description: 'One or more tags.' })),
})

export type CreateOrUpdateTagsType = z.infer<typeof CreateOrUpdateTagsTypeSchema>

export const ForceDeleteSchema = z.boolean()

export type ForceDelete = z.infer<typeof ForceDeleteSchema>

export const DeleteAutoScalingGroupTypeSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  ForceDelete: z
    .intersection(
      ForceDeleteSchema,
      z
        .any()
        .meta({
          description:
            'Specifies that the group is to be deleted along with all instances associated with the group, without waiting for all instances to be terminated. This action also deletes any outstanding lifecycle actions associated with the group.',
        }),
    )
    .exactOptional(),
})

export type DeleteAutoScalingGroupType = z.infer<typeof DeleteAutoScalingGroupTypeSchema>

export const DeleteLifecycleHookTypeSchema = z.object({
  LifecycleHookName: z.intersection(
    AsciiStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the lifecycle hook.' }),
  ),
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
})

export type DeleteLifecycleHookType = z.infer<typeof DeleteLifecycleHookTypeSchema>

export const DeleteNotificationConfigurationTypeSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  TopicARN: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Amazon SNS topic.' }),
  ),
})

export type DeleteNotificationConfigurationType = z.infer<
  typeof DeleteNotificationConfigurationTypeSchema
>

export const DeletePolicyTypeSchema = z.object({
  AutoScalingGroupName: z
    .intersection(
      XmlStringMaxLen255Schema,
      z.any().meta({ description: 'The name of the Auto Scaling group.' }),
    )
    .exactOptional(),
  PolicyName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name or Amazon Resource Name (ARN) of the policy.' }),
  ),
})

export type DeletePolicyType = z.infer<typeof DeletePolicyTypeSchema>

export const DeleteScheduledActionTypeSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  ScheduledActionName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the action to delete.' }),
  ),
})

export type DeleteScheduledActionType = z.infer<typeof DeleteScheduledActionTypeSchema>

export const DeleteTagsTypeSchema = z.object({
  Tags: z.intersection(TagsSchema, z.any().meta({ description: 'One or more tags.' })),
})

export type DeleteTagsType = z.infer<typeof DeleteTagsTypeSchema>

export const DeleteWarmPoolTypeSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  ForceDelete: z
    .intersection(
      ForceDeleteSchema,
      z
        .any()
        .meta({
          description:
            'Specifies that the warm pool is to be deleted along with all of its associated instances, without waiting for all instances to be terminated. This parameter also deletes any outstanding lifecycle actions associated with the warm pool instances.',
        }),
    )
    .exactOptional(),
})

export type DeleteWarmPoolType = z.infer<typeof DeleteWarmPoolTypeSchema>

export const DescribeAutoScalingInstancesTypeSchema = z.object({
  InstanceIds: z
    .intersection(
      InstanceIdsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The IDs of the instances. If you omit this property, all Auto Scaling instances are described. If you specify an ID that does not exist, it is ignored with no error.</p> <p>Array Members: Maximum number of 50 items.</p>',
        }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      MaxRecordsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>50</code>.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      XmlStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type DescribeAutoScalingInstancesType = z.infer<
  typeof DescribeAutoScalingInstancesTypeSchema
>

export const InstanceRefreshIdsSchema = z.array(XmlStringMaxLen255Schema)

export type InstanceRefreshIds = z.infer<typeof InstanceRefreshIdsSchema>

export const DescribeInstanceRefreshesTypeSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  InstanceRefreshIds: z
    .intersection(
      InstanceRefreshIdsSchema,
      z.any().meta({ description: 'One or more instance refresh IDs.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      XmlStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      MaxRecordsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeInstanceRefreshesType = z.infer<typeof DescribeInstanceRefreshesTypeSchema>

export const LifecycleHookNamesSchema = z.array(AsciiStringMaxLen255Schema).max(50)

export type LifecycleHookNames = z.infer<typeof LifecycleHookNamesSchema>

export const DescribeLifecycleHooksTypeSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  LifecycleHookNames: z
    .intersection(
      LifecycleHookNamesSchema,
      z
        .any()
        .meta({
          description:
            'The names of one or more lifecycle hooks. If you omit this property, all lifecycle hooks are described.',
        }),
    )
    .exactOptional(),
})

export type DescribeLifecycleHooksType = z.infer<typeof DescribeLifecycleHooksTypeSchema>

export const DescribeLoadBalancerTargetGroupsRequestSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  NextToken: z
    .intersection(
      XmlStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      MaxRecordsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return with this call. The default value is <code>100</code> and the maximum value is <code>100</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeLoadBalancerTargetGroupsRequest = z.infer<
  typeof DescribeLoadBalancerTargetGroupsRequestSchema
>

export const DescribeLoadBalancersRequestSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  NextToken: z
    .intersection(
      XmlStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      MaxRecordsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return with this call. The default value is <code>100</code> and the maximum value is <code>100</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeLoadBalancersRequest = z.infer<typeof DescribeLoadBalancersRequestSchema>

export const DescribeNotificationConfigurationsTypeSchema = z.object({
  AutoScalingGroupNames: z
    .intersection(
      AutoScalingGroupNamesSchema,
      z.any().meta({ description: 'The name of the Auto Scaling group.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      XmlStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      MaxRecordsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeNotificationConfigurationsType = z.infer<
  typeof DescribeNotificationConfigurationsTypeSchema
>

export const PolicyNamesSchema = z.array(ResourceNameSchema)

export type PolicyNames = z.infer<typeof PolicyNamesSchema>

export const PolicyTypesSchema = z.array(XmlStringMaxLen64Schema)

export type PolicyTypes = z.infer<typeof PolicyTypesSchema>

export const DescribePoliciesTypeSchema = z.object({
  AutoScalingGroupName: z
    .intersection(
      XmlStringMaxLen255Schema,
      z.any().meta({ description: 'The name of the Auto Scaling group.' }),
    )
    .exactOptional(),
  PolicyNames: z
    .intersection(
      PolicyNamesSchema,
      z
        .any()
        .meta({
          description:
            '<p>The names of one or more policies. If you omit this property, all policies are described. If a group name is provided, the results are limited to that group. If you specify an unknown policy name, it is ignored with no error.</p> <p>Array Members: Maximum number of 50 items.</p>',
        }),
    )
    .exactOptional(),
  PolicyTypes: z
    .intersection(
      PolicyTypesSchema,
      z
        .any()
        .meta({
          description:
            'One or more policy types. The valid values are <code>SimpleScaling</code>, <code>StepScaling</code>, <code>TargetTrackingScaling</code>, and <code>PredictiveScaling</code>.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      XmlStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      MaxRecordsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to be returned with each call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribePoliciesType = z.infer<typeof DescribePoliciesTypeSchema>

export const IncludeDeletedGroupsSchema = z.boolean()

export type IncludeDeletedGroups = z.infer<typeof IncludeDeletedGroupsSchema>

export const DescribeScalingActivitiesTypeSchema = z.object({
  ActivityIds: z
    .intersection(
      ActivityIdsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The activity IDs of the desired scaling activities. If you omit this property, all activities for the past six weeks are described. If unknown activities are requested, they are ignored with no error. If you specify an Auto Scaling group, the results are limited to that group.</p> <p>Array Members: Maximum number of 50 IDs.</p>',
        }),
    )
    .exactOptional(),
  AutoScalingGroupName: z
    .intersection(
      XmlStringMaxLen255Schema,
      z.any().meta({ description: 'The name of the Auto Scaling group.' }),
    )
    .exactOptional(),
  IncludeDeletedGroups: z
    .intersection(
      IncludeDeletedGroupsSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether to include scaling activity from deleted Auto Scaling groups.',
        }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      MaxRecordsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return with this call. The default value is <code>100</code> and the maximum value is <code>100</code>.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      XmlStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type DescribeScalingActivitiesType = z.infer<typeof DescribeScalingActivitiesTypeSchema>

export const DescribeScheduledActionsTypeSchema = z.object({
  AutoScalingGroupName: z
    .intersection(
      XmlStringMaxLen255Schema,
      z.any().meta({ description: 'The name of the Auto Scaling group.' }),
    )
    .exactOptional(),
  ScheduledActionNames: z
    .intersection(
      ScheduledActionNamesSchema,
      z
        .any()
        .meta({
          description:
            '<p>The names of one or more scheduled actions. If you omit this property, all scheduled actions are described. If you specify an unknown scheduled action, it is ignored with no error.</p> <p>Array Members: Maximum number of 50 actions.</p>',
        }),
    )
    .exactOptional(),
  StartTime: z
    .intersection(
      TimestampTypeSchema,
      z
        .any()
        .meta({
          description:
            'The earliest scheduled start time to return. If scheduled action names are provided, this property is ignored.',
        }),
    )
    .exactOptional(),
  EndTime: z
    .intersection(
      TimestampTypeSchema,
      z
        .any()
        .meta({
          description:
            'The latest scheduled start time to return. If scheduled action names are provided, this property is ignored.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      XmlStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      MaxRecordsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeScheduledActionsType = z.infer<typeof DescribeScheduledActionsTypeSchema>

export const DescribeTagsTypeSchema = z.object({
  Filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            'One or more filters to scope the tags to return. The maximum number of filters per filter type (for example, <code>auto-scaling-group</code>) is 1000.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      XmlStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      MaxRecordsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeTagsType = z.infer<typeof DescribeTagsTypeSchema>

export const DescribeTrafficSourcesRequestSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  TrafficSourceType: z
    .intersection(
      XmlStringMaxLen255Schema,
      z
        .any()
        .meta({
          description:
            '<p>The traffic source type that you want to describe.</p> <p>The following lists the valid values:</p> <ul> <li> <p> <code>elb</code> if the traffic source is a Classic Load Balancer.</p> </li> <li> <p> <code>elbv2</code> if the traffic source is a Application Load Balancer, Gateway Load Balancer, or Network Load Balancer.</p> </li> <li> <p> <code>vpc-lattice</code> if the traffic source is VPC Lattice.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      XmlStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      MaxRecordsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return with this call. The maximum value is <code>50</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeTrafficSourcesRequest = z.infer<typeof DescribeTrafficSourcesRequestSchema>

export const DescribeWarmPoolTypeSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  MaxRecords: z
    .intersection(
      MaxRecordsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of instances to return with this call. The maximum value is <code>50</code>.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      XmlStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of instances to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type DescribeWarmPoolType = z.infer<typeof DescribeWarmPoolTypeSchema>

export const ShouldDecrementDesiredCapacitySchema = z.boolean()

export type ShouldDecrementDesiredCapacity = z.infer<typeof ShouldDecrementDesiredCapacitySchema>

export const DetachInstancesQuerySchema = z.object({
  InstanceIds: z
    .intersection(
      InstanceIdsSchema,
      z
        .any()
        .meta({ description: 'The IDs of the instances. You can specify up to 20 instances.' }),
    )
    .exactOptional(),
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  ShouldDecrementDesiredCapacity: z.intersection(
    ShouldDecrementDesiredCapacitySchema,
    z
      .any()
      .meta({
        description:
          'Indicates whether the Auto Scaling group decrements the desired capacity value by the number of instances detached.',
      }),
  ),
})

export type DetachInstancesQuery = z.infer<typeof DetachInstancesQuerySchema>

export const DetachLoadBalancerTargetGroupsTypeSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  TargetGroupARNs: z.intersection(
    TargetGroupARNsSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Names (ARN) of the target groups. You can specify up to 10 target groups.',
      }),
  ),
})

export type DetachLoadBalancerTargetGroupsType = z.infer<
  typeof DetachLoadBalancerTargetGroupsTypeSchema
>

export const DetachLoadBalancersTypeSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  LoadBalancerNames: z.intersection(
    LoadBalancerNamesSchema,
    z
      .any()
      .meta({
        description: 'The names of the load balancers. You can specify up to 10 load balancers.',
      }),
  ),
})

export type DetachLoadBalancersType = z.infer<typeof DetachLoadBalancersTypeSchema>

export const DetachTrafficSourcesTypeSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  TrafficSources: z.intersection(
    TrafficSourcesSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifiers of one or more traffic sources. You can specify up to 10 traffic sources.',
      }),
  ),
})

export type DetachTrafficSourcesType = z.infer<typeof DetachTrafficSourcesTypeSchema>

export const MetricsSchema = z.array(XmlStringMaxLen255Schema)

export type Metrics = z.infer<typeof MetricsSchema>

export const DisableMetricsCollectionQuerySchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  Metrics: z
    .intersection(
      MetricsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Identifies the metrics to disable.</p> <p>You can specify one or more of the following metrics:</p> <ul> <li> <p> <code>GroupMinSize</code> </p> </li> <li> <p> <code>GroupMaxSize</code> </p> </li> <li> <p> <code>GroupDesiredCapacity</code> </p> </li> <li> <p> <code>GroupInServiceInstances</code> </p> </li> <li> <p> <code>GroupPendingInstances</code> </p> </li> <li> <p> <code>GroupStandbyInstances</code> </p> </li> <li> <p> <code>GroupTerminatingInstances</code> </p> </li> <li> <p> <code>GroupTotalInstances</code> </p> </li> <li> <p> <code>GroupInServiceCapacity</code> </p> </li> <li> <p> <code>GroupPendingCapacity</code> </p> </li> <li> <p> <code>GroupStandbyCapacity</code> </p> </li> <li> <p> <code>GroupTerminatingCapacity</code> </p> </li> <li> <p> <code>GroupTotalCapacity</code> </p> </li> <li> <p> <code>WarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>WarmPoolWarmedCapacity</code> </p> </li> <li> <p> <code>WarmPoolPendingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTerminatingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTotalCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolTotalCapacity</code> </p> </li> </ul> <p>If you omit this property, all metrics are disabled.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-cloudwatch-monitoring.html#as-group-metrics">Auto Scaling group metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type DisableMetricsCollectionQuery = z.infer<typeof DisableMetricsCollectionQuerySchema>

export const EnableMetricsCollectionQuerySchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  Metrics: z
    .intersection(
      MetricsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Identifies the metrics to enable.</p> <p>You can specify one or more of the following metrics:</p> <ul> <li> <p> <code>GroupMinSize</code> </p> </li> <li> <p> <code>GroupMaxSize</code> </p> </li> <li> <p> <code>GroupDesiredCapacity</code> </p> </li> <li> <p> <code>GroupInServiceInstances</code> </p> </li> <li> <p> <code>GroupPendingInstances</code> </p> </li> <li> <p> <code>GroupStandbyInstances</code> </p> </li> <li> <p> <code>GroupTerminatingInstances</code> </p> </li> <li> <p> <code>GroupTotalInstances</code> </p> </li> <li> <p> <code>GroupInServiceCapacity</code> </p> </li> <li> <p> <code>GroupPendingCapacity</code> </p> </li> <li> <p> <code>GroupStandbyCapacity</code> </p> </li> <li> <p> <code>GroupTerminatingCapacity</code> </p> </li> <li> <p> <code>GroupTotalCapacity</code> </p> </li> <li> <p> <code>WarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>WarmPoolWarmedCapacity</code> </p> </li> <li> <p> <code>WarmPoolPendingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTerminatingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTotalCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolTotalCapacity</code> </p> </li> </ul> <p>If you specify <code>Granularity</code> and don\'t specify any metrics, all metrics are enabled.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-cloudwatch-monitoring.html#as-group-metrics">Auto Scaling group metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  Granularity: z.intersection(
    XmlStringMaxLen255Schema,
    z
      .any()
      .meta({
        description:
          'The frequency at which Amazon EC2 Auto Scaling sends aggregated data to CloudWatch. The only valid value is <code>1Minute</code>.',
      }),
  ),
})

export type EnableMetricsCollectionQuery = z.infer<typeof EnableMetricsCollectionQuerySchema>

export const EnterStandbyQuerySchema = z.object({
  InstanceIds: z
    .intersection(
      InstanceIdsSchema,
      z
        .any()
        .meta({ description: 'The IDs of the instances. You can specify up to 20 instances.' }),
    )
    .exactOptional(),
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  ShouldDecrementDesiredCapacity: z.intersection(
    ShouldDecrementDesiredCapacitySchema,
    z
      .any()
      .meta({
        description:
          'Indicates whether to decrement the desired capacity of the Auto Scaling group by the number of instances moved to <code>Standby</code> mode.',
      }),
  ),
})

export type EnterStandbyQuery = z.infer<typeof EnterStandbyQuerySchema>

export const HonorCooldownSchema = z.boolean()

export type HonorCooldown = z.infer<typeof HonorCooldownSchema>

export const ExecutePolicyTypeSchema = z.object({
  AutoScalingGroupName: z
    .intersection(
      XmlStringMaxLen255Schema,
      z.any().meta({ description: 'The name of the Auto Scaling group.' }),
    )
    .exactOptional(),
  PolicyName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name or ARN of the policy.' }),
  ),
  HonorCooldown: z
    .intersection(
      HonorCooldownSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether Amazon EC2 Auto Scaling waits for the cooldown period to complete before executing the policy.</p> <p>Valid only if the policy type is <code>SimpleScaling</code>. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/Cooldown.html">Scaling cooldowns for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  MetricValue: z
    .intersection(
      MetricScaleSchema,
      z
        .any()
        .meta({
          description:
            "<p>The metric value to compare to <code>BreachThreshold</code>. This enables you to execute a policy of type <code>StepScaling</code> and determine which step adjustment to use. For example, if the breach threshold is 50 and you want to use a step adjustment with a lower bound of 0 and an upper bound of 10, you can set the metric value to 59.</p> <p>If you specify a metric value that doesn't correspond to a step adjustment for the policy, the call returns an error.</p> <p>Required if the policy type is <code>StepScaling</code> and not supported otherwise.</p>",
        }),
    )
    .exactOptional(),
  BreachThreshold: z
    .intersection(
      MetricScaleSchema,
      z
        .any()
        .meta({
          description:
            '<p>The breach threshold for the alarm.</p> <p>Required if the policy type is <code>StepScaling</code> and not supported otherwise.</p>',
        }),
    )
    .exactOptional(),
})

export type ExecutePolicyType = z.infer<typeof ExecutePolicyTypeSchema>

export const ExitStandbyQuerySchema = z.object({
  InstanceIds: z
    .intersection(
      InstanceIdsSchema,
      z
        .any()
        .meta({ description: 'The IDs of the instances. You can specify up to 20 instances.' }),
    )
    .exactOptional(),
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
})

export type ExitStandbyQuery = z.infer<typeof ExitStandbyQuerySchema>

export const GetPredictiveScalingForecastTypeSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  PolicyName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the policy.' }),
  ),
  StartTime: z.intersection(
    TimestampTypeSchema,
    z
      .any()
      .meta({
        description:
          'The inclusive start time of the time range for the forecast data to get. At most, the date and time can be one year before the current date and time.',
      }),
  ),
  EndTime: z.intersection(
    TimestampTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The exclusive end time of the time range for the forecast data to get. The maximum time duration between the start and end time is 30 days. </p> <p>Although this parameter can accept a date and time that is more than two days in the future, the availability of forecast data has limits. Amazon EC2 Auto Scaling only issues forecasts for periods of two days in advance.</p>',
      }),
  ),
})

export type GetPredictiveScalingForecastType = z.infer<
  typeof GetPredictiveScalingForecastTypeSchema
>

export const LaunchConfigurationNameTypeSchema = z.object({
  LaunchConfigurationName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the launch configuration.' }),
  ),
})

export type LaunchConfigurationNameType = z.infer<typeof LaunchConfigurationNameTypeSchema>

export const LaunchConfigurationNamesSchema = z.array(XmlStringMaxLen255Schema)

export type LaunchConfigurationNames = z.infer<typeof LaunchConfigurationNamesSchema>

export const LaunchConfigurationNamesTypeSchema = z.object({
  LaunchConfigurationNames: z
    .intersection(
      LaunchConfigurationNamesSchema,
      z
        .any()
        .meta({
          description:
            '<p>The launch configuration names. If you omit this property, all launch configurations are described.</p> <p>Array Members: Maximum number of 50 items.</p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      XmlStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      MaxRecordsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
        }),
    )
    .exactOptional(),
})

export type LaunchConfigurationNamesType = z.infer<typeof LaunchConfigurationNamesTypeSchema>

export const ProcessNamesSchema = z.array(XmlStringMaxLen255Schema)

export type ProcessNames = z.infer<typeof ProcessNamesSchema>

export const ProtectedFromScaleInSchema = z.boolean()

export type ProtectedFromScaleIn = z.infer<typeof ProtectedFromScaleInSchema>

export const PutLifecycleHookTypeSchema = z.object({
  LifecycleHookName: z.intersection(
    AsciiStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the lifecycle hook.' }),
  ),
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  LifecycleTransition: z
    .intersection(
      LifecycleTransitionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The lifecycle transition. For Auto Scaling groups, there are two major lifecycle transitions.</p> <ul> <li> <p>To create a lifecycle hook for scale-out events, specify <code>autoscaling:EC2_INSTANCE_LAUNCHING</code>.</p> </li> <li> <p>To create a lifecycle hook for scale-in events, specify <code>autoscaling:EC2_INSTANCE_TERMINATING</code>.</p> </li> </ul> <p>Required for new lifecycle hooks, but optional when updating existing hooks.</p>',
        }),
    )
    .exactOptional(),
  RoleARN: z
    .intersection(
      XmlStringMaxLen255Schema,
      z
        .any()
        .meta({
          description:
            '<p>The ARN of the IAM role that allows the Auto Scaling group to publish to the specified notification target.</p> <p>Valid only if the notification target is an Amazon SNS topic or an Amazon SQS queue. Required for new lifecycle hooks, but optional when updating existing hooks.</p>',
        }),
    )
    .exactOptional(),
  NotificationTargetARN: z
    .intersection(
      NotificationTargetResourceNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the notification target that Amazon EC2 Auto Scaling uses to notify you when an instance is in a wait state for the lifecycle hook. You can specify either an Amazon SNS topic or an Amazon SQS queue.</p> <p>If you specify an empty string, this overrides the current ARN.</p> <p>This operation uses the JSON format when sending notifications to an Amazon SQS queue, and an email key-value pair format when sending notifications to an Amazon SNS topic.</p> <p>When you specify a notification target, Amazon EC2 Auto Scaling sends it a test message. Test messages contain the following additional key-value pair: <code>"Event": "autoscaling:TEST_NOTIFICATION"</code>.</p>',
        }),
    )
    .exactOptional(),
  NotificationMetadata: z
    .intersection(
      XmlStringMaxLen1023Schema,
      z
        .any()
        .meta({
          description:
            'Additional information that you want to include any time Amazon EC2 Auto Scaling sends a message to the notification target.',
        }),
    )
    .exactOptional(),
  HeartbeatTimeout: z
    .intersection(
      HeartbeatTimeoutSchema,
      z
        .any()
        .meta({
          description:
            'The maximum time, in seconds, that can elapse before the lifecycle hook times out. The range is from <code>30</code> to <code>7200</code> seconds. The default value is <code>3600</code> seconds (1 hour).',
        }),
    )
    .exactOptional(),
  DefaultResult: z
    .intersection(
      LifecycleActionResultSchema,
      z
        .any()
        .meta({
          description:
            '<p>The action the Auto Scaling group takes when the lifecycle hook timeout elapses or if an unexpected failure occurs. The default value is <code>ABANDON</code>.</p> <p>Valid values: <code>CONTINUE</code> | <code>ABANDON</code> </p>',
        }),
    )
    .exactOptional(),
})

export type PutLifecycleHookType = z.infer<typeof PutLifecycleHookTypeSchema>

export const PutNotificationConfigurationTypeSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  TopicARN: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Amazon SNS topic.' }),
  ),
  NotificationTypes: z.intersection(
    AutoScalingNotificationTypesSchema,
    z
      .any()
      .meta({
        description:
          'The type of event that causes the notification to be sent. To query the notification types supported by Amazon EC2 Auto Scaling, call the <a>DescribeAutoScalingNotificationTypes</a> API.',
      }),
  ),
})

export type PutNotificationConfigurationType = z.infer<
  typeof PutNotificationConfigurationTypeSchema
>

export const PutScalingPolicyTypeSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  PolicyName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the policy.' }),
  ),
  PolicyType: z
    .intersection(
      XmlStringMaxLen64Schema,
      z
        .any()
        .meta({
          description:
            '<p>One of the following policy types: </p> <ul> <li> <p> <code>TargetTrackingScaling</code> </p> </li> <li> <p> <code>StepScaling</code> </p> </li> <li> <p> <code>SimpleScaling</code> (default)</p> </li> <li> <p> <code>PredictiveScaling</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  AdjustmentType: z
    .intersection(
      XmlStringMaxLen255Schema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies how the scaling adjustment is interpreted (for example, an absolute number or a percentage). The valid values are <code>ChangeInCapacity</code>, <code>ExactCapacity</code>, and <code>PercentChangeInCapacity</code>.</p> <p>Required if the policy type is <code>StepScaling</code> or <code>SimpleScaling</code>. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html#as-scaling-adjustment">Scaling adjustment types</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  MinAdjustmentStep: z
    .intersection(
      MinAdjustmentStepSchema,
      z
        .any()
        .meta({
          description:
            'Available for backward compatibility. Use <code>MinAdjustmentMagnitude</code> instead.',
        }),
    )
    .exactOptional(),
  MinAdjustmentMagnitude: z
    .intersection(
      MinAdjustmentMagnitudeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The minimum value to scale by when the adjustment type is <code>PercentChangeInCapacity</code>. For example, suppose that you create a step scaling policy to scale out an Auto Scaling group by 25 percent and you specify a <code>MinAdjustmentMagnitude</code> of 2. If the group has 4 instances and the scaling policy is performed, 25 percent of 4 is 1. However, because you specified a <code>MinAdjustmentMagnitude</code> of 2, Amazon EC2 Auto Scaling scales out the group by 2 instances.</p> <p>Valid only if the policy type is <code>StepScaling</code> or <code>SimpleScaling</code>. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html#as-scaling-adjustment">Scaling adjustment types</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <note> <p>Some Auto Scaling groups use instance weights. In this case, set the <code>MinAdjustmentMagnitude</code> to a value that is at least as large as your largest instance weight.</p> </note>',
        }),
    )
    .exactOptional(),
  ScalingAdjustment: z
    .intersection(
      PolicyIncrementSchema,
      z
        .any()
        .meta({
          description:
            '<p>The amount by which to scale, based on the specified adjustment type. A positive value adds to the current capacity while a negative number removes from the current capacity. For exact capacity, you must specify a non-negative value.</p> <p>Required if the policy type is <code>SimpleScaling</code>. (Not used with any other policy type.) </p>',
        }),
    )
    .exactOptional(),
  Cooldown: z
    .intersection(
      CooldownSchema,
      z
        .any()
        .meta({
          description:
            '<p>A cooldown period, in seconds, that applies to a specific simple scaling policy. When a cooldown period is specified here, it overrides the default cooldown.</p> <p>Valid only if the policy type is <code>SimpleScaling</code>. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/Cooldown.html">Scaling cooldowns for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Default: None</p>',
        }),
    )
    .exactOptional(),
  MetricAggregationType: z
    .intersection(
      XmlStringMaxLen32Schema,
      z
        .any()
        .meta({
          description:
            '<p>The aggregation type for the CloudWatch metrics. The valid values are <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code>. If the aggregation type is null, the value is treated as <code>Average</code>.</p> <p>Valid only if the policy type is <code>StepScaling</code>.</p>',
        }),
    )
    .exactOptional(),
  StepAdjustments: z
    .intersection(
      StepAdjustmentsSchema,
      z
        .any()
        .meta({
          description:
            '<p>A set of adjustments that enable you to scale based on the size of the alarm breach.</p> <p>Required if the policy type is <code>StepScaling</code>. (Not used with any other policy type.) </p>',
        }),
    )
    .exactOptional(),
  EstimatedInstanceWarmup: z
    .intersection(
      EstimatedInstanceWarmupSchema,
      z
        .any()
        .meta({
          description:
            '<p> <i>Not needed if the default instance warmup is defined for the group.</i> </p> <p>The estimated time, in seconds, until a newly launched instance can contribute to the CloudWatch metrics. This warm-up period applies to instances launched due to a specific target tracking or step scaling policy. When a warm-up period is specified here, it overrides the default instance warmup.</p> <p>Valid only if the policy type is <code>TargetTrackingScaling</code> or <code>StepScaling</code>.</p> <note> <p>The default is to use the value for the default instance warmup defined for the group. If default instance warmup is null, then <code>EstimatedInstanceWarmup</code> falls back to the value of default cooldown.</p> </note>',
        }),
    )
    .exactOptional(),
  TargetTrackingConfiguration: z
    .intersection(
      TargetTrackingConfigurationSchema,
      z
        .any()
        .meta({
          description:
            '<p>A target tracking scaling policy. Provides support for predefined or custom metrics.</p> <p>The following predefined metrics are available:</p> <ul> <li> <p> <code>ASGAverageCPUUtilization</code> </p> </li> <li> <p> <code>ASGAverageNetworkIn</code> </p> </li> <li> <p> <code>ASGAverageNetworkOut</code> </p> </li> <li> <p> <code>ALBRequestCountPerTarget</code> </p> </li> </ul> <p>If you specify <code>ALBRequestCountPerTarget</code> for the metric, you must specify the <code>ResourceLabel</code> property with the <code>PredefinedMetricSpecification</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/APIReference/API_TargetTrackingConfiguration.html">TargetTrackingConfiguration</a> in the <i>Amazon EC2 Auto Scaling API Reference</i>.</p> <p>Required if the policy type is <code>TargetTrackingScaling</code>.</p>',
        }),
    )
    .exactOptional(),
  Enabled: z
    .intersection(
      ScalingPolicyEnabledSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the scaling policy is enabled or disabled. The default is enabled. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-enable-disable-scaling-policy.html">Disabling a scaling policy for an Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
    )
    .exactOptional(),
  PredictiveScalingConfiguration: z
    .intersection(
      PredictiveScalingConfigurationSchema,
      z
        .any()
        .meta({
          description:
            '<p>A predictive scaling policy. Provides support for predefined and custom metrics.</p> <p>Predefined metrics include CPU utilization, network in/out, and the Application Load Balancer request count.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/APIReference/API_PredictiveScalingConfiguration.html">PredictiveScalingConfiguration</a> in the <i>Amazon EC2 Auto Scaling API Reference</i>.</p> <p>Required if the policy type is <code>PredictiveScaling</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type PutScalingPolicyType = z.infer<typeof PutScalingPolicyTypeSchema>

export const PutScheduledUpdateGroupActionTypeSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  ScheduledActionName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of this scaling action.' }),
  ),
  Time: z
    .intersection(
      TimestampTypeSchema,
      z.any().meta({ description: 'This property is no longer used.' }),
    )
    .exactOptional(),
  StartTime: z
    .intersection(
      TimestampTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The date and time for this action to start, in YYYY-MM-DDThh:mm:ssZ format in UTC/GMT only and in quotes (for example, <code>"2021-06-01T00:00:00Z"</code>).</p> <p>If you specify <code>Recurrence</code> and <code>StartTime</code>, Amazon EC2 Auto Scaling performs the action at this time, and then performs the action based on the specified recurrence.</p>',
        }),
    )
    .exactOptional(),
  EndTime: z
    .intersection(
      TimestampTypeSchema,
      z
        .any()
        .meta({
          description:
            'The date and time for the recurring schedule to end, in UTC. For example, <code>"2021-06-01T00:00:00Z"</code>.',
        }),
    )
    .exactOptional(),
  Recurrence: z
    .intersection(
      XmlStringMaxLen255Schema,
      z
        .any()
        .meta({
          description:
            '<p>The recurring schedule for this action. This format consists of five fields separated by white spaces: [Minute] [Hour] [Day_of_Month] [Month_of_Year] [Day_of_Week]. The value must be in quotes (for example, <code>"30 0 1 1,6,12 *"</code>). For more information about this format, see <a href="http://crontab.org">Crontab</a>.</p> <p>When <code>StartTime</code> and <code>EndTime</code> are specified with <code>Recurrence</code>, they form the boundaries of when the recurring action starts and stops.</p> <p>Cron expressions use Universal Coordinated Time (UTC) by default.</p>',
        }),
    )
    .exactOptional(),
  MinSize: z
    .intersection(
      AutoScalingGroupMinSizeSchema,
      z.any().meta({ description: 'The minimum size of the Auto Scaling group.' }),
    )
    .exactOptional(),
  MaxSize: z
    .intersection(
      AutoScalingGroupMaxSizeSchema,
      z.any().meta({ description: 'The maximum size of the Auto Scaling group.' }),
    )
    .exactOptional(),
  DesiredCapacity: z
    .intersection(
      AutoScalingGroupDesiredCapacitySchema,
      z
        .any()
        .meta({
          description:
            '<p>The desired capacity is the initial capacity of the Auto Scaling group after the scheduled action runs and the capacity it attempts to maintain. It can scale beyond this capacity if you add more scaling conditions. </p> <note> <p>You must specify at least one of the following properties: <code>MaxSize</code>, <code>MinSize</code>, or <code>DesiredCapacity</code>. </p> </note>',
        }),
    )
    .exactOptional(),
  TimeZone: z
    .intersection(
      XmlStringMaxLen255Schema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the time zone for a cron expression. If a time zone is not provided, UTC is used by default. </p> <p>Valid values are the canonical names of the IANA time zones, derived from the IANA Time Zone Database (such as <code>Etc/GMT+9</code> or <code>Pacific/Tahiti</code>). For more information, see <a href="https://en.wikipedia.org/wiki/List_of_tz_database_time_zones">https://en.wikipedia.org/wiki/List_of_tz_database_time_zones</a>.</p>',
        }),
    )
    .exactOptional(),
})

export type PutScheduledUpdateGroupActionType = z.infer<
  typeof PutScheduledUpdateGroupActionTypeSchema
>

export const PutWarmPoolTypeSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  MaxGroupPreparedCapacity: z
    .intersection(
      MaxGroupPreparedCapacitySchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies the maximum number of instances that are allowed to be in the warm pool or in any state except <code>Terminated</code> for the Auto Scaling group. This is an optional property. Specify it only if you do not want the warm pool size to be determined by the difference between the group's maximum capacity and its desired capacity. </p> <important> <p>If a value for <code>MaxGroupPreparedCapacity</code> is not specified, Amazon EC2 Auto Scaling launches and maintains the difference between the group's maximum capacity and its desired capacity. If you specify a value for <code>MaxGroupPreparedCapacity</code>, Amazon EC2 Auto Scaling uses the difference between the <code>MaxGroupPreparedCapacity</code> and the desired capacity instead. </p> <p>The size of the warm pool is dynamic. Only when <code>MaxGroupPreparedCapacity</code> and <code>MinSize</code> are set to the same value does the warm pool have an absolute size.</p> </important> <p>If the desired capacity of the Auto Scaling group is higher than the <code>MaxGroupPreparedCapacity</code>, the capacity of the warm pool is 0, unless you specify a value for <code>MinSize</code>. To remove a value that you previously set, include the property but specify -1 for the value. </p>",
        }),
    )
    .exactOptional(),
  MinSize: z
    .intersection(
      WarmPoolMinSizeSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the minimum number of instances to maintain in the warm pool. This helps you to ensure that there is always a certain number of warmed instances available to handle traffic spikes. Defaults to 0 if not specified.',
        }),
    )
    .exactOptional(),
  PoolState: z
    .intersection(
      WarmPoolStateSchema,
      z
        .any()
        .meta({
          description:
            'Sets the instance state to transition to after the lifecycle actions are complete. Default is <code>Stopped</code>.',
        }),
    )
    .exactOptional(),
  InstanceReusePolicy: z
    .intersection(
      InstanceReusePolicySchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether instances in the Auto Scaling group can be returned to the warm pool on scale in. The default is to terminate instances in the Auto Scaling group when the group scales in.',
        }),
    )
    .exactOptional(),
})

export type PutWarmPoolType = z.infer<typeof PutWarmPoolTypeSchema>

export const RecordLifecycleActionHeartbeatTypeSchema = z.object({
  LifecycleHookName: z.intersection(
    AsciiStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the lifecycle hook.' }),
  ),
  AutoScalingGroupName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  LifecycleActionToken: z
    .intersection(
      LifecycleActionTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that uniquely identifies a specific lifecycle action associated with an instance. Amazon EC2 Auto Scaling sends this token to the notification target that you specified when you created the lifecycle hook.',
        }),
    )
    .exactOptional(),
  InstanceId: z
    .intersection(XmlStringMaxLen19Schema, z.any().meta({ description: 'The ID of the instance.' }))
    .exactOptional(),
})

export type RecordLifecycleActionHeartbeatType = z.infer<
  typeof RecordLifecycleActionHeartbeatTypeSchema
>

export const RefreshStrategySchema = z.literal('Rolling')

export type RefreshStrategy = z.infer<typeof RefreshStrategySchema>

export const RollbackInstanceRefreshTypeSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
})

export type RollbackInstanceRefreshType = z.infer<typeof RollbackInstanceRefreshTypeSchema>

export const ScalingProcessQuerySchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  ScalingProcesses: z
    .intersection(
      ProcessNamesSchema,
      z
        .any()
        .meta({
          description:
            '<p>One or more of the following processes:</p> <ul> <li> <p> <code>Launch</code> </p> </li> <li> <p> <code>Terminate</code> </p> </li> <li> <p> <code>AddToLoadBalancer</code> </p> </li> <li> <p> <code>AlarmNotification</code> </p> </li> <li> <p> <code>AZRebalance</code> </p> </li> <li> <p> <code>HealthCheck</code> </p> </li> <li> <p> <code>InstanceRefresh</code> </p> </li> <li> <p> <code>ReplaceUnhealthy</code> </p> </li> <li> <p> <code>ScheduledActions</code> </p> </li> </ul> <p>If you omit this property, all processes are specified.</p>',
        }),
    )
    .exactOptional(),
})

export type ScalingProcessQuery = z.infer<typeof ScalingProcessQuerySchema>

export const SetDesiredCapacityTypeSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  DesiredCapacity: z.intersection(
    AutoScalingGroupDesiredCapacitySchema,
    z
      .any()
      .meta({
        description:
          'The desired capacity is the initial capacity of the Auto Scaling group after this operation completes and the capacity it attempts to maintain.',
      }),
  ),
  HonorCooldown: z
    .intersection(
      HonorCooldownSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether Amazon EC2 Auto Scaling waits for the cooldown period to complete before initiating a scaling activity to set your Auto Scaling group to its new capacity. By default, Amazon EC2 Auto Scaling does not honor the cooldown period during manual scaling activities.',
        }),
    )
    .exactOptional(),
})

export type SetDesiredCapacityType = z.infer<typeof SetDesiredCapacityTypeSchema>

export const ShouldRespectGracePeriodSchema = z.boolean()

export type ShouldRespectGracePeriod = z.infer<typeof ShouldRespectGracePeriodSchema>

export const SetInstanceHealthQuerySchema = z.object({
  InstanceId: z.intersection(
    XmlStringMaxLen19Schema,
    z.any().meta({ description: 'The ID of the instance.' }),
  ),
  HealthStatus: z.intersection(
    XmlStringMaxLen32Schema,
    z
      .any()
      .meta({
        description:
          'The health status of the instance. Set to <code>Healthy</code> to have the instance remain in service. Set to <code>Unhealthy</code> to have the instance be out of service. Amazon EC2 Auto Scaling terminates and replaces the unhealthy instance.',
      }),
  ),
  ShouldRespectGracePeriod: z
    .intersection(
      ShouldRespectGracePeriodSchema,
      z
        .any()
        .meta({
          description:
            '<p>If the Auto Scaling group of the specified instance has a <code>HealthCheckGracePeriod</code> specified for the group, by default, this call respects the grace period. Set this to <code>False</code>, to have the call not respect the grace period associated with the group.</p> <p>For more information about the health check grace period, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/APIReference/API_CreateAutoScalingGroup.html">CreateAutoScalingGroup</a> in the <i>Amazon EC2 Auto Scaling API Reference</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type SetInstanceHealthQuery = z.infer<typeof SetInstanceHealthQuerySchema>

export const SetInstanceProtectionQuerySchema = z.object({
  InstanceIds: z.intersection(
    InstanceIdsSchema,
    z.any().meta({ description: 'One or more instance IDs. You can specify up to 50 instances.' }),
  ),
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  ProtectedFromScaleIn: z.intersection(
    ProtectedFromScaleInSchema,
    z
      .any()
      .meta({
        description:
          'Indicates whether the instance is protected from termination by Amazon EC2 Auto Scaling when scaling in.',
      }),
  ),
})

export type SetInstanceProtectionQuery = z.infer<typeof SetInstanceProtectionQuerySchema>

export const StartInstanceRefreshTypeSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  Strategy: z
    .intersection(
      RefreshStrategySchema,
      z
        .any()
        .meta({
          description:
            'The strategy to use for the instance refresh. The only valid value is <code>Rolling</code>.',
        }),
    )
    .exactOptional(),
  DesiredConfiguration: z
    .intersection(
      DesiredConfigurationSchema,
      z
        .any()
        .meta({
          description:
            "<p>The desired configuration. For example, the desired configuration can specify a new launch template or a new version of the current launch template.</p> <p>Once the instance refresh succeeds, Amazon EC2 Auto Scaling updates the settings of the Auto Scaling group to reflect the new desired configuration. </p> <note> <p>When you specify a new launch template or a new version of the current launch template for your desired configuration, consider enabling the <code>SkipMatching</code> property in preferences. If it's enabled, Amazon EC2 Auto Scaling skips replacing instances that already use the specified launch template and instance types. This can help you reduce the number of replacements that are required to apply updates. </p> </note>",
        }),
    )
    .exactOptional(),
  Preferences: z
    .intersection(
      RefreshPreferencesSchema,
      z
        .any()
        .meta({
          description:
            '<p>Sets your preferences for the instance refresh so that it performs as expected when you start it. Includes the instance warmup time, the minimum healthy percentage, and the behaviors that you want Amazon EC2 Auto Scaling to use if instances that are in <code>Standby</code> state or protected from scale in are found. You can also choose to enable additional features, such as the following:</p> <ul> <li> <p>Auto rollback</p> </li> <li> <p>Checkpoints</p> </li> <li> <p>CloudWatch alarms</p> </li> <li> <p>Skip matching</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type StartInstanceRefreshType = z.infer<typeof StartInstanceRefreshTypeSchema>

export const TerminateInstanceInAutoScalingGroupTypeSchema = z.object({
  InstanceId: z.intersection(
    XmlStringMaxLen19Schema,
    z.any().meta({ description: 'The ID of the instance.' }),
  ),
  ShouldDecrementDesiredCapacity: z.intersection(
    ShouldDecrementDesiredCapacitySchema,
    z
      .any()
      .meta({
        description:
          'Indicates whether terminating the instance also decrements the size of the Auto Scaling group.',
      }),
  ),
})

export type TerminateInstanceInAutoScalingGroupType = z.infer<
  typeof TerminateInstanceInAutoScalingGroupTypeSchema
>

export const UpdateAutoScalingGroupTypeSchema = z.object({
  AutoScalingGroupName: z.intersection(
    XmlStringMaxLen255Schema,
    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
  ),
  LaunchConfigurationName: z
    .intersection(
      XmlStringMaxLen255Schema,
      z
        .any()
        .meta({
          description:
            "The name of the launch configuration. If you specify <code>LaunchConfigurationName</code> in your update request, you can't specify <code>LaunchTemplate</code> or <code>MixedInstancesPolicy</code>.",
        }),
    )
    .exactOptional(),
  LaunchTemplate: z
    .intersection(
      LaunchTemplateSpecificationSchema,
      z
        .any()
        .meta({
          description:
            "The launch template and version to use to specify the updates. If you specify <code>LaunchTemplate</code> in your update request, you can't specify <code>LaunchConfigurationName</code> or <code>MixedInstancesPolicy</code>.",
        }),
    )
    .exactOptional(),
  MixedInstancesPolicy: z
    .intersection(
      MixedInstancesPolicySchema,
      z
        .any()
        .meta({
          description:
            'The mixed instances policy. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
    )
    .exactOptional(),
  MinSize: z
    .intersection(
      AutoScalingGroupMinSizeSchema,
      z.any().meta({ description: 'The minimum size of the Auto Scaling group.' }),
    )
    .exactOptional(),
  MaxSize: z
    .intersection(
      AutoScalingGroupMaxSizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum size of the Auto Scaling group.</p> <note> <p>With a mixed instances policy that uses instance weighting, Amazon EC2 Auto Scaling may need to go above <code>MaxSize</code> to meet your capacity requirements. In this event, Amazon EC2 Auto Scaling will never go above <code>MaxSize</code> by more than your largest instance weight (weights that define how many units each instance contributes to the desired capacity of the group).</p> </note>',
        }),
    )
    .exactOptional(),
  DesiredCapacity: z
    .intersection(
      AutoScalingGroupDesiredCapacitySchema,
      z
        .any()
        .meta({
          description:
            'The desired capacity is the initial capacity of the Auto Scaling group after this operation completes and the capacity it attempts to maintain. This number must be greater than or equal to the minimum size of the group and less than or equal to the maximum size of the group.',
        }),
    )
    .exactOptional(),
  DefaultCooldown: z
    .intersection(
      CooldownSchema,
      z
        .any()
        .meta({
          description:
            '<p> <i>Only needed if you use simple scaling policies.</i> </p> <p>The amount of time, in seconds, between one scaling activity ending and another one starting due to simple scaling policies. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/Cooldown.html">Scaling cooldowns for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  AvailabilityZones: z
    .intersection(
      AvailabilityZonesSchema,
      z.any().meta({ description: 'One or more Availability Zones for the group.' }),
    )
    .exactOptional(),
  HealthCheckType: z
    .intersection(
      XmlStringMaxLen32Schema,
      z
        .any()
        .meta({
          description:
            '<p>A comma-separated value string of one or more health check types.</p> <p>The valid values are <code>EC2</code>, <code>ELB</code>, and <code>VPC_LATTICE</code>. <code>EC2</code> is the default health check and cannot be disabled. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/healthcheck.html">Health checks for Auto Scaling instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Only specify <code>EC2</code> if you must clear a value that was previously set.</p>',
        }),
    )
    .exactOptional(),
  HealthCheckGracePeriod: z
    .intersection(
      HealthCheckGracePeriodSchema,
      z
        .any()
        .meta({
          description:
            'The amount of time, in seconds, that Amazon EC2 Auto Scaling waits before checking the health status of an EC2 instance that has come into service and marking it unhealthy due to a failed health check. This is useful if your instances do not immediately pass their health checks after they enter the <code>InService</code> state. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-check-grace-period.html">Set the health check grace period for an Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
    )
    .exactOptional(),
  PlacementGroup: z
    .intersection(
      XmlStringMaxLen255Schema,
      z
        .any()
        .meta({
          description:
            '<p>The name of an existing placement group into which to launch your instances. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html">Placement groups</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <note> <p>A <i>cluster</i> placement group is a logical grouping of instances within a single Availability Zone. You cannot specify multiple Availability Zones and a cluster placement group. </p> </note>',
        }),
    )
    .exactOptional(),
  VPCZoneIdentifier: z
    .intersection(
      XmlStringMaxLen2047Schema,
      z
        .any()
        .meta({
          description:
            'A comma-separated list of subnet IDs for a virtual private cloud (VPC). If you specify <code>VPCZoneIdentifier</code> with <code>AvailabilityZones</code>, the subnets that you specify must reside in those Availability Zones.',
        }),
    )
    .exactOptional(),
  TerminationPolicies: z
    .intersection(
      TerminationPoliciesSchema,
      z
        .any()
        .meta({
          description:
            '<p>A policy or a list of policies that are used to select the instances to terminate. The policies are executed in the order that you list them. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html">Work with Amazon EC2 Auto Scaling termination policies</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Valid values: <code>Default</code> | <code>AllocationStrategy</code> | <code>ClosestToNextInstanceHour</code> | <code>NewestInstance</code> | <code>OldestInstance</code> | <code>OldestLaunchConfiguration</code> | <code>OldestLaunchTemplate</code> | <code>arn:aws:lambda:region:account-id:function:my-function:my-alias</code> </p>',
        }),
    )
    .exactOptional(),
  NewInstancesProtectedFromScaleIn: z
    .intersection(
      InstanceProtectedSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether newly launched instances are protected from termination by Amazon EC2 Auto Scaling when scaling in. For more information about preventing instances from terminating on scale in, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-instance-protection.html">Using instance scale-in protection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
    )
    .exactOptional(),
  ServiceLinkedRoleARN: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the service-linked role that the Auto Scaling group uses to call other Amazon Web Services on your behalf. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/autoscaling-service-linked-role.html">Service-linked roles</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
    )
    .exactOptional(),
  MaxInstanceLifetime: z
    .intersection(
      MaxInstanceLifetimeSchema,
      z
        .any()
        .meta({
          description:
            'The maximum amount of time, in seconds, that an instance can be in service. The default is null. If specified, the value must be either 0 or a number equal to or greater than 86,400 seconds (1 day). To clear a previously set value, specify a new value of 0. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-max-instance-lifetime.html">Replacing Auto Scaling instances based on maximum instance lifetime</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
    )
    .exactOptional(),
  CapacityRebalance: z
    .intersection(
      CapacityRebalanceEnabledSchema,
      z
        .any()
        .meta({
          description:
            'Enables or disables Capacity Rebalancing. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-capacity-rebalancing.html">Use Capacity Rebalancing to handle Amazon EC2 Spot Interruptions</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
    )
    .exactOptional(),
  Context: z
    .intersection(ContextSchema, z.any().meta({ description: 'Reserved.' }))
    .exactOptional(),
  DesiredCapacityType: z
    .intersection(
      XmlStringMaxLen255Schema,
      z
        .any()
        .meta({
          description:
            '<p>The unit of measurement for the value specified for desired capacity. Amazon EC2 Auto Scaling supports <code>DesiredCapacityType</code> for attribute-based instance type selection only. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-instance-type-requirements.html">Creating an Auto Scaling group using attribute-based instance type selection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>By default, Amazon EC2 Auto Scaling specifies <code>units</code>, which translates into number of instances.</p> <p>Valid values: <code>units</code> | <code>vcpu</code> | <code>memory-mib</code> </p>',
        }),
    )
    .exactOptional(),
  DefaultInstanceWarmup: z
    .intersection(
      DefaultInstanceWarmupSchema,
      z
        .any()
        .meta({
          description:
            '<p>The amount of time, in seconds, until a new instance is considered to have finished initializing and resource consumption to become stable after it enters the <code>InService</code> state. </p> <p>During an instance refresh, Amazon EC2 Auto Scaling waits for the warm-up period after it replaces an instance before it moves on to replacing the next instance. Amazon EC2 Auto Scaling also waits for the warm-up period before aggregating the metrics for new instances with existing instances in the Amazon CloudWatch metrics that are used for scaling, resulting in more reliable usage data. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-default-instance-warmup.html">Set the default instance warmup for an Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <important> <p>To manage various warm-up settings at the group level, we recommend that you set the default instance warmup, <i>even if it is set to 0 seconds</i>. To remove a value that you previously set, include the property but specify <code>-1</code> for the value. However, we strongly recommend keeping the default instance warmup enabled by specifying a value of <code>0</code> or other nominal value.</p> </important>',
        }),
    )
    .exactOptional(),
})

export type UpdateAutoScalingGroupType = z.infer<typeof UpdateAutoScalingGroupTypeSchema>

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

export const getActionAttachInstancesHandler = defineHandler({
  query: z.object({
    InstanceIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(XmlStringMaxLen19Schema),
      )
      .exactOptional(),
    AutoScalingGroupName: z.string().min(1).max(255),
    Action: z.literal('AttachInstances'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionAttachInstancesHandler = defineHandler({
  query: z.object({ Action: z.literal('AttachInstances'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionAttachLoadBalancerTargetGroupsHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    TargetGroupARNs: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(XmlStringMaxLen511Schema),
    ),
    Action: z.literal('AttachLoadBalancerTargetGroups'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionAttachLoadBalancerTargetGroupsHandler = defineHandler({
  query: z.object({
    Action: z.literal('AttachLoadBalancerTargetGroups'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionAttachLoadBalancersHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    LoadBalancerNames: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(XmlStringMaxLen255Schema),
    ),
    Action: z.literal('AttachLoadBalancers'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionAttachLoadBalancersHandler = defineHandler({
  query: z.object({ Action: z.literal('AttachLoadBalancers'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionAttachTrafficSourcesHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    TrafficSources: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TrafficSourceIdentifierSchema),
    ),
    Action: z.literal('AttachTrafficSources'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionAttachTrafficSourcesHandler = defineHandler({
  query: z.object({ Action: z.literal('AttachTrafficSources'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionBatchDeleteScheduledActionHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    ScheduledActionNames: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(XmlStringMaxLen255Schema),
    ),
    Action: z.literal('BatchDeleteScheduledAction'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionBatchDeleteScheduledActionHandler = defineHandler({
  query: z.object({
    Action: z.literal('BatchDeleteScheduledAction'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionBatchPutScheduledUpdateGroupActionHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    ScheduledUpdateGroupActions: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z
          .object({
            ScheduledActionName: z.intersection(
              XmlStringMaxLen255Schema,
              z.any().meta({ description: 'The name of the scaling action.' }),
            ),
            StartTime: z
              .intersection(
                TimestampTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The date and time for the action to start, in YYYY-MM-DDThh:mm:ssZ format in UTC/GMT only and in quotes (for example, <code>"2019-06-01T00:00:00Z"</code>).</p> <p>If you specify <code>Recurrence</code> and <code>StartTime</code>, Amazon EC2 Auto Scaling performs the action at this time, and then performs the action based on the specified recurrence.</p> <p>If you try to schedule the action in the past, Amazon EC2 Auto Scaling returns an error message.</p>',
                  }),
              )
              .exactOptional(),
            EndTime: z
              .intersection(
                TimestampTypeSchema,
                z
                  .any()
                  .meta({
                    description: 'The date and time for the recurring schedule to end, in UTC.',
                  }),
              )
              .exactOptional(),
            Recurrence: z
              .intersection(
                XmlStringMaxLen255Schema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The recurring schedule for the action, in Unix cron syntax format. This format consists of five fields separated by white spaces: [Minute] [Hour] [Day_of_Month] [Month_of_Year] [Day_of_Week]. The value must be in quotes (for example, <code>"30 0 1 1,6,12 *"</code>). For more information about this format, see <a href="http://crontab.org">Crontab</a>.</p> <p>When <code>StartTime</code> and <code>EndTime</code> are specified with <code>Recurrence</code>, they form the boundaries of when the recurring action starts and stops.</p> <p>Cron expressions use Universal Coordinated Time (UTC) by default.</p>',
                  }),
              )
              .exactOptional(),
            MinSize: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.any().meta({ description: 'The minimum size of the Auto Scaling group.' }),
              )
              .exactOptional(),
            MaxSize: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.any().meta({ description: 'The maximum size of the Auto Scaling group.' }),
              )
              .exactOptional(),
            DesiredCapacity: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'The desired capacity is the initial capacity of the Auto Scaling group after the scheduled action runs and the capacity it attempts to maintain.',
                  }),
              )
              .exactOptional(),
            TimeZone: z
              .intersection(
                XmlStringMaxLen255Schema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Specifies the time zone for a cron expression. If a time zone is not provided, UTC is used by default. </p> <p>Valid values are the canonical names of the IANA time zones, derived from the IANA Time Zone Database (such as <code>Etc/GMT+9</code> or <code>Pacific/Tahiti</code>). For more information, see <a href="https://en.wikipedia.org/wiki/List_of_tz_database_time_zones">https://en.wikipedia.org/wiki/List_of_tz_database_time_zones</a>.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Describes information used for one or more scheduled scaling action updates in a <a>BatchPutScheduledUpdateGroupAction</a> operation.',
          }),
      ),
    ),
    Action: z.literal('BatchPutScheduledUpdateGroupAction'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionBatchPutScheduledUpdateGroupActionHandler = defineHandler({
  query: z.object({
    Action: z.literal('BatchPutScheduledUpdateGroupAction'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCancelInstanceRefreshHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    Action: z.literal('CancelInstanceRefresh'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCancelInstanceRefreshHandler = defineHandler({
  query: z.object({ Action: z.literal('CancelInstanceRefresh'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCompleteLifecycleActionHandler = defineHandler({
  query: z.object({
    LifecycleHookName: z
      .string()
      .regex(/[A-Za-z0-9\-_\/]+/)
      .min(1)
      .max(255),
    AutoScalingGroupName: z.string().min(1).max(1600),
    LifecycleActionToken: z.string().length(36).exactOptional(),
    LifecycleActionResult: z.string(),
    InstanceId: z.string().min(1).max(19).exactOptional(),
    Action: z.literal('CompleteLifecycleAction'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCompleteLifecycleActionHandler = defineHandler({
  query: z.object({
    Action: z.literal('CompleteLifecycleAction'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateAutoScalingGroupHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    LaunchConfigurationName: z.string().min(1).max(255).exactOptional(),
    LaunchTemplate: z
      .object({
        LaunchTemplateId: z
          .intersection(
            XmlStringMaxLen255Schema,
            z
              .any()
              .meta({
                description:
                  '<p>The ID of the launch template. To get the template ID, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
              }),
          )
          .exactOptional(),
        LaunchTemplateName: z
          .intersection(
            LaunchTemplateNameSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The name of the launch template. To get the template name, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
              }),
          )
          .exactOptional(),
        Version: z
          .intersection(
            XmlStringMaxLen255Schema,
            z
              .any()
              .meta({
                description:
                  'The version number, <code>$Latest</code>, or <code>$Default</code>. To get the version number, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplateVersions.html">DescribeLaunchTemplateVersions</a> API operation. New launch template versions can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplateVersion.html">CreateLaunchTemplateVersion</a> API. If the value is <code>$Latest</code>, Amazon EC2 Auto Scaling selects the latest version of the launch template when launching instances. If the value is <code>$Default</code>, Amazon EC2 Auto Scaling selects the default version of the launch template when launching instances. The default value is <code>$Default</code>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Describes the launch template and the version of the launch template that Amazon EC2 Auto Scaling uses to launch Amazon EC2 instances. For more information about launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchTemplates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
      })
      .exactOptional(),
    MixedInstancesPolicy: z
      .object({
        LaunchTemplate: z
          .intersection(
            z
              .object({
                LaunchTemplateSpecification: z
                  .intersection(
                    LaunchTemplateSpecificationSchema,
                    z.any().meta({ description: 'The launch template.' }),
                  )
                  .exactOptional(),
                Overrides: z
                  .intersection(
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z
                          .object({
                            InstanceType: z
                              .intersection(
                                XmlStringMaxLen255Schema,
                                z
                                  .any()
                                  .meta({
                                    description:
                                      '<p>The instance type, such as <code>m3.xlarge</code>. You must specify an instance type that is supported in your requested Region and Availability Zones. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>You can specify up to 40 instance types per Auto Scaling group.</p>',
                                  }),
                              )
                              .exactOptional(),
                            WeightedCapacity: z
                              .intersection(
                                XmlStringMaxLen32Schema,
                                z
                                  .any()
                                  .meta({
                                    description:
                                      '<p>If you provide a list of instance types to use, you can specify the number of capacity units provided by each instance type in terms of virtual CPUs, memory, storage, throughput, or other relative performance characteristic. When a Spot or On-Demand Instance is launched, the capacity units count toward the desired capacity. Amazon EC2 Auto Scaling launches instances until the desired capacity is totally fulfilled, even if this results in an overage. For example, if there are two units remaining to fulfill capacity, and Amazon EC2 Auto Scaling can only launch an instance with a <code>WeightedCapacity</code> of five units, the instance is launched, and the desired capacity is exceeded by three units. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-instance-weighting.html">Configuring instance weighting for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. Value must be in the range of 1–999.</p> <p>If you specify a value for <code>WeightedCapacity</code> for one instance type, you must specify a value for <code>WeightedCapacity</code> for all of them.</p> <important> <p>Every Auto Scaling group has three size parameters (<code>DesiredCapacity</code>, <code>MaxSize</code>, and <code>MinSize</code>). Usually, you set these sizes based on a specific number of instances. However, if you configure a mixed instances policy that defines weights for the instance types, you must specify these sizes with the same units that you use for weighting instances. </p> </important>',
                                  }),
                              )
                              .exactOptional(),
                            LaunchTemplateSpecification: z
                              .intersection(
                                LaunchTemplateSpecificationSchema,
                                z
                                  .any()
                                  .meta({
                                    description:
                                      '<p>Provides a launch template for the specified instance type or set of instance requirements. For example, some instance types might require a launch template with a different AMI. If not provided, Amazon EC2 Auto Scaling uses the launch template that\'s specified in the <code>LaunchTemplate</code> definition. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-launch-template-overrides.html">Specifying a different launch template for an instance type</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. </p> <p>You can specify up to 20 launch templates per Auto Scaling group. The launch templates specified in the overrides and in the <code>LaunchTemplate</code> definition count towards this limit.</p>',
                                  }),
                              )
                              .exactOptional(),
                            InstanceRequirements: z
                              .intersection(
                                z
                                  .object({
                                    VCpuCount: z.intersection(
                                      z
                                        .object({
                                          Min: z.intersection(
                                            z.preprocess(
                                              (val) =>
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                  ? Number(val)
                                                  : val,
                                              z.number().int().min(0),
                                            ),
                                            z
                                              .any()
                                              .meta({
                                                description: 'The minimum number of vCPUs.',
                                              }),
                                          ),
                                          Max: z
                                            .intersection(
                                              z.preprocess(
                                                (val) =>
                                                  typeof val === 'string' &&
                                                  /^-?(?:0|[1-9]\d*)$/.test(val)
                                                    ? Number(val)
                                                    : val,
                                                z.number().int().min(0),
                                              ),
                                              z
                                                .any()
                                                .meta({
                                                  description: 'The maximum number of vCPUs.',
                                                }),
                                            )
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'Specifies the minimum and maximum for the <code>VCpuCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                        }),
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            'The minimum and maximum number of vCPUs for an instance type.',
                                        }),
                                    ),
                                    MemoryMiB: z.intersection(
                                      z
                                        .object({
                                          Min: z.intersection(
                                            z.preprocess(
                                              (val) =>
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                  ? Number(val)
                                                  : val,
                                              z.number().int().min(0),
                                            ),
                                            z
                                              .any()
                                              .meta({ description: 'The memory minimum in MiB.' }),
                                          ),
                                          Max: z
                                            .intersection(
                                              z.preprocess(
                                                (val) =>
                                                  typeof val === 'string' &&
                                                  /^-?(?:0|[1-9]\d*)$/.test(val)
                                                    ? Number(val)
                                                    : val,
                                                z.number().int().min(0),
                                              ),
                                              z
                                                .any()
                                                .meta({
                                                  description: 'The memory maximum in MiB.',
                                                }),
                                            )
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'Specifies the minimum and maximum for the <code>MemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                        }),
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            'The minimum and maximum instance memory size for an instance type, in MiB.',
                                        }),
                                    ),
                                    CpuManufacturers: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(CpuManufacturerSchema),
                                        ),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              "<p>Lists which specific CPU manufacturers to include.</p> <ul> <li> <p>For instance types with Intel CPUs, specify <code>intel</code>.</p> </li> <li> <p>For instance types with AMD CPUs, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services CPUs, specify <code>amazon-web-services</code>.</p> </li> </ul> <note> <p>Don't confuse the CPU hardware manufacturer with the CPU hardware architecture. Instances will be launched with a compatible CPU architecture based on the Amazon Machine Image (AMI) that you specify in your launch template. </p> </note> <p>Default: Any manufacturer</p>",
                                          }),
                                      )
                                      .exactOptional(),
                                    MemoryGiBPerVCpu: z
                                      .intersection(
                                        z
                                          .object({
                                            Min: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                      val,
                                                    )
                                                      ? Number(val)
                                                      : val,
                                                  z.number().min(0),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description: 'The memory minimum in GiB.',
                                                  }),
                                              )
                                              .exactOptional(),
                                            Max: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                      val,
                                                    )
                                                      ? Number(val)
                                                      : val,
                                                  z.number().min(0),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description: 'The memory maximum in GiB.',
                                                  }),
                                              )
                                              .exactOptional(),
                                          })
                                          .meta({
                                            description:
                                              'Specifies the minimum and maximum for the <code>MemoryGiBPerVCpu</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                          }),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>The minimum and maximum amount of memory per vCPU for an instance type, in GiB.</p> <p>Default: No minimum or maximum limits</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    ExcludedInstanceTypes: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(ExcludedInstanceSchema).max(400),
                                        ),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              "<p>The instance types to exclude. You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to exclude an instance family, type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>. </p> <p>For example, if you specify <code>c5*</code>, you are excluding the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will exclude all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>ExcludedInstanceTypes</code>, you can't specify <code>AllowedInstanceTypes</code>.</p> </note> <p>Default: No excluded instance types</p>",
                                          }),
                                      )
                                      .exactOptional(),
                                    InstanceGenerations: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(InstanceGenerationSchema),
                                        ),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>Indicates whether current or previous generation instance types are included.</p> <ul> <li> <p>For current generation instance types, specify <code>current</code>. The current generation includes EC2 instance types currently recommended for use. This typically includes the latest two to three generations in each instance family. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </li> <li> <p>For previous generation instance types, specify <code>previous</code>.</p> </li> </ul> <p>Default: Any current or previous generation</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    SpotMaxPricePercentageOverLowestPrice: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                              ? Number(val)
                                              : val,
                                          z.number().int().min(0),
                                        ),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>The price protection threshold for Spot Instances. This is the maximum you’ll pay for a Spot Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>100</code> </p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    OnDemandMaxPricePercentageOverLowestPrice: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                              ? Number(val)
                                              : val,
                                          z.number().int().min(0),
                                        ),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>The price protection threshold for On-Demand Instances. This is the maximum you’ll pay for an On-Demand Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>20</code> </p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    BareMetal: z
                                      .intersection(
                                        BareMetalSchema,
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>Indicates whether bare metal instance types are included, excluded, or required.</p> <p>Default: <code>excluded</code> </p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    BurstablePerformance: z
                                      .intersection(
                                        BurstablePerformanceSchema,
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>Indicates whether burstable performance instance types are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>excluded</code> </p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    RequireHibernateSupport: z
                                      .intersection(
                                        z.stringbool(),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>Indicates whether instance types must provide On-Demand Instance hibernation support.</p> <p>Default: <code>false</code> </p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    NetworkInterfaceCount: z
                                      .intersection(
                                        z
                                          .object({
                                            Min: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)$/.test(val)
                                                      ? Number(val)
                                                      : val,
                                                  z.number().int().min(0),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      'The minimum number of network interfaces.',
                                                  }),
                                              )
                                              .exactOptional(),
                                            Max: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)$/.test(val)
                                                      ? Number(val)
                                                      : val,
                                                  z.number().int().min(0),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      'The maximum number of network interfaces.',
                                                  }),
                                              )
                                              .exactOptional(),
                                          })
                                          .meta({
                                            description:
                                              'Specifies the minimum and maximum for the <code>NetworkInterfaceCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                          }),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>The minimum and maximum number of network interfaces for an instance type.</p> <p>Default: No minimum or maximum limits</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    LocalStorage: z
                                      .intersection(
                                        LocalStorageSchema,
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>Indicates whether instance types with instance store volumes are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>included</code> </p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    LocalStorageTypes: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(LocalStorageTypeSchema),
                                        ),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>Indicates the type of local storage that is required.</p> <ul> <li> <p>For instance types with hard disk drive (HDD) storage, specify <code>hdd</code>.</p> </li> <li> <p>For instance types with solid state drive (SSD) storage, specify <code>ssd</code>.</p> </li> </ul> <p>Default: Any local storage type</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    TotalLocalStorageGB: z
                                      .intersection(
                                        z
                                          .object({
                                            Min: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                      val,
                                                    )
                                                      ? Number(val)
                                                      : val,
                                                  z.number().min(0),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description: 'The storage minimum in GB.',
                                                  }),
                                              )
                                              .exactOptional(),
                                            Max: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                      val,
                                                    )
                                                      ? Number(val)
                                                      : val,
                                                  z.number().min(0),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description: 'The storage maximum in GB.',
                                                  }),
                                              )
                                              .exactOptional(),
                                          })
                                          .meta({
                                            description:
                                              'Specifies the minimum and maximum for the <code>TotalLocalStorageGB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                          }),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>The minimum and maximum total local storage size for an instance type, in GB.</p> <p>Default: No minimum or maximum limits</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    BaselineEbsBandwidthMbps: z
                                      .intersection(
                                        z
                                          .object({
                                            Min: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)$/.test(val)
                                                      ? Number(val)
                                                      : val,
                                                  z.number().int().min(0),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description: 'The minimum value in Mbps.',
                                                  }),
                                              )
                                              .exactOptional(),
                                            Max: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)$/.test(val)
                                                      ? Number(val)
                                                      : val,
                                                  z.number().int().min(0),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description: 'The maximum value in Mbps.',
                                                  }),
                                              )
                                              .exactOptional(),
                                          })
                                          .meta({
                                            description:
                                              'Specifies the minimum and maximum for the <code>BaselineEbsBandwidthMbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                          }),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>The minimum and maximum baseline bandwidth performance for an instance type, in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS–optimized instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: No minimum or maximum limits</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    AcceleratorTypes: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(AcceleratorTypeSchema),
                                        ),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>Lists the accelerator types that must be on an instance type.</p> <ul> <li> <p>For instance types with GPU accelerators, specify <code>gpu</code>.</p> </li> <li> <p>For instance types with FPGA accelerators, specify <code>fpga</code>.</p> </li> <li> <p>For instance types with inference accelerators, specify <code>inference</code>.</p> </li> </ul> <p>Default: Any accelerator type</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    AcceleratorCount: z
                                      .intersection(
                                        z
                                          .object({
                                            Min: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)$/.test(val)
                                                      ? Number(val)
                                                      : val,
                                                  z.number().int().min(0),
                                                ),
                                                z.any().meta({ description: 'The minimum value.' }),
                                              )
                                              .exactOptional(),
                                            Max: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)$/.test(val)
                                                      ? Number(val)
                                                      : val,
                                                  z.number().int().min(0),
                                                ),
                                                z.any().meta({ description: 'The maximum value.' }),
                                              )
                                              .exactOptional(),
                                          })
                                          .meta({
                                            description:
                                              'Specifies the minimum and maximum for the <code>AcceleratorCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                          }),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) for an instance type.</p> <p>To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.</p> <p>Default: No minimum or maximum limits</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    AcceleratorManufacturers: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(AcceleratorManufacturerSchema),
                                        ),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>Indicates whether instance types must have accelerators by specific manufacturers.</p> <ul> <li> <p>For instance types with NVIDIA devices, specify <code>nvidia</code>.</p> </li> <li> <p>For instance types with AMD devices, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services devices, specify <code>amazon-web-services</code>.</p> </li> <li> <p>For instance types with Xilinx devices, specify <code>xilinx</code>.</p> </li> </ul> <p>Default: Any manufacturer</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    AcceleratorNames: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(AcceleratorNameSchema),
                                        ),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>Lists the accelerators that must be on an instance type.</p> <ul> <li> <p>For instance types with NVIDIA A100 GPUs, specify <code>a100</code>.</p> </li> <li> <p>For instance types with NVIDIA V100 GPUs, specify <code>v100</code>.</p> </li> <li> <p>For instance types with NVIDIA K80 GPUs, specify <code>k80</code>.</p> </li> <li> <p>For instance types with NVIDIA T4 GPUs, specify <code>t4</code>.</p> </li> <li> <p>For instance types with NVIDIA M60 GPUs, specify <code>m60</code>.</p> </li> <li> <p>For instance types with AMD Radeon Pro V520 GPUs, specify <code>radeon-pro-v520</code>.</p> </li> <li> <p>For instance types with Xilinx VU9P FPGAs, specify <code>vu9p</code>.</p> </li> </ul> <p>Default: Any accelerator</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    AcceleratorTotalMemoryMiB: z
                                      .intersection(
                                        z
                                          .object({
                                            Min: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)$/.test(val)
                                                      ? Number(val)
                                                      : val,
                                                  z.number().int().min(0),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description: 'The memory minimum in MiB.',
                                                  }),
                                              )
                                              .exactOptional(),
                                            Max: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)$/.test(val)
                                                      ? Number(val)
                                                      : val,
                                                  z.number().int().min(0),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description: 'The memory maximum in MiB.',
                                                  }),
                                              )
                                              .exactOptional(),
                                          })
                                          .meta({
                                            description:
                                              'Specifies the minimum and maximum for the <code>AcceleratorTotalMemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                          }),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>The minimum and maximum total memory size for the accelerators on an instance type, in MiB.</p> <p>Default: No minimum or maximum limits</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    NetworkBandwidthGbps: z
                                      .intersection(
                                        z
                                          .object({
                                            Min: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                      val,
                                                    )
                                                      ? Number(val)
                                                      : val,
                                                  z.number().min(0),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      'The minimum amount of network bandwidth, in gigabits per second (Gbps).',
                                                  }),
                                              )
                                              .exactOptional(),
                                            Max: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                      val,
                                                    )
                                                      ? Number(val)
                                                      : val,
                                                  z.number().min(0),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      'The maximum amount of network bandwidth, in gigabits per second (Gbps).',
                                                  }),
                                              )
                                              .exactOptional(),
                                          })
                                          .meta({
                                            description:
                                              '<p>Specifies the minimum and maximum for the <code>NetworkBandwidthGbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.</p> <note> <p>Setting the minimum bandwidth does not guarantee that your instance will achieve the minimum bandwidth. Amazon EC2 will identify instance types that support the specified minimum bandwidth, but the actual bandwidth of your instance might go below the specified minimum at times. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html#available-instance-bandwidth">Available instance bandwidth</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
                                          }),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).</p> <p>Default: No minimum or maximum limits</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    AllowedInstanceTypes: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(AllowedInstanceTypeSchema).max(400),
                                        ),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              "<p>The instance types to apply your specified attributes against. All other instance types are ignored, even if they match your specified attributes.</p> <p>You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to allow an instance type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>.</p> <p>For example, if you specify <code>c5*</code>, Amazon EC2 Auto Scaling will allow the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will allow all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>AllowedInstanceTypes</code>, you can't specify <code>ExcludedInstanceTypes</code>.</p> </note> <p>Default: All instance types</p>",
                                          }),
                                      )
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      '<p>The attributes for the instance types for a mixed instances policy. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>When you specify multiple attributes, you get instance types that satisfy all of the specified attributes. If you specify multiple values for an attribute, you get instance types that satisfy any of the specified values.</p> <p>To limit the list of instance types from which Amazon EC2 Auto Scaling can identify matching instance types, you can use one of the following parameters, but not both in the same request:</p> <ul> <li> <p> <code>AllowedInstanceTypes</code> - The instance types to include in the list. All other instance types are ignored, even if they match your specified attributes.</p> </li> <li> <p> <code>ExcludedInstanceTypes</code> - The instance types to exclude from the list, even if they match your specified attributes.</p> </li> </ul> <note> <p>You must specify <code>VCpuCount</code> and <code>MemoryMiB</code>. All other attributes are optional. Any unspecified optional attribute is set to its default.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-instance-type-requirements.html">Creating an Auto Scaling group using attribute-based instance type selection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. For help determining which instance types match your attributes before you apply them to your Auto Scaling group, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html#ec2fleet-get-instance-types-from-instance-requirements">Preview instance types with specified attributes</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p>',
                                  }),
                                z
                                  .any()
                                  .meta({
                                    description:
                                      "<p>The instance requirements. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>You can specify up to four separate sets of instance requirements per Auto Scaling group. This is useful for provisioning instances from different Amazon Machine Images (AMIs) in the same Auto Scaling group. To do this, create the AMIs and create a new launch template for each AMI. Then, create a compatible set of instance requirements for each launch template. </p> <note> <p>If you specify <code>InstanceRequirements</code>, you can't specify <code>InstanceType</code>.</p> </note>",
                                  }),
                              )
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              "<p>Use this structure to let Amazon EC2 Auto Scaling do the following when the Auto Scaling group has a mixed instances policy:</p> <ul> <li> <p>Override the instance type that is specified in the launch template.</p> </li> <li> <p>Use multiple instance types.</p> </li> </ul> <p>Specify the instance types that you want, or define your instance requirements instead and let Amazon EC2 Auto Scaling provision the available instance types that meet your requirements. This can provide Amazon EC2 Auto Scaling with a larger selection of instance types to choose from when fulfilling Spot and On-Demand capacities. You can view which instance types are matched before you apply the instance requirements to your Auto Scaling group.</p> <p>After you define your instance requirements, you don't have to keep updating these settings to get new EC2 instance types automatically. Amazon EC2 Auto Scaling uses the instance requirements of the Auto Scaling group to determine whether a new EC2 instance type can be used.</p>",
                          }),
                      ),
                    ),
                    z
                      .any()
                      .meta({
                        description:
                          'Any properties that you specify override the same properties in the launch template.',
                      }),
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  'Use this structure to specify the launch templates and instance types (overrides) for a mixed instances policy.',
              }),
            z
              .any()
              .meta({
                description:
                  'One or more launch templates and the instance types (overrides) that are used to launch EC2 instances to fulfill On-Demand and Spot capacities.',
              }),
          )
          .exactOptional(),
        InstancesDistribution: z
          .intersection(
            z
              .object({
                OnDemandAllocationStrategy: z
                  .intersection(
                    XmlStringSchema,
                    z
                      .any()
                      .meta({
                        description:
                          "<p>The allocation strategy to apply to your On-Demand Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>lowest-price</dt> <dd> <p>Uses price to determine which instance types are the highest priority, launching the lowest priced instance types within an Availability Zone first. This is the default value for Auto Scaling groups that specify <a>InstanceRequirements</a>. </p> </dd> <dt>prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling launches your highest priority instance types first. If all your On-Demand capacity cannot be fulfilled using your highest priority instance type, then Amazon EC2 Auto Scaling launches the remaining capacity using the second priority instance type, and so on. This is the default value for Auto Scaling groups that don't specify <a>InstanceRequirements</a> and cannot be used for groups that do.</p> </dd> </dl>",
                      }),
                  )
                  .exactOptional(),
                OnDemandBaseCapacity: z
                  .intersection(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    z
                      .any()
                      .meta({
                        description:
                          "<p>The minimum amount of the Auto Scaling group's capacity that must be fulfilled by On-Demand Instances. This base portion is launched first as your group scales.</p> <p>This number has the same unit of measurement as the group's desired capacity. If you change the default unit of measurement (number of instances) by specifying weighted capacity values in your launch template overrides list, or by changing the default desired capacity type setting of the group, you must specify this number using the same unit of measurement.</p> <p>Default: 0</p>",
                      }),
                  )
                  .exactOptional(),
                OnDemandPercentageAboveBaseCapacity: z
                  .intersection(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    z
                      .any()
                      .meta({
                        description:
                          '<p>Controls the percentages of On-Demand Instances and Spot Instances for your additional capacity beyond <code>OnDemandBaseCapacity</code>. Expressed as a number (for example, 20 specifies 20% On-Demand Instances, 80% Spot Instances). If set to 100, only On-Demand Instances are used.</p> <p>Default: 100</p>',
                      }),
                  )
                  .exactOptional(),
                SpotAllocationStrategy: z
                  .intersection(
                    XmlStringSchema,
                    z
                      .any()
                      .meta({
                        description:
                          '<p>The allocation strategy to apply to your Spot Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>capacity-optimized</dt> <dd> <p>Requests Spot Instances using pools that are optimally chosen based on the available Spot capacity. This strategy has the lowest risk of interruption. To give certain instance types a higher chance of launching first, use <code>capacity-optimized-prioritized</code>.</p> </dd> <dt>capacity-optimized-prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling honors the instance type priorities on a best effort basis but optimizes for capacity first. Note that if the On-Demand allocation strategy is set to <code>prioritized</code>, the same priority is applied when fulfilling On-Demand capacity. This is not a valid value for Auto Scaling groups that specify <a>InstanceRequirements</a>.</p> </dd> <dt>lowest-price</dt> <dd> <p>Requests Spot Instances using the lowest priced pools within an Availability Zone, across the number of Spot pools that you specify for the <code>SpotInstancePools</code> property. To ensure that your desired capacity is met, you might receive Spot Instances from several pools. This is the default value, but it might lead to high interruption rates because this strategy only considers instance price and not available capacity.</p> </dd> <dt>price-capacity-optimized (recommended)</dt> <dd> <p>The price and capacity optimized allocation strategy looks at both price and capacity to select the Spot Instance pools that are the least likely to be interrupted and have the lowest possible price.</p> </dd> </dl>',
                      }),
                  )
                  .exactOptional(),
                SpotInstancePools: z
                  .intersection(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    z
                      .any()
                      .meta({
                        description:
                          '<p>The number of Spot Instance pools across which to allocate your Spot Instances. The Spot pools are determined from the different instance types in the overrides. Valid only when the <code>SpotAllocationStrategy</code> is <code>lowest-price</code>. Value must be in the range of 1–20.</p> <p>Default: 2</p>',
                      }),
                  )
                  .exactOptional(),
                SpotMaxPrice: z
                  .intersection(
                    MixedInstanceSpotPriceSchema,
                    z
                      .any()
                      .meta({
                        description:
                          '<p>The maximum price per unit hour that you are willing to pay for a Spot Instance. If your maximum price is lower than the Spot price for the instance types that you selected, your Spot Instances are not launched. We do not recommend specifying a maximum price because it can lead to increased interruptions. When Spot Instances launch, you pay the current Spot price. To remove a maximum price that you previously set, include the property but specify an empty string ("") for the value.</p> <important> <p>If you specify a maximum price, your instances will be interrupted more frequently than if you do not specify one.</p> </important> <p>Valid Range: Minimum value of 0.001</p>',
                      }),
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  'Use this structure to specify the distribution of On-Demand Instances and Spot Instances and the allocation strategies used to fulfill On-Demand and Spot capacities for a mixed instances policy.',
              }),
            z.any().meta({ description: 'The instances distribution.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      })
      .exactOptional(),
    InstanceId: z.string().min(1).max(19).exactOptional(),
    MinSize: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    MaxSize: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    DesiredCapacity: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    DefaultCooldown: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    AvailabilityZones: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(XmlStringMaxLen255Schema),
      )
      .exactOptional(),
    LoadBalancerNames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(XmlStringMaxLen255Schema),
      )
      .exactOptional(),
    TargetGroupARNs: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(XmlStringMaxLen511Schema),
      )
      .exactOptional(),
    HealthCheckType: z.string().min(1).max(32).exactOptional(),
    HealthCheckGracePeriod: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    PlacementGroup: z.string().min(1).max(255).exactOptional(),
    VPCZoneIdentifier: z.string().min(1).max(2047).exactOptional(),
    TerminationPolicies: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(XmlStringMaxLen1600Schema),
      )
      .exactOptional(),
    NewInstancesProtectedFromScaleIn: z.stringbool().exactOptional(),
    CapacityRebalance: z.stringbool().exactOptional(),
    LifecycleHookSpecificationList: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              LifecycleHookName: z.intersection(
                AsciiStringMaxLen255Schema,
                z.any().meta({ description: 'The name of the lifecycle hook.' }),
              ),
              LifecycleTransition: z.intersection(
                LifecycleTransitionSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The lifecycle transition. For Auto Scaling groups, there are two major lifecycle transitions.</p> <ul> <li> <p>To create a lifecycle hook for scale-out events, specify <code>autoscaling:EC2_INSTANCE_LAUNCHING</code>.</p> </li> <li> <p>To create a lifecycle hook for scale-in events, specify <code>autoscaling:EC2_INSTANCE_TERMINATING</code>.</p> </li> </ul>',
                  }),
              ),
              NotificationMetadata: z
                .intersection(
                  XmlStringMaxLen1023Schema,
                  z
                    .any()
                    .meta({
                      description:
                        'Additional information that you want to include any time Amazon EC2 Auto Scaling sends a message to the notification target.',
                    }),
                )
                .exactOptional(),
              HeartbeatTimeout: z
                .intersection(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  ),
                  z
                    .any()
                    .meta({
                      description:
                        'The maximum time, in seconds, that can elapse before the lifecycle hook times out. The range is from <code>30</code> to <code>7200</code> seconds. The default value is <code>3600</code> seconds (1 hour).',
                    }),
                )
                .exactOptional(),
              DefaultResult: z
                .intersection(
                  LifecycleActionResultSchema,
                  z
                    .any()
                    .meta({
                      description:
                        '<p>The action the Auto Scaling group takes when the lifecycle hook timeout elapses or if an unexpected failure occurs. The default value is <code>ABANDON</code>.</p> <p>Valid values: <code>CONTINUE</code> | <code>ABANDON</code> </p>',
                    }),
                )
                .exactOptional(),
              NotificationTargetARN: z
                .intersection(
                  NotificationTargetResourceNameSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'The Amazon Resource Name (ARN) of the notification target that Amazon EC2 Auto Scaling sends notifications to when an instance is in a wait state for the lifecycle hook. You can specify an Amazon SNS topic or an Amazon SQS queue.',
                    }),
                )
                .exactOptional(),
              RoleARN: z
                .intersection(
                  XmlStringMaxLen255Schema,
                  z
                    .any()
                    .meta({
                      description:
                        '<p>The ARN of the IAM role that allows the Auto Scaling group to publish to the specified notification target. For information about creating this role, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/prepare-for-lifecycle-notifications.html#lifecycle-hook-notification-target">Configure a notification target for a lifecycle hook</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Valid only if the notification target is an Amazon SNS topic or an Amazon SQS queue.</p>',
                    }),
                )
                .exactOptional(),
            })
            .meta({
              description:
                '<p>Describes information used to specify a lifecycle hook for an Auto Scaling group.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/lifecycle-hooks.html">Amazon EC2 Auto Scaling lifecycle hooks</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
            }),
        ),
      )
      .exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              ResourceId: z
                .intersection(
                  XmlStringSchema,
                  z.any().meta({ description: 'The name of the Auto Scaling group.' }),
                )
                .exactOptional(),
              ResourceType: z
                .intersection(
                  XmlStringSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'The type of resource. The only supported value is <code>auto-scaling-group</code>.',
                    }),
                )
                .exactOptional(),
              Key: z.intersection(TagKeySchema, z.any().meta({ description: 'The tag key.' })),
              Value: z
                .intersection(TagValueSchema, z.any().meta({ description: 'The tag value.' }))
                .exactOptional(),
              PropagateAtLaunch: z
                .intersection(
                  z.stringbool(),
                  z
                    .any()
                    .meta({
                      description:
                        'Determines whether the tag is added to new instances as they are launched in the group.',
                    }),
                )
                .exactOptional(),
            })
            .meta({ description: 'Describes a tag for an Auto Scaling group.' }),
        ),
      )
      .exactOptional(),
    ServiceLinkedRoleARN: z.string().min(1).max(1600).exactOptional(),
    MaxInstanceLifetime: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Context: z.string().exactOptional(),
    DesiredCapacityType: z.string().min(1).max(255).exactOptional(),
    DefaultInstanceWarmup: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    TrafficSources: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TrafficSourceIdentifierSchema),
      )
      .exactOptional(),
    Action: z.literal('CreateAutoScalingGroup'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateAutoScalingGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateAutoScalingGroup'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateLaunchConfigurationHandler = defineHandler({
  query: z.object({
    LaunchConfigurationName: z.string().min(1).max(255),
    ImageId: z.string().min(1).max(255).exactOptional(),
    KeyName: z.string().min(1).max(255).exactOptional(),
    SecurityGroups: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(XmlStringSchema),
      )
      .exactOptional(),
    ClassicLinkVPCId: z.string().min(1).max(255).exactOptional(),
    ClassicLinkVPCSecurityGroups: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(XmlStringMaxLen255Schema),
      )
      .exactOptional(),
    UserData: z.string().max(21847).exactOptional(),
    InstanceId: z.string().min(1).max(19).exactOptional(),
    InstanceType: z.string().min(1).max(255).exactOptional(),
    KernelId: z.string().min(1).max(255).exactOptional(),
    RamdiskId: z.string().min(1).max(255).exactOptional(),
    BlockDeviceMappings: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              VirtualName: z
                .intersection(
                  XmlStringMaxLen255Schema,
                  z
                    .any()
                    .meta({
                      description:
                        'The name of the instance store volume (virtual device) to attach to an instance at launch. The name must be in the form ephemeral<i>X</i> where <i>X</i> is a number starting from zero (0), for example, <code>ephemeral0</code>.',
                    }),
                )
                .exactOptional(),
              DeviceName: z.intersection(
                XmlStringMaxLen255Schema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The device name assigned to the volume (for example, <code>/dev/sdh</code> or <code>xvdh</code>). For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/device_naming.html">Device naming on Linux instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <note> <p>To define a block device mapping, set the device name and exactly one of the following properties: <code>Ebs</code>, <code>NoDevice</code>, or <code>VirtualName</code>.</p> </note>',
                  }),
              ),
              Ebs: z
                .intersection(
                  z
                    .object({
                      SnapshotId: z
                        .intersection(
                          XmlStringMaxLen255Schema,
                          z
                            .any()
                            .meta({
                              description:
                                '<p>The snapshot ID of the volume to use.</p> <p>You must specify either a <code>VolumeSize</code> or a <code>SnapshotId</code>.</p>',
                            }),
                        )
                        .exactOptional(),
                      VolumeSize: z
                        .intersection(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int().min(1).max(16384),
                          ),
                          z
                            .any()
                            .meta({
                              description:
                                '<p>The volume size, in GiBs. The following are the supported volumes sizes for each volume type: </p> <ul> <li> <p> <code>gp2</code> and <code>gp3</code>: 1-16,384</p> </li> <li> <p> <code>io1</code>: 4-16,384</p> </li> <li> <p> <code>st1</code> and <code>sc1</code>: 125-16,384</p> </li> <li> <p> <code>standard</code>: 1-1,024</p> </li> </ul> <p>You must specify either a <code>SnapshotId</code> or a <code>VolumeSize</code>. If you specify both <code>SnapshotId</code> and <code>VolumeSize</code>, the volume size must be equal or greater than the size of the snapshot.</p>',
                            }),
                        )
                        .exactOptional(),
                      VolumeType: z
                        .intersection(
                          BlockDeviceEbsVolumeTypeSchema,
                          z
                            .any()
                            .meta({
                              description:
                                '<p>The volume type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumeTypes.html">Amazon EBS volume types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Valid values: <code>standard</code> | <code>io1</code> | <code>gp2</code> | <code>st1</code> | <code>sc1</code> | <code>gp3</code> </p>',
                            }),
                        )
                        .exactOptional(),
                      DeleteOnTermination: z
                        .intersection(
                          z.stringbool(),
                          z
                            .any()
                            .meta({
                              description:
                                'Indicates whether the volume is deleted on instance termination. For Amazon EC2 Auto Scaling, the default value is <code>true</code>.',
                            }),
                        )
                        .exactOptional(),
                      Iops: z
                        .intersection(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int().min(100).max(20000),
                          ),
                          z
                            .any()
                            .meta({
                              description:
                                '<p>The number of input/output (I/O) operations per second (IOPS) to provision for the volume. For <code>gp3</code> and <code>io1</code> volumes, this represents the number of IOPS that are provisioned for the volume. For <code>gp2</code> volumes, this represents the baseline performance of the volume and the rate at which the volume accumulates I/O credits for bursting. </p> <p>The following are the supported values for each volume type: </p> <ul> <li> <p> <code>gp3</code>: 3,000-16,000 IOPS</p> </li> <li> <p> <code>io1</code>: 100-64,000 IOPS</p> </li> </ul> <p>For <code>io1</code> volumes, we guarantee 64,000 IOPS only for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#ec2-nitro-instances">Instances built on the Nitro System</a>. Other instance families guarantee performance up to 32,000 IOPS. </p> <p> <code>Iops</code> is supported when the volume type is <code>gp3</code> or <code>io1</code> and required only when the volume type is <code>io1</code>. (Not used with <code>standard</code>, <code>gp2</code>, <code>st1</code>, or <code>sc1</code> volumes.) </p>',
                            }),
                        )
                        .exactOptional(),
                      Encrypted: z
                        .intersection(
                          z.stringbool(),
                          z
                            .any()
                            .meta({
                              description:
                                '<p>Specifies whether the volume should be encrypted. Encrypted EBS volumes can only be attached to instances that support Amazon EBS encryption. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#EBSEncryption_supported_instances">Supported instance types</a>. If your AMI uses encrypted volumes, you can also only launch it on supported instance types.</p> <note> <p>If you are creating a volume from a snapshot, you cannot create an unencrypted volume from an encrypted snapshot. Also, you cannot specify a KMS key ID when using a launch configuration.</p> <p>If you enable encryption by default, the EBS volumes that you create are always encrypted, either using the Amazon Web Services managed KMS key or a customer-managed KMS key, regardless of whether the snapshot was encrypted. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-data-protection.html#encryption">Use Amazon Web Services KMS keys to encrypt Amazon EBS volumes</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> </note>',
                            }),
                        )
                        .exactOptional(),
                      Throughput: z
                        .intersection(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int().min(125).max(1000),
                          ),
                          z
                            .any()
                            .meta({
                              description:
                                'The throughput (MiBps) to provision for a <code>gp3</code> volume.',
                            }),
                        )
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Describes information used to set up an Amazon EBS volume specified in a block device mapping.',
                    }),
                  z
                    .any()
                    .meta({
                      description: 'Information to attach an EBS volume to an instance at launch.',
                    }),
                )
                .exactOptional(),
              NoDevice: z
                .intersection(
                  z.stringbool(),
                  z
                    .any()
                    .meta({
                      description:
                        '<p>Setting this value to <code>true</code> prevents a volume that is included in the block device mapping of the AMI from being mapped to the specified device name at launch.</p> <p>If <code>NoDevice</code> is <code>true</code> for the root device, instances might fail the EC2 health check. In that case, Amazon EC2 Auto Scaling launches replacement instances.</p>',
                    }),
                )
                .exactOptional(),
            })
            .meta({ description: 'Describes a block device mapping.' }),
        ),
      )
      .exactOptional(),
    InstanceMonitoring: z
      .object({
        Enabled: z
          .intersection(
            z.stringbool(),
            z
              .any()
              .meta({
                description:
                  'If <code>true</code>, detailed monitoring is enabled. Otherwise, basic monitoring is enabled.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Describes whether detailed monitoring is enabled for the Auto Scaling instances.',
      })
      .exactOptional(),
    SpotPrice: z.string().min(1).max(255).exactOptional(),
    IamInstanceProfile: z.string().min(1).max(1600).exactOptional(),
    EbsOptimized: z.stringbool().exactOptional(),
    AssociatePublicIpAddress: z.stringbool().exactOptional(),
    PlacementTenancy: z.string().min(1).max(64).exactOptional(),
    MetadataOptions: z
      .object({
        HttpTokens: z
          .intersection(
            InstanceMetadataHttpTokensStateSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The state of token usage for your instance metadata requests. If the parameter is not specified in the request, the default state is <code>optional</code>.</p> <p>If the state is <code>optional</code>, you can choose to retrieve instance metadata with or without a signed token header on your request. If you retrieve the IAM role credentials without a token, the version 1.0 role credentials are returned. If you retrieve the IAM role credentials using a valid signed token, the version 2.0 role credentials are returned.</p> <p>If the state is <code>required</code>, you must send a signed token header with any instance metadata retrieval requests. In this state, retrieving the IAM role credentials always returns the version 2.0 credentials; the version 1.0 credentials are not available.</p>',
              }),
          )
          .exactOptional(),
        HttpPutResponseHopLimit: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(64),
            ),
            z
              .any()
              .meta({
                description:
                  '<p>The desired HTTP PUT response hop limit for instance metadata requests. The larger the number, the further instance metadata requests can travel.</p> <p>Default: 1</p>',
              }),
          )
          .exactOptional(),
        HttpEndpoint: z
          .intersection(
            InstanceMetadataEndpointStateSchema,
            z
              .any()
              .meta({
                description:
                  '<p>This parameter enables or disables the HTTP metadata endpoint on your instances. If the parameter is not specified, the default state is <code>enabled</code>.</p> <note> <p>If you specify a value of <code>disabled</code>, you will not be able to access your instance metadata. </p> </note>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The metadata options for the instances. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-config.html#launch-configurations-imds">Configuring the Instance Metadata Options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
      })
      .exactOptional(),
    Action: z.literal('CreateLaunchConfiguration'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateLaunchConfigurationHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateLaunchConfiguration'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateOrUpdateTagsHandler = defineHandler({
  query: z.object({
    Tags: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z
          .object({
            ResourceId: z
              .intersection(
                XmlStringSchema,
                z.any().meta({ description: 'The name of the Auto Scaling group.' }),
              )
              .exactOptional(),
            ResourceType: z
              .intersection(
                XmlStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The type of resource. The only supported value is <code>auto-scaling-group</code>.',
                  }),
              )
              .exactOptional(),
            Key: z.intersection(TagKeySchema, z.any().meta({ description: 'The tag key.' })),
            Value: z
              .intersection(TagValueSchema, z.any().meta({ description: 'The tag value.' }))
              .exactOptional(),
            PropagateAtLaunch: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'Determines whether the tag is added to new instances as they are launched in the group.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a tag for an Auto Scaling group.' }),
      ),
    ),
    Action: z.literal('CreateOrUpdateTags'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateOrUpdateTagsHandler = defineHandler({
  query: z.object({ Action: z.literal('CreateOrUpdateTags'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteAutoScalingGroupHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    ForceDelete: z.stringbool().exactOptional(),
    Action: z.literal('DeleteAutoScalingGroup'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteAutoScalingGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteAutoScalingGroup'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteLaunchConfigurationHandler = defineHandler({
  query: z.object({
    LaunchConfigurationName: z.string().min(1).max(255),
    Action: z.literal('DeleteLaunchConfiguration'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteLaunchConfigurationHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteLaunchConfiguration'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteLifecycleHookHandler = defineHandler({
  query: z.object({
    LifecycleHookName: z
      .string()
      .regex(/[A-Za-z0-9\-_\/]+/)
      .min(1)
      .max(255),
    AutoScalingGroupName: z.string().min(1).max(255),
    Action: z.literal('DeleteLifecycleHook'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteLifecycleHookHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteLifecycleHook'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteNotificationConfigurationHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    TopicARN: z.string().min(1).max(255),
    Action: z.literal('DeleteNotificationConfiguration'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteNotificationConfigurationHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteNotificationConfiguration'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeletePolicyHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255).exactOptional(),
    PolicyName: z.string().min(1).max(1600),
    Action: z.literal('DeletePolicy'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeletePolicyHandler = defineHandler({
  query: z.object({ Action: z.literal('DeletePolicy'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteScheduledActionHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    ScheduledActionName: z.string().min(1).max(255),
    Action: z.literal('DeleteScheduledAction'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteScheduledActionHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteScheduledAction'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteTagsHandler = defineHandler({
  query: z.object({
    Tags: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z
          .object({
            ResourceId: z
              .intersection(
                XmlStringSchema,
                z.any().meta({ description: 'The name of the Auto Scaling group.' }),
              )
              .exactOptional(),
            ResourceType: z
              .intersection(
                XmlStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The type of resource. The only supported value is <code>auto-scaling-group</code>.',
                  }),
              )
              .exactOptional(),
            Key: z.intersection(TagKeySchema, z.any().meta({ description: 'The tag key.' })),
            Value: z
              .intersection(TagValueSchema, z.any().meta({ description: 'The tag value.' }))
              .exactOptional(),
            PropagateAtLaunch: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'Determines whether the tag is added to new instances as they are launched in the group.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a tag for an Auto Scaling group.' }),
      ),
    ),
    Action: z.literal('DeleteTags'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteTagsHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteTags'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteWarmPoolHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    ForceDelete: z.stringbool().exactOptional(),
    Action: z.literal('DeleteWarmPool'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteWarmPoolHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteWarmPool'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeAccountLimitsHandler = defineHandler({
  query: z.object({ Action: z.literal('DescribeAccountLimits'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeAccountLimitsHandler = defineHandler({
  query: z.object({ Action: z.literal('DescribeAccountLimits'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeAdjustmentTypesHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeAdjustmentTypes'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeAdjustmentTypesHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeAdjustmentTypes'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeAutoScalingGroupsHandler = defineHandler({
  query: z.object({
    AutoScalingGroupNames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(XmlStringMaxLen255Schema),
      )
      .exactOptional(),
    NextToken: z.string().exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Filters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              Name: z
                .intersection(
                  XmlStringSchema,
                  z
                    .any()
                    .meta({
                      description:
                        "<p>The name of the filter.</p> <p>The valid values for <code>Name</code> depend on which API operation you're using with the filter (<a>DescribeAutoScalingGroups</a> or <a>DescribeTags</a>).</p> <p> <b>DescribeAutoScalingGroups</b> </p> <p>Valid values for <code>Name</code> include the following: </p> <ul> <li> <p> <code>tag-key</code> - Accepts tag keys. The results only include information about the Auto Scaling groups associated with these tag keys. </p> </li> <li> <p> <code>tag-value</code> - Accepts tag values. The results only include information about the Auto Scaling groups associated with these tag values. </p> </li> <li> <p> <code>tag:&lt;key&gt;</code> - Accepts the key/value combination of the tag. Use the tag key in the filter name and the tag value as the filter value. The results only include information about the Auto Scaling groups associated with the specified key/value combination. </p> </li> </ul> <p> <b>DescribeTags</b> </p> <p>Valid values for <code>Name</code> include the following: </p> <ul> <li> <p> <code>auto-scaling-group</code> - Accepts the names of Auto Scaling groups. The results only include information about the tags associated with these Auto Scaling groups. </p> </li> <li> <p> <code>key</code> - Accepts tag keys. The results only include information about the tags associated with these tag keys. </p> </li> <li> <p> <code>value</code> - Accepts tag values. The results only include information about the tags associated with these tag values. </p> </li> <li> <p> <code>propagate-at-launch</code> - Accepts a Boolean value, which specifies whether tags propagate to instances at launch. The results only include information about the tags associated with the specified Boolean value. </p> </li> </ul>",
                    }),
                )
                .exactOptional(),
              Values: z
                .intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(XmlStringSchema),
                  ),
                  z
                    .any()
                    .meta({
                      description:
                        '<p>One or more filter values. Filter values are case-sensitive. </p> <p>If you specify multiple values for a filter, the values are automatically logically joined with an <code>OR</code>, and the request returns all results that match any of the specified values. For example, specify "tag:environment" for the filter name and "production,development" for the filter values to find Auto Scaling groups with the tag "environment=production" or "environment=development".</p>',
                    }),
                )
                .exactOptional(),
            })
            .meta({
              description:
                '<p>Describes a filter that is used to return a more specific list of results from a describe operation.</p> <p>If you specify multiple filters, the filters are automatically logically joined with an <code>AND</code>, and the request returns only the results that match all of the specified filters. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-tagging.html">Tag Auto Scaling groups and instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
            }),
        ),
      )
      .exactOptional(),
    Action: z.literal('DescribeAutoScalingGroups'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeAutoScalingGroupsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
    Action: z.literal('DescribeAutoScalingGroups'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeAutoScalingInstancesHandler = defineHandler({
  query: z.object({
    InstanceIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(XmlStringMaxLen19Schema),
      )
      .exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    NextToken: z.string().exactOptional(),
    Action: z.literal('DescribeAutoScalingInstances'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeAutoScalingInstancesHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
    Action: z.literal('DescribeAutoScalingInstances'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeAutoScalingNotificationTypesHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeAutoScalingNotificationTypes'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeAutoScalingNotificationTypesHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeAutoScalingNotificationTypes'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeInstanceRefreshesHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    InstanceRefreshIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(XmlStringMaxLen255Schema),
      )
      .exactOptional(),
    NextToken: z.string().exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Action: z.literal('DescribeInstanceRefreshes'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeInstanceRefreshesHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeInstanceRefreshes'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeLaunchConfigurationsHandler = defineHandler({
  query: z.object({
    LaunchConfigurationNames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(XmlStringMaxLen255Schema),
      )
      .exactOptional(),
    NextToken: z.string().exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Action: z.literal('DescribeLaunchConfigurations'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeLaunchConfigurationsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
    Action: z.literal('DescribeLaunchConfigurations'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeLifecycleHookTypesHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeLifecycleHookTypes'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeLifecycleHookTypesHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeLifecycleHookTypes'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeLifecycleHooksHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    LifecycleHookNames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AsciiStringMaxLen255Schema).max(50),
      )
      .exactOptional(),
    Action: z.literal('DescribeLifecycleHooks'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeLifecycleHooksHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeLifecycleHooks'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeLoadBalancerTargetGroupsHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    NextToken: z.string().exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Action: z.literal('DescribeLoadBalancerTargetGroups'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeLoadBalancerTargetGroupsHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeLoadBalancerTargetGroups'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeLoadBalancersHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    NextToken: z.string().exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Action: z.literal('DescribeLoadBalancers'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeLoadBalancersHandler = defineHandler({
  query: z.object({ Action: z.literal('DescribeLoadBalancers'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeMetricCollectionTypesHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeMetricCollectionTypes'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeMetricCollectionTypesHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeMetricCollectionTypes'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeNotificationConfigurationsHandler = defineHandler({
  query: z.object({
    AutoScalingGroupNames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(XmlStringMaxLen255Schema),
      )
      .exactOptional(),
    NextToken: z.string().exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Action: z.literal('DescribeNotificationConfigurations'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeNotificationConfigurationsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
    Action: z.literal('DescribeNotificationConfigurations'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribePoliciesHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255).exactOptional(),
    PolicyNames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ResourceNameSchema),
      )
      .exactOptional(),
    PolicyTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(XmlStringMaxLen64Schema),
      )
      .exactOptional(),
    NextToken: z.string().exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Action: z.literal('DescribePolicies'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribePoliciesHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
    Action: z.literal('DescribePolicies'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeScalingActivitiesHandler = defineHandler({
  query: z.object({
    ActivityIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(XmlStringSchema),
      )
      .exactOptional(),
    AutoScalingGroupName: z.string().min(1).max(255).exactOptional(),
    IncludeDeletedGroups: z.stringbool().exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    NextToken: z.string().exactOptional(),
    Action: z.literal('DescribeScalingActivities'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeScalingActivitiesHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
    Action: z.literal('DescribeScalingActivities'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeScalingProcessTypesHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeScalingProcessTypes'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeScalingProcessTypesHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeScalingProcessTypes'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeScheduledActionsHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255).exactOptional(),
    ScheduledActionNames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(XmlStringMaxLen255Schema),
      )
      .exactOptional(),
    StartTime: z.iso.datetime({ offset: true }).exactOptional(),
    EndTime: z.iso.datetime({ offset: true }).exactOptional(),
    NextToken: z.string().exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Action: z.literal('DescribeScheduledActions'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeScheduledActionsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
    Action: z.literal('DescribeScheduledActions'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeTagsHandler = defineHandler({
  query: z.object({
    Filters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              Name: z
                .intersection(
                  XmlStringSchema,
                  z
                    .any()
                    .meta({
                      description:
                        "<p>The name of the filter.</p> <p>The valid values for <code>Name</code> depend on which API operation you're using with the filter (<a>DescribeAutoScalingGroups</a> or <a>DescribeTags</a>).</p> <p> <b>DescribeAutoScalingGroups</b> </p> <p>Valid values for <code>Name</code> include the following: </p> <ul> <li> <p> <code>tag-key</code> - Accepts tag keys. The results only include information about the Auto Scaling groups associated with these tag keys. </p> </li> <li> <p> <code>tag-value</code> - Accepts tag values. The results only include information about the Auto Scaling groups associated with these tag values. </p> </li> <li> <p> <code>tag:&lt;key&gt;</code> - Accepts the key/value combination of the tag. Use the tag key in the filter name and the tag value as the filter value. The results only include information about the Auto Scaling groups associated with the specified key/value combination. </p> </li> </ul> <p> <b>DescribeTags</b> </p> <p>Valid values for <code>Name</code> include the following: </p> <ul> <li> <p> <code>auto-scaling-group</code> - Accepts the names of Auto Scaling groups. The results only include information about the tags associated with these Auto Scaling groups. </p> </li> <li> <p> <code>key</code> - Accepts tag keys. The results only include information about the tags associated with these tag keys. </p> </li> <li> <p> <code>value</code> - Accepts tag values. The results only include information about the tags associated with these tag values. </p> </li> <li> <p> <code>propagate-at-launch</code> - Accepts a Boolean value, which specifies whether tags propagate to instances at launch. The results only include information about the tags associated with the specified Boolean value. </p> </li> </ul>",
                    }),
                )
                .exactOptional(),
              Values: z
                .intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(XmlStringSchema),
                  ),
                  z
                    .any()
                    .meta({
                      description:
                        '<p>One or more filter values. Filter values are case-sensitive. </p> <p>If you specify multiple values for a filter, the values are automatically logically joined with an <code>OR</code>, and the request returns all results that match any of the specified values. For example, specify "tag:environment" for the filter name and "production,development" for the filter values to find Auto Scaling groups with the tag "environment=production" or "environment=development".</p>',
                    }),
                )
                .exactOptional(),
            })
            .meta({
              description:
                '<p>Describes a filter that is used to return a more specific list of results from a describe operation.</p> <p>If you specify multiple filters, the filters are automatically logically joined with an <code>AND</code>, and the request returns only the results that match all of the specified filters. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-tagging.html">Tag Auto Scaling groups and instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
            }),
        ),
      )
      .exactOptional(),
    NextToken: z.string().exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Action: z.literal('DescribeTags'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeTagsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
    Action: z.literal('DescribeTags'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeTerminationPolicyTypesHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeTerminationPolicyTypes'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeTerminationPolicyTypesHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeTerminationPolicyTypes'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeTrafficSourcesHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    TrafficSourceType: z.string().min(1).max(255).exactOptional(),
    NextToken: z.string().exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Action: z.literal('DescribeTrafficSources'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeTrafficSourcesHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
    Action: z.literal('DescribeTrafficSources'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeWarmPoolHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    NextToken: z.string().exactOptional(),
    Action: z.literal('DescribeWarmPool'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeWarmPoolHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
    Action: z.literal('DescribeWarmPool'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDetachInstancesHandler = defineHandler({
  query: z.object({
    InstanceIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(XmlStringMaxLen19Schema),
      )
      .exactOptional(),
    AutoScalingGroupName: z.string().min(1).max(255),
    ShouldDecrementDesiredCapacity: z.stringbool(),
    Action: z.literal('DetachInstances'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDetachInstancesHandler = defineHandler({
  query: z.object({ Action: z.literal('DetachInstances'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDetachLoadBalancerTargetGroupsHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    TargetGroupARNs: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(XmlStringMaxLen511Schema),
    ),
    Action: z.literal('DetachLoadBalancerTargetGroups'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDetachLoadBalancerTargetGroupsHandler = defineHandler({
  query: z.object({
    Action: z.literal('DetachLoadBalancerTargetGroups'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDetachLoadBalancersHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    LoadBalancerNames: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(XmlStringMaxLen255Schema),
    ),
    Action: z.literal('DetachLoadBalancers'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDetachLoadBalancersHandler = defineHandler({
  query: z.object({ Action: z.literal('DetachLoadBalancers'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDetachTrafficSourcesHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    TrafficSources: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TrafficSourceIdentifierSchema),
    ),
    Action: z.literal('DetachTrafficSources'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDetachTrafficSourcesHandler = defineHandler({
  query: z.object({ Action: z.literal('DetachTrafficSources'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDisableMetricsCollectionHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    Metrics: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(XmlStringMaxLen255Schema),
      )
      .exactOptional(),
    Action: z.literal('DisableMetricsCollection'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDisableMetricsCollectionHandler = defineHandler({
  query: z.object({
    Action: z.literal('DisableMetricsCollection'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionEnableMetricsCollectionHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    Metrics: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(XmlStringMaxLen255Schema),
      )
      .exactOptional(),
    Granularity: z.string().min(1).max(255),
    Action: z.literal('EnableMetricsCollection'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionEnableMetricsCollectionHandler = defineHandler({
  query: z.object({
    Action: z.literal('EnableMetricsCollection'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionEnterStandbyHandler = defineHandler({
  query: z.object({
    InstanceIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(XmlStringMaxLen19Schema),
      )
      .exactOptional(),
    AutoScalingGroupName: z.string().min(1).max(255),
    ShouldDecrementDesiredCapacity: z.stringbool(),
    Action: z.literal('EnterStandby'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionEnterStandbyHandler = defineHandler({
  query: z.object({ Action: z.literal('EnterStandby'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionExecutePolicyHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255).exactOptional(),
    PolicyName: z.string().min(1).max(1600),
    HonorCooldown: z.stringbool().exactOptional(),
    MetricValue: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    BreachThreshold: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    Action: z.literal('ExecutePolicy'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionExecutePolicyHandler = defineHandler({
  query: z.object({ Action: z.literal('ExecutePolicy'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionExitStandbyHandler = defineHandler({
  query: z.object({
    InstanceIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(XmlStringMaxLen19Schema),
      )
      .exactOptional(),
    AutoScalingGroupName: z.string().min(1).max(255),
    Action: z.literal('ExitStandby'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionExitStandbyHandler = defineHandler({
  query: z.object({ Action: z.literal('ExitStandby'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionGetPredictiveScalingForecastHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    PolicyName: z.string().min(1).max(255),
    StartTime: z.iso.datetime({ offset: true }),
    EndTime: z.iso.datetime({ offset: true }),
    Action: z.literal('GetPredictiveScalingForecast'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionGetPredictiveScalingForecastHandler = defineHandler({
  query: z.object({
    Action: z.literal('GetPredictiveScalingForecast'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionPutLifecycleHookHandler = defineHandler({
  query: z.object({
    LifecycleHookName: z
      .string()
      .regex(/[A-Za-z0-9\-_\/]+/)
      .min(1)
      .max(255),
    AutoScalingGroupName: z.string().min(1).max(255),
    LifecycleTransition: z.string().exactOptional(),
    RoleARN: z.string().min(1).max(255).exactOptional(),
    NotificationTargetARN: z.string().min(0).max(255).exactOptional(),
    NotificationMetadata: z.string().min(1).max(1023).exactOptional(),
    HeartbeatTimeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    DefaultResult: z.string().exactOptional(),
    Action: z.literal('PutLifecycleHook'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionPutLifecycleHookHandler = defineHandler({
  query: z.object({ Action: z.literal('PutLifecycleHook'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionPutNotificationConfigurationHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    TopicARN: z.string().min(1).max(255),
    NotificationTypes: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(XmlStringMaxLen255Schema),
    ),
    Action: z.literal('PutNotificationConfiguration'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionPutNotificationConfigurationHandler = defineHandler({
  query: z.object({
    Action: z.literal('PutNotificationConfiguration'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionPutScalingPolicyHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    PolicyName: z.string().min(1).max(255),
    PolicyType: z.string().min(1).max(64).exactOptional(),
    AdjustmentType: z.string().min(1).max(255).exactOptional(),
    MinAdjustmentStep: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ deprecated: true })
      .exactOptional(),
    MinAdjustmentMagnitude: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ScalingAdjustment: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Cooldown: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    MetricAggregationType: z.string().min(1).max(32).exactOptional(),
    StepAdjustments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              MetricIntervalLowerBound: z
                .intersection(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  ),
                  z
                    .any()
                    .meta({
                      description:
                        'The lower bound for the difference between the alarm threshold and the CloudWatch metric. If the metric value is above the breach threshold, the lower bound is inclusive (the metric must be greater than or equal to the threshold plus the lower bound). Otherwise, it is exclusive (the metric must be greater than the threshold plus the lower bound). A null value indicates negative infinity.',
                    }),
                )
                .exactOptional(),
              MetricIntervalUpperBound: z
                .intersection(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  ),
                  z
                    .any()
                    .meta({
                      description:
                        '<p>The upper bound for the difference between the alarm threshold and the CloudWatch metric. If the metric value is above the breach threshold, the upper bound is exclusive (the metric must be less than the threshold plus the upper bound). Otherwise, it is inclusive (the metric must be less than or equal to the threshold plus the upper bound). A null value indicates positive infinity.</p> <p>The upper bound must be greater than the lower bound.</p>',
                    }),
                )
                .exactOptional(),
              ScalingAdjustment: z.intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'The amount by which to scale, based on the specified adjustment type. A positive value adds to the current capacity while a negative number removes from the current capacity. For exact capacity, you must specify a non-negative value.',
                  }),
              ),
            })
            .meta({
              description:
                '<p>Describes information used to create a step adjustment for a step scaling policy.</p> <p>For the following examples, suppose that you have an alarm with a breach threshold of 50:</p> <ul> <li> <p>To trigger the adjustment when the metric is greater than or equal to 50 and less than 60, specify a lower bound of 0 and an upper bound of 10.</p> </li> <li> <p>To trigger the adjustment when the metric is greater than 40 and less than or equal to 50, specify a lower bound of -10 and an upper bound of 0.</p> </li> </ul> <p>There are a few rules for the step adjustments for your step policy:</p> <ul> <li> <p>The ranges of your step adjustments can\'t overlap or have a gap.</p> </li> <li> <p>At most, one step adjustment can have a null lower bound. If one step adjustment has a negative lower bound, then there must be a step adjustment with a null lower bound.</p> </li> <li> <p>At most, one step adjustment can have a null upper bound. If one step adjustment has a positive upper bound, then there must be a step adjustment with a null upper bound.</p> </li> <li> <p>The upper and lower bound can\'t be null in the same step adjustment.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html#as-scaling-steps">Step adjustments</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
            }),
        ),
      )
      .exactOptional(),
    EstimatedInstanceWarmup: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    TargetTrackingConfiguration: z
      .object({
        PredefinedMetricSpecification: z
          .intersection(
            PredefinedMetricSpecificationSchema,
            z
              .any()
              .meta({
                description:
                  'A predefined metric. You must specify either a predefined metric or a customized metric.',
              }),
          )
          .exactOptional(),
        CustomizedMetricSpecification: z
          .intersection(
            z
              .object({
                MetricName: z
                  .intersection(
                    MetricNameSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'The name of the metric. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
                      }),
                  )
                  .exactOptional(),
                Namespace: z
                  .intersection(
                    MetricNamespaceSchema,
                    z.any().meta({ description: 'The namespace of the metric.' }),
                  )
                  .exactOptional(),
                Dimensions: z
                  .intersection(
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(MetricDimensionSchema),
                    ),
                    z
                      .any()
                      .meta({
                        description:
                          '<p>The dimensions of the metric.</p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                      }),
                  )
                  .exactOptional(),
                Statistic: z
                  .intersection(
                    MetricStatisticSchema,
                    z.any().meta({ description: 'The statistic of the metric.' }),
                  )
                  .exactOptional(),
                Unit: z
                  .intersection(
                    MetricUnitSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'The unit of the metric. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                      }),
                  )
                  .exactOptional(),
                Metrics: z
                  .intersection(
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z
                          .object({
                            Id: z.intersection(
                              XmlStringMaxLen255Schema,
                              z
                                .any()
                                .meta({
                                  description:
                                    "A short name that identifies the object's results in the response. This name must be unique among all <code>TargetTrackingMetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
                                }),
                            ),
                            Expression: z
                              .intersection(
                                XmlStringMaxLen2047Schema,
                                z
                                  .any()
                                  .meta({
                                    description:
                                      '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>TargetTrackingMetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                  }),
                              )
                              .exactOptional(),
                            MetricStat: z
                              .intersection(
                                z
                                  .object({
                                    Metric: z.intersection(
                                      z
                                        .object({
                                          Namespace: z.intersection(
                                            MetricNamespaceSchema,
                                            z
                                              .any()
                                              .meta({
                                                description:
                                                  'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
                                              }),
                                          ),
                                          MetricName: z.intersection(
                                            MetricNameSchema,
                                            z
                                              .any()
                                              .meta({ description: 'The name of the metric.' }),
                                          ),
                                          Dimensions: z
                                            .intersection(
                                              z.preprocess(
                                                (val) =>
                                                  val === undefined || Array.isArray(val)
                                                    ? val
                                                    : [val],
                                                z.array(MetricDimensionSchema),
                                              ),
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                                                }),
                                            )
                                            .exactOptional(),
                                        })
                                        .meta({ description: 'Represents a specific metric. ' }),
                                      z.any().meta({ description: 'The metric to use.' }),
                                    ),
                                    Stat: z.intersection(
                                      XmlStringMetricStatSchema,
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metric for scaling is <code>Average</code>.</p>',
                                        }),
                                    ),
                                    Unit: z
                                      .intersection(
                                        MetricUnitSchema,
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                                          }),
                                      )
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      '<p>This structure defines the CloudWatch metric to return, along with the statistic and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
                                  }),
                                z
                                  .any()
                                  .meta({
                                    description:
                                      '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>TargetTrackingMetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                  }),
                              )
                              .exactOptional(),
                            Label: z
                              .intersection(
                                XmlStringMetricLabelSchema,
                                z
                                  .any()
                                  .meta({
                                    description:
                                      'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
                                  }),
                              )
                              .exactOptional(),
                            ReturnData: z
                              .intersection(
                                z.stringbool(),
                                z
                                  .any()
                                  .meta({
                                    description:
                                      '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
                                  }),
                              )
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.',
                          }),
                      ),
                    ),
                    z
                      .any()
                      .meta({
                        description:
                          'The metrics to include in the target tracking scaling policy, as a metric data query. This can include both raw metric and metric math expressions.',
                      }),
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  '<p>Represents a CloudWatch metric of your choosing for a target tracking scaling policy to use with Amazon EC2 Auto Scaling.</p> <p>To create your customized metric specification:</p> <ul> <li> <p>Add values for each required property from CloudWatch. You can use an existing metric, or a new metric that you create. To use your own metric, you must first publish the metric to CloudWatch. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html">Publish custom metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </li> <li> <p>Choose a metric that changes proportionally with capacity. The value of the metric should increase or decrease in inverse proportion to the number of capacity units. That is, the value of the metric should decrease when capacity increases.</p> </li> </ul> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a>.</p> <note> <p>Each individual service provides information about the metrics, namespace, and dimensions they use. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </note>',
              }),
            z
              .any()
              .meta({
                description:
                  'A customized metric. You must specify either a predefined metric or a customized metric.',
              }),
          )
          .exactOptional(),
        TargetValue: z.intersection(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          ),
          z
            .any()
            .meta({
              description:
                '<p>The target value for the metric.</p> <note> <p>Some metrics are based on a count instead of a percentage, such as the request count for an Application Load Balancer or the number of messages in an SQS queue. If the scaling policy specifies one of these metrics, specify the target utilization as the optimal average request or message count per instance during any one-minute interval. </p> </note>',
            }),
        ),
        DisableScaleIn: z
          .intersection(
            z.stringbool(),
            z
              .any()
              .meta({
                description:
                  "Indicates whether scaling in by the target tracking scaling policy is disabled. If scaling in is disabled, the target tracking scaling policy doesn't remove instances from the Auto Scaling group. Otherwise, the target tracking scaling policy can remove instances from the Auto Scaling group. The default is <code>false</code>.",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Represents a target tracking scaling policy configuration to use with Amazon EC2 Auto Scaling.',
      })
      .exactOptional(),
    Enabled: z.stringbool().exactOptional(),
    PredictiveScalingConfiguration: z
      .object({
        MetricSpecifications: z.intersection(
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .object({
                  TargetValue: z.intersection(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    ),
                    z
                      .any()
                      .meta({
                        description:
                          '<p>Specifies the target utilization.</p> <note> <p>Some metrics are based on a count instead of a percentage, such as the request count for an Application Load Balancer or the number of messages in an SQS queue. If the scaling policy specifies one of these metrics, specify the target utilization as the optimal average request or message count per instance during any one-minute interval. </p> </note>',
                      }),
                  ),
                  PredefinedMetricPairSpecification: z
                    .intersection(
                      PredictiveScalingPredefinedMetricPairSchema,
                      z
                        .any()
                        .meta({
                          description:
                            'The predefined metric pair specification from which Amazon EC2 Auto Scaling determines the appropriate scaling metric and load metric to use.',
                        }),
                    )
                    .exactOptional(),
                  PredefinedScalingMetricSpecification: z
                    .intersection(
                      PredictiveScalingPredefinedScalingMetricSchema,
                      z.any().meta({ description: 'The predefined scaling metric specification.' }),
                    )
                    .exactOptional(),
                  PredefinedLoadMetricSpecification: z
                    .intersection(
                      PredictiveScalingPredefinedLoadMetricSchema,
                      z.any().meta({ description: 'The predefined load metric specification.' }),
                    )
                    .exactOptional(),
                  CustomizedScalingMetricSpecification: z
                    .intersection(
                      z
                        .object({
                          MetricDataQueries: z.intersection(
                            z.preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(
                                z
                                  .object({
                                    Id: z.intersection(
                                      XmlStringMaxLen255Schema,
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            "A short name that identifies the object's results in the response. This name must be unique among all <code>MetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
                                        }),
                                    ),
                                    Expression: z
                                      .intersection(
                                        XmlStringMaxLen1023Schema,
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    MetricStat: z
                                      .intersection(
                                        z
                                          .object({
                                            Metric: z.intersection(
                                              z
                                                .object({
                                                  Namespace: z.intersection(
                                                    MetricNamespaceSchema,
                                                    z
                                                      .any()
                                                      .meta({
                                                        description:
                                                          'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
                                                      }),
                                                  ),
                                                  MetricName: z.intersection(
                                                    MetricNameSchema,
                                                    z
                                                      .any()
                                                      .meta({
                                                        description: 'The name of the metric.',
                                                      }),
                                                  ),
                                                  Dimensions: z
                                                    .intersection(
                                                      z.preprocess(
                                                        (val) =>
                                                          val === undefined || Array.isArray(val)
                                                            ? val
                                                            : [val],
                                                        z.array(MetricDimensionSchema),
                                                      ),
                                                      z
                                                        .any()
                                                        .meta({
                                                          description:
                                                            '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                                                        }),
                                                    )
                                                    .exactOptional(),
                                                })
                                                .meta({
                                                  description: 'Represents a specific metric. ',
                                                }),
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    'The CloudWatch metric to return, including the metric name, namespace, and dimensions. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
                                                }),
                                            ),
                                            Stat: z.intersection(
                                              XmlStringMetricStatSchema,
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metrics for predictive scaling are <code>Average</code> and <code>Sum</code>.</p>',
                                                }),
                                            ),
                                            Unit: z
                                              .intersection(
                                                MetricUnitSchema,
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                                                  }),
                                              )
                                              .exactOptional(),
                                          })
                                          .meta({
                                            description:
                                              '<p>This structure defines the CloudWatch metric to return, along with the statistic, period, and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
                                          }),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    Label: z
                                      .intersection(
                                        XmlStringMetricLabelSchema,
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
                                          }),
                                      )
                                      .exactOptional(),
                                    ReturnData: z
                                      .intersection(
                                        z.stringbool(),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      '<p>The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.</p> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                                  }),
                              ),
                            ),
                            z
                              .any()
                              .meta({
                                description:
                                  'One or more metric data queries to provide the data points for a scaling metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
                              }),
                          ),
                        })
                        .meta({
                          description:
                            'Describes a custom scaling metric for a predictive scaling policy.',
                        }),
                      z.any().meta({ description: 'The customized scaling metric specification.' }),
                    )
                    .exactOptional(),
                  CustomizedLoadMetricSpecification: z
                    .intersection(
                      z
                        .object({
                          MetricDataQueries: z.intersection(
                            z.preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(
                                z
                                  .object({
                                    Id: z.intersection(
                                      XmlStringMaxLen255Schema,
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            "A short name that identifies the object's results in the response. This name must be unique among all <code>MetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
                                        }),
                                    ),
                                    Expression: z
                                      .intersection(
                                        XmlStringMaxLen1023Schema,
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    MetricStat: z
                                      .intersection(
                                        z
                                          .object({
                                            Metric: z.intersection(
                                              z
                                                .object({
                                                  Namespace: z.intersection(
                                                    MetricNamespaceSchema,
                                                    z
                                                      .any()
                                                      .meta({
                                                        description:
                                                          'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
                                                      }),
                                                  ),
                                                  MetricName: z.intersection(
                                                    MetricNameSchema,
                                                    z
                                                      .any()
                                                      .meta({
                                                        description: 'The name of the metric.',
                                                      }),
                                                  ),
                                                  Dimensions: z
                                                    .intersection(
                                                      z.preprocess(
                                                        (val) =>
                                                          val === undefined || Array.isArray(val)
                                                            ? val
                                                            : [val],
                                                        z.array(MetricDimensionSchema),
                                                      ),
                                                      z
                                                        .any()
                                                        .meta({
                                                          description:
                                                            '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                                                        }),
                                                    )
                                                    .exactOptional(),
                                                })
                                                .meta({
                                                  description: 'Represents a specific metric. ',
                                                }),
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    'The CloudWatch metric to return, including the metric name, namespace, and dimensions. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
                                                }),
                                            ),
                                            Stat: z.intersection(
                                              XmlStringMetricStatSchema,
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metrics for predictive scaling are <code>Average</code> and <code>Sum</code>.</p>',
                                                }),
                                            ),
                                            Unit: z
                                              .intersection(
                                                MetricUnitSchema,
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                                                  }),
                                              )
                                              .exactOptional(),
                                          })
                                          .meta({
                                            description:
                                              '<p>This structure defines the CloudWatch metric to return, along with the statistic, period, and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
                                          }),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    Label: z
                                      .intersection(
                                        XmlStringMetricLabelSchema,
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
                                          }),
                                      )
                                      .exactOptional(),
                                    ReturnData: z
                                      .intersection(
                                        z.stringbool(),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      '<p>The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.</p> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                                  }),
                              ),
                            ),
                            z
                              .any()
                              .meta({
                                description:
                                  'One or more metric data queries to provide the data points for a load metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
                              }),
                          ),
                        })
                        .meta({
                          description:
                            'Describes a custom load metric for a predictive scaling policy.',
                        }),
                      z.any().meta({ description: 'The customized load metric specification.' }),
                    )
                    .exactOptional(),
                  CustomizedCapacityMetricSpecification: z
                    .intersection(
                      z
                        .object({
                          MetricDataQueries: z.intersection(
                            z.preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(
                                z
                                  .object({
                                    Id: z.intersection(
                                      XmlStringMaxLen255Schema,
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            "A short name that identifies the object's results in the response. This name must be unique among all <code>MetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
                                        }),
                                    ),
                                    Expression: z
                                      .intersection(
                                        XmlStringMaxLen1023Schema,
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    MetricStat: z
                                      .intersection(
                                        z
                                          .object({
                                            Metric: z.intersection(
                                              z
                                                .object({
                                                  Namespace: z.intersection(
                                                    MetricNamespaceSchema,
                                                    z
                                                      .any()
                                                      .meta({
                                                        description:
                                                          'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
                                                      }),
                                                  ),
                                                  MetricName: z.intersection(
                                                    MetricNameSchema,
                                                    z
                                                      .any()
                                                      .meta({
                                                        description: 'The name of the metric.',
                                                      }),
                                                  ),
                                                  Dimensions: z
                                                    .intersection(
                                                      z.preprocess(
                                                        (val) =>
                                                          val === undefined || Array.isArray(val)
                                                            ? val
                                                            : [val],
                                                        z.array(MetricDimensionSchema),
                                                      ),
                                                      z
                                                        .any()
                                                        .meta({
                                                          description:
                                                            '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                                                        }),
                                                    )
                                                    .exactOptional(),
                                                })
                                                .meta({
                                                  description: 'Represents a specific metric. ',
                                                }),
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    'The CloudWatch metric to return, including the metric name, namespace, and dimensions. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
                                                }),
                                            ),
                                            Stat: z.intersection(
                                              XmlStringMetricStatSchema,
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metrics for predictive scaling are <code>Average</code> and <code>Sum</code>.</p>',
                                                }),
                                            ),
                                            Unit: z
                                              .intersection(
                                                MetricUnitSchema,
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                                                  }),
                                              )
                                              .exactOptional(),
                                          })
                                          .meta({
                                            description:
                                              '<p>This structure defines the CloudWatch metric to return, along with the statistic, period, and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
                                          }),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    Label: z
                                      .intersection(
                                        XmlStringMetricLabelSchema,
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
                                          }),
                                      )
                                      .exactOptional(),
                                    ReturnData: z
                                      .intersection(
                                        z.stringbool(),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      '<p>The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.</p> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                                  }),
                              ),
                            ),
                            z
                              .any()
                              .meta({
                                description:
                                  'One or more metric data queries to provide the data points for a capacity metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
                              }),
                          ),
                        })
                        .meta({
                          description:
                            'Describes a customized capacity metric for a predictive scaling policy.',
                        }),
                      z
                        .any()
                        .meta({ description: 'The customized capacity metric specification.' }),
                    )
                    .exactOptional(),
                })
                .meta({
                  description:
                    '<p>This structure specifies the metrics and target utilization settings for a predictive scaling policy. </p> <p>You must specify either a metric pair, or a load metric and a scaling metric individually. Specifying a metric pair instead of individual metrics provides a simpler way to configure metrics for a scaling policy. You choose the metric pair, and the policy automatically knows the correct sum and average statistics to use for the load metric and the scaling metric.</p> <p>Example</p> <ul> <li> <p>You create a predictive scaling policy and specify <code>ALBRequestCount</code> as the value for the metric pair and <code>1000.0</code> as the target value. For this type of metric, you must provide the metric dimension for the corresponding target group, so you also provide a resource label for the Application Load Balancer target group that is attached to your Auto Scaling group.</p> </li> <li> <p>The number of requests the target group receives per minute provides the load metric, and the request count averaged between the members of the target group provides the scaling metric. In CloudWatch, this refers to the <code>RequestCount</code> and <code>RequestCountPerTarget</code> metrics, respectively.</p> </li> <li> <p>For optimal use of predictive scaling, you adhere to the best practice of using a dynamic scaling policy to automatically scale between the minimum capacity and maximum capacity in response to real-time changes in resource utilization.</p> </li> <li> <p>Amazon EC2 Auto Scaling consumes data points for the load metric over the last 14 days and creates an hourly load forecast for predictive scaling. (A minimum of 24 hours of data is required.)</p> </li> <li> <p>After creating the load forecast, Amazon EC2 Auto Scaling determines when to reduce or increase the capacity of your Auto Scaling group in each hour of the forecast period so that the average number of requests received by each instance is as close to 1000 requests per minute as possible at all times.</p> </li> </ul> <p>For information about using custom metrics with predictive scaling, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                }),
            ),
          ),
          z
            .any()
            .meta({
              description:
                '<p>This structure includes the metrics and target utilization to use for predictive scaling. </p> <p>This is an array, but we currently only support a single metric specification. That is, you can specify a target value and a single metric pair, or a target value and one scaling metric and one load metric.</p>',
            }),
        ),
        Mode: z
          .intersection(
            PredictiveScalingModeSchema,
            z
              .any()
              .meta({
                description:
                  'The predictive scaling mode. Defaults to <code>ForecastOnly</code> if not specified.',
              }),
          )
          .exactOptional(),
        SchedulingBufferTime: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            z
              .any()
              .meta({
                description:
                  '<p>The amount of time, in seconds, by which the instance launch time can be advanced. For example, the forecast says to add capacity at 10:00 AM, and you choose to pre-launch instances by 5 minutes. In that case, the instances will be launched at 9:55 AM. The intention is to give resources time to be provisioned. It can take a few minutes to launch an EC2 instance. The actual amount of time required depends on several factors, such as the size of the instance and whether there are startup scripts to complete. </p> <p>The value must be less than the forecast interval duration of 3600 seconds (60 minutes). Defaults to 300 seconds if not specified. </p>',
              }),
          )
          .exactOptional(),
        MaxCapacityBreachBehavior: z
          .intersection(
            PredictiveScalingMaxCapacityBreachBehaviorSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Defines the behavior that should be applied if the forecast capacity approaches or exceeds the maximum capacity of the Auto Scaling group. Defaults to <code>HonorMaxCapacity</code> if not specified.</p> <p>The following are possible values:</p> <ul> <li> <p> <code>HonorMaxCapacity</code> - Amazon EC2 Auto Scaling cannot scale out capacity higher than the maximum capacity. The maximum capacity is enforced as a hard limit. </p> </li> <li> <p> <code>IncreaseMaxCapacity</code> - Amazon EC2 Auto Scaling can scale out capacity higher than the maximum capacity when the forecast capacity is close to or exceeds the maximum capacity. The upper limit is determined by the forecasted capacity and the value for <code>MaxCapacityBuffer</code>.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        MaxCapacityBuffer: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0).max(100),
            ),
            z
              .any()
              .meta({
                description:
                  '<p>The size of the capacity buffer to use when the forecast capacity is close to or exceeds the maximum capacity. The value is specified as a percentage relative to the forecast capacity. For example, if the buffer is 10, this means a 10 percent buffer, such that if the forecast capacity is 50, and the maximum capacity is 40, then the effective maximum capacity is 55.</p> <p>If set to 0, Amazon EC2 Auto Scaling may scale capacity higher than the maximum capacity to equal but not exceed forecast capacity. </p> <p>Required if the <code>MaxCapacityBreachBehavior</code> property is set to <code>IncreaseMaxCapacity</code>, and cannot be used otherwise.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Represents a predictive scaling policy configuration to use with Amazon EC2 Auto Scaling.',
      })
      .exactOptional(),
    Action: z.literal('PutScalingPolicy'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionPutScalingPolicyHandler = defineHandler({
  query: z.object({ Action: z.literal('PutScalingPolicy'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionPutScheduledUpdateGroupActionHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    ScheduledActionName: z.string().min(1).max(255),
    Time: z.iso.datetime({ offset: true }).exactOptional(),
    StartTime: z.iso.datetime({ offset: true }).exactOptional(),
    EndTime: z.iso.datetime({ offset: true }).exactOptional(),
    Recurrence: z.string().min(1).max(255).exactOptional(),
    MinSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    MaxSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    DesiredCapacity: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    TimeZone: z.string().min(1).max(255).exactOptional(),
    Action: z.literal('PutScheduledUpdateGroupAction'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionPutScheduledUpdateGroupActionHandler = defineHandler({
  query: z.object({
    Action: z.literal('PutScheduledUpdateGroupAction'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionPutWarmPoolHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    MaxGroupPreparedCapacity: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(-1),
      )
      .exactOptional(),
    MinSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    PoolState: z.enum(['Stopped', 'Running', 'Hibernated']).exactOptional(),
    InstanceReusePolicy: z
      .object({
        ReuseOnScaleIn: z
          .intersection(
            z.stringbool(),
            z
              .any()
              .meta({
                description:
                  'Specifies whether instances in the Auto Scaling group can be returned to the warm pool on scale in. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Describes an instance reuse policy for a warm pool. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html">Warm pools for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      })
      .exactOptional(),
    Action: z.literal('PutWarmPool'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionPutWarmPoolHandler = defineHandler({
  query: z.object({ Action: z.literal('PutWarmPool'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionRecordLifecycleActionHeartbeatHandler = defineHandler({
  query: z.object({
    LifecycleHookName: z
      .string()
      .regex(/[A-Za-z0-9\-_\/]+/)
      .min(1)
      .max(255),
    AutoScalingGroupName: z.string().min(1).max(1600),
    LifecycleActionToken: z.string().length(36).exactOptional(),
    InstanceId: z.string().min(1).max(19).exactOptional(),
    Action: z.literal('RecordLifecycleActionHeartbeat'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionRecordLifecycleActionHeartbeatHandler = defineHandler({
  query: z.object({
    Action: z.literal('RecordLifecycleActionHeartbeat'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionResumeProcessesHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    ScalingProcesses: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(XmlStringMaxLen255Schema),
      )
      .exactOptional(),
    Action: z.literal('ResumeProcesses'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionResumeProcessesHandler = defineHandler({
  query: z.object({ Action: z.literal('ResumeProcesses'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionRollbackInstanceRefreshHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    Action: z.literal('RollbackInstanceRefresh'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionRollbackInstanceRefreshHandler = defineHandler({
  query: z.object({
    Action: z.literal('RollbackInstanceRefresh'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSetDesiredCapacityHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    DesiredCapacity: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    HonorCooldown: z.stringbool().exactOptional(),
    Action: z.literal('SetDesiredCapacity'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionSetDesiredCapacityHandler = defineHandler({
  query: z.object({ Action: z.literal('SetDesiredCapacity'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSetInstanceHealthHandler = defineHandler({
  query: z.object({
    InstanceId: z.string().min(1).max(19),
    HealthStatus: z.string().min(1).max(32),
    ShouldRespectGracePeriod: z.stringbool().exactOptional(),
    Action: z.literal('SetInstanceHealth'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionSetInstanceHealthHandler = defineHandler({
  query: z.object({ Action: z.literal('SetInstanceHealth'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSetInstanceProtectionHandler = defineHandler({
  query: z.object({
    InstanceIds: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(XmlStringMaxLen19Schema),
    ),
    AutoScalingGroupName: z.string().min(1).max(255),
    ProtectedFromScaleIn: z.stringbool(),
    Action: z.literal('SetInstanceProtection'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionSetInstanceProtectionHandler = defineHandler({
  query: z.object({ Action: z.literal('SetInstanceProtection'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionStartInstanceRefreshHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    Strategy: z.literal('Rolling').exactOptional(),
    DesiredConfiguration: z
      .object({
        LaunchTemplate: z
          .intersection(
            LaunchTemplateSpecificationSchema,
            z
              .any()
              .meta({
                description:
                  'Describes the launch template and the version of the launch template that Amazon EC2 Auto Scaling uses to launch Amazon EC2 instances. For more information about launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchTemplates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
              }),
          )
          .exactOptional(),
        MixedInstancesPolicy: z
          .intersection(
            z
              .object({
                LaunchTemplate: z
                  .intersection(
                    z
                      .object({
                        LaunchTemplateSpecification: z
                          .intersection(
                            LaunchTemplateSpecificationSchema,
                            z.any().meta({ description: 'The launch template.' }),
                          )
                          .exactOptional(),
                        Overrides: z
                          .intersection(
                            z.preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(
                                z
                                  .object({
                                    InstanceType: z
                                      .intersection(
                                        XmlStringMaxLen255Schema,
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>The instance type, such as <code>m3.xlarge</code>. You must specify an instance type that is supported in your requested Region and Availability Zones. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>You can specify up to 40 instance types per Auto Scaling group.</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    WeightedCapacity: z
                                      .intersection(
                                        XmlStringMaxLen32Schema,
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>If you provide a list of instance types to use, you can specify the number of capacity units provided by each instance type in terms of virtual CPUs, memory, storage, throughput, or other relative performance characteristic. When a Spot or On-Demand Instance is launched, the capacity units count toward the desired capacity. Amazon EC2 Auto Scaling launches instances until the desired capacity is totally fulfilled, even if this results in an overage. For example, if there are two units remaining to fulfill capacity, and Amazon EC2 Auto Scaling can only launch an instance with a <code>WeightedCapacity</code> of five units, the instance is launched, and the desired capacity is exceeded by three units. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-instance-weighting.html">Configuring instance weighting for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. Value must be in the range of 1–999.</p> <p>If you specify a value for <code>WeightedCapacity</code> for one instance type, you must specify a value for <code>WeightedCapacity</code> for all of them.</p> <important> <p>Every Auto Scaling group has three size parameters (<code>DesiredCapacity</code>, <code>MaxSize</code>, and <code>MinSize</code>). Usually, you set these sizes based on a specific number of instances. However, if you configure a mixed instances policy that defines weights for the instance types, you must specify these sizes with the same units that you use for weighting instances. </p> </important>',
                                          }),
                                      )
                                      .exactOptional(),
                                    LaunchTemplateSpecification: z
                                      .intersection(
                                        LaunchTemplateSpecificationSchema,
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>Provides a launch template for the specified instance type or set of instance requirements. For example, some instance types might require a launch template with a different AMI. If not provided, Amazon EC2 Auto Scaling uses the launch template that\'s specified in the <code>LaunchTemplate</code> definition. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-launch-template-overrides.html">Specifying a different launch template for an instance type</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. </p> <p>You can specify up to 20 launch templates per Auto Scaling group. The launch templates specified in the overrides and in the <code>LaunchTemplate</code> definition count towards this limit.</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    InstanceRequirements: z
                                      .intersection(
                                        z
                                          .object({
                                            VCpuCount: z.intersection(
                                              z
                                                .object({
                                                  Min: z.intersection(
                                                    z.preprocess(
                                                      (val) =>
                                                        typeof val === 'string' &&
                                                        /^-?(?:0|[1-9]\d*)$/.test(val)
                                                          ? Number(val)
                                                          : val,
                                                      z.number().int().min(0),
                                                    ),
                                                    z
                                                      .any()
                                                      .meta({
                                                        description: 'The minimum number of vCPUs.',
                                                      }),
                                                  ),
                                                  Max: z
                                                    .intersection(
                                                      z.preprocess(
                                                        (val) =>
                                                          typeof val === 'string' &&
                                                          /^-?(?:0|[1-9]\d*)$/.test(val)
                                                            ? Number(val)
                                                            : val,
                                                        z.number().int().min(0),
                                                      ),
                                                      z
                                                        .any()
                                                        .meta({
                                                          description:
                                                            'The maximum number of vCPUs.',
                                                        }),
                                                    )
                                                    .exactOptional(),
                                                })
                                                .meta({
                                                  description:
                                                    'Specifies the minimum and maximum for the <code>VCpuCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                }),
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    'The minimum and maximum number of vCPUs for an instance type.',
                                                }),
                                            ),
                                            MemoryMiB: z.intersection(
                                              z
                                                .object({
                                                  Min: z.intersection(
                                                    z.preprocess(
                                                      (val) =>
                                                        typeof val === 'string' &&
                                                        /^-?(?:0|[1-9]\d*)$/.test(val)
                                                          ? Number(val)
                                                          : val,
                                                      z.number().int().min(0),
                                                    ),
                                                    z
                                                      .any()
                                                      .meta({
                                                        description: 'The memory minimum in MiB.',
                                                      }),
                                                  ),
                                                  Max: z
                                                    .intersection(
                                                      z.preprocess(
                                                        (val) =>
                                                          typeof val === 'string' &&
                                                          /^-?(?:0|[1-9]\d*)$/.test(val)
                                                            ? Number(val)
                                                            : val,
                                                        z.number().int().min(0),
                                                      ),
                                                      z
                                                        .any()
                                                        .meta({
                                                          description: 'The memory maximum in MiB.',
                                                        }),
                                                    )
                                                    .exactOptional(),
                                                })
                                                .meta({
                                                  description:
                                                    'Specifies the minimum and maximum for the <code>MemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                }),
                                              z
                                                .any()
                                                .meta({
                                                  description:
                                                    'The minimum and maximum instance memory size for an instance type, in MiB.',
                                                }),
                                            ),
                                            CpuManufacturers: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    val === undefined || Array.isArray(val)
                                                      ? val
                                                      : [val],
                                                  z.array(CpuManufacturerSchema),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      "<p>Lists which specific CPU manufacturers to include.</p> <ul> <li> <p>For instance types with Intel CPUs, specify <code>intel</code>.</p> </li> <li> <p>For instance types with AMD CPUs, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services CPUs, specify <code>amazon-web-services</code>.</p> </li> </ul> <note> <p>Don't confuse the CPU hardware manufacturer with the CPU hardware architecture. Instances will be launched with a compatible CPU architecture based on the Amazon Machine Image (AMI) that you specify in your launch template. </p> </note> <p>Default: Any manufacturer</p>",
                                                  }),
                                              )
                                              .exactOptional(),
                                            MemoryGiBPerVCpu: z
                                              .intersection(
                                                z
                                                  .object({
                                                    Min: z
                                                      .intersection(
                                                        z.preprocess(
                                                          (val) =>
                                                            typeof val === 'string' &&
                                                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                              val,
                                                            )
                                                              ? Number(val)
                                                              : val,
                                                          z.number().min(0),
                                                        ),
                                                        z
                                                          .any()
                                                          .meta({
                                                            description:
                                                              'The memory minimum in GiB.',
                                                          }),
                                                      )
                                                      .exactOptional(),
                                                    Max: z
                                                      .intersection(
                                                        z.preprocess(
                                                          (val) =>
                                                            typeof val === 'string' &&
                                                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                              val,
                                                            )
                                                              ? Number(val)
                                                              : val,
                                                          z.number().min(0),
                                                        ),
                                                        z
                                                          .any()
                                                          .meta({
                                                            description:
                                                              'The memory maximum in GiB.',
                                                          }),
                                                      )
                                                      .exactOptional(),
                                                  })
                                                  .meta({
                                                    description:
                                                      'Specifies the minimum and maximum for the <code>MemoryGiBPerVCpu</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                  }),
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      '<p>The minimum and maximum amount of memory per vCPU for an instance type, in GiB.</p> <p>Default: No minimum or maximum limits</p>',
                                                  }),
                                              )
                                              .exactOptional(),
                                            ExcludedInstanceTypes: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    val === undefined || Array.isArray(val)
                                                      ? val
                                                      : [val],
                                                  z.array(ExcludedInstanceSchema).max(400),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      "<p>The instance types to exclude. You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to exclude an instance family, type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>. </p> <p>For example, if you specify <code>c5*</code>, you are excluding the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will exclude all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>ExcludedInstanceTypes</code>, you can't specify <code>AllowedInstanceTypes</code>.</p> </note> <p>Default: No excluded instance types</p>",
                                                  }),
                                              )
                                              .exactOptional(),
                                            InstanceGenerations: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    val === undefined || Array.isArray(val)
                                                      ? val
                                                      : [val],
                                                  z.array(InstanceGenerationSchema),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      '<p>Indicates whether current or previous generation instance types are included.</p> <ul> <li> <p>For current generation instance types, specify <code>current</code>. The current generation includes EC2 instance types currently recommended for use. This typically includes the latest two to three generations in each instance family. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </li> <li> <p>For previous generation instance types, specify <code>previous</code>.</p> </li> </ul> <p>Default: Any current or previous generation</p>',
                                                  }),
                                              )
                                              .exactOptional(),
                                            SpotMaxPricePercentageOverLowestPrice: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)$/.test(val)
                                                      ? Number(val)
                                                      : val,
                                                  z.number().int().min(0),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      '<p>The price protection threshold for Spot Instances. This is the maximum you’ll pay for a Spot Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>100</code> </p>',
                                                  }),
                                              )
                                              .exactOptional(),
                                            OnDemandMaxPricePercentageOverLowestPrice: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)$/.test(val)
                                                      ? Number(val)
                                                      : val,
                                                  z.number().int().min(0),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      '<p>The price protection threshold for On-Demand Instances. This is the maximum you’ll pay for an On-Demand Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>20</code> </p>',
                                                  }),
                                              )
                                              .exactOptional(),
                                            BareMetal: z
                                              .intersection(
                                                BareMetalSchema,
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      '<p>Indicates whether bare metal instance types are included, excluded, or required.</p> <p>Default: <code>excluded</code> </p>',
                                                  }),
                                              )
                                              .exactOptional(),
                                            BurstablePerformance: z
                                              .intersection(
                                                BurstablePerformanceSchema,
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      '<p>Indicates whether burstable performance instance types are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>excluded</code> </p>',
                                                  }),
                                              )
                                              .exactOptional(),
                                            RequireHibernateSupport: z
                                              .intersection(
                                                z.stringbool(),
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      '<p>Indicates whether instance types must provide On-Demand Instance hibernation support.</p> <p>Default: <code>false</code> </p>',
                                                  }),
                                              )
                                              .exactOptional(),
                                            NetworkInterfaceCount: z
                                              .intersection(
                                                z
                                                  .object({
                                                    Min: z
                                                      .intersection(
                                                        z.preprocess(
                                                          (val) =>
                                                            typeof val === 'string' &&
                                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                                              ? Number(val)
                                                              : val,
                                                          z.number().int().min(0),
                                                        ),
                                                        z
                                                          .any()
                                                          .meta({
                                                            description:
                                                              'The minimum number of network interfaces.',
                                                          }),
                                                      )
                                                      .exactOptional(),
                                                    Max: z
                                                      .intersection(
                                                        z.preprocess(
                                                          (val) =>
                                                            typeof val === 'string' &&
                                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                                              ? Number(val)
                                                              : val,
                                                          z.number().int().min(0),
                                                        ),
                                                        z
                                                          .any()
                                                          .meta({
                                                            description:
                                                              'The maximum number of network interfaces.',
                                                          }),
                                                      )
                                                      .exactOptional(),
                                                  })
                                                  .meta({
                                                    description:
                                                      'Specifies the minimum and maximum for the <code>NetworkInterfaceCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                  }),
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      '<p>The minimum and maximum number of network interfaces for an instance type.</p> <p>Default: No minimum or maximum limits</p>',
                                                  }),
                                              )
                                              .exactOptional(),
                                            LocalStorage: z
                                              .intersection(
                                                LocalStorageSchema,
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      '<p>Indicates whether instance types with instance store volumes are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>included</code> </p>',
                                                  }),
                                              )
                                              .exactOptional(),
                                            LocalStorageTypes: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    val === undefined || Array.isArray(val)
                                                      ? val
                                                      : [val],
                                                  z.array(LocalStorageTypeSchema),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      '<p>Indicates the type of local storage that is required.</p> <ul> <li> <p>For instance types with hard disk drive (HDD) storage, specify <code>hdd</code>.</p> </li> <li> <p>For instance types with solid state drive (SSD) storage, specify <code>ssd</code>.</p> </li> </ul> <p>Default: Any local storage type</p>',
                                                  }),
                                              )
                                              .exactOptional(),
                                            TotalLocalStorageGB: z
                                              .intersection(
                                                z
                                                  .object({
                                                    Min: z
                                                      .intersection(
                                                        z.preprocess(
                                                          (val) =>
                                                            typeof val === 'string' &&
                                                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                              val,
                                                            )
                                                              ? Number(val)
                                                              : val,
                                                          z.number().min(0),
                                                        ),
                                                        z
                                                          .any()
                                                          .meta({
                                                            description:
                                                              'The storage minimum in GB.',
                                                          }),
                                                      )
                                                      .exactOptional(),
                                                    Max: z
                                                      .intersection(
                                                        z.preprocess(
                                                          (val) =>
                                                            typeof val === 'string' &&
                                                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                              val,
                                                            )
                                                              ? Number(val)
                                                              : val,
                                                          z.number().min(0),
                                                        ),
                                                        z
                                                          .any()
                                                          .meta({
                                                            description:
                                                              'The storage maximum in GB.',
                                                          }),
                                                      )
                                                      .exactOptional(),
                                                  })
                                                  .meta({
                                                    description:
                                                      'Specifies the minimum and maximum for the <code>TotalLocalStorageGB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                  }),
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      '<p>The minimum and maximum total local storage size for an instance type, in GB.</p> <p>Default: No minimum or maximum limits</p>',
                                                  }),
                                              )
                                              .exactOptional(),
                                            BaselineEbsBandwidthMbps: z
                                              .intersection(
                                                z
                                                  .object({
                                                    Min: z
                                                      .intersection(
                                                        z.preprocess(
                                                          (val) =>
                                                            typeof val === 'string' &&
                                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                                              ? Number(val)
                                                              : val,
                                                          z.number().int().min(0),
                                                        ),
                                                        z
                                                          .any()
                                                          .meta({
                                                            description:
                                                              'The minimum value in Mbps.',
                                                          }),
                                                      )
                                                      .exactOptional(),
                                                    Max: z
                                                      .intersection(
                                                        z.preprocess(
                                                          (val) =>
                                                            typeof val === 'string' &&
                                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                                              ? Number(val)
                                                              : val,
                                                          z.number().int().min(0),
                                                        ),
                                                        z
                                                          .any()
                                                          .meta({
                                                            description:
                                                              'The maximum value in Mbps.',
                                                          }),
                                                      )
                                                      .exactOptional(),
                                                  })
                                                  .meta({
                                                    description:
                                                      'Specifies the minimum and maximum for the <code>BaselineEbsBandwidthMbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                  }),
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      '<p>The minimum and maximum baseline bandwidth performance for an instance type, in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS–optimized instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: No minimum or maximum limits</p>',
                                                  }),
                                              )
                                              .exactOptional(),
                                            AcceleratorTypes: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    val === undefined || Array.isArray(val)
                                                      ? val
                                                      : [val],
                                                  z.array(AcceleratorTypeSchema),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      '<p>Lists the accelerator types that must be on an instance type.</p> <ul> <li> <p>For instance types with GPU accelerators, specify <code>gpu</code>.</p> </li> <li> <p>For instance types with FPGA accelerators, specify <code>fpga</code>.</p> </li> <li> <p>For instance types with inference accelerators, specify <code>inference</code>.</p> </li> </ul> <p>Default: Any accelerator type</p>',
                                                  }),
                                              )
                                              .exactOptional(),
                                            AcceleratorCount: z
                                              .intersection(
                                                z
                                                  .object({
                                                    Min: z
                                                      .intersection(
                                                        z.preprocess(
                                                          (val) =>
                                                            typeof val === 'string' &&
                                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                                              ? Number(val)
                                                              : val,
                                                          z.number().int().min(0),
                                                        ),
                                                        z
                                                          .any()
                                                          .meta({
                                                            description: 'The minimum value.',
                                                          }),
                                                      )
                                                      .exactOptional(),
                                                    Max: z
                                                      .intersection(
                                                        z.preprocess(
                                                          (val) =>
                                                            typeof val === 'string' &&
                                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                                              ? Number(val)
                                                              : val,
                                                          z.number().int().min(0),
                                                        ),
                                                        z
                                                          .any()
                                                          .meta({
                                                            description: 'The maximum value.',
                                                          }),
                                                      )
                                                      .exactOptional(),
                                                  })
                                                  .meta({
                                                    description:
                                                      'Specifies the minimum and maximum for the <code>AcceleratorCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                  }),
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      '<p>The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) for an instance type.</p> <p>To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.</p> <p>Default: No minimum or maximum limits</p>',
                                                  }),
                                              )
                                              .exactOptional(),
                                            AcceleratorManufacturers: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    val === undefined || Array.isArray(val)
                                                      ? val
                                                      : [val],
                                                  z.array(AcceleratorManufacturerSchema),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      '<p>Indicates whether instance types must have accelerators by specific manufacturers.</p> <ul> <li> <p>For instance types with NVIDIA devices, specify <code>nvidia</code>.</p> </li> <li> <p>For instance types with AMD devices, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services devices, specify <code>amazon-web-services</code>.</p> </li> <li> <p>For instance types with Xilinx devices, specify <code>xilinx</code>.</p> </li> </ul> <p>Default: Any manufacturer</p>',
                                                  }),
                                              )
                                              .exactOptional(),
                                            AcceleratorNames: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    val === undefined || Array.isArray(val)
                                                      ? val
                                                      : [val],
                                                  z.array(AcceleratorNameSchema),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      '<p>Lists the accelerators that must be on an instance type.</p> <ul> <li> <p>For instance types with NVIDIA A100 GPUs, specify <code>a100</code>.</p> </li> <li> <p>For instance types with NVIDIA V100 GPUs, specify <code>v100</code>.</p> </li> <li> <p>For instance types with NVIDIA K80 GPUs, specify <code>k80</code>.</p> </li> <li> <p>For instance types with NVIDIA T4 GPUs, specify <code>t4</code>.</p> </li> <li> <p>For instance types with NVIDIA M60 GPUs, specify <code>m60</code>.</p> </li> <li> <p>For instance types with AMD Radeon Pro V520 GPUs, specify <code>radeon-pro-v520</code>.</p> </li> <li> <p>For instance types with Xilinx VU9P FPGAs, specify <code>vu9p</code>.</p> </li> </ul> <p>Default: Any accelerator</p>',
                                                  }),
                                              )
                                              .exactOptional(),
                                            AcceleratorTotalMemoryMiB: z
                                              .intersection(
                                                z
                                                  .object({
                                                    Min: z
                                                      .intersection(
                                                        z.preprocess(
                                                          (val) =>
                                                            typeof val === 'string' &&
                                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                                              ? Number(val)
                                                              : val,
                                                          z.number().int().min(0),
                                                        ),
                                                        z
                                                          .any()
                                                          .meta({
                                                            description:
                                                              'The memory minimum in MiB.',
                                                          }),
                                                      )
                                                      .exactOptional(),
                                                    Max: z
                                                      .intersection(
                                                        z.preprocess(
                                                          (val) =>
                                                            typeof val === 'string' &&
                                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                                              ? Number(val)
                                                              : val,
                                                          z.number().int().min(0),
                                                        ),
                                                        z
                                                          .any()
                                                          .meta({
                                                            description:
                                                              'The memory maximum in MiB.',
                                                          }),
                                                      )
                                                      .exactOptional(),
                                                  })
                                                  .meta({
                                                    description:
                                                      'Specifies the minimum and maximum for the <code>AcceleratorTotalMemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                  }),
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      '<p>The minimum and maximum total memory size for the accelerators on an instance type, in MiB.</p> <p>Default: No minimum or maximum limits</p>',
                                                  }),
                                              )
                                              .exactOptional(),
                                            NetworkBandwidthGbps: z
                                              .intersection(
                                                z
                                                  .object({
                                                    Min: z
                                                      .intersection(
                                                        z.preprocess(
                                                          (val) =>
                                                            typeof val === 'string' &&
                                                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                              val,
                                                            )
                                                              ? Number(val)
                                                              : val,
                                                          z.number().min(0),
                                                        ),
                                                        z
                                                          .any()
                                                          .meta({
                                                            description:
                                                              'The minimum amount of network bandwidth, in gigabits per second (Gbps).',
                                                          }),
                                                      )
                                                      .exactOptional(),
                                                    Max: z
                                                      .intersection(
                                                        z.preprocess(
                                                          (val) =>
                                                            typeof val === 'string' &&
                                                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                              val,
                                                            )
                                                              ? Number(val)
                                                              : val,
                                                          z.number().min(0),
                                                        ),
                                                        z
                                                          .any()
                                                          .meta({
                                                            description:
                                                              'The maximum amount of network bandwidth, in gigabits per second (Gbps).',
                                                          }),
                                                      )
                                                      .exactOptional(),
                                                  })
                                                  .meta({
                                                    description:
                                                      '<p>Specifies the minimum and maximum for the <code>NetworkBandwidthGbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.</p> <note> <p>Setting the minimum bandwidth does not guarantee that your instance will achieve the minimum bandwidth. Amazon EC2 will identify instance types that support the specified minimum bandwidth, but the actual bandwidth of your instance might go below the specified minimum at times. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html#available-instance-bandwidth">Available instance bandwidth</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
                                                  }),
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      '<p>The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).</p> <p>Default: No minimum or maximum limits</p>',
                                                  }),
                                              )
                                              .exactOptional(),
                                            AllowedInstanceTypes: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    val === undefined || Array.isArray(val)
                                                      ? val
                                                      : [val],
                                                  z.array(AllowedInstanceTypeSchema).max(400),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      "<p>The instance types to apply your specified attributes against. All other instance types are ignored, even if they match your specified attributes.</p> <p>You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to allow an instance type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>.</p> <p>For example, if you specify <code>c5*</code>, Amazon EC2 Auto Scaling will allow the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will allow all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>AllowedInstanceTypes</code>, you can't specify <code>ExcludedInstanceTypes</code>.</p> </note> <p>Default: All instance types</p>",
                                                  }),
                                              )
                                              .exactOptional(),
                                          })
                                          .meta({
                                            description:
                                              '<p>The attributes for the instance types for a mixed instances policy. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>When you specify multiple attributes, you get instance types that satisfy all of the specified attributes. If you specify multiple values for an attribute, you get instance types that satisfy any of the specified values.</p> <p>To limit the list of instance types from which Amazon EC2 Auto Scaling can identify matching instance types, you can use one of the following parameters, but not both in the same request:</p> <ul> <li> <p> <code>AllowedInstanceTypes</code> - The instance types to include in the list. All other instance types are ignored, even if they match your specified attributes.</p> </li> <li> <p> <code>ExcludedInstanceTypes</code> - The instance types to exclude from the list, even if they match your specified attributes.</p> </li> </ul> <note> <p>You must specify <code>VCpuCount</code> and <code>MemoryMiB</code>. All other attributes are optional. Any unspecified optional attribute is set to its default.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-instance-type-requirements.html">Creating an Auto Scaling group using attribute-based instance type selection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. For help determining which instance types match your attributes before you apply them to your Auto Scaling group, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html#ec2fleet-get-instance-types-from-instance-requirements">Preview instance types with specified attributes</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p>',
                                          }),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              "<p>The instance requirements. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>You can specify up to four separate sets of instance requirements per Auto Scaling group. This is useful for provisioning instances from different Amazon Machine Images (AMIs) in the same Auto Scaling group. To do this, create the AMIs and create a new launch template for each AMI. Then, create a compatible set of instance requirements for each launch template. </p> <note> <p>If you specify <code>InstanceRequirements</code>, you can't specify <code>InstanceType</code>.</p> </note>",
                                          }),
                                      )
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      "<p>Use this structure to let Amazon EC2 Auto Scaling do the following when the Auto Scaling group has a mixed instances policy:</p> <ul> <li> <p>Override the instance type that is specified in the launch template.</p> </li> <li> <p>Use multiple instance types.</p> </li> </ul> <p>Specify the instance types that you want, or define your instance requirements instead and let Amazon EC2 Auto Scaling provision the available instance types that meet your requirements. This can provide Amazon EC2 Auto Scaling with a larger selection of instance types to choose from when fulfilling Spot and On-Demand capacities. You can view which instance types are matched before you apply the instance requirements to your Auto Scaling group.</p> <p>After you define your instance requirements, you don't have to keep updating these settings to get new EC2 instance types automatically. Amazon EC2 Auto Scaling uses the instance requirements of the Auto Scaling group to determine whether a new EC2 instance type can be used.</p>",
                                  }),
                              ),
                            ),
                            z
                              .any()
                              .meta({
                                description:
                                  'Any properties that you specify override the same properties in the launch template.',
                              }),
                          )
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Use this structure to specify the launch templates and instance types (overrides) for a mixed instances policy.',
                      }),
                    z
                      .any()
                      .meta({
                        description:
                          'One or more launch templates and the instance types (overrides) that are used to launch EC2 instances to fulfill On-Demand and Spot capacities.',
                      }),
                  )
                  .exactOptional(),
                InstancesDistribution: z
                  .intersection(
                    z
                      .object({
                        OnDemandAllocationStrategy: z
                          .intersection(
                            XmlStringSchema,
                            z
                              .any()
                              .meta({
                                description:
                                  "<p>The allocation strategy to apply to your On-Demand Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>lowest-price</dt> <dd> <p>Uses price to determine which instance types are the highest priority, launching the lowest priced instance types within an Availability Zone first. This is the default value for Auto Scaling groups that specify <a>InstanceRequirements</a>. </p> </dd> <dt>prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling launches your highest priority instance types first. If all your On-Demand capacity cannot be fulfilled using your highest priority instance type, then Amazon EC2 Auto Scaling launches the remaining capacity using the second priority instance type, and so on. This is the default value for Auto Scaling groups that don't specify <a>InstanceRequirements</a> and cannot be used for groups that do.</p> </dd> </dl>",
                              }),
                          )
                          .exactOptional(),
                        OnDemandBaseCapacity: z
                          .intersection(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                            z
                              .any()
                              .meta({
                                description:
                                  "<p>The minimum amount of the Auto Scaling group's capacity that must be fulfilled by On-Demand Instances. This base portion is launched first as your group scales.</p> <p>This number has the same unit of measurement as the group's desired capacity. If you change the default unit of measurement (number of instances) by specifying weighted capacity values in your launch template overrides list, or by changing the default desired capacity type setting of the group, you must specify this number using the same unit of measurement.</p> <p>Default: 0</p>",
                              }),
                          )
                          .exactOptional(),
                        OnDemandPercentageAboveBaseCapacity: z
                          .intersection(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                            z
                              .any()
                              .meta({
                                description:
                                  '<p>Controls the percentages of On-Demand Instances and Spot Instances for your additional capacity beyond <code>OnDemandBaseCapacity</code>. Expressed as a number (for example, 20 specifies 20% On-Demand Instances, 80% Spot Instances). If set to 100, only On-Demand Instances are used.</p> <p>Default: 100</p>',
                              }),
                          )
                          .exactOptional(),
                        SpotAllocationStrategy: z
                          .intersection(
                            XmlStringSchema,
                            z
                              .any()
                              .meta({
                                description:
                                  '<p>The allocation strategy to apply to your Spot Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>capacity-optimized</dt> <dd> <p>Requests Spot Instances using pools that are optimally chosen based on the available Spot capacity. This strategy has the lowest risk of interruption. To give certain instance types a higher chance of launching first, use <code>capacity-optimized-prioritized</code>.</p> </dd> <dt>capacity-optimized-prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling honors the instance type priorities on a best effort basis but optimizes for capacity first. Note that if the On-Demand allocation strategy is set to <code>prioritized</code>, the same priority is applied when fulfilling On-Demand capacity. This is not a valid value for Auto Scaling groups that specify <a>InstanceRequirements</a>.</p> </dd> <dt>lowest-price</dt> <dd> <p>Requests Spot Instances using the lowest priced pools within an Availability Zone, across the number of Spot pools that you specify for the <code>SpotInstancePools</code> property. To ensure that your desired capacity is met, you might receive Spot Instances from several pools. This is the default value, but it might lead to high interruption rates because this strategy only considers instance price and not available capacity.</p> </dd> <dt>price-capacity-optimized (recommended)</dt> <dd> <p>The price and capacity optimized allocation strategy looks at both price and capacity to select the Spot Instance pools that are the least likely to be interrupted and have the lowest possible price.</p> </dd> </dl>',
                              }),
                          )
                          .exactOptional(),
                        SpotInstancePools: z
                          .intersection(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                            z
                              .any()
                              .meta({
                                description:
                                  '<p>The number of Spot Instance pools across which to allocate your Spot Instances. The Spot pools are determined from the different instance types in the overrides. Valid only when the <code>SpotAllocationStrategy</code> is <code>lowest-price</code>. Value must be in the range of 1–20.</p> <p>Default: 2</p>',
                              }),
                          )
                          .exactOptional(),
                        SpotMaxPrice: z
                          .intersection(
                            MixedInstanceSpotPriceSchema,
                            z
                              .any()
                              .meta({
                                description:
                                  '<p>The maximum price per unit hour that you are willing to pay for a Spot Instance. If your maximum price is lower than the Spot price for the instance types that you selected, your Spot Instances are not launched. We do not recommend specifying a maximum price because it can lead to increased interruptions. When Spot Instances launch, you pay the current Spot price. To remove a maximum price that you previously set, include the property but specify an empty string ("") for the value.</p> <important> <p>If you specify a maximum price, your instances will be interrupted more frequently than if you do not specify one.</p> </important> <p>Valid Range: Minimum value of 0.001</p>',
                              }),
                          )
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Use this structure to specify the distribution of On-Demand Instances and Spot Instances and the allocation strategies used to fulfill On-Demand and Spot capacities for a mixed instances policy.',
                      }),
                    z.any().meta({ description: 'The instances distribution.' }),
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
              }),
            z
              .any()
              .meta({
                description:
                  '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Describes the desired configuration for an instance refresh. </p> <p>If you specify a desired configuration, you must specify either a <code>LaunchTemplate</code> or a <code>MixedInstancesPolicy</code>. </p>',
      })
      .exactOptional(),
    Preferences: z
      .object({
        MinHealthyPercentage: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0).max(100),
            ),
            z
              .any()
              .meta({
                description:
                  "<p>The amount of capacity in the Auto Scaling group that must pass your group's health checks to allow the operation to continue. The value is expressed as a percentage of the desired capacity of the Auto Scaling group (rounded up to the nearest integer). The default is <code>90</code>.</p> <p>Setting the minimum healthy percentage to 100 percent limits the rate of replacement to one instance at a time. In contrast, setting it to 0 percent has the effect of replacing all instances at the same time. </p>",
              }),
          )
          .exactOptional(),
        InstanceWarmup: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            z
              .any()
              .meta({
                description:
                  '<p>A time period, in seconds, during which an instance refresh waits before moving on to replacing the next instance after a new instance enters the <code>InService</code> state.</p> <p>This property is not required for normal usage. Instead, use the <code>DefaultInstanceWarmup</code> property of the Auto Scaling group. The <code>InstanceWarmup</code> and <code>DefaultInstanceWarmup</code> properties work the same way. Only specify this property if you must override the <code>DefaultInstanceWarmup</code> property. </p> <p> If you do not specify this property, the instance warmup by default is the value of the <code>DefaultInstanceWarmup</code> property, if defined (which is recommended in all cases), or the <code>HealthCheckGracePeriod</code> property otherwise.</p>',
              }),
          )
          .exactOptional(),
        CheckpointPercentages: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1).max(100),
                ),
              ),
            ),
            z
              .any()
              .meta({
                description:
                  '<p>(Optional) Threshold values for each checkpoint in ascending order. Each number must be unique. To replace all instances in the Auto Scaling group, the last number in the array must be <code>100</code>.</p> <p>For usage examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-adding-checkpoints-instance-refresh.html">Adding checkpoints to an instance refresh</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
              }),
          )
          .exactOptional(),
        CheckpointDelay: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0).max(172800),
            ),
            z
              .any()
              .meta({
                description:
                  '(Optional) The amount of time, in seconds, to wait after a checkpoint before continuing. This property is optional, but if you specify a value for it, you must also specify a value for <code>CheckpointPercentages</code>. If you specify a value for <code>CheckpointPercentages</code> and not for <code>CheckpointDelay</code>, the <code>CheckpointDelay</code> defaults to <code>3600</code> (1 hour). ',
              }),
          )
          .exactOptional(),
        SkipMatching: z
          .intersection(
            z.stringbool(),
            z
              .any()
              .meta({
                description:
                  '<p>(Optional) Indicates whether skip matching is enabled. If enabled (<code>true</code>), then Amazon EC2 Auto Scaling skips replacing instances that match the desired configuration. If no desired configuration is specified, then it skips replacing instances that have the same launch template and instance types that the Auto Scaling group was using before the start of the instance refresh. The default is <code>false</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-refresh-skip-matching.html">Use an instance refresh with skip matching</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
              }),
          )
          .exactOptional(),
        AutoRollback: z
          .intersection(
            z.stringbool(),
            z
              .any()
              .meta({
                description:
                  '<p>(Optional) Indicates whether to roll back the Auto Scaling group to its previous configuration if the instance refresh fails or a CloudWatch alarm threshold is met. The default is <code>false</code>.</p> <p>A rollback is not supported in the following situations: </p> <ul> <li> <p>There is no desired configuration specified for the instance refresh.</p> </li> <li> <p>The Auto Scaling group has a launch template that uses an Amazon Web Services Systems Manager parameter instead of an AMI ID for the <code>ImageId</code> property.</p> </li> <li> <p>The Auto Scaling group uses the launch template\'s <code>$Latest</code> or <code>$Default</code> version.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html">Undo changes with a rollback</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
              }),
          )
          .exactOptional(),
        ScaleInProtectedInstances: z
          .intersection(
            ScaleInProtectedInstancesSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Choose the behavior that you want Amazon EC2 Auto Scaling to use if instances protected from scale in are found. </p> <p>The following lists the valid values:</p> <dl> <dt>Refresh</dt> <dd> <p>Amazon EC2 Auto Scaling replaces instances that are protected from scale in.</p> </dd> <dt>Ignore</dt> <dd> <p>Amazon EC2 Auto Scaling ignores instances that are protected from scale in and continues to replace instances that are not protected.</p> </dd> <dt>Wait (default)</dt> <dd> <p>Amazon EC2 Auto Scaling waits one hour for you to remove scale-in protection. Otherwise, the instance refresh will fail.</p> </dd> </dl>',
              }),
          )
          .exactOptional(),
        StandbyInstances: z
          .intersection(
            StandbyInstancesSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Choose the behavior that you want Amazon EC2 Auto Scaling to use if instances in <code>Standby</code> state are found.</p> <p>The following lists the valid values:</p> <dl> <dt>Terminate</dt> <dd> <p>Amazon EC2 Auto Scaling terminates instances that are in <code>Standby</code>.</p> </dd> <dt>Ignore</dt> <dd> <p>Amazon EC2 Auto Scaling ignores instances that are in <code>Standby</code> and continues to replace instances that are in the <code>InService</code> state.</p> </dd> <dt>Wait (default)</dt> <dd> <p>Amazon EC2 Auto Scaling waits one hour for you to return the instances to service. Otherwise, the instance refresh will fail.</p> </dd> </dl>',
              }),
          )
          .exactOptional(),
        AlarmSpecification: z
          .intersection(
            z
              .object({
                Alarms: z
                  .intersection(
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(XmlStringMaxLen255Schema),
                    ),
                    z
                      .any()
                      .meta({
                        description:
                          'The names of one or more CloudWatch alarms to monitor for the instance refresh. You can specify up to 10 alarms.',
                      }),
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  'Specifies the CloudWatch alarm specification to use in an instance refresh.',
              }),
            z
              .any()
              .meta({
                description:
                  '(Optional) The CloudWatch alarm specification. CloudWatch alarms can be used to identify any issues and fail the operation if an alarm threshold is met.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Describes the preferences for an instance refresh.' })
      .exactOptional(),
    Action: z.literal('StartInstanceRefresh'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionStartInstanceRefreshHandler = defineHandler({
  query: z.object({ Action: z.literal('StartInstanceRefresh'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSuspendProcessesHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    ScalingProcesses: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(XmlStringMaxLen255Schema),
      )
      .exactOptional(),
    Action: z.literal('SuspendProcesses'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionSuspendProcessesHandler = defineHandler({
  query: z.object({ Action: z.literal('SuspendProcesses'), Version: z.literal('2011-01-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionTerminateInstanceInAutoScalingGroupHandler = defineHandler({
  query: z.object({
    InstanceId: z.string().min(1).max(19),
    ShouldDecrementDesiredCapacity: z.stringbool(),
    Action: z.literal('TerminateInstanceInAutoScalingGroup'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionTerminateInstanceInAutoScalingGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('TerminateInstanceInAutoScalingGroup'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionUpdateAutoScalingGroupHandler = defineHandler({
  query: z.object({
    AutoScalingGroupName: z.string().min(1).max(255),
    LaunchConfigurationName: z.string().min(1).max(255).exactOptional(),
    LaunchTemplate: z
      .object({
        LaunchTemplateId: z
          .intersection(
            XmlStringMaxLen255Schema,
            z
              .any()
              .meta({
                description:
                  '<p>The ID of the launch template. To get the template ID, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
              }),
          )
          .exactOptional(),
        LaunchTemplateName: z
          .intersection(
            LaunchTemplateNameSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The name of the launch template. To get the template name, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
              }),
          )
          .exactOptional(),
        Version: z
          .intersection(
            XmlStringMaxLen255Schema,
            z
              .any()
              .meta({
                description:
                  'The version number, <code>$Latest</code>, or <code>$Default</code>. To get the version number, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplateVersions.html">DescribeLaunchTemplateVersions</a> API operation. New launch template versions can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplateVersion.html">CreateLaunchTemplateVersion</a> API. If the value is <code>$Latest</code>, Amazon EC2 Auto Scaling selects the latest version of the launch template when launching instances. If the value is <code>$Default</code>, Amazon EC2 Auto Scaling selects the default version of the launch template when launching instances. The default value is <code>$Default</code>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Describes the launch template and the version of the launch template that Amazon EC2 Auto Scaling uses to launch Amazon EC2 instances. For more information about launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchTemplates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
      })
      .exactOptional(),
    MixedInstancesPolicy: z
      .object({
        LaunchTemplate: z
          .intersection(
            z
              .object({
                LaunchTemplateSpecification: z
                  .intersection(
                    LaunchTemplateSpecificationSchema,
                    z.any().meta({ description: 'The launch template.' }),
                  )
                  .exactOptional(),
                Overrides: z
                  .intersection(
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z
                          .object({
                            InstanceType: z
                              .intersection(
                                XmlStringMaxLen255Schema,
                                z
                                  .any()
                                  .meta({
                                    description:
                                      '<p>The instance type, such as <code>m3.xlarge</code>. You must specify an instance type that is supported in your requested Region and Availability Zones. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>You can specify up to 40 instance types per Auto Scaling group.</p>',
                                  }),
                              )
                              .exactOptional(),
                            WeightedCapacity: z
                              .intersection(
                                XmlStringMaxLen32Schema,
                                z
                                  .any()
                                  .meta({
                                    description:
                                      '<p>If you provide a list of instance types to use, you can specify the number of capacity units provided by each instance type in terms of virtual CPUs, memory, storage, throughput, or other relative performance characteristic. When a Spot or On-Demand Instance is launched, the capacity units count toward the desired capacity. Amazon EC2 Auto Scaling launches instances until the desired capacity is totally fulfilled, even if this results in an overage. For example, if there are two units remaining to fulfill capacity, and Amazon EC2 Auto Scaling can only launch an instance with a <code>WeightedCapacity</code> of five units, the instance is launched, and the desired capacity is exceeded by three units. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-instance-weighting.html">Configuring instance weighting for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. Value must be in the range of 1–999.</p> <p>If you specify a value for <code>WeightedCapacity</code> for one instance type, you must specify a value for <code>WeightedCapacity</code> for all of them.</p> <important> <p>Every Auto Scaling group has three size parameters (<code>DesiredCapacity</code>, <code>MaxSize</code>, and <code>MinSize</code>). Usually, you set these sizes based on a specific number of instances. However, if you configure a mixed instances policy that defines weights for the instance types, you must specify these sizes with the same units that you use for weighting instances. </p> </important>',
                                  }),
                              )
                              .exactOptional(),
                            LaunchTemplateSpecification: z
                              .intersection(
                                LaunchTemplateSpecificationSchema,
                                z
                                  .any()
                                  .meta({
                                    description:
                                      '<p>Provides a launch template for the specified instance type or set of instance requirements. For example, some instance types might require a launch template with a different AMI. If not provided, Amazon EC2 Auto Scaling uses the launch template that\'s specified in the <code>LaunchTemplate</code> definition. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-launch-template-overrides.html">Specifying a different launch template for an instance type</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. </p> <p>You can specify up to 20 launch templates per Auto Scaling group. The launch templates specified in the overrides and in the <code>LaunchTemplate</code> definition count towards this limit.</p>',
                                  }),
                              )
                              .exactOptional(),
                            InstanceRequirements: z
                              .intersection(
                                z
                                  .object({
                                    VCpuCount: z.intersection(
                                      z
                                        .object({
                                          Min: z.intersection(
                                            z.preprocess(
                                              (val) =>
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                  ? Number(val)
                                                  : val,
                                              z.number().int().min(0),
                                            ),
                                            z
                                              .any()
                                              .meta({
                                                description: 'The minimum number of vCPUs.',
                                              }),
                                          ),
                                          Max: z
                                            .intersection(
                                              z.preprocess(
                                                (val) =>
                                                  typeof val === 'string' &&
                                                  /^-?(?:0|[1-9]\d*)$/.test(val)
                                                    ? Number(val)
                                                    : val,
                                                z.number().int().min(0),
                                              ),
                                              z
                                                .any()
                                                .meta({
                                                  description: 'The maximum number of vCPUs.',
                                                }),
                                            )
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'Specifies the minimum and maximum for the <code>VCpuCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                        }),
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            'The minimum and maximum number of vCPUs for an instance type.',
                                        }),
                                    ),
                                    MemoryMiB: z.intersection(
                                      z
                                        .object({
                                          Min: z.intersection(
                                            z.preprocess(
                                              (val) =>
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                  ? Number(val)
                                                  : val,
                                              z.number().int().min(0),
                                            ),
                                            z
                                              .any()
                                              .meta({ description: 'The memory minimum in MiB.' }),
                                          ),
                                          Max: z
                                            .intersection(
                                              z.preprocess(
                                                (val) =>
                                                  typeof val === 'string' &&
                                                  /^-?(?:0|[1-9]\d*)$/.test(val)
                                                    ? Number(val)
                                                    : val,
                                                z.number().int().min(0),
                                              ),
                                              z
                                                .any()
                                                .meta({
                                                  description: 'The memory maximum in MiB.',
                                                }),
                                            )
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'Specifies the minimum and maximum for the <code>MemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                        }),
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            'The minimum and maximum instance memory size for an instance type, in MiB.',
                                        }),
                                    ),
                                    CpuManufacturers: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(CpuManufacturerSchema),
                                        ),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              "<p>Lists which specific CPU manufacturers to include.</p> <ul> <li> <p>For instance types with Intel CPUs, specify <code>intel</code>.</p> </li> <li> <p>For instance types with AMD CPUs, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services CPUs, specify <code>amazon-web-services</code>.</p> </li> </ul> <note> <p>Don't confuse the CPU hardware manufacturer with the CPU hardware architecture. Instances will be launched with a compatible CPU architecture based on the Amazon Machine Image (AMI) that you specify in your launch template. </p> </note> <p>Default: Any manufacturer</p>",
                                          }),
                                      )
                                      .exactOptional(),
                                    MemoryGiBPerVCpu: z
                                      .intersection(
                                        z
                                          .object({
                                            Min: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                      val,
                                                    )
                                                      ? Number(val)
                                                      : val,
                                                  z.number().min(0),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description: 'The memory minimum in GiB.',
                                                  }),
                                              )
                                              .exactOptional(),
                                            Max: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                      val,
                                                    )
                                                      ? Number(val)
                                                      : val,
                                                  z.number().min(0),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description: 'The memory maximum in GiB.',
                                                  }),
                                              )
                                              .exactOptional(),
                                          })
                                          .meta({
                                            description:
                                              'Specifies the minimum and maximum for the <code>MemoryGiBPerVCpu</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                          }),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>The minimum and maximum amount of memory per vCPU for an instance type, in GiB.</p> <p>Default: No minimum or maximum limits</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    ExcludedInstanceTypes: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(ExcludedInstanceSchema).max(400),
                                        ),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              "<p>The instance types to exclude. You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to exclude an instance family, type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>. </p> <p>For example, if you specify <code>c5*</code>, you are excluding the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will exclude all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>ExcludedInstanceTypes</code>, you can't specify <code>AllowedInstanceTypes</code>.</p> </note> <p>Default: No excluded instance types</p>",
                                          }),
                                      )
                                      .exactOptional(),
                                    InstanceGenerations: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(InstanceGenerationSchema),
                                        ),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>Indicates whether current or previous generation instance types are included.</p> <ul> <li> <p>For current generation instance types, specify <code>current</code>. The current generation includes EC2 instance types currently recommended for use. This typically includes the latest two to three generations in each instance family. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </li> <li> <p>For previous generation instance types, specify <code>previous</code>.</p> </li> </ul> <p>Default: Any current or previous generation</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    SpotMaxPricePercentageOverLowestPrice: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                              ? Number(val)
                                              : val,
                                          z.number().int().min(0),
                                        ),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>The price protection threshold for Spot Instances. This is the maximum you’ll pay for a Spot Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>100</code> </p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    OnDemandMaxPricePercentageOverLowestPrice: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                              ? Number(val)
                                              : val,
                                          z.number().int().min(0),
                                        ),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>The price protection threshold for On-Demand Instances. This is the maximum you’ll pay for an On-Demand Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>20</code> </p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    BareMetal: z
                                      .intersection(
                                        BareMetalSchema,
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>Indicates whether bare metal instance types are included, excluded, or required.</p> <p>Default: <code>excluded</code> </p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    BurstablePerformance: z
                                      .intersection(
                                        BurstablePerformanceSchema,
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>Indicates whether burstable performance instance types are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>excluded</code> </p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    RequireHibernateSupport: z
                                      .intersection(
                                        z.stringbool(),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>Indicates whether instance types must provide On-Demand Instance hibernation support.</p> <p>Default: <code>false</code> </p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    NetworkInterfaceCount: z
                                      .intersection(
                                        z
                                          .object({
                                            Min: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)$/.test(val)
                                                      ? Number(val)
                                                      : val,
                                                  z.number().int().min(0),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      'The minimum number of network interfaces.',
                                                  }),
                                              )
                                              .exactOptional(),
                                            Max: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)$/.test(val)
                                                      ? Number(val)
                                                      : val,
                                                  z.number().int().min(0),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      'The maximum number of network interfaces.',
                                                  }),
                                              )
                                              .exactOptional(),
                                          })
                                          .meta({
                                            description:
                                              'Specifies the minimum and maximum for the <code>NetworkInterfaceCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                          }),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>The minimum and maximum number of network interfaces for an instance type.</p> <p>Default: No minimum or maximum limits</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    LocalStorage: z
                                      .intersection(
                                        LocalStorageSchema,
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>Indicates whether instance types with instance store volumes are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>included</code> </p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    LocalStorageTypes: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(LocalStorageTypeSchema),
                                        ),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>Indicates the type of local storage that is required.</p> <ul> <li> <p>For instance types with hard disk drive (HDD) storage, specify <code>hdd</code>.</p> </li> <li> <p>For instance types with solid state drive (SSD) storage, specify <code>ssd</code>.</p> </li> </ul> <p>Default: Any local storage type</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    TotalLocalStorageGB: z
                                      .intersection(
                                        z
                                          .object({
                                            Min: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                      val,
                                                    )
                                                      ? Number(val)
                                                      : val,
                                                  z.number().min(0),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description: 'The storage minimum in GB.',
                                                  }),
                                              )
                                              .exactOptional(),
                                            Max: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                      val,
                                                    )
                                                      ? Number(val)
                                                      : val,
                                                  z.number().min(0),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description: 'The storage maximum in GB.',
                                                  }),
                                              )
                                              .exactOptional(),
                                          })
                                          .meta({
                                            description:
                                              'Specifies the minimum and maximum for the <code>TotalLocalStorageGB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                          }),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>The minimum and maximum total local storage size for an instance type, in GB.</p> <p>Default: No minimum or maximum limits</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    BaselineEbsBandwidthMbps: z
                                      .intersection(
                                        z
                                          .object({
                                            Min: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)$/.test(val)
                                                      ? Number(val)
                                                      : val,
                                                  z.number().int().min(0),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description: 'The minimum value in Mbps.',
                                                  }),
                                              )
                                              .exactOptional(),
                                            Max: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)$/.test(val)
                                                      ? Number(val)
                                                      : val,
                                                  z.number().int().min(0),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description: 'The maximum value in Mbps.',
                                                  }),
                                              )
                                              .exactOptional(),
                                          })
                                          .meta({
                                            description:
                                              'Specifies the minimum and maximum for the <code>BaselineEbsBandwidthMbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                          }),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>The minimum and maximum baseline bandwidth performance for an instance type, in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS–optimized instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: No minimum or maximum limits</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    AcceleratorTypes: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(AcceleratorTypeSchema),
                                        ),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>Lists the accelerator types that must be on an instance type.</p> <ul> <li> <p>For instance types with GPU accelerators, specify <code>gpu</code>.</p> </li> <li> <p>For instance types with FPGA accelerators, specify <code>fpga</code>.</p> </li> <li> <p>For instance types with inference accelerators, specify <code>inference</code>.</p> </li> </ul> <p>Default: Any accelerator type</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    AcceleratorCount: z
                                      .intersection(
                                        z
                                          .object({
                                            Min: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)$/.test(val)
                                                      ? Number(val)
                                                      : val,
                                                  z.number().int().min(0),
                                                ),
                                                z.any().meta({ description: 'The minimum value.' }),
                                              )
                                              .exactOptional(),
                                            Max: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)$/.test(val)
                                                      ? Number(val)
                                                      : val,
                                                  z.number().int().min(0),
                                                ),
                                                z.any().meta({ description: 'The maximum value.' }),
                                              )
                                              .exactOptional(),
                                          })
                                          .meta({
                                            description:
                                              'Specifies the minimum and maximum for the <code>AcceleratorCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                          }),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) for an instance type.</p> <p>To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.</p> <p>Default: No minimum or maximum limits</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    AcceleratorManufacturers: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(AcceleratorManufacturerSchema),
                                        ),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>Indicates whether instance types must have accelerators by specific manufacturers.</p> <ul> <li> <p>For instance types with NVIDIA devices, specify <code>nvidia</code>.</p> </li> <li> <p>For instance types with AMD devices, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services devices, specify <code>amazon-web-services</code>.</p> </li> <li> <p>For instance types with Xilinx devices, specify <code>xilinx</code>.</p> </li> </ul> <p>Default: Any manufacturer</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    AcceleratorNames: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(AcceleratorNameSchema),
                                        ),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>Lists the accelerators that must be on an instance type.</p> <ul> <li> <p>For instance types with NVIDIA A100 GPUs, specify <code>a100</code>.</p> </li> <li> <p>For instance types with NVIDIA V100 GPUs, specify <code>v100</code>.</p> </li> <li> <p>For instance types with NVIDIA K80 GPUs, specify <code>k80</code>.</p> </li> <li> <p>For instance types with NVIDIA T4 GPUs, specify <code>t4</code>.</p> </li> <li> <p>For instance types with NVIDIA M60 GPUs, specify <code>m60</code>.</p> </li> <li> <p>For instance types with AMD Radeon Pro V520 GPUs, specify <code>radeon-pro-v520</code>.</p> </li> <li> <p>For instance types with Xilinx VU9P FPGAs, specify <code>vu9p</code>.</p> </li> </ul> <p>Default: Any accelerator</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    AcceleratorTotalMemoryMiB: z
                                      .intersection(
                                        z
                                          .object({
                                            Min: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)$/.test(val)
                                                      ? Number(val)
                                                      : val,
                                                  z.number().int().min(0),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description: 'The memory minimum in MiB.',
                                                  }),
                                              )
                                              .exactOptional(),
                                            Max: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)$/.test(val)
                                                      ? Number(val)
                                                      : val,
                                                  z.number().int().min(0),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description: 'The memory maximum in MiB.',
                                                  }),
                                              )
                                              .exactOptional(),
                                          })
                                          .meta({
                                            description:
                                              'Specifies the minimum and maximum for the <code>AcceleratorTotalMemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                          }),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>The minimum and maximum total memory size for the accelerators on an instance type, in MiB.</p> <p>Default: No minimum or maximum limits</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    NetworkBandwidthGbps: z
                                      .intersection(
                                        z
                                          .object({
                                            Min: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                      val,
                                                    )
                                                      ? Number(val)
                                                      : val,
                                                  z.number().min(0),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      'The minimum amount of network bandwidth, in gigabits per second (Gbps).',
                                                  }),
                                              )
                                              .exactOptional(),
                                            Max: z
                                              .intersection(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                      val,
                                                    )
                                                      ? Number(val)
                                                      : val,
                                                  z.number().min(0),
                                                ),
                                                z
                                                  .any()
                                                  .meta({
                                                    description:
                                                      'The maximum amount of network bandwidth, in gigabits per second (Gbps).',
                                                  }),
                                              )
                                              .exactOptional(),
                                          })
                                          .meta({
                                            description:
                                              '<p>Specifies the minimum and maximum for the <code>NetworkBandwidthGbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.</p> <note> <p>Setting the minimum bandwidth does not guarantee that your instance will achieve the minimum bandwidth. Amazon EC2 will identify instance types that support the specified minimum bandwidth, but the actual bandwidth of your instance might go below the specified minimum at times. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html#available-instance-bandwidth">Available instance bandwidth</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
                                          }),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              '<p>The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).</p> <p>Default: No minimum or maximum limits</p>',
                                          }),
                                      )
                                      .exactOptional(),
                                    AllowedInstanceTypes: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(AllowedInstanceTypeSchema).max(400),
                                        ),
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              "<p>The instance types to apply your specified attributes against. All other instance types are ignored, even if they match your specified attributes.</p> <p>You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to allow an instance type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>.</p> <p>For example, if you specify <code>c5*</code>, Amazon EC2 Auto Scaling will allow the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will allow all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>AllowedInstanceTypes</code>, you can't specify <code>ExcludedInstanceTypes</code>.</p> </note> <p>Default: All instance types</p>",
                                          }),
                                      )
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      '<p>The attributes for the instance types for a mixed instances policy. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>When you specify multiple attributes, you get instance types that satisfy all of the specified attributes. If you specify multiple values for an attribute, you get instance types that satisfy any of the specified values.</p> <p>To limit the list of instance types from which Amazon EC2 Auto Scaling can identify matching instance types, you can use one of the following parameters, but not both in the same request:</p> <ul> <li> <p> <code>AllowedInstanceTypes</code> - The instance types to include in the list. All other instance types are ignored, even if they match your specified attributes.</p> </li> <li> <p> <code>ExcludedInstanceTypes</code> - The instance types to exclude from the list, even if they match your specified attributes.</p> </li> </ul> <note> <p>You must specify <code>VCpuCount</code> and <code>MemoryMiB</code>. All other attributes are optional. Any unspecified optional attribute is set to its default.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-instance-type-requirements.html">Creating an Auto Scaling group using attribute-based instance type selection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. For help determining which instance types match your attributes before you apply them to your Auto Scaling group, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html#ec2fleet-get-instance-types-from-instance-requirements">Preview instance types with specified attributes</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p>',
                                  }),
                                z
                                  .any()
                                  .meta({
                                    description:
                                      "<p>The instance requirements. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>You can specify up to four separate sets of instance requirements per Auto Scaling group. This is useful for provisioning instances from different Amazon Machine Images (AMIs) in the same Auto Scaling group. To do this, create the AMIs and create a new launch template for each AMI. Then, create a compatible set of instance requirements for each launch template. </p> <note> <p>If you specify <code>InstanceRequirements</code>, you can't specify <code>InstanceType</code>.</p> </note>",
                                  }),
                              )
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              "<p>Use this structure to let Amazon EC2 Auto Scaling do the following when the Auto Scaling group has a mixed instances policy:</p> <ul> <li> <p>Override the instance type that is specified in the launch template.</p> </li> <li> <p>Use multiple instance types.</p> </li> </ul> <p>Specify the instance types that you want, or define your instance requirements instead and let Amazon EC2 Auto Scaling provision the available instance types that meet your requirements. This can provide Amazon EC2 Auto Scaling with a larger selection of instance types to choose from when fulfilling Spot and On-Demand capacities. You can view which instance types are matched before you apply the instance requirements to your Auto Scaling group.</p> <p>After you define your instance requirements, you don't have to keep updating these settings to get new EC2 instance types automatically. Amazon EC2 Auto Scaling uses the instance requirements of the Auto Scaling group to determine whether a new EC2 instance type can be used.</p>",
                          }),
                      ),
                    ),
                    z
                      .any()
                      .meta({
                        description:
                          'Any properties that you specify override the same properties in the launch template.',
                      }),
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  'Use this structure to specify the launch templates and instance types (overrides) for a mixed instances policy.',
              }),
            z
              .any()
              .meta({
                description:
                  'One or more launch templates and the instance types (overrides) that are used to launch EC2 instances to fulfill On-Demand and Spot capacities.',
              }),
          )
          .exactOptional(),
        InstancesDistribution: z
          .intersection(
            z
              .object({
                OnDemandAllocationStrategy: z
                  .intersection(
                    XmlStringSchema,
                    z
                      .any()
                      .meta({
                        description:
                          "<p>The allocation strategy to apply to your On-Demand Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>lowest-price</dt> <dd> <p>Uses price to determine which instance types are the highest priority, launching the lowest priced instance types within an Availability Zone first. This is the default value for Auto Scaling groups that specify <a>InstanceRequirements</a>. </p> </dd> <dt>prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling launches your highest priority instance types first. If all your On-Demand capacity cannot be fulfilled using your highest priority instance type, then Amazon EC2 Auto Scaling launches the remaining capacity using the second priority instance type, and so on. This is the default value for Auto Scaling groups that don't specify <a>InstanceRequirements</a> and cannot be used for groups that do.</p> </dd> </dl>",
                      }),
                  )
                  .exactOptional(),
                OnDemandBaseCapacity: z
                  .intersection(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    z
                      .any()
                      .meta({
                        description:
                          "<p>The minimum amount of the Auto Scaling group's capacity that must be fulfilled by On-Demand Instances. This base portion is launched first as your group scales.</p> <p>This number has the same unit of measurement as the group's desired capacity. If you change the default unit of measurement (number of instances) by specifying weighted capacity values in your launch template overrides list, or by changing the default desired capacity type setting of the group, you must specify this number using the same unit of measurement.</p> <p>Default: 0</p>",
                      }),
                  )
                  .exactOptional(),
                OnDemandPercentageAboveBaseCapacity: z
                  .intersection(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    z
                      .any()
                      .meta({
                        description:
                          '<p>Controls the percentages of On-Demand Instances and Spot Instances for your additional capacity beyond <code>OnDemandBaseCapacity</code>. Expressed as a number (for example, 20 specifies 20% On-Demand Instances, 80% Spot Instances). If set to 100, only On-Demand Instances are used.</p> <p>Default: 100</p>',
                      }),
                  )
                  .exactOptional(),
                SpotAllocationStrategy: z
                  .intersection(
                    XmlStringSchema,
                    z
                      .any()
                      .meta({
                        description:
                          '<p>The allocation strategy to apply to your Spot Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>capacity-optimized</dt> <dd> <p>Requests Spot Instances using pools that are optimally chosen based on the available Spot capacity. This strategy has the lowest risk of interruption. To give certain instance types a higher chance of launching first, use <code>capacity-optimized-prioritized</code>.</p> </dd> <dt>capacity-optimized-prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling honors the instance type priorities on a best effort basis but optimizes for capacity first. Note that if the On-Demand allocation strategy is set to <code>prioritized</code>, the same priority is applied when fulfilling On-Demand capacity. This is not a valid value for Auto Scaling groups that specify <a>InstanceRequirements</a>.</p> </dd> <dt>lowest-price</dt> <dd> <p>Requests Spot Instances using the lowest priced pools within an Availability Zone, across the number of Spot pools that you specify for the <code>SpotInstancePools</code> property. To ensure that your desired capacity is met, you might receive Spot Instances from several pools. This is the default value, but it might lead to high interruption rates because this strategy only considers instance price and not available capacity.</p> </dd> <dt>price-capacity-optimized (recommended)</dt> <dd> <p>The price and capacity optimized allocation strategy looks at both price and capacity to select the Spot Instance pools that are the least likely to be interrupted and have the lowest possible price.</p> </dd> </dl>',
                      }),
                  )
                  .exactOptional(),
                SpotInstancePools: z
                  .intersection(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    z
                      .any()
                      .meta({
                        description:
                          '<p>The number of Spot Instance pools across which to allocate your Spot Instances. The Spot pools are determined from the different instance types in the overrides. Valid only when the <code>SpotAllocationStrategy</code> is <code>lowest-price</code>. Value must be in the range of 1–20.</p> <p>Default: 2</p>',
                      }),
                  )
                  .exactOptional(),
                SpotMaxPrice: z
                  .intersection(
                    MixedInstanceSpotPriceSchema,
                    z
                      .any()
                      .meta({
                        description:
                          '<p>The maximum price per unit hour that you are willing to pay for a Spot Instance. If your maximum price is lower than the Spot price for the instance types that you selected, your Spot Instances are not launched. We do not recommend specifying a maximum price because it can lead to increased interruptions. When Spot Instances launch, you pay the current Spot price. To remove a maximum price that you previously set, include the property but specify an empty string ("") for the value.</p> <important> <p>If you specify a maximum price, your instances will be interrupted more frequently than if you do not specify one.</p> </important> <p>Valid Range: Minimum value of 0.001</p>',
                      }),
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  'Use this structure to specify the distribution of On-Demand Instances and Spot Instances and the allocation strategies used to fulfill On-Demand and Spot capacities for a mixed instances policy.',
              }),
            z.any().meta({ description: 'The instances distribution.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      })
      .exactOptional(),
    MinSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    MaxSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    DesiredCapacity: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    DefaultCooldown: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    AvailabilityZones: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(XmlStringMaxLen255Schema),
      )
      .exactOptional(),
    HealthCheckType: z.string().min(1).max(32).exactOptional(),
    HealthCheckGracePeriod: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    PlacementGroup: z.string().min(1).max(255).exactOptional(),
    VPCZoneIdentifier: z.string().min(1).max(2047).exactOptional(),
    TerminationPolicies: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(XmlStringMaxLen1600Schema),
      )
      .exactOptional(),
    NewInstancesProtectedFromScaleIn: z.stringbool().exactOptional(),
    ServiceLinkedRoleARN: z.string().min(1).max(1600).exactOptional(),
    MaxInstanceLifetime: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    CapacityRebalance: z.stringbool().exactOptional(),
    Context: z.string().exactOptional(),
    DesiredCapacityType: z.string().min(1).max(255).exactOptional(),
    DefaultInstanceWarmup: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Action: z.literal('UpdateAutoScalingGroup'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionUpdateAutoScalingGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('UpdateAutoScalingGroup'),
    Version: z.literal('2011-01-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})
