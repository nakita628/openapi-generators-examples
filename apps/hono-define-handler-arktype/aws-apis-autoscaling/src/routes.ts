import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const XmlStringMaxLen19Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters'))

export type XmlStringMaxLen19 = typeof XmlStringMaxLen19Schema.infer

export const ResourceContentionFaultSchema = type('unknown')

export type ResourceContentionFault = typeof ResourceContentionFaultSchema.infer

export const ServiceLinkedRoleFailureSchema = type('unknown')

export type ServiceLinkedRoleFailure = typeof ServiceLinkedRoleFailureSchema.infer

export const AttachLoadBalancerTargetGroupsResultTypeSchema = type({})

export type AttachLoadBalancerTargetGroupsResultType =
  typeof AttachLoadBalancerTargetGroupsResultTypeSchema.infer

export const XmlStringMaxLen511Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 511 || ctx.mustBe('at most 511 characters'))

export type XmlStringMaxLen511 = typeof XmlStringMaxLen511Schema.infer

export const AttachLoadBalancersResultTypeSchema = type({})

export type AttachLoadBalancersResultType = typeof AttachLoadBalancersResultTypeSchema.infer

export const XmlStringMaxLen255Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type XmlStringMaxLen255 = typeof XmlStringMaxLen255Schema.infer

export const AttachTrafficSourcesResultTypeSchema = type({})

export type AttachTrafficSourcesResultType = typeof AttachTrafficSourcesResultTypeSchema.infer

export const TrafficSourceIdentifierSchema = type({
  Identifier: type(XmlStringMaxLen511Schema).and(
    type('unknown').describe(
      '<p>Identifies the traffic source.</p> <p>For Application Load Balancers, Gateway Load Balancers, Network Load Balancers, and VPC Lattice, this will be the Amazon Resource Name (ARN) for a target group in this account and Region. For Classic Load Balancers, this will be the name of the Classic Load Balancer in this account and Region.</p> <p>For example: </p> <ul> <li> <p>Application Load Balancer ARN: <code>arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-targets/1234567890123456</code> </p> </li> <li> <p>Classic Load Balancer name: <code>my-classic-load-balancer</code> </p> </li> <li> <p>VPC Lattice ARN: <code>arn:aws:vpc-lattice:us-west-2:123456789012:targetgroup/tg-1234567890123456</code> </p> </li> </ul> <p>To get the ARN of a target group for a Application Load Balancer, Gateway Load Balancer, or Network Load Balancer, or the name of a Classic Load Balancer, use the Elastic Load Balancing <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> and <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operations.</p> <p>To get the ARN of a target group for VPC Lattice, use the VPC Lattice <a href="https://docs.aws.amazon.com/vpc-lattice/latest/APIReference/API_GetTargetGroup.html">GetTargetGroup</a> API operation.</p>',
    ),
  ),
  'Type?': type(XmlStringMaxLen511Schema).and(
    type('unknown').describe(
      '<p>Provides additional context for the value of <code>Identifier</code>.</p> <p>The following lists the valid values:</p> <ul> <li> <p> <code>elb</code> if <code>Identifier</code> is the name of a Classic Load Balancer.</p> </li> <li> <p> <code>elbv2</code> if <code>Identifier</code> is the ARN of an Application Load Balancer, Gateway Load Balancer, or Network Load Balancer target group.</p> </li> <li> <p> <code>vpc-lattice</code> if <code>Identifier</code> is the ARN of a VPC Lattice target group.</p> </li> </ul> <p>Required if the identifier is the name of a Classic Load Balancer.</p>',
    ),
  ),
}).describe('Identifying information for a traffic source.')

export type TrafficSourceIdentifier = typeof TrafficSourceIdentifierSchema.infer

export const XmlStringMaxLen64Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type XmlStringMaxLen64 = typeof XmlStringMaxLen64Schema.infer

export const XmlStringSchema = type('string')

export type XmlString = typeof XmlStringSchema.infer

export const FailedScheduledUpdateGroupActionRequestSchema = type({
  ScheduledActionName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the scheduled action.'),
  ),
  'ErrorCode?': type(XmlStringMaxLen64Schema).and(type('unknown').describe('The error code.')),
  'ErrorMessage?': type(XmlStringSchema).and(
    type('unknown').describe('The error message accompanying the error code.'),
  ),
}).describe('Describes a scheduled action that could not be created, updated, or deleted.')

export type FailedScheduledUpdateGroupActionRequest =
  typeof FailedScheduledUpdateGroupActionRequestSchema.infer

export const FailedScheduledUpdateGroupActionRequestsSchema = type(
  FailedScheduledUpdateGroupActionRequestSchema,
).array()

export type FailedScheduledUpdateGroupActionRequests =
  typeof FailedScheduledUpdateGroupActionRequestsSchema.infer

export const BatchDeleteScheduledActionAnswerSchema = type({
  'FailedScheduledActions?': type(FailedScheduledUpdateGroupActionRequestsSchema).and(
    type('unknown').describe(
      'The names of the scheduled actions that could not be deleted, including an error message.',
    ),
  ),
})

export type BatchDeleteScheduledActionAnswer = typeof BatchDeleteScheduledActionAnswerSchema.infer

export const BatchPutScheduledUpdateGroupActionAnswerSchema = type({
  'FailedScheduledUpdateGroupActions?': type(FailedScheduledUpdateGroupActionRequestsSchema).and(
    type('unknown').describe(
      'The names of the scheduled actions that could not be created or updated, including an error message.',
    ),
  ),
})

export type BatchPutScheduledUpdateGroupActionAnswer =
  typeof BatchPutScheduledUpdateGroupActionAnswerSchema.infer

export const TimestampTypeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampType = typeof TimestampTypeSchema.infer

export const AutoScalingGroupMinSizeSchema = type('number.integer')

export type AutoScalingGroupMinSize = typeof AutoScalingGroupMinSizeSchema.infer

export const AutoScalingGroupMaxSizeSchema = type('number.integer')

export type AutoScalingGroupMaxSize = typeof AutoScalingGroupMaxSizeSchema.infer

export const AutoScalingGroupDesiredCapacitySchema = type('number.integer')

export type AutoScalingGroupDesiredCapacity = typeof AutoScalingGroupDesiredCapacitySchema.infer

export const ScheduledUpdateGroupActionRequestSchema = type({
  ScheduledActionName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the scaling action.'),
  ),
  'StartTime?': type(TimestampTypeSchema).and(
    type('unknown').describe(
      '<p>The date and time for the action to start, in YYYY-MM-DDThh:mm:ssZ format in UTC/GMT only and in quotes (for example, <code>"2019-06-01T00:00:00Z"</code>).</p> <p>If you specify <code>Recurrence</code> and <code>StartTime</code>, Amazon EC2 Auto Scaling performs the action at this time, and then performs the action based on the specified recurrence.</p> <p>If you try to schedule the action in the past, Amazon EC2 Auto Scaling returns an error message.</p>',
    ),
  ),
  'EndTime?': type(TimestampTypeSchema).and(
    type('unknown').describe('The date and time for the recurring schedule to end, in UTC.'),
  ),
  'Recurrence?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>The recurring schedule for the action, in Unix cron syntax format. This format consists of five fields separated by white spaces: [Minute] [Hour] [Day_of_Month] [Month_of_Year] [Day_of_Week]. The value must be in quotes (for example, <code>"30 0 1 1,6,12 *"</code>). For more information about this format, see <a href="http://crontab.org">Crontab</a>.</p> <p>When <code>StartTime</code> and <code>EndTime</code> are specified with <code>Recurrence</code>, they form the boundaries of when the recurring action starts and stops.</p> <p>Cron expressions use Universal Coordinated Time (UTC) by default.</p>',
    ),
  ),
  'MinSize?': type(AutoScalingGroupMinSizeSchema).and(
    type('unknown').describe('The minimum size of the Auto Scaling group.'),
  ),
  'MaxSize?': type(AutoScalingGroupMaxSizeSchema).and(
    type('unknown').describe('The maximum size of the Auto Scaling group.'),
  ),
  'DesiredCapacity?': type(AutoScalingGroupDesiredCapacitySchema).and(
    type('unknown').describe(
      'The desired capacity is the initial capacity of the Auto Scaling group after the scheduled action runs and the capacity it attempts to maintain.',
    ),
  ),
  'TimeZone?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>Specifies the time zone for a cron expression. If a time zone is not provided, UTC is used by default. </p> <p>Valid values are the canonical names of the IANA time zones, derived from the IANA Time Zone Database (such as <code>Etc/GMT+9</code> or <code>Pacific/Tahiti</code>). For more information, see <a href="https://en.wikipedia.org/wiki/List_of_tz_database_time_zones">https://en.wikipedia.org/wiki/List_of_tz_database_time_zones</a>.</p>',
    ),
  ),
}).describe(
  'Describes information used for one or more scheduled scaling action updates in a <a>BatchPutScheduledUpdateGroupAction</a> operation.',
)

export type ScheduledUpdateGroupActionRequest = typeof ScheduledUpdateGroupActionRequestSchema.infer

export const AlreadyExistsFaultSchema = type('unknown')

export type AlreadyExistsFault = typeof AlreadyExistsFaultSchema.infer

export const LimitExceededFaultSchema = type('unknown')

export type LimitExceededFault = typeof LimitExceededFaultSchema.infer

export const CancelInstanceRefreshAnswerSchema = type({
  'InstanceRefreshId?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      'The instance refresh ID associated with the request. This is the unique ID assigned to the instance refresh when it was started.',
    ),
  ),
})

export type CancelInstanceRefreshAnswer = typeof CancelInstanceRefreshAnswerSchema.infer

export const ActiveInstanceRefreshNotFoundFaultSchema = type('unknown')

export type ActiveInstanceRefreshNotFoundFault =
  typeof ActiveInstanceRefreshNotFoundFaultSchema.infer

export const CompleteLifecycleActionAnswerSchema = type({})

export type CompleteLifecycleActionAnswer = typeof CompleteLifecycleActionAnswerSchema.infer

export const LaunchTemplateNameSchema = type('string')
  .and(/[a-zA-Z0-9\(\)\.\-\/_]+/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type LaunchTemplateName = typeof LaunchTemplateNameSchema.infer

export const LaunchTemplateSpecificationSchema = type({
  'LaunchTemplateId?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>The ID of the launch template. To get the template ID, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
    ),
  ),
  'LaunchTemplateName?': type(LaunchTemplateNameSchema).and(
    type('unknown').describe(
      '<p>The name of the launch template. To get the template name, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
    ),
  ),
  'Version?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      'The version number, <code>$Latest</code>, or <code>$Default</code>. To get the version number, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplateVersions.html">DescribeLaunchTemplateVersions</a> API operation. New launch template versions can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplateVersion.html">CreateLaunchTemplateVersion</a> API. If the value is <code>$Latest</code>, Amazon EC2 Auto Scaling selects the latest version of the launch template when launching instances. If the value is <code>$Default</code>, Amazon EC2 Auto Scaling selects the default version of the launch template when launching instances. The default value is <code>$Default</code>.',
    ),
  ),
}).describe(
  'Describes the launch template and the version of the launch template that Amazon EC2 Auto Scaling uses to launch Amazon EC2 instances. For more information about launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchTemplates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
)

export type LaunchTemplateSpecification = typeof LaunchTemplateSpecificationSchema.infer

export const XmlStringMaxLen32Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type XmlStringMaxLen32 = typeof XmlStringMaxLen32Schema.infer

export const NullablePositiveIntegerSchema = type('number.integer >= 0')

export type NullablePositiveInteger = typeof NullablePositiveIntegerSchema.infer

export const VCpuCountRequestSchema = type({
  Min: type(NullablePositiveIntegerSchema).and(
    type('unknown').describe('The minimum number of vCPUs.'),
  ),
  'Max?': type(NullablePositiveIntegerSchema).and(
    type('unknown').describe('The maximum number of vCPUs.'),
  ),
}).describe(
  'Specifies the minimum and maximum for the <code>VCpuCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
)

export type VCpuCountRequest = typeof VCpuCountRequestSchema.infer

export const MemoryMiBRequestSchema = type({
  Min: type(NullablePositiveIntegerSchema).and(
    type('unknown').describe('The memory minimum in MiB.'),
  ),
  'Max?': type(NullablePositiveIntegerSchema).and(
    type('unknown').describe('The memory maximum in MiB.'),
  ),
}).describe(
  'Specifies the minimum and maximum for the <code>MemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
)

export type MemoryMiBRequest = typeof MemoryMiBRequestSchema.infer

export const CpuManufacturerSchema = type("'intel' | 'amd' | 'amazon-web-services'")

export type CpuManufacturer = typeof CpuManufacturerSchema.infer

export const CpuManufacturersSchema = type(CpuManufacturerSchema).array()

export type CpuManufacturers = typeof CpuManufacturersSchema.infer

export const NullablePositiveDoubleSchema = type('number >= 0')

export type NullablePositiveDouble = typeof NullablePositiveDoubleSchema.infer

export const MemoryGiBPerVCpuRequestSchema = type({
  'Min?': type(NullablePositiveDoubleSchema).and(
    type('unknown').describe('The memory minimum in GiB.'),
  ),
  'Max?': type(NullablePositiveDoubleSchema).and(
    type('unknown').describe('The memory maximum in GiB.'),
  ),
}).describe(
  'Specifies the minimum and maximum for the <code>MemoryGiBPerVCpu</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
)

export type MemoryGiBPerVCpuRequest = typeof MemoryGiBPerVCpuRequestSchema.infer

export const ExcludedInstanceSchema = type('string')
  .and(/[a-zA-Z0-9\.\*\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))

export type ExcludedInstance = typeof ExcludedInstanceSchema.infer

export const ExcludedInstanceTypesSchema = type(type(ExcludedInstanceSchema).array()).and(
  type('unknown[] <= 400'),
)

export type ExcludedInstanceTypes = typeof ExcludedInstanceTypesSchema.infer

export const InstanceGenerationSchema = type("'current' | 'previous'")

export type InstanceGeneration = typeof InstanceGenerationSchema.infer

export const InstanceGenerationsSchema = type(InstanceGenerationSchema).array()

export type InstanceGenerations = typeof InstanceGenerationsSchema.infer

export const BareMetalSchema = type("'included' | 'excluded' | 'required'")

export type BareMetal = typeof BareMetalSchema.infer

export const BurstablePerformanceSchema = type("'included' | 'excluded' | 'required'")

export type BurstablePerformance = typeof BurstablePerformanceSchema.infer

export const NullableBooleanSchema = type('boolean')

export type NullableBoolean = typeof NullableBooleanSchema.infer

export const NetworkInterfaceCountRequestSchema = type({
  'Min?': type(NullablePositiveIntegerSchema).and(
    type('unknown').describe('The minimum number of network interfaces.'),
  ),
  'Max?': type(NullablePositiveIntegerSchema).and(
    type('unknown').describe('The maximum number of network interfaces.'),
  ),
}).describe(
  'Specifies the minimum and maximum for the <code>NetworkInterfaceCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
)

export type NetworkInterfaceCountRequest = typeof NetworkInterfaceCountRequestSchema.infer

export const LocalStorageSchema = type("'included' | 'excluded' | 'required'")

export type LocalStorage = typeof LocalStorageSchema.infer

export const LocalStorageTypeSchema = type("'hdd' | 'ssd'")

export type LocalStorageType = typeof LocalStorageTypeSchema.infer

export const LocalStorageTypesSchema = type(LocalStorageTypeSchema).array()

export type LocalStorageTypes = typeof LocalStorageTypesSchema.infer

export const TotalLocalStorageGBRequestSchema = type({
  'Min?': type(NullablePositiveDoubleSchema).and(
    type('unknown').describe('The storage minimum in GB.'),
  ),
  'Max?': type(NullablePositiveDoubleSchema).and(
    type('unknown').describe('The storage maximum in GB.'),
  ),
}).describe(
  'Specifies the minimum and maximum for the <code>TotalLocalStorageGB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
)

export type TotalLocalStorageGBRequest = typeof TotalLocalStorageGBRequestSchema.infer

export const BaselineEbsBandwidthMbpsRequestSchema = type({
  'Min?': type(NullablePositiveIntegerSchema).and(
    type('unknown').describe('The minimum value in Mbps.'),
  ),
  'Max?': type(NullablePositiveIntegerSchema).and(
    type('unknown').describe('The maximum value in Mbps.'),
  ),
}).describe(
  'Specifies the minimum and maximum for the <code>BaselineEbsBandwidthMbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
)

export type BaselineEbsBandwidthMbpsRequest = typeof BaselineEbsBandwidthMbpsRequestSchema.infer

export const AcceleratorTypeSchema = type("'gpu' | 'fpga' | 'inference'")

export type AcceleratorType = typeof AcceleratorTypeSchema.infer

export const AcceleratorTypesSchema = type(AcceleratorTypeSchema).array()

export type AcceleratorTypes = typeof AcceleratorTypesSchema.infer

export const AcceleratorCountRequestSchema = type({
  'Min?': type(NullablePositiveIntegerSchema).and(type('unknown').describe('The minimum value.')),
  'Max?': type(NullablePositiveIntegerSchema).and(type('unknown').describe('The maximum value.')),
}).describe(
  'Specifies the minimum and maximum for the <code>AcceleratorCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
)

export type AcceleratorCountRequest = typeof AcceleratorCountRequestSchema.infer

export const AcceleratorManufacturerSchema = type(
  "'nvidia' | 'amd' | 'amazon-web-services' | 'xilinx'",
)

export type AcceleratorManufacturer = typeof AcceleratorManufacturerSchema.infer

export const AcceleratorManufacturersSchema = type(AcceleratorManufacturerSchema).array()

export type AcceleratorManufacturers = typeof AcceleratorManufacturersSchema.infer

export const AcceleratorNameSchema = type(
  "'a100' | 'v100' | 'k80' | 't4' | 'm60' | 'radeon-pro-v520' | 'vu9p'",
)

export type AcceleratorName = typeof AcceleratorNameSchema.infer

export const AcceleratorNamesSchema = type(AcceleratorNameSchema).array()

export type AcceleratorNames = typeof AcceleratorNamesSchema.infer

export const AcceleratorTotalMemoryMiBRequestSchema = type({
  'Min?': type(NullablePositiveIntegerSchema).and(
    type('unknown').describe('The memory minimum in MiB.'),
  ),
  'Max?': type(NullablePositiveIntegerSchema).and(
    type('unknown').describe('The memory maximum in MiB.'),
  ),
}).describe(
  'Specifies the minimum and maximum for the <code>AcceleratorTotalMemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
)

export type AcceleratorTotalMemoryMiBRequest = typeof AcceleratorTotalMemoryMiBRequestSchema.infer

export const NetworkBandwidthGbpsRequestSchema = type({
  'Min?': type(NullablePositiveDoubleSchema).and(
    type('unknown').describe(
      'The minimum amount of network bandwidth, in gigabits per second (Gbps).',
    ),
  ),
  'Max?': type(NullablePositiveDoubleSchema).and(
    type('unknown').describe(
      'The maximum amount of network bandwidth, in gigabits per second (Gbps).',
    ),
  ),
}).describe(
  '<p>Specifies the minimum and maximum for the <code>NetworkBandwidthGbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.</p> <note> <p>Setting the minimum bandwidth does not guarantee that your instance will achieve the minimum bandwidth. Amazon EC2 will identify instance types that support the specified minimum bandwidth, but the actual bandwidth of your instance might go below the specified minimum at times. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html#available-instance-bandwidth">Available instance bandwidth</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
)

export type NetworkBandwidthGbpsRequest = typeof NetworkBandwidthGbpsRequestSchema.infer

export const AllowedInstanceTypeSchema = type('string')
  .and(/[a-zA-Z0-9\.\*\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))

export type AllowedInstanceType = typeof AllowedInstanceTypeSchema.infer

export const AllowedInstanceTypesSchema = type(type(AllowedInstanceTypeSchema).array()).and(
  type('unknown[] <= 400'),
)

export type AllowedInstanceTypes = typeof AllowedInstanceTypesSchema.infer

export const InstanceRequirementsSchema = type({
  VCpuCount: type(VCpuCountRequestSchema).and(
    type('unknown').describe('The minimum and maximum number of vCPUs for an instance type.'),
  ),
  MemoryMiB: type(MemoryMiBRequestSchema).and(
    type('unknown').describe(
      'The minimum and maximum instance memory size for an instance type, in MiB.',
    ),
  ),
  'CpuManufacturers?': type(CpuManufacturersSchema).and(
    type('unknown').describe(
      "<p>Lists which specific CPU manufacturers to include.</p> <ul> <li> <p>For instance types with Intel CPUs, specify <code>intel</code>.</p> </li> <li> <p>For instance types with AMD CPUs, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services CPUs, specify <code>amazon-web-services</code>.</p> </li> </ul> <note> <p>Don't confuse the CPU hardware manufacturer with the CPU hardware architecture. Instances will be launched with a compatible CPU architecture based on the Amazon Machine Image (AMI) that you specify in your launch template. </p> </note> <p>Default: Any manufacturer</p>",
    ),
  ),
  'MemoryGiBPerVCpu?': type(MemoryGiBPerVCpuRequestSchema).and(
    type('unknown').describe(
      '<p>The minimum and maximum amount of memory per vCPU for an instance type, in GiB.</p> <p>Default: No minimum or maximum limits</p>',
    ),
  ),
  'ExcludedInstanceTypes?': type(ExcludedInstanceTypesSchema).and(
    type('unknown').describe(
      "<p>The instance types to exclude. You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to exclude an instance family, type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>. </p> <p>For example, if you specify <code>c5*</code>, you are excluding the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will exclude all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>ExcludedInstanceTypes</code>, you can't specify <code>AllowedInstanceTypes</code>.</p> </note> <p>Default: No excluded instance types</p>",
    ),
  ),
  'InstanceGenerations?': type(InstanceGenerationsSchema).and(
    type('unknown').describe(
      '<p>Indicates whether current or previous generation instance types are included.</p> <ul> <li> <p>For current generation instance types, specify <code>current</code>. The current generation includes EC2 instance types currently recommended for use. This typically includes the latest two to three generations in each instance family. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </li> <li> <p>For previous generation instance types, specify <code>previous</code>.</p> </li> </ul> <p>Default: Any current or previous generation</p>',
    ),
  ),
  'SpotMaxPricePercentageOverLowestPrice?': type(NullablePositiveIntegerSchema).and(
    type('unknown').describe(
      '<p>The price protection threshold for Spot Instances. This is the maximum you’ll pay for a Spot Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>100</code> </p>',
    ),
  ),
  'OnDemandMaxPricePercentageOverLowestPrice?': type(NullablePositiveIntegerSchema).and(
    type('unknown').describe(
      '<p>The price protection threshold for On-Demand Instances. This is the maximum you’ll pay for an On-Demand Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>20</code> </p>',
    ),
  ),
  'BareMetal?': type(BareMetalSchema).and(
    type('unknown').describe(
      '<p>Indicates whether bare metal instance types are included, excluded, or required.</p> <p>Default: <code>excluded</code> </p>',
    ),
  ),
  'BurstablePerformance?': type(BurstablePerformanceSchema).and(
    type('unknown').describe(
      '<p>Indicates whether burstable performance instance types are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>excluded</code> </p>',
    ),
  ),
  'RequireHibernateSupport?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates whether instance types must provide On-Demand Instance hibernation support.</p> <p>Default: <code>false</code> </p>',
    ),
  ),
  'NetworkInterfaceCount?': type(NetworkInterfaceCountRequestSchema).and(
    type('unknown').describe(
      '<p>The minimum and maximum number of network interfaces for an instance type.</p> <p>Default: No minimum or maximum limits</p>',
    ),
  ),
  'LocalStorage?': type(LocalStorageSchema).and(
    type('unknown').describe(
      '<p>Indicates whether instance types with instance store volumes are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>included</code> </p>',
    ),
  ),
  'LocalStorageTypes?': type(LocalStorageTypesSchema).and(
    type('unknown').describe(
      '<p>Indicates the type of local storage that is required.</p> <ul> <li> <p>For instance types with hard disk drive (HDD) storage, specify <code>hdd</code>.</p> </li> <li> <p>For instance types with solid state drive (SSD) storage, specify <code>ssd</code>.</p> </li> </ul> <p>Default: Any local storage type</p>',
    ),
  ),
  'TotalLocalStorageGB?': type(TotalLocalStorageGBRequestSchema).and(
    type('unknown').describe(
      '<p>The minimum and maximum total local storage size for an instance type, in GB.</p> <p>Default: No minimum or maximum limits</p>',
    ),
  ),
  'BaselineEbsBandwidthMbps?': type(BaselineEbsBandwidthMbpsRequestSchema).and(
    type('unknown').describe(
      '<p>The minimum and maximum baseline bandwidth performance for an instance type, in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS–optimized instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: No minimum or maximum limits</p>',
    ),
  ),
  'AcceleratorTypes?': type(AcceleratorTypesSchema).and(
    type('unknown').describe(
      '<p>Lists the accelerator types that must be on an instance type.</p> <ul> <li> <p>For instance types with GPU accelerators, specify <code>gpu</code>.</p> </li> <li> <p>For instance types with FPGA accelerators, specify <code>fpga</code>.</p> </li> <li> <p>For instance types with inference accelerators, specify <code>inference</code>.</p> </li> </ul> <p>Default: Any accelerator type</p>',
    ),
  ),
  'AcceleratorCount?': type(AcceleratorCountRequestSchema).and(
    type('unknown').describe(
      '<p>The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) for an instance type.</p> <p>To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.</p> <p>Default: No minimum or maximum limits</p>',
    ),
  ),
  'AcceleratorManufacturers?': type(AcceleratorManufacturersSchema).and(
    type('unknown').describe(
      '<p>Indicates whether instance types must have accelerators by specific manufacturers.</p> <ul> <li> <p>For instance types with NVIDIA devices, specify <code>nvidia</code>.</p> </li> <li> <p>For instance types with AMD devices, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services devices, specify <code>amazon-web-services</code>.</p> </li> <li> <p>For instance types with Xilinx devices, specify <code>xilinx</code>.</p> </li> </ul> <p>Default: Any manufacturer</p>',
    ),
  ),
  'AcceleratorNames?': type(AcceleratorNamesSchema).and(
    type('unknown').describe(
      '<p>Lists the accelerators that must be on an instance type.</p> <ul> <li> <p>For instance types with NVIDIA A100 GPUs, specify <code>a100</code>.</p> </li> <li> <p>For instance types with NVIDIA V100 GPUs, specify <code>v100</code>.</p> </li> <li> <p>For instance types with NVIDIA K80 GPUs, specify <code>k80</code>.</p> </li> <li> <p>For instance types with NVIDIA T4 GPUs, specify <code>t4</code>.</p> </li> <li> <p>For instance types with NVIDIA M60 GPUs, specify <code>m60</code>.</p> </li> <li> <p>For instance types with AMD Radeon Pro V520 GPUs, specify <code>radeon-pro-v520</code>.</p> </li> <li> <p>For instance types with Xilinx VU9P FPGAs, specify <code>vu9p</code>.</p> </li> </ul> <p>Default: Any accelerator</p>',
    ),
  ),
  'AcceleratorTotalMemoryMiB?': type(AcceleratorTotalMemoryMiBRequestSchema).and(
    type('unknown').describe(
      '<p>The minimum and maximum total memory size for the accelerators on an instance type, in MiB.</p> <p>Default: No minimum or maximum limits</p>',
    ),
  ),
  'NetworkBandwidthGbps?': type(NetworkBandwidthGbpsRequestSchema).and(
    type('unknown').describe(
      '<p>The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).</p> <p>Default: No minimum or maximum limits</p>',
    ),
  ),
  'AllowedInstanceTypes?': type(AllowedInstanceTypesSchema).and(
    type('unknown').describe(
      "<p>The instance types to apply your specified attributes against. All other instance types are ignored, even if they match your specified attributes.</p> <p>You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to allow an instance type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>.</p> <p>For example, if you specify <code>c5*</code>, Amazon EC2 Auto Scaling will allow the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will allow all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>AllowedInstanceTypes</code>, you can't specify <code>ExcludedInstanceTypes</code>.</p> </note> <p>Default: All instance types</p>",
    ),
  ),
}).describe(
  '<p>The attributes for the instance types for a mixed instances policy. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>When you specify multiple attributes, you get instance types that satisfy all of the specified attributes. If you specify multiple values for an attribute, you get instance types that satisfy any of the specified values.</p> <p>To limit the list of instance types from which Amazon EC2 Auto Scaling can identify matching instance types, you can use one of the following parameters, but not both in the same request:</p> <ul> <li> <p> <code>AllowedInstanceTypes</code> - The instance types to include in the list. All other instance types are ignored, even if they match your specified attributes.</p> </li> <li> <p> <code>ExcludedInstanceTypes</code> - The instance types to exclude from the list, even if they match your specified attributes.</p> </li> </ul> <note> <p>You must specify <code>VCpuCount</code> and <code>MemoryMiB</code>. All other attributes are optional. Any unspecified optional attribute is set to its default.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-instance-type-requirements.html">Creating an Auto Scaling group using attribute-based instance type selection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. For help determining which instance types match your attributes before you apply them to your Auto Scaling group, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html#ec2fleet-get-instance-types-from-instance-requirements">Preview instance types with specified attributes</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p>',
)

export type InstanceRequirements = typeof InstanceRequirementsSchema.infer

export const LaunchTemplateOverridesSchema = type({
  'InstanceType?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>The instance type, such as <code>m3.xlarge</code>. You must specify an instance type that is supported in your requested Region and Availability Zones. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>You can specify up to 40 instance types per Auto Scaling group.</p>',
    ),
  ),
  'WeightedCapacity?': type(XmlStringMaxLen32Schema).and(
    type('unknown').describe(
      '<p>If you provide a list of instance types to use, you can specify the number of capacity units provided by each instance type in terms of virtual CPUs, memory, storage, throughput, or other relative performance characteristic. When a Spot or On-Demand Instance is launched, the capacity units count toward the desired capacity. Amazon EC2 Auto Scaling launches instances until the desired capacity is totally fulfilled, even if this results in an overage. For example, if there are two units remaining to fulfill capacity, and Amazon EC2 Auto Scaling can only launch an instance with a <code>WeightedCapacity</code> of five units, the instance is launched, and the desired capacity is exceeded by three units. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-instance-weighting.html">Configuring instance weighting for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. Value must be in the range of 1–999.</p> <p>If you specify a value for <code>WeightedCapacity</code> for one instance type, you must specify a value for <code>WeightedCapacity</code> for all of them.</p> <important> <p>Every Auto Scaling group has three size parameters (<code>DesiredCapacity</code>, <code>MaxSize</code>, and <code>MinSize</code>). Usually, you set these sizes based on a specific number of instances. However, if you configure a mixed instances policy that defines weights for the instance types, you must specify these sizes with the same units that you use for weighting instances. </p> </important>',
    ),
  ),
  'LaunchTemplateSpecification?': type(LaunchTemplateSpecificationSchema).and(
    type('unknown').describe(
      '<p>Provides a launch template for the specified instance type or set of instance requirements. For example, some instance types might require a launch template with a different AMI. If not provided, Amazon EC2 Auto Scaling uses the launch template that\'s specified in the <code>LaunchTemplate</code> definition. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-launch-template-overrides.html">Specifying a different launch template for an instance type</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. </p> <p>You can specify up to 20 launch templates per Auto Scaling group. The launch templates specified in the overrides and in the <code>LaunchTemplate</code> definition count towards this limit.</p>',
    ),
  ),
  'InstanceRequirements?': type(InstanceRequirementsSchema).and(
    type('unknown').describe(
      "<p>The instance requirements. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>You can specify up to four separate sets of instance requirements per Auto Scaling group. This is useful for provisioning instances from different Amazon Machine Images (AMIs) in the same Auto Scaling group. To do this, create the AMIs and create a new launch template for each AMI. Then, create a compatible set of instance requirements for each launch template. </p> <note> <p>If you specify <code>InstanceRequirements</code>, you can't specify <code>InstanceType</code>.</p> </note>",
    ),
  ),
}).describe(
  "<p>Use this structure to let Amazon EC2 Auto Scaling do the following when the Auto Scaling group has a mixed instances policy:</p> <ul> <li> <p>Override the instance type that is specified in the launch template.</p> </li> <li> <p>Use multiple instance types.</p> </li> </ul> <p>Specify the instance types that you want, or define your instance requirements instead and let Amazon EC2 Auto Scaling provision the available instance types that meet your requirements. This can provide Amazon EC2 Auto Scaling with a larger selection of instance types to choose from when fulfilling Spot and On-Demand capacities. You can view which instance types are matched before you apply the instance requirements to your Auto Scaling group.</p> <p>After you define your instance requirements, you don't have to keep updating these settings to get new EC2 instance types automatically. Amazon EC2 Auto Scaling uses the instance requirements of the Auto Scaling group to determine whether a new EC2 instance type can be used.</p>",
)

export type LaunchTemplateOverrides = typeof LaunchTemplateOverridesSchema.infer

export const OverridesSchema = type(LaunchTemplateOverridesSchema).array()

export type Overrides = typeof OverridesSchema.infer

export const LaunchTemplateSchema = type({
  'LaunchTemplateSpecification?': type(LaunchTemplateSpecificationSchema).and(
    type('unknown').describe('The launch template.'),
  ),
  'Overrides?': type(OverridesSchema).and(
    type('unknown').describe(
      'Any properties that you specify override the same properties in the launch template.',
    ),
  ),
}).describe(
  'Use this structure to specify the launch templates and instance types (overrides) for a mixed instances policy.',
)

export type LaunchTemplate = typeof LaunchTemplateSchema.infer

export const OnDemandBaseCapacitySchema = type('number.integer')

export type OnDemandBaseCapacity = typeof OnDemandBaseCapacitySchema.infer

export const OnDemandPercentageAboveBaseCapacitySchema = type('number.integer')

export type OnDemandPercentageAboveBaseCapacity =
  typeof OnDemandPercentageAboveBaseCapacitySchema.infer

export const SpotInstancePoolsSchema = type('number.integer')

export type SpotInstancePools = typeof SpotInstancePoolsSchema.infer

export const MixedInstanceSpotPriceSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type MixedInstanceSpotPrice = typeof MixedInstanceSpotPriceSchema.infer

export const InstancesDistributionSchema = type({
  'OnDemandAllocationStrategy?': type(XmlStringSchema).and(
    type('unknown').describe(
      "<p>The allocation strategy to apply to your On-Demand Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>lowest-price</dt> <dd> <p>Uses price to determine which instance types are the highest priority, launching the lowest priced instance types within an Availability Zone first. This is the default value for Auto Scaling groups that specify <a>InstanceRequirements</a>. </p> </dd> <dt>prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling launches your highest priority instance types first. If all your On-Demand capacity cannot be fulfilled using your highest priority instance type, then Amazon EC2 Auto Scaling launches the remaining capacity using the second priority instance type, and so on. This is the default value for Auto Scaling groups that don't specify <a>InstanceRequirements</a> and cannot be used for groups that do.</p> </dd> </dl>",
    ),
  ),
  'OnDemandBaseCapacity?': type(OnDemandBaseCapacitySchema).and(
    type('unknown').describe(
      "<p>The minimum amount of the Auto Scaling group's capacity that must be fulfilled by On-Demand Instances. This base portion is launched first as your group scales.</p> <p>This number has the same unit of measurement as the group's desired capacity. If you change the default unit of measurement (number of instances) by specifying weighted capacity values in your launch template overrides list, or by changing the default desired capacity type setting of the group, you must specify this number using the same unit of measurement.</p> <p>Default: 0</p>",
    ),
  ),
  'OnDemandPercentageAboveBaseCapacity?': type(OnDemandPercentageAboveBaseCapacitySchema).and(
    type('unknown').describe(
      '<p>Controls the percentages of On-Demand Instances and Spot Instances for your additional capacity beyond <code>OnDemandBaseCapacity</code>. Expressed as a number (for example, 20 specifies 20% On-Demand Instances, 80% Spot Instances). If set to 100, only On-Demand Instances are used.</p> <p>Default: 100</p>',
    ),
  ),
  'SpotAllocationStrategy?': type(XmlStringSchema).and(
    type('unknown').describe(
      '<p>The allocation strategy to apply to your Spot Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>capacity-optimized</dt> <dd> <p>Requests Spot Instances using pools that are optimally chosen based on the available Spot capacity. This strategy has the lowest risk of interruption. To give certain instance types a higher chance of launching first, use <code>capacity-optimized-prioritized</code>.</p> </dd> <dt>capacity-optimized-prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling honors the instance type priorities on a best effort basis but optimizes for capacity first. Note that if the On-Demand allocation strategy is set to <code>prioritized</code>, the same priority is applied when fulfilling On-Demand capacity. This is not a valid value for Auto Scaling groups that specify <a>InstanceRequirements</a>.</p> </dd> <dt>lowest-price</dt> <dd> <p>Requests Spot Instances using the lowest priced pools within an Availability Zone, across the number of Spot pools that you specify for the <code>SpotInstancePools</code> property. To ensure that your desired capacity is met, you might receive Spot Instances from several pools. This is the default value, but it might lead to high interruption rates because this strategy only considers instance price and not available capacity.</p> </dd> <dt>price-capacity-optimized (recommended)</dt> <dd> <p>The price and capacity optimized allocation strategy looks at both price and capacity to select the Spot Instance pools that are the least likely to be interrupted and have the lowest possible price.</p> </dd> </dl>',
    ),
  ),
  'SpotInstancePools?': type(SpotInstancePoolsSchema).and(
    type('unknown').describe(
      '<p>The number of Spot Instance pools across which to allocate your Spot Instances. The Spot pools are determined from the different instance types in the overrides. Valid only when the <code>SpotAllocationStrategy</code> is <code>lowest-price</code>. Value must be in the range of 1–20.</p> <p>Default: 2</p>',
    ),
  ),
  'SpotMaxPrice?': type(MixedInstanceSpotPriceSchema).and(
    type('unknown').describe(
      '<p>The maximum price per unit hour that you are willing to pay for a Spot Instance. If your maximum price is lower than the Spot price for the instance types that you selected, your Spot Instances are not launched. We do not recommend specifying a maximum price because it can lead to increased interruptions. When Spot Instances launch, you pay the current Spot price. To remove a maximum price that you previously set, include the property but specify an empty string ("") for the value.</p> <important> <p>If you specify a maximum price, your instances will be interrupted more frequently than if you do not specify one.</p> </important> <p>Valid Range: Minimum value of 0.001</p>',
    ),
  ),
}).describe(
  'Use this structure to specify the distribution of On-Demand Instances and Spot Instances and the allocation strategies used to fulfill On-Demand and Spot capacities for a mixed instances policy.',
)

export type InstancesDistribution = typeof InstancesDistributionSchema.infer

export const XmlStringMaxLen1600Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type XmlStringMaxLen1600 = typeof XmlStringMaxLen1600Schema.infer

export const AsciiStringMaxLen255Schema = type('string')
  .and(/[A-Za-z0-9\-_\/]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type AsciiStringMaxLen255 = typeof AsciiStringMaxLen255Schema.infer

export const LifecycleTransitionSchema = type('string')

export type LifecycleTransition = typeof LifecycleTransitionSchema.infer

export const XmlStringMaxLen1023Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1023 || ctx.mustBe('at most 1023 characters'))

export type XmlStringMaxLen1023 = typeof XmlStringMaxLen1023Schema.infer

export const HeartbeatTimeoutSchema = type('number.integer')

export type HeartbeatTimeout = typeof HeartbeatTimeoutSchema.infer

export const LifecycleActionResultSchema = type('string')

export type LifecycleActionResult = typeof LifecycleActionResultSchema.infer

export const NotificationTargetResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type NotificationTargetResourceName = typeof NotificationTargetResourceNameSchema.infer

export const LifecycleHookSpecificationSchema = type({
  LifecycleHookName: type(AsciiStringMaxLen255Schema).and(
    type('unknown').describe('The name of the lifecycle hook.'),
  ),
  LifecycleTransition: type(LifecycleTransitionSchema).and(
    type('unknown').describe(
      '<p>The lifecycle transition. For Auto Scaling groups, there are two major lifecycle transitions.</p> <ul> <li> <p>To create a lifecycle hook for scale-out events, specify <code>autoscaling:EC2_INSTANCE_LAUNCHING</code>.</p> </li> <li> <p>To create a lifecycle hook for scale-in events, specify <code>autoscaling:EC2_INSTANCE_TERMINATING</code>.</p> </li> </ul>',
    ),
  ),
  'NotificationMetadata?': type(XmlStringMaxLen1023Schema).and(
    type('unknown').describe(
      'Additional information that you want to include any time Amazon EC2 Auto Scaling sends a message to the notification target.',
    ),
  ),
  'HeartbeatTimeout?': type(HeartbeatTimeoutSchema).and(
    type('unknown').describe(
      'The maximum time, in seconds, that can elapse before the lifecycle hook times out. The range is from <code>30</code> to <code>7200</code> seconds. The default value is <code>3600</code> seconds (1 hour).',
    ),
  ),
  'DefaultResult?': type(LifecycleActionResultSchema).and(
    type('unknown').describe(
      '<p>The action the Auto Scaling group takes when the lifecycle hook timeout elapses or if an unexpected failure occurs. The default value is <code>ABANDON</code>.</p> <p>Valid values: <code>CONTINUE</code> | <code>ABANDON</code> </p>',
    ),
  ),
  'NotificationTargetARN?': type(NotificationTargetResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the notification target that Amazon EC2 Auto Scaling sends notifications to when an instance is in a wait state for the lifecycle hook. You can specify an Amazon SNS topic or an Amazon SQS queue.',
    ),
  ),
  'RoleARN?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>The ARN of the IAM role that allows the Auto Scaling group to publish to the specified notification target. For information about creating this role, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/prepare-for-lifecycle-notifications.html#lifecycle-hook-notification-target">Configure a notification target for a lifecycle hook</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Valid only if the notification target is an Amazon SNS topic or an Amazon SQS queue.</p>',
    ),
  ),
}).describe(
  '<p>Describes information used to specify a lifecycle hook for an Auto Scaling group.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/lifecycle-hooks.html">Amazon EC2 Auto Scaling lifecycle hooks</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
)

export type LifecycleHookSpecification = typeof LifecycleHookSpecificationSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const PropagateAtLaunchSchema = type('boolean')

export type PropagateAtLaunch = typeof PropagateAtLaunchSchema.infer

export const TagSchema = type({
  'ResourceId?': type(XmlStringSchema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'ResourceType?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The type of resource. The only supported value is <code>auto-scaling-group</code>.',
    ),
  ),
  Key: type(TagKeySchema).and(type('unknown').describe('The tag key.')),
  'Value?': type(TagValueSchema).and(type('unknown').describe('The tag value.')),
  'PropagateAtLaunch?': type(PropagateAtLaunchSchema).and(
    type('unknown').describe(
      'Determines whether the tag is added to new instances as they are launched in the group.',
    ),
  ),
}).describe('Describes a tag for an Auto Scaling group.')

export type Tag = typeof TagSchema.infer

export const BlockDeviceEbsVolumeSizeSchema = type('number.integer >= 1 & number.integer <= 16384')

export type BlockDeviceEbsVolumeSize = typeof BlockDeviceEbsVolumeSizeSchema.infer

export const BlockDeviceEbsVolumeTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type BlockDeviceEbsVolumeType = typeof BlockDeviceEbsVolumeTypeSchema.infer

export const BlockDeviceEbsDeleteOnTerminationSchema = type('boolean')

export type BlockDeviceEbsDeleteOnTermination = typeof BlockDeviceEbsDeleteOnTerminationSchema.infer

export const BlockDeviceEbsIopsSchema = type('number.integer >= 100 & number.integer <= 20000')

export type BlockDeviceEbsIops = typeof BlockDeviceEbsIopsSchema.infer

export const BlockDeviceEbsEncryptedSchema = type('boolean')

export type BlockDeviceEbsEncrypted = typeof BlockDeviceEbsEncryptedSchema.infer

export const BlockDeviceEbsThroughputSchema = type('number.integer >= 125 & number.integer <= 1000')

export type BlockDeviceEbsThroughput = typeof BlockDeviceEbsThroughputSchema.infer

export const EbsSchema = type({
  'SnapshotId?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>The snapshot ID of the volume to use.</p> <p>You must specify either a <code>VolumeSize</code> or a <code>SnapshotId</code>.</p>',
    ),
  ),
  'VolumeSize?': type(BlockDeviceEbsVolumeSizeSchema).and(
    type('unknown').describe(
      '<p>The volume size, in GiBs. The following are the supported volumes sizes for each volume type: </p> <ul> <li> <p> <code>gp2</code> and <code>gp3</code>: 1-16,384</p> </li> <li> <p> <code>io1</code>: 4-16,384</p> </li> <li> <p> <code>st1</code> and <code>sc1</code>: 125-16,384</p> </li> <li> <p> <code>standard</code>: 1-1,024</p> </li> </ul> <p>You must specify either a <code>SnapshotId</code> or a <code>VolumeSize</code>. If you specify both <code>SnapshotId</code> and <code>VolumeSize</code>, the volume size must be equal or greater than the size of the snapshot.</p>',
    ),
  ),
  'VolumeType?': type(BlockDeviceEbsVolumeTypeSchema).and(
    type('unknown').describe(
      '<p>The volume type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumeTypes.html">Amazon EBS volume types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Valid values: <code>standard</code> | <code>io1</code> | <code>gp2</code> | <code>st1</code> | <code>sc1</code> | <code>gp3</code> </p>',
    ),
  ),
  'DeleteOnTermination?': type(BlockDeviceEbsDeleteOnTerminationSchema).and(
    type('unknown').describe(
      'Indicates whether the volume is deleted on instance termination. For Amazon EC2 Auto Scaling, the default value is <code>true</code>.',
    ),
  ),
  'Iops?': type(BlockDeviceEbsIopsSchema).and(
    type('unknown').describe(
      '<p>The number of input/output (I/O) operations per second (IOPS) to provision for the volume. For <code>gp3</code> and <code>io1</code> volumes, this represents the number of IOPS that are provisioned for the volume. For <code>gp2</code> volumes, this represents the baseline performance of the volume and the rate at which the volume accumulates I/O credits for bursting. </p> <p>The following are the supported values for each volume type: </p> <ul> <li> <p> <code>gp3</code>: 3,000-16,000 IOPS</p> </li> <li> <p> <code>io1</code>: 100-64,000 IOPS</p> </li> </ul> <p>For <code>io1</code> volumes, we guarantee 64,000 IOPS only for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#ec2-nitro-instances">Instances built on the Nitro System</a>. Other instance families guarantee performance up to 32,000 IOPS. </p> <p> <code>Iops</code> is supported when the volume type is <code>gp3</code> or <code>io1</code> and required only when the volume type is <code>io1</code>. (Not used with <code>standard</code>, <code>gp2</code>, <code>st1</code>, or <code>sc1</code> volumes.) </p>',
    ),
  ),
  'Encrypted?': type(BlockDeviceEbsEncryptedSchema).and(
    type('unknown').describe(
      '<p>Specifies whether the volume should be encrypted. Encrypted EBS volumes can only be attached to instances that support Amazon EBS encryption. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#EBSEncryption_supported_instances">Supported instance types</a>. If your AMI uses encrypted volumes, you can also only launch it on supported instance types.</p> <note> <p>If you are creating a volume from a snapshot, you cannot create an unencrypted volume from an encrypted snapshot. Also, you cannot specify a KMS key ID when using a launch configuration.</p> <p>If you enable encryption by default, the EBS volumes that you create are always encrypted, either using the Amazon Web Services managed KMS key or a customer-managed KMS key, regardless of whether the snapshot was encrypted. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-data-protection.html#encryption">Use Amazon Web Services KMS keys to encrypt Amazon EBS volumes</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> </note>',
    ),
  ),
  'Throughput?': type(BlockDeviceEbsThroughputSchema).and(
    type('unknown').describe('The throughput (MiBps) to provision for a <code>gp3</code> volume.'),
  ),
}).describe(
  'Describes information used to set up an Amazon EBS volume specified in a block device mapping.',
)

export type Ebs = typeof EbsSchema.infer

export const NoDeviceSchema = type('boolean')

export type NoDevice = typeof NoDeviceSchema.infer

export const BlockDeviceMappingSchema = type({
  'VirtualName?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      'The name of the instance store volume (virtual device) to attach to an instance at launch. The name must be in the form ephemeral<i>X</i> where <i>X</i> is a number starting from zero (0), for example, <code>ephemeral0</code>.',
    ),
  ),
  DeviceName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>The device name assigned to the volume (for example, <code>/dev/sdh</code> or <code>xvdh</code>). For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/device_naming.html">Device naming on Linux instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <note> <p>To define a block device mapping, set the device name and exactly one of the following properties: <code>Ebs</code>, <code>NoDevice</code>, or <code>VirtualName</code>.</p> </note>',
    ),
  ),
  'Ebs?': type(EbsSchema).and(
    type('unknown').describe('Information to attach an EBS volume to an instance at launch.'),
  ),
  'NoDevice?': type(NoDeviceSchema).and(
    type('unknown').describe(
      '<p>Setting this value to <code>true</code> prevents a volume that is included in the block device mapping of the AMI from being mapped to the specified device name at launch.</p> <p>If <code>NoDevice</code> is <code>true</code> for the root device, instances might fail the EC2 health check. In that case, Amazon EC2 Auto Scaling launches replacement instances.</p>',
    ),
  ),
}).describe('Describes a block device mapping.')

export type BlockDeviceMapping = typeof BlockDeviceMappingSchema.infer

export const MonitoringEnabledSchema = type('boolean')

export type MonitoringEnabled = typeof MonitoringEnabledSchema.infer

export const InstanceMetadataHttpTokensStateSchema = type("'optional' | 'required'")

export type InstanceMetadataHttpTokensState = typeof InstanceMetadataHttpTokensStateSchema.infer

export const InstanceMetadataHttpPutResponseHopLimitSchema = type(
  'number.integer >= 1 & number.integer <= 64',
)

export type InstanceMetadataHttpPutResponseHopLimit =
  typeof InstanceMetadataHttpPutResponseHopLimitSchema.infer

export const InstanceMetadataEndpointStateSchema = type("'disabled' | 'enabled'")

export type InstanceMetadataEndpointState = typeof InstanceMetadataEndpointStateSchema.infer

export const ResourceInUseFaultSchema = type('unknown')

export type ResourceInUseFault = typeof ResourceInUseFaultSchema.infer

export const ScalingActivityInProgressFaultSchema = type('unknown')

export type ScalingActivityInProgressFault = typeof ScalingActivityInProgressFaultSchema.infer

export const DeleteLifecycleHookAnswerSchema = type({})

export type DeleteLifecycleHookAnswer = typeof DeleteLifecycleHookAnswerSchema.infer

export const DeleteWarmPoolAnswerSchema = type({})

export type DeleteWarmPoolAnswer = typeof DeleteWarmPoolAnswerSchema.infer

export const MaxNumberOfAutoScalingGroupsSchema = type('number.integer')

export type MaxNumberOfAutoScalingGroups = typeof MaxNumberOfAutoScalingGroupsSchema.infer

export const MaxNumberOfLaunchConfigurationsSchema = type('number.integer')

export type MaxNumberOfLaunchConfigurations = typeof MaxNumberOfLaunchConfigurationsSchema.infer

export const NumberOfAutoScalingGroupsSchema = type('number.integer')

export type NumberOfAutoScalingGroups = typeof NumberOfAutoScalingGroupsSchema.infer

export const NumberOfLaunchConfigurationsSchema = type('number.integer')

export type NumberOfLaunchConfigurations = typeof NumberOfLaunchConfigurationsSchema.infer

export const DescribeAccountLimitsAnswerSchema = type({
  'MaxNumberOfAutoScalingGroups?': type(MaxNumberOfAutoScalingGroupsSchema).and(
    type('unknown').describe(
      'The maximum number of groups allowed for your account. The default is 200 groups per Region.',
    ),
  ),
  'MaxNumberOfLaunchConfigurations?': type(MaxNumberOfLaunchConfigurationsSchema).and(
    type('unknown').describe(
      'The maximum number of launch configurations allowed for your account. The default is 200 launch configurations per Region.',
    ),
  ),
  'NumberOfAutoScalingGroups?': type(NumberOfAutoScalingGroupsSchema).and(
    type('unknown').describe('The current number of groups for your account.'),
  ),
  'NumberOfLaunchConfigurations?': type(NumberOfLaunchConfigurationsSchema).and(
    type('unknown').describe('The current number of launch configurations for your account.'),
  ),
})

export type DescribeAccountLimitsAnswer = typeof DescribeAccountLimitsAnswerSchema.infer

export const AdjustmentTypeSchema = type({
  'AdjustmentType?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      'The policy adjustment type. The valid values are <code>ChangeInCapacity</code>, <code>ExactCapacity</code>, and <code>PercentChangeInCapacity</code>.',
    ),
  ),
}).describe('Describes a policy adjustment type.')

export type AdjustmentType = typeof AdjustmentTypeSchema.infer

export const AdjustmentTypesSchema = type(AdjustmentTypeSchema).array()

export type AdjustmentTypes = typeof AdjustmentTypesSchema.infer

export const DescribeAdjustmentTypesAnswerSchema = type({
  'AdjustmentTypes?': type(AdjustmentTypesSchema).and(
    type('unknown').describe('The policy adjustment types.'),
  ),
})

export type DescribeAdjustmentTypesAnswer = typeof DescribeAdjustmentTypesAnswerSchema.infer

export const ResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type ResourceName = typeof ResourceNameSchema.infer

export const MixedInstancesPolicySchema = type({
  'LaunchTemplate?': type(LaunchTemplateSchema).and(
    type('unknown').describe(
      'One or more launch templates and the instance types (overrides) that are used to launch EC2 instances to fulfill On-Demand and Spot capacities.',
    ),
  ),
  'InstancesDistribution?': type(InstancesDistributionSchema).and(
    type('unknown').describe('The instances distribution.'),
  ),
}).describe(
  '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
)

export type MixedInstancesPolicy = typeof MixedInstancesPolicySchema.infer

export const AutoScalingGroupPredictedCapacitySchema = type('number.integer')

export type AutoScalingGroupPredictedCapacity = typeof AutoScalingGroupPredictedCapacitySchema.infer

export const CooldownSchema = type('number.integer')

export type Cooldown = typeof CooldownSchema.infer

export const AvailabilityZonesSchema = type(XmlStringMaxLen255Schema).array()

export type AvailabilityZones = typeof AvailabilityZonesSchema.infer

export const LoadBalancerNamesSchema = type(XmlStringMaxLen255Schema).array()

export type LoadBalancerNames = typeof LoadBalancerNamesSchema.infer

export const TargetGroupARNsSchema = type(XmlStringMaxLen511Schema).array()

export type TargetGroupARNs = typeof TargetGroupARNsSchema.infer

export const HealthCheckGracePeriodSchema = type('number.integer')

export type HealthCheckGracePeriod = typeof HealthCheckGracePeriodSchema.infer

export const LifecycleStateSchema = type.enumerated(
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
)

export type LifecycleState = typeof LifecycleStateSchema.infer

export const InstanceProtectedSchema = type('boolean')

export type InstanceProtected = typeof InstanceProtectedSchema.infer

export const InstanceSchema = type({
  InstanceId: type(XmlStringMaxLen19Schema).and(
    type('unknown').describe('The ID of the instance.'),
  ),
  'InstanceType?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The instance type of the EC2 instance.'),
  ),
  AvailabilityZone: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The Availability Zone in which the instance is running.'),
  ),
  LifecycleState: type(LifecycleStateSchema).and(
    type('unknown').describe(
      'A description of the current lifecycle state. The <code>Quarantined</code> state is not used. For information about lifecycle states, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/AutoScalingGroupLifecycle.html">Instance lifecycle</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. ',
    ),
  ),
  HealthStatus: type(XmlStringMaxLen32Schema).and(
    type('unknown').describe(
      'The last reported health status of the instance. <code>Healthy</code> means that the instance is healthy and should remain in service. <code>Unhealthy</code> means that the instance is unhealthy and that Amazon EC2 Auto Scaling should terminate and replace it.',
    ),
  ),
  'LaunchConfigurationName?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The launch configuration associated with the instance.'),
  ),
  'LaunchTemplate?': type(LaunchTemplateSpecificationSchema).and(
    type('unknown').describe('The launch template for the instance.'),
  ),
  ProtectedFromScaleIn: type(InstanceProtectedSchema).and(
    type('unknown').describe(
      'Indicates whether the instance is protected from termination by Amazon EC2 Auto Scaling when scaling in.',
    ),
  ),
  'WeightedCapacity?': type(XmlStringMaxLen32Schema).and(
    type('unknown').describe(
      '<p>The number of capacity units contributed by the instance based on its instance type.</p> <p>Valid Range: Minimum value of 1. Maximum value of 999.</p>',
    ),
  ),
}).describe('Describes an EC2 instance.')

export type Instance = typeof InstanceSchema.infer

export const InstancesSchema = type(InstanceSchema).array()

export type Instances = typeof InstancesSchema.infer

export const SuspendedProcessSchema = type({
  'ProcessName?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the suspended process.'),
  ),
  'SuspensionReason?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The reason that the process was suspended.'),
  ),
}).describe(
  '<p>Describes an auto scaling process that has been suspended.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-suspend-resume-processes.html#process-types">Scaling processes</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
)

export type SuspendedProcess = typeof SuspendedProcessSchema.infer

export const SuspendedProcessesSchema = type(SuspendedProcessSchema).array()

export type SuspendedProcesses = typeof SuspendedProcessesSchema.infer

export const XmlStringMaxLen2047Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2047 || ctx.mustBe('at most 2047 characters'))

export type XmlStringMaxLen2047 = typeof XmlStringMaxLen2047Schema.infer

export const EnabledMetricSchema = type({
  'Metric?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>One of the following metrics:</p> <ul> <li> <p> <code>GroupMinSize</code> </p> </li> <li> <p> <code>GroupMaxSize</code> </p> </li> <li> <p> <code>GroupDesiredCapacity</code> </p> </li> <li> <p> <code>GroupInServiceInstances</code> </p> </li> <li> <p> <code>GroupPendingInstances</code> </p> </li> <li> <p> <code>GroupStandbyInstances</code> </p> </li> <li> <p> <code>GroupTerminatingInstances</code> </p> </li> <li> <p> <code>GroupTotalInstances</code> </p> </li> <li> <p> <code>GroupInServiceCapacity</code> </p> </li> <li> <p> <code>GroupPendingCapacity</code> </p> </li> <li> <p> <code>GroupStandbyCapacity</code> </p> </li> <li> <p> <code>GroupTerminatingCapacity</code> </p> </li> <li> <p> <code>GroupTotalCapacity</code> </p> </li> <li> <p> <code>WarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>WarmPoolWarmedCapacity</code> </p> </li> <li> <p> <code>WarmPoolPendingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTerminatingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTotalCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolTotalCapacity</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-cloudwatch-monitoring.html#as-group-metrics">Auto Scaling group metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    ),
  ),
  'Granularity?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      'The granularity of the metric. The only valid value is <code>1Minute</code>.',
    ),
  ),
}).describe('Describes an enabled Auto Scaling group metric.')

export type EnabledMetric = typeof EnabledMetricSchema.infer

export const EnabledMetricsSchema = type(EnabledMetricSchema).array()

export type EnabledMetrics = typeof EnabledMetricsSchema.infer

export const TagDescriptionSchema = type({
  'ResourceId?': type(XmlStringSchema).and(type('unknown').describe('The name of the group.')),
  'ResourceType?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The type of resource. The only supported value is <code>auto-scaling-group</code>.',
    ),
  ),
  'Key?': type(TagKeySchema).and(type('unknown').describe('The tag key.')),
  'Value?': type(TagValueSchema).and(type('unknown').describe('The tag value.')),
  'PropagateAtLaunch?': type(PropagateAtLaunchSchema).and(
    type('unknown').describe(
      'Determines whether the tag is added to new instances as they are launched in the group.',
    ),
  ),
}).describe('Describes a tag for an Auto Scaling group.')

export type TagDescription = typeof TagDescriptionSchema.infer

export const TagDescriptionListSchema = type(TagDescriptionSchema).array()

export type TagDescriptionList = typeof TagDescriptionListSchema.infer

export const TerminationPoliciesSchema = type(XmlStringMaxLen1600Schema).array()

export type TerminationPolicies = typeof TerminationPoliciesSchema.infer

export const MaxInstanceLifetimeSchema = type('number.integer')

export type MaxInstanceLifetime = typeof MaxInstanceLifetimeSchema.infer

export const CapacityRebalanceEnabledSchema = type('boolean')

export type CapacityRebalanceEnabled = typeof CapacityRebalanceEnabledSchema.infer

export const MaxGroupPreparedCapacitySchema = type('number.integer >= -1')

export type MaxGroupPreparedCapacity = typeof MaxGroupPreparedCapacitySchema.infer

export const WarmPoolMinSizeSchema = type('number.integer >= 0')

export type WarmPoolMinSize = typeof WarmPoolMinSizeSchema.infer

export const WarmPoolStateSchema = type("'Stopped' | 'Running' | 'Hibernated'")

export type WarmPoolState = typeof WarmPoolStateSchema.infer

export const WarmPoolStatusSchema = type("'PendingDelete'")

export type WarmPoolStatus = typeof WarmPoolStatusSchema.infer

export const ReuseOnScaleInSchema = type('boolean')

export type ReuseOnScaleIn = typeof ReuseOnScaleInSchema.infer

export const InstanceReusePolicySchema = type({
  'ReuseOnScaleIn?': type(ReuseOnScaleInSchema).and(
    type('unknown').describe(
      'Specifies whether instances in the Auto Scaling group can be returned to the warm pool on scale in. ',
    ),
  ),
}).describe(
  '<p>Describes an instance reuse policy for a warm pool. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html">Warm pools for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
)

export type InstanceReusePolicy = typeof InstanceReusePolicySchema.infer

export const WarmPoolConfigurationSchema = type({
  'MaxGroupPreparedCapacity?': type(MaxGroupPreparedCapacitySchema).and(
    type('unknown').describe(
      'The maximum number of instances that are allowed to be in the warm pool or in any state except <code>Terminated</code> for the Auto Scaling group.',
    ),
  ),
  'MinSize?': type(WarmPoolMinSizeSchema).and(
    type('unknown').describe('The minimum number of instances to maintain in the warm pool.'),
  ),
  'PoolState?': type(WarmPoolStateSchema).and(
    type('unknown').describe(
      'The instance state to transition to after the lifecycle actions are complete.',
    ),
  ),
  'Status?': type(WarmPoolStatusSchema).and(
    type('unknown').describe('The status of a warm pool that is marked for deletion.'),
  ),
  'InstanceReusePolicy?': type(InstanceReusePolicySchema).and(
    type('unknown').describe('The instance reuse policy.'),
  ),
}).describe('Describes a warm pool configuration. ')

export type WarmPoolConfiguration = typeof WarmPoolConfigurationSchema.infer

export const WarmPoolSizeSchema = type('number.integer')

export type WarmPoolSize = typeof WarmPoolSizeSchema.infer

export const ContextSchema = type('string')

export type Context = typeof ContextSchema.infer

export const DefaultInstanceWarmupSchema = type('number.integer')

export type DefaultInstanceWarmup = typeof DefaultInstanceWarmupSchema.infer

export const TrafficSourcesSchema = type(TrafficSourceIdentifierSchema).array()

export type TrafficSources = typeof TrafficSourcesSchema.infer

export const AutoScalingGroupSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'AutoScalingGroupARN?': type(ResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Auto Scaling group.'),
  ),
  'LaunchConfigurationName?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the associated launch configuration.'),
  ),
  'LaunchTemplate?': type(LaunchTemplateSpecificationSchema).and(
    type('unknown').describe('The launch template for the group.'),
  ),
  'MixedInstancesPolicy?': type(MixedInstancesPolicySchema).and(
    type('unknown').describe('The mixed instances policy for the group.'),
  ),
  MinSize: type(AutoScalingGroupMinSizeSchema).and(
    type('unknown').describe('The minimum size of the group.'),
  ),
  MaxSize: type(AutoScalingGroupMaxSizeSchema).and(
    type('unknown').describe('The maximum size of the group.'),
  ),
  DesiredCapacity: type(AutoScalingGroupDesiredCapacitySchema).and(
    type('unknown').describe('The desired size of the group.'),
  ),
  'PredictedCapacity?': type(AutoScalingGroupPredictedCapacitySchema).and(
    type('unknown').describe(
      'The predicted capacity of the group when it has a predictive scaling policy.',
    ),
  ),
  DefaultCooldown: type(CooldownSchema).and(
    type('unknown').describe('The duration of the default cooldown period, in seconds.'),
  ),
  AvailabilityZones: type(AvailabilityZonesSchema).and(
    type('unknown').describe('One or more Availability Zones for the group.'),
  ),
  'LoadBalancerNames?': type(LoadBalancerNamesSchema).and(
    type('unknown').describe('One or more load balancers associated with the group.'),
  ),
  'TargetGroupARNs?': type(TargetGroupARNsSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARN) of the target groups for your load balancer.',
    ),
  ),
  HealthCheckType: type(XmlStringMaxLen32Schema).and(
    type('unknown').describe('A comma-separated value string of one or more health check types.'),
  ),
  'HealthCheckGracePeriod?': type(HealthCheckGracePeriodSchema).and(
    type('unknown').describe('The duration of the health check grace period, in seconds.'),
  ),
  'Instances?': type(InstancesSchema).and(
    type('unknown').describe('The EC2 instances associated with the group.'),
  ),
  CreatedTime: type(TimestampTypeSchema).and(
    type('unknown').describe('The date and time the group was created.'),
  ),
  'SuspendedProcesses?': type(SuspendedProcessesSchema).and(
    type('unknown').describe('The suspended processes associated with the group.'),
  ),
  'PlacementGroup?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      'The name of the placement group into which to launch your instances, if any.',
    ),
  ),
  'VPCZoneIdentifier?': type(XmlStringMaxLen2047Schema).and(
    type('unknown').describe('One or more subnet IDs, if applicable, separated by commas.'),
  ),
  'EnabledMetrics?': type(EnabledMetricsSchema).and(
    type('unknown').describe('The metrics enabled for the group.'),
  ),
  'Status?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      'The current state of the group when the <a>DeleteAutoScalingGroup</a> operation is in progress.',
    ),
  ),
  'Tags?': type(TagDescriptionListSchema).and(type('unknown').describe('The tags for the group.')),
  'TerminationPolicies?': type(TerminationPoliciesSchema).and(
    type('unknown').describe('The termination policies for the group.'),
  ),
  'NewInstancesProtectedFromScaleIn?': type(InstanceProtectedSchema).and(
    type('unknown').describe(
      'Indicates whether newly launched instances are protected from termination by Amazon EC2 Auto Scaling when scaling in.',
    ),
  ),
  'ServiceLinkedRoleARN?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the service-linked role that the Auto Scaling group uses to call other Amazon Web Services on your behalf.',
    ),
  ),
  'MaxInstanceLifetime?': type(MaxInstanceLifetimeSchema).and(
    type('unknown').describe(
      '<p>The maximum amount of time, in seconds, that an instance can be in service.</p> <p>Valid Range: Minimum value of 0.</p>',
    ),
  ),
  'CapacityRebalance?': type(CapacityRebalanceEnabledSchema).and(
    type('unknown').describe('Indicates whether Capacity Rebalancing is enabled.'),
  ),
  'WarmPoolConfiguration?': type(WarmPoolConfigurationSchema).and(
    type('unknown').describe('The warm pool for the group.'),
  ),
  'WarmPoolSize?': type(WarmPoolSizeSchema).and(
    type('unknown').describe('The current size of the warm pool.'),
  ),
  'Context?': type(ContextSchema).and(type('unknown').describe('Reserved.')),
  'DesiredCapacityType?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      'The unit of measurement for the value specified for desired capacity. Amazon EC2 Auto Scaling supports <code>DesiredCapacityType</code> for attribute-based instance type selection only.',
    ),
  ),
  'DefaultInstanceWarmup?': type(DefaultInstanceWarmupSchema).and(
    type('unknown').describe('The duration of the default instance warmup, in seconds.'),
  ),
  'TrafficSources?': type(TrafficSourcesSchema).and(
    type('unknown').describe('The traffic sources associated with this Auto Scaling group.'),
  ),
}).describe('Describes an Auto Scaling group.')

export type AutoScalingGroup = typeof AutoScalingGroupSchema.infer

export const AutoScalingGroupsSchema = type(AutoScalingGroupSchema).array()

export type AutoScalingGroups = typeof AutoScalingGroupsSchema.infer

export const AutoScalingGroupsTypeSchema = type({
  AutoScalingGroups: type(AutoScalingGroupsSchema).and(type('unknown').describe('The groups.')),
  'NextToken?': type(XmlStringSchema).and(
    type('unknown').describe(
      'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
    ),
  ),
})

export type AutoScalingGroupsType = typeof AutoScalingGroupsTypeSchema.infer

export const ValuesSchema = type(XmlStringSchema).array()

export type Values = typeof ValuesSchema.infer

export const FilterSchema = type({
  'Name?': type(XmlStringSchema).and(
    type('unknown').describe(
      "<p>The name of the filter.</p> <p>The valid values for <code>Name</code> depend on which API operation you're using with the filter (<a>DescribeAutoScalingGroups</a> or <a>DescribeTags</a>).</p> <p> <b>DescribeAutoScalingGroups</b> </p> <p>Valid values for <code>Name</code> include the following: </p> <ul> <li> <p> <code>tag-key</code> - Accepts tag keys. The results only include information about the Auto Scaling groups associated with these tag keys. </p> </li> <li> <p> <code>tag-value</code> - Accepts tag values. The results only include information about the Auto Scaling groups associated with these tag values. </p> </li> <li> <p> <code>tag:&lt;key&gt;</code> - Accepts the key/value combination of the tag. Use the tag key in the filter name and the tag value as the filter value. The results only include information about the Auto Scaling groups associated with the specified key/value combination. </p> </li> </ul> <p> <b>DescribeTags</b> </p> <p>Valid values for <code>Name</code> include the following: </p> <ul> <li> <p> <code>auto-scaling-group</code> - Accepts the names of Auto Scaling groups. The results only include information about the tags associated with these Auto Scaling groups. </p> </li> <li> <p> <code>key</code> - Accepts tag keys. The results only include information about the tags associated with these tag keys. </p> </li> <li> <p> <code>value</code> - Accepts tag values. The results only include information about the tags associated with these tag values. </p> </li> <li> <p> <code>propagate-at-launch</code> - Accepts a Boolean value, which specifies whether tags propagate to instances at launch. The results only include information about the tags associated with the specified Boolean value. </p> </li> </ul>",
    ),
  ),
  'Values?': type(ValuesSchema).and(
    type('unknown').describe(
      '<p>One or more filter values. Filter values are case-sensitive. </p> <p>If you specify multiple values for a filter, the values are automatically logically joined with an <code>OR</code>, and the request returns all results that match any of the specified values. For example, specify "tag:environment" for the filter name and "production,development" for the filter values to find Auto Scaling groups with the tag "environment=production" or "environment=development".</p>',
    ),
  ),
}).describe(
  '<p>Describes a filter that is used to return a more specific list of results from a describe operation.</p> <p>If you specify multiple filters, the filters are automatically logically joined with an <code>AND</code>, and the request returns only the results that match all of the specified filters. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-tagging.html">Tag Auto Scaling groups and instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
)

export type Filter = typeof FilterSchema.infer

export const InvalidNextTokenSchema = type('unknown')

export type InvalidNextToken = typeof InvalidNextTokenSchema.infer

export const AutoScalingInstanceDetailsSchema = type({
  InstanceId: type(XmlStringMaxLen19Schema).and(
    type('unknown').describe('The ID of the instance.'),
  ),
  'InstanceType?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The instance type of the EC2 instance.'),
  ),
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group for the instance.'),
  ),
  AvailabilityZone: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The Availability Zone for the instance.'),
  ),
  LifecycleState: type(XmlStringMaxLen32Schema).and(
    type('unknown').describe(
      '<p>The lifecycle state for the instance. The <code>Quarantined</code> state is not used. For information about lifecycle states, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/AutoScalingGroupLifecycle.html">Instance lifecycle</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. </p> <p>Valid values: <code>Pending</code> | <code>Pending:Wait</code> | <code>Pending:Proceed</code> | <code>Quarantined</code> | <code>InService</code> | <code>Terminating</code> | <code>Terminating:Wait</code> | <code>Terminating:Proceed</code> | <code>Terminated</code> | <code>Detaching</code> | <code>Detached</code> | <code>EnteringStandby</code> | <code>Standby</code> | <code>Warmed:Pending</code> | <code>Warmed:Pending:Wait</code> | <code>Warmed:Pending:Proceed</code> | <code>Warmed:Terminating</code> | <code>Warmed:Terminating:Wait</code> | <code>Warmed:Terminating:Proceed</code> | <code>Warmed:Terminated</code> | <code>Warmed:Stopped</code> | <code>Warmed:Running</code> </p>',
    ),
  ),
  HealthStatus: type(XmlStringMaxLen32Schema).and(
    type('unknown').describe(
      'The last reported health status of this instance. <code>Healthy</code> means that the instance is healthy and should remain in service. <code>Unhealthy</code> means that the instance is unhealthy and Amazon EC2 Auto Scaling should terminate and replace it.',
    ),
  ),
  'LaunchConfigurationName?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      'The launch configuration used to launch the instance. This value is not available if you attached the instance to the Auto Scaling group.',
    ),
  ),
  'LaunchTemplate?': type(LaunchTemplateSpecificationSchema).and(
    type('unknown').describe('The launch template for the instance.'),
  ),
  ProtectedFromScaleIn: type(InstanceProtectedSchema).and(
    type('unknown').describe(
      'Indicates whether the instance is protected from termination by Amazon EC2 Auto Scaling when scaling in.',
    ),
  ),
  'WeightedCapacity?': type(XmlStringMaxLen32Schema).and(
    type('unknown').describe(
      '<p>The number of capacity units contributed by the instance based on its instance type.</p> <p>Valid Range: Minimum value of 1. Maximum value of 999.</p>',
    ),
  ),
}).describe('Describes an EC2 instance associated with an Auto Scaling group.')

export type AutoScalingInstanceDetails = typeof AutoScalingInstanceDetailsSchema.infer

export const AutoScalingInstancesSchema = type(AutoScalingInstanceDetailsSchema).array()

export type AutoScalingInstances = typeof AutoScalingInstancesSchema.infer

export const AutoScalingInstancesTypeSchema = type({
  'AutoScalingInstances?': type(AutoScalingInstancesSchema).and(
    type('unknown').describe('The instances.'),
  ),
  'NextToken?': type(XmlStringSchema).and(
    type('unknown').describe(
      'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
    ),
  ),
})

export type AutoScalingInstancesType = typeof AutoScalingInstancesTypeSchema.infer

export const AutoScalingNotificationTypesSchema = type(XmlStringMaxLen255Schema).array()

export type AutoScalingNotificationTypes = typeof AutoScalingNotificationTypesSchema.infer

export const DescribeAutoScalingNotificationTypesAnswerSchema = type({
  'AutoScalingNotificationTypes?': type(AutoScalingNotificationTypesSchema).and(
    type('unknown').describe('The notification types.'),
  ),
})

export type DescribeAutoScalingNotificationTypesAnswer =
  typeof DescribeAutoScalingNotificationTypesAnswerSchema.infer

export const InstanceRefreshStatusSchema = type(
  "'Pending' | 'InProgress' | 'Successful' | 'Failed' | 'Cancelling' | 'Cancelled' | 'RollbackInProgress' | 'RollbackFailed' | 'RollbackSuccessful'",
)

export type InstanceRefreshStatus = typeof InstanceRefreshStatusSchema.infer

export const IntPercentSchema = type('number.integer >= 0 & number.integer <= 100')

export type IntPercent = typeof IntPercentSchema.infer

export const InstancesToUpdateSchema = type('number.integer >= 0')

export type InstancesToUpdate = typeof InstancesToUpdateSchema.infer

export const InstanceRefreshLivePoolProgressSchema = type({
  'PercentageComplete?': type(IntPercentSchema).and(
    type('unknown').describe(
      "The percentage of instances in the Auto Scaling group that have been replaced. For each instance replacement, Amazon EC2 Auto Scaling tracks the instance's health status and warm-up time. When the instance's health status changes to healthy and the specified warm-up time passes, the instance is considered updated and is added to the percentage complete.",
    ),
  ),
  'InstancesToUpdate?': type(InstancesToUpdateSchema).and(
    type('unknown').describe('The number of instances remaining to update.'),
  ),
}).describe('Reports progress on replacing instances that are in the Auto Scaling group.')

export type InstanceRefreshLivePoolProgress = typeof InstanceRefreshLivePoolProgressSchema.infer

export const InstanceRefreshWarmPoolProgressSchema = type({
  'PercentageComplete?': type(IntPercentSchema).and(
    type('unknown').describe(
      "The percentage of instances in the warm pool that have been replaced. For each instance replacement, Amazon EC2 Auto Scaling tracks the instance's health status and warm-up time. When the instance's health status changes to healthy and the specified warm-up time passes, the instance is considered updated and is added to the percentage complete.",
    ),
  ),
  'InstancesToUpdate?': type(InstancesToUpdateSchema).and(
    type('unknown').describe('The number of instances remaining to update.'),
  ),
}).describe('Reports progress on replacing instances that are in the warm pool.')

export type InstanceRefreshWarmPoolProgress = typeof InstanceRefreshWarmPoolProgressSchema.infer

export const InstanceRefreshProgressDetailsSchema = type({
  'LivePoolProgress?': type(InstanceRefreshLivePoolProgressSchema).and(
    type('unknown').describe(
      'Reports progress on replacing instances that are in the Auto Scaling group.',
    ),
  ),
  'WarmPoolProgress?': type(InstanceRefreshWarmPoolProgressSchema).and(
    type('unknown').describe('Reports progress on replacing instances that are in the warm pool.'),
  ),
}).describe(
  'Reports progress on replacing instances in an Auto Scaling group that has a warm pool. This includes separate details for instances in the warm pool and instances in the Auto Scaling group (the live pool).',
)

export type InstanceRefreshProgressDetails = typeof InstanceRefreshProgressDetailsSchema.infer

export const RefreshInstanceWarmupSchema = type('number.integer >= 0')

export type RefreshInstanceWarmup = typeof RefreshInstanceWarmupSchema.infer

export const NonZeroIntPercentSchema = type('number.integer >= 1 & number.integer <= 100')

export type NonZeroIntPercent = typeof NonZeroIntPercentSchema.infer

export const CheckpointPercentagesSchema = type(NonZeroIntPercentSchema).array()

export type CheckpointPercentages = typeof CheckpointPercentagesSchema.infer

export const CheckpointDelaySchema = type('number.integer >= 0 & number.integer <= 172800')

export type CheckpointDelay = typeof CheckpointDelaySchema.infer

export const SkipMatchingSchema = type('boolean')

export type SkipMatching = typeof SkipMatchingSchema.infer

export const AutoRollbackSchema = type('boolean')

export type AutoRollback = typeof AutoRollbackSchema.infer

export const ScaleInProtectedInstancesSchema = type("'Refresh' | 'Ignore' | 'Wait'")

export type ScaleInProtectedInstances = typeof ScaleInProtectedInstancesSchema.infer

export const StandbyInstancesSchema = type("'Terminate' | 'Ignore' | 'Wait'")

export type StandbyInstances = typeof StandbyInstancesSchema.infer

export const AlarmListSchema = type(XmlStringMaxLen255Schema).array()

export type AlarmList = typeof AlarmListSchema.infer

export const AlarmSpecificationSchema = type({
  'Alarms?': type(AlarmListSchema).and(
    type('unknown').describe(
      'The names of one or more CloudWatch alarms to monitor for the instance refresh. You can specify up to 10 alarms.',
    ),
  ),
}).describe('Specifies the CloudWatch alarm specification to use in an instance refresh.')

export type AlarmSpecification = typeof AlarmSpecificationSchema.infer

export const RefreshPreferencesSchema = type({
  'MinHealthyPercentage?': type(IntPercentSchema).and(
    type('unknown').describe(
      "<p>The amount of capacity in the Auto Scaling group that must pass your group's health checks to allow the operation to continue. The value is expressed as a percentage of the desired capacity of the Auto Scaling group (rounded up to the nearest integer). The default is <code>90</code>.</p> <p>Setting the minimum healthy percentage to 100 percent limits the rate of replacement to one instance at a time. In contrast, setting it to 0 percent has the effect of replacing all instances at the same time. </p>",
    ),
  ),
  'InstanceWarmup?': type(RefreshInstanceWarmupSchema).and(
    type('unknown').describe(
      '<p>A time period, in seconds, during which an instance refresh waits before moving on to replacing the next instance after a new instance enters the <code>InService</code> state.</p> <p>This property is not required for normal usage. Instead, use the <code>DefaultInstanceWarmup</code> property of the Auto Scaling group. The <code>InstanceWarmup</code> and <code>DefaultInstanceWarmup</code> properties work the same way. Only specify this property if you must override the <code>DefaultInstanceWarmup</code> property. </p> <p> If you do not specify this property, the instance warmup by default is the value of the <code>DefaultInstanceWarmup</code> property, if defined (which is recommended in all cases), or the <code>HealthCheckGracePeriod</code> property otherwise.</p>',
    ),
  ),
  'CheckpointPercentages?': type(CheckpointPercentagesSchema).and(
    type('unknown').describe(
      '<p>(Optional) Threshold values for each checkpoint in ascending order. Each number must be unique. To replace all instances in the Auto Scaling group, the last number in the array must be <code>100</code>.</p> <p>For usage examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-adding-checkpoints-instance-refresh.html">Adding checkpoints to an instance refresh</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    ),
  ),
  'CheckpointDelay?': type(CheckpointDelaySchema).and(
    type('unknown').describe(
      '(Optional) The amount of time, in seconds, to wait after a checkpoint before continuing. This property is optional, but if you specify a value for it, you must also specify a value for <code>CheckpointPercentages</code>. If you specify a value for <code>CheckpointPercentages</code> and not for <code>CheckpointDelay</code>, the <code>CheckpointDelay</code> defaults to <code>3600</code> (1 hour). ',
    ),
  ),
  'SkipMatching?': type(SkipMatchingSchema).and(
    type('unknown').describe(
      '<p>(Optional) Indicates whether skip matching is enabled. If enabled (<code>true</code>), then Amazon EC2 Auto Scaling skips replacing instances that match the desired configuration. If no desired configuration is specified, then it skips replacing instances that have the same launch template and instance types that the Auto Scaling group was using before the start of the instance refresh. The default is <code>false</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-refresh-skip-matching.html">Use an instance refresh with skip matching</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    ),
  ),
  'AutoRollback?': type(AutoRollbackSchema).and(
    type('unknown').describe(
      '<p>(Optional) Indicates whether to roll back the Auto Scaling group to its previous configuration if the instance refresh fails or a CloudWatch alarm threshold is met. The default is <code>false</code>.</p> <p>A rollback is not supported in the following situations: </p> <ul> <li> <p>There is no desired configuration specified for the instance refresh.</p> </li> <li> <p>The Auto Scaling group has a launch template that uses an Amazon Web Services Systems Manager parameter instead of an AMI ID for the <code>ImageId</code> property.</p> </li> <li> <p>The Auto Scaling group uses the launch template\'s <code>$Latest</code> or <code>$Default</code> version.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html">Undo changes with a rollback</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    ),
  ),
  'ScaleInProtectedInstances?': type(ScaleInProtectedInstancesSchema).and(
    type('unknown').describe(
      '<p>Choose the behavior that you want Amazon EC2 Auto Scaling to use if instances protected from scale in are found. </p> <p>The following lists the valid values:</p> <dl> <dt>Refresh</dt> <dd> <p>Amazon EC2 Auto Scaling replaces instances that are protected from scale in.</p> </dd> <dt>Ignore</dt> <dd> <p>Amazon EC2 Auto Scaling ignores instances that are protected from scale in and continues to replace instances that are not protected.</p> </dd> <dt>Wait (default)</dt> <dd> <p>Amazon EC2 Auto Scaling waits one hour for you to remove scale-in protection. Otherwise, the instance refresh will fail.</p> </dd> </dl>',
    ),
  ),
  'StandbyInstances?': type(StandbyInstancesSchema).and(
    type('unknown').describe(
      '<p>Choose the behavior that you want Amazon EC2 Auto Scaling to use if instances in <code>Standby</code> state are found.</p> <p>The following lists the valid values:</p> <dl> <dt>Terminate</dt> <dd> <p>Amazon EC2 Auto Scaling terminates instances that are in <code>Standby</code>.</p> </dd> <dt>Ignore</dt> <dd> <p>Amazon EC2 Auto Scaling ignores instances that are in <code>Standby</code> and continues to replace instances that are in the <code>InService</code> state.</p> </dd> <dt>Wait (default)</dt> <dd> <p>Amazon EC2 Auto Scaling waits one hour for you to return the instances to service. Otherwise, the instance refresh will fail.</p> </dd> </dl>',
    ),
  ),
  'AlarmSpecification?': type(AlarmSpecificationSchema).and(
    type('unknown').describe(
      '(Optional) The CloudWatch alarm specification. CloudWatch alarms can be used to identify any issues and fail the operation if an alarm threshold is met.',
    ),
  ),
}).describe('Describes the preferences for an instance refresh.')

export type RefreshPreferences = typeof RefreshPreferencesSchema.infer

export const DesiredConfigurationSchema = type({
  'LaunchTemplate?': type(LaunchTemplateSpecificationSchema).and(
    type('unknown').describe(
      'Describes the launch template and the version of the launch template that Amazon EC2 Auto Scaling uses to launch Amazon EC2 instances. For more information about launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchTemplates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
    ),
  ),
  'MixedInstancesPolicy?': type(MixedInstancesPolicySchema).and(
    type('unknown').describe(
      '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    ),
  ),
}).describe(
  '<p>Describes the desired configuration for an instance refresh. </p> <p>If you specify a desired configuration, you must specify either a <code>LaunchTemplate</code> or a <code>MixedInstancesPolicy</code>. </p>',
)

export type DesiredConfiguration = typeof DesiredConfigurationSchema.infer

export const RollbackDetailsSchema = type({
  'RollbackReason?': type(XmlStringMaxLen1023Schema).and(
    type('unknown').describe(
      'The reason for this instance refresh rollback (for example, whether a manual or automatic rollback was initiated).',
    ),
  ),
  'RollbackStartTime?': type(TimestampTypeSchema).and(
    type('unknown').describe('The date and time at which the rollback began.'),
  ),
  'PercentageCompleteOnRollback?': type(IntPercentSchema).and(
    type('unknown').describe(
      'Indicates the value of <code>PercentageComplete</code> at the time the rollback started.',
    ),
  ),
  'InstancesToUpdateOnRollback?': type(InstancesToUpdateSchema).and(
    type('unknown').describe(
      'Indicates the value of <code>InstancesToUpdate</code> at the time the rollback started.',
    ),
  ),
  'ProgressDetailsOnRollback?': type(InstanceRefreshProgressDetailsSchema).and(
    type('unknown').describe(
      'Reports progress on replacing instances in an Auto Scaling group that has a warm pool. This includes separate details for instances in the warm pool and instances in the Auto Scaling group (the live pool).',
    ),
  ),
}).describe('Details about an instance refresh rollback.')

export type RollbackDetails = typeof RollbackDetailsSchema.infer

export const InstanceRefreshSchema = type({
  'InstanceRefreshId?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The instance refresh ID.'),
  ),
  'AutoScalingGroupName?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'Status?': type(InstanceRefreshStatusSchema).and(
    type('unknown').describe(
      '<p>The current status for the instance refresh operation:</p> <ul> <li> <p> <code>Pending</code> - The request was created, but the instance refresh has not started.</p> </li> <li> <p> <code>InProgress</code> - An instance refresh is in progress.</p> </li> <li> <p> <code>Successful</code> - An instance refresh completed successfully.</p> </li> <li> <p> <code>Failed</code> - An instance refresh failed to complete. You can troubleshoot using the status reason and the scaling activities. </p> </li> <li> <p> <code>Cancelling</code> - An ongoing instance refresh is being cancelled.</p> </li> <li> <p> <code>Cancelled</code> - The instance refresh is cancelled. </p> </li> <li> <p> <code>RollbackInProgress</code> - An instance refresh is being rolled back.</p> </li> <li> <p> <code>RollbackFailed</code> - The rollback failed to complete. You can troubleshoot using the status reason and the scaling activities.</p> </li> <li> <p> <code>RollbackSuccessful</code> - The rollback completed successfully.</p> </li> </ul>',
    ),
  ),
  'StatusReason?': type(XmlStringMaxLen1023Schema).and(
    type('unknown').describe('The explanation for the specific status assigned to this operation.'),
  ),
  'StartTime?': type(TimestampTypeSchema).and(
    type('unknown').describe('The date and time at which the instance refresh began.'),
  ),
  'EndTime?': type(TimestampTypeSchema).and(
    type('unknown').describe('The date and time at which the instance refresh ended.'),
  ),
  'PercentageComplete?': type(IntPercentSchema).and(
    type('unknown').describe(
      "<p>The percentage of the instance refresh that is complete. For each instance replacement, Amazon EC2 Auto Scaling tracks the instance's health status and warm-up time. When the instance's health status changes to healthy and the specified warm-up time passes, the instance is considered updated and is added to the percentage complete.</p> <note> <p> <code>PercentageComplete</code> does not include instances that are replaced during a rollback. This value gradually goes back down to zero during a rollback.</p> </note>",
    ),
  ),
  'InstancesToUpdate?': type(InstancesToUpdateSchema).and(
    type('unknown').describe(
      "<p>The number of instances remaining to update before the instance refresh is complete.</p> <note> <p>If you roll back the instance refresh, <code>InstancesToUpdate</code> shows you the number of instances that were not yet updated by the instance refresh. Therefore, these instances don't need to be replaced as part of the rollback.</p> </note>",
    ),
  ),
  'ProgressDetails?': type(InstanceRefreshProgressDetailsSchema).and(
    type('unknown').describe(
      'Additional progress details for an Auto Scaling group that has a warm pool.',
    ),
  ),
  'Preferences?': type(RefreshPreferencesSchema).and(
    type('unknown').describe('The preferences for an instance refresh.'),
  ),
  'DesiredConfiguration?': type(DesiredConfigurationSchema).and(
    type('unknown').describe('Describes the desired configuration for the instance refresh.'),
  ),
  'RollbackDetails?': type(RollbackDetailsSchema).and(
    type('unknown').describe('The rollback details.'),
  ),
}).describe('Describes an instance refresh for an Auto Scaling group. ')

export type InstanceRefresh = typeof InstanceRefreshSchema.infer

export const InstanceRefreshesSchema = type(InstanceRefreshSchema).array()

export type InstanceRefreshes = typeof InstanceRefreshesSchema.infer

export const DescribeInstanceRefreshesAnswerSchema = type({
  'InstanceRefreshes?': type(InstanceRefreshesSchema).and(
    type('unknown').describe(
      'The instance refreshes for the specified group, sorted by creation timestamp in descending order.',
    ),
  ),
  'NextToken?': type(XmlStringSchema).and(
    type('unknown').describe(
      'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
    ),
  ),
})

export type DescribeInstanceRefreshesAnswer = typeof DescribeInstanceRefreshesAnswerSchema.infer

export const SecurityGroupsSchema = type(XmlStringSchema).array()

export type SecurityGroups = typeof SecurityGroupsSchema.infer

export const ClassicLinkVPCSecurityGroupsSchema = type(XmlStringMaxLen255Schema).array()

export type ClassicLinkVPCSecurityGroups = typeof ClassicLinkVPCSecurityGroupsSchema.infer

export const XmlStringUserDataSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 21847 || ctx.mustBe('at most 21847 characters'),
)

export type XmlStringUserData = typeof XmlStringUserDataSchema.infer

export const BlockDeviceMappingsSchema = type(BlockDeviceMappingSchema).array()

export type BlockDeviceMappings = typeof BlockDeviceMappingsSchema.infer

export const InstanceMonitoringSchema = type({
  'Enabled?': type(MonitoringEnabledSchema).and(
    type('unknown').describe(
      'If <code>true</code>, detailed monitoring is enabled. Otherwise, basic monitoring is enabled.',
    ),
  ),
}).describe('Describes whether detailed monitoring is enabled for the Auto Scaling instances.')

export type InstanceMonitoring = typeof InstanceMonitoringSchema.infer

export const SpotPriceSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type SpotPrice = typeof SpotPriceSchema.infer

export const EbsOptimizedSchema = type('boolean')

export type EbsOptimized = typeof EbsOptimizedSchema.infer

export const AssociatePublicIpAddressSchema = type('boolean')

export type AssociatePublicIpAddress = typeof AssociatePublicIpAddressSchema.infer

export const InstanceMetadataOptionsSchema = type({
  'HttpTokens?': type(InstanceMetadataHttpTokensStateSchema).and(
    type('unknown').describe(
      '<p>The state of token usage for your instance metadata requests. If the parameter is not specified in the request, the default state is <code>optional</code>.</p> <p>If the state is <code>optional</code>, you can choose to retrieve instance metadata with or without a signed token header on your request. If you retrieve the IAM role credentials without a token, the version 1.0 role credentials are returned. If you retrieve the IAM role credentials using a valid signed token, the version 2.0 role credentials are returned.</p> <p>If the state is <code>required</code>, you must send a signed token header with any instance metadata retrieval requests. In this state, retrieving the IAM role credentials always returns the version 2.0 credentials; the version 1.0 credentials are not available.</p>',
    ),
  ),
  'HttpPutResponseHopLimit?': type(InstanceMetadataHttpPutResponseHopLimitSchema).and(
    type('unknown').describe(
      '<p>The desired HTTP PUT response hop limit for instance metadata requests. The larger the number, the further instance metadata requests can travel.</p> <p>Default: 1</p>',
    ),
  ),
  'HttpEndpoint?': type(InstanceMetadataEndpointStateSchema).and(
    type('unknown').describe(
      '<p>This parameter enables or disables the HTTP metadata endpoint on your instances. If the parameter is not specified, the default state is <code>enabled</code>.</p> <note> <p>If you specify a value of <code>disabled</code>, you will not be able to access your instance metadata. </p> </note>',
    ),
  ),
}).describe(
  'The metadata options for the instances. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-config.html#launch-configurations-imds">Configuring the Instance Metadata Options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
)

export type InstanceMetadataOptions = typeof InstanceMetadataOptionsSchema.infer

export const LaunchConfigurationSchema = type({
  LaunchConfigurationName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the launch configuration.'),
  ),
  'LaunchConfigurationARN?': type(ResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the launch configuration.'),
  ),
  ImageId: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      'The ID of the Amazon Machine Image (AMI) to use to launch your EC2 instances. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/finding-an-ami.html">Find a Linux AMI</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
    ),
  ),
  'KeyName?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>The name of the key pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">Amazon EC2 Key Pairs</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p>',
    ),
  ),
  'SecurityGroups?': type(SecurityGroupsSchema).and(
    type('unknown').describe(
      'A list that contains the security groups to assign to the instances in the Auto Scaling group. For more information, see <a href="https://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/VPC_SecurityGroups.html">Security Groups for Your VPC</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
    ),
  ),
  'ClassicLinkVPCId?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('Available for backward compatibility.'),
  ),
  'ClassicLinkVPCSecurityGroups?': type(ClassicLinkVPCSecurityGroupsSchema).and(
    type('unknown').describe('Available for backward compatibility.'),
  ),
  'UserData?': type(XmlStringUserDataSchema).and(
    type('unknown').describe(
      'The user data to make available to the launched EC2 instances. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html">Instance metadata and user data</a> (Linux) and <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-instance-metadata.html">Instance metadata and user data</a> (Windows). If you are using a command line tool, base64-encoding is performed for you, and you can load the text from a file. Otherwise, you must provide base64-encoded text. User data is limited to 16 KB.',
    ),
  ),
  InstanceType: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      'The instance type for the instances. For information about available instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#AvailableInstanceTypes">Available instance types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
    ),
  ),
  'KernelId?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The ID of the kernel associated with the AMI.'),
  ),
  'RamdiskId?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The ID of the RAM disk associated with the AMI.'),
  ),
  'BlockDeviceMappings?': type(BlockDeviceMappingsSchema).and(
    type('unknown').describe(
      'The block device mapping entries that define the block devices to attach to the instances at launch. By default, the block devices specified in the block device mapping for the AMI are used. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/block-device-mapping-concepts.html">Block Device Mapping</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
    ),
  ),
  'InstanceMonitoring?': type(InstanceMonitoringSchema).and(
    type('unknown').describe(
      '<p>Controls whether instances in this group are launched with detailed (<code>true</code>) or basic (<code>false</code>) monitoring.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/latest/userguide/enable-as-instance-metrics.html">Configure Monitoring for Auto Scaling Instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    ),
  ),
  'SpotPrice?': type(SpotPriceSchema).and(
    type('unknown').describe(
      'The maximum hourly price to be paid for any Spot Instance launched to fulfill the request. Spot Instances are launched when the price you specify exceeds the current Spot price. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-launch-spot-instances.html">Requesting Spot Instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
    ),
  ),
  'IamInstanceProfile?': type(XmlStringMaxLen1600Schema).and(
    type('unknown').describe(
      'The name or the Amazon Resource Name (ARN) of the instance profile associated with the IAM role for the instance. The instance profile contains the IAM role. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/us-iam-role.html">IAM role for applications that run on Amazon EC2 instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
    ),
  ),
  CreatedTime: type(TimestampTypeSchema).and(
    type('unknown').describe('The creation date and time for the launch configuration.'),
  ),
  'EbsOptimized?': type(EbsOptimizedSchema).and(
    type('unknown').describe(
      'Specifies whether the launch configuration is optimized for EBS I/O (<code>true</code>) or not (<code>false</code>). For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSOptimized.html">Amazon EBS-Optimized Instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
    ),
  ),
  'AssociatePublicIpAddress?': type(AssociatePublicIpAddressSchema).and(
    type('unknown').describe(
      'Specifies whether to assign a public IPv4 address to the group\'s instances. If the instance is launched into a default subnet, the default is to assign a public IPv4 address, unless you disabled the option to assign a public IPv4 address on the subnet. If the instance is launched into a nondefault subnet, the default is not to assign a public IPv4 address, unless you enabled the option to assign a public IPv4 address on the subnet. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-in-vpc.html">Launching Auto Scaling instances in a VPC</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
    ),
  ),
  'PlacementTenancy?': type(XmlStringMaxLen64Schema).and(
    type('unknown').describe(
      '<p>The tenancy of the instance, either <code>default</code> or <code>dedicated</code>. An instance with <code>dedicated</code> tenancy runs on isolated, single-tenant hardware and can only be launched into a VPC.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/auto-scaling-dedicated-instances.html">Configuring instance tenancy with Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    ),
  ),
  'MetadataOptions?': type(InstanceMetadataOptionsSchema).and(
    type('unknown').describe(
      'The metadata options for the instances. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-config.html#launch-configurations-imds">Configuring the Instance Metadata Options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
    ),
  ),
}).describe('Describes a launch configuration.')

export type LaunchConfiguration = typeof LaunchConfigurationSchema.infer

export const LaunchConfigurationsSchema = type(LaunchConfigurationSchema).array()

export type LaunchConfigurations = typeof LaunchConfigurationsSchema.infer

export const LaunchConfigurationsTypeSchema = type({
  LaunchConfigurations: type(LaunchConfigurationsSchema).and(
    type('unknown').describe('The launch configurations.'),
  ),
  'NextToken?': type(XmlStringSchema).and(
    type('unknown').describe(
      'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
    ),
  ),
})

export type LaunchConfigurationsType = typeof LaunchConfigurationsTypeSchema.infer

export const DescribeLifecycleHookTypesAnswerSchema = type({
  'LifecycleHookTypes?': type(AutoScalingNotificationTypesSchema).and(
    type('unknown').describe('The lifecycle hook types.'),
  ),
})

export type DescribeLifecycleHookTypesAnswer = typeof DescribeLifecycleHookTypesAnswerSchema.infer

export const GlobalTimeoutSchema = type('number.integer')

export type GlobalTimeout = typeof GlobalTimeoutSchema.infer

export const LifecycleHookSchema = type({
  'LifecycleHookName?': type(AsciiStringMaxLen255Schema).and(
    type('unknown').describe('The name of the lifecycle hook.'),
  ),
  'AutoScalingGroupName?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group for the lifecycle hook.'),
  ),
  'LifecycleTransition?': type(LifecycleTransitionSchema).and(
    type('unknown').describe(
      '<p>The lifecycle transition.</p> <p>Valid values: <code>autoscaling:EC2_INSTANCE_LAUNCHING</code> | <code>autoscaling:EC2_INSTANCE_TERMINATING</code> </p>',
    ),
  ),
  'NotificationTargetARN?': type(NotificationTargetResourceNameSchema).and(
    type('unknown').describe(
      'The ARN of the target that Amazon EC2 Auto Scaling sends notifications to when an instance is in a wait state for the lifecycle hook.',
    ),
  ),
  'RoleARN?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      'The ARN of the IAM role that allows the Auto Scaling group to publish to the specified notification target (an Amazon SNS topic or an Amazon SQS queue).',
    ),
  ),
  'NotificationMetadata?': type(XmlStringMaxLen1023Schema).and(
    type('unknown').describe(
      'Additional information that is included any time Amazon EC2 Auto Scaling sends a message to the notification target.',
    ),
  ),
  'HeartbeatTimeout?': type(HeartbeatTimeoutSchema).and(
    type('unknown').describe(
      'The maximum time, in seconds, that can elapse before the lifecycle hook times out. If the lifecycle hook times out, Amazon EC2 Auto Scaling performs the action that you specified in the <code>DefaultResult</code> property.',
    ),
  ),
  'GlobalTimeout?': type(GlobalTimeoutSchema).and(
    type('unknown').describe(
      'The maximum time, in seconds, that an instance can remain in a wait state. The maximum is 172800 seconds (48 hours) or 100 times <code>HeartbeatTimeout</code>, whichever is smaller.',
    ),
  ),
  'DefaultResult?': type(LifecycleActionResultSchema).and(
    type('unknown').describe(
      '<p>The action the Auto Scaling group takes when the lifecycle hook timeout elapses or if an unexpected failure occurs.</p> <p>Valid values: <code>CONTINUE</code> | <code>ABANDON</code> </p>',
    ),
  ),
}).describe(
  'Describes a lifecycle hook. A lifecycle hook lets you create solutions that are aware of events in the Auto Scaling instance lifecycle, and then perform a custom action on instances when the corresponding lifecycle event occurs.',
)

export type LifecycleHook = typeof LifecycleHookSchema.infer

export const LifecycleHooksSchema = type(LifecycleHookSchema).array()

export type LifecycleHooks = typeof LifecycleHooksSchema.infer

export const DescribeLifecycleHooksAnswerSchema = type({
  'LifecycleHooks?': type(LifecycleHooksSchema).and(
    type('unknown').describe('The lifecycle hooks for the specified group.'),
  ),
})

export type DescribeLifecycleHooksAnswer = typeof DescribeLifecycleHooksAnswerSchema.infer

export const LoadBalancerTargetGroupStateSchema = type({
  'LoadBalancerTargetGroupARN?': type(XmlStringMaxLen511Schema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the target group.'),
  ),
  'State?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>The state of the target group.</p> <ul> <li> <p> <code>Adding</code> - The Auto Scaling instances are being registered with the target group.</p> </li> <li> <p> <code>Added</code> - All Auto Scaling instances are registered with the target group.</p> </li> <li> <p> <code>InService</code> - At least one Auto Scaling instance passed an <code>ELB</code> health check.</p> </li> <li> <p> <code>Removing</code> - The Auto Scaling instances are being deregistered from the target group. If connection draining is enabled, Elastic Load Balancing waits for in-flight requests to complete before deregistering the instances.</p> </li> <li> <p> <code>Removed</code> - All Auto Scaling instances are deregistered from the target group.</p> </li> </ul>',
    ),
  ),
}).describe('Describes the state of a target group.')

export type LoadBalancerTargetGroupState = typeof LoadBalancerTargetGroupStateSchema.infer

export const LoadBalancerTargetGroupStatesSchema = type(LoadBalancerTargetGroupStateSchema).array()

export type LoadBalancerTargetGroupStates = typeof LoadBalancerTargetGroupStatesSchema.infer

export const DescribeLoadBalancerTargetGroupsResponseSchema = type({
  'LoadBalancerTargetGroups?': type(LoadBalancerTargetGroupStatesSchema).and(
    type('unknown').describe('Information about the target groups.'),
  ),
  'NextToken?': type(XmlStringSchema).and(
    type('unknown').describe(
      'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
    ),
  ),
})

export type DescribeLoadBalancerTargetGroupsResponse =
  typeof DescribeLoadBalancerTargetGroupsResponseSchema.infer

export const LoadBalancerStateSchema = type({
  'LoadBalancerName?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  'State?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>One of the following load balancer states:</p> <ul> <li> <p> <code>Adding</code> - The Auto Scaling instances are being registered with the load balancer.</p> </li> <li> <p> <code>Added</code> - All Auto Scaling instances are registered with the load balancer.</p> </li> <li> <p> <code>InService</code> - At least one Auto Scaling instance passed an <code>ELB</code> health check.</p> </li> <li> <p> <code>Removing</code> - The Auto Scaling instances are being deregistered from the load balancer. If connection draining is enabled, Elastic Load Balancing waits for in-flight requests to complete before deregistering the instances.</p> </li> <li> <p> <code>Removed</code> - All Auto Scaling instances are deregistered from the load balancer.</p> </li> </ul>',
    ),
  ),
}).describe('Describes the state of a Classic Load Balancer.')

export type LoadBalancerState = typeof LoadBalancerStateSchema.infer

export const LoadBalancerStatesSchema = type(LoadBalancerStateSchema).array()

export type LoadBalancerStates = typeof LoadBalancerStatesSchema.infer

export const DescribeLoadBalancersResponseSchema = type({
  'LoadBalancers?': type(LoadBalancerStatesSchema).and(
    type('unknown').describe('The load balancers.'),
  ),
  'NextToken?': type(XmlStringSchema).and(
    type('unknown').describe(
      'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
    ),
  ),
})

export type DescribeLoadBalancersResponse = typeof DescribeLoadBalancersResponseSchema.infer

export const MetricCollectionTypeSchema = type({
  'Metric?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>One of the following metrics:</p> <ul> <li> <p> <code>GroupMinSize</code> </p> </li> <li> <p> <code>GroupMaxSize</code> </p> </li> <li> <p> <code>GroupDesiredCapacity</code> </p> </li> <li> <p> <code>GroupInServiceInstances</code> </p> </li> <li> <p> <code>GroupPendingInstances</code> </p> </li> <li> <p> <code>GroupStandbyInstances</code> </p> </li> <li> <p> <code>GroupTerminatingInstances</code> </p> </li> <li> <p> <code>GroupTotalInstances</code> </p> </li> <li> <p> <code>GroupInServiceCapacity</code> </p> </li> <li> <p> <code>GroupPendingCapacity</code> </p> </li> <li> <p> <code>GroupStandbyCapacity</code> </p> </li> <li> <p> <code>GroupTerminatingCapacity</code> </p> </li> <li> <p> <code>GroupTotalCapacity</code> </p> </li> <li> <p> <code>WarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>WarmPoolWarmedCapacity</code> </p> </li> <li> <p> <code>WarmPoolPendingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTerminatingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTotalCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolTotalCapacity</code> </p> </li> </ul>',
    ),
  ),
}).describe('Describes a metric.')

export type MetricCollectionType = typeof MetricCollectionTypeSchema.infer

export const MetricCollectionTypesSchema = type(MetricCollectionTypeSchema).array()

export type MetricCollectionTypes = typeof MetricCollectionTypesSchema.infer

export const MetricGranularityTypeSchema = type({
  'Granularity?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The granularity. The only valid value is <code>1Minute</code>.'),
  ),
}).describe('Describes a granularity of a metric.')

export type MetricGranularityType = typeof MetricGranularityTypeSchema.infer

export const MetricGranularityTypesSchema = type(MetricGranularityTypeSchema).array()

export type MetricGranularityTypes = typeof MetricGranularityTypesSchema.infer

export const DescribeMetricCollectionTypesAnswerSchema = type({
  'Metrics?': type(MetricCollectionTypesSchema).and(type('unknown').describe('The metrics.')),
  'Granularities?': type(MetricGranularityTypesSchema).and(
    type('unknown').describe('The granularities for the metrics.'),
  ),
})

export type DescribeMetricCollectionTypesAnswer =
  typeof DescribeMetricCollectionTypesAnswerSchema.infer

export const NotificationConfigurationSchema = type({
  'AutoScalingGroupName?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'TopicARN?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Amazon SNS topic.'),
  ),
  'NotificationType?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>One of the following event notification types:</p> <ul> <li> <p> <code>autoscaling:EC2_INSTANCE_LAUNCH</code> </p> </li> <li> <p> <code>autoscaling:EC2_INSTANCE_LAUNCH_ERROR</code> </p> </li> <li> <p> <code>autoscaling:EC2_INSTANCE_TERMINATE</code> </p> </li> <li> <p> <code>autoscaling:EC2_INSTANCE_TERMINATE_ERROR</code> </p> </li> <li> <p> <code>autoscaling:TEST_NOTIFICATION</code> </p> </li> </ul>',
    ),
  ),
}).describe('Describes a notification.')

export type NotificationConfiguration = typeof NotificationConfigurationSchema.infer

export const NotificationConfigurationsSchema = type(NotificationConfigurationSchema).array()

export type NotificationConfigurations = typeof NotificationConfigurationsSchema.infer

export const DescribeNotificationConfigurationsAnswerSchema = type({
  NotificationConfigurations: type(NotificationConfigurationsSchema).and(
    type('unknown').describe('The notification configurations.'),
  ),
  'NextToken?': type(XmlStringSchema).and(
    type('unknown').describe(
      'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
    ),
  ),
})

export type DescribeNotificationConfigurationsAnswer =
  typeof DescribeNotificationConfigurationsAnswerSchema.infer

export const MinAdjustmentStepSchema = type('number.integer')

export type MinAdjustmentStep = typeof MinAdjustmentStepSchema.infer

export const MinAdjustmentMagnitudeSchema = type('number.integer')

export type MinAdjustmentMagnitude = typeof MinAdjustmentMagnitudeSchema.infer

export const PolicyIncrementSchema = type('number.integer')

export type PolicyIncrement = typeof PolicyIncrementSchema.infer

export const MetricScaleSchema = type('number')

export type MetricScale = typeof MetricScaleSchema.infer

export const StepAdjustmentSchema = type({
  'MetricIntervalLowerBound?': type(MetricScaleSchema).and(
    type('unknown').describe(
      'The lower bound for the difference between the alarm threshold and the CloudWatch metric. If the metric value is above the breach threshold, the lower bound is inclusive (the metric must be greater than or equal to the threshold plus the lower bound). Otherwise, it is exclusive (the metric must be greater than the threshold plus the lower bound). A null value indicates negative infinity.',
    ),
  ),
  'MetricIntervalUpperBound?': type(MetricScaleSchema).and(
    type('unknown').describe(
      '<p>The upper bound for the difference between the alarm threshold and the CloudWatch metric. If the metric value is above the breach threshold, the upper bound is exclusive (the metric must be less than the threshold plus the upper bound). Otherwise, it is inclusive (the metric must be less than or equal to the threshold plus the upper bound). A null value indicates positive infinity.</p> <p>The upper bound must be greater than the lower bound.</p>',
    ),
  ),
  ScalingAdjustment: type(PolicyIncrementSchema).and(
    type('unknown').describe(
      'The amount by which to scale, based on the specified adjustment type. A positive value adds to the current capacity while a negative number removes from the current capacity. For exact capacity, you must specify a non-negative value.',
    ),
  ),
}).describe(
  '<p>Describes information used to create a step adjustment for a step scaling policy.</p> <p>For the following examples, suppose that you have an alarm with a breach threshold of 50:</p> <ul> <li> <p>To trigger the adjustment when the metric is greater than or equal to 50 and less than 60, specify a lower bound of 0 and an upper bound of 10.</p> </li> <li> <p>To trigger the adjustment when the metric is greater than 40 and less than or equal to 50, specify a lower bound of -10 and an upper bound of 0.</p> </li> </ul> <p>There are a few rules for the step adjustments for your step policy:</p> <ul> <li> <p>The ranges of your step adjustments can\'t overlap or have a gap.</p> </li> <li> <p>At most, one step adjustment can have a null lower bound. If one step adjustment has a negative lower bound, then there must be a step adjustment with a null lower bound.</p> </li> <li> <p>At most, one step adjustment can have a null upper bound. If one step adjustment has a positive upper bound, then there must be a step adjustment with a null upper bound.</p> </li> <li> <p>The upper and lower bound can\'t be null in the same step adjustment.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html#as-scaling-steps">Step adjustments</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
)

export type StepAdjustment = typeof StepAdjustmentSchema.infer

export const StepAdjustmentsSchema = type(StepAdjustmentSchema).array()

export type StepAdjustments = typeof StepAdjustmentsSchema.infer

export const EstimatedInstanceWarmupSchema = type('number.integer')

export type EstimatedInstanceWarmup = typeof EstimatedInstanceWarmupSchema.infer

export const AlarmSchema = type({
  'AlarmName?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the alarm.'),
  ),
  'AlarmARN?': type(ResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the alarm.'),
  ),
}).describe('Describes an alarm.')

export type Alarm = typeof AlarmSchema.infer

export const AlarmsSchema = type(AlarmSchema).array()

export type Alarms = typeof AlarmsSchema.infer

export const MetricTypeSchema = type(
  "'ASGAverageCPUUtilization' | 'ASGAverageNetworkIn' | 'ASGAverageNetworkOut' | 'ALBRequestCountPerTarget'",
)

export type MetricType = typeof MetricTypeSchema.infer

export const PredefinedMetricSpecificationSchema = type({
  PredefinedMetricType: type(MetricTypeSchema).and(
    type('unknown').describe(
      '<p>The metric type. The following predefined metrics are available:</p> <ul> <li> <p> <code>ASGAverageCPUUtilization</code> - Average CPU utilization of the Auto Scaling group.</p> </li> <li> <p> <code>ASGAverageNetworkIn</code> - Average number of bytes received on all network interfaces by the Auto Scaling group.</p> </li> <li> <p> <code>ASGAverageNetworkOut</code> - Average number of bytes sent out on all network interfaces by the Auto Scaling group.</p> </li> <li> <p> <code>ALBRequestCountPerTarget</code> - Average Application Load Balancer request count per target for your Auto Scaling group.</p> </li> </ul>',
    ),
  ),
  'ResourceLabel?': type(XmlStringMaxLen1023Schema).and(
    type('unknown').describe(
      '<p>A label that uniquely identifies a specific Application Load Balancer target group from which to determine the average request count served by your Auto Scaling group. You can\'t specify a resource label unless the target group is attached to the Auto Scaling group.</p> <p>You create the resource label by appending the final portion of the load balancer ARN and the final portion of the target group ARN into a single value, separated by a forward slash (/). The format of the resource label is:</p> <p> <code>app/my-alb/778d41231b141a0f/targetgroup/my-alb-target-group/943f017f100becff</code>.</p> <p>Where:</p> <ul> <li> <p>app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt; is the final portion of the load balancer ARN</p> </li> <li> <p>targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt; is the final portion of the target group ARN.</p> </li> </ul> <p>To find the ARN for an Application Load Balancer, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operation. To find the ARN for the target group, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.</p>',
    ),
  ),
}).describe(
  'Represents a predefined metric for a target tracking scaling policy to use with Amazon EC2 Auto Scaling.',
)

export type PredefinedMetricSpecification = typeof PredefinedMetricSpecificationSchema.infer

export const MetricNameSchema = type('string')

export type MetricName = typeof MetricNameSchema.infer

export const MetricNamespaceSchema = type('string')

export type MetricNamespace = typeof MetricNamespaceSchema.infer

export const MetricDimensionNameSchema = type('string')

export type MetricDimensionName = typeof MetricDimensionNameSchema.infer

export const MetricDimensionValueSchema = type('string')

export type MetricDimensionValue = typeof MetricDimensionValueSchema.infer

export const MetricDimensionSchema = type({
  Name: type(MetricDimensionNameSchema).and(type('unknown').describe('The name of the dimension.')),
  Value: type(MetricDimensionValueSchema).and(
    type('unknown').describe('The value of the dimension.'),
  ),
}).describe('Describes the dimension of a metric.')

export type MetricDimension = typeof MetricDimensionSchema.infer

export const MetricDimensionsSchema = type(MetricDimensionSchema).array()

export type MetricDimensions = typeof MetricDimensionsSchema.infer

export const MetricStatisticSchema = type(
  "'Average' | 'Minimum' | 'Maximum' | 'SampleCount' | 'Sum'",
)

export type MetricStatistic = typeof MetricStatisticSchema.infer

export const MetricUnitSchema = type('string')

export type MetricUnit = typeof MetricUnitSchema.infer

export const MetricSchema = type({
  Namespace: type(MetricNamespaceSchema).and(
    type('unknown').describe(
      'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
    ),
  ),
  MetricName: type(MetricNameSchema).and(type('unknown').describe('The name of the metric.')),
  'Dimensions?': type(MetricDimensionsSchema).and(
    type('unknown').describe(
      '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
    ),
  ),
}).describe('Represents a specific metric. ')

export type Metric = typeof MetricSchema.infer

export const XmlStringMetricStatSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type XmlStringMetricStat = typeof XmlStringMetricStatSchema.infer

export const TargetTrackingMetricStatSchema = type({
  Metric: type(MetricSchema).and(type('unknown').describe('The metric to use.')),
  Stat: type(XmlStringMetricStatSchema).and(
    type('unknown').describe(
      '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metric for scaling is <code>Average</code>.</p>',
    ),
  ),
  'Unit?': type(MetricUnitSchema).and(
    type('unknown').describe(
      'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
    ),
  ),
}).describe(
  '<p>This structure defines the CloudWatch metric to return, along with the statistic and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
)

export type TargetTrackingMetricStat = typeof TargetTrackingMetricStatSchema.infer

export const XmlStringMetricLabelSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 2047 || ctx.mustBe('at most 2047 characters'),
)

export type XmlStringMetricLabel = typeof XmlStringMetricLabelSchema.infer

export const ReturnDataSchema = type('boolean')

export type ReturnData = typeof ReturnDataSchema.infer

export const TargetTrackingMetricDataQuerySchema = type({
  Id: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      "A short name that identifies the object's results in the response. This name must be unique among all <code>TargetTrackingMetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
    ),
  ),
  'Expression?': type(XmlStringMaxLen2047Schema).and(
    type('unknown').describe(
      '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>TargetTrackingMetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
    ),
  ),
  'MetricStat?': type(TargetTrackingMetricStatSchema).and(
    type('unknown').describe(
      '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>TargetTrackingMetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
    ),
  ),
  'Label?': type(XmlStringMetricLabelSchema).and(
    type('unknown').describe(
      'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
    ),
  ),
  'ReturnData?': type(ReturnDataSchema).and(
    type('unknown').describe(
      '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
    ),
  ),
}).describe(
  'The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.',
)

export type TargetTrackingMetricDataQuery = typeof TargetTrackingMetricDataQuerySchema.infer

export const TargetTrackingMetricDataQueriesSchema = type(
  TargetTrackingMetricDataQuerySchema,
).array()

export type TargetTrackingMetricDataQueries = typeof TargetTrackingMetricDataQueriesSchema.infer

export const CustomizedMetricSpecificationSchema = type({
  'MetricName?': type(MetricNameSchema).and(
    type('unknown').describe(
      'The name of the metric. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
    ),
  ),
  'Namespace?': type(MetricNamespaceSchema).and(
    type('unknown').describe('The namespace of the metric.'),
  ),
  'Dimensions?': type(MetricDimensionsSchema).and(
    type('unknown').describe(
      '<p>The dimensions of the metric.</p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
    ),
  ),
  'Statistic?': type(MetricStatisticSchema).and(
    type('unknown').describe('The statistic of the metric.'),
  ),
  'Unit?': type(MetricUnitSchema).and(
    type('unknown').describe(
      'The unit of the metric. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
    ),
  ),
  'Metrics?': type(TargetTrackingMetricDataQueriesSchema).and(
    type('unknown').describe(
      'The metrics to include in the target tracking scaling policy, as a metric data query. This can include both raw metric and metric math expressions.',
    ),
  ),
}).describe(
  '<p>Represents a CloudWatch metric of your choosing for a target tracking scaling policy to use with Amazon EC2 Auto Scaling.</p> <p>To create your customized metric specification:</p> <ul> <li> <p>Add values for each required property from CloudWatch. You can use an existing metric, or a new metric that you create. To use your own metric, you must first publish the metric to CloudWatch. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html">Publish custom metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </li> <li> <p>Choose a metric that changes proportionally with capacity. The value of the metric should increase or decrease in inverse proportion to the number of capacity units. That is, the value of the metric should decrease when capacity increases.</p> </li> </ul> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a>.</p> <note> <p>Each individual service provides information about the metrics, namespace, and dimensions they use. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </note>',
)

export type CustomizedMetricSpecification = typeof CustomizedMetricSpecificationSchema.infer

export const DisableScaleInSchema = type('boolean')

export type DisableScaleIn = typeof DisableScaleInSchema.infer

export const TargetTrackingConfigurationSchema = type({
  'PredefinedMetricSpecification?': type(PredefinedMetricSpecificationSchema).and(
    type('unknown').describe(
      'A predefined metric. You must specify either a predefined metric or a customized metric.',
    ),
  ),
  'CustomizedMetricSpecification?': type(CustomizedMetricSpecificationSchema).and(
    type('unknown').describe(
      'A customized metric. You must specify either a predefined metric or a customized metric.',
    ),
  ),
  TargetValue: type(MetricScaleSchema).and(
    type('unknown').describe(
      '<p>The target value for the metric.</p> <note> <p>Some metrics are based on a count instead of a percentage, such as the request count for an Application Load Balancer or the number of messages in an SQS queue. If the scaling policy specifies one of these metrics, specify the target utilization as the optimal average request or message count per instance during any one-minute interval. </p> </note>',
    ),
  ),
  'DisableScaleIn?': type(DisableScaleInSchema).and(
    type('unknown').describe(
      "Indicates whether scaling in by the target tracking scaling policy is disabled. If scaling in is disabled, the target tracking scaling policy doesn't remove instances from the Auto Scaling group. Otherwise, the target tracking scaling policy can remove instances from the Auto Scaling group. The default is <code>false</code>.",
    ),
  ),
}).describe(
  'Represents a target tracking scaling policy configuration to use with Amazon EC2 Auto Scaling.',
)

export type TargetTrackingConfiguration = typeof TargetTrackingConfigurationSchema.infer

export const ScalingPolicyEnabledSchema = type('boolean')

export type ScalingPolicyEnabled = typeof ScalingPolicyEnabledSchema.infer

export const PredefinedMetricPairTypeSchema = type(
  "'ASGCPUUtilization' | 'ASGNetworkIn' | 'ASGNetworkOut' | 'ALBRequestCount'",
)

export type PredefinedMetricPairType = typeof PredefinedMetricPairTypeSchema.infer

export const PredictiveScalingPredefinedMetricPairSchema = type({
  PredefinedMetricType: type(PredefinedMetricPairTypeSchema).and(
    type('unknown').describe(
      "Indicates which metrics to use. There are two different types of metrics for each metric type: one is a load metric and one is a scaling metric. For example, if the metric type is <code>ASGCPUUtilization</code>, the Auto Scaling group's total CPU metric is used as the load metric, and the average CPU metric is used for the scaling metric.",
    ),
  ),
  'ResourceLabel?': type(XmlStringMaxLen1023Schema).and(
    type('unknown').describe(
      '<p>A label that uniquely identifies a specific Application Load Balancer target group from which to determine the total and average request count served by your Auto Scaling group. You can\'t specify a resource label unless the target group is attached to the Auto Scaling group.</p> <p>You create the resource label by appending the final portion of the load balancer ARN and the final portion of the target group ARN into a single value, separated by a forward slash (/). The format of the resource label is:</p> <p> <code>app/my-alb/778d41231b141a0f/targetgroup/my-alb-target-group/943f017f100becff</code>.</p> <p>Where:</p> <ul> <li> <p>app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt; is the final portion of the load balancer ARN</p> </li> <li> <p>targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt; is the final portion of the target group ARN.</p> </li> </ul> <p>To find the ARN for an Application Load Balancer, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operation. To find the ARN for the target group, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.</p>',
    ),
  ),
}).describe('Represents a metric pair for a predictive scaling policy. ')

export type PredictiveScalingPredefinedMetricPair =
  typeof PredictiveScalingPredefinedMetricPairSchema.infer

export const PredefinedScalingMetricTypeSchema = type(
  "'ASGAverageCPUUtilization' | 'ASGAverageNetworkIn' | 'ASGAverageNetworkOut' | 'ALBRequestCountPerTarget'",
)

export type PredefinedScalingMetricType = typeof PredefinedScalingMetricTypeSchema.infer

export const PredictiveScalingPredefinedScalingMetricSchema = type({
  PredefinedMetricType: type(PredefinedScalingMetricTypeSchema).and(
    type('unknown').describe('The metric type.'),
  ),
  'ResourceLabel?': type(XmlStringMaxLen1023Schema).and(
    type('unknown').describe(
      '<p>A label that uniquely identifies a specific Application Load Balancer target group from which to determine the average request count served by your Auto Scaling group. You can\'t specify a resource label unless the target group is attached to the Auto Scaling group.</p> <p>You create the resource label by appending the final portion of the load balancer ARN and the final portion of the target group ARN into a single value, separated by a forward slash (/). The format of the resource label is:</p> <p> <code>app/my-alb/778d41231b141a0f/targetgroup/my-alb-target-group/943f017f100becff</code>.</p> <p>Where:</p> <ul> <li> <p>app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt; is the final portion of the load balancer ARN</p> </li> <li> <p>targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt; is the final portion of the target group ARN.</p> </li> </ul> <p>To find the ARN for an Application Load Balancer, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operation. To find the ARN for the target group, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.</p>',
    ),
  ),
}).describe(
  '<p>Describes a scaling metric for a predictive scaling policy.</p> <p>When returned in the output of <code>DescribePolicies</code>, it indicates that a predictive scaling policy uses individually specified load and scaling metrics instead of a metric pair.</p>',
)

export type PredictiveScalingPredefinedScalingMetric =
  typeof PredictiveScalingPredefinedScalingMetricSchema.infer

export const PredefinedLoadMetricTypeSchema = type(
  "'ASGTotalCPUUtilization' | 'ASGTotalNetworkIn' | 'ASGTotalNetworkOut' | 'ALBTargetGroupRequestCount'",
)

export type PredefinedLoadMetricType = typeof PredefinedLoadMetricTypeSchema.infer

export const PredictiveScalingPredefinedLoadMetricSchema = type({
  PredefinedMetricType: type(PredefinedLoadMetricTypeSchema).and(
    type('unknown').describe('The metric type.'),
  ),
  'ResourceLabel?': type(XmlStringMaxLen1023Schema).and(
    type('unknown').describe(
      '<p>A label that uniquely identifies a specific Application Load Balancer target group from which to determine the request count served by your Auto Scaling group. You can\'t specify a resource label unless the target group is attached to the Auto Scaling group.</p> <p>You create the resource label by appending the final portion of the load balancer ARN and the final portion of the target group ARN into a single value, separated by a forward slash (/). The format of the resource label is:</p> <p> <code>app/my-alb/778d41231b141a0f/targetgroup/my-alb-target-group/943f017f100becff</code>.</p> <p>Where:</p> <ul> <li> <p>app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt; is the final portion of the load balancer ARN</p> </li> <li> <p>targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt; is the final portion of the target group ARN.</p> </li> </ul> <p>To find the ARN for an Application Load Balancer, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operation. To find the ARN for the target group, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.</p>',
    ),
  ),
}).describe(
  '<p>Describes a load metric for a predictive scaling policy.</p> <p>When returned in the output of <code>DescribePolicies</code>, it indicates that a predictive scaling policy uses individually specified load and scaling metrics instead of a metric pair.</p>',
)

export type PredictiveScalingPredefinedLoadMetric =
  typeof PredictiveScalingPredefinedLoadMetricSchema.infer

export const MetricStatSchema = type({
  Metric: type(MetricSchema).and(
    type('unknown').describe(
      'The CloudWatch metric to return, including the metric name, namespace, and dimensions. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
    ),
  ),
  Stat: type(XmlStringMetricStatSchema).and(
    type('unknown').describe(
      '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metrics for predictive scaling are <code>Average</code> and <code>Sum</code>.</p>',
    ),
  ),
  'Unit?': type(MetricUnitSchema).and(
    type('unknown').describe(
      'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
    ),
  ),
}).describe(
  '<p>This structure defines the CloudWatch metric to return, along with the statistic, period, and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
)

export type MetricStat = typeof MetricStatSchema.infer

export const MetricDataQuerySchema = type({
  Id: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      "A short name that identifies the object's results in the response. This name must be unique among all <code>MetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
    ),
  ),
  'Expression?': type(XmlStringMaxLen1023Schema).and(
    type('unknown').describe(
      '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
    ),
  ),
  'MetricStat?': type(MetricStatSchema).and(
    type('unknown').describe(
      '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
    ),
  ),
  'Label?': type(XmlStringMetricLabelSchema).and(
    type('unknown').describe(
      'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
    ),
  ),
  'ReturnData?': type(ReturnDataSchema).and(
    type('unknown').describe(
      '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
    ),
  ),
}).describe(
  '<p>The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.</p> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
)

export type MetricDataQuery = typeof MetricDataQuerySchema.infer

export const MetricDataQueriesSchema = type(MetricDataQuerySchema).array()

export type MetricDataQueries = typeof MetricDataQueriesSchema.infer

export const PredictiveScalingCustomizedScalingMetricSchema = type({
  MetricDataQueries: type(MetricDataQueriesSchema).and(
    type('unknown').describe(
      'One or more metric data queries to provide the data points for a scaling metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
    ),
  ),
}).describe('Describes a custom scaling metric for a predictive scaling policy.')

export type PredictiveScalingCustomizedScalingMetric =
  typeof PredictiveScalingCustomizedScalingMetricSchema.infer

export const PredictiveScalingCustomizedLoadMetricSchema = type({
  MetricDataQueries: type(MetricDataQueriesSchema).and(
    type('unknown').describe(
      'One or more metric data queries to provide the data points for a load metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
    ),
  ),
}).describe('Describes a custom load metric for a predictive scaling policy.')

export type PredictiveScalingCustomizedLoadMetric =
  typeof PredictiveScalingCustomizedLoadMetricSchema.infer

export const PredictiveScalingCustomizedCapacityMetricSchema = type({
  MetricDataQueries: type(MetricDataQueriesSchema).and(
    type('unknown').describe(
      'One or more metric data queries to provide the data points for a capacity metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
    ),
  ),
}).describe('Describes a customized capacity metric for a predictive scaling policy.')

export type PredictiveScalingCustomizedCapacityMetric =
  typeof PredictiveScalingCustomizedCapacityMetricSchema.infer

export const PredictiveScalingMetricSpecificationSchema = type({
  TargetValue: type(MetricScaleSchema).and(
    type('unknown').describe(
      '<p>Specifies the target utilization.</p> <note> <p>Some metrics are based on a count instead of a percentage, such as the request count for an Application Load Balancer or the number of messages in an SQS queue. If the scaling policy specifies one of these metrics, specify the target utilization as the optimal average request or message count per instance during any one-minute interval. </p> </note>',
    ),
  ),
  'PredefinedMetricPairSpecification?': type(PredictiveScalingPredefinedMetricPairSchema).and(
    type('unknown').describe(
      'The predefined metric pair specification from which Amazon EC2 Auto Scaling determines the appropriate scaling metric and load metric to use.',
    ),
  ),
  'PredefinedScalingMetricSpecification?': type(PredictiveScalingPredefinedScalingMetricSchema).and(
    type('unknown').describe('The predefined scaling metric specification.'),
  ),
  'PredefinedLoadMetricSpecification?': type(PredictiveScalingPredefinedLoadMetricSchema).and(
    type('unknown').describe('The predefined load metric specification.'),
  ),
  'CustomizedScalingMetricSpecification?': type(PredictiveScalingCustomizedScalingMetricSchema).and(
    type('unknown').describe('The customized scaling metric specification.'),
  ),
  'CustomizedLoadMetricSpecification?': type(PredictiveScalingCustomizedLoadMetricSchema).and(
    type('unknown').describe('The customized load metric specification.'),
  ),
  'CustomizedCapacityMetricSpecification?': type(
    PredictiveScalingCustomizedCapacityMetricSchema,
  ).and(type('unknown').describe('The customized capacity metric specification.')),
}).describe(
  '<p>This structure specifies the metrics and target utilization settings for a predictive scaling policy. </p> <p>You must specify either a metric pair, or a load metric and a scaling metric individually. Specifying a metric pair instead of individual metrics provides a simpler way to configure metrics for a scaling policy. You choose the metric pair, and the policy automatically knows the correct sum and average statistics to use for the load metric and the scaling metric.</p> <p>Example</p> <ul> <li> <p>You create a predictive scaling policy and specify <code>ALBRequestCount</code> as the value for the metric pair and <code>1000.0</code> as the target value. For this type of metric, you must provide the metric dimension for the corresponding target group, so you also provide a resource label for the Application Load Balancer target group that is attached to your Auto Scaling group.</p> </li> <li> <p>The number of requests the target group receives per minute provides the load metric, and the request count averaged between the members of the target group provides the scaling metric. In CloudWatch, this refers to the <code>RequestCount</code> and <code>RequestCountPerTarget</code> metrics, respectively.</p> </li> <li> <p>For optimal use of predictive scaling, you adhere to the best practice of using a dynamic scaling policy to automatically scale between the minimum capacity and maximum capacity in response to real-time changes in resource utilization.</p> </li> <li> <p>Amazon EC2 Auto Scaling consumes data points for the load metric over the last 14 days and creates an hourly load forecast for predictive scaling. (A minimum of 24 hours of data is required.)</p> </li> <li> <p>After creating the load forecast, Amazon EC2 Auto Scaling determines when to reduce or increase the capacity of your Auto Scaling group in each hour of the forecast period so that the average number of requests received by each instance is as close to 1000 requests per minute as possible at all times.</p> </li> </ul> <p>For information about using custom metrics with predictive scaling, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
)

export type PredictiveScalingMetricSpecification =
  typeof PredictiveScalingMetricSpecificationSchema.infer

export const PredictiveScalingMetricSpecificationsSchema = type(
  PredictiveScalingMetricSpecificationSchema,
).array()

export type PredictiveScalingMetricSpecifications =
  typeof PredictiveScalingMetricSpecificationsSchema.infer

export const PredictiveScalingModeSchema = type("'ForecastAndScale' | 'ForecastOnly'")

export type PredictiveScalingMode = typeof PredictiveScalingModeSchema.infer

export const PredictiveScalingSchedulingBufferTimeSchema = type('number.integer >= 0')

export type PredictiveScalingSchedulingBufferTime =
  typeof PredictiveScalingSchedulingBufferTimeSchema.infer

export const PredictiveScalingMaxCapacityBreachBehaviorSchema = type(
  "'HonorMaxCapacity' | 'IncreaseMaxCapacity'",
)

export type PredictiveScalingMaxCapacityBreachBehavior =
  typeof PredictiveScalingMaxCapacityBreachBehaviorSchema.infer

export const PredictiveScalingMaxCapacityBufferSchema = type(
  'number.integer >= 0 & number.integer <= 100',
)

export type PredictiveScalingMaxCapacityBuffer =
  typeof PredictiveScalingMaxCapacityBufferSchema.infer

export const PredictiveScalingConfigurationSchema = type({
  MetricSpecifications: type(PredictiveScalingMetricSpecificationsSchema).and(
    type('unknown').describe(
      '<p>This structure includes the metrics and target utilization to use for predictive scaling. </p> <p>This is an array, but we currently only support a single metric specification. That is, you can specify a target value and a single metric pair, or a target value and one scaling metric and one load metric.</p>',
    ),
  ),
  'Mode?': type(PredictiveScalingModeSchema).and(
    type('unknown').describe(
      'The predictive scaling mode. Defaults to <code>ForecastOnly</code> if not specified.',
    ),
  ),
  'SchedulingBufferTime?': type(PredictiveScalingSchedulingBufferTimeSchema).and(
    type('unknown').describe(
      '<p>The amount of time, in seconds, by which the instance launch time can be advanced. For example, the forecast says to add capacity at 10:00 AM, and you choose to pre-launch instances by 5 minutes. In that case, the instances will be launched at 9:55 AM. The intention is to give resources time to be provisioned. It can take a few minutes to launch an EC2 instance. The actual amount of time required depends on several factors, such as the size of the instance and whether there are startup scripts to complete. </p> <p>The value must be less than the forecast interval duration of 3600 seconds (60 minutes). Defaults to 300 seconds if not specified. </p>',
    ),
  ),
  'MaxCapacityBreachBehavior?': type(PredictiveScalingMaxCapacityBreachBehaviorSchema).and(
    type('unknown').describe(
      '<p>Defines the behavior that should be applied if the forecast capacity approaches or exceeds the maximum capacity of the Auto Scaling group. Defaults to <code>HonorMaxCapacity</code> if not specified.</p> <p>The following are possible values:</p> <ul> <li> <p> <code>HonorMaxCapacity</code> - Amazon EC2 Auto Scaling cannot scale out capacity higher than the maximum capacity. The maximum capacity is enforced as a hard limit. </p> </li> <li> <p> <code>IncreaseMaxCapacity</code> - Amazon EC2 Auto Scaling can scale out capacity higher than the maximum capacity when the forecast capacity is close to or exceeds the maximum capacity. The upper limit is determined by the forecasted capacity and the value for <code>MaxCapacityBuffer</code>.</p> </li> </ul>',
    ),
  ),
  'MaxCapacityBuffer?': type(PredictiveScalingMaxCapacityBufferSchema).and(
    type('unknown').describe(
      '<p>The size of the capacity buffer to use when the forecast capacity is close to or exceeds the maximum capacity. The value is specified as a percentage relative to the forecast capacity. For example, if the buffer is 10, this means a 10 percent buffer, such that if the forecast capacity is 50, and the maximum capacity is 40, then the effective maximum capacity is 55.</p> <p>If set to 0, Amazon EC2 Auto Scaling may scale capacity higher than the maximum capacity to equal but not exceed forecast capacity. </p> <p>Required if the <code>MaxCapacityBreachBehavior</code> property is set to <code>IncreaseMaxCapacity</code>, and cannot be used otherwise.</p>',
    ),
  ),
}).describe(
  'Represents a predictive scaling policy configuration to use with Amazon EC2 Auto Scaling.',
)

export type PredictiveScalingConfiguration = typeof PredictiveScalingConfigurationSchema.infer

export const ScalingPolicySchema = type({
  'AutoScalingGroupName?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'PolicyName?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the scaling policy.'),
  ),
  'PolicyARN?': type(ResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the policy.'),
  ),
  'PolicyType?': type(XmlStringMaxLen64Schema).and(
    type('unknown').describe(
      '<p>One of the following policy types: </p> <ul> <li> <p> <code>TargetTrackingScaling</code> </p> </li> <li> <p> <code>StepScaling</code> </p> </li> <li> <p> <code>SimpleScaling</code> (default)</p> </li> <li> <p> <code>PredictiveScaling</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html">Target tracking scaling policies</a> and <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html">Step and simple scaling policies</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    ),
  ),
  'AdjustmentType?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      'Specifies how the scaling adjustment is interpreted (for example, an absolute number or a percentage). The valid values are <code>ChangeInCapacity</code>, <code>ExactCapacity</code>, and <code>PercentChangeInCapacity</code>.',
    ),
  ),
  'MinAdjustmentStep?': type(MinAdjustmentStepSchema).and(
    type('unknown').describe(
      'Available for backward compatibility. Use <code>MinAdjustmentMagnitude</code> instead.',
    ),
  ),
  'MinAdjustmentMagnitude?': type(MinAdjustmentMagnitudeSchema).and(
    type('unknown').describe(
      'The minimum value to scale by when the adjustment type is <code>PercentChangeInCapacity</code>. ',
    ),
  ),
  'ScalingAdjustment?': type(PolicyIncrementSchema).and(
    type('unknown').describe(
      'The amount by which to scale, based on the specified adjustment type. A positive value adds to the current capacity while a negative number removes from the current capacity.',
    ),
  ),
  'Cooldown?': type(CooldownSchema).and(
    type('unknown').describe("The duration of the policy's cooldown period, in seconds."),
  ),
  'StepAdjustments?': type(StepAdjustmentsSchema).and(
    type('unknown').describe(
      'A set of adjustments that enable you to scale based on the size of the alarm breach.',
    ),
  ),
  'MetricAggregationType?': type(XmlStringMaxLen32Schema).and(
    type('unknown').describe(
      'The aggregation type for the CloudWatch metrics. The valid values are <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code>.',
    ),
  ),
  'EstimatedInstanceWarmup?': type(EstimatedInstanceWarmupSchema).and(
    type('unknown').describe(
      'The estimated time, in seconds, until a newly launched instance can contribute to the CloudWatch metrics.',
    ),
  ),
  'Alarms?': type(AlarmsSchema).and(
    type('unknown').describe('The CloudWatch alarms related to the policy.'),
  ),
  'TargetTrackingConfiguration?': type(TargetTrackingConfigurationSchema).and(
    type('unknown').describe('A target tracking scaling policy.'),
  ),
  'Enabled?': type(ScalingPolicyEnabledSchema).and(
    type('unknown').describe(
      'Indicates whether the policy is enabled (<code>true</code>) or disabled (<code>false</code>).',
    ),
  ),
  'PredictiveScalingConfiguration?': type(PredictiveScalingConfigurationSchema).and(
    type('unknown').describe('A predictive scaling policy.'),
  ),
}).describe('Describes a scaling policy.')

export type ScalingPolicy = typeof ScalingPolicySchema.infer

export const ScalingPoliciesSchema = type(ScalingPolicySchema).array()

export type ScalingPolicies = typeof ScalingPoliciesSchema.infer

export const PoliciesTypeSchema = type({
  'ScalingPolicies?': type(ScalingPoliciesSchema).and(
    type('unknown').describe('The scaling policies.'),
  ),
  'NextToken?': type(XmlStringSchema).and(
    type('unknown').describe(
      'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
    ),
  ),
})

export type PoliciesType = typeof PoliciesTypeSchema.infer

export const ScalingActivityStatusCodeSchema = type(
  "'PendingSpotBidPlacement' | 'WaitingForSpotInstanceRequestId' | 'WaitingForSpotInstanceId' | 'WaitingForInstanceId' | 'PreInService' | 'InProgress' | 'WaitingForELBConnectionDraining' | 'MidLifecycleAction' | 'WaitingForInstanceWarmup' | 'Successful' | 'Failed' | 'Cancelled' | 'WaitingForConnectionDraining'",
)

export type ScalingActivityStatusCode = typeof ScalingActivityStatusCodeSchema.infer

export const ProgressSchema = type('number.integer')

export type Progress = typeof ProgressSchema.infer

export const AutoScalingGroupStateSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type AutoScalingGroupState = typeof AutoScalingGroupStateSchema.infer

export const ActivitySchema = type({
  ActivityId: type(XmlStringSchema).and(type('unknown').describe('The ID of the activity.')),
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'Description?': type(XmlStringSchema).and(
    type('unknown').describe('A friendly, more verbose description of the activity.'),
  ),
  Cause: type(XmlStringMaxLen1023Schema).and(
    type('unknown').describe('The reason the activity began.'),
  ),
  StartTime: type(TimestampTypeSchema).and(
    type('unknown').describe('The start time of the activity.'),
  ),
  'EndTime?': type(TimestampTypeSchema).and(
    type('unknown').describe('The end time of the activity.'),
  ),
  StatusCode: type(ScalingActivityStatusCodeSchema).and(
    type('unknown').describe('The current status of the activity.'),
  ),
  'StatusMessage?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('A friendly, more verbose description of the activity status.'),
  ),
  'Progress?': type(ProgressSchema).and(
    type('unknown').describe(
      'A value between 0 and 100 that indicates the progress of the activity.',
    ),
  ),
  'Details?': type(XmlStringSchema).and(
    type('unknown').describe('The details about the activity.'),
  ),
  'AutoScalingGroupState?': type(AutoScalingGroupStateSchema).and(
    type('unknown').describe(
      'The state of the Auto Scaling group, which is either <code>InService</code> or <code>Deleted</code>.',
    ),
  ),
  'AutoScalingGroupARN?': type(ResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Auto Scaling group.'),
  ),
}).describe(
  'Describes scaling activity, which is a long-running process that represents a change to your Auto Scaling group, such as changing its size or replacing an instance.',
)

export type Activity = typeof ActivitySchema.infer

export const ActivitiesSchema = type(ActivitySchema).array()

export type Activities = typeof ActivitiesSchema.infer

export const ActivitiesTypeSchema = type({
  Activities: type(ActivitiesSchema).and(
    type('unknown').describe(
      'The scaling activities. Activities are sorted by start time. Activities still in progress are described first.',
    ),
  ),
  'NextToken?': type(XmlStringSchema).and(
    type('unknown').describe(
      'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
    ),
  ),
})

export type ActivitiesType = typeof ActivitiesTypeSchema.infer

export const ProcessTypeSchema = type({
  ProcessName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>One of the following processes:</p> <ul> <li> <p> <code>Launch</code> </p> </li> <li> <p> <code>Terminate</code> </p> </li> <li> <p> <code>AddToLoadBalancer</code> </p> </li> <li> <p> <code>AlarmNotification</code> </p> </li> <li> <p> <code>AZRebalance</code> </p> </li> <li> <p> <code>HealthCheck</code> </p> </li> <li> <p> <code>InstanceRefresh</code> </p> </li> <li> <p> <code>ReplaceUnhealthy</code> </p> </li> <li> <p> <code>ScheduledActions</code> </p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>Describes a process type.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-suspend-resume-processes.html#process-types">Scaling processes</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
)

export type ProcessType = typeof ProcessTypeSchema.infer

export const ProcessesSchema = type(ProcessTypeSchema).array()

export type Processes = typeof ProcessesSchema.infer

export const ProcessesTypeSchema = type({
  'Processes?': type(ProcessesSchema).and(
    type('unknown').describe('The names of the process types.'),
  ),
})

export type ProcessesType = typeof ProcessesTypeSchema.infer

export const ScheduledUpdateGroupActionSchema = type({
  'AutoScalingGroupName?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'ScheduledActionName?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the scheduled action.'),
  ),
  'ScheduledActionARN?': type(ResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the scheduled action.'),
  ),
  'Time?': type(TimestampTypeSchema).and(
    type('unknown').describe('This property is no longer used.'),
  ),
  'StartTime?': type(TimestampTypeSchema).and(
    type('unknown').describe(
      'The date and time in UTC for this action to start. For example, <code>"2019-06-01T00:00:00Z"</code>. ',
    ),
  ),
  'EndTime?': type(TimestampTypeSchema).and(
    type('unknown').describe(
      'The date and time in UTC for the recurring schedule to end. For example, <code>"2019-06-01T00:00:00Z"</code>. ',
    ),
  ),
  'Recurrence?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>The recurring schedule for the action, in Unix cron syntax format.</p> <p>When <code>StartTime</code> and <code>EndTime</code> are specified with <code>Recurrence</code>, they form the boundaries of when the recurring action starts and stops.</p>',
    ),
  ),
  'MinSize?': type(AutoScalingGroupMinSizeSchema).and(
    type('unknown').describe('The minimum size of the Auto Scaling group.'),
  ),
  'MaxSize?': type(AutoScalingGroupMaxSizeSchema).and(
    type('unknown').describe('The maximum size of the Auto Scaling group.'),
  ),
  'DesiredCapacity?': type(AutoScalingGroupDesiredCapacitySchema).and(
    type('unknown').describe(
      'The desired capacity is the initial capacity of the Auto Scaling group after the scheduled action runs and the capacity it attempts to maintain.',
    ),
  ),
  'TimeZone?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The time zone for the cron expression.'),
  ),
}).describe('Describes a scheduled scaling action.')

export type ScheduledUpdateGroupAction = typeof ScheduledUpdateGroupActionSchema.infer

export const ScheduledUpdateGroupActionsSchema = type(ScheduledUpdateGroupActionSchema).array()

export type ScheduledUpdateGroupActions = typeof ScheduledUpdateGroupActionsSchema.infer

export const ScheduledActionsTypeSchema = type({
  'ScheduledUpdateGroupActions?': type(ScheduledUpdateGroupActionsSchema).and(
    type('unknown').describe('The scheduled actions.'),
  ),
  'NextToken?': type(XmlStringSchema).and(
    type('unknown').describe(
      'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
    ),
  ),
})

export type ScheduledActionsType = typeof ScheduledActionsTypeSchema.infer

export const TagsTypeSchema = type({
  'Tags?': type(TagDescriptionListSchema).and(type('unknown').describe('One or more tags.')),
  'NextToken?': type(XmlStringSchema).and(
    type('unknown').describe(
      'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
    ),
  ),
})

export type TagsType = typeof TagsTypeSchema.infer

export const DescribeTerminationPolicyTypesAnswerSchema = type({
  'TerminationPolicyTypes?': type(TerminationPoliciesSchema).and(
    type('unknown').describe(
      'The termination policies supported by Amazon EC2 Auto Scaling: <code>OldestInstance</code>, <code>OldestLaunchConfiguration</code>, <code>NewestInstance</code>, <code>ClosestToNextInstanceHour</code>, <code>Default</code>, <code>OldestLaunchTemplate</code>, and <code>AllocationStrategy</code>.',
    ),
  ),
})

export type DescribeTerminationPolicyTypesAnswer =
  typeof DescribeTerminationPolicyTypesAnswerSchema.infer

export const TrafficSourceStateSchema = type({
  'TrafficSource?': type(XmlStringMaxLen511Schema).and(
    type('unknown').describe(
      'This is replaced by <code>Identifier</code>.TrafficSource has been replaced by Identifier',
    ),
  ),
  'State?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>Describes the current state of a traffic source.</p> <p>The state values are as follows:</p> <ul> <li> <p> <code>Adding</code> - The Auto Scaling instances are being registered with the load balancer or target group.</p> </li> <li> <p> <code>Added</code> - All Auto Scaling instances are registered with the load balancer or target group.</p> </li> <li> <p> <code>InService</code> - For an Elastic Load Balancing load balancer or target group, at least one Auto Scaling instance passed an <code>ELB</code> health check. For VPC Lattice, at least one Auto Scaling instance passed an <code>VPC_LATTICE</code> health check.</p> </li> <li> <p> <code>Removing</code> - The Auto Scaling instances are being deregistered from the load balancer or target group. If connection draining (deregistration delay) is enabled, Elastic Load Balancing or VPC Lattice waits for in-flight requests to complete before deregistering the instances.</p> </li> <li> <p> <code>Removed</code> - All Auto Scaling instances are deregistered from the load balancer or target group.</p> </li> </ul>',
    ),
  ),
  'Identifier?': type(XmlStringMaxLen511Schema).and(
    type('unknown').describe('The unique identifier of the traffic source.'),
  ),
  'Type?': type(XmlStringMaxLen511Schema).and(
    type('unknown').describe(
      '<p>Provides additional context for the value of <code>Identifier</code>.</p> <p>The following lists the valid values:</p> <ul> <li> <p> <code>elb</code> if <code>Identifier</code> is the name of a Classic Load Balancer.</p> </li> <li> <p> <code>elbv2</code> if <code>Identifier</code> is the ARN of an Application Load Balancer, Gateway Load Balancer, or Network Load Balancer target group.</p> </li> <li> <p> <code>vpc-lattice</code> if <code>Identifier</code> is the ARN of a VPC Lattice target group.</p> </li> </ul> <p>Required if the identifier is the name of a Classic Load Balancer.</p>',
    ),
  ),
}).describe('Describes the state of a traffic source.')

export type TrafficSourceState = typeof TrafficSourceStateSchema.infer

export const TrafficSourceStatesSchema = type(TrafficSourceStateSchema).array()

export type TrafficSourceStates = typeof TrafficSourceStatesSchema.infer

export const DescribeTrafficSourcesResponseSchema = type({
  'TrafficSources?': type(TrafficSourceStatesSchema).and(
    type('unknown').describe('Information about the traffic sources.'),
  ),
  'NextToken?': type(XmlStringSchema).and(
    type('unknown').describe(
      'This string indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
    ),
  ),
})

export type DescribeTrafficSourcesResponse = typeof DescribeTrafficSourcesResponseSchema.infer

export const DescribeWarmPoolAnswerSchema = type({
  'WarmPoolConfiguration?': type(WarmPoolConfigurationSchema).and(
    type('unknown').describe('The warm pool configuration details. '),
  ),
  'Instances?': type(InstancesSchema).and(
    type('unknown').describe('The instances that are currently in the warm pool.'),
  ),
  'NextToken?': type(XmlStringSchema).and(
    type('unknown').describe(
      'This string indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
    ),
  ),
})

export type DescribeWarmPoolAnswer = typeof DescribeWarmPoolAnswerSchema.infer

export const DetachInstancesAnswerSchema = type({
  'Activities?': type(ActivitiesSchema).and(
    type('unknown').describe(
      'The activities related to detaching the instances from the Auto Scaling group.',
    ),
  ),
})

export type DetachInstancesAnswer = typeof DetachInstancesAnswerSchema.infer

export const DetachLoadBalancerTargetGroupsResultTypeSchema = type({})

export type DetachLoadBalancerTargetGroupsResultType =
  typeof DetachLoadBalancerTargetGroupsResultTypeSchema.infer

export const DetachLoadBalancersResultTypeSchema = type({})

export type DetachLoadBalancersResultType = typeof DetachLoadBalancersResultTypeSchema.infer

export const DetachTrafficSourcesResultTypeSchema = type({})

export type DetachTrafficSourcesResultType = typeof DetachTrafficSourcesResultTypeSchema.infer

export const EnterStandbyAnswerSchema = type({
  'Activities?': type(ActivitiesSchema).and(
    type('unknown').describe(
      'The activities related to moving instances into <code>Standby</code> mode.',
    ),
  ),
})

export type EnterStandbyAnswer = typeof EnterStandbyAnswerSchema.infer

export const ExitStandbyAnswerSchema = type({
  'Activities?': type(ActivitiesSchema).and(
    type('unknown').describe(
      'The activities related to moving instances out of <code>Standby</code> mode.',
    ),
  ),
})

export type ExitStandbyAnswer = typeof ExitStandbyAnswerSchema.infer

export const PredictiveScalingForecastTimestampsSchema = type(TimestampTypeSchema).array()

export type PredictiveScalingForecastTimestamps =
  typeof PredictiveScalingForecastTimestampsSchema.infer

export const PredictiveScalingForecastValuesSchema = type(MetricScaleSchema).array()

export type PredictiveScalingForecastValues = typeof PredictiveScalingForecastValuesSchema.infer

export const LoadForecastSchema = type({
  Timestamps: type(PredictiveScalingForecastTimestampsSchema).and(
    type('unknown').describe('The timestamps for the data points, in UTC format.'),
  ),
  Values: type(PredictiveScalingForecastValuesSchema).and(
    type('unknown').describe('The values of the data points.'),
  ),
  MetricSpecification: type(PredictiveScalingMetricSpecificationSchema).and(
    type('unknown').describe('The metric specification for the load forecast.'),
  ),
}).describe(
  'A <code>GetPredictiveScalingForecast</code> call returns the load forecast for a predictive scaling policy. This structure includes the data points for that load forecast, along with the timestamps of those data points and the metric specification. ',
)

export type LoadForecast = typeof LoadForecastSchema.infer

export const LoadForecastsSchema = type(LoadForecastSchema).array()

export type LoadForecasts = typeof LoadForecastsSchema.infer

export const CapacityForecastSchema = type({
  Timestamps: type(PredictiveScalingForecastTimestampsSchema).and(
    type('unknown').describe('The timestamps for the data points, in UTC format.'),
  ),
  Values: type(PredictiveScalingForecastValuesSchema).and(
    type('unknown').describe('The values of the data points.'),
  ),
}).describe(
  'A <code>GetPredictiveScalingForecast</code> call returns the capacity forecast for a predictive scaling policy. This structure includes the data points for that capacity forecast, along with the timestamps of those data points. ',
)

export type CapacityForecast = typeof CapacityForecastSchema.infer

export const GetPredictiveScalingForecastAnswerSchema = type({
  LoadForecast: type(LoadForecastsSchema).and(type('unknown').describe('The load forecast.')),
  CapacityForecast: type(CapacityForecastSchema).and(
    type('unknown').describe('The capacity forecast.'),
  ),
  UpdateTime: type(TimestampTypeSchema).and(
    type('unknown').describe('The time the forecast was made.'),
  ),
})

export type GetPredictiveScalingForecastAnswer =
  typeof GetPredictiveScalingForecastAnswerSchema.infer

export const PutLifecycleHookAnswerSchema = type({})

export type PutLifecycleHookAnswer = typeof PutLifecycleHookAnswerSchema.infer

export const PolicyARNTypeSchema = type({
  'PolicyARN?': type(ResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the policy.'),
  ),
  'Alarms?': type(AlarmsSchema).and(
    type('unknown').describe(
      'The CloudWatch alarms created for the target tracking scaling policy.',
    ),
  ),
}).describe('Contains the output of PutScalingPolicy.')

export type PolicyARNType = typeof PolicyARNTypeSchema.infer

export const PutWarmPoolAnswerSchema = type({})

export type PutWarmPoolAnswer = typeof PutWarmPoolAnswerSchema.infer

export const RecordLifecycleActionHeartbeatAnswerSchema = type({})

export type RecordLifecycleActionHeartbeatAnswer =
  typeof RecordLifecycleActionHeartbeatAnswerSchema.infer

export const RollbackInstanceRefreshAnswerSchema = type({
  'InstanceRefreshId?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      'The instance refresh ID associated with the request. This is the unique ID assigned to the instance refresh when it was started.',
    ),
  ),
})

export type RollbackInstanceRefreshAnswer = typeof RollbackInstanceRefreshAnswerSchema.infer

export const IrreversibleInstanceRefreshFaultSchema = type('unknown')

export type IrreversibleInstanceRefreshFault = typeof IrreversibleInstanceRefreshFaultSchema.infer

export const SetInstanceProtectionAnswerSchema = type({})

export type SetInstanceProtectionAnswer = typeof SetInstanceProtectionAnswerSchema.infer

export const StartInstanceRefreshAnswerSchema = type({
  'InstanceRefreshId?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('A unique ID for tracking the progress of the instance refresh.'),
  ),
})

export type StartInstanceRefreshAnswer = typeof StartInstanceRefreshAnswerSchema.infer

export const InstanceRefreshInProgressFaultSchema = type('unknown')

export type InstanceRefreshInProgressFault = typeof InstanceRefreshInProgressFaultSchema.infer

export const ActivityTypeSchema = type({
  'Activity?': type(ActivitySchema).and(type('unknown').describe('A scaling activity.')),
})

export type ActivityType = typeof ActivityTypeSchema.infer

export const ActivityIdsSchema = type(XmlStringSchema).array()

export type ActivityIds = typeof ActivityIdsSchema.infer

export const InstanceIdsSchema = type(XmlStringMaxLen19Schema).array()

export type InstanceIds = typeof InstanceIdsSchema.infer

export const AttachInstancesQuerySchema = type({
  'InstanceIds?': type(InstanceIdsSchema).and(
    type('unknown').describe('The IDs of the instances. You can specify up to 20 instances.'),
  ),
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
})

export type AttachInstancesQuery = typeof AttachInstancesQuerySchema.infer

export const AttachLoadBalancerTargetGroupsTypeSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  TargetGroupARNs: type(TargetGroupARNsSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of the target groups. You can specify up to 10 target groups. To get the ARN of a target group, use the Elastic Load Balancing <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.',
    ),
  ),
})

export type AttachLoadBalancerTargetGroupsType =
  typeof AttachLoadBalancerTargetGroupsTypeSchema.infer

export const AttachLoadBalancersTypeSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  LoadBalancerNames: type(LoadBalancerNamesSchema).and(
    type('unknown').describe(
      'The names of the load balancers. You can specify up to 10 load balancers.',
    ),
  ),
})

export type AttachLoadBalancersType = typeof AttachLoadBalancersTypeSchema.infer

export const AttachTrafficSourcesTypeSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  TrafficSources: type(TrafficSourcesSchema).and(
    type('unknown').describe(
      'The unique identifiers of one or more traffic sources. You can specify up to 10 traffic sources.',
    ),
  ),
})

export type AttachTrafficSourcesType = typeof AttachTrafficSourcesTypeSchema.infer

export const AutoScalingGroupNamesSchema = type(XmlStringMaxLen255Schema).array()

export type AutoScalingGroupNames = typeof AutoScalingGroupNamesSchema.infer

export const MaxRecordsSchema = type('number.integer')

export type MaxRecords = typeof MaxRecordsSchema.infer

export const FiltersSchema = type(FilterSchema).array()

export type Filters = typeof FiltersSchema.infer

export const AutoScalingGroupNamesTypeSchema = type({
  'AutoScalingGroupNames?': type(AutoScalingGroupNamesSchema).and(
    type('unknown').describe(
      '<p>The names of the Auto Scaling groups. By default, you can only specify up to 50 names. You can optionally increase this limit using the <code>MaxRecords</code> property.</p> <p>If you omit this property, all Auto Scaling groups are described.</p>',
    ),
  ),
  'NextToken?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'MaxRecords?': type(MaxRecordsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
    ),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe('One or more filters to limit the results based on specific tags. '),
  ),
})

export type AutoScalingGroupNamesType = typeof AutoScalingGroupNamesTypeSchema.infer

export const ScheduledActionNamesSchema = type(XmlStringMaxLen255Schema).array()

export type ScheduledActionNames = typeof ScheduledActionNamesSchema.infer

export const BatchDeleteScheduledActionTypeSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  ScheduledActionNames: type(ScheduledActionNamesSchema).and(
    type('unknown').describe(
      'The names of the scheduled actions to delete. The maximum number allowed is 50. ',
    ),
  ),
})

export type BatchDeleteScheduledActionType = typeof BatchDeleteScheduledActionTypeSchema.infer

export const ScheduledUpdateGroupActionRequestsSchema = type(
  ScheduledUpdateGroupActionRequestSchema,
).array()

export type ScheduledUpdateGroupActionRequests =
  typeof ScheduledUpdateGroupActionRequestsSchema.infer

export const BatchPutScheduledUpdateGroupActionTypeSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  ScheduledUpdateGroupActions: type(ScheduledUpdateGroupActionRequestsSchema).and(
    type('unknown').describe('One or more scheduled actions. The maximum number allowed is 50.'),
  ),
})

export type BatchPutScheduledUpdateGroupActionType =
  typeof BatchPutScheduledUpdateGroupActionTypeSchema.infer

export const CancelInstanceRefreshTypeSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
})

export type CancelInstanceRefreshType = typeof CancelInstanceRefreshTypeSchema.infer

export const LifecycleActionTokenSchema = type('string').narrow(
  (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
)

export type LifecycleActionToken = typeof LifecycleActionTokenSchema.infer

export const CompleteLifecycleActionTypeSchema = type({
  LifecycleHookName: type(AsciiStringMaxLen255Schema).and(
    type('unknown').describe('The name of the lifecycle hook.'),
  ),
  AutoScalingGroupName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'LifecycleActionToken?': type(LifecycleActionTokenSchema).and(
    type('unknown').describe(
      'A universally unique identifier (UUID) that identifies a specific lifecycle action associated with an instance. Amazon EC2 Auto Scaling sends this token to the notification target you specified when you created the lifecycle hook.',
    ),
  ),
  LifecycleActionResult: type(LifecycleActionResultSchema).and(
    type('unknown').describe(
      'The action for the group to take. You can specify either <code>CONTINUE</code> or <code>ABANDON</code>.',
    ),
  ),
  'InstanceId?': type(XmlStringMaxLen19Schema).and(
    type('unknown').describe('The ID of the instance.'),
  ),
})

export type CompleteLifecycleActionType = typeof CompleteLifecycleActionTypeSchema.infer

export const LifecycleHookSpecificationsSchema = type(LifecycleHookSpecificationSchema).array()

export type LifecycleHookSpecifications = typeof LifecycleHookSpecificationsSchema.infer

export const TagsSchema = type(TagSchema).array()

export type Tags = typeof TagsSchema.infer

export const CreateAutoScalingGroupTypeSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>The name of the Auto Scaling group. This name must be unique per Region per account.</p> <p>The name can contain any ASCII character 33 to 126 including most punctuation characters, digits, and upper and lowercased letters.</p> <note> <p>You cannot use a colon (:) in the name.</p> </note>',
    ),
  ),
  'LaunchConfigurationName?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>The name of the launch configuration to use to launch instances. </p> <p>Conditional: You must specify either a launch template (<code>LaunchTemplate</code> or <code>MixedInstancesPolicy</code>) or a launch configuration (<code>LaunchConfigurationName</code> or <code>InstanceId</code>).</p>',
    ),
  ),
  'LaunchTemplate?': type(LaunchTemplateSpecificationSchema).and(
    type('unknown').describe(
      '<p>Information used to specify the launch template and version to use to launch instances. </p> <p>Conditional: You must specify either a launch template (<code>LaunchTemplate</code> or <code>MixedInstancesPolicy</code>) or a launch configuration (<code>LaunchConfigurationName</code> or <code>InstanceId</code>).</p> <note> <p>The launch template that is specified must be configured for use with an Auto Scaling group. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-template.html">Creating a launch template for an Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> </note>',
    ),
  ),
  'MixedInstancesPolicy?': type(MixedInstancesPolicySchema).and(
    type('unknown').describe(
      'The mixed instances policy. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
    ),
  ),
  'InstanceId?': type(XmlStringMaxLen19Schema).and(
    type('unknown').describe(
      'The ID of the instance used to base the launch configuration on. If specified, Amazon EC2 Auto Scaling uses the configuration values from the specified instance to create a new launch configuration. To get the instance ID, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeInstances.html">DescribeInstances</a> API operation. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-from-instance.html">Creating an Auto Scaling group using an EC2 instance</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
    ),
  ),
  MinSize: type(AutoScalingGroupMinSizeSchema).and(
    type('unknown').describe('The minimum size of the group.'),
  ),
  MaxSize: type(AutoScalingGroupMaxSizeSchema).and(
    type('unknown').describe(
      '<p>The maximum size of the group.</p> <note> <p>With a mixed instances policy that uses instance weighting, Amazon EC2 Auto Scaling may need to go above <code>MaxSize</code> to meet your capacity requirements. In this event, Amazon EC2 Auto Scaling will never go above <code>MaxSize</code> by more than your largest instance weight (weights that define how many units each instance contributes to the desired capacity of the group).</p> </note>',
    ),
  ),
  'DesiredCapacity?': type(AutoScalingGroupDesiredCapacitySchema).and(
    type('unknown').describe(
      'The desired capacity is the initial capacity of the Auto Scaling group at the time of its creation and the capacity it attempts to maintain. It can scale beyond this capacity if you configure auto scaling. This number must be greater than or equal to the minimum size of the group and less than or equal to the maximum size of the group. If you do not specify a desired capacity, the default is the minimum size of the group.',
    ),
  ),
  'DefaultCooldown?': type(CooldownSchema).and(
    type('unknown').describe(
      '<p> <i>Only needed if you use simple scaling policies.</i> </p> <p>The amount of time, in seconds, between one scaling activity ending and another one starting due to simple scaling policies. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/Cooldown.html">Scaling cooldowns for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Default: <code>300</code> seconds</p>',
    ),
  ),
  'AvailabilityZones?': type(AvailabilityZonesSchema).and(
    type('unknown').describe(
      'A list of Availability Zones where instances in the Auto Scaling group can be created. Used for launching into the default VPC subnet in each Availability Zone when not using the <code>VPCZoneIdentifier</code> property, or for attaching a network interface when an existing network interface ID is specified in a launch template.',
    ),
  ),
  'LoadBalancerNames?': type(LoadBalancerNamesSchema).and(
    type('unknown').describe(
      'A list of Classic Load Balancers associated with this Auto Scaling group. For Application Load Balancers, Network Load Balancers, and Gateway Load Balancers, specify the <code>TargetGroupARNs</code> property instead.',
    ),
  ),
  'TargetGroupARNs?': type(TargetGroupARNsSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARN) of the Elastic Load Balancing target groups to associate with the Auto Scaling group. Instances are registered as targets with the target groups. The target groups receive incoming traffic and route requests to one or more registered targets. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/autoscaling-load-balancer.html">Use Elastic Load Balancing to distribute traffic across the instances in your Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
    ),
  ),
  'HealthCheckType?': type(XmlStringMaxLen32Schema).and(
    type('unknown').describe(
      '<p>A comma-separated value string of one or more health check types.</p> <p>The valid values are <code>EC2</code>, <code>ELB</code>, and <code>VPC_LATTICE</code>. <code>EC2</code> is the default health check and cannot be disabled. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/healthcheck.html">Health checks for Auto Scaling instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Only specify <code>EC2</code> if you must clear a value that was previously set.</p>',
    ),
  ),
  'HealthCheckGracePeriod?': type(HealthCheckGracePeriodSchema).and(
    type('unknown').describe(
      '<p>The amount of time, in seconds, that Amazon EC2 Auto Scaling waits before checking the health status of an EC2 instance that has come into service and marking it unhealthy due to a failed health check. This is useful if your instances do not immediately pass their health checks after they enter the <code>InService</code> state. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-check-grace-period.html">Set the health check grace period for an Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Default: <code>0</code> seconds</p>',
    ),
  ),
  'PlacementGroup?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>The name of the placement group into which to launch your instances. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html">Placement groups</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <note> <p>A <i>cluster</i> placement group is a logical grouping of instances within a single Availability Zone. You cannot specify multiple Availability Zones and a cluster placement group. </p> </note>',
    ),
  ),
  'VPCZoneIdentifier?': type(XmlStringMaxLen2047Schema).and(
    type('unknown').describe(
      'A comma-separated list of subnet IDs for a virtual private cloud (VPC) where instances in the Auto Scaling group can be created. If you specify <code>VPCZoneIdentifier</code> with <code>AvailabilityZones</code>, the subnets that you specify must reside in those Availability Zones.',
    ),
  ),
  'TerminationPolicies?': type(TerminationPoliciesSchema).and(
    type('unknown').describe(
      '<p>A policy or a list of policies that are used to select the instance to terminate. These policies are executed in the order that you list them. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html">Work with Amazon EC2 Auto Scaling termination policies</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Valid values: <code>Default</code> | <code>AllocationStrategy</code> | <code>ClosestToNextInstanceHour</code> | <code>NewestInstance</code> | <code>OldestInstance</code> | <code>OldestLaunchConfiguration</code> | <code>OldestLaunchTemplate</code> | <code>arn:aws:lambda:region:account-id:function:my-function:my-alias</code> </p>',
    ),
  ),
  'NewInstancesProtectedFromScaleIn?': type(InstanceProtectedSchema).and(
    type('unknown').describe(
      'Indicates whether newly launched instances are protected from termination by Amazon EC2 Auto Scaling when scaling in. For more information about preventing instances from terminating on scale in, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-instance-protection.html">Using instance scale-in protection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
    ),
  ),
  'CapacityRebalance?': type(CapacityRebalanceEnabledSchema).and(
    type('unknown').describe(
      'Indicates whether Capacity Rebalancing is enabled. Otherwise, Capacity Rebalancing is disabled. When you turn on Capacity Rebalancing, Amazon EC2 Auto Scaling attempts to launch a Spot Instance whenever Amazon EC2 notifies that a Spot Instance is at an elevated risk of interruption. After launching a new instance, it then terminates an old instance. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-capacity-rebalancing.html">Use Capacity Rebalancing to handle Amazon EC2 Spot Interruptions</a> in the in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
    ),
  ),
  'LifecycleHookSpecificationList?': type(LifecycleHookSpecificationsSchema).and(
    type('unknown').describe(
      'One or more lifecycle hooks to add to the Auto Scaling group before instances are launched.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'One or more tags. You can tag your Auto Scaling group and propagate the tags to the Amazon EC2 instances it launches. Tags are not propagated to Amazon EBS volumes. To add tags to Amazon EBS volumes, specify the tags in a launch template but use caution. If the launch template specifies an instance tag with a key that is also specified for the Auto Scaling group, Amazon EC2 Auto Scaling overrides the value of that instance tag with the value specified by the Auto Scaling group. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-tagging.html">Tag Auto Scaling groups and instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
    ),
  ),
  'ServiceLinkedRoleARN?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the service-linked role that the Auto Scaling group uses to call other Amazon Web Services service on your behalf. By default, Amazon EC2 Auto Scaling uses a service-linked role named <code>AWSServiceRoleForAutoScaling</code>, which it creates if it does not exist. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/autoscaling-service-linked-role.html">Service-linked roles</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
    ),
  ),
  'MaxInstanceLifetime?': type(MaxInstanceLifetimeSchema).and(
    type('unknown').describe(
      'The maximum amount of time, in seconds, that an instance can be in service. The default is null. If specified, the value must be either 0 or a number equal to or greater than 86,400 seconds (1 day). For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-max-instance-lifetime.html">Replacing Auto Scaling instances based on maximum instance lifetime</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
    ),
  ),
  'Context?': type(ContextSchema).and(type('unknown').describe('Reserved.')),
  'DesiredCapacityType?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>The unit of measurement for the value specified for desired capacity. Amazon EC2 Auto Scaling supports <code>DesiredCapacityType</code> for attribute-based instance type selection only. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-instance-type-requirements.html">Creating an Auto Scaling group using attribute-based instance type selection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>By default, Amazon EC2 Auto Scaling specifies <code>units</code>, which translates into number of instances.</p> <p>Valid values: <code>units</code> | <code>vcpu</code> | <code>memory-mib</code> </p>',
    ),
  ),
  'DefaultInstanceWarmup?': type(DefaultInstanceWarmupSchema).and(
    type('unknown').describe(
      '<p>The amount of time, in seconds, until a new instance is considered to have finished initializing and resource consumption to become stable after it enters the <code>InService</code> state. </p> <p>During an instance refresh, Amazon EC2 Auto Scaling waits for the warm-up period after it replaces an instance before it moves on to replacing the next instance. Amazon EC2 Auto Scaling also waits for the warm-up period before aggregating the metrics for new instances with existing instances in the Amazon CloudWatch metrics that are used for scaling, resulting in more reliable usage data. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-default-instance-warmup.html">Set the default instance warmup for an Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <important> <p>To manage various warm-up settings at the group level, we recommend that you set the default instance warmup, <i>even if it is set to 0 seconds</i>. To remove a value that you previously set, include the property but specify <code>-1</code> for the value. However, we strongly recommend keeping the default instance warmup enabled by specifying a value of <code>0</code> or other nominal value.</p> </important> <p>Default: None </p>',
    ),
  ),
  'TrafficSources?': type(TrafficSourcesSchema).and(
    type('unknown').describe(
      'The list of traffic sources to attach to this Auto Scaling group. You can use any of the following as traffic sources for an Auto Scaling group: Classic Load Balancer, Application Load Balancer, Gateway Load Balancer, Network Load Balancer, and VPC Lattice.',
    ),
  ),
})

export type CreateAutoScalingGroupType = typeof CreateAutoScalingGroupTypeSchema.infer

export const CreateLaunchConfigurationTypeSchema = type({
  LaunchConfigurationName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      'The name of the launch configuration. This name must be unique per Region per account.',
    ),
  ),
  'ImageId?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>The ID of the Amazon Machine Image (AMI) that was assigned during registration. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/finding-an-ami.html">Finding a Linux AMI</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>If you specify <code>InstanceId</code>, an <code>ImageId</code> is not required.</p>',
    ),
  ),
  'KeyName?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      'The name of the key pair. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">Amazon EC2 key pairs and Linux instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
    ),
  ),
  'SecurityGroups?': type(SecurityGroupsSchema).and(
    type('unknown').describe(
      'A list that contains the security group IDs to assign to the instances in the Auto Scaling group. For more information, see <a href="https://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/VPC_SecurityGroups.html">Control traffic to resources using security groups</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
    ),
  ),
  'ClassicLinkVPCId?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('Available for backward compatibility.'),
  ),
  'ClassicLinkVPCSecurityGroups?': type(ClassicLinkVPCSecurityGroupsSchema).and(
    type('unknown').describe('Available for backward compatibility.'),
  ),
  'UserData?': type(XmlStringUserDataSchema).and(
    type('unknown').describe(
      'The user data to make available to the launched EC2 instances. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html">Instance metadata and user data</a> (Linux) and <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-instance-metadata.html">Instance metadata and user data</a> (Windows). If you are using a command line tool, base64-encoding is performed for you, and you can load the text from a file. Otherwise, you must provide base64-encoded text. User data is limited to 16 KB.',
    ),
  ),
  'InstanceId?': type(XmlStringMaxLen19Schema).and(
    type('unknown').describe(
      '<p>The ID of the instance to use to create the launch configuration. The new launch configuration derives attributes from the instance, except for the block device mapping.</p> <p>To create a launch configuration with a block device mapping or override any other instance attributes, specify them as part of the same request.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-lc-with-instanceID.html">Creating a launch configuration using an EC2 instance</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    ),
  ),
  'InstanceType?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>Specifies the instance type of the EC2 instance. For information about available instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#AvailableInstanceTypes">Available instance types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>If you specify <code>InstanceId</code>, an <code>InstanceType</code> is not required.</p>',
    ),
  ),
  'KernelId?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>The ID of the kernel associated with the AMI.</p> <note> <p>We recommend that you use PV-GRUB instead of kernels and RAM disks. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/UserProvidedKernels.html">User provided kernels</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
    ),
  ),
  'RamdiskId?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>The ID of the RAM disk to select.</p> <note> <p>We recommend that you use PV-GRUB instead of kernels and RAM disks. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/UserProvidedKernels.html">User provided kernels</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
    ),
  ),
  'BlockDeviceMappings?': type(BlockDeviceMappingsSchema).and(
    type('unknown').describe(
      'The block device mapping entries that define the block devices to attach to the instances at launch. By default, the block devices specified in the block device mapping for the AMI are used. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/block-device-mapping-concepts.html">Block device mappings</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
    ),
  ),
  'InstanceMonitoring?': type(InstanceMonitoringSchema).and(
    type('unknown').describe(
      '<p>Controls whether instances in this group are launched with detailed (<code>true</code>) or basic (<code>false</code>) monitoring.</p> <p>The default value is <code>true</code> (enabled).</p> <important> <p>When detailed monitoring is enabled, Amazon CloudWatch generates metrics every minute and your account is charged a fee. When you disable detailed monitoring, CloudWatch generates metrics every 5 minutes. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/latest/userguide/enable-as-instance-metrics.html">Configure Monitoring for Auto Scaling Instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> </important>',
    ),
  ),
  'SpotPrice?': type(SpotPriceSchema).and(
    type('unknown').describe(
      '<p>The maximum hourly price to be paid for any Spot Instance launched to fulfill the request. Spot Instances are launched when the price you specify exceeds the current Spot price. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/launch-template-spot-instances.html">Request Spot Instances for fault-tolerant and flexible applications</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Valid Range: Minimum value of 0.001</p> <note> <p>When you change your maximum price by creating a new launch configuration, running instances will continue to run as long as the maximum price for those running instances is higher than the current Spot price.</p> </note>',
    ),
  ),
  'IamInstanceProfile?': type(XmlStringMaxLen1600Schema).and(
    type('unknown').describe(
      'The name or the Amazon Resource Name (ARN) of the instance profile associated with the IAM role for the instance. The instance profile contains the IAM role. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/us-iam-role.html">IAM role for applications that run on Amazon EC2 instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
    ),
  ),
  'EbsOptimized?': type(EbsOptimizedSchema).and(
    type('unknown').describe(
      '<p>Specifies whether the launch configuration is optimized for EBS I/O (<code>true</code>) or not (<code>false</code>). The optimization provides dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal I/O performance. This optimization is not available with all instance types. Additional fees are incurred when you enable EBS optimization for an instance type that is not EBS-optimized by default. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSOptimized.html">Amazon EBS-optimized instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>The default value is <code>false</code>.</p>',
    ),
  ),
  'AssociatePublicIpAddress?': type(AssociatePublicIpAddressSchema).and(
    type('unknown').describe(
      '<p>Specifies whether to assign a public IPv4 address to the group\'s instances. If the instance is launched into a default subnet, the default is to assign a public IPv4 address, unless you disabled the option to assign a public IPv4 address on the subnet. If the instance is launched into a nondefault subnet, the default is not to assign a public IPv4 address, unless you enabled the option to assign a public IPv4 address on the subnet.</p> <p>If you specify <code>true</code>, each instance in the Auto Scaling group receives a unique public IPv4 address. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-in-vpc.html">Launching Auto Scaling instances in a VPC</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>If you specify this property, you must specify at least one subnet for <code>VPCZoneIdentifier</code> when you create your group.</p>',
    ),
  ),
  'PlacementTenancy?': type(XmlStringMaxLen64Schema).and(
    type('unknown').describe(
      '<p>The tenancy of the instance, either <code>default</code> or <code>dedicated</code>. An instance with <code>dedicated</code> tenancy runs on isolated, single-tenant hardware and can only be launched into a VPC. To launch dedicated instances into a shared tenancy VPC (a VPC with the instance placement tenancy attribute set to <code>default</code>), you must set the value of this property to <code>dedicated</code>. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/auto-scaling-dedicated-instances.html">Configuring instance tenancy with Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>If you specify <code>PlacementTenancy</code>, you must specify at least one subnet for <code>VPCZoneIdentifier</code> when you create your group.</p> <p>Valid values: <code>default</code> | <code>dedicated</code> </p>',
    ),
  ),
  'MetadataOptions?': type(InstanceMetadataOptionsSchema).and(
    type('unknown').describe(
      'The metadata options for the instances. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-config.html#launch-configurations-imds">Configuring the Instance Metadata Options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
    ),
  ),
})

export type CreateLaunchConfigurationType = typeof CreateLaunchConfigurationTypeSchema.infer

export const CreateOrUpdateTagsTypeSchema = type({
  Tags: type(TagsSchema).and(type('unknown').describe('One or more tags.')),
})

export type CreateOrUpdateTagsType = typeof CreateOrUpdateTagsTypeSchema.infer

export const ForceDeleteSchema = type('boolean')

export type ForceDelete = typeof ForceDeleteSchema.infer

export const DeleteAutoScalingGroupTypeSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'ForceDelete?': type(ForceDeleteSchema).and(
    type('unknown').describe(
      'Specifies that the group is to be deleted along with all instances associated with the group, without waiting for all instances to be terminated. This action also deletes any outstanding lifecycle actions associated with the group.',
    ),
  ),
})

export type DeleteAutoScalingGroupType = typeof DeleteAutoScalingGroupTypeSchema.infer

export const DeleteLifecycleHookTypeSchema = type({
  LifecycleHookName: type(AsciiStringMaxLen255Schema).and(
    type('unknown').describe('The name of the lifecycle hook.'),
  ),
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
})

export type DeleteLifecycleHookType = typeof DeleteLifecycleHookTypeSchema.infer

export const DeleteNotificationConfigurationTypeSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  TopicARN: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Amazon SNS topic.'),
  ),
})

export type DeleteNotificationConfigurationType =
  typeof DeleteNotificationConfigurationTypeSchema.infer

export const DeletePolicyTypeSchema = type({
  'AutoScalingGroupName?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  PolicyName: type(ResourceNameSchema).and(
    type('unknown').describe('The name or Amazon Resource Name (ARN) of the policy.'),
  ),
})

export type DeletePolicyType = typeof DeletePolicyTypeSchema.infer

export const DeleteScheduledActionTypeSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  ScheduledActionName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the action to delete.'),
  ),
})

export type DeleteScheduledActionType = typeof DeleteScheduledActionTypeSchema.infer

export const DeleteTagsTypeSchema = type({
  Tags: type(TagsSchema).and(type('unknown').describe('One or more tags.')),
})

export type DeleteTagsType = typeof DeleteTagsTypeSchema.infer

export const DeleteWarmPoolTypeSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'ForceDelete?': type(ForceDeleteSchema).and(
    type('unknown').describe(
      'Specifies that the warm pool is to be deleted along with all of its associated instances, without waiting for all instances to be terminated. This parameter also deletes any outstanding lifecycle actions associated with the warm pool instances.',
    ),
  ),
})

export type DeleteWarmPoolType = typeof DeleteWarmPoolTypeSchema.infer

export const DescribeAutoScalingInstancesTypeSchema = type({
  'InstanceIds?': type(InstanceIdsSchema).and(
    type('unknown').describe(
      '<p>The IDs of the instances. If you omit this property, all Auto Scaling instances are described. If you specify an ID that does not exist, it is ignored with no error.</p> <p>Array Members: Maximum number of 50 items.</p>',
    ),
  ),
  'MaxRecords?': type(MaxRecordsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>50</code>.',
    ),
  ),
  'NextToken?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type DescribeAutoScalingInstancesType = typeof DescribeAutoScalingInstancesTypeSchema.infer

export const InstanceRefreshIdsSchema = type(XmlStringMaxLen255Schema).array()

export type InstanceRefreshIds = typeof InstanceRefreshIdsSchema.infer

export const DescribeInstanceRefreshesTypeSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'InstanceRefreshIds?': type(InstanceRefreshIdsSchema).and(
    type('unknown').describe('One or more instance refresh IDs.'),
  ),
  'NextToken?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'MaxRecords?': type(MaxRecordsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
    ),
  ),
})

export type DescribeInstanceRefreshesType = typeof DescribeInstanceRefreshesTypeSchema.infer

export const LifecycleHookNamesSchema = type(type(AsciiStringMaxLen255Schema).array()).and(
  type('unknown[] <= 50'),
)

export type LifecycleHookNames = typeof LifecycleHookNamesSchema.infer

export const DescribeLifecycleHooksTypeSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'LifecycleHookNames?': type(LifecycleHookNamesSchema).and(
    type('unknown').describe(
      'The names of one or more lifecycle hooks. If you omit this property, all lifecycle hooks are described.',
    ),
  ),
})

export type DescribeLifecycleHooksType = typeof DescribeLifecycleHooksTypeSchema.infer

export const DescribeLoadBalancerTargetGroupsRequestSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'NextToken?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'MaxRecords?': type(MaxRecordsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return with this call. The default value is <code>100</code> and the maximum value is <code>100</code>.',
    ),
  ),
})

export type DescribeLoadBalancerTargetGroupsRequest =
  typeof DescribeLoadBalancerTargetGroupsRequestSchema.infer

export const DescribeLoadBalancersRequestSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'NextToken?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'MaxRecords?': type(MaxRecordsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return with this call. The default value is <code>100</code> and the maximum value is <code>100</code>.',
    ),
  ),
})

export type DescribeLoadBalancersRequest = typeof DescribeLoadBalancersRequestSchema.infer

export const DescribeNotificationConfigurationsTypeSchema = type({
  'AutoScalingGroupNames?': type(AutoScalingGroupNamesSchema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'NextToken?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'MaxRecords?': type(MaxRecordsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
    ),
  ),
})

export type DescribeNotificationConfigurationsType =
  typeof DescribeNotificationConfigurationsTypeSchema.infer

export const PolicyNamesSchema = type(ResourceNameSchema).array()

export type PolicyNames = typeof PolicyNamesSchema.infer

export const PolicyTypesSchema = type(XmlStringMaxLen64Schema).array()

export type PolicyTypes = typeof PolicyTypesSchema.infer

export const DescribePoliciesTypeSchema = type({
  'AutoScalingGroupName?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'PolicyNames?': type(PolicyNamesSchema).and(
    type('unknown').describe(
      '<p>The names of one or more policies. If you omit this property, all policies are described. If a group name is provided, the results are limited to that group. If you specify an unknown policy name, it is ignored with no error.</p> <p>Array Members: Maximum number of 50 items.</p>',
    ),
  ),
  'PolicyTypes?': type(PolicyTypesSchema).and(
    type('unknown').describe(
      'One or more policy types. The valid values are <code>SimpleScaling</code>, <code>StepScaling</code>, <code>TargetTrackingScaling</code>, and <code>PredictiveScaling</code>.',
    ),
  ),
  'NextToken?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'MaxRecords?': type(MaxRecordsSchema).and(
    type('unknown').describe(
      'The maximum number of items to be returned with each call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
    ),
  ),
})

export type DescribePoliciesType = typeof DescribePoliciesTypeSchema.infer

export const IncludeDeletedGroupsSchema = type('boolean')

export type IncludeDeletedGroups = typeof IncludeDeletedGroupsSchema.infer

export const DescribeScalingActivitiesTypeSchema = type({
  'ActivityIds?': type(ActivityIdsSchema).and(
    type('unknown').describe(
      '<p>The activity IDs of the desired scaling activities. If you omit this property, all activities for the past six weeks are described. If unknown activities are requested, they are ignored with no error. If you specify an Auto Scaling group, the results are limited to that group.</p> <p>Array Members: Maximum number of 50 IDs.</p>',
    ),
  ),
  'AutoScalingGroupName?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'IncludeDeletedGroups?': type(IncludeDeletedGroupsSchema).and(
    type('unknown').describe(
      'Indicates whether to include scaling activity from deleted Auto Scaling groups.',
    ),
  ),
  'MaxRecords?': type(MaxRecordsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return with this call. The default value is <code>100</code> and the maximum value is <code>100</code>.',
    ),
  ),
  'NextToken?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
})

export type DescribeScalingActivitiesType = typeof DescribeScalingActivitiesTypeSchema.infer

export const DescribeScheduledActionsTypeSchema = type({
  'AutoScalingGroupName?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'ScheduledActionNames?': type(ScheduledActionNamesSchema).and(
    type('unknown').describe(
      '<p>The names of one or more scheduled actions. If you omit this property, all scheduled actions are described. If you specify an unknown scheduled action, it is ignored with no error.</p> <p>Array Members: Maximum number of 50 actions.</p>',
    ),
  ),
  'StartTime?': type(TimestampTypeSchema).and(
    type('unknown').describe(
      'The earliest scheduled start time to return. If scheduled action names are provided, this property is ignored.',
    ),
  ),
  'EndTime?': type(TimestampTypeSchema).and(
    type('unknown').describe(
      'The latest scheduled start time to return. If scheduled action names are provided, this property is ignored.',
    ),
  ),
  'NextToken?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'MaxRecords?': type(MaxRecordsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
    ),
  ),
})

export type DescribeScheduledActionsType = typeof DescribeScheduledActionsTypeSchema.infer

export const DescribeTagsTypeSchema = type({
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe(
      'One or more filters to scope the tags to return. The maximum number of filters per filter type (for example, <code>auto-scaling-group</code>) is 1000.',
    ),
  ),
  'NextToken?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'MaxRecords?': type(MaxRecordsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
    ),
  ),
})

export type DescribeTagsType = typeof DescribeTagsTypeSchema.infer

export const DescribeTrafficSourcesRequestSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'TrafficSourceType?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>The traffic source type that you want to describe.</p> <p>The following lists the valid values:</p> <ul> <li> <p> <code>elb</code> if the traffic source is a Classic Load Balancer.</p> </li> <li> <p> <code>elbv2</code> if the traffic source is a Application Load Balancer, Gateway Load Balancer, or Network Load Balancer.</p> </li> <li> <p> <code>vpc-lattice</code> if the traffic source is VPC Lattice.</p> </li> </ul>',
    ),
  ),
  'NextToken?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'MaxRecords?': type(MaxRecordsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return with this call. The maximum value is <code>50</code>.',
    ),
  ),
})

export type DescribeTrafficSourcesRequest = typeof DescribeTrafficSourcesRequestSchema.infer

export const DescribeWarmPoolTypeSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'MaxRecords?': type(MaxRecordsSchema).and(
    type('unknown').describe(
      'The maximum number of instances to return with this call. The maximum value is <code>50</code>.',
    ),
  ),
  'NextToken?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The token for the next set of instances to return. (You received this token from a previous call.)',
    ),
  ),
})

export type DescribeWarmPoolType = typeof DescribeWarmPoolTypeSchema.infer

export const ShouldDecrementDesiredCapacitySchema = type('boolean')

export type ShouldDecrementDesiredCapacity = typeof ShouldDecrementDesiredCapacitySchema.infer

export const DetachInstancesQuerySchema = type({
  'InstanceIds?': type(InstanceIdsSchema).and(
    type('unknown').describe('The IDs of the instances. You can specify up to 20 instances.'),
  ),
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  ShouldDecrementDesiredCapacity: type(ShouldDecrementDesiredCapacitySchema).and(
    type('unknown').describe(
      'Indicates whether the Auto Scaling group decrements the desired capacity value by the number of instances detached.',
    ),
  ),
})

export type DetachInstancesQuery = typeof DetachInstancesQuerySchema.infer

export const DetachLoadBalancerTargetGroupsTypeSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  TargetGroupARNs: type(TargetGroupARNsSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARN) of the target groups. You can specify up to 10 target groups.',
    ),
  ),
})

export type DetachLoadBalancerTargetGroupsType =
  typeof DetachLoadBalancerTargetGroupsTypeSchema.infer

export const DetachLoadBalancersTypeSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  LoadBalancerNames: type(LoadBalancerNamesSchema).and(
    type('unknown').describe(
      'The names of the load balancers. You can specify up to 10 load balancers.',
    ),
  ),
})

export type DetachLoadBalancersType = typeof DetachLoadBalancersTypeSchema.infer

export const DetachTrafficSourcesTypeSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  TrafficSources: type(TrafficSourcesSchema).and(
    type('unknown').describe(
      'The unique identifiers of one or more traffic sources. You can specify up to 10 traffic sources.',
    ),
  ),
})

export type DetachTrafficSourcesType = typeof DetachTrafficSourcesTypeSchema.infer

export const MetricsSchema = type(XmlStringMaxLen255Schema).array()

export type Metrics = typeof MetricsSchema.infer

export const DisableMetricsCollectionQuerySchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'Metrics?': type(MetricsSchema).and(
    type('unknown').describe(
      '<p>Identifies the metrics to disable.</p> <p>You can specify one or more of the following metrics:</p> <ul> <li> <p> <code>GroupMinSize</code> </p> </li> <li> <p> <code>GroupMaxSize</code> </p> </li> <li> <p> <code>GroupDesiredCapacity</code> </p> </li> <li> <p> <code>GroupInServiceInstances</code> </p> </li> <li> <p> <code>GroupPendingInstances</code> </p> </li> <li> <p> <code>GroupStandbyInstances</code> </p> </li> <li> <p> <code>GroupTerminatingInstances</code> </p> </li> <li> <p> <code>GroupTotalInstances</code> </p> </li> <li> <p> <code>GroupInServiceCapacity</code> </p> </li> <li> <p> <code>GroupPendingCapacity</code> </p> </li> <li> <p> <code>GroupStandbyCapacity</code> </p> </li> <li> <p> <code>GroupTerminatingCapacity</code> </p> </li> <li> <p> <code>GroupTotalCapacity</code> </p> </li> <li> <p> <code>WarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>WarmPoolWarmedCapacity</code> </p> </li> <li> <p> <code>WarmPoolPendingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTerminatingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTotalCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolTotalCapacity</code> </p> </li> </ul> <p>If you omit this property, all metrics are disabled.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-cloudwatch-monitoring.html#as-group-metrics">Auto Scaling group metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    ),
  ),
})

export type DisableMetricsCollectionQuery = typeof DisableMetricsCollectionQuerySchema.infer

export const EnableMetricsCollectionQuerySchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'Metrics?': type(MetricsSchema).and(
    type('unknown').describe(
      '<p>Identifies the metrics to enable.</p> <p>You can specify one or more of the following metrics:</p> <ul> <li> <p> <code>GroupMinSize</code> </p> </li> <li> <p> <code>GroupMaxSize</code> </p> </li> <li> <p> <code>GroupDesiredCapacity</code> </p> </li> <li> <p> <code>GroupInServiceInstances</code> </p> </li> <li> <p> <code>GroupPendingInstances</code> </p> </li> <li> <p> <code>GroupStandbyInstances</code> </p> </li> <li> <p> <code>GroupTerminatingInstances</code> </p> </li> <li> <p> <code>GroupTotalInstances</code> </p> </li> <li> <p> <code>GroupInServiceCapacity</code> </p> </li> <li> <p> <code>GroupPendingCapacity</code> </p> </li> <li> <p> <code>GroupStandbyCapacity</code> </p> </li> <li> <p> <code>GroupTerminatingCapacity</code> </p> </li> <li> <p> <code>GroupTotalCapacity</code> </p> </li> <li> <p> <code>WarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>WarmPoolWarmedCapacity</code> </p> </li> <li> <p> <code>WarmPoolPendingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTerminatingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTotalCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolTotalCapacity</code> </p> </li> </ul> <p>If you specify <code>Granularity</code> and don\'t specify any metrics, all metrics are enabled.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-cloudwatch-monitoring.html#as-group-metrics">Auto Scaling group metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    ),
  ),
  Granularity: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      'The frequency at which Amazon EC2 Auto Scaling sends aggregated data to CloudWatch. The only valid value is <code>1Minute</code>.',
    ),
  ),
})

export type EnableMetricsCollectionQuery = typeof EnableMetricsCollectionQuerySchema.infer

export const EnterStandbyQuerySchema = type({
  'InstanceIds?': type(InstanceIdsSchema).and(
    type('unknown').describe('The IDs of the instances. You can specify up to 20 instances.'),
  ),
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  ShouldDecrementDesiredCapacity: type(ShouldDecrementDesiredCapacitySchema).and(
    type('unknown').describe(
      'Indicates whether to decrement the desired capacity of the Auto Scaling group by the number of instances moved to <code>Standby</code> mode.',
    ),
  ),
})

export type EnterStandbyQuery = typeof EnterStandbyQuerySchema.infer

export const HonorCooldownSchema = type('boolean')

export type HonorCooldown = typeof HonorCooldownSchema.infer

export const ExecutePolicyTypeSchema = type({
  'AutoScalingGroupName?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  PolicyName: type(ResourceNameSchema).and(
    type('unknown').describe('The name or ARN of the policy.'),
  ),
  'HonorCooldown?': type(HonorCooldownSchema).and(
    type('unknown').describe(
      '<p>Indicates whether Amazon EC2 Auto Scaling waits for the cooldown period to complete before executing the policy.</p> <p>Valid only if the policy type is <code>SimpleScaling</code>. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/Cooldown.html">Scaling cooldowns for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    ),
  ),
  'MetricValue?': type(MetricScaleSchema).and(
    type('unknown').describe(
      "<p>The metric value to compare to <code>BreachThreshold</code>. This enables you to execute a policy of type <code>StepScaling</code> and determine which step adjustment to use. For example, if the breach threshold is 50 and you want to use a step adjustment with a lower bound of 0 and an upper bound of 10, you can set the metric value to 59.</p> <p>If you specify a metric value that doesn't correspond to a step adjustment for the policy, the call returns an error.</p> <p>Required if the policy type is <code>StepScaling</code> and not supported otherwise.</p>",
    ),
  ),
  'BreachThreshold?': type(MetricScaleSchema).and(
    type('unknown').describe(
      '<p>The breach threshold for the alarm.</p> <p>Required if the policy type is <code>StepScaling</code> and not supported otherwise.</p>',
    ),
  ),
})

export type ExecutePolicyType = typeof ExecutePolicyTypeSchema.infer

export const ExitStandbyQuerySchema = type({
  'InstanceIds?': type(InstanceIdsSchema).and(
    type('unknown').describe('The IDs of the instances. You can specify up to 20 instances.'),
  ),
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
})

export type ExitStandbyQuery = typeof ExitStandbyQuerySchema.infer

export const GetPredictiveScalingForecastTypeSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  PolicyName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the policy.'),
  ),
  StartTime: type(TimestampTypeSchema).and(
    type('unknown').describe(
      'The inclusive start time of the time range for the forecast data to get. At most, the date and time can be one year before the current date and time.',
    ),
  ),
  EndTime: type(TimestampTypeSchema).and(
    type('unknown').describe(
      '<p>The exclusive end time of the time range for the forecast data to get. The maximum time duration between the start and end time is 30 days. </p> <p>Although this parameter can accept a date and time that is more than two days in the future, the availability of forecast data has limits. Amazon EC2 Auto Scaling only issues forecasts for periods of two days in advance.</p>',
    ),
  ),
})

export type GetPredictiveScalingForecastType = typeof GetPredictiveScalingForecastTypeSchema.infer

export const LaunchConfigurationNameTypeSchema = type({
  LaunchConfigurationName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the launch configuration.'),
  ),
})

export type LaunchConfigurationNameType = typeof LaunchConfigurationNameTypeSchema.infer

export const LaunchConfigurationNamesSchema = type(XmlStringMaxLen255Schema).array()

export type LaunchConfigurationNames = typeof LaunchConfigurationNamesSchema.infer

export const LaunchConfigurationNamesTypeSchema = type({
  'LaunchConfigurationNames?': type(LaunchConfigurationNamesSchema).and(
    type('unknown').describe(
      '<p>The launch configuration names. If you omit this property, all launch configurations are described.</p> <p>Array Members: Maximum number of 50 items.</p>',
    ),
  ),
  'NextToken?': type(XmlStringSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'MaxRecords?': type(MaxRecordsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
    ),
  ),
})

export type LaunchConfigurationNamesType = typeof LaunchConfigurationNamesTypeSchema.infer

export const ProcessNamesSchema = type(XmlStringMaxLen255Schema).array()

export type ProcessNames = typeof ProcessNamesSchema.infer

export const ProtectedFromScaleInSchema = type('boolean')

export type ProtectedFromScaleIn = typeof ProtectedFromScaleInSchema.infer

export const PutLifecycleHookTypeSchema = type({
  LifecycleHookName: type(AsciiStringMaxLen255Schema).and(
    type('unknown').describe('The name of the lifecycle hook.'),
  ),
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'LifecycleTransition?': type(LifecycleTransitionSchema).and(
    type('unknown').describe(
      '<p>The lifecycle transition. For Auto Scaling groups, there are two major lifecycle transitions.</p> <ul> <li> <p>To create a lifecycle hook for scale-out events, specify <code>autoscaling:EC2_INSTANCE_LAUNCHING</code>.</p> </li> <li> <p>To create a lifecycle hook for scale-in events, specify <code>autoscaling:EC2_INSTANCE_TERMINATING</code>.</p> </li> </ul> <p>Required for new lifecycle hooks, but optional when updating existing hooks.</p>',
    ),
  ),
  'RoleARN?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>The ARN of the IAM role that allows the Auto Scaling group to publish to the specified notification target.</p> <p>Valid only if the notification target is an Amazon SNS topic or an Amazon SQS queue. Required for new lifecycle hooks, but optional when updating existing hooks.</p>',
    ),
  ),
  'NotificationTargetARN?': type(NotificationTargetResourceNameSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the notification target that Amazon EC2 Auto Scaling uses to notify you when an instance is in a wait state for the lifecycle hook. You can specify either an Amazon SNS topic or an Amazon SQS queue.</p> <p>If you specify an empty string, this overrides the current ARN.</p> <p>This operation uses the JSON format when sending notifications to an Amazon SQS queue, and an email key-value pair format when sending notifications to an Amazon SNS topic.</p> <p>When you specify a notification target, Amazon EC2 Auto Scaling sends it a test message. Test messages contain the following additional key-value pair: <code>"Event": "autoscaling:TEST_NOTIFICATION"</code>.</p>',
    ),
  ),
  'NotificationMetadata?': type(XmlStringMaxLen1023Schema).and(
    type('unknown').describe(
      'Additional information that you want to include any time Amazon EC2 Auto Scaling sends a message to the notification target.',
    ),
  ),
  'HeartbeatTimeout?': type(HeartbeatTimeoutSchema).and(
    type('unknown').describe(
      'The maximum time, in seconds, that can elapse before the lifecycle hook times out. The range is from <code>30</code> to <code>7200</code> seconds. The default value is <code>3600</code> seconds (1 hour).',
    ),
  ),
  'DefaultResult?': type(LifecycleActionResultSchema).and(
    type('unknown').describe(
      '<p>The action the Auto Scaling group takes when the lifecycle hook timeout elapses or if an unexpected failure occurs. The default value is <code>ABANDON</code>.</p> <p>Valid values: <code>CONTINUE</code> | <code>ABANDON</code> </p>',
    ),
  ),
})

export type PutLifecycleHookType = typeof PutLifecycleHookTypeSchema.infer

export const PutNotificationConfigurationTypeSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  TopicARN: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Amazon SNS topic.'),
  ),
  NotificationTypes: type(AutoScalingNotificationTypesSchema).and(
    type('unknown').describe(
      'The type of event that causes the notification to be sent. To query the notification types supported by Amazon EC2 Auto Scaling, call the <a>DescribeAutoScalingNotificationTypes</a> API.',
    ),
  ),
})

export type PutNotificationConfigurationType = typeof PutNotificationConfigurationTypeSchema.infer

export const PutScalingPolicyTypeSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  PolicyName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the policy.'),
  ),
  'PolicyType?': type(XmlStringMaxLen64Schema).and(
    type('unknown').describe(
      '<p>One of the following policy types: </p> <ul> <li> <p> <code>TargetTrackingScaling</code> </p> </li> <li> <p> <code>StepScaling</code> </p> </li> <li> <p> <code>SimpleScaling</code> (default)</p> </li> <li> <p> <code>PredictiveScaling</code> </p> </li> </ul>',
    ),
  ),
  'AdjustmentType?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>Specifies how the scaling adjustment is interpreted (for example, an absolute number or a percentage). The valid values are <code>ChangeInCapacity</code>, <code>ExactCapacity</code>, and <code>PercentChangeInCapacity</code>.</p> <p>Required if the policy type is <code>StepScaling</code> or <code>SimpleScaling</code>. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html#as-scaling-adjustment">Scaling adjustment types</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    ),
  ),
  'MinAdjustmentStep?': type(MinAdjustmentStepSchema).and(
    type('unknown').describe(
      'Available for backward compatibility. Use <code>MinAdjustmentMagnitude</code> instead.',
    ),
  ),
  'MinAdjustmentMagnitude?': type(MinAdjustmentMagnitudeSchema).and(
    type('unknown').describe(
      '<p>The minimum value to scale by when the adjustment type is <code>PercentChangeInCapacity</code>. For example, suppose that you create a step scaling policy to scale out an Auto Scaling group by 25 percent and you specify a <code>MinAdjustmentMagnitude</code> of 2. If the group has 4 instances and the scaling policy is performed, 25 percent of 4 is 1. However, because you specified a <code>MinAdjustmentMagnitude</code> of 2, Amazon EC2 Auto Scaling scales out the group by 2 instances.</p> <p>Valid only if the policy type is <code>StepScaling</code> or <code>SimpleScaling</code>. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html#as-scaling-adjustment">Scaling adjustment types</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <note> <p>Some Auto Scaling groups use instance weights. In this case, set the <code>MinAdjustmentMagnitude</code> to a value that is at least as large as your largest instance weight.</p> </note>',
    ),
  ),
  'ScalingAdjustment?': type(PolicyIncrementSchema).and(
    type('unknown').describe(
      '<p>The amount by which to scale, based on the specified adjustment type. A positive value adds to the current capacity while a negative number removes from the current capacity. For exact capacity, you must specify a non-negative value.</p> <p>Required if the policy type is <code>SimpleScaling</code>. (Not used with any other policy type.) </p>',
    ),
  ),
  'Cooldown?': type(CooldownSchema).and(
    type('unknown').describe(
      '<p>A cooldown period, in seconds, that applies to a specific simple scaling policy. When a cooldown period is specified here, it overrides the default cooldown.</p> <p>Valid only if the policy type is <code>SimpleScaling</code>. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/Cooldown.html">Scaling cooldowns for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Default: None</p>',
    ),
  ),
  'MetricAggregationType?': type(XmlStringMaxLen32Schema).and(
    type('unknown').describe(
      '<p>The aggregation type for the CloudWatch metrics. The valid values are <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code>. If the aggregation type is null, the value is treated as <code>Average</code>.</p> <p>Valid only if the policy type is <code>StepScaling</code>.</p>',
    ),
  ),
  'StepAdjustments?': type(StepAdjustmentsSchema).and(
    type('unknown').describe(
      '<p>A set of adjustments that enable you to scale based on the size of the alarm breach.</p> <p>Required if the policy type is <code>StepScaling</code>. (Not used with any other policy type.) </p>',
    ),
  ),
  'EstimatedInstanceWarmup?': type(EstimatedInstanceWarmupSchema).and(
    type('unknown').describe(
      '<p> <i>Not needed if the default instance warmup is defined for the group.</i> </p> <p>The estimated time, in seconds, until a newly launched instance can contribute to the CloudWatch metrics. This warm-up period applies to instances launched due to a specific target tracking or step scaling policy. When a warm-up period is specified here, it overrides the default instance warmup.</p> <p>Valid only if the policy type is <code>TargetTrackingScaling</code> or <code>StepScaling</code>.</p> <note> <p>The default is to use the value for the default instance warmup defined for the group. If default instance warmup is null, then <code>EstimatedInstanceWarmup</code> falls back to the value of default cooldown.</p> </note>',
    ),
  ),
  'TargetTrackingConfiguration?': type(TargetTrackingConfigurationSchema).and(
    type('unknown').describe(
      '<p>A target tracking scaling policy. Provides support for predefined or custom metrics.</p> <p>The following predefined metrics are available:</p> <ul> <li> <p> <code>ASGAverageCPUUtilization</code> </p> </li> <li> <p> <code>ASGAverageNetworkIn</code> </p> </li> <li> <p> <code>ASGAverageNetworkOut</code> </p> </li> <li> <p> <code>ALBRequestCountPerTarget</code> </p> </li> </ul> <p>If you specify <code>ALBRequestCountPerTarget</code> for the metric, you must specify the <code>ResourceLabel</code> property with the <code>PredefinedMetricSpecification</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/APIReference/API_TargetTrackingConfiguration.html">TargetTrackingConfiguration</a> in the <i>Amazon EC2 Auto Scaling API Reference</i>.</p> <p>Required if the policy type is <code>TargetTrackingScaling</code>.</p>',
    ),
  ),
  'Enabled?': type(ScalingPolicyEnabledSchema).and(
    type('unknown').describe(
      'Indicates whether the scaling policy is enabled or disabled. The default is enabled. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-enable-disable-scaling-policy.html">Disabling a scaling policy for an Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
    ),
  ),
  'PredictiveScalingConfiguration?': type(PredictiveScalingConfigurationSchema).and(
    type('unknown').describe(
      '<p>A predictive scaling policy. Provides support for predefined and custom metrics.</p> <p>Predefined metrics include CPU utilization, network in/out, and the Application Load Balancer request count.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/APIReference/API_PredictiveScalingConfiguration.html">PredictiveScalingConfiguration</a> in the <i>Amazon EC2 Auto Scaling API Reference</i>.</p> <p>Required if the policy type is <code>PredictiveScaling</code>.</p>',
    ),
  ),
})

export type PutScalingPolicyType = typeof PutScalingPolicyTypeSchema.infer

export const PutScheduledUpdateGroupActionTypeSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  ScheduledActionName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of this scaling action.'),
  ),
  'Time?': type(TimestampTypeSchema).and(
    type('unknown').describe('This property is no longer used.'),
  ),
  'StartTime?': type(TimestampTypeSchema).and(
    type('unknown').describe(
      '<p>The date and time for this action to start, in YYYY-MM-DDThh:mm:ssZ format in UTC/GMT only and in quotes (for example, <code>"2021-06-01T00:00:00Z"</code>).</p> <p>If you specify <code>Recurrence</code> and <code>StartTime</code>, Amazon EC2 Auto Scaling performs the action at this time, and then performs the action based on the specified recurrence.</p>',
    ),
  ),
  'EndTime?': type(TimestampTypeSchema).and(
    type('unknown').describe(
      'The date and time for the recurring schedule to end, in UTC. For example, <code>"2021-06-01T00:00:00Z"</code>.',
    ),
  ),
  'Recurrence?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>The recurring schedule for this action. This format consists of five fields separated by white spaces: [Minute] [Hour] [Day_of_Month] [Month_of_Year] [Day_of_Week]. The value must be in quotes (for example, <code>"30 0 1 1,6,12 *"</code>). For more information about this format, see <a href="http://crontab.org">Crontab</a>.</p> <p>When <code>StartTime</code> and <code>EndTime</code> are specified with <code>Recurrence</code>, they form the boundaries of when the recurring action starts and stops.</p> <p>Cron expressions use Universal Coordinated Time (UTC) by default.</p>',
    ),
  ),
  'MinSize?': type(AutoScalingGroupMinSizeSchema).and(
    type('unknown').describe('The minimum size of the Auto Scaling group.'),
  ),
  'MaxSize?': type(AutoScalingGroupMaxSizeSchema).and(
    type('unknown').describe('The maximum size of the Auto Scaling group.'),
  ),
  'DesiredCapacity?': type(AutoScalingGroupDesiredCapacitySchema).and(
    type('unknown').describe(
      '<p>The desired capacity is the initial capacity of the Auto Scaling group after the scheduled action runs and the capacity it attempts to maintain. It can scale beyond this capacity if you add more scaling conditions. </p> <note> <p>You must specify at least one of the following properties: <code>MaxSize</code>, <code>MinSize</code>, or <code>DesiredCapacity</code>. </p> </note>',
    ),
  ),
  'TimeZone?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>Specifies the time zone for a cron expression. If a time zone is not provided, UTC is used by default. </p> <p>Valid values are the canonical names of the IANA time zones, derived from the IANA Time Zone Database (such as <code>Etc/GMT+9</code> or <code>Pacific/Tahiti</code>). For more information, see <a href="https://en.wikipedia.org/wiki/List_of_tz_database_time_zones">https://en.wikipedia.org/wiki/List_of_tz_database_time_zones</a>.</p>',
    ),
  ),
})

export type PutScheduledUpdateGroupActionType = typeof PutScheduledUpdateGroupActionTypeSchema.infer

export const PutWarmPoolTypeSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'MaxGroupPreparedCapacity?': type(MaxGroupPreparedCapacitySchema).and(
    type('unknown').describe(
      "<p>Specifies the maximum number of instances that are allowed to be in the warm pool or in any state except <code>Terminated</code> for the Auto Scaling group. This is an optional property. Specify it only if you do not want the warm pool size to be determined by the difference between the group's maximum capacity and its desired capacity. </p> <important> <p>If a value for <code>MaxGroupPreparedCapacity</code> is not specified, Amazon EC2 Auto Scaling launches and maintains the difference between the group's maximum capacity and its desired capacity. If you specify a value for <code>MaxGroupPreparedCapacity</code>, Amazon EC2 Auto Scaling uses the difference between the <code>MaxGroupPreparedCapacity</code> and the desired capacity instead. </p> <p>The size of the warm pool is dynamic. Only when <code>MaxGroupPreparedCapacity</code> and <code>MinSize</code> are set to the same value does the warm pool have an absolute size.</p> </important> <p>If the desired capacity of the Auto Scaling group is higher than the <code>MaxGroupPreparedCapacity</code>, the capacity of the warm pool is 0, unless you specify a value for <code>MinSize</code>. To remove a value that you previously set, include the property but specify -1 for the value. </p>",
    ),
  ),
  'MinSize?': type(WarmPoolMinSizeSchema).and(
    type('unknown').describe(
      'Specifies the minimum number of instances to maintain in the warm pool. This helps you to ensure that there is always a certain number of warmed instances available to handle traffic spikes. Defaults to 0 if not specified.',
    ),
  ),
  'PoolState?': type(WarmPoolStateSchema).and(
    type('unknown').describe(
      'Sets the instance state to transition to after the lifecycle actions are complete. Default is <code>Stopped</code>.',
    ),
  ),
  'InstanceReusePolicy?': type(InstanceReusePolicySchema).and(
    type('unknown').describe(
      'Indicates whether instances in the Auto Scaling group can be returned to the warm pool on scale in. The default is to terminate instances in the Auto Scaling group when the group scales in.',
    ),
  ),
})

export type PutWarmPoolType = typeof PutWarmPoolTypeSchema.infer

export const RecordLifecycleActionHeartbeatTypeSchema = type({
  LifecycleHookName: type(AsciiStringMaxLen255Schema).and(
    type('unknown').describe('The name of the lifecycle hook.'),
  ),
  AutoScalingGroupName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'LifecycleActionToken?': type(LifecycleActionTokenSchema).and(
    type('unknown').describe(
      'A token that uniquely identifies a specific lifecycle action associated with an instance. Amazon EC2 Auto Scaling sends this token to the notification target that you specified when you created the lifecycle hook.',
    ),
  ),
  'InstanceId?': type(XmlStringMaxLen19Schema).and(
    type('unknown').describe('The ID of the instance.'),
  ),
})

export type RecordLifecycleActionHeartbeatType =
  typeof RecordLifecycleActionHeartbeatTypeSchema.infer

export const RefreshStrategySchema = type("'Rolling'")

export type RefreshStrategy = typeof RefreshStrategySchema.infer

export const RollbackInstanceRefreshTypeSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
})

export type RollbackInstanceRefreshType = typeof RollbackInstanceRefreshTypeSchema.infer

export const ScalingProcessQuerySchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'ScalingProcesses?': type(ProcessNamesSchema).and(
    type('unknown').describe(
      '<p>One or more of the following processes:</p> <ul> <li> <p> <code>Launch</code> </p> </li> <li> <p> <code>Terminate</code> </p> </li> <li> <p> <code>AddToLoadBalancer</code> </p> </li> <li> <p> <code>AlarmNotification</code> </p> </li> <li> <p> <code>AZRebalance</code> </p> </li> <li> <p> <code>HealthCheck</code> </p> </li> <li> <p> <code>InstanceRefresh</code> </p> </li> <li> <p> <code>ReplaceUnhealthy</code> </p> </li> <li> <p> <code>ScheduledActions</code> </p> </li> </ul> <p>If you omit this property, all processes are specified.</p>',
    ),
  ),
})

export type ScalingProcessQuery = typeof ScalingProcessQuerySchema.infer

export const SetDesiredCapacityTypeSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  DesiredCapacity: type(AutoScalingGroupDesiredCapacitySchema).and(
    type('unknown').describe(
      'The desired capacity is the initial capacity of the Auto Scaling group after this operation completes and the capacity it attempts to maintain.',
    ),
  ),
  'HonorCooldown?': type(HonorCooldownSchema).and(
    type('unknown').describe(
      'Indicates whether Amazon EC2 Auto Scaling waits for the cooldown period to complete before initiating a scaling activity to set your Auto Scaling group to its new capacity. By default, Amazon EC2 Auto Scaling does not honor the cooldown period during manual scaling activities.',
    ),
  ),
})

export type SetDesiredCapacityType = typeof SetDesiredCapacityTypeSchema.infer

export const ShouldRespectGracePeriodSchema = type('boolean')

export type ShouldRespectGracePeriod = typeof ShouldRespectGracePeriodSchema.infer

export const SetInstanceHealthQuerySchema = type({
  InstanceId: type(XmlStringMaxLen19Schema).and(
    type('unknown').describe('The ID of the instance.'),
  ),
  HealthStatus: type(XmlStringMaxLen32Schema).and(
    type('unknown').describe(
      'The health status of the instance. Set to <code>Healthy</code> to have the instance remain in service. Set to <code>Unhealthy</code> to have the instance be out of service. Amazon EC2 Auto Scaling terminates and replaces the unhealthy instance.',
    ),
  ),
  'ShouldRespectGracePeriod?': type(ShouldRespectGracePeriodSchema).and(
    type('unknown').describe(
      '<p>If the Auto Scaling group of the specified instance has a <code>HealthCheckGracePeriod</code> specified for the group, by default, this call respects the grace period. Set this to <code>False</code>, to have the call not respect the grace period associated with the group.</p> <p>For more information about the health check grace period, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/APIReference/API_CreateAutoScalingGroup.html">CreateAutoScalingGroup</a> in the <i>Amazon EC2 Auto Scaling API Reference</i>.</p>',
    ),
  ),
})

export type SetInstanceHealthQuery = typeof SetInstanceHealthQuerySchema.infer

export const SetInstanceProtectionQuerySchema = type({
  InstanceIds: type(InstanceIdsSchema).and(
    type('unknown').describe('One or more instance IDs. You can specify up to 50 instances.'),
  ),
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  ProtectedFromScaleIn: type(ProtectedFromScaleInSchema).and(
    type('unknown').describe(
      'Indicates whether the instance is protected from termination by Amazon EC2 Auto Scaling when scaling in.',
    ),
  ),
})

export type SetInstanceProtectionQuery = typeof SetInstanceProtectionQuerySchema.infer

export const StartInstanceRefreshTypeSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'Strategy?': type(RefreshStrategySchema).and(
    type('unknown').describe(
      'The strategy to use for the instance refresh. The only valid value is <code>Rolling</code>.',
    ),
  ),
  'DesiredConfiguration?': type(DesiredConfigurationSchema).and(
    type('unknown').describe(
      "<p>The desired configuration. For example, the desired configuration can specify a new launch template or a new version of the current launch template.</p> <p>Once the instance refresh succeeds, Amazon EC2 Auto Scaling updates the settings of the Auto Scaling group to reflect the new desired configuration. </p> <note> <p>When you specify a new launch template or a new version of the current launch template for your desired configuration, consider enabling the <code>SkipMatching</code> property in preferences. If it's enabled, Amazon EC2 Auto Scaling skips replacing instances that already use the specified launch template and instance types. This can help you reduce the number of replacements that are required to apply updates. </p> </note>",
    ),
  ),
  'Preferences?': type(RefreshPreferencesSchema).and(
    type('unknown').describe(
      '<p>Sets your preferences for the instance refresh so that it performs as expected when you start it. Includes the instance warmup time, the minimum healthy percentage, and the behaviors that you want Amazon EC2 Auto Scaling to use if instances that are in <code>Standby</code> state or protected from scale in are found. You can also choose to enable additional features, such as the following:</p> <ul> <li> <p>Auto rollback</p> </li> <li> <p>Checkpoints</p> </li> <li> <p>CloudWatch alarms</p> </li> <li> <p>Skip matching</p> </li> </ul>',
    ),
  ),
})

export type StartInstanceRefreshType = typeof StartInstanceRefreshTypeSchema.infer

export const TerminateInstanceInAutoScalingGroupTypeSchema = type({
  InstanceId: type(XmlStringMaxLen19Schema).and(
    type('unknown').describe('The ID of the instance.'),
  ),
  ShouldDecrementDesiredCapacity: type(ShouldDecrementDesiredCapacitySchema).and(
    type('unknown').describe(
      'Indicates whether terminating the instance also decrements the size of the Auto Scaling group.',
    ),
  ),
})

export type TerminateInstanceInAutoScalingGroupType =
  typeof TerminateInstanceInAutoScalingGroupTypeSchema.infer

export const UpdateAutoScalingGroupTypeSchema = type({
  AutoScalingGroupName: type(XmlStringMaxLen255Schema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'LaunchConfigurationName?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      "The name of the launch configuration. If you specify <code>LaunchConfigurationName</code> in your update request, you can't specify <code>LaunchTemplate</code> or <code>MixedInstancesPolicy</code>.",
    ),
  ),
  'LaunchTemplate?': type(LaunchTemplateSpecificationSchema).and(
    type('unknown').describe(
      "The launch template and version to use to specify the updates. If you specify <code>LaunchTemplate</code> in your update request, you can't specify <code>LaunchConfigurationName</code> or <code>MixedInstancesPolicy</code>.",
    ),
  ),
  'MixedInstancesPolicy?': type(MixedInstancesPolicySchema).and(
    type('unknown').describe(
      'The mixed instances policy. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
    ),
  ),
  'MinSize?': type(AutoScalingGroupMinSizeSchema).and(
    type('unknown').describe('The minimum size of the Auto Scaling group.'),
  ),
  'MaxSize?': type(AutoScalingGroupMaxSizeSchema).and(
    type('unknown').describe(
      '<p>The maximum size of the Auto Scaling group.</p> <note> <p>With a mixed instances policy that uses instance weighting, Amazon EC2 Auto Scaling may need to go above <code>MaxSize</code> to meet your capacity requirements. In this event, Amazon EC2 Auto Scaling will never go above <code>MaxSize</code> by more than your largest instance weight (weights that define how many units each instance contributes to the desired capacity of the group).</p> </note>',
    ),
  ),
  'DesiredCapacity?': type(AutoScalingGroupDesiredCapacitySchema).and(
    type('unknown').describe(
      'The desired capacity is the initial capacity of the Auto Scaling group after this operation completes and the capacity it attempts to maintain. This number must be greater than or equal to the minimum size of the group and less than or equal to the maximum size of the group.',
    ),
  ),
  'DefaultCooldown?': type(CooldownSchema).and(
    type('unknown').describe(
      '<p> <i>Only needed if you use simple scaling policies.</i> </p> <p>The amount of time, in seconds, between one scaling activity ending and another one starting due to simple scaling policies. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/Cooldown.html">Scaling cooldowns for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    ),
  ),
  'AvailabilityZones?': type(AvailabilityZonesSchema).and(
    type('unknown').describe('One or more Availability Zones for the group.'),
  ),
  'HealthCheckType?': type(XmlStringMaxLen32Schema).and(
    type('unknown').describe(
      '<p>A comma-separated value string of one or more health check types.</p> <p>The valid values are <code>EC2</code>, <code>ELB</code>, and <code>VPC_LATTICE</code>. <code>EC2</code> is the default health check and cannot be disabled. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/healthcheck.html">Health checks for Auto Scaling instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Only specify <code>EC2</code> if you must clear a value that was previously set.</p>',
    ),
  ),
  'HealthCheckGracePeriod?': type(HealthCheckGracePeriodSchema).and(
    type('unknown').describe(
      'The amount of time, in seconds, that Amazon EC2 Auto Scaling waits before checking the health status of an EC2 instance that has come into service and marking it unhealthy due to a failed health check. This is useful if your instances do not immediately pass their health checks after they enter the <code>InService</code> state. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-check-grace-period.html">Set the health check grace period for an Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
    ),
  ),
  'PlacementGroup?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>The name of an existing placement group into which to launch your instances. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html">Placement groups</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <note> <p>A <i>cluster</i> placement group is a logical grouping of instances within a single Availability Zone. You cannot specify multiple Availability Zones and a cluster placement group. </p> </note>',
    ),
  ),
  'VPCZoneIdentifier?': type(XmlStringMaxLen2047Schema).and(
    type('unknown').describe(
      'A comma-separated list of subnet IDs for a virtual private cloud (VPC). If you specify <code>VPCZoneIdentifier</code> with <code>AvailabilityZones</code>, the subnets that you specify must reside in those Availability Zones.',
    ),
  ),
  'TerminationPolicies?': type(TerminationPoliciesSchema).and(
    type('unknown').describe(
      '<p>A policy or a list of policies that are used to select the instances to terminate. The policies are executed in the order that you list them. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html">Work with Amazon EC2 Auto Scaling termination policies</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Valid values: <code>Default</code> | <code>AllocationStrategy</code> | <code>ClosestToNextInstanceHour</code> | <code>NewestInstance</code> | <code>OldestInstance</code> | <code>OldestLaunchConfiguration</code> | <code>OldestLaunchTemplate</code> | <code>arn:aws:lambda:region:account-id:function:my-function:my-alias</code> </p>',
    ),
  ),
  'NewInstancesProtectedFromScaleIn?': type(InstanceProtectedSchema).and(
    type('unknown').describe(
      'Indicates whether newly launched instances are protected from termination by Amazon EC2 Auto Scaling when scaling in. For more information about preventing instances from terminating on scale in, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-instance-protection.html">Using instance scale-in protection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
    ),
  ),
  'ServiceLinkedRoleARN?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the service-linked role that the Auto Scaling group uses to call other Amazon Web Services on your behalf. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/autoscaling-service-linked-role.html">Service-linked roles</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
    ),
  ),
  'MaxInstanceLifetime?': type(MaxInstanceLifetimeSchema).and(
    type('unknown').describe(
      'The maximum amount of time, in seconds, that an instance can be in service. The default is null. If specified, the value must be either 0 or a number equal to or greater than 86,400 seconds (1 day). To clear a previously set value, specify a new value of 0. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-max-instance-lifetime.html">Replacing Auto Scaling instances based on maximum instance lifetime</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
    ),
  ),
  'CapacityRebalance?': type(CapacityRebalanceEnabledSchema).and(
    type('unknown').describe(
      'Enables or disables Capacity Rebalancing. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-capacity-rebalancing.html">Use Capacity Rebalancing to handle Amazon EC2 Spot Interruptions</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
    ),
  ),
  'Context?': type(ContextSchema).and(type('unknown').describe('Reserved.')),
  'DesiredCapacityType?': type(XmlStringMaxLen255Schema).and(
    type('unknown').describe(
      '<p>The unit of measurement for the value specified for desired capacity. Amazon EC2 Auto Scaling supports <code>DesiredCapacityType</code> for attribute-based instance type selection only. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-instance-type-requirements.html">Creating an Auto Scaling group using attribute-based instance type selection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>By default, Amazon EC2 Auto Scaling specifies <code>units</code>, which translates into number of instances.</p> <p>Valid values: <code>units</code> | <code>vcpu</code> | <code>memory-mib</code> </p>',
    ),
  ),
  'DefaultInstanceWarmup?': type(DefaultInstanceWarmupSchema).and(
    type('unknown').describe(
      '<p>The amount of time, in seconds, until a new instance is considered to have finished initializing and resource consumption to become stable after it enters the <code>InService</code> state. </p> <p>During an instance refresh, Amazon EC2 Auto Scaling waits for the warm-up period after it replaces an instance before it moves on to replacing the next instance. Amazon EC2 Auto Scaling also waits for the warm-up period before aggregating the metrics for new instances with existing instances in the Amazon CloudWatch metrics that are used for scaling, resulting in more reliable usage data. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-default-instance-warmup.html">Set the default instance warmup for an Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <important> <p>To manage various warm-up settings at the group level, we recommend that you set the default instance warmup, <i>even if it is set to 0 seconds</i>. To remove a value that you previously set, include the property but specify <code>-1</code> for the value. However, we strongly recommend keeping the default instance warmup enabled by specifying a value of <code>0</code> or other nominal value.</p> </important>',
    ),
  ),
})

export type UpdateAutoScalingGroupType = typeof UpdateAutoScalingGroupTypeSchema.infer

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

export const getActionAttachInstancesHandler = defineHandler({
  query: {
    '~standard': type({
      'InstanceIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen19Schema).array(),
      ),
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      Action: "'AttachInstances'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionAttachInstancesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'AttachInstances'", Version: "'2011-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionAttachLoadBalancerTargetGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      TargetGroupARNs: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen511Schema).array(),
      ),
      Action: "'AttachLoadBalancerTargetGroups'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionAttachLoadBalancerTargetGroupsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'AttachLoadBalancerTargetGroups'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionAttachLoadBalancersHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      LoadBalancerNames: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen255Schema).array(),
      ),
      Action: "'AttachLoadBalancers'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionAttachLoadBalancersHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'AttachLoadBalancers'", Version: "'2011-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionAttachTrafficSourcesHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      TrafficSources: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TrafficSourceIdentifierSchema).array(),
      ),
      Action: "'AttachTrafficSources'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionAttachTrafficSourcesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'AttachTrafficSources'", Version: "'2011-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionBatchDeleteScheduledActionHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      ScheduledActionNames: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen255Schema).array(),
      ),
      Action: "'BatchDeleteScheduledAction'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionBatchDeleteScheduledActionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'BatchDeleteScheduledAction'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionBatchPutScheduledUpdateGroupActionHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      ScheduledUpdateGroupActions: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            ScheduledActionName: type(XmlStringMaxLen255Schema).and(
              type('unknown').describe('The name of the scaling action.'),
            ),
            'StartTime?': type(TimestampTypeSchema).and(
              type('unknown').describe(
                '<p>The date and time for the action to start, in YYYY-MM-DDThh:mm:ssZ format in UTC/GMT only and in quotes (for example, <code>"2019-06-01T00:00:00Z"</code>).</p> <p>If you specify <code>Recurrence</code> and <code>StartTime</code>, Amazon EC2 Auto Scaling performs the action at this time, and then performs the action based on the specified recurrence.</p> <p>If you try to schedule the action in the past, Amazon EC2 Auto Scaling returns an error message.</p>',
              ),
            ),
            'EndTime?': type(TimestampTypeSchema).and(
              type('unknown').describe(
                'The date and time for the recurring schedule to end, in UTC.',
              ),
            ),
            'Recurrence?': type(XmlStringMaxLen255Schema).and(
              type('unknown').describe(
                '<p>The recurring schedule for the action, in Unix cron syntax format. This format consists of five fields separated by white spaces: [Minute] [Hour] [Day_of_Month] [Month_of_Year] [Day_of_Week]. The value must be in quotes (for example, <code>"30 0 1 1,6,12 *"</code>). For more information about this format, see <a href="http://crontab.org">Crontab</a>.</p> <p>When <code>StartTime</code> and <code>EndTime</code> are specified with <code>Recurrence</code>, they form the boundaries of when the recurring action starts and stops.</p> <p>Cron expressions use Universal Coordinated Time (UTC) by default.</p>',
              ),
            ),
            'MinSize?': type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).and(type('unknown').describe('The minimum size of the Auto Scaling group.')),
            'MaxSize?': type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).and(type('unknown').describe('The maximum size of the Auto Scaling group.')),
            'DesiredCapacity?': type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).and(
              type('unknown').describe(
                'The desired capacity is the initial capacity of the Auto Scaling group after the scheduled action runs and the capacity it attempts to maintain.',
              ),
            ),
            'TimeZone?': type(XmlStringMaxLen255Schema).and(
              type('unknown').describe(
                '<p>Specifies the time zone for a cron expression. If a time zone is not provided, UTC is used by default. </p> <p>Valid values are the canonical names of the IANA time zones, derived from the IANA Time Zone Database (such as <code>Etc/GMT+9</code> or <code>Pacific/Tahiti</code>). For more information, see <a href="https://en.wikipedia.org/wiki/List_of_tz_database_time_zones">https://en.wikipedia.org/wiki/List_of_tz_database_time_zones</a>.</p>',
              ),
            ),
          }).describe(
            'Describes information used for one or more scheduled scaling action updates in a <a>BatchPutScheduledUpdateGroupAction</a> operation.',
          ),
        ).array(),
      ),
      Action: "'BatchPutScheduledUpdateGroupAction'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionBatchPutScheduledUpdateGroupActionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'BatchPutScheduledUpdateGroupAction'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCancelInstanceRefreshHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      Action: "'CancelInstanceRefresh'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCancelInstanceRefreshHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CancelInstanceRefresh'", Version: "'2011-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCompleteLifecycleActionHandler = defineHandler({
  query: {
    '~standard': type({
      LifecycleHookName: type('string')
        .and(/[A-Za-z0-9\-_\/]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      'LifecycleActionToken?': type('string').narrow(
        (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
      ),
      LifecycleActionResult: 'string',
      'InstanceId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
      Action: "'CompleteLifecycleAction'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCompleteLifecycleActionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CompleteLifecycleAction'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateAutoScalingGroupHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'LaunchConfigurationName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'LaunchTemplate?': type({
        'LaunchTemplateId?': type(XmlStringMaxLen255Schema).and(
          type('unknown').describe(
            '<p>The ID of the launch template. To get the template ID, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
          ),
        ),
        'LaunchTemplateName?': type(LaunchTemplateNameSchema).and(
          type('unknown').describe(
            '<p>The name of the launch template. To get the template name, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
          ),
        ),
        'Version?': type(XmlStringMaxLen255Schema).and(
          type('unknown').describe(
            'The version number, <code>$Latest</code>, or <code>$Default</code>. To get the version number, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplateVersions.html">DescribeLaunchTemplateVersions</a> API operation. New launch template versions can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplateVersion.html">CreateLaunchTemplateVersion</a> API. If the value is <code>$Latest</code>, Amazon EC2 Auto Scaling selects the latest version of the launch template when launching instances. If the value is <code>$Default</code>, Amazon EC2 Auto Scaling selects the default version of the launch template when launching instances. The default value is <code>$Default</code>.',
          ),
        ),
      }).describe(
        'Describes the launch template and the version of the launch template that Amazon EC2 Auto Scaling uses to launch Amazon EC2 instances. For more information about launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchTemplates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
      ),
      'MixedInstancesPolicy?': type({
        'LaunchTemplate?': type(
          type({
            'LaunchTemplateSpecification?': type(LaunchTemplateSpecificationSchema).and(
              type('unknown').describe('The launch template.'),
            ),
            'Overrides?': type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'InstanceType?': type(XmlStringMaxLen255Schema).and(
                      type('unknown').describe(
                        '<p>The instance type, such as <code>m3.xlarge</code>. You must specify an instance type that is supported in your requested Region and Availability Zones. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>You can specify up to 40 instance types per Auto Scaling group.</p>',
                      ),
                    ),
                    'WeightedCapacity?': type(XmlStringMaxLen32Schema).and(
                      type('unknown').describe(
                        '<p>If you provide a list of instance types to use, you can specify the number of capacity units provided by each instance type in terms of virtual CPUs, memory, storage, throughput, or other relative performance characteristic. When a Spot or On-Demand Instance is launched, the capacity units count toward the desired capacity. Amazon EC2 Auto Scaling launches instances until the desired capacity is totally fulfilled, even if this results in an overage. For example, if there are two units remaining to fulfill capacity, and Amazon EC2 Auto Scaling can only launch an instance with a <code>WeightedCapacity</code> of five units, the instance is launched, and the desired capacity is exceeded by three units. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-instance-weighting.html">Configuring instance weighting for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. Value must be in the range of 1–999.</p> <p>If you specify a value for <code>WeightedCapacity</code> for one instance type, you must specify a value for <code>WeightedCapacity</code> for all of them.</p> <important> <p>Every Auto Scaling group has three size parameters (<code>DesiredCapacity</code>, <code>MaxSize</code>, and <code>MinSize</code>). Usually, you set these sizes based on a specific number of instances. However, if you configure a mixed instances policy that defines weights for the instance types, you must specify these sizes with the same units that you use for weighting instances. </p> </important>',
                      ),
                    ),
                    'LaunchTemplateSpecification?': type(LaunchTemplateSpecificationSchema).and(
                      type('unknown').describe(
                        '<p>Provides a launch template for the specified instance type or set of instance requirements. For example, some instance types might require a launch template with a different AMI. If not provided, Amazon EC2 Auto Scaling uses the launch template that\'s specified in the <code>LaunchTemplate</code> definition. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-launch-template-overrides.html">Specifying a different launch template for an instance type</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. </p> <p>You can specify up to 20 launch templates per Auto Scaling group. The launch templates specified in the overrides and in the <code>LaunchTemplate</code> definition count towards this limit.</p>',
                      ),
                    ),
                    'InstanceRequirements?': type(
                      type({
                        VCpuCount: type(
                          type({
                            Min: type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                })
                                .to('number.integer >= 0'),
                            ).and(type('unknown').describe('The minimum number of vCPUs.')),
                            'Max?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                })
                                .to('number.integer >= 0'),
                            ).and(type('unknown').describe('The maximum number of vCPUs.')),
                          }).describe(
                            'Specifies the minimum and maximum for the <code>VCpuCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                          ),
                        ).and(
                          type('unknown').describe(
                            'The minimum and maximum number of vCPUs for an instance type.',
                          ),
                        ),
                        MemoryMiB: type(
                          type({
                            Min: type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                })
                                .to('number.integer >= 0'),
                            ).and(type('unknown').describe('The memory minimum in MiB.')),
                            'Max?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                })
                                .to('number.integer >= 0'),
                            ).and(type('unknown').describe('The memory maximum in MiB.')),
                          }).describe(
                            'Specifies the minimum and maximum for the <code>MemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                          ),
                        ).and(
                          type('unknown').describe(
                            'The minimum and maximum instance memory size for an instance type, in MiB.',
                          ),
                        ),
                        'CpuManufacturers?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(CpuManufacturerSchema).array(),
                          ),
                        ).and(
                          type('unknown').describe(
                            "<p>Lists which specific CPU manufacturers to include.</p> <ul> <li> <p>For instance types with Intel CPUs, specify <code>intel</code>.</p> </li> <li> <p>For instance types with AMD CPUs, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services CPUs, specify <code>amazon-web-services</code>.</p> </li> </ul> <note> <p>Don't confuse the CPU hardware manufacturer with the CPU hardware architecture. Instances will be launched with a compatible CPU architecture based on the Amazon Machine Image (AMI) that you specify in your launch template. </p> </note> <p>Default: Any manufacturer</p>",
                          ),
                        ),
                        'MemoryGiBPerVCpu?': type(
                          type({
                            'Min?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value =
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                                      ? Number(data)
                                      : Number.NaN
                                  return Number.isFinite(value) ? value : ctx.error('a number')
                                })
                                .to('number >= 0'),
                            ).and(type('unknown').describe('The memory minimum in GiB.')),
                            'Max?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value =
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                                      ? Number(data)
                                      : Number.NaN
                                  return Number.isFinite(value) ? value : ctx.error('a number')
                                })
                                .to('number >= 0'),
                            ).and(type('unknown').describe('The memory maximum in GiB.')),
                          }).describe(
                            'Specifies the minimum and maximum for the <code>MemoryGiBPerVCpu</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                          ),
                        ).and(
                          type('unknown').describe(
                            '<p>The minimum and maximum amount of memory per vCPU for an instance type, in GiB.</p> <p>Default: No minimum or maximum limits</p>',
                          ),
                        ),
                        'ExcludedInstanceTypes?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(ExcludedInstanceSchema).array()).and(
                              type('unknown[] <= 400'),
                            ),
                          ),
                        ).and(
                          type('unknown').describe(
                            "<p>The instance types to exclude. You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to exclude an instance family, type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>. </p> <p>For example, if you specify <code>c5*</code>, you are excluding the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will exclude all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>ExcludedInstanceTypes</code>, you can't specify <code>AllowedInstanceTypes</code>.</p> </note> <p>Default: No excluded instance types</p>",
                          ),
                        ),
                        'InstanceGenerations?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(InstanceGenerationSchema).array(),
                          ),
                        ).and(
                          type('unknown').describe(
                            '<p>Indicates whether current or previous generation instance types are included.</p> <ul> <li> <p>For current generation instance types, specify <code>current</code>. The current generation includes EC2 instance types currently recommended for use. This typically includes the latest two to three generations in each instance family. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </li> <li> <p>For previous generation instance types, specify <code>previous</code>.</p> </li> </ul> <p>Default: Any current or previous generation</p>',
                          ),
                        ),
                        'SpotMaxPricePercentageOverLowestPrice?': type(
                          type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
                              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                            })
                            .to('number.integer >= 0'),
                        ).and(
                          type('unknown').describe(
                            '<p>The price protection threshold for Spot Instances. This is the maximum you’ll pay for a Spot Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>100</code> </p>',
                          ),
                        ),
                        'OnDemandMaxPricePercentageOverLowestPrice?': type(
                          type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
                              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                            })
                            .to('number.integer >= 0'),
                        ).and(
                          type('unknown').describe(
                            '<p>The price protection threshold for On-Demand Instances. This is the maximum you’ll pay for an On-Demand Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>20</code> </p>',
                          ),
                        ),
                        'BareMetal?': type(BareMetalSchema).and(
                          type('unknown').describe(
                            '<p>Indicates whether bare metal instance types are included, excluded, or required.</p> <p>Default: <code>excluded</code> </p>',
                          ),
                        ),
                        'BurstablePerformance?': type(BurstablePerformanceSchema).and(
                          type('unknown').describe(
                            '<p>Indicates whether burstable performance instance types are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>excluded</code> </p>',
                          ),
                        ),
                        'RequireHibernateSupport?': type(
                          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                          ),
                        ).and(
                          type('unknown').describe(
                            '<p>Indicates whether instance types must provide On-Demand Instance hibernation support.</p> <p>Default: <code>false</code> </p>',
                          ),
                        ),
                        'NetworkInterfaceCount?': type(
                          type({
                            'Min?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                })
                                .to('number.integer >= 0'),
                            ).and(
                              type('unknown').describe('The minimum number of network interfaces.'),
                            ),
                            'Max?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                })
                                .to('number.integer >= 0'),
                            ).and(
                              type('unknown').describe('The maximum number of network interfaces.'),
                            ),
                          }).describe(
                            'Specifies the minimum and maximum for the <code>NetworkInterfaceCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                          ),
                        ).and(
                          type('unknown').describe(
                            '<p>The minimum and maximum number of network interfaces for an instance type.</p> <p>Default: No minimum or maximum limits</p>',
                          ),
                        ),
                        'LocalStorage?': type(LocalStorageSchema).and(
                          type('unknown').describe(
                            '<p>Indicates whether instance types with instance store volumes are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>included</code> </p>',
                          ),
                        ),
                        'LocalStorageTypes?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(LocalStorageTypeSchema).array(),
                          ),
                        ).and(
                          type('unknown').describe(
                            '<p>Indicates the type of local storage that is required.</p> <ul> <li> <p>For instance types with hard disk drive (HDD) storage, specify <code>hdd</code>.</p> </li> <li> <p>For instance types with solid state drive (SSD) storage, specify <code>ssd</code>.</p> </li> </ul> <p>Default: Any local storage type</p>',
                          ),
                        ),
                        'TotalLocalStorageGB?': type(
                          type({
                            'Min?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value =
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                                      ? Number(data)
                                      : Number.NaN
                                  return Number.isFinite(value) ? value : ctx.error('a number')
                                })
                                .to('number >= 0'),
                            ).and(type('unknown').describe('The storage minimum in GB.')),
                            'Max?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value =
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                                      ? Number(data)
                                      : Number.NaN
                                  return Number.isFinite(value) ? value : ctx.error('a number')
                                })
                                .to('number >= 0'),
                            ).and(type('unknown').describe('The storage maximum in GB.')),
                          }).describe(
                            'Specifies the minimum and maximum for the <code>TotalLocalStorageGB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                          ),
                        ).and(
                          type('unknown').describe(
                            '<p>The minimum and maximum total local storage size for an instance type, in GB.</p> <p>Default: No minimum or maximum limits</p>',
                          ),
                        ),
                        'BaselineEbsBandwidthMbps?': type(
                          type({
                            'Min?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                })
                                .to('number.integer >= 0'),
                            ).and(type('unknown').describe('The minimum value in Mbps.')),
                            'Max?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                })
                                .to('number.integer >= 0'),
                            ).and(type('unknown').describe('The maximum value in Mbps.')),
                          }).describe(
                            'Specifies the minimum and maximum for the <code>BaselineEbsBandwidthMbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                          ),
                        ).and(
                          type('unknown').describe(
                            '<p>The minimum and maximum baseline bandwidth performance for an instance type, in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS–optimized instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: No minimum or maximum limits</p>',
                          ),
                        ),
                        'AcceleratorTypes?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(AcceleratorTypeSchema).array(),
                          ),
                        ).and(
                          type('unknown').describe(
                            '<p>Lists the accelerator types that must be on an instance type.</p> <ul> <li> <p>For instance types with GPU accelerators, specify <code>gpu</code>.</p> </li> <li> <p>For instance types with FPGA accelerators, specify <code>fpga</code>.</p> </li> <li> <p>For instance types with inference accelerators, specify <code>inference</code>.</p> </li> </ul> <p>Default: Any accelerator type</p>',
                          ),
                        ),
                        'AcceleratorCount?': type(
                          type({
                            'Min?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                })
                                .to('number.integer >= 0'),
                            ).and(type('unknown').describe('The minimum value.')),
                            'Max?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                })
                                .to('number.integer >= 0'),
                            ).and(type('unknown').describe('The maximum value.')),
                          }).describe(
                            'Specifies the minimum and maximum for the <code>AcceleratorCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                          ),
                        ).and(
                          type('unknown').describe(
                            '<p>The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) for an instance type.</p> <p>To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.</p> <p>Default: No minimum or maximum limits</p>',
                          ),
                        ),
                        'AcceleratorManufacturers?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(AcceleratorManufacturerSchema).array(),
                          ),
                        ).and(
                          type('unknown').describe(
                            '<p>Indicates whether instance types must have accelerators by specific manufacturers.</p> <ul> <li> <p>For instance types with NVIDIA devices, specify <code>nvidia</code>.</p> </li> <li> <p>For instance types with AMD devices, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services devices, specify <code>amazon-web-services</code>.</p> </li> <li> <p>For instance types with Xilinx devices, specify <code>xilinx</code>.</p> </li> </ul> <p>Default: Any manufacturer</p>',
                          ),
                        ),
                        'AcceleratorNames?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(AcceleratorNameSchema).array(),
                          ),
                        ).and(
                          type('unknown').describe(
                            '<p>Lists the accelerators that must be on an instance type.</p> <ul> <li> <p>For instance types with NVIDIA A100 GPUs, specify <code>a100</code>.</p> </li> <li> <p>For instance types with NVIDIA V100 GPUs, specify <code>v100</code>.</p> </li> <li> <p>For instance types with NVIDIA K80 GPUs, specify <code>k80</code>.</p> </li> <li> <p>For instance types with NVIDIA T4 GPUs, specify <code>t4</code>.</p> </li> <li> <p>For instance types with NVIDIA M60 GPUs, specify <code>m60</code>.</p> </li> <li> <p>For instance types with AMD Radeon Pro V520 GPUs, specify <code>radeon-pro-v520</code>.</p> </li> <li> <p>For instance types with Xilinx VU9P FPGAs, specify <code>vu9p</code>.</p> </li> </ul> <p>Default: Any accelerator</p>',
                          ),
                        ),
                        'AcceleratorTotalMemoryMiB?': type(
                          type({
                            'Min?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                })
                                .to('number.integer >= 0'),
                            ).and(type('unknown').describe('The memory minimum in MiB.')),
                            'Max?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                })
                                .to('number.integer >= 0'),
                            ).and(type('unknown').describe('The memory maximum in MiB.')),
                          }).describe(
                            'Specifies the minimum and maximum for the <code>AcceleratorTotalMemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                          ),
                        ).and(
                          type('unknown').describe(
                            '<p>The minimum and maximum total memory size for the accelerators on an instance type, in MiB.</p> <p>Default: No minimum or maximum limits</p>',
                          ),
                        ),
                        'NetworkBandwidthGbps?': type(
                          type({
                            'Min?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value =
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                                      ? Number(data)
                                      : Number.NaN
                                  return Number.isFinite(value) ? value : ctx.error('a number')
                                })
                                .to('number >= 0'),
                            ).and(
                              type('unknown').describe(
                                'The minimum amount of network bandwidth, in gigabits per second (Gbps).',
                              ),
                            ),
                            'Max?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value =
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                                      ? Number(data)
                                      : Number.NaN
                                  return Number.isFinite(value) ? value : ctx.error('a number')
                                })
                                .to('number >= 0'),
                            ).and(
                              type('unknown').describe(
                                'The maximum amount of network bandwidth, in gigabits per second (Gbps).',
                              ),
                            ),
                          }).describe(
                            '<p>Specifies the minimum and maximum for the <code>NetworkBandwidthGbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.</p> <note> <p>Setting the minimum bandwidth does not guarantee that your instance will achieve the minimum bandwidth. Amazon EC2 will identify instance types that support the specified minimum bandwidth, but the actual bandwidth of your instance might go below the specified minimum at times. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html#available-instance-bandwidth">Available instance bandwidth</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
                          ),
                        ).and(
                          type('unknown').describe(
                            '<p>The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).</p> <p>Default: No minimum or maximum limits</p>',
                          ),
                        ),
                        'AllowedInstanceTypes?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(AllowedInstanceTypeSchema).array()).and(
                              type('unknown[] <= 400'),
                            ),
                          ),
                        ).and(
                          type('unknown').describe(
                            "<p>The instance types to apply your specified attributes against. All other instance types are ignored, even if they match your specified attributes.</p> <p>You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to allow an instance type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>.</p> <p>For example, if you specify <code>c5*</code>, Amazon EC2 Auto Scaling will allow the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will allow all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>AllowedInstanceTypes</code>, you can't specify <code>ExcludedInstanceTypes</code>.</p> </note> <p>Default: All instance types</p>",
                          ),
                        ),
                      }).describe(
                        '<p>The attributes for the instance types for a mixed instances policy. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>When you specify multiple attributes, you get instance types that satisfy all of the specified attributes. If you specify multiple values for an attribute, you get instance types that satisfy any of the specified values.</p> <p>To limit the list of instance types from which Amazon EC2 Auto Scaling can identify matching instance types, you can use one of the following parameters, but not both in the same request:</p> <ul> <li> <p> <code>AllowedInstanceTypes</code> - The instance types to include in the list. All other instance types are ignored, even if they match your specified attributes.</p> </li> <li> <p> <code>ExcludedInstanceTypes</code> - The instance types to exclude from the list, even if they match your specified attributes.</p> </li> </ul> <note> <p>You must specify <code>VCpuCount</code> and <code>MemoryMiB</code>. All other attributes are optional. Any unspecified optional attribute is set to its default.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-instance-type-requirements.html">Creating an Auto Scaling group using attribute-based instance type selection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. For help determining which instance types match your attributes before you apply them to your Auto Scaling group, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html#ec2fleet-get-instance-types-from-instance-requirements">Preview instance types with specified attributes</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p>',
                      ),
                    ).and(
                      type('unknown').describe(
                        "<p>The instance requirements. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>You can specify up to four separate sets of instance requirements per Auto Scaling group. This is useful for provisioning instances from different Amazon Machine Images (AMIs) in the same Auto Scaling group. To do this, create the AMIs and create a new launch template for each AMI. Then, create a compatible set of instance requirements for each launch template. </p> <note> <p>If you specify <code>InstanceRequirements</code>, you can't specify <code>InstanceType</code>.</p> </note>",
                      ),
                    ),
                  }).describe(
                    "<p>Use this structure to let Amazon EC2 Auto Scaling do the following when the Auto Scaling group has a mixed instances policy:</p> <ul> <li> <p>Override the instance type that is specified in the launch template.</p> </li> <li> <p>Use multiple instance types.</p> </li> </ul> <p>Specify the instance types that you want, or define your instance requirements instead and let Amazon EC2 Auto Scaling provision the available instance types that meet your requirements. This can provide Amazon EC2 Auto Scaling with a larger selection of instance types to choose from when fulfilling Spot and On-Demand capacities. You can view which instance types are matched before you apply the instance requirements to your Auto Scaling group.</p> <p>After you define your instance requirements, you don't have to keep updating these settings to get new EC2 instance types automatically. Amazon EC2 Auto Scaling uses the instance requirements of the Auto Scaling group to determine whether a new EC2 instance type can be used.</p>",
                  ),
                ).array(),
              ),
            ).and(
              type('unknown').describe(
                'Any properties that you specify override the same properties in the launch template.',
              ),
            ),
          }).describe(
            'Use this structure to specify the launch templates and instance types (overrides) for a mixed instances policy.',
          ),
        ).and(
          type('unknown').describe(
            'One or more launch templates and the instance types (overrides) that are used to launch EC2 instances to fulfill On-Demand and Spot capacities.',
          ),
        ),
        'InstancesDistribution?': type(
          type({
            'OnDemandAllocationStrategy?': type(XmlStringSchema).and(
              type('unknown').describe(
                "<p>The allocation strategy to apply to your On-Demand Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>lowest-price</dt> <dd> <p>Uses price to determine which instance types are the highest priority, launching the lowest priced instance types within an Availability Zone first. This is the default value for Auto Scaling groups that specify <a>InstanceRequirements</a>. </p> </dd> <dt>prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling launches your highest priority instance types first. If all your On-Demand capacity cannot be fulfilled using your highest priority instance type, then Amazon EC2 Auto Scaling launches the remaining capacity using the second priority instance type, and so on. This is the default value for Auto Scaling groups that don't specify <a>InstanceRequirements</a> and cannot be used for groups that do.</p> </dd> </dl>",
              ),
            ),
            'OnDemandBaseCapacity?': type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).and(
              type('unknown').describe(
                "<p>The minimum amount of the Auto Scaling group's capacity that must be fulfilled by On-Demand Instances. This base portion is launched first as your group scales.</p> <p>This number has the same unit of measurement as the group's desired capacity. If you change the default unit of measurement (number of instances) by specifying weighted capacity values in your launch template overrides list, or by changing the default desired capacity type setting of the group, you must specify this number using the same unit of measurement.</p> <p>Default: 0</p>",
              ),
            ),
            'OnDemandPercentageAboveBaseCapacity?': type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).and(
              type('unknown').describe(
                '<p>Controls the percentages of On-Demand Instances and Spot Instances for your additional capacity beyond <code>OnDemandBaseCapacity</code>. Expressed as a number (for example, 20 specifies 20% On-Demand Instances, 80% Spot Instances). If set to 100, only On-Demand Instances are used.</p> <p>Default: 100</p>',
              ),
            ),
            'SpotAllocationStrategy?': type(XmlStringSchema).and(
              type('unknown').describe(
                '<p>The allocation strategy to apply to your Spot Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>capacity-optimized</dt> <dd> <p>Requests Spot Instances using pools that are optimally chosen based on the available Spot capacity. This strategy has the lowest risk of interruption. To give certain instance types a higher chance of launching first, use <code>capacity-optimized-prioritized</code>.</p> </dd> <dt>capacity-optimized-prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling honors the instance type priorities on a best effort basis but optimizes for capacity first. Note that if the On-Demand allocation strategy is set to <code>prioritized</code>, the same priority is applied when fulfilling On-Demand capacity. This is not a valid value for Auto Scaling groups that specify <a>InstanceRequirements</a>.</p> </dd> <dt>lowest-price</dt> <dd> <p>Requests Spot Instances using the lowest priced pools within an Availability Zone, across the number of Spot pools that you specify for the <code>SpotInstancePools</code> property. To ensure that your desired capacity is met, you might receive Spot Instances from several pools. This is the default value, but it might lead to high interruption rates because this strategy only considers instance price and not available capacity.</p> </dd> <dt>price-capacity-optimized (recommended)</dt> <dd> <p>The price and capacity optimized allocation strategy looks at both price and capacity to select the Spot Instance pools that are the least likely to be interrupted and have the lowest possible price.</p> </dd> </dl>',
              ),
            ),
            'SpotInstancePools?': type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).and(
              type('unknown').describe(
                '<p>The number of Spot Instance pools across which to allocate your Spot Instances. The Spot pools are determined from the different instance types in the overrides. Valid only when the <code>SpotAllocationStrategy</code> is <code>lowest-price</code>. Value must be in the range of 1–20.</p> <p>Default: 2</p>',
              ),
            ),
            'SpotMaxPrice?': type(MixedInstanceSpotPriceSchema).and(
              type('unknown').describe(
                '<p>The maximum price per unit hour that you are willing to pay for a Spot Instance. If your maximum price is lower than the Spot price for the instance types that you selected, your Spot Instances are not launched. We do not recommend specifying a maximum price because it can lead to increased interruptions. When Spot Instances launch, you pay the current Spot price. To remove a maximum price that you previously set, include the property but specify an empty string ("") for the value.</p> <important> <p>If you specify a maximum price, your instances will be interrupted more frequently than if you do not specify one.</p> </important> <p>Valid Range: Minimum value of 0.001</p>',
              ),
            ),
          }).describe(
            'Use this structure to specify the distribution of On-Demand Instances and Spot Instances and the allocation strategies used to fulfill On-Demand and Spot capacities for a mixed instances policy.',
          ),
        ).and(type('unknown').describe('The instances distribution.')),
      }).describe(
        '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      ),
      'InstanceId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
      MinSize: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      MaxSize: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'DesiredCapacity?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'DefaultCooldown?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'AvailabilityZones?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen255Schema).array(),
      ),
      'LoadBalancerNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen255Schema).array(),
      ),
      'TargetGroupARNs?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen511Schema).array(),
      ),
      'HealthCheckType?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      'HealthCheckGracePeriod?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'PlacementGroup?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'VPCZoneIdentifier?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2047 || ctx.mustBe('at most 2047 characters')),
      'TerminationPolicies?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen1600Schema).array(),
      ),
      'NewInstancesProtectedFromScaleIn?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'CapacityRebalance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'LifecycleHookSpecificationList?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            LifecycleHookName: type(AsciiStringMaxLen255Schema).and(
              type('unknown').describe('The name of the lifecycle hook.'),
            ),
            LifecycleTransition: type(LifecycleTransitionSchema).and(
              type('unknown').describe(
                '<p>The lifecycle transition. For Auto Scaling groups, there are two major lifecycle transitions.</p> <ul> <li> <p>To create a lifecycle hook for scale-out events, specify <code>autoscaling:EC2_INSTANCE_LAUNCHING</code>.</p> </li> <li> <p>To create a lifecycle hook for scale-in events, specify <code>autoscaling:EC2_INSTANCE_TERMINATING</code>.</p> </li> </ul>',
              ),
            ),
            'NotificationMetadata?': type(XmlStringMaxLen1023Schema).and(
              type('unknown').describe(
                'Additional information that you want to include any time Amazon EC2 Auto Scaling sends a message to the notification target.',
              ),
            ),
            'HeartbeatTimeout?': type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).and(
              type('unknown').describe(
                'The maximum time, in seconds, that can elapse before the lifecycle hook times out. The range is from <code>30</code> to <code>7200</code> seconds. The default value is <code>3600</code> seconds (1 hour).',
              ),
            ),
            'DefaultResult?': type(LifecycleActionResultSchema).and(
              type('unknown').describe(
                '<p>The action the Auto Scaling group takes when the lifecycle hook timeout elapses or if an unexpected failure occurs. The default value is <code>ABANDON</code>.</p> <p>Valid values: <code>CONTINUE</code> | <code>ABANDON</code> </p>',
              ),
            ),
            'NotificationTargetARN?': type(NotificationTargetResourceNameSchema).and(
              type('unknown').describe(
                'The Amazon Resource Name (ARN) of the notification target that Amazon EC2 Auto Scaling sends notifications to when an instance is in a wait state for the lifecycle hook. You can specify an Amazon SNS topic or an Amazon SQS queue.',
              ),
            ),
            'RoleARN?': type(XmlStringMaxLen255Schema).and(
              type('unknown').describe(
                '<p>The ARN of the IAM role that allows the Auto Scaling group to publish to the specified notification target. For information about creating this role, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/prepare-for-lifecycle-notifications.html#lifecycle-hook-notification-target">Configure a notification target for a lifecycle hook</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Valid only if the notification target is an Amazon SNS topic or an Amazon SQS queue.</p>',
              ),
            ),
          }).describe(
            '<p>Describes information used to specify a lifecycle hook for an Auto Scaling group.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/lifecycle-hooks.html">Amazon EC2 Auto Scaling lifecycle hooks</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
          ),
        ).array(),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'ResourceId?': type(XmlStringSchema).and(
              type('unknown').describe('The name of the Auto Scaling group.'),
            ),
            'ResourceType?': type(XmlStringSchema).and(
              type('unknown').describe(
                'The type of resource. The only supported value is <code>auto-scaling-group</code>.',
              ),
            ),
            Key: type(TagKeySchema).and(type('unknown').describe('The tag key.')),
            'Value?': type(TagValueSchema).and(type('unknown').describe('The tag value.')),
            'PropagateAtLaunch?': type(
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
            ).and(
              type('unknown').describe(
                'Determines whether the tag is added to new instances as they are launched in the group.',
              ),
            ),
          }).describe('Describes a tag for an Auto Scaling group.'),
        ).array(),
      ),
      'ServiceLinkedRoleARN?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      'MaxInstanceLifetime?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Context?': 'string',
      'DesiredCapacityType?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'DefaultInstanceWarmup?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'TrafficSources?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TrafficSourceIdentifierSchema).array(),
      ),
      Action: "'CreateAutoScalingGroup'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateAutoScalingGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateAutoScalingGroup'", Version: "'2011-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateLaunchConfigurationHandler = defineHandler({
  query: {
    '~standard': type({
      LaunchConfigurationName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'ImageId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'KeyName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'SecurityGroups?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringSchema).array(),
      ),
      'ClassicLinkVPCId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'ClassicLinkVPCSecurityGroups?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen255Schema).array(),
      ),
      'UserData?': type('string').narrow(
        (data, ctx) => [...data].length <= 21847 || ctx.mustBe('at most 21847 characters'),
      ),
      'InstanceId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
      'InstanceType?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'KernelId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'RamdiskId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'BlockDeviceMappings?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'VirtualName?': type(XmlStringMaxLen255Schema).and(
              type('unknown').describe(
                'The name of the instance store volume (virtual device) to attach to an instance at launch. The name must be in the form ephemeral<i>X</i> where <i>X</i> is a number starting from zero (0), for example, <code>ephemeral0</code>.',
              ),
            ),
            DeviceName: type(XmlStringMaxLen255Schema).and(
              type('unknown').describe(
                '<p>The device name assigned to the volume (for example, <code>/dev/sdh</code> or <code>xvdh</code>). For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/device_naming.html">Device naming on Linux instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <note> <p>To define a block device mapping, set the device name and exactly one of the following properties: <code>Ebs</code>, <code>NoDevice</code>, or <code>VirtualName</code>.</p> </note>',
              ),
            ),
            'Ebs?': type(
              type({
                'SnapshotId?': type(XmlStringMaxLen255Schema).and(
                  type('unknown').describe(
                    '<p>The snapshot ID of the volume to use.</p> <p>You must specify either a <code>VolumeSize</code> or a <code>SnapshotId</code>.</p>',
                  ),
                ),
                'VolumeSize?': type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 1 & number.integer <= 16384'),
                ).and(
                  type('unknown').describe(
                    '<p>The volume size, in GiBs. The following are the supported volumes sizes for each volume type: </p> <ul> <li> <p> <code>gp2</code> and <code>gp3</code>: 1-16,384</p> </li> <li> <p> <code>io1</code>: 4-16,384</p> </li> <li> <p> <code>st1</code> and <code>sc1</code>: 125-16,384</p> </li> <li> <p> <code>standard</code>: 1-1,024</p> </li> </ul> <p>You must specify either a <code>SnapshotId</code> or a <code>VolumeSize</code>. If you specify both <code>SnapshotId</code> and <code>VolumeSize</code>, the volume size must be equal or greater than the size of the snapshot.</p>',
                  ),
                ),
                'VolumeType?': type(BlockDeviceEbsVolumeTypeSchema).and(
                  type('unknown').describe(
                    '<p>The volume type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumeTypes.html">Amazon EBS volume types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Valid values: <code>standard</code> | <code>io1</code> | <code>gp2</code> | <code>st1</code> | <code>sc1</code> | <code>gp3</code> </p>',
                  ),
                ),
                'DeleteOnTermination?': type(
                  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                ).and(
                  type('unknown').describe(
                    'Indicates whether the volume is deleted on instance termination. For Amazon EC2 Auto Scaling, the default value is <code>true</code>.',
                  ),
                ),
                'Iops?': type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 100 & number.integer <= 20000'),
                ).and(
                  type('unknown').describe(
                    '<p>The number of input/output (I/O) operations per second (IOPS) to provision for the volume. For <code>gp3</code> and <code>io1</code> volumes, this represents the number of IOPS that are provisioned for the volume. For <code>gp2</code> volumes, this represents the baseline performance of the volume and the rate at which the volume accumulates I/O credits for bursting. </p> <p>The following are the supported values for each volume type: </p> <ul> <li> <p> <code>gp3</code>: 3,000-16,000 IOPS</p> </li> <li> <p> <code>io1</code>: 100-64,000 IOPS</p> </li> </ul> <p>For <code>io1</code> volumes, we guarantee 64,000 IOPS only for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#ec2-nitro-instances">Instances built on the Nitro System</a>. Other instance families guarantee performance up to 32,000 IOPS. </p> <p> <code>Iops</code> is supported when the volume type is <code>gp3</code> or <code>io1</code> and required only when the volume type is <code>io1</code>. (Not used with <code>standard</code>, <code>gp2</code>, <code>st1</code>, or <code>sc1</code> volumes.) </p>',
                  ),
                ),
                'Encrypted?': type(
                  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                ).and(
                  type('unknown').describe(
                    '<p>Specifies whether the volume should be encrypted. Encrypted EBS volumes can only be attached to instances that support Amazon EBS encryption. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#EBSEncryption_supported_instances">Supported instance types</a>. If your AMI uses encrypted volumes, you can also only launch it on supported instance types.</p> <note> <p>If you are creating a volume from a snapshot, you cannot create an unencrypted volume from an encrypted snapshot. Also, you cannot specify a KMS key ID when using a launch configuration.</p> <p>If you enable encryption by default, the EBS volumes that you create are always encrypted, either using the Amazon Web Services managed KMS key or a customer-managed KMS key, regardless of whether the snapshot was encrypted. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-data-protection.html#encryption">Use Amazon Web Services KMS keys to encrypt Amazon EBS volumes</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> </note>',
                  ),
                ),
                'Throughput?': type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 125 & number.integer <= 1000'),
                ).and(
                  type('unknown').describe(
                    'The throughput (MiBps) to provision for a <code>gp3</code> volume.',
                  ),
                ),
              }).describe(
                'Describes information used to set up an Amazon EBS volume specified in a block device mapping.',
              ),
            ).and(
              type('unknown').describe(
                'Information to attach an EBS volume to an instance at launch.',
              ),
            ),
            'NoDevice?': type(
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
            ).and(
              type('unknown').describe(
                '<p>Setting this value to <code>true</code> prevents a volume that is included in the block device mapping of the AMI from being mapped to the specified device name at launch.</p> <p>If <code>NoDevice</code> is <code>true</code> for the root device, instances might fail the EC2 health check. In that case, Amazon EC2 Auto Scaling launches replacement instances.</p>',
              ),
            ),
          }).describe('Describes a block device mapping.'),
        ).array(),
      ),
      'InstanceMonitoring?': type({
        'Enabled?': type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).and(
          type('unknown').describe(
            'If <code>true</code>, detailed monitoring is enabled. Otherwise, basic monitoring is enabled.',
          ),
        ),
      }).describe(
        'Describes whether detailed monitoring is enabled for the Auto Scaling instances.',
      ),
      'SpotPrice?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'IamInstanceProfile?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      'EbsOptimized?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'AssociatePublicIpAddress?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'PlacementTenancy?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'MetadataOptions?': type({
        'HttpTokens?': type(InstanceMetadataHttpTokensStateSchema).and(
          type('unknown').describe(
            '<p>The state of token usage for your instance metadata requests. If the parameter is not specified in the request, the default state is <code>optional</code>.</p> <p>If the state is <code>optional</code>, you can choose to retrieve instance metadata with or without a signed token header on your request. If you retrieve the IAM role credentials without a token, the version 1.0 role credentials are returned. If you retrieve the IAM role credentials using a valid signed token, the version 2.0 role credentials are returned.</p> <p>If the state is <code>required</code>, you must send a signed token header with any instance metadata retrieval requests. In this state, retrieving the IAM role credentials always returns the version 2.0 credentials; the version 1.0 credentials are not available.</p>',
          ),
        ),
        'HttpPutResponseHopLimit?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 64'),
        ).and(
          type('unknown').describe(
            '<p>The desired HTTP PUT response hop limit for instance metadata requests. The larger the number, the further instance metadata requests can travel.</p> <p>Default: 1</p>',
          ),
        ),
        'HttpEndpoint?': type(InstanceMetadataEndpointStateSchema).and(
          type('unknown').describe(
            '<p>This parameter enables or disables the HTTP metadata endpoint on your instances. If the parameter is not specified, the default state is <code>enabled</code>.</p> <note> <p>If you specify a value of <code>disabled</code>, you will not be able to access your instance metadata. </p> </note>',
          ),
        ),
      }).describe(
        'The metadata options for the instances. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-config.html#launch-configurations-imds">Configuring the Instance Metadata Options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
      ),
      Action: "'CreateLaunchConfiguration'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateLaunchConfigurationHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateLaunchConfiguration'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateOrUpdateTagsHandler = defineHandler({
  query: {
    '~standard': type({
      Tags: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'ResourceId?': type(XmlStringSchema).and(
              type('unknown').describe('The name of the Auto Scaling group.'),
            ),
            'ResourceType?': type(XmlStringSchema).and(
              type('unknown').describe(
                'The type of resource. The only supported value is <code>auto-scaling-group</code>.',
              ),
            ),
            Key: type(TagKeySchema).and(type('unknown').describe('The tag key.')),
            'Value?': type(TagValueSchema).and(type('unknown').describe('The tag value.')),
            'PropagateAtLaunch?': type(
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
            ).and(
              type('unknown').describe(
                'Determines whether the tag is added to new instances as they are launched in the group.',
              ),
            ),
          }).describe('Describes a tag for an Auto Scaling group.'),
        ).array(),
      ),
      Action: "'CreateOrUpdateTags'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateOrUpdateTagsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateOrUpdateTags'", Version: "'2011-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteAutoScalingGroupHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'ForceDelete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'DeleteAutoScalingGroup'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteAutoScalingGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteAutoScalingGroup'", Version: "'2011-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteLaunchConfigurationHandler = defineHandler({
  query: {
    '~standard': type({
      LaunchConfigurationName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      Action: "'DeleteLaunchConfiguration'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteLaunchConfigurationHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteLaunchConfiguration'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteLifecycleHookHandler = defineHandler({
  query: {
    '~standard': type({
      LifecycleHookName: type('string')
        .and(/[A-Za-z0-9\-_\/]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      Action: "'DeleteLifecycleHook'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteLifecycleHookHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteLifecycleHook'", Version: "'2011-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteNotificationConfigurationHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      TopicARN: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      Action: "'DeleteNotificationConfiguration'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteNotificationConfigurationHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteNotificationConfiguration'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeletePolicyHandler = defineHandler({
  query: {
    '~standard': type({
      'AutoScalingGroupName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      PolicyName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      Action: "'DeletePolicy'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeletePolicyHandler = defineHandler({
  query: { '~standard': type({ Action: "'DeletePolicy'", Version: "'2011-01-01'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteScheduledActionHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      ScheduledActionName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      Action: "'DeleteScheduledAction'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteScheduledActionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteScheduledAction'", Version: "'2011-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteTagsHandler = defineHandler({
  query: {
    '~standard': type({
      Tags: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'ResourceId?': type(XmlStringSchema).and(
              type('unknown').describe('The name of the Auto Scaling group.'),
            ),
            'ResourceType?': type(XmlStringSchema).and(
              type('unknown').describe(
                'The type of resource. The only supported value is <code>auto-scaling-group</code>.',
              ),
            ),
            Key: type(TagKeySchema).and(type('unknown').describe('The tag key.')),
            'Value?': type(TagValueSchema).and(type('unknown').describe('The tag value.')),
            'PropagateAtLaunch?': type(
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
            ).and(
              type('unknown').describe(
                'Determines whether the tag is added to new instances as they are launched in the group.',
              ),
            ),
          }).describe('Describes a tag for an Auto Scaling group.'),
        ).array(),
      ),
      Action: "'DeleteTags'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteTagsHandler = defineHandler({
  query: { '~standard': type({ Action: "'DeleteTags'", Version: "'2011-01-01'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteWarmPoolHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'ForceDelete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'DeleteWarmPool'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteWarmPoolHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteWarmPool'", Version: "'2011-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeAccountLimitsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeAccountLimits'", Version: "'2011-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeAccountLimitsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeAccountLimits'", Version: "'2011-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeAdjustmentTypesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeAdjustmentTypes'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeAdjustmentTypesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeAdjustmentTypes'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeAutoScalingGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'AutoScalingGroupNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen255Schema).array(),
      ),
      'NextToken?': 'string',
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'Name?': type(XmlStringSchema).and(
              type('unknown').describe(
                "<p>The name of the filter.</p> <p>The valid values for <code>Name</code> depend on which API operation you're using with the filter (<a>DescribeAutoScalingGroups</a> or <a>DescribeTags</a>).</p> <p> <b>DescribeAutoScalingGroups</b> </p> <p>Valid values for <code>Name</code> include the following: </p> <ul> <li> <p> <code>tag-key</code> - Accepts tag keys. The results only include information about the Auto Scaling groups associated with these tag keys. </p> </li> <li> <p> <code>tag-value</code> - Accepts tag values. The results only include information about the Auto Scaling groups associated with these tag values. </p> </li> <li> <p> <code>tag:&lt;key&gt;</code> - Accepts the key/value combination of the tag. Use the tag key in the filter name and the tag value as the filter value. The results only include information about the Auto Scaling groups associated with the specified key/value combination. </p> </li> </ul> <p> <b>DescribeTags</b> </p> <p>Valid values for <code>Name</code> include the following: </p> <ul> <li> <p> <code>auto-scaling-group</code> - Accepts the names of Auto Scaling groups. The results only include information about the tags associated with these Auto Scaling groups. </p> </li> <li> <p> <code>key</code> - Accepts tag keys. The results only include information about the tags associated with these tag keys. </p> </li> <li> <p> <code>value</code> - Accepts tag values. The results only include information about the tags associated with these tag values. </p> </li> <li> <p> <code>propagate-at-launch</code> - Accepts a Boolean value, which specifies whether tags propagate to instances at launch. The results only include information about the tags associated with the specified Boolean value. </p> </li> </ul>",
              ),
            ),
            'Values?': type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(XmlStringSchema).array(),
              ),
            ).and(
              type('unknown').describe(
                '<p>One or more filter values. Filter values are case-sensitive. </p> <p>If you specify multiple values for a filter, the values are automatically logically joined with an <code>OR</code>, and the request returns all results that match any of the specified values. For example, specify "tag:environment" for the filter name and "production,development" for the filter values to find Auto Scaling groups with the tag "environment=production" or "environment=development".</p>',
              ),
            ),
          }).describe(
            '<p>Describes a filter that is used to return a more specific list of results from a describe operation.</p> <p>If you specify multiple filters, the filters are automatically logically joined with an <code>AND</code>, and the request returns only the results that match all of the specified filters. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-tagging.html">Tag Auto Scaling groups and instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
          ),
        ).array(),
      ),
      Action: "'DescribeAutoScalingGroups'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeAutoScalingGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'NextToken?': 'string',
      Action: "'DescribeAutoScalingGroups'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeAutoScalingInstancesHandler = defineHandler({
  query: {
    '~standard': type({
      'InstanceIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen19Schema).array(),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'NextToken?': 'string',
      Action: "'DescribeAutoScalingInstances'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeAutoScalingInstancesHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'NextToken?': 'string',
      Action: "'DescribeAutoScalingInstances'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeAutoScalingNotificationTypesHandler = defineHandler({
  query: {
    '~standard': type({
      Action: "'DescribeAutoScalingNotificationTypes'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeAutoScalingNotificationTypesHandler = defineHandler({
  query: {
    '~standard': type({
      Action: "'DescribeAutoScalingNotificationTypes'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeInstanceRefreshesHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'InstanceRefreshIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen255Schema).array(),
      ),
      'NextToken?': 'string',
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: "'DescribeInstanceRefreshes'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeInstanceRefreshesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeInstanceRefreshes'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeLaunchConfigurationsHandler = defineHandler({
  query: {
    '~standard': type({
      'LaunchConfigurationNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen255Schema).array(),
      ),
      'NextToken?': 'string',
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: "'DescribeLaunchConfigurations'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeLaunchConfigurationsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'NextToken?': 'string',
      Action: "'DescribeLaunchConfigurations'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeLifecycleHookTypesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeLifecycleHookTypes'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeLifecycleHookTypesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeLifecycleHookTypes'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeLifecycleHooksHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'LifecycleHookNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(AsciiStringMaxLen255Schema).array()).and(type('unknown[] <= 50')),
      ),
      Action: "'DescribeLifecycleHooks'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeLifecycleHooksHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeLifecycleHooks'", Version: "'2011-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeLoadBalancerTargetGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'NextToken?': 'string',
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: "'DescribeLoadBalancerTargetGroups'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeLoadBalancerTargetGroupsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeLoadBalancerTargetGroups'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeLoadBalancersHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'NextToken?': 'string',
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: "'DescribeLoadBalancers'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeLoadBalancersHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeLoadBalancers'", Version: "'2011-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeMetricCollectionTypesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeMetricCollectionTypes'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeMetricCollectionTypesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeMetricCollectionTypes'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeNotificationConfigurationsHandler = defineHandler({
  query: {
    '~standard': type({
      'AutoScalingGroupNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen255Schema).array(),
      ),
      'NextToken?': 'string',
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: "'DescribeNotificationConfigurations'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeNotificationConfigurationsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'NextToken?': 'string',
      Action: "'DescribeNotificationConfigurations'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribePoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'AutoScalingGroupName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'PolicyNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ResourceNameSchema).array(),
      ),
      'PolicyTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen64Schema).array(),
      ),
      'NextToken?': 'string',
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: "'DescribePolicies'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribePoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'NextToken?': 'string',
      Action: "'DescribePolicies'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeScalingActivitiesHandler = defineHandler({
  query: {
    '~standard': type({
      'ActivityIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringSchema).array(),
      ),
      'AutoScalingGroupName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'IncludeDeletedGroups?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'NextToken?': 'string',
      Action: "'DescribeScalingActivities'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeScalingActivitiesHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'NextToken?': 'string',
      Action: "'DescribeScalingActivities'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeScalingProcessTypesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeScalingProcessTypes'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeScalingProcessTypesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeScalingProcessTypes'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeScheduledActionsHandler = defineHandler({
  query: {
    '~standard': type({
      'AutoScalingGroupName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'ScheduledActionNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen255Schema).array(),
      ),
      'StartTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'EndTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'NextToken?': 'string',
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: "'DescribeScheduledActions'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeScheduledActionsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'NextToken?': 'string',
      Action: "'DescribeScheduledActions'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'Name?': type(XmlStringSchema).and(
              type('unknown').describe(
                "<p>The name of the filter.</p> <p>The valid values for <code>Name</code> depend on which API operation you're using with the filter (<a>DescribeAutoScalingGroups</a> or <a>DescribeTags</a>).</p> <p> <b>DescribeAutoScalingGroups</b> </p> <p>Valid values for <code>Name</code> include the following: </p> <ul> <li> <p> <code>tag-key</code> - Accepts tag keys. The results only include information about the Auto Scaling groups associated with these tag keys. </p> </li> <li> <p> <code>tag-value</code> - Accepts tag values. The results only include information about the Auto Scaling groups associated with these tag values. </p> </li> <li> <p> <code>tag:&lt;key&gt;</code> - Accepts the key/value combination of the tag. Use the tag key in the filter name and the tag value as the filter value. The results only include information about the Auto Scaling groups associated with the specified key/value combination. </p> </li> </ul> <p> <b>DescribeTags</b> </p> <p>Valid values for <code>Name</code> include the following: </p> <ul> <li> <p> <code>auto-scaling-group</code> - Accepts the names of Auto Scaling groups. The results only include information about the tags associated with these Auto Scaling groups. </p> </li> <li> <p> <code>key</code> - Accepts tag keys. The results only include information about the tags associated with these tag keys. </p> </li> <li> <p> <code>value</code> - Accepts tag values. The results only include information about the tags associated with these tag values. </p> </li> <li> <p> <code>propagate-at-launch</code> - Accepts a Boolean value, which specifies whether tags propagate to instances at launch. The results only include information about the tags associated with the specified Boolean value. </p> </li> </ul>",
              ),
            ),
            'Values?': type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(XmlStringSchema).array(),
              ),
            ).and(
              type('unknown').describe(
                '<p>One or more filter values. Filter values are case-sensitive. </p> <p>If you specify multiple values for a filter, the values are automatically logically joined with an <code>OR</code>, and the request returns all results that match any of the specified values. For example, specify "tag:environment" for the filter name and "production,development" for the filter values to find Auto Scaling groups with the tag "environment=production" or "environment=development".</p>',
              ),
            ),
          }).describe(
            '<p>Describes a filter that is used to return a more specific list of results from a describe operation.</p> <p>If you specify multiple filters, the filters are automatically logically joined with an <code>AND</code>, and the request returns only the results that match all of the specified filters. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-tagging.html">Tag Auto Scaling groups and instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
          ),
        ).array(),
      ),
      'NextToken?': 'string',
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: "'DescribeTags'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'NextToken?': 'string',
      Action: "'DescribeTags'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeTerminationPolicyTypesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeTerminationPolicyTypes'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeTerminationPolicyTypesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeTerminationPolicyTypes'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeTrafficSourcesHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'TrafficSourceType?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'NextToken?': 'string',
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: "'DescribeTrafficSources'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeTrafficSourcesHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'NextToken?': 'string',
      Action: "'DescribeTrafficSources'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeWarmPoolHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'NextToken?': 'string',
      Action: "'DescribeWarmPool'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeWarmPoolHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'NextToken?': 'string',
      Action: "'DescribeWarmPool'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDetachInstancesHandler = defineHandler({
  query: {
    '~standard': type({
      'InstanceIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen19Schema).array(),
      ),
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      ShouldDecrementDesiredCapacity: type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      Action: "'DetachInstances'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDetachInstancesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DetachInstances'", Version: "'2011-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDetachLoadBalancerTargetGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      TargetGroupARNs: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen511Schema).array(),
      ),
      Action: "'DetachLoadBalancerTargetGroups'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDetachLoadBalancerTargetGroupsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DetachLoadBalancerTargetGroups'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDetachLoadBalancersHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      LoadBalancerNames: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen255Schema).array(),
      ),
      Action: "'DetachLoadBalancers'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDetachLoadBalancersHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DetachLoadBalancers'", Version: "'2011-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDetachTrafficSourcesHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      TrafficSources: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TrafficSourceIdentifierSchema).array(),
      ),
      Action: "'DetachTrafficSources'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDetachTrafficSourcesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DetachTrafficSources'", Version: "'2011-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDisableMetricsCollectionHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'Metrics?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen255Schema).array(),
      ),
      Action: "'DisableMetricsCollection'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDisableMetricsCollectionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DisableMetricsCollection'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionEnableMetricsCollectionHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'Metrics?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen255Schema).array(),
      ),
      Granularity: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      Action: "'EnableMetricsCollection'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionEnableMetricsCollectionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'EnableMetricsCollection'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionEnterStandbyHandler = defineHandler({
  query: {
    '~standard': type({
      'InstanceIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen19Schema).array(),
      ),
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      ShouldDecrementDesiredCapacity: type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      Action: "'EnterStandby'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionEnterStandbyHandler = defineHandler({
  query: { '~standard': type({ Action: "'EnterStandby'", Version: "'2011-01-01'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionExecutePolicyHandler = defineHandler({
  query: {
    '~standard': type({
      'AutoScalingGroupName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      PolicyName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      'HonorCooldown?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'MetricValue?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'BreachThreshold?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      Action: "'ExecutePolicy'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionExecutePolicyHandler = defineHandler({
  query: { '~standard': type({ Action: "'ExecutePolicy'", Version: "'2011-01-01'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionExitStandbyHandler = defineHandler({
  query: {
    '~standard': type({
      'InstanceIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen19Schema).array(),
      ),
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      Action: "'ExitStandby'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionExitStandbyHandler = defineHandler({
  query: { '~standard': type({ Action: "'ExitStandby'", Version: "'2011-01-01'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionGetPredictiveScalingForecastHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      PolicyName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      StartTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      EndTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Action: "'GetPredictiveScalingForecast'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionGetPredictiveScalingForecastHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetPredictiveScalingForecast'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionPutLifecycleHookHandler = defineHandler({
  query: {
    '~standard': type({
      LifecycleHookName: type('string')
        .and(/[A-Za-z0-9\-_\/]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'LifecycleTransition?': 'string',
      'RoleARN?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'NotificationTargetARN?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'NotificationMetadata?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1023 || ctx.mustBe('at most 1023 characters')),
      'HeartbeatTimeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'DefaultResult?': 'string',
      Action: "'PutLifecycleHook'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionPutLifecycleHookHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'PutLifecycleHook'", Version: "'2011-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionPutNotificationConfigurationHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      TopicARN: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      NotificationTypes: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen255Schema).array(),
      ),
      Action: "'PutNotificationConfiguration'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionPutNotificationConfigurationHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'PutNotificationConfiguration'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionPutScalingPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      PolicyName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'PolicyType?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'AdjustmentType?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'MinAdjustmentStep?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'MinAdjustmentMagnitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ScalingAdjustment?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Cooldown?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'MetricAggregationType?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      'StepAdjustments?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'MetricIntervalLowerBound?': type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ).and(
              type('unknown').describe(
                'The lower bound for the difference between the alarm threshold and the CloudWatch metric. If the metric value is above the breach threshold, the lower bound is inclusive (the metric must be greater than or equal to the threshold plus the lower bound). Otherwise, it is exclusive (the metric must be greater than the threshold plus the lower bound). A null value indicates negative infinity.',
              ),
            ),
            'MetricIntervalUpperBound?': type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ).and(
              type('unknown').describe(
                '<p>The upper bound for the difference between the alarm threshold and the CloudWatch metric. If the metric value is above the breach threshold, the upper bound is exclusive (the metric must be less than the threshold plus the upper bound). Otherwise, it is inclusive (the metric must be less than or equal to the threshold plus the upper bound). A null value indicates positive infinity.</p> <p>The upper bound must be greater than the lower bound.</p>',
              ),
            ),
            ScalingAdjustment: type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).and(
              type('unknown').describe(
                'The amount by which to scale, based on the specified adjustment type. A positive value adds to the current capacity while a negative number removes from the current capacity. For exact capacity, you must specify a non-negative value.',
              ),
            ),
          }).describe(
            '<p>Describes information used to create a step adjustment for a step scaling policy.</p> <p>For the following examples, suppose that you have an alarm with a breach threshold of 50:</p> <ul> <li> <p>To trigger the adjustment when the metric is greater than or equal to 50 and less than 60, specify a lower bound of 0 and an upper bound of 10.</p> </li> <li> <p>To trigger the adjustment when the metric is greater than 40 and less than or equal to 50, specify a lower bound of -10 and an upper bound of 0.</p> </li> </ul> <p>There are a few rules for the step adjustments for your step policy:</p> <ul> <li> <p>The ranges of your step adjustments can\'t overlap or have a gap.</p> </li> <li> <p>At most, one step adjustment can have a null lower bound. If one step adjustment has a negative lower bound, then there must be a step adjustment with a null lower bound.</p> </li> <li> <p>At most, one step adjustment can have a null upper bound. If one step adjustment has a positive upper bound, then there must be a step adjustment with a null upper bound.</p> </li> <li> <p>The upper and lower bound can\'t be null in the same step adjustment.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html#as-scaling-steps">Step adjustments</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
          ),
        ).array(),
      ),
      'EstimatedInstanceWarmup?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'TargetTrackingConfiguration?': type({
        'PredefinedMetricSpecification?': type(PredefinedMetricSpecificationSchema).and(
          type('unknown').describe(
            'A predefined metric. You must specify either a predefined metric or a customized metric.',
          ),
        ),
        'CustomizedMetricSpecification?': type(
          type({
            'MetricName?': type(MetricNameSchema).and(
              type('unknown').describe(
                'The name of the metric. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
              ),
            ),
            'Namespace?': type(MetricNamespaceSchema).and(
              type('unknown').describe('The namespace of the metric.'),
            ),
            'Dimensions?': type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(MetricDimensionSchema).array(),
              ),
            ).and(
              type('unknown').describe(
                '<p>The dimensions of the metric.</p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
              ),
            ),
            'Statistic?': type(MetricStatisticSchema).and(
              type('unknown').describe('The statistic of the metric.'),
            ),
            'Unit?': type(MetricUnitSchema).and(
              type('unknown').describe(
                'The unit of the metric. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
              ),
            ),
            'Metrics?': type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    Id: type(XmlStringMaxLen255Schema).and(
                      type('unknown').describe(
                        "A short name that identifies the object's results in the response. This name must be unique among all <code>TargetTrackingMetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
                      ),
                    ),
                    'Expression?': type(XmlStringMaxLen2047Schema).and(
                      type('unknown').describe(
                        '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>TargetTrackingMetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                      ),
                    ),
                    'MetricStat?': type(
                      type({
                        Metric: type(
                          type({
                            Namespace: type(MetricNamespaceSchema).and(
                              type('unknown').describe(
                                'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
                              ),
                            ),
                            MetricName: type(MetricNameSchema).and(
                              type('unknown').describe('The name of the metric.'),
                            ),
                            'Dimensions?': type(
                              type('unknown').pipe(
                                (data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                type(MetricDimensionSchema).array(),
                              ),
                            ).and(
                              type('unknown').describe(
                                '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                              ),
                            ),
                          }).describe('Represents a specific metric. '),
                        ).and(type('unknown').describe('The metric to use.')),
                        Stat: type(XmlStringMetricStatSchema).and(
                          type('unknown').describe(
                            '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metric for scaling is <code>Average</code>.</p>',
                          ),
                        ),
                        'Unit?': type(MetricUnitSchema).and(
                          type('unknown').describe(
                            'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                          ),
                        ),
                      }).describe(
                        '<p>This structure defines the CloudWatch metric to return, along with the statistic and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
                      ),
                    ).and(
                      type('unknown').describe(
                        '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>TargetTrackingMetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                      ),
                    ),
                    'Label?': type(XmlStringMetricLabelSchema).and(
                      type('unknown').describe(
                        'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
                      ),
                    ),
                    'ReturnData?': type(
                      type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                      ),
                    ).and(
                      type('unknown').describe(
                        '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
                      ),
                    ),
                  }).describe(
                    'The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.',
                  ),
                ).array(),
              ),
            ).and(
              type('unknown').describe(
                'The metrics to include in the target tracking scaling policy, as a metric data query. This can include both raw metric and metric math expressions.',
              ),
            ),
          }).describe(
            '<p>Represents a CloudWatch metric of your choosing for a target tracking scaling policy to use with Amazon EC2 Auto Scaling.</p> <p>To create your customized metric specification:</p> <ul> <li> <p>Add values for each required property from CloudWatch. You can use an existing metric, or a new metric that you create. To use your own metric, you must first publish the metric to CloudWatch. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html">Publish custom metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </li> <li> <p>Choose a metric that changes proportionally with capacity. The value of the metric should increase or decrease in inverse proportion to the number of capacity units. That is, the value of the metric should decrease when capacity increases.</p> </li> </ul> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a>.</p> <note> <p>Each individual service provides information about the metrics, namespace, and dimensions they use. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </note>',
          ),
        ).and(
          type('unknown').describe(
            'A customized metric. You must specify either a predefined metric or a customized metric.',
          ),
        ),
        TargetValue: type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).and(
          type('unknown').describe(
            '<p>The target value for the metric.</p> <note> <p>Some metrics are based on a count instead of a percentage, such as the request count for an Application Load Balancer or the number of messages in an SQS queue. If the scaling policy specifies one of these metrics, specify the target utilization as the optimal average request or message count per instance during any one-minute interval. </p> </note>',
          ),
        ),
        'DisableScaleIn?': type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).and(
          type('unknown').describe(
            "Indicates whether scaling in by the target tracking scaling policy is disabled. If scaling in is disabled, the target tracking scaling policy doesn't remove instances from the Auto Scaling group. Otherwise, the target tracking scaling policy can remove instances from the Auto Scaling group. The default is <code>false</code>.",
          ),
        ),
      }).describe(
        'Represents a target tracking scaling policy configuration to use with Amazon EC2 Auto Scaling.',
      ),
      'Enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'PredictiveScalingConfiguration?': type({
        MetricSpecifications: type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                TargetValue: type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                ).and(
                  type('unknown').describe(
                    '<p>Specifies the target utilization.</p> <note> <p>Some metrics are based on a count instead of a percentage, such as the request count for an Application Load Balancer or the number of messages in an SQS queue. If the scaling policy specifies one of these metrics, specify the target utilization as the optimal average request or message count per instance during any one-minute interval. </p> </note>',
                  ),
                ),
                'PredefinedMetricPairSpecification?': type(
                  PredictiveScalingPredefinedMetricPairSchema,
                ).and(
                  type('unknown').describe(
                    'The predefined metric pair specification from which Amazon EC2 Auto Scaling determines the appropriate scaling metric and load metric to use.',
                  ),
                ),
                'PredefinedScalingMetricSpecification?': type(
                  PredictiveScalingPredefinedScalingMetricSchema,
                ).and(type('unknown').describe('The predefined scaling metric specification.')),
                'PredefinedLoadMetricSpecification?': type(
                  PredictiveScalingPredefinedLoadMetricSchema,
                ).and(type('unknown').describe('The predefined load metric specification.')),
                'CustomizedScalingMetricSpecification?': type(
                  type({
                    MetricDataQueries: type(
                      type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type({
                            Id: type(XmlStringMaxLen255Schema).and(
                              type('unknown').describe(
                                "A short name that identifies the object's results in the response. This name must be unique among all <code>MetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
                              ),
                            ),
                            'Expression?': type(XmlStringMaxLen1023Schema).and(
                              type('unknown').describe(
                                '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                              ),
                            ),
                            'MetricStat?': type(
                              type({
                                Metric: type(
                                  type({
                                    Namespace: type(MetricNamespaceSchema).and(
                                      type('unknown').describe(
                                        'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
                                      ),
                                    ),
                                    MetricName: type(MetricNameSchema).and(
                                      type('unknown').describe('The name of the metric.'),
                                    ),
                                    'Dimensions?': type(
                                      type('unknown').pipe(
                                        (data) =>
                                          data === undefined || Array.isArray(data) ? data : [data],
                                        type(MetricDimensionSchema).array(),
                                      ),
                                    ).and(
                                      type('unknown').describe(
                                        '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                                      ),
                                    ),
                                  }).describe('Represents a specific metric. '),
                                ).and(
                                  type('unknown').describe(
                                    'The CloudWatch metric to return, including the metric name, namespace, and dimensions. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
                                  ),
                                ),
                                Stat: type(XmlStringMetricStatSchema).and(
                                  type('unknown').describe(
                                    '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metrics for predictive scaling are <code>Average</code> and <code>Sum</code>.</p>',
                                  ),
                                ),
                                'Unit?': type(MetricUnitSchema).and(
                                  type('unknown').describe(
                                    'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                                  ),
                                ),
                              }).describe(
                                '<p>This structure defines the CloudWatch metric to return, along with the statistic, period, and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
                              ),
                            ).and(
                              type('unknown').describe(
                                '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                              ),
                            ),
                            'Label?': type(XmlStringMetricLabelSchema).and(
                              type('unknown').describe(
                                'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
                              ),
                            ),
                            'ReturnData?': type(
                              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                              ),
                            ).and(
                              type('unknown').describe(
                                '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
                              ),
                            ),
                          }).describe(
                            '<p>The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.</p> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                          ),
                        ).array(),
                      ),
                    ).and(
                      type('unknown').describe(
                        'One or more metric data queries to provide the data points for a scaling metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
                      ),
                    ),
                  }).describe('Describes a custom scaling metric for a predictive scaling policy.'),
                ).and(type('unknown').describe('The customized scaling metric specification.')),
                'CustomizedLoadMetricSpecification?': type(
                  type({
                    MetricDataQueries: type(
                      type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type({
                            Id: type(XmlStringMaxLen255Schema).and(
                              type('unknown').describe(
                                "A short name that identifies the object's results in the response. This name must be unique among all <code>MetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
                              ),
                            ),
                            'Expression?': type(XmlStringMaxLen1023Schema).and(
                              type('unknown').describe(
                                '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                              ),
                            ),
                            'MetricStat?': type(
                              type({
                                Metric: type(
                                  type({
                                    Namespace: type(MetricNamespaceSchema).and(
                                      type('unknown').describe(
                                        'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
                                      ),
                                    ),
                                    MetricName: type(MetricNameSchema).and(
                                      type('unknown').describe('The name of the metric.'),
                                    ),
                                    'Dimensions?': type(
                                      type('unknown').pipe(
                                        (data) =>
                                          data === undefined || Array.isArray(data) ? data : [data],
                                        type(MetricDimensionSchema).array(),
                                      ),
                                    ).and(
                                      type('unknown').describe(
                                        '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                                      ),
                                    ),
                                  }).describe('Represents a specific metric. '),
                                ).and(
                                  type('unknown').describe(
                                    'The CloudWatch metric to return, including the metric name, namespace, and dimensions. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
                                  ),
                                ),
                                Stat: type(XmlStringMetricStatSchema).and(
                                  type('unknown').describe(
                                    '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metrics for predictive scaling are <code>Average</code> and <code>Sum</code>.</p>',
                                  ),
                                ),
                                'Unit?': type(MetricUnitSchema).and(
                                  type('unknown').describe(
                                    'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                                  ),
                                ),
                              }).describe(
                                '<p>This structure defines the CloudWatch metric to return, along with the statistic, period, and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
                              ),
                            ).and(
                              type('unknown').describe(
                                '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                              ),
                            ),
                            'Label?': type(XmlStringMetricLabelSchema).and(
                              type('unknown').describe(
                                'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
                              ),
                            ),
                            'ReturnData?': type(
                              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                              ),
                            ).and(
                              type('unknown').describe(
                                '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
                              ),
                            ),
                          }).describe(
                            '<p>The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.</p> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                          ),
                        ).array(),
                      ),
                    ).and(
                      type('unknown').describe(
                        'One or more metric data queries to provide the data points for a load metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
                      ),
                    ),
                  }).describe('Describes a custom load metric for a predictive scaling policy.'),
                ).and(type('unknown').describe('The customized load metric specification.')),
                'CustomizedCapacityMetricSpecification?': type(
                  type({
                    MetricDataQueries: type(
                      type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type({
                            Id: type(XmlStringMaxLen255Schema).and(
                              type('unknown').describe(
                                "A short name that identifies the object's results in the response. This name must be unique among all <code>MetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
                              ),
                            ),
                            'Expression?': type(XmlStringMaxLen1023Schema).and(
                              type('unknown').describe(
                                '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                              ),
                            ),
                            'MetricStat?': type(
                              type({
                                Metric: type(
                                  type({
                                    Namespace: type(MetricNamespaceSchema).and(
                                      type('unknown').describe(
                                        'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
                                      ),
                                    ),
                                    MetricName: type(MetricNameSchema).and(
                                      type('unknown').describe('The name of the metric.'),
                                    ),
                                    'Dimensions?': type(
                                      type('unknown').pipe(
                                        (data) =>
                                          data === undefined || Array.isArray(data) ? data : [data],
                                        type(MetricDimensionSchema).array(),
                                      ),
                                    ).and(
                                      type('unknown').describe(
                                        '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                                      ),
                                    ),
                                  }).describe('Represents a specific metric. '),
                                ).and(
                                  type('unknown').describe(
                                    'The CloudWatch metric to return, including the metric name, namespace, and dimensions. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
                                  ),
                                ),
                                Stat: type(XmlStringMetricStatSchema).and(
                                  type('unknown').describe(
                                    '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metrics for predictive scaling are <code>Average</code> and <code>Sum</code>.</p>',
                                  ),
                                ),
                                'Unit?': type(MetricUnitSchema).and(
                                  type('unknown').describe(
                                    'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                                  ),
                                ),
                              }).describe(
                                '<p>This structure defines the CloudWatch metric to return, along with the statistic, period, and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
                              ),
                            ).and(
                              type('unknown').describe(
                                '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                              ),
                            ),
                            'Label?': type(XmlStringMetricLabelSchema).and(
                              type('unknown').describe(
                                'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
                              ),
                            ),
                            'ReturnData?': type(
                              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                              ),
                            ).and(
                              type('unknown').describe(
                                '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
                              ),
                            ),
                          }).describe(
                            '<p>The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.</p> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                          ),
                        ).array(),
                      ),
                    ).and(
                      type('unknown').describe(
                        'One or more metric data queries to provide the data points for a capacity metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
                      ),
                    ),
                  }).describe(
                    'Describes a customized capacity metric for a predictive scaling policy.',
                  ),
                ).and(type('unknown').describe('The customized capacity metric specification.')),
              }).describe(
                '<p>This structure specifies the metrics and target utilization settings for a predictive scaling policy. </p> <p>You must specify either a metric pair, or a load metric and a scaling metric individually. Specifying a metric pair instead of individual metrics provides a simpler way to configure metrics for a scaling policy. You choose the metric pair, and the policy automatically knows the correct sum and average statistics to use for the load metric and the scaling metric.</p> <p>Example</p> <ul> <li> <p>You create a predictive scaling policy and specify <code>ALBRequestCount</code> as the value for the metric pair and <code>1000.0</code> as the target value. For this type of metric, you must provide the metric dimension for the corresponding target group, so you also provide a resource label for the Application Load Balancer target group that is attached to your Auto Scaling group.</p> </li> <li> <p>The number of requests the target group receives per minute provides the load metric, and the request count averaged between the members of the target group provides the scaling metric. In CloudWatch, this refers to the <code>RequestCount</code> and <code>RequestCountPerTarget</code> metrics, respectively.</p> </li> <li> <p>For optimal use of predictive scaling, you adhere to the best practice of using a dynamic scaling policy to automatically scale between the minimum capacity and maximum capacity in response to real-time changes in resource utilization.</p> </li> <li> <p>Amazon EC2 Auto Scaling consumes data points for the load metric over the last 14 days and creates an hourly load forecast for predictive scaling. (A minimum of 24 hours of data is required.)</p> </li> <li> <p>After creating the load forecast, Amazon EC2 Auto Scaling determines when to reduce or increase the capacity of your Auto Scaling group in each hour of the forecast period so that the average number of requests received by each instance is as close to 1000 requests per minute as possible at all times.</p> </li> </ul> <p>For information about using custom metrics with predictive scaling, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
              ),
            ).array(),
          ),
        ).and(
          type('unknown').describe(
            '<p>This structure includes the metrics and target utilization to use for predictive scaling. </p> <p>This is an array, but we currently only support a single metric specification. That is, you can specify a target value and a single metric pair, or a target value and one scaling metric and one load metric.</p>',
          ),
        ),
        'Mode?': type(PredictiveScalingModeSchema).and(
          type('unknown').describe(
            'The predictive scaling mode. Defaults to <code>ForecastOnly</code> if not specified.',
          ),
        ),
        'SchedulingBufferTime?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).and(
          type('unknown').describe(
            '<p>The amount of time, in seconds, by which the instance launch time can be advanced. For example, the forecast says to add capacity at 10:00 AM, and you choose to pre-launch instances by 5 minutes. In that case, the instances will be launched at 9:55 AM. The intention is to give resources time to be provisioned. It can take a few minutes to launch an EC2 instance. The actual amount of time required depends on several factors, such as the size of the instance and whether there are startup scripts to complete. </p> <p>The value must be less than the forecast interval duration of 3600 seconds (60 minutes). Defaults to 300 seconds if not specified. </p>',
          ),
        ),
        'MaxCapacityBreachBehavior?': type(PredictiveScalingMaxCapacityBreachBehaviorSchema).and(
          type('unknown').describe(
            '<p>Defines the behavior that should be applied if the forecast capacity approaches or exceeds the maximum capacity of the Auto Scaling group. Defaults to <code>HonorMaxCapacity</code> if not specified.</p> <p>The following are possible values:</p> <ul> <li> <p> <code>HonorMaxCapacity</code> - Amazon EC2 Auto Scaling cannot scale out capacity higher than the maximum capacity. The maximum capacity is enforced as a hard limit. </p> </li> <li> <p> <code>IncreaseMaxCapacity</code> - Amazon EC2 Auto Scaling can scale out capacity higher than the maximum capacity when the forecast capacity is close to or exceeds the maximum capacity. The upper limit is determined by the forecasted capacity and the value for <code>MaxCapacityBuffer</code>.</p> </li> </ul>',
          ),
        ),
        'MaxCapacityBuffer?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0 & number.integer <= 100'),
        ).and(
          type('unknown').describe(
            '<p>The size of the capacity buffer to use when the forecast capacity is close to or exceeds the maximum capacity. The value is specified as a percentage relative to the forecast capacity. For example, if the buffer is 10, this means a 10 percent buffer, such that if the forecast capacity is 50, and the maximum capacity is 40, then the effective maximum capacity is 55.</p> <p>If set to 0, Amazon EC2 Auto Scaling may scale capacity higher than the maximum capacity to equal but not exceed forecast capacity. </p> <p>Required if the <code>MaxCapacityBreachBehavior</code> property is set to <code>IncreaseMaxCapacity</code>, and cannot be used otherwise.</p>',
          ),
        ),
      }).describe(
        'Represents a predictive scaling policy configuration to use with Amazon EC2 Auto Scaling.',
      ),
      Action: "'PutScalingPolicy'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionPutScalingPolicyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'PutScalingPolicy'", Version: "'2011-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionPutScheduledUpdateGroupActionHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      ScheduledActionName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'Time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'StartTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'EndTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'Recurrence?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'MinSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'MaxSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'DesiredCapacity?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'TimeZone?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      Action: "'PutScheduledUpdateGroupAction'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionPutScheduledUpdateGroupActionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'PutScheduledUpdateGroupAction'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionPutWarmPoolHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'MaxGroupPreparedCapacity?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'MinSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'PoolState?': "'Stopped' | 'Running' | 'Hibernated'",
      'InstanceReusePolicy?': type({
        'ReuseOnScaleIn?': type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).and(
          type('unknown').describe(
            'Specifies whether instances in the Auto Scaling group can be returned to the warm pool on scale in. ',
          ),
        ),
      }).describe(
        '<p>Describes an instance reuse policy for a warm pool. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html">Warm pools for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      ),
      Action: "'PutWarmPool'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionPutWarmPoolHandler = defineHandler({
  query: { '~standard': type({ Action: "'PutWarmPool'", Version: "'2011-01-01'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionRecordLifecycleActionHeartbeatHandler = defineHandler({
  query: {
    '~standard': type({
      LifecycleHookName: type('string')
        .and(/[A-Za-z0-9\-_\/]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      'LifecycleActionToken?': type('string').narrow(
        (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
      ),
      'InstanceId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
      Action: "'RecordLifecycleActionHeartbeat'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionRecordLifecycleActionHeartbeatHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'RecordLifecycleActionHeartbeat'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionResumeProcessesHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'ScalingProcesses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen255Schema).array(),
      ),
      Action: "'ResumeProcesses'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionResumeProcessesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ResumeProcesses'", Version: "'2011-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionRollbackInstanceRefreshHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      Action: "'RollbackInstanceRefresh'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionRollbackInstanceRefreshHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'RollbackInstanceRefresh'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSetDesiredCapacityHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      DesiredCapacity: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'HonorCooldown?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'SetDesiredCapacity'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSetDesiredCapacityHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'SetDesiredCapacity'", Version: "'2011-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSetInstanceHealthHandler = defineHandler({
  query: {
    '~standard': type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
      HealthStatus: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      'ShouldRespectGracePeriod?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      Action: "'SetInstanceHealth'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSetInstanceHealthHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'SetInstanceHealth'", Version: "'2011-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSetInstanceProtectionHandler = defineHandler({
  query: {
    '~standard': type({
      InstanceIds: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen19Schema).array(),
      ),
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      ProtectedFromScaleIn: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'SetInstanceProtection'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSetInstanceProtectionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'SetInstanceProtection'", Version: "'2011-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionStartInstanceRefreshHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'Strategy?': "'Rolling'",
      'DesiredConfiguration?': type({
        'LaunchTemplate?': type(LaunchTemplateSpecificationSchema).and(
          type('unknown').describe(
            'Describes the launch template and the version of the launch template that Amazon EC2 Auto Scaling uses to launch Amazon EC2 instances. For more information about launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchTemplates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
          ),
        ),
        'MixedInstancesPolicy?': type(
          type({
            'LaunchTemplate?': type(
              type({
                'LaunchTemplateSpecification?': type(LaunchTemplateSpecificationSchema).and(
                  type('unknown').describe('The launch template.'),
                ),
                'Overrides?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'InstanceType?': type(XmlStringMaxLen255Schema).and(
                          type('unknown').describe(
                            '<p>The instance type, such as <code>m3.xlarge</code>. You must specify an instance type that is supported in your requested Region and Availability Zones. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>You can specify up to 40 instance types per Auto Scaling group.</p>',
                          ),
                        ),
                        'WeightedCapacity?': type(XmlStringMaxLen32Schema).and(
                          type('unknown').describe(
                            '<p>If you provide a list of instance types to use, you can specify the number of capacity units provided by each instance type in terms of virtual CPUs, memory, storage, throughput, or other relative performance characteristic. When a Spot or On-Demand Instance is launched, the capacity units count toward the desired capacity. Amazon EC2 Auto Scaling launches instances until the desired capacity is totally fulfilled, even if this results in an overage. For example, if there are two units remaining to fulfill capacity, and Amazon EC2 Auto Scaling can only launch an instance with a <code>WeightedCapacity</code> of five units, the instance is launched, and the desired capacity is exceeded by three units. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-instance-weighting.html">Configuring instance weighting for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. Value must be in the range of 1–999.</p> <p>If you specify a value for <code>WeightedCapacity</code> for one instance type, you must specify a value for <code>WeightedCapacity</code> for all of them.</p> <important> <p>Every Auto Scaling group has three size parameters (<code>DesiredCapacity</code>, <code>MaxSize</code>, and <code>MinSize</code>). Usually, you set these sizes based on a specific number of instances. However, if you configure a mixed instances policy that defines weights for the instance types, you must specify these sizes with the same units that you use for weighting instances. </p> </important>',
                          ),
                        ),
                        'LaunchTemplateSpecification?': type(LaunchTemplateSpecificationSchema).and(
                          type('unknown').describe(
                            '<p>Provides a launch template for the specified instance type or set of instance requirements. For example, some instance types might require a launch template with a different AMI. If not provided, Amazon EC2 Auto Scaling uses the launch template that\'s specified in the <code>LaunchTemplate</code> definition. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-launch-template-overrides.html">Specifying a different launch template for an instance type</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. </p> <p>You can specify up to 20 launch templates per Auto Scaling group. The launch templates specified in the overrides and in the <code>LaunchTemplate</code> definition count towards this limit.</p>',
                          ),
                        ),
                        'InstanceRequirements?': type(
                          type({
                            VCpuCount: type(
                              type({
                                Min: type(
                                  type('string')
                                    .pipe((data, ctx) => {
                                      const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                        ? Number(data)
                                        : Number.NaN
                                      return Number.isSafeInteger(value)
                                        ? value
                                        : ctx.error('an integer')
                                    })
                                    .to('number.integer >= 0'),
                                ).and(type('unknown').describe('The minimum number of vCPUs.')),
                                'Max?': type(
                                  type('string')
                                    .pipe((data, ctx) => {
                                      const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                        ? Number(data)
                                        : Number.NaN
                                      return Number.isSafeInteger(value)
                                        ? value
                                        : ctx.error('an integer')
                                    })
                                    .to('number.integer >= 0'),
                                ).and(type('unknown').describe('The maximum number of vCPUs.')),
                              }).describe(
                                'Specifies the minimum and maximum for the <code>VCpuCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                              ),
                            ).and(
                              type('unknown').describe(
                                'The minimum and maximum number of vCPUs for an instance type.',
                              ),
                            ),
                            MemoryMiB: type(
                              type({
                                Min: type(
                                  type('string')
                                    .pipe((data, ctx) => {
                                      const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                        ? Number(data)
                                        : Number.NaN
                                      return Number.isSafeInteger(value)
                                        ? value
                                        : ctx.error('an integer')
                                    })
                                    .to('number.integer >= 0'),
                                ).and(type('unknown').describe('The memory minimum in MiB.')),
                                'Max?': type(
                                  type('string')
                                    .pipe((data, ctx) => {
                                      const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                        ? Number(data)
                                        : Number.NaN
                                      return Number.isSafeInteger(value)
                                        ? value
                                        : ctx.error('an integer')
                                    })
                                    .to('number.integer >= 0'),
                                ).and(type('unknown').describe('The memory maximum in MiB.')),
                              }).describe(
                                'Specifies the minimum and maximum for the <code>MemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                              ),
                            ).and(
                              type('unknown').describe(
                                'The minimum and maximum instance memory size for an instance type, in MiB.',
                              ),
                            ),
                            'CpuManufacturers?': type(
                              type('unknown').pipe(
                                (data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                type(CpuManufacturerSchema).array(),
                              ),
                            ).and(
                              type('unknown').describe(
                                "<p>Lists which specific CPU manufacturers to include.</p> <ul> <li> <p>For instance types with Intel CPUs, specify <code>intel</code>.</p> </li> <li> <p>For instance types with AMD CPUs, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services CPUs, specify <code>amazon-web-services</code>.</p> </li> </ul> <note> <p>Don't confuse the CPU hardware manufacturer with the CPU hardware architecture. Instances will be launched with a compatible CPU architecture based on the Amazon Machine Image (AMI) that you specify in your launch template. </p> </note> <p>Default: Any manufacturer</p>",
                              ),
                            ),
                            'MemoryGiBPerVCpu?': type(
                              type({
                                'Min?': type(
                                  type('string')
                                    .pipe((data, ctx) => {
                                      const value =
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                                          ? Number(data)
                                          : Number.NaN
                                      return Number.isFinite(value) ? value : ctx.error('a number')
                                    })
                                    .to('number >= 0'),
                                ).and(type('unknown').describe('The memory minimum in GiB.')),
                                'Max?': type(
                                  type('string')
                                    .pipe((data, ctx) => {
                                      const value =
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                                          ? Number(data)
                                          : Number.NaN
                                      return Number.isFinite(value) ? value : ctx.error('a number')
                                    })
                                    .to('number >= 0'),
                                ).and(type('unknown').describe('The memory maximum in GiB.')),
                              }).describe(
                                'Specifies the minimum and maximum for the <code>MemoryGiBPerVCpu</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                              ),
                            ).and(
                              type('unknown').describe(
                                '<p>The minimum and maximum amount of memory per vCPU for an instance type, in GiB.</p> <p>Default: No minimum or maximum limits</p>',
                              ),
                            ),
                            'ExcludedInstanceTypes?': type(
                              type('unknown').pipe(
                                (data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                type(type(ExcludedInstanceSchema).array()).and(
                                  type('unknown[] <= 400'),
                                ),
                              ),
                            ).and(
                              type('unknown').describe(
                                "<p>The instance types to exclude. You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to exclude an instance family, type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>. </p> <p>For example, if you specify <code>c5*</code>, you are excluding the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will exclude all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>ExcludedInstanceTypes</code>, you can't specify <code>AllowedInstanceTypes</code>.</p> </note> <p>Default: No excluded instance types</p>",
                              ),
                            ),
                            'InstanceGenerations?': type(
                              type('unknown').pipe(
                                (data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                type(InstanceGenerationSchema).array(),
                              ),
                            ).and(
                              type('unknown').describe(
                                '<p>Indicates whether current or previous generation instance types are included.</p> <ul> <li> <p>For current generation instance types, specify <code>current</code>. The current generation includes EC2 instance types currently recommended for use. This typically includes the latest two to three generations in each instance family. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </li> <li> <p>For previous generation instance types, specify <code>previous</code>.</p> </li> </ul> <p>Default: Any current or previous generation</p>',
                              ),
                            ),
                            'SpotMaxPricePercentageOverLowestPrice?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                })
                                .to('number.integer >= 0'),
                            ).and(
                              type('unknown').describe(
                                '<p>The price protection threshold for Spot Instances. This is the maximum you’ll pay for a Spot Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>100</code> </p>',
                              ),
                            ),
                            'OnDemandMaxPricePercentageOverLowestPrice?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                })
                                .to('number.integer >= 0'),
                            ).and(
                              type('unknown').describe(
                                '<p>The price protection threshold for On-Demand Instances. This is the maximum you’ll pay for an On-Demand Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>20</code> </p>',
                              ),
                            ),
                            'BareMetal?': type(BareMetalSchema).and(
                              type('unknown').describe(
                                '<p>Indicates whether bare metal instance types are included, excluded, or required.</p> <p>Default: <code>excluded</code> </p>',
                              ),
                            ),
                            'BurstablePerformance?': type(BurstablePerformanceSchema).and(
                              type('unknown').describe(
                                '<p>Indicates whether burstable performance instance types are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>excluded</code> </p>',
                              ),
                            ),
                            'RequireHibernateSupport?': type(
                              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                              ),
                            ).and(
                              type('unknown').describe(
                                '<p>Indicates whether instance types must provide On-Demand Instance hibernation support.</p> <p>Default: <code>false</code> </p>',
                              ),
                            ),
                            'NetworkInterfaceCount?': type(
                              type({
                                'Min?': type(
                                  type('string')
                                    .pipe((data, ctx) => {
                                      const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                        ? Number(data)
                                        : Number.NaN
                                      return Number.isSafeInteger(value)
                                        ? value
                                        : ctx.error('an integer')
                                    })
                                    .to('number.integer >= 0'),
                                ).and(
                                  type('unknown').describe(
                                    'The minimum number of network interfaces.',
                                  ),
                                ),
                                'Max?': type(
                                  type('string')
                                    .pipe((data, ctx) => {
                                      const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                        ? Number(data)
                                        : Number.NaN
                                      return Number.isSafeInteger(value)
                                        ? value
                                        : ctx.error('an integer')
                                    })
                                    .to('number.integer >= 0'),
                                ).and(
                                  type('unknown').describe(
                                    'The maximum number of network interfaces.',
                                  ),
                                ),
                              }).describe(
                                'Specifies the minimum and maximum for the <code>NetworkInterfaceCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                              ),
                            ).and(
                              type('unknown').describe(
                                '<p>The minimum and maximum number of network interfaces for an instance type.</p> <p>Default: No minimum or maximum limits</p>',
                              ),
                            ),
                            'LocalStorage?': type(LocalStorageSchema).and(
                              type('unknown').describe(
                                '<p>Indicates whether instance types with instance store volumes are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>included</code> </p>',
                              ),
                            ),
                            'LocalStorageTypes?': type(
                              type('unknown').pipe(
                                (data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                type(LocalStorageTypeSchema).array(),
                              ),
                            ).and(
                              type('unknown').describe(
                                '<p>Indicates the type of local storage that is required.</p> <ul> <li> <p>For instance types with hard disk drive (HDD) storage, specify <code>hdd</code>.</p> </li> <li> <p>For instance types with solid state drive (SSD) storage, specify <code>ssd</code>.</p> </li> </ul> <p>Default: Any local storage type</p>',
                              ),
                            ),
                            'TotalLocalStorageGB?': type(
                              type({
                                'Min?': type(
                                  type('string')
                                    .pipe((data, ctx) => {
                                      const value =
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                                          ? Number(data)
                                          : Number.NaN
                                      return Number.isFinite(value) ? value : ctx.error('a number')
                                    })
                                    .to('number >= 0'),
                                ).and(type('unknown').describe('The storage minimum in GB.')),
                                'Max?': type(
                                  type('string')
                                    .pipe((data, ctx) => {
                                      const value =
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                                          ? Number(data)
                                          : Number.NaN
                                      return Number.isFinite(value) ? value : ctx.error('a number')
                                    })
                                    .to('number >= 0'),
                                ).and(type('unknown').describe('The storage maximum in GB.')),
                              }).describe(
                                'Specifies the minimum and maximum for the <code>TotalLocalStorageGB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                              ),
                            ).and(
                              type('unknown').describe(
                                '<p>The minimum and maximum total local storage size for an instance type, in GB.</p> <p>Default: No minimum or maximum limits</p>',
                              ),
                            ),
                            'BaselineEbsBandwidthMbps?': type(
                              type({
                                'Min?': type(
                                  type('string')
                                    .pipe((data, ctx) => {
                                      const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                        ? Number(data)
                                        : Number.NaN
                                      return Number.isSafeInteger(value)
                                        ? value
                                        : ctx.error('an integer')
                                    })
                                    .to('number.integer >= 0'),
                                ).and(type('unknown').describe('The minimum value in Mbps.')),
                                'Max?': type(
                                  type('string')
                                    .pipe((data, ctx) => {
                                      const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                        ? Number(data)
                                        : Number.NaN
                                      return Number.isSafeInteger(value)
                                        ? value
                                        : ctx.error('an integer')
                                    })
                                    .to('number.integer >= 0'),
                                ).and(type('unknown').describe('The maximum value in Mbps.')),
                              }).describe(
                                'Specifies the minimum and maximum for the <code>BaselineEbsBandwidthMbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                              ),
                            ).and(
                              type('unknown').describe(
                                '<p>The minimum and maximum baseline bandwidth performance for an instance type, in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS–optimized instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: No minimum or maximum limits</p>',
                              ),
                            ),
                            'AcceleratorTypes?': type(
                              type('unknown').pipe(
                                (data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                type(AcceleratorTypeSchema).array(),
                              ),
                            ).and(
                              type('unknown').describe(
                                '<p>Lists the accelerator types that must be on an instance type.</p> <ul> <li> <p>For instance types with GPU accelerators, specify <code>gpu</code>.</p> </li> <li> <p>For instance types with FPGA accelerators, specify <code>fpga</code>.</p> </li> <li> <p>For instance types with inference accelerators, specify <code>inference</code>.</p> </li> </ul> <p>Default: Any accelerator type</p>',
                              ),
                            ),
                            'AcceleratorCount?': type(
                              type({
                                'Min?': type(
                                  type('string')
                                    .pipe((data, ctx) => {
                                      const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                        ? Number(data)
                                        : Number.NaN
                                      return Number.isSafeInteger(value)
                                        ? value
                                        : ctx.error('an integer')
                                    })
                                    .to('number.integer >= 0'),
                                ).and(type('unknown').describe('The minimum value.')),
                                'Max?': type(
                                  type('string')
                                    .pipe((data, ctx) => {
                                      const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                        ? Number(data)
                                        : Number.NaN
                                      return Number.isSafeInteger(value)
                                        ? value
                                        : ctx.error('an integer')
                                    })
                                    .to('number.integer >= 0'),
                                ).and(type('unknown').describe('The maximum value.')),
                              }).describe(
                                'Specifies the minimum and maximum for the <code>AcceleratorCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                              ),
                            ).and(
                              type('unknown').describe(
                                '<p>The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) for an instance type.</p> <p>To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.</p> <p>Default: No minimum or maximum limits</p>',
                              ),
                            ),
                            'AcceleratorManufacturers?': type(
                              type('unknown').pipe(
                                (data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                type(AcceleratorManufacturerSchema).array(),
                              ),
                            ).and(
                              type('unknown').describe(
                                '<p>Indicates whether instance types must have accelerators by specific manufacturers.</p> <ul> <li> <p>For instance types with NVIDIA devices, specify <code>nvidia</code>.</p> </li> <li> <p>For instance types with AMD devices, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services devices, specify <code>amazon-web-services</code>.</p> </li> <li> <p>For instance types with Xilinx devices, specify <code>xilinx</code>.</p> </li> </ul> <p>Default: Any manufacturer</p>',
                              ),
                            ),
                            'AcceleratorNames?': type(
                              type('unknown').pipe(
                                (data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                type(AcceleratorNameSchema).array(),
                              ),
                            ).and(
                              type('unknown').describe(
                                '<p>Lists the accelerators that must be on an instance type.</p> <ul> <li> <p>For instance types with NVIDIA A100 GPUs, specify <code>a100</code>.</p> </li> <li> <p>For instance types with NVIDIA V100 GPUs, specify <code>v100</code>.</p> </li> <li> <p>For instance types with NVIDIA K80 GPUs, specify <code>k80</code>.</p> </li> <li> <p>For instance types with NVIDIA T4 GPUs, specify <code>t4</code>.</p> </li> <li> <p>For instance types with NVIDIA M60 GPUs, specify <code>m60</code>.</p> </li> <li> <p>For instance types with AMD Radeon Pro V520 GPUs, specify <code>radeon-pro-v520</code>.</p> </li> <li> <p>For instance types with Xilinx VU9P FPGAs, specify <code>vu9p</code>.</p> </li> </ul> <p>Default: Any accelerator</p>',
                              ),
                            ),
                            'AcceleratorTotalMemoryMiB?': type(
                              type({
                                'Min?': type(
                                  type('string')
                                    .pipe((data, ctx) => {
                                      const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                        ? Number(data)
                                        : Number.NaN
                                      return Number.isSafeInteger(value)
                                        ? value
                                        : ctx.error('an integer')
                                    })
                                    .to('number.integer >= 0'),
                                ).and(type('unknown').describe('The memory minimum in MiB.')),
                                'Max?': type(
                                  type('string')
                                    .pipe((data, ctx) => {
                                      const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                        ? Number(data)
                                        : Number.NaN
                                      return Number.isSafeInteger(value)
                                        ? value
                                        : ctx.error('an integer')
                                    })
                                    .to('number.integer >= 0'),
                                ).and(type('unknown').describe('The memory maximum in MiB.')),
                              }).describe(
                                'Specifies the minimum and maximum for the <code>AcceleratorTotalMemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                              ),
                            ).and(
                              type('unknown').describe(
                                '<p>The minimum and maximum total memory size for the accelerators on an instance type, in MiB.</p> <p>Default: No minimum or maximum limits</p>',
                              ),
                            ),
                            'NetworkBandwidthGbps?': type(
                              type({
                                'Min?': type(
                                  type('string')
                                    .pipe((data, ctx) => {
                                      const value =
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                                          ? Number(data)
                                          : Number.NaN
                                      return Number.isFinite(value) ? value : ctx.error('a number')
                                    })
                                    .to('number >= 0'),
                                ).and(
                                  type('unknown').describe(
                                    'The minimum amount of network bandwidth, in gigabits per second (Gbps).',
                                  ),
                                ),
                                'Max?': type(
                                  type('string')
                                    .pipe((data, ctx) => {
                                      const value =
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                                          ? Number(data)
                                          : Number.NaN
                                      return Number.isFinite(value) ? value : ctx.error('a number')
                                    })
                                    .to('number >= 0'),
                                ).and(
                                  type('unknown').describe(
                                    'The maximum amount of network bandwidth, in gigabits per second (Gbps).',
                                  ),
                                ),
                              }).describe(
                                '<p>Specifies the minimum and maximum for the <code>NetworkBandwidthGbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.</p> <note> <p>Setting the minimum bandwidth does not guarantee that your instance will achieve the minimum bandwidth. Amazon EC2 will identify instance types that support the specified minimum bandwidth, but the actual bandwidth of your instance might go below the specified minimum at times. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html#available-instance-bandwidth">Available instance bandwidth</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
                              ),
                            ).and(
                              type('unknown').describe(
                                '<p>The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).</p> <p>Default: No minimum or maximum limits</p>',
                              ),
                            ),
                            'AllowedInstanceTypes?': type(
                              type('unknown').pipe(
                                (data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                type(type(AllowedInstanceTypeSchema).array()).and(
                                  type('unknown[] <= 400'),
                                ),
                              ),
                            ).and(
                              type('unknown').describe(
                                "<p>The instance types to apply your specified attributes against. All other instance types are ignored, even if they match your specified attributes.</p> <p>You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to allow an instance type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>.</p> <p>For example, if you specify <code>c5*</code>, Amazon EC2 Auto Scaling will allow the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will allow all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>AllowedInstanceTypes</code>, you can't specify <code>ExcludedInstanceTypes</code>.</p> </note> <p>Default: All instance types</p>",
                              ),
                            ),
                          }).describe(
                            '<p>The attributes for the instance types for a mixed instances policy. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>When you specify multiple attributes, you get instance types that satisfy all of the specified attributes. If you specify multiple values for an attribute, you get instance types that satisfy any of the specified values.</p> <p>To limit the list of instance types from which Amazon EC2 Auto Scaling can identify matching instance types, you can use one of the following parameters, but not both in the same request:</p> <ul> <li> <p> <code>AllowedInstanceTypes</code> - The instance types to include in the list. All other instance types are ignored, even if they match your specified attributes.</p> </li> <li> <p> <code>ExcludedInstanceTypes</code> - The instance types to exclude from the list, even if they match your specified attributes.</p> </li> </ul> <note> <p>You must specify <code>VCpuCount</code> and <code>MemoryMiB</code>. All other attributes are optional. Any unspecified optional attribute is set to its default.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-instance-type-requirements.html">Creating an Auto Scaling group using attribute-based instance type selection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. For help determining which instance types match your attributes before you apply them to your Auto Scaling group, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html#ec2fleet-get-instance-types-from-instance-requirements">Preview instance types with specified attributes</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p>',
                          ),
                        ).and(
                          type('unknown').describe(
                            "<p>The instance requirements. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>You can specify up to four separate sets of instance requirements per Auto Scaling group. This is useful for provisioning instances from different Amazon Machine Images (AMIs) in the same Auto Scaling group. To do this, create the AMIs and create a new launch template for each AMI. Then, create a compatible set of instance requirements for each launch template. </p> <note> <p>If you specify <code>InstanceRequirements</code>, you can't specify <code>InstanceType</code>.</p> </note>",
                          ),
                        ),
                      }).describe(
                        "<p>Use this structure to let Amazon EC2 Auto Scaling do the following when the Auto Scaling group has a mixed instances policy:</p> <ul> <li> <p>Override the instance type that is specified in the launch template.</p> </li> <li> <p>Use multiple instance types.</p> </li> </ul> <p>Specify the instance types that you want, or define your instance requirements instead and let Amazon EC2 Auto Scaling provision the available instance types that meet your requirements. This can provide Amazon EC2 Auto Scaling with a larger selection of instance types to choose from when fulfilling Spot and On-Demand capacities. You can view which instance types are matched before you apply the instance requirements to your Auto Scaling group.</p> <p>After you define your instance requirements, you don't have to keep updating these settings to get new EC2 instance types automatically. Amazon EC2 Auto Scaling uses the instance requirements of the Auto Scaling group to determine whether a new EC2 instance type can be used.</p>",
                      ),
                    ).array(),
                  ),
                ).and(
                  type('unknown').describe(
                    'Any properties that you specify override the same properties in the launch template.',
                  ),
                ),
              }).describe(
                'Use this structure to specify the launch templates and instance types (overrides) for a mixed instances policy.',
              ),
            ).and(
              type('unknown').describe(
                'One or more launch templates and the instance types (overrides) that are used to launch EC2 instances to fulfill On-Demand and Spot capacities.',
              ),
            ),
            'InstancesDistribution?': type(
              type({
                'OnDemandAllocationStrategy?': type(XmlStringSchema).and(
                  type('unknown').describe(
                    "<p>The allocation strategy to apply to your On-Demand Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>lowest-price</dt> <dd> <p>Uses price to determine which instance types are the highest priority, launching the lowest priced instance types within an Availability Zone first. This is the default value for Auto Scaling groups that specify <a>InstanceRequirements</a>. </p> </dd> <dt>prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling launches your highest priority instance types first. If all your On-Demand capacity cannot be fulfilled using your highest priority instance type, then Amazon EC2 Auto Scaling launches the remaining capacity using the second priority instance type, and so on. This is the default value for Auto Scaling groups that don't specify <a>InstanceRequirements</a> and cannot be used for groups that do.</p> </dd> </dl>",
                  ),
                ),
                'OnDemandBaseCapacity?': type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).and(
                  type('unknown').describe(
                    "<p>The minimum amount of the Auto Scaling group's capacity that must be fulfilled by On-Demand Instances. This base portion is launched first as your group scales.</p> <p>This number has the same unit of measurement as the group's desired capacity. If you change the default unit of measurement (number of instances) by specifying weighted capacity values in your launch template overrides list, or by changing the default desired capacity type setting of the group, you must specify this number using the same unit of measurement.</p> <p>Default: 0</p>",
                  ),
                ),
                'OnDemandPercentageAboveBaseCapacity?': type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).and(
                  type('unknown').describe(
                    '<p>Controls the percentages of On-Demand Instances and Spot Instances for your additional capacity beyond <code>OnDemandBaseCapacity</code>. Expressed as a number (for example, 20 specifies 20% On-Demand Instances, 80% Spot Instances). If set to 100, only On-Demand Instances are used.</p> <p>Default: 100</p>',
                  ),
                ),
                'SpotAllocationStrategy?': type(XmlStringSchema).and(
                  type('unknown').describe(
                    '<p>The allocation strategy to apply to your Spot Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>capacity-optimized</dt> <dd> <p>Requests Spot Instances using pools that are optimally chosen based on the available Spot capacity. This strategy has the lowest risk of interruption. To give certain instance types a higher chance of launching first, use <code>capacity-optimized-prioritized</code>.</p> </dd> <dt>capacity-optimized-prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling honors the instance type priorities on a best effort basis but optimizes for capacity first. Note that if the On-Demand allocation strategy is set to <code>prioritized</code>, the same priority is applied when fulfilling On-Demand capacity. This is not a valid value for Auto Scaling groups that specify <a>InstanceRequirements</a>.</p> </dd> <dt>lowest-price</dt> <dd> <p>Requests Spot Instances using the lowest priced pools within an Availability Zone, across the number of Spot pools that you specify for the <code>SpotInstancePools</code> property. To ensure that your desired capacity is met, you might receive Spot Instances from several pools. This is the default value, but it might lead to high interruption rates because this strategy only considers instance price and not available capacity.</p> </dd> <dt>price-capacity-optimized (recommended)</dt> <dd> <p>The price and capacity optimized allocation strategy looks at both price and capacity to select the Spot Instance pools that are the least likely to be interrupted and have the lowest possible price.</p> </dd> </dl>',
                  ),
                ),
                'SpotInstancePools?': type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).and(
                  type('unknown').describe(
                    '<p>The number of Spot Instance pools across which to allocate your Spot Instances. The Spot pools are determined from the different instance types in the overrides. Valid only when the <code>SpotAllocationStrategy</code> is <code>lowest-price</code>. Value must be in the range of 1–20.</p> <p>Default: 2</p>',
                  ),
                ),
                'SpotMaxPrice?': type(MixedInstanceSpotPriceSchema).and(
                  type('unknown').describe(
                    '<p>The maximum price per unit hour that you are willing to pay for a Spot Instance. If your maximum price is lower than the Spot price for the instance types that you selected, your Spot Instances are not launched. We do not recommend specifying a maximum price because it can lead to increased interruptions. When Spot Instances launch, you pay the current Spot price. To remove a maximum price that you previously set, include the property but specify an empty string ("") for the value.</p> <important> <p>If you specify a maximum price, your instances will be interrupted more frequently than if you do not specify one.</p> </important> <p>Valid Range: Minimum value of 0.001</p>',
                  ),
                ),
              }).describe(
                'Use this structure to specify the distribution of On-Demand Instances and Spot Instances and the allocation strategies used to fulfill On-Demand and Spot capacities for a mixed instances policy.',
              ),
            ).and(type('unknown').describe('The instances distribution.')),
          }).describe(
            '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
          ),
        ).and(
          type('unknown').describe(
            '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
          ),
        ),
      }).describe(
        '<p>Describes the desired configuration for an instance refresh. </p> <p>If you specify a desired configuration, you must specify either a <code>LaunchTemplate</code> or a <code>MixedInstancesPolicy</code>. </p>',
      ),
      'Preferences?': type({
        'MinHealthyPercentage?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0 & number.integer <= 100'),
        ).and(
          type('unknown').describe(
            "<p>The amount of capacity in the Auto Scaling group that must pass your group's health checks to allow the operation to continue. The value is expressed as a percentage of the desired capacity of the Auto Scaling group (rounded up to the nearest integer). The default is <code>90</code>.</p> <p>Setting the minimum healthy percentage to 100 percent limits the rate of replacement to one instance at a time. In contrast, setting it to 0 percent has the effect of replacing all instances at the same time. </p>",
          ),
        ),
        'InstanceWarmup?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).and(
          type('unknown').describe(
            '<p>A time period, in seconds, during which an instance refresh waits before moving on to replacing the next instance after a new instance enters the <code>InService</code> state.</p> <p>This property is not required for normal usage. Instead, use the <code>DefaultInstanceWarmup</code> property of the Auto Scaling group. The <code>InstanceWarmup</code> and <code>DefaultInstanceWarmup</code> properties work the same way. Only specify this property if you must override the <code>DefaultInstanceWarmup</code> property. </p> <p> If you do not specify this property, the instance warmup by default is the value of the <code>DefaultInstanceWarmup</code> property, if defined (which is recommended in all cases), or the <code>HealthCheckGracePeriod</code> property otherwise.</p>',
          ),
        ),
        'CheckpointPercentages?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
            ).array(),
          ),
        ).and(
          type('unknown').describe(
            '<p>(Optional) Threshold values for each checkpoint in ascending order. Each number must be unique. To replace all instances in the Auto Scaling group, the last number in the array must be <code>100</code>.</p> <p>For usage examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-adding-checkpoints-instance-refresh.html">Adding checkpoints to an instance refresh</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
          ),
        ),
        'CheckpointDelay?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0 & number.integer <= 172800'),
        ).and(
          type('unknown').describe(
            '(Optional) The amount of time, in seconds, to wait after a checkpoint before continuing. This property is optional, but if you specify a value for it, you must also specify a value for <code>CheckpointPercentages</code>. If you specify a value for <code>CheckpointPercentages</code> and not for <code>CheckpointDelay</code>, the <code>CheckpointDelay</code> defaults to <code>3600</code> (1 hour). ',
          ),
        ),
        'SkipMatching?': type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).and(
          type('unknown').describe(
            '<p>(Optional) Indicates whether skip matching is enabled. If enabled (<code>true</code>), then Amazon EC2 Auto Scaling skips replacing instances that match the desired configuration. If no desired configuration is specified, then it skips replacing instances that have the same launch template and instance types that the Auto Scaling group was using before the start of the instance refresh. The default is <code>false</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-refresh-skip-matching.html">Use an instance refresh with skip matching</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
          ),
        ),
        'AutoRollback?': type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).and(
          type('unknown').describe(
            '<p>(Optional) Indicates whether to roll back the Auto Scaling group to its previous configuration if the instance refresh fails or a CloudWatch alarm threshold is met. The default is <code>false</code>.</p> <p>A rollback is not supported in the following situations: </p> <ul> <li> <p>There is no desired configuration specified for the instance refresh.</p> </li> <li> <p>The Auto Scaling group has a launch template that uses an Amazon Web Services Systems Manager parameter instead of an AMI ID for the <code>ImageId</code> property.</p> </li> <li> <p>The Auto Scaling group uses the launch template\'s <code>$Latest</code> or <code>$Default</code> version.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html">Undo changes with a rollback</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
          ),
        ),
        'ScaleInProtectedInstances?': type(ScaleInProtectedInstancesSchema).and(
          type('unknown').describe(
            '<p>Choose the behavior that you want Amazon EC2 Auto Scaling to use if instances protected from scale in are found. </p> <p>The following lists the valid values:</p> <dl> <dt>Refresh</dt> <dd> <p>Amazon EC2 Auto Scaling replaces instances that are protected from scale in.</p> </dd> <dt>Ignore</dt> <dd> <p>Amazon EC2 Auto Scaling ignores instances that are protected from scale in and continues to replace instances that are not protected.</p> </dd> <dt>Wait (default)</dt> <dd> <p>Amazon EC2 Auto Scaling waits one hour for you to remove scale-in protection. Otherwise, the instance refresh will fail.</p> </dd> </dl>',
          ),
        ),
        'StandbyInstances?': type(StandbyInstancesSchema).and(
          type('unknown').describe(
            '<p>Choose the behavior that you want Amazon EC2 Auto Scaling to use if instances in <code>Standby</code> state are found.</p> <p>The following lists the valid values:</p> <dl> <dt>Terminate</dt> <dd> <p>Amazon EC2 Auto Scaling terminates instances that are in <code>Standby</code>.</p> </dd> <dt>Ignore</dt> <dd> <p>Amazon EC2 Auto Scaling ignores instances that are in <code>Standby</code> and continues to replace instances that are in the <code>InService</code> state.</p> </dd> <dt>Wait (default)</dt> <dd> <p>Amazon EC2 Auto Scaling waits one hour for you to return the instances to service. Otherwise, the instance refresh will fail.</p> </dd> </dl>',
          ),
        ),
        'AlarmSpecification?': type(
          type({
            'Alarms?': type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(XmlStringMaxLen255Schema).array(),
              ),
            ).and(
              type('unknown').describe(
                'The names of one or more CloudWatch alarms to monitor for the instance refresh. You can specify up to 10 alarms.',
              ),
            ),
          }).describe(
            'Specifies the CloudWatch alarm specification to use in an instance refresh.',
          ),
        ).and(
          type('unknown').describe(
            '(Optional) The CloudWatch alarm specification. CloudWatch alarms can be used to identify any issues and fail the operation if an alarm threshold is met.',
          ),
        ),
      }).describe('Describes the preferences for an instance refresh.'),
      Action: "'StartInstanceRefresh'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionStartInstanceRefreshHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'StartInstanceRefresh'", Version: "'2011-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSuspendProcessesHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'ScalingProcesses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen255Schema).array(),
      ),
      Action: "'SuspendProcesses'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSuspendProcessesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'SuspendProcesses'", Version: "'2011-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionTerminateInstanceInAutoScalingGroupHandler = defineHandler({
  query: {
    '~standard': type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
      ShouldDecrementDesiredCapacity: type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      Action: "'TerminateInstanceInAutoScalingGroup'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionTerminateInstanceInAutoScalingGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'TerminateInstanceInAutoScalingGroup'", Version: "'2011-01-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionUpdateAutoScalingGroupHandler = defineHandler({
  query: {
    '~standard': type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'LaunchConfigurationName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'LaunchTemplate?': type({
        'LaunchTemplateId?': type(XmlStringMaxLen255Schema).and(
          type('unknown').describe(
            '<p>The ID of the launch template. To get the template ID, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
          ),
        ),
        'LaunchTemplateName?': type(LaunchTemplateNameSchema).and(
          type('unknown').describe(
            '<p>The name of the launch template. To get the template name, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
          ),
        ),
        'Version?': type(XmlStringMaxLen255Schema).and(
          type('unknown').describe(
            'The version number, <code>$Latest</code>, or <code>$Default</code>. To get the version number, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplateVersions.html">DescribeLaunchTemplateVersions</a> API operation. New launch template versions can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplateVersion.html">CreateLaunchTemplateVersion</a> API. If the value is <code>$Latest</code>, Amazon EC2 Auto Scaling selects the latest version of the launch template when launching instances. If the value is <code>$Default</code>, Amazon EC2 Auto Scaling selects the default version of the launch template when launching instances. The default value is <code>$Default</code>.',
          ),
        ),
      }).describe(
        'Describes the launch template and the version of the launch template that Amazon EC2 Auto Scaling uses to launch Amazon EC2 instances. For more information about launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchTemplates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
      ),
      'MixedInstancesPolicy?': type({
        'LaunchTemplate?': type(
          type({
            'LaunchTemplateSpecification?': type(LaunchTemplateSpecificationSchema).and(
              type('unknown').describe('The launch template.'),
            ),
            'Overrides?': type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'InstanceType?': type(XmlStringMaxLen255Schema).and(
                      type('unknown').describe(
                        '<p>The instance type, such as <code>m3.xlarge</code>. You must specify an instance type that is supported in your requested Region and Availability Zones. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>You can specify up to 40 instance types per Auto Scaling group.</p>',
                      ),
                    ),
                    'WeightedCapacity?': type(XmlStringMaxLen32Schema).and(
                      type('unknown').describe(
                        '<p>If you provide a list of instance types to use, you can specify the number of capacity units provided by each instance type in terms of virtual CPUs, memory, storage, throughput, or other relative performance characteristic. When a Spot or On-Demand Instance is launched, the capacity units count toward the desired capacity. Amazon EC2 Auto Scaling launches instances until the desired capacity is totally fulfilled, even if this results in an overage. For example, if there are two units remaining to fulfill capacity, and Amazon EC2 Auto Scaling can only launch an instance with a <code>WeightedCapacity</code> of five units, the instance is launched, and the desired capacity is exceeded by three units. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-instance-weighting.html">Configuring instance weighting for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. Value must be in the range of 1–999.</p> <p>If you specify a value for <code>WeightedCapacity</code> for one instance type, you must specify a value for <code>WeightedCapacity</code> for all of them.</p> <important> <p>Every Auto Scaling group has three size parameters (<code>DesiredCapacity</code>, <code>MaxSize</code>, and <code>MinSize</code>). Usually, you set these sizes based on a specific number of instances. However, if you configure a mixed instances policy that defines weights for the instance types, you must specify these sizes with the same units that you use for weighting instances. </p> </important>',
                      ),
                    ),
                    'LaunchTemplateSpecification?': type(LaunchTemplateSpecificationSchema).and(
                      type('unknown').describe(
                        '<p>Provides a launch template for the specified instance type or set of instance requirements. For example, some instance types might require a launch template with a different AMI. If not provided, Amazon EC2 Auto Scaling uses the launch template that\'s specified in the <code>LaunchTemplate</code> definition. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-launch-template-overrides.html">Specifying a different launch template for an instance type</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. </p> <p>You can specify up to 20 launch templates per Auto Scaling group. The launch templates specified in the overrides and in the <code>LaunchTemplate</code> definition count towards this limit.</p>',
                      ),
                    ),
                    'InstanceRequirements?': type(
                      type({
                        VCpuCount: type(
                          type({
                            Min: type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                })
                                .to('number.integer >= 0'),
                            ).and(type('unknown').describe('The minimum number of vCPUs.')),
                            'Max?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                })
                                .to('number.integer >= 0'),
                            ).and(type('unknown').describe('The maximum number of vCPUs.')),
                          }).describe(
                            'Specifies the minimum and maximum for the <code>VCpuCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                          ),
                        ).and(
                          type('unknown').describe(
                            'The minimum and maximum number of vCPUs for an instance type.',
                          ),
                        ),
                        MemoryMiB: type(
                          type({
                            Min: type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                })
                                .to('number.integer >= 0'),
                            ).and(type('unknown').describe('The memory minimum in MiB.')),
                            'Max?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                })
                                .to('number.integer >= 0'),
                            ).and(type('unknown').describe('The memory maximum in MiB.')),
                          }).describe(
                            'Specifies the minimum and maximum for the <code>MemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                          ),
                        ).and(
                          type('unknown').describe(
                            'The minimum and maximum instance memory size for an instance type, in MiB.',
                          ),
                        ),
                        'CpuManufacturers?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(CpuManufacturerSchema).array(),
                          ),
                        ).and(
                          type('unknown').describe(
                            "<p>Lists which specific CPU manufacturers to include.</p> <ul> <li> <p>For instance types with Intel CPUs, specify <code>intel</code>.</p> </li> <li> <p>For instance types with AMD CPUs, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services CPUs, specify <code>amazon-web-services</code>.</p> </li> </ul> <note> <p>Don't confuse the CPU hardware manufacturer with the CPU hardware architecture. Instances will be launched with a compatible CPU architecture based on the Amazon Machine Image (AMI) that you specify in your launch template. </p> </note> <p>Default: Any manufacturer</p>",
                          ),
                        ),
                        'MemoryGiBPerVCpu?': type(
                          type({
                            'Min?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value =
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                                      ? Number(data)
                                      : Number.NaN
                                  return Number.isFinite(value) ? value : ctx.error('a number')
                                })
                                .to('number >= 0'),
                            ).and(type('unknown').describe('The memory minimum in GiB.')),
                            'Max?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value =
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                                      ? Number(data)
                                      : Number.NaN
                                  return Number.isFinite(value) ? value : ctx.error('a number')
                                })
                                .to('number >= 0'),
                            ).and(type('unknown').describe('The memory maximum in GiB.')),
                          }).describe(
                            'Specifies the minimum and maximum for the <code>MemoryGiBPerVCpu</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                          ),
                        ).and(
                          type('unknown').describe(
                            '<p>The minimum and maximum amount of memory per vCPU for an instance type, in GiB.</p> <p>Default: No minimum or maximum limits</p>',
                          ),
                        ),
                        'ExcludedInstanceTypes?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(ExcludedInstanceSchema).array()).and(
                              type('unknown[] <= 400'),
                            ),
                          ),
                        ).and(
                          type('unknown').describe(
                            "<p>The instance types to exclude. You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to exclude an instance family, type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>. </p> <p>For example, if you specify <code>c5*</code>, you are excluding the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will exclude all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>ExcludedInstanceTypes</code>, you can't specify <code>AllowedInstanceTypes</code>.</p> </note> <p>Default: No excluded instance types</p>",
                          ),
                        ),
                        'InstanceGenerations?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(InstanceGenerationSchema).array(),
                          ),
                        ).and(
                          type('unknown').describe(
                            '<p>Indicates whether current or previous generation instance types are included.</p> <ul> <li> <p>For current generation instance types, specify <code>current</code>. The current generation includes EC2 instance types currently recommended for use. This typically includes the latest two to three generations in each instance family. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </li> <li> <p>For previous generation instance types, specify <code>previous</code>.</p> </li> </ul> <p>Default: Any current or previous generation</p>',
                          ),
                        ),
                        'SpotMaxPricePercentageOverLowestPrice?': type(
                          type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
                              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                            })
                            .to('number.integer >= 0'),
                        ).and(
                          type('unknown').describe(
                            '<p>The price protection threshold for Spot Instances. This is the maximum you’ll pay for a Spot Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>100</code> </p>',
                          ),
                        ),
                        'OnDemandMaxPricePercentageOverLowestPrice?': type(
                          type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
                              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                            })
                            .to('number.integer >= 0'),
                        ).and(
                          type('unknown').describe(
                            '<p>The price protection threshold for On-Demand Instances. This is the maximum you’ll pay for an On-Demand Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>20</code> </p>',
                          ),
                        ),
                        'BareMetal?': type(BareMetalSchema).and(
                          type('unknown').describe(
                            '<p>Indicates whether bare metal instance types are included, excluded, or required.</p> <p>Default: <code>excluded</code> </p>',
                          ),
                        ),
                        'BurstablePerformance?': type(BurstablePerformanceSchema).and(
                          type('unknown').describe(
                            '<p>Indicates whether burstable performance instance types are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>excluded</code> </p>',
                          ),
                        ),
                        'RequireHibernateSupport?': type(
                          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                          ),
                        ).and(
                          type('unknown').describe(
                            '<p>Indicates whether instance types must provide On-Demand Instance hibernation support.</p> <p>Default: <code>false</code> </p>',
                          ),
                        ),
                        'NetworkInterfaceCount?': type(
                          type({
                            'Min?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                })
                                .to('number.integer >= 0'),
                            ).and(
                              type('unknown').describe('The minimum number of network interfaces.'),
                            ),
                            'Max?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                })
                                .to('number.integer >= 0'),
                            ).and(
                              type('unknown').describe('The maximum number of network interfaces.'),
                            ),
                          }).describe(
                            'Specifies the minimum and maximum for the <code>NetworkInterfaceCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                          ),
                        ).and(
                          type('unknown').describe(
                            '<p>The minimum and maximum number of network interfaces for an instance type.</p> <p>Default: No minimum or maximum limits</p>',
                          ),
                        ),
                        'LocalStorage?': type(LocalStorageSchema).and(
                          type('unknown').describe(
                            '<p>Indicates whether instance types with instance store volumes are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>included</code> </p>',
                          ),
                        ),
                        'LocalStorageTypes?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(LocalStorageTypeSchema).array(),
                          ),
                        ).and(
                          type('unknown').describe(
                            '<p>Indicates the type of local storage that is required.</p> <ul> <li> <p>For instance types with hard disk drive (HDD) storage, specify <code>hdd</code>.</p> </li> <li> <p>For instance types with solid state drive (SSD) storage, specify <code>ssd</code>.</p> </li> </ul> <p>Default: Any local storage type</p>',
                          ),
                        ),
                        'TotalLocalStorageGB?': type(
                          type({
                            'Min?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value =
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                                      ? Number(data)
                                      : Number.NaN
                                  return Number.isFinite(value) ? value : ctx.error('a number')
                                })
                                .to('number >= 0'),
                            ).and(type('unknown').describe('The storage minimum in GB.')),
                            'Max?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value =
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                                      ? Number(data)
                                      : Number.NaN
                                  return Number.isFinite(value) ? value : ctx.error('a number')
                                })
                                .to('number >= 0'),
                            ).and(type('unknown').describe('The storage maximum in GB.')),
                          }).describe(
                            'Specifies the minimum and maximum for the <code>TotalLocalStorageGB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                          ),
                        ).and(
                          type('unknown').describe(
                            '<p>The minimum and maximum total local storage size for an instance type, in GB.</p> <p>Default: No minimum or maximum limits</p>',
                          ),
                        ),
                        'BaselineEbsBandwidthMbps?': type(
                          type({
                            'Min?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                })
                                .to('number.integer >= 0'),
                            ).and(type('unknown').describe('The minimum value in Mbps.')),
                            'Max?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                })
                                .to('number.integer >= 0'),
                            ).and(type('unknown').describe('The maximum value in Mbps.')),
                          }).describe(
                            'Specifies the minimum and maximum for the <code>BaselineEbsBandwidthMbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                          ),
                        ).and(
                          type('unknown').describe(
                            '<p>The minimum and maximum baseline bandwidth performance for an instance type, in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS–optimized instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: No minimum or maximum limits</p>',
                          ),
                        ),
                        'AcceleratorTypes?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(AcceleratorTypeSchema).array(),
                          ),
                        ).and(
                          type('unknown').describe(
                            '<p>Lists the accelerator types that must be on an instance type.</p> <ul> <li> <p>For instance types with GPU accelerators, specify <code>gpu</code>.</p> </li> <li> <p>For instance types with FPGA accelerators, specify <code>fpga</code>.</p> </li> <li> <p>For instance types with inference accelerators, specify <code>inference</code>.</p> </li> </ul> <p>Default: Any accelerator type</p>',
                          ),
                        ),
                        'AcceleratorCount?': type(
                          type({
                            'Min?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                })
                                .to('number.integer >= 0'),
                            ).and(type('unknown').describe('The minimum value.')),
                            'Max?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                })
                                .to('number.integer >= 0'),
                            ).and(type('unknown').describe('The maximum value.')),
                          }).describe(
                            'Specifies the minimum and maximum for the <code>AcceleratorCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                          ),
                        ).and(
                          type('unknown').describe(
                            '<p>The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) for an instance type.</p> <p>To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.</p> <p>Default: No minimum or maximum limits</p>',
                          ),
                        ),
                        'AcceleratorManufacturers?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(AcceleratorManufacturerSchema).array(),
                          ),
                        ).and(
                          type('unknown').describe(
                            '<p>Indicates whether instance types must have accelerators by specific manufacturers.</p> <ul> <li> <p>For instance types with NVIDIA devices, specify <code>nvidia</code>.</p> </li> <li> <p>For instance types with AMD devices, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services devices, specify <code>amazon-web-services</code>.</p> </li> <li> <p>For instance types with Xilinx devices, specify <code>xilinx</code>.</p> </li> </ul> <p>Default: Any manufacturer</p>',
                          ),
                        ),
                        'AcceleratorNames?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(AcceleratorNameSchema).array(),
                          ),
                        ).and(
                          type('unknown').describe(
                            '<p>Lists the accelerators that must be on an instance type.</p> <ul> <li> <p>For instance types with NVIDIA A100 GPUs, specify <code>a100</code>.</p> </li> <li> <p>For instance types with NVIDIA V100 GPUs, specify <code>v100</code>.</p> </li> <li> <p>For instance types with NVIDIA K80 GPUs, specify <code>k80</code>.</p> </li> <li> <p>For instance types with NVIDIA T4 GPUs, specify <code>t4</code>.</p> </li> <li> <p>For instance types with NVIDIA M60 GPUs, specify <code>m60</code>.</p> </li> <li> <p>For instance types with AMD Radeon Pro V520 GPUs, specify <code>radeon-pro-v520</code>.</p> </li> <li> <p>For instance types with Xilinx VU9P FPGAs, specify <code>vu9p</code>.</p> </li> </ul> <p>Default: Any accelerator</p>',
                          ),
                        ),
                        'AcceleratorTotalMemoryMiB?': type(
                          type({
                            'Min?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                })
                                .to('number.integer >= 0'),
                            ).and(type('unknown').describe('The memory minimum in MiB.')),
                            'Max?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                })
                                .to('number.integer >= 0'),
                            ).and(type('unknown').describe('The memory maximum in MiB.')),
                          }).describe(
                            'Specifies the minimum and maximum for the <code>AcceleratorTotalMemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                          ),
                        ).and(
                          type('unknown').describe(
                            '<p>The minimum and maximum total memory size for the accelerators on an instance type, in MiB.</p> <p>Default: No minimum or maximum limits</p>',
                          ),
                        ),
                        'NetworkBandwidthGbps?': type(
                          type({
                            'Min?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value =
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                                      ? Number(data)
                                      : Number.NaN
                                  return Number.isFinite(value) ? value : ctx.error('a number')
                                })
                                .to('number >= 0'),
                            ).and(
                              type('unknown').describe(
                                'The minimum amount of network bandwidth, in gigabits per second (Gbps).',
                              ),
                            ),
                            'Max?': type(
                              type('string')
                                .pipe((data, ctx) => {
                                  const value =
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                                      ? Number(data)
                                      : Number.NaN
                                  return Number.isFinite(value) ? value : ctx.error('a number')
                                })
                                .to('number >= 0'),
                            ).and(
                              type('unknown').describe(
                                'The maximum amount of network bandwidth, in gigabits per second (Gbps).',
                              ),
                            ),
                          }).describe(
                            '<p>Specifies the minimum and maximum for the <code>NetworkBandwidthGbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.</p> <note> <p>Setting the minimum bandwidth does not guarantee that your instance will achieve the minimum bandwidth. Amazon EC2 will identify instance types that support the specified minimum bandwidth, but the actual bandwidth of your instance might go below the specified minimum at times. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html#available-instance-bandwidth">Available instance bandwidth</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
                          ),
                        ).and(
                          type('unknown').describe(
                            '<p>The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).</p> <p>Default: No minimum or maximum limits</p>',
                          ),
                        ),
                        'AllowedInstanceTypes?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(AllowedInstanceTypeSchema).array()).and(
                              type('unknown[] <= 400'),
                            ),
                          ),
                        ).and(
                          type('unknown').describe(
                            "<p>The instance types to apply your specified attributes against. All other instance types are ignored, even if they match your specified attributes.</p> <p>You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to allow an instance type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>.</p> <p>For example, if you specify <code>c5*</code>, Amazon EC2 Auto Scaling will allow the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will allow all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>AllowedInstanceTypes</code>, you can't specify <code>ExcludedInstanceTypes</code>.</p> </note> <p>Default: All instance types</p>",
                          ),
                        ),
                      }).describe(
                        '<p>The attributes for the instance types for a mixed instances policy. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>When you specify multiple attributes, you get instance types that satisfy all of the specified attributes. If you specify multiple values for an attribute, you get instance types that satisfy any of the specified values.</p> <p>To limit the list of instance types from which Amazon EC2 Auto Scaling can identify matching instance types, you can use one of the following parameters, but not both in the same request:</p> <ul> <li> <p> <code>AllowedInstanceTypes</code> - The instance types to include in the list. All other instance types are ignored, even if they match your specified attributes.</p> </li> <li> <p> <code>ExcludedInstanceTypes</code> - The instance types to exclude from the list, even if they match your specified attributes.</p> </li> </ul> <note> <p>You must specify <code>VCpuCount</code> and <code>MemoryMiB</code>. All other attributes are optional. Any unspecified optional attribute is set to its default.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-instance-type-requirements.html">Creating an Auto Scaling group using attribute-based instance type selection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. For help determining which instance types match your attributes before you apply them to your Auto Scaling group, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html#ec2fleet-get-instance-types-from-instance-requirements">Preview instance types with specified attributes</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p>',
                      ),
                    ).and(
                      type('unknown').describe(
                        "<p>The instance requirements. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>You can specify up to four separate sets of instance requirements per Auto Scaling group. This is useful for provisioning instances from different Amazon Machine Images (AMIs) in the same Auto Scaling group. To do this, create the AMIs and create a new launch template for each AMI. Then, create a compatible set of instance requirements for each launch template. </p> <note> <p>If you specify <code>InstanceRequirements</code>, you can't specify <code>InstanceType</code>.</p> </note>",
                      ),
                    ),
                  }).describe(
                    "<p>Use this structure to let Amazon EC2 Auto Scaling do the following when the Auto Scaling group has a mixed instances policy:</p> <ul> <li> <p>Override the instance type that is specified in the launch template.</p> </li> <li> <p>Use multiple instance types.</p> </li> </ul> <p>Specify the instance types that you want, or define your instance requirements instead and let Amazon EC2 Auto Scaling provision the available instance types that meet your requirements. This can provide Amazon EC2 Auto Scaling with a larger selection of instance types to choose from when fulfilling Spot and On-Demand capacities. You can view which instance types are matched before you apply the instance requirements to your Auto Scaling group.</p> <p>After you define your instance requirements, you don't have to keep updating these settings to get new EC2 instance types automatically. Amazon EC2 Auto Scaling uses the instance requirements of the Auto Scaling group to determine whether a new EC2 instance type can be used.</p>",
                  ),
                ).array(),
              ),
            ).and(
              type('unknown').describe(
                'Any properties that you specify override the same properties in the launch template.',
              ),
            ),
          }).describe(
            'Use this structure to specify the launch templates and instance types (overrides) for a mixed instances policy.',
          ),
        ).and(
          type('unknown').describe(
            'One or more launch templates and the instance types (overrides) that are used to launch EC2 instances to fulfill On-Demand and Spot capacities.',
          ),
        ),
        'InstancesDistribution?': type(
          type({
            'OnDemandAllocationStrategy?': type(XmlStringSchema).and(
              type('unknown').describe(
                "<p>The allocation strategy to apply to your On-Demand Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>lowest-price</dt> <dd> <p>Uses price to determine which instance types are the highest priority, launching the lowest priced instance types within an Availability Zone first. This is the default value for Auto Scaling groups that specify <a>InstanceRequirements</a>. </p> </dd> <dt>prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling launches your highest priority instance types first. If all your On-Demand capacity cannot be fulfilled using your highest priority instance type, then Amazon EC2 Auto Scaling launches the remaining capacity using the second priority instance type, and so on. This is the default value for Auto Scaling groups that don't specify <a>InstanceRequirements</a> and cannot be used for groups that do.</p> </dd> </dl>",
              ),
            ),
            'OnDemandBaseCapacity?': type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).and(
              type('unknown').describe(
                "<p>The minimum amount of the Auto Scaling group's capacity that must be fulfilled by On-Demand Instances. This base portion is launched first as your group scales.</p> <p>This number has the same unit of measurement as the group's desired capacity. If you change the default unit of measurement (number of instances) by specifying weighted capacity values in your launch template overrides list, or by changing the default desired capacity type setting of the group, you must specify this number using the same unit of measurement.</p> <p>Default: 0</p>",
              ),
            ),
            'OnDemandPercentageAboveBaseCapacity?': type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).and(
              type('unknown').describe(
                '<p>Controls the percentages of On-Demand Instances and Spot Instances for your additional capacity beyond <code>OnDemandBaseCapacity</code>. Expressed as a number (for example, 20 specifies 20% On-Demand Instances, 80% Spot Instances). If set to 100, only On-Demand Instances are used.</p> <p>Default: 100</p>',
              ),
            ),
            'SpotAllocationStrategy?': type(XmlStringSchema).and(
              type('unknown').describe(
                '<p>The allocation strategy to apply to your Spot Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>capacity-optimized</dt> <dd> <p>Requests Spot Instances using pools that are optimally chosen based on the available Spot capacity. This strategy has the lowest risk of interruption. To give certain instance types a higher chance of launching first, use <code>capacity-optimized-prioritized</code>.</p> </dd> <dt>capacity-optimized-prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling honors the instance type priorities on a best effort basis but optimizes for capacity first. Note that if the On-Demand allocation strategy is set to <code>prioritized</code>, the same priority is applied when fulfilling On-Demand capacity. This is not a valid value for Auto Scaling groups that specify <a>InstanceRequirements</a>.</p> </dd> <dt>lowest-price</dt> <dd> <p>Requests Spot Instances using the lowest priced pools within an Availability Zone, across the number of Spot pools that you specify for the <code>SpotInstancePools</code> property. To ensure that your desired capacity is met, you might receive Spot Instances from several pools. This is the default value, but it might lead to high interruption rates because this strategy only considers instance price and not available capacity.</p> </dd> <dt>price-capacity-optimized (recommended)</dt> <dd> <p>The price and capacity optimized allocation strategy looks at both price and capacity to select the Spot Instance pools that are the least likely to be interrupted and have the lowest possible price.</p> </dd> </dl>',
              ),
            ),
            'SpotInstancePools?': type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).and(
              type('unknown').describe(
                '<p>The number of Spot Instance pools across which to allocate your Spot Instances. The Spot pools are determined from the different instance types in the overrides. Valid only when the <code>SpotAllocationStrategy</code> is <code>lowest-price</code>. Value must be in the range of 1–20.</p> <p>Default: 2</p>',
              ),
            ),
            'SpotMaxPrice?': type(MixedInstanceSpotPriceSchema).and(
              type('unknown').describe(
                '<p>The maximum price per unit hour that you are willing to pay for a Spot Instance. If your maximum price is lower than the Spot price for the instance types that you selected, your Spot Instances are not launched. We do not recommend specifying a maximum price because it can lead to increased interruptions. When Spot Instances launch, you pay the current Spot price. To remove a maximum price that you previously set, include the property but specify an empty string ("") for the value.</p> <important> <p>If you specify a maximum price, your instances will be interrupted more frequently than if you do not specify one.</p> </important> <p>Valid Range: Minimum value of 0.001</p>',
              ),
            ),
          }).describe(
            'Use this structure to specify the distribution of On-Demand Instances and Spot Instances and the allocation strategies used to fulfill On-Demand and Spot capacities for a mixed instances policy.',
          ),
        ).and(type('unknown').describe('The instances distribution.')),
      }).describe(
        '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      ),
      'MinSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'MaxSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'DesiredCapacity?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'DefaultCooldown?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'AvailabilityZones?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen255Schema).array(),
      ),
      'HealthCheckType?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      'HealthCheckGracePeriod?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'PlacementGroup?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'VPCZoneIdentifier?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2047 || ctx.mustBe('at most 2047 characters')),
      'TerminationPolicies?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen1600Schema).array(),
      ),
      'NewInstancesProtectedFromScaleIn?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'ServiceLinkedRoleARN?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      'MaxInstanceLifetime?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'CapacityRebalance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Context?': 'string',
      'DesiredCapacityType?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'DefaultInstanceWarmup?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: "'UpdateAutoScalingGroup'",
      Version: "'2011-01-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionUpdateAutoScalingGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UpdateAutoScalingGroup'", Version: "'2011-01-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})
